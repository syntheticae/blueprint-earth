import React, { useMemo } from "react";
import { geoGraticule10, geoMercator, geoNaturalEarth1, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldAtlas from "world-atlas/countries-110m.json";
import { BP_COLORS, FONTS } from "../design/tokens";

export type MapRoute = {
  id: string;
  coords: [number, number][];
  color?: string;
  width?: number;
  dashed?: boolean;
};

export type MapMarker = {
  id: string;
  lon: number;
  lat: number;
  label: string;
  color?: string;
  alert?: boolean;
};

export type MapShockwave = {
  lon: number;
  lat: number;
  progress: number; // 0..1
  color?: string;
};

export type WorldVectorMapProps = {
  width: number;
  height: number;
  projection?: "natural" | "mercator" | "globe";
  center?: [number, number];
  scale?: number;
  routes?: MapRoute[];
  routeDrawProgress?: number; // 0..1
  markers?: MapMarker[];
  shockwaves?: MapShockwave[];
  frame?: number;
};

const WORLD_GEO = feature(
  worldAtlas as unknown as Topology<{ countries: GeometryCollection }>,
  (worldAtlas as unknown as Topology<{ countries: GeometryCollection }>).objects.countries
);
const GRATICULE = geoGraticule10();

export const WorldVectorMap: React.FC<WorldVectorMapProps> = ({
  width,
  height,
  projection = "natural",
  center = [15, 18],
  scale = 340,
  routes = [],
  routeDrawProgress = 1,
  markers = [],
  shockwaves = [],
  frame = 0,
}) => {
  const { proj, pathGen } = useMemo(() => {
    let p;
    if (projection === "globe") {
      p = geoOrthographic()
        .rotate([-center[0], -center[1]])
        .scale(scale)
        .translate([width / 2, height / 2])
        .clipAngle(90);
    } else if (projection === "mercator") {
      p = geoMercator()
        .center(center)
        .scale(scale)
        .translate([width / 2, height / 2]);
    } else {
      p = geoNaturalEarth1()
        .center(center)
        .scale(scale)
        .translate([width / 2, height / 2]);
    }
    return { proj: p, pathGen: geoPath(p) };
  }, [projection, center[0], center[1], scale, width, height]);

  const landPath = useMemo(() => pathGen(WORLD_GEO) || "", [pathGen]);
  const gratPath = useMemo(() => pathGen(GRATICULE) || "", [pathGen]);
  const spherePath = useMemo(
    () => (projection === "globe" ? pathGen({ type: "Sphere" }) || "" : ""),
    [pathGen, projection]
  );

  const clampedDraw = Math.max(0, Math.min(1, routeDrawProgress));

  return (
    <svg width={width} height={height} style={{ display: "block", overflow: "hidden" }}>
      <defs>
        <filter id="bpRouteGlow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Ocean backdrop */}
      {projection === "globe" ? (
        <path d={spherePath} fill={BP_COLORS.bgOcean} stroke={BP_COLORS.cyan} strokeWidth={2} opacity={0.95} />
      ) : (
        <rect width={width} height={height} fill={BP_COLORS.bgOcean} opacity={0.92} />
      )}

      {/* Lat/Lon Graticule */}
      <path d={gratPath} fill="none" stroke="rgba(56, 189, 248, 0.10)" strokeWidth={1} />

      {/* Landmasses */}
      <path d={landPath} fill={BP_COLORS.landFill} stroke={BP_COLORS.landStroke} strokeWidth={1.15} />

      {/* Submarine Cable Routes */}
      {routes.map((route) => {
        const lineGeo: GeoJSON.LineString = {
          type: "LineString",
          coordinates: route.coords,
        };
        const d = pathGen(lineGeo);
        if (!d) return null;
        const color = route.color || BP_COLORS.cyan;
        const dashOffset = 2200 * (1 - clampedDraw);
        return (
          <g key={route.id} filter="url(#bpRouteGlow)">
            <path
              d={d}
              fill="none"
              stroke={color}
              strokeWidth={(route.width || 3) + 2.5}
              opacity={0.26}
              strokeDasharray={route.dashed ? "10 8" : "2200"}
              strokeDashoffset={route.dashed ? 0 : dashOffset}
              strokeLinecap="round"
            />
            <path
              d={d}
              fill="none"
              stroke={color}
              strokeWidth={route.width || 3}
              strokeDasharray={route.dashed ? "10 8" : "2200"}
              strokeDashoffset={route.dashed ? 0 : dashOffset}
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Seismic / Outage Shockwaves */}
      {shockwaves.map((sw, idx) => {
        const pt = proj([sw.lon, sw.lat]);
        if (!pt) return null;
        const p = Math.max(0, Math.min(1, sw.progress));
        const r = 14 + p * 115;
        const op = (1 - p) * 0.85;
        const c = sw.color || BP_COLORS.crimson;
        return (
          <g key={idx}>
            <circle cx={pt[0]} cy={pt[1]} r={r} fill="none" stroke={c} strokeWidth={3} opacity={op} />
            <circle cx={pt[0]} cy={pt[1]} r={r * 0.55} fill={c} opacity={op * 0.22} />
          </g>
        );
      })}

      {/* Landing Stations & Chokepoint Markers */}
      {markers.map((m) => {
        const pt = proj([m.lon, m.lat]);
        if (!pt) return null;
        const c = m.color || (m.alert ? BP_COLORS.crimson : BP_COLORS.amber);
        const pulseR = 9 + ((frame * 0.45) % 16);
        const pulseOp = Math.max(0, 1 - pulseR / 25) * 0.7;
        return (
          <g key={m.id} transform={`translate(${pt[0]}, ${pt[1]})`}>
            <circle r={pulseR} fill="none" stroke={c} strokeWidth={2} opacity={pulseOp} />
            <circle r={6} fill={c} stroke={BP_COLORS.bgDeep} strokeWidth={2} />
            <rect
              x={12}
              y={-15}
              width={Math.max(88, m.label.length * 10.5 + 18)}
              height={28}
              rx={5}
              fill="rgba(6, 11, 21, 0.86)"
              stroke={c}
              strokeWidth={1.2}
            />
            <text
              x={21}
              y={4}
              fill={BP_COLORS.ink}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={700}
            >
              {m.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
