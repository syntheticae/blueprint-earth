import React, { useEffect, useMemo, useRef, useState } from "react";
import * as turf from "@turf/turf";
import * as maplibregl from "maplibre-gl";
import type { GeoJSONSource, Map as MapLibreMap } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useDelayRender,
  useVideoConfig,
} from "remotion";
import { BP_COLORS } from "../design/tokens";

export type MapFlyoverMarker = {
  name: string;
  coords: [number, number];
  role?: "hub" | "choke";
  labelAnchor?: "top" | "bottom";
  anchor?: "bottom" | "top" | "left" | "right" | "top-left" | "top-right" | "bottom-left" | "bottom-right";
  offset?: [number, number];
};

export type MapFlyoverProps = {
  /** Waypoints [lon, lat] along the submarine fiber trunk */
  waypoints?: [number, number][];
  markers?: MapFlyoverMarker[];
  lineColor?: string;
  coreColor?: string;
  ghostColor?: string;
  chokeColor?: string;
  center?: [number, number];
  zoom?: number;
  altitudeStartMeters?: number;
  altitudeMidMeters?: number;
  altitudeEndMeters?: number;
};

const DEFAULT_WAYPOINTS: [number, number][] = [
  [-74.006, 40.7128], // New York
  [-38.0, 46.5], // Mid-Atlantic Ridge
  [-5.69, 50.07], // Cornwall, UK
  [5.37, 43.3], // Marseille
  [32.55, 29.97], // Suez Corridor
];

const DEFAULT_MARKERS: MapFlyoverMarker[] = [
  { name: "NEW YORK", coords: [-74.006, 40.7128], role: "hub" },
  { name: "CORNWALL UK", coords: [-5.69, 50.07], role: "hub" },
  { name: "MARSEILLE", coords: [5.37, 43.3], role: "hub" },
  { name: "SUEZ CORRIDOR", coords: [32.55, 29.97], role: "choke" },
];

function buildSmoothRoute(points: [number, number][]) {
  const allCoords: [number, number][] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const gc = turf.greatCircle(points[i], points[i + 1], { npoints: 45 });
    const seg =
      gc.geometry.type === "LineString"
        ? (gc.geometry.coordinates as [number, number][])
        : (gc.geometry.coordinates.reduce((a, b) => (b.length > a.length ? b : a)) as [number, number][]);
    if (i > 0 && seg.length > 0) {
      allCoords.push(...seg.slice(1));
    } else {
      allCoords.push(...seg);
    }
  }
  return turf.lineString(allCoords);
}

const DARK_MATTER_STYLE =
  "https://basemaps.cartocdn.com/gl/dark-matter-nolabels-gl-style/style.json";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * Zero-flicker deterministic MapLibre GL Subsea Flyover:
 * - Mounts MapLibre ONCE on the pre-loaded North Atlantic -> Suez viewport (never re-creates
 *   WebGL contexts or fetches remote vector tiles mid-flight, eliminating black-frame flashes).
 * - Updates the GeoJSON glowing subsea fiber trace smoothly on GPU per frame.
 * - Flies a silky sub-pixel 2.5D cinema camera (zoom + pan) across the loaded map plate.
 */
export const MapLibreCableFlyover: React.FC<MapFlyoverProps> = ({
  waypoints = DEFAULT_WAYPOINTS,
  markers = DEFAULT_MARKERS,
  lineColor = BP_COLORS.cyan,
  coreColor = "#F4F1EA",
  ghostColor,
  chokeColor = BP_COLORS.amber,
  center,
  zoom,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const { delayRender, continueRender } = useDelayRender();
  const [map, setMap] = useState<MapLibreMap | null>(null);
  const [loadingHandle] = useState(() => delayRender("Loading MapLibre subsea plate"));

  // Freeze initial config in refs so MapLibre NEVER re-instantiates across frames!
  const initRef = useRef({
    waypoints,
    markers,
    lineColor,
    coreColor,
    ghostColor: ghostColor ?? lineColor,
    chokeColor,
    center,
    zoom,
    route: buildSmoothRoute(waypoints),
  });
  const totalKm = useMemo(() => turf.length(initRef.current.route), []);

  const getSlice = (prog: number) => {
    const clamped = Math.max(0.005, Math.min(1, prog));
    return turf.lineSliceAlong(
      initRef.current.route,
      0,
      Math.max(15, totalKm * clamped),
    );
  };

  useEffect(() => {
    if (!containerRef.current) return;

    maplibregl.setWorkerUrl(
      URL.createObjectURL(
        new Blob(
          [
            `import "https://unpkg.com/maplibre-gl@${maplibregl.getVersion()}/dist/maplibre-gl-worker.mjs";`,
          ],
          { type: "text/javascript" },
        ),
      ),
    );

    const isPortrait = height > width;
    const mapInstance = new maplibregl.Map({
      container: containerRef.current,
      style: DARK_MATTER_STYLE,
      // Pre-load full Transatlantic -> Europe -> Suez corridor at crisp zoom once
      center: initRef.current.center ?? (isPortrait ? [-16, 40] : [-18, 41]),
      zoom: initRef.current.zoom ?? (isPortrait ? 2.15 : 2.85),
      pitch: 24,
      bearing: -6,
      interactive: false,
      attributionControl: false,
      fadeDuration: 0,
      canvasContextAttributes: {
        preserveDrawingBuffer: true,
        failIfMajorPerformanceCaveat: false,
      },
    });

    const markerFc = turf.featureCollection(
      initRef.current.markers.map((mk) => {
        const resolvedAnchor = mk.anchor ?? mk.labelAnchor ?? "bottom";
        const resolvedOffset: [number, number] =
          mk.offset ?? (resolvedAnchor === "top" ? [0, 1.15] : [0, -1.1]);
        return turf.point(mk.coords, {
          name: mk.name,
          role: mk.role ?? "hub",
          labelAnchor: resolvedAnchor,
          labelOffset: resolvedOffset,
        });
      }),
    );

    mapInstance.on("load", () => {
      mapInstance.addSource("cable-ghost", {
        type: "geojson",
        data: initRef.current.route,
      });
      mapInstance.addLayer({
        id: "cable-ghost-line",
        type: "line",
        source: "cable-ghost",
        paint: {
          "line-color": initRef.current.ghostColor,
          "line-opacity": 0.24,
          "line-width": 3.5,
          "line-dasharray": [2, 2],
        },
      });

      mapInstance.addSource("cable-trace", {
        type: "geojson",
        data: getSlice(0.02),
      });
      mapInstance.addLayer({
        id: "cable-trace-glow",
        type: "line",
        source: "cable-trace",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": initRef.current.lineColor,
          "line-width": 16,
          "line-opacity": 0.3,
          "line-blur": 7,
        },
      });
      mapInstance.addLayer({
        id: "cable-trace-core",
        type: "line",
        source: "cable-trace",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": initRef.current.coreColor,
          "line-width": 4.5,
          "line-opacity": 0.98,
        },
      });

      mapInstance.addSource("landing-markers", {
        type: "geojson",
        data: markerFc,
      });
      mapInstance.addLayer({
        id: "landing-halo",
        type: "circle",
        source: "landing-markers",
        paint: {
          "circle-color": [
            "match",
            ["get", "role"],
            "choke",
            initRef.current.chokeColor,
            initRef.current.lineColor,
          ],
          "circle-radius": 18,
          "circle-opacity": 0.28,
        },
      });
      mapInstance.addLayer({
        id: "landing-dots",
        type: "circle",
        source: "landing-markers",
        paint: {
          "circle-color": [
            "match",
            ["get", "role"],
            "choke",
            initRef.current.chokeColor,
            initRef.current.lineColor,
          ],
          "circle-radius": 7.5,
          "circle-stroke-color": "#FFFFFF",
          "circle-stroke-width": 2.5,
        },
      });
      mapInstance.addLayer({
        id: "landing-labels",
        type: "symbol",
        source: "landing-markers",
        layout: {
          "text-allow-overlap": true,
          "text-anchor": ["coalesce", ["get", "labelAnchor"], "bottom"],
          "text-field": ["get", "name"],
          "text-offset": ["coalesce", ["get", "labelOffset"], ["literal", [0, -1.1]]],
          "text-size": isPortrait ? 18 : 16,
        },
        paint: {
          "text-color": "#F8FAFC",
          "text-halo-color": "#060B15",
          "text-halo-width": 2.5,
        },
      });

      mapInstance.once("idle", () => {
        setMap(mapInstance);
        continueRender(loadingHandle);
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update ONLY the GeoJSON line slice per frame (instant GPU repaint, zero tile reload!)
  useEffect(() => {
    if (!map) return;
    const handle = delayRender("Updating subsea trace");
    const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);
    const travel = interpolate(t, [0.04, 0.94], [0.02, 1.0], {
      ...CLAMP,
      easing: Easing.bezier(0.35, 0.05, 0.25, 1),
    });

    const trace = map.getSource("cable-trace") as GeoJSONSource | undefined;
    trace?.setData(getSlice(travel));
    map.once("render", () => continueRender(handle));
    map.triggerRepaint();
  }, [continueRender, delayRender, durationInFrames, frame, map]);

  // Smooth cinema 2.5D camera pan/zoom across pre-loaded Transatlantic -> Europe -> Suez plate
  const tCam = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const isPortrait = height > width;
  const camScale = interpolate(tCam, [0, 0.48, 1], isPortrait ? [1.38, 1.12, 1.44] : [1.34, 1.08, 1.38], CLAMP);
  const camTx = interpolate(tCam, [0, 1], isPortrait ? [width * 0.14, -width * 0.14] : [width * 0.12, -width * 0.12], CLAMP);
  const camTy = interpolate(tCam, [0, 0.5, 1], [height * 0.03, -height * 0.02, -height * 0.05], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: "#060C18", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${camTx}px, ${camTy}px) scale(${camScale})`,
          transformOrigin: "50% 50%",
        }}
      >
        <div
          ref={containerRef}
          style={{
            position: "absolute",
            width,
            height,
            filter: "contrast(1.12) saturate(1.18)",
          }}
        />
      </div>

      {/* Atmospheric vignette + clean CARTO/OSM attribution */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse at 50% 48%, transparent 50%, rgba(4, 9, 18, 0.72) 100%), linear-gradient(180deg, rgba(4,9,18,0.45) 0%, transparent 18%, transparent 74%, rgba(4,9,18,0.88) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 18,
          bottom: 12,
          fontFamily: "monospace",
          fontSize: 11,
          color: "rgba(148, 163, 184, 0.55)",
          pointerEvents: "none",
        }}
      >
        © OpenStreetMap · © CARTO
      </div>
    </AbsoluteFill>
  );
};
