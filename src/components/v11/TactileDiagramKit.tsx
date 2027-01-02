import React, { useMemo } from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { merge, mesh } from "topojson-client";
import type { GeometryCollection, MultiPolygon, Polygon, Topology } from "topojson-specification";
import { evolvePath } from "@remotion/paths";
import rough from "roughjs";
import worldData from "world-atlas/countries-110m.json";
import { SAFE_9X16 } from "../../design/tokens";
import { BlueprintPaper } from "../v10/BlueprintPaper";
import { formatBlueprintCaps } from "../v10/siText";
import { V10_COLORS, V10_FONTS, V10_STROKE } from "../v10/tokens";
import { BlueprintHeadlineReveal, TelemetryLabelType } from "./BlueprintTextReveal";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type BlueprintMapPin = {
  name: string;
  lon: number;
  lat: number;
  tag?: string;
  accent?: boolean;
  revealFrame?: number;
  /** v11.3+: optional explicit label placement override; defaults to automatic 2D collision avoidance. */
  labelSide?: "auto" | "right" | "left" | "top" | "bottom";
};

export type BlueprintMapArc = {
  from: [number, number];
  to: [number, number];
  label?: string;
  startFrame?: number;
  durationFrames?: number;
  accent?: boolean;
};

export type BlueprintMapCanvasProps = {
  pins: BlueprintMapPin[];
  arcs?: BlueprintMapArc[];
  center?: [number, number];
  scale?: number;
  eyebrow?: string;
  title?: string;
  theme?: "blueprint" | "desk";
  vertical?: boolean;
  children?: React.ReactNode;
};

/**
 * Merged 2-path (`topojson.merge` + `topojson.mesh`) d3-geo Natural Earth engineering map.
 * Blazing-fast on `--gl=swangle` (2 land/border paths instead of 177 country polygons).
 */
export const BlueprintMapCanvas: React.FC<BlueprintMapCanvasProps> = ({
  pins,
  arcs = [],
  center,
  scale,
  eyebrow = "GEOGRAPHIC TELEMETRY",
  title,
  theme = "blueprint",
  vertical = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const mapW = vertical ? 1080 : 1920;
  const mapH = vertical ? 1060 : 1080;
  const isBlueprint = theme === "blueprint";

  const resolvedCenter: [number, number] = center ?? (pins.length ? [pins[0].lon, pins[0].lat] : [10, 28]);
  const resolvedScale = scale ?? (vertical ? 300 : 460);

  const { landD, bordersD, projectedPins, projectedArcs } = useMemo(() => {
    const topo = worldData as unknown as Topology<{ countries: GeometryCollection }>;
    const polys = topo.objects.countries.geometries.filter(
      (g): g is Polygon | MultiPolygon => g.type === "Polygon" || g.type === "MultiPolygon",
    );
    const mergedLand = merge(topo, polys);
    const innerBorders = mesh(topo, topo.objects.countries, (a, b) => a !== b);

    const proj = geoNaturalEarth1()
      .center(resolvedCenter)
      .scale(resolvedScale)
      .translate(vertical ? [mapW * 0.5, mapH * 0.52] : [mapW * 0.52, mapH * 0.54]);
    const pathGen = geoPath(proj);

    const rawPins = pins.map((pin) => {
      const xy = proj([pin.lon, pin.lat]) ?? [mapW * 0.5, mapH * 0.5];
      return { ...pin, x: xy[0], y: xy[1] };
    });

    // v11.3+ Greedy 2D bounding-box collision solver so clustered regional pins NEVER stack over each other.
    const boxW = vertical ? 240 : 272;
    const minX = 36;
    const maxX = mapW - 36;
    const minY = vertical ? 110 : 196;
    const maxY = mapH - 42;
    const pad = 24;
    const placedBoxes: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];

    const overlapsAny = (x1: number, y1: number, x2: number, y2: number, selfIdx: number): boolean => {
      if (x1 < minX || x2 > maxX || y1 < minY || y2 > maxY) return true;
      if (placedBoxes.some((b) => !(x2 + pad <= b.x1 || x1 - pad >= b.x2 || y2 + pad <= b.y1 || y1 - pad >= b.y2))) {
        return true;
      }
      // Never place a callout box directly over another pin dot
      return rawPins.some(
        (other, oi) =>
          oi !== selfIdx &&
          other.x >= x1 - 22 &&
          other.x <= x2 + 22 &&
          other.y >= y1 - 22 &&
          other.y <= y2 + 22,
      );
    };

    const pArcs = arcs.map((arc) => {
      const a = proj(arc.from) ?? [mapW * 0.35, mapH * 0.5];
      const b = proj(arc.to) ?? [mapW * 0.65, mapH * 0.5];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const baseMx = (a[0] + b[0]) / 2;
      const spanPx = Math.hypot(dx, dy);
      const isNearVertical = Math.abs(dx) < Math.abs(dy) * 0.4;
      const lift = Math.min(vertical ? 78 : 115, Math.max(36, spanPx * 0.42));
      const sideDir = baseMx > mapW * 0.56 ? -1 : 1;
      const horizBow = isNearVertical ? sideDir * Math.min(vertical ? 92 : 120, Math.max(54, spanPx * 0.32)) : 0;
      const ctrlX = baseMx + horizBow;
      const ctrlY = isNearVertical ? (a[1] + b[1]) / 2 : Math.min(a[1], b[1]) - lift;
      const curveMidX = 0.25 * a[0] + 0.5 * ctrlX + 0.25 * b[0];
      const curveMidY = 0.25 * a[1] + 0.5 * ctrlY + 0.25 * b[1];
      const labelX = isNearVertical ? curveMidX + sideDir * 34 : curveMidX;
      if (arc.label) {
        const pillHalfW = Math.max(66, Math.round(arc.label.length * 6.5) + 18);
        placedBoxes.push({
          x1: labelX - pillHalfW,
          y1: curveMidY - 38,
          x2: labelX + pillHalfW,
          y2: curveMidY + 8,
        });
      }
      return {
        ...arc,
        d: `M ${a[0].toFixed(1)} ${a[1].toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`,
        midX: labelX,
        midY: curveMidY,
      };
    });

    const pPins = rawPins.map((pin, selfIdx) => {
      const boxH = pin.tag ? 70 : 44;
      const preferLeft = pin.labelSide === "left" || (pin.labelSide !== "right" && pin.x > mapW * 0.66);
      const baseRight: [number, number] = [24, -Math.round(boxH / 2)];
      const baseLeft: [number, number] = [-boxW - 24, -Math.round(boxH / 2)];
      const baseTop: [number, number] = [-Math.round(boxW / 2), -boxH - 36];
      const baseBot: [number, number] = [-Math.round(boxW / 2), 48];

      const orderedCandidates: Array<[number, number]> = [];
      if (pin.labelSide === "top") orderedCandidates.push(baseTop);
      else if (pin.labelSide === "bottom") orderedCandidates.push(baseBot);
      else if (pin.labelSide === "left") orderedCandidates.push(baseLeft);
      else if (pin.labelSide === "right") orderedCandidates.push(baseRight);

      orderedCandidates.push(
        preferLeft ? baseLeft : baseRight,
        preferLeft ? baseRight : baseLeft,
        [24, -boxH - 26],
        [-boxW - 24, -boxH - 26],
        [24, 28],
        [-boxW - 24, 28],
        baseTop,
        baseBot,
        [104, -boxH - 54],
        [-boxW - 104, -boxH - 54],
        [104, 62],
        [-boxW - 104, 62],
        [185, -Math.round(boxH / 2)],
        [-boxW - 185, -Math.round(boxH / 2)],
        [155, -boxH - 108],
        [-boxW - 155, -boxH - 108],
        [155, 118],
        [-boxW - 155, 118],
      );

      let chosen: [number, number] = orderedCandidates[0];
      for (const [dx, dy] of orderedCandidates) {
        const bx1 = pin.x + dx;
        const by1 = pin.y + dy;
        if (!overlapsAny(bx1, by1, bx1 + boxW, by1 + boxH, selfIdx)) {
          chosen = [dx, dy];
          break;
        }
      }
      const clampedX = Math.max(minX, Math.min(maxX - boxW, pin.x + chosen[0])) - pin.x;
      const clampedY = Math.max(minY, Math.min(maxY - boxH, pin.y + chosen[1])) - pin.y;
      placedBoxes.push({
        x1: pin.x + clampedX,
        y1: pin.y + clampedY,
        x2: pin.x + clampedX + boxW,
        y2: pin.y + clampedY + boxH,
      });
      return { ...pin, boxW, boxH, boxX: clampedX, boxY: clampedY };
    });

    return {
      landD: pathGen(mergedLand) ?? "",
      bordersD: pathGen(innerBorders) ?? "",
      projectedPins: pPins,
      projectedArcs: pArcs,
    };
  }, [pins, arcs, resolvedCenter, resolvedScale, vertical, mapW, mapH]);

  const span = Math.max(45, durationInFrames - 1);
  const panX = interpolate(frame, [0, span], vertical ? [16, -16] : [28, -28], {
    ...CLAMP,
    easing: Easing.inOut(Easing.sin),
  });
  const camScale = interpolate(frame, [0, span], [1.0, 1.06], {
    ...CLAMP,
    easing: Easing.inOut(Easing.sin),
  });
  const pulse = (frame % 30) / 30;

  const landFill = isBlueprint ? "#1F6CC2" : "#E5DFD2";
  const landStroke = isBlueprint ? V10_COLORS.line : V10_COLORS.paper;
  const borderStroke = isBlueprint ? "rgba(255,255,255,0.34)" : "rgba(20,86,166,0.24)";

  const mapLayer = (
    <>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: vertical ? 280 : 0,
          width: mapW,
          height: mapH,
          transform: `translate3d(${panX.toFixed(1)}px, 0, 0) scale(${camScale.toFixed(4)})`,
          transformOrigin: "center center",
        }}
      >
        <svg width={mapW} height={mapH} viewBox={`0 0 ${mapW} ${mapH}`} style={{ overflow: "visible" }}>
          <path d={landD} fill={landFill} stroke={landStroke} strokeWidth={1.6} strokeLinejoin="round" />
          <path d={bordersD} fill="none" stroke={borderStroke} strokeWidth={0.9} strokeLinejoin="round" />

          {projectedArcs.map((arc, idx) => {
            const st = arc.startFrame ?? 22 + idx * 14;
            const dur = arc.durationFrames ?? 36;
            const p = interpolate(frame, [st, st + dur], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
            if (p <= 0.01) return null;
            const ev = evolvePath(p, arc.d);
            const strokeCol = arc.accent ? V10_COLORS.crimsonPillBg : V10_COLORS.brass;
            const arcLbl = arc.label ? formatBlueprintCaps(arc.label) : "";
            const arcPillW = arcLbl ? Math.max(120, Math.round(arcLbl.length * 10.5) + 24) : 0;
            return (
              <g key={`arc-${idx}`}>
                <path
                  d={arc.d}
                  fill="none"
                  stroke={strokeCol}
                  strokeWidth={vertical ? 4.5 : 5.5}
                  strokeLinecap="round"
                  strokeDasharray={ev.strokeDasharray}
                  strokeDashoffset={ev.strokeDashoffset}
                />
                {arcLbl && p > 0.6 && (
                  <g opacity={interpolate(p, [0.6, 0.95], [0, 1], CLAMP)}>
                    {arc.accent && (
                      <rect
                        x={arc.midX - arcPillW / 2}
                        y={arc.midY - 30}
                        width={arcPillW}
                        height={24}
                        rx={4}
                        fill={V10_COLORS.crimsonPillBg}
                      />
                    )}
                    <text
                      x={arc.midX}
                      y={arc.midY - 12}
                      textAnchor="middle"
                      fontFamily={V10_FONTS.mono}
                      fontSize={vertical ? 14 : 16}
                      fontWeight={700}
                      fill={arc.accent ? V10_COLORS.crimsonPillText : V10_COLORS.brass}
                      stroke={arc.accent ? "none" : V10_COLORS.paperEdge}
                      strokeWidth={arc.accent ? 0 : 4}
                      paintOrder="stroke"
                    >
                      {arcLbl}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {projectedPins.map((pin, idx) => {
            const rf = pin.revealFrame ?? 4 + idx * 14;
            const pop = spring({ frame: Math.max(0, frame - rf), fps, config: { damping: 12, stiffness: 200, mass: 0.7 } });
            if (frame < rf || pop <= 0.02) return null;
            const dotCol = pin.accent ? V10_COLORS.crimsonPillBg : V10_COLORS.brass;
            const { boxW, boxH, boxX, boxY } = pin;
            const anchorX = Math.max(boxX, Math.min(boxX + boxW, 0));
            const anchorY = Math.max(boxY, Math.min(boxY + boxH, 0));
            const needsLeader = Math.hypot(anchorX, anchorY) > 26;
            const pinNameFmt = formatBlueprintCaps(pin.name);
            const pinTagFmt = pin.tag ? formatBlueprintCaps(pin.tag) : "";
            const useCrimsonTagPill = Boolean(pin.accent && isBlueprint);
            return (
              <g key={`pin-${idx}`} transform={`translate(${pin.x.toFixed(1)}, ${pin.y.toFixed(1)})`}>
                {needsLeader && (
                  <line
                    x1={0}
                    y1={0}
                    x2={(anchorX * pop).toFixed(1)}
                    y2={(anchorY * pop).toFixed(1)}
                    stroke={pin.accent ? "#FFFFFF" : dotCol}
                    strokeWidth={2}
                    strokeDasharray="5 4"
                    opacity={0.9}
                  />
                )}
                <circle r={10 + pulse * 24} fill="none" stroke={dotCol} strokeWidth={2.5} opacity={1 - pulse} />
                <circle r={10 * pop} fill={dotCol} stroke={V10_COLORS.line} strokeWidth={3} />
                <g transform={`translate(${boxX.toFixed(1)}, ${boxY.toFixed(1)}) scale(${pop.toFixed(3)})`}>
                  <rect
                    width={boxW}
                    height={boxH}
                    rx={3}
                    fill={isBlueprint ? "rgba(10, 31, 58, 0.94)" : V10_COLORS.deskPaper}
                    stroke={pin.accent ? "#FFFFFF" : dotCol}
                    strokeWidth={2.5}
                  />
                  <text
                    x={14}
                    y={26}
                    fontFamily={V10_FONTS.mono}
                    fontSize={vertical ? 16 : 17}
                    fontWeight={700}
                    fill={isBlueprint ? V10_COLORS.line : V10_COLORS.deskInk}
                  >
                    {pinNameFmt}
                  </text>
                  {pinTagFmt && (
                    useCrimsonTagPill ? (
                      <g data-map-pin-crimson-pill="true">
                        <rect
                          x={10}
                          y={35}
                          width={Math.max(88, boxW - 20)}
                          height={26}
                          rx={3}
                          fill={V10_COLORS.crimsonPillBg}
                        />
                        <text
                          x={18}
                          y={54}
                          fontFamily={V10_FONTS.condensed}
                          fontSize={vertical ? 18 : 20}
                          fontWeight={700}
                          letterSpacing="0.03em"
                          fill={V10_COLORS.crimsonPillText}
                        >
                          {pinTagFmt}
                        </text>
                      </g>
                    ) : (
                      <text
                        x={14}
                        y={55}
                        fontFamily={V10_FONTS.condensed}
                        fontSize={vertical ? 19 : 21}
                        fontWeight={700}
                        fill={pin.accent ? V10_COLORS.crimson : V10_COLORS.brass}
                      >
                        {pinTagFmt}
                      </text>
                    )
                  )}
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Header bar */}
      <div
        style={{
          position: "absolute",
          top: vertical ? SAFE_9X16.top - 96 : 54,
          left: vertical ? SAFE_9X16.left : 76,
          right: vertical ? SAFE_9X16.right : 76,
          pointerEvents: "none",
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: isBlueprint ? "transparent" : V10_COLORS.paper,
            color: V10_COLORS.brass,
            borderLeft: `4px solid ${V10_COLORS.brass}`,
            fontFamily: V10_FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.12em",
            padding: isBlueprint ? "2px 0 2px 12px" : "6px 14px",
          }}
        >
          {formatBlueprintCaps(eyebrow)}
        </div>
        {title && (
          <div
            style={{
              marginTop: 10,
              fontFamily: V10_FONTS.condensed,
              fontSize: vertical ? 54 : 62,
              fontWeight: 700,
              lineHeight: 0.96,
              color: isBlueprint ? V10_COLORS.line : V10_COLORS.deskInk,
              textShadow: isBlueprint ? "0 3px 16px rgba(10, 45, 96, 0.88)" : undefined,
            }}
          >
            {formatBlueprintCaps(title)}
          </div>
        )}
      </div>

      {children}
    </>
  );

  if (isBlueprint) {
    return (
      <BlueprintPaper vertical={vertical} showFrame={!vertical}>
        {mapLayer}
      </BlueprintPaper>
    );
  }

  return (
    <AbsoluteFill
      data-world="drafting-desk-map"
      style={{
        backgroundColor: V10_COLORS.deskPaper,
        backgroundImage: `linear-gradient(to right, ${V10_COLORS.deskGrid} 1px, transparent 1px), linear-gradient(to bottom, ${V10_COLORS.deskGrid} 1px, transparent 1px)`,
        backgroundSize: "36px 36px",
        overflow: "hidden",
      }}
    >
      {mapLayer}
    </AbsoluteFill>
  );
};

export type BlueprintSplitFlapProps = {
  label: string;
  fromValue: string;
  toValue: string;
  flipFrame?: number;
  flipDuration?: number;
  theme?: "blueprint" | "desk";
  accent?: "brass" | "crimson";
  width?: number;
  fontSize?: number;
};

/**
 * Tactile hinged split-flap mechanical counter for live engineering metric jumps.
 * v12.4: Descender-safe tile height (`1.62x`) + bottom clearance so Greek `μ` / `g` / `p` / `y`
 * never crowd the inner border on 16:9 or 9:16 cards.
 */
export const BlueprintSplitFlap: React.FC<BlueprintSplitFlapProps> = ({
  label,
  fromValue,
  toValue,
  flipFrame = 24,
  flipDuration = 14,
  theme = "blueprint",
  accent = "crimson",
  width = 360,
  fontSize = 74,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [flipFrame, flipFrame + Math.max(2, flipDuration)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const topFlipDeg = interpolate(p, [0, 0.5], [0, -90], CLAMP);
  const botFlipDeg = interpolate(p, [0.5, 1], [90, 0], CLAMP);
  const showingNew = p >= 0.5;
  const isBlueprint = theme === "blueprint";
  const isCrimsonPill = isBlueprint && accent === "crimson";
  const accentHex = accent === "crimson" ? (isBlueprint ? V10_COLORS.crimsonPillBg : V10_COLORS.crimson) : V10_COLORS.brass;
  const bg = isBlueprint ? (isCrimsonPill && showingNew ? V10_COLORS.crimsonPillBg : V10_COLORS.paperEdge) : V10_COLORS.deskPaper;
  const fg = isBlueprint ? V10_COLORS.line : V10_COLORS.deskInk;
  const activeDigitColor = isCrimsonPill ? "#FFFFFF" : accentHex;
  const borderCol = showingNew ? (isCrimsonPill ? "#FFFFFF" : accentHex) : isBlueprint ? V10_COLORS.lineMuted : V10_COLORS.paper;
  const tileH = Math.round(fontSize * 1.62);
  const descenderPad = Math.max(6, Math.round(fontSize * 0.08));

  const renderHalf = (text: string, half: "top" | "bottom", extraStyle?: React.CSSProperties) => (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: half === "top" ? 0 : "50%",
        height: "50%",
        overflow: "hidden",
        backgroundColor: bg,
        borderLeft: `3px solid ${borderCol}`,
        borderRight: `3px solid ${borderCol}`,
        borderTop: half === "top" ? `3px solid ${borderCol}` : "none",
        borderBottom: half === "bottom" ? `3px solid ${borderCol}` : "2px solid rgba(0,0,0,0.35)",
        boxSizing: "border-box",
        ...extraStyle,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: half === "top" ? 0 : "-100%",
          height: "200%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: descenderPad,
          boxSizing: "border-box",
          fontFamily: V10_FONTS.condensed,
          fontSize,
          lineHeight: 1.18,
          fontWeight: 700,
          letterSpacing: -1,
          color: showingNew ? activeDigitColor : fg,
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </div>
  );

  return (
    <div style={{ width, display: "flex", flexDirection: "column", gap: 8 }}>
      <div
        style={{
          alignSelf: "flex-start",
          fontFamily: V10_FONTS.mono,
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: "0.09em",
          color: isCrimsonPill ? "#FFFFFF" : showingNew ? accentHex : isBlueprint ? V10_COLORS.lineMuted : V10_COLORS.deskMuted,
          backgroundColor: isCrimsonPill ? V10_COLORS.crimsonPillBg : "transparent",
          padding: isCrimsonPill ? "3px 10px" : 0,
          borderRadius: isCrimsonPill ? 4 : 0,
        }}
      >
        {formatBlueprintCaps(label)}
      </div>
      <div style={{ position: "relative", width, height: tileH, perspective: 900 }}>
        {p === 0 && (
          <>
            {renderHalf(fromValue, "top")}
            {renderHalf(fromValue, "bottom")}
          </>
        )}
        {p > 0 && p < 1 && (
          <>
            {renderHalf(toValue, "top")}
            {renderHalf(fromValue, "bottom")}
            {p < 0.5 &&
              renderHalf(fromValue, "top", {
                transformOrigin: "bottom center",
                transform: `rotateX(${topFlipDeg.toFixed(1)}deg)`,
                backfaceVisibility: "hidden",
              })}
            {p >= 0.5 &&
              renderHalf(toValue, "bottom", {
                transformOrigin: "top center",
                transform: `rotateX(${botFlipDeg.toFixed(1)}deg)`,
                backfaceVisibility: "hidden",
              })}
          </>
        )}
        {p === 1 && (
          <>
            {renderHalf(toValue, "top")}
            {renderHalf(toValue, "bottom")}
          </>
        )}
        <div
          aria-hidden
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "50%",
            height: 2,
            marginTop: -1,
            backgroundColor: "rgba(0,0,0,0.48)",
            zIndex: 5,
          }}
        />
      </div>
    </div>
  );
};

export type BlueprintMarkerAnnotateProps = {
  kind: "circle" | "underline" | "x-slash";
  width: number;
  height: number;
  startFrame?: number;
  durationFrames?: number;
  color?: string;
  strokeWidth?: number;
  seed?: number;
  /**
   * v12.4: Defaults to `"corner-badge"` for `kind="x-slash"` so debunked badges anchor cleanly in the
   * top-right corner (`92×74`) instead of slashing over readable card prose.
   */
  placement?: "corner-badge" | "full";
};

/**
 * DOM-anchored hand-drawn roughjs annotation (circle, underline, or safe corner-badge crimson X-slash).
 */
export const BlueprintMarkerAnnotate: React.FC<BlueprintMarkerAnnotateProps> = ({
  kind,
  width,
  height,
  startFrame = 12,
  durationFrames = 18,
  color = V10_COLORS.crimsonPillBg,
  strokeWidth = 6,
  seed = 29,
  placement,
}) => {
  const frame = useCurrentFrame();
  const effectivePlacement = placement ?? (kind === "x-slash" ? "corner-badge" : "full");
  const isCornerBadge = effectivePlacement === "corner-badge" && kind === "x-slash";
  const alreadyCompact = width <= 120 && height <= 96;
  const effW = isCornerBadge ? (alreadyCompact ? width : 92) : width;
  const effH = isCornerBadge ? (alreadyCompact ? height : 74) : height;
  const effStroke = isCornerBadge ? Math.min(strokeWidth, 6) : strokeWidth;

  const strokes = useMemo(() => {
    const gen = rough.generator();
    if (kind === "underline") {
      const l = gen.line(4, effH - 6, effW - 4, effH - 6, { roughness: 1.7, bowing: 1.2, seed });
      return gen.toPaths(l).map((p) => p.d);
    }
    if (kind === "x-slash") {
      const pad = isCornerBadge ? 14 : 8;
      const l1 = gen.line(pad, pad, effW - pad, effH - pad, { roughness: 1.9, bowing: 1.1, seed });
      const l2 = gen.line(effW - pad, pad + 2, pad + 2, effH - pad, { roughness: 1.9, bowing: 1.1, seed: seed + 7 });
      return [gen.toPaths(l1)[0]?.d ?? "", gen.toPaths(l2)[0]?.d ?? ""].filter(Boolean);
    }
    const el = gen.ellipse(effW / 2, effH / 2, Math.max(20, effW - 10), Math.max(20, effH - 10), {
      roughness: 1.9,
      bowing: 1.4,
      seed,
    });
    return gen.toPaths(el).map((p) => p.d);
  }, [kind, effW, effH, isCornerBadge, seed]);

  if (frame < startFrame) return null;

  const boxStyle: React.CSSProperties =
    isCornerBadge && !alreadyCompact
      ? {
          position: "absolute",
          top: 10,
          right: 14,
          width: effW,
          height: effH,
          backgroundColor: "rgba(10, 31, 58, 0.88)",
          border: `1.5px solid rgba(248, 250, 253, 0.45)`,
          borderRadius: 6,
          pointerEvents: "none",
          zIndex: 15,
        }
      : {
          position: "absolute",
          inset: 0,
          ...(isCornerBadge
            ? {
                backgroundColor: "rgba(10, 31, 58, 0.84)",
                border: `1.5px solid rgba(248, 250, 253, 0.42)`,
                borderRadius: 6,
              }
            : {}),
          pointerEvents: "none",
          zIndex: 15,
        };

  return (
    <div data-marker-placement={effectivePlacement} style={boxStyle}>
      <svg
        width={effW}
        height={effH}
        viewBox={`0 0 ${effW} ${effH}`}
        style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}
      >
        {strokes.map((d, idx) => {
          const segDur = kind === "x-slash" ? Math.max(4, Math.floor(durationFrames / 2)) : durationFrames;
          const st = kind === "x-slash" && idx > 0 ? startFrame + segDur - 2 : startFrame;
          const p = interpolate(frame, [st, st + segDur], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
          if (p <= 0.01) return null;
          const ev = evolvePath(p, d);
          return (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={color}
              strokeWidth={effStroke}
              strokeLinecap="round"
              strokeDasharray={ev.strokeDasharray}
              strokeDashoffset={ev.strokeDashoffset}
            />
          );
        })}
      </svg>
    </div>
  );
};

export type StagedChartPoint = {
  label: string;
  value: number;
  displayValue: string;
};

export type StagedChartSeries = {
  name: string;
  color?: string;
  revealStartFrame: number;
  revealDurationFrames?: number;
  points: StagedChartPoint[];
};

export type StagedBlueprintChartProps = {
  title: string;
  subtitle?: string;
  series: StagedChartSeries[];
  maxValue?: number;
  calloutText?: string;
  calloutFrame?: number;
  theme?: "blueprint" | "desk";
  /** v11.2: default false (borderless direct-on-grid blueprint linework, zero frame-in-frame box). */
  framed?: boolean;
  width?: number;
  height?: number;
  seed?: number;
  disableHeaderReveal?: boolean;
};

/**
 * Progressive multi-stage engineering chart drawn directly onto the bright cyanotype blueprint grid
 * (default `framed={false}`, zero frame-in-frame card box) with narration-synced sequential curves.
 */
export const StagedBlueprintChart: React.FC<StagedBlueprintChartProps> = ({
  title,
  subtitle,
  series,
  maxValue,
  calloutText,
  calloutFrame = 68,
  theme = "blueprint",
  framed = false,
  width = 960,
  height = 540,
  seed = 53,
  disableHeaderReveal = false,
}) => {
  const frame = useCurrentFrame();
  const isBlueprint = theme === "blueprint";
  const isBorderless = isBlueprint && !framed;
  const padX = isBorderless ? 8 : 28;
  const svgW = width - padX * 2;
  const svgH = height - 116;
  const cLeft = 56;
  const cTop = 36;
  const cW = svgW - 92;
  const cH = svgH - 94;
  const baseY = cTop + cH;

  const computedMax = useMemo(() => {
    if (maxValue && maxValue > 0) return maxValue;
    const vals = series.flatMap((s) => s.points.map((p) => p.value));
    return Math.max(1, ...vals) * 1.18;
  }, [series, maxValue]);

  const toX = (i: number, n: number) => cLeft + 58 + (i / Math.max(1, n - 1)) * (cW - 116);
  const toY = (v: number) => baseY - (Math.max(0, v) / computedMax) * cH;

  const axes = useMemo(() => {
    const gen = rough.generator();
    const xa = gen.line(cLeft, baseY, cLeft + cW, baseY, { roughness: 1.1, seed });
    const ya = gen.line(cLeft, cTop - 8, cLeft, baseY, { roughness: 1.1, seed: seed + 1 });
    return [...gen.toPaths(xa).map((p) => p.d), ...gen.toPaths(ya).map((p) => p.d)];
  }, [cLeft, cTop, cW, baseY, seed]);

  const bg = isBorderless ? "transparent" : isBlueprint ? V10_COLORS.boxBg : V10_COLORS.deskPaper;
  const dotFill = isBorderless ? V10_COLORS.paper : bg;
  const fg = isBlueprint ? V10_COLORS.line : V10_COLORS.deskInk;
  const muted = isBlueprint ? V10_COLORS.lineMuted : V10_COLORS.deskMuted;
  const palette = [V10_COLORS.brass, V10_COLORS.crimsonPillBg, isBlueprint ? V10_COLORS.line : V10_COLORS.paper];

  const xLabels = series[0]?.points ?? [];
  const calloutOp = interpolate(frame, [calloutFrame, calloutFrame + 16], [0, 1], CLAMP);

  const resolvedLabelY: number[][] = series.map((s, sIdx) =>
    s.points.map((pt, i) => {
      const py = toY(pt.value);
      const otherYs = series
        .filter((_, oi) => oi !== sIdx)
        .map((os) => (os.points[i] ? toY(os.points[i].value) : null))
        .filter((v): v is number => v !== null);
      let preferAbove = sIdx % 2 === 0;
      if (otherYs.length > 0) {
        const avgOtherY = otherYs.reduce((a, b) => a + b, 0) / otherYs.length;
        preferAbove = Math.abs(py - avgOtherY) < 2 ? sIdx === 0 : py < avgOtherY;
      }
      const rawDy = preferAbove ? -20 : 30;
      const dy = py + rawDy > baseY - 12 ? -20 : py + rawDy < cTop + 4 ? 30 : rawDy;
      return py + dy;
    }),
  );

  return (
    <div
      data-chart-framed={framed ? "true" : "false"}
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: bg,
        border: isBorderless ? "none" : `${V10_STROKE.standard}px solid ${isBlueprint ? V10_COLORS.lineMuted : V10_COLORS.paper}`,
        borderTop: isBorderless ? "none" : `8px solid ${V10_COLORS.brass}`,
        padding: isBorderless ? "6px 8px" : "22px 28px",
        boxSizing: "border-box",
        overflow: "visible",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 16,
          paddingBottom: isBorderless ? 12 : 0,
          borderBottom: isBorderless ? "1px dashed rgba(255,255,255,0.34)" : "none",
        }}
      >
        <div>
          <BlueprintHeadlineReveal
            text={title}
            startFrame={0}
            durationFrames={12}
            fontSize={isBorderless ? 40 : 38}
            lineHeight={1.0}
            color={fg}
            cursorColor={V10_COLORS.brass}
            disableReveal={disableHeaderReveal}
          />
          {subtitle && (
            <TelemetryLabelType
              text={subtitle}
              startFrame={4}
              durationFrames={10}
              fontSize={15}
              color={muted}
              letterSpacing="0.07em"
              showCursor={false}
              disableReveal={disableHeaderReveal}
              style={{ marginTop: 6 }}
            />
          )}
        </div>
        <div style={{ display: "flex", gap: 22, flexWrap: "wrap", justifyContent: "flex-end" }}>
          {series.map((s, idx) => (
            <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 22, height: 5, backgroundColor: s.color ?? palette[idx % palette.length] }} />
              <span style={{ fontFamily: V10_FONTS.mono, fontSize: 17, fontWeight: 700, color: fg }}>{formatBlueprintCaps(s.name)}</span>
            </div>
          ))}
        </div>
      </div>

      <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`} style={{ overflow: "visible", marginTop: 12 }}>
        <defs>
          {series.map((s, sIdx) => {
            const col = s.color ?? palette[sIdx % palette.length];
            const dur = s.revealDurationFrames ?? 40;
            const p = interpolate(frame, [s.revealStartFrame, s.revealStartFrame + dur], [0, 1], {
              ...CLAMP,
              easing: Easing.out(Easing.cubic),
            });
            const xFirst = toX(0, s.points.length);
            const xLast = toX(Math.max(0, s.points.length - 1), s.points.length);
            const clipW = Math.max(0, (xLast - xFirst) * p + 6);
            return (
              <React.Fragment key={`defs-${sIdx}`}>
                <linearGradient id={`bpe-staged-area-${seed}-${sIdx}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={col} stopOpacity={isBlueprint ? 0.24 : 0.16} />
                  <stop offset="100%" stopColor={col} stopOpacity={0.0} />
                </linearGradient>
                <clipPath id={`bpe-staged-clip-${seed}-${sIdx}`}>
                  <rect x={xFirst - 2} y={cTop - 10} width={clipW} height={cH + 14} />
                </clipPath>
              </React.Fragment>
            );
          })}
        </defs>

        {/* Blueprint technical dashed horizontal reference guides */}
        {[0.25, 0.5, 0.75, 1.0].map((frac) => {
          const gy = baseY - frac * cH;
          return (
            <line
              key={`guide-${frac}`}
              x1={cLeft}
              y1={gy}
              x2={cLeft + cW}
              y2={gy}
              stroke={isBlueprint ? "rgba(255,255,255,0.22)" : "rgba(17,19,24,0.14)"}
              strokeWidth={1.2}
              strokeDasharray="6 6"
            />
          );
        })}

        {axes.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={fg} strokeWidth={2.8} strokeLinecap="round" />
        ))}

        {/* Small blueprint axis tick arrows */}
        <polygon points={`${cLeft},${cTop - 16} ${cLeft - 5},${cTop - 4} ${cLeft + 5},${cTop - 4}`} fill={fg} />
        <polygon points={`${cLeft + cW + 10},${baseY} ${cLeft + cW - 2},${baseY - 5} ${cLeft + cW - 2},${baseY + 5}`} fill={fg} />

        {xLabels.map((pt, i) => {
          const px = toX(i, xLabels.length);
          return (
            <g key={`xl-${i}`}>
              <line x1={px} y1={baseY - 5} x2={px} y2={baseY + 6} stroke={fg} strokeWidth={2} />
              <text
                x={px}
                y={baseY + 32}
                textAnchor="middle"
                fontFamily={V10_FONTS.mono}
                fontSize={16}
                fontWeight={700}
                fill={fg}
                opacity={0.86}
              >
                {pt.label}
              </text>
            </g>
          );
        })}

        {series.map((s, sIdx) => {
          const col = s.color ?? palette[sIdx % palette.length];
          const lineD = s.points
            .map((pt, i) => `${i === 0 ? "M" : "L"} ${toX(i, s.points.length).toFixed(1)} ${toY(pt.value).toFixed(1)}`)
            .join(" ");
          const xStart = toX(0, s.points.length);
          const xEnd = toX(Math.max(0, s.points.length - 1), s.points.length);
          const areaD = s.points.length >= 2 ? `${lineD} L ${xEnd.toFixed(1)} ${baseY.toFixed(1)} L ${xStart.toFixed(1)} ${baseY.toFixed(1)} Z` : "";
          const dur = s.revealDurationFrames ?? 40;
          const p = interpolate(frame, [s.revealStartFrame, s.revealStartFrame + dur], [0, 1], {
            ...CLAMP,
            easing: Easing.out(Easing.cubic),
          });
          if (p <= 0.01) return null;
          const ev = evolvePath(p, lineD);
          return (
            <g key={s.name}>
              {areaD && (
                <path
                  d={areaD}
                  fill={`url(#bpe-staged-area-${seed}-${sIdx})`}
                  clipPath={`url(#bpe-staged-clip-${seed}-${sIdx})`}
                />
              )}
              <path
                d={lineD}
                fill="none"
                stroke={col}
                strokeWidth={5.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={ev.strokeDasharray}
                strokeDashoffset={ev.strokeDashoffset}
              />
              {s.points.map((pt, i) => {
                const gate = i / Math.max(1, s.points.length - 1);
                const ptOp = interpolate(p, [Math.max(0, gate - 0.08), gate + 0.05], [0, 1], CLAMP);
                const px = toX(i, s.points.length);
                const py = toY(pt.value);
                const labelY = resolvedLabelY[sIdx][i];
                const collidesPrior =
                  sIdx > 0 &&
                  series.slice(0, sIdx).some((prev, pIdx) => {
                    const prevPt = prev.points[i];
                    if (!prevPt || !prevPt.displayValue) return false;
                    return Math.abs(resolvedLabelY[pIdx][i] - labelY) < 22 || Math.abs(toY(prevPt.value) - py) < 18;
                  });
                return (
                  <g key={`pt-${sIdx}-${i}`} opacity={ptOp}>
                    {/* Dashed vertical drop-extension line onto X-axis (classic technical blueprint style) */}
                    <line
                      x1={px}
                      y1={py + 9}
                      x2={px}
                      y2={baseY}
                      stroke={col}
                      strokeWidth={1.3}
                      strokeDasharray="4 5"
                      opacity={0.55}
                    />
                    <circle cx={px} cy={py} r={8} fill={dotFill} stroke={col} strokeWidth={3.8} />
                    {pt.displayValue && !collidesPrior && (
                      <text
                        x={px}
                        y={labelY}
                        textAnchor="middle"
                        fontFamily={V10_FONTS.mono}
                        fontSize={18}
                        fontWeight={700}
                        fill={isBorderless ? V10_COLORS.line : col}
                      >
                        {pt.displayValue}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}

        {calloutText && calloutOp > 0.05 && (() => {
          const calloutW = Math.min(370, cW * 0.44);
          const calloutH = 42;
          const candidates = [
            { x: cLeft + cW - calloutW - 8, y: cTop - 16 },
            { x: cLeft + (cW - calloutW) / 2, y: cTop - 16 },
            { x: cLeft + 24, y: cTop - 16 },
          ];
          let best = candidates[0];
          let bestClearance = -Infinity;
          for (const cand of candidates) {
            let minGap = 9999;
            for (const s of series) {
              const n = s.points.length;
              s.points.forEach((pt, idx) => {
                const px = toX(idx, n);
                if (px >= cand.x - 28 && px <= cand.x + calloutW + 28) {
                  const py = toY(pt.value);
                  const gap = py - (cand.y + calloutH);
                  if (gap < minGap) minGap = gap;
                }
              });
            }
            if (minGap > bestClearance) {
              bestClearance = minGap;
              best = cand;
            }
          }
          const calloutX = best.x;
          const calloutY = best.y;
          return (
            <g opacity={calloutOp}>
              <rect
                x={calloutX}
                y={calloutY}
                width={calloutW}
                height={calloutH}
                rx={4}
                fill={V10_COLORS.crimsonPillBg}
              />
              <text
                x={calloutX + calloutW / 2}
                y={calloutY + 27}
                textAnchor="middle"
                fontFamily={V10_FONTS.mono}
                fontSize={16}
                fontWeight={700}
                fill={V10_COLORS.crimsonPillText}
              >
                {formatBlueprintCaps(calloutText)}
              </text>
            </g>
          );
        })()}
      </svg>
    </div>
  );
};

export type BlueprintCompareBeatProps = {
  eyebrow: string;
  headline: string;
  drawingNumber?: string;
  accent?: string;
  tone?: "lit-drafting" | "cyanotype" | "deep-lab" | "obsidian-lab";
  children: React.ReactNode;
  vertical?: boolean;
  /** v12: opt out of subtle documentary camera drift on the inner compare stage (default false). */
  disableCameraDrift?: boolean;
  /** v12.3: opt out of CAD plotter header reveal (default false; finishes by frame 14). */
  disableHeaderReveal?: boolean;
};

/**
 * Blueprint Earth v11.2/v12 — Bright Architectural Cyanotype Comparison Beat.
 * Draws charts, data plots, and myth strikeouts directly onto the bright blueprint grid
 * (zero opaque frame-in-frame boxes) with subtle documentary camera drift.
 */
export const BlueprintCompareBeat: React.FC<BlueprintCompareBeatProps> = ({
  eyebrow,
  headline,
  drawingNumber,
  accent = V10_COLORS.brass,
  tone = "lit-drafting",
  children,
  vertical = false,
  disableCameraDrift = false,
  disableHeaderReveal = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const span = Math.max(45, durationInFrames - 1);
  const driftScale = disableCameraDrift
    ? 1.0
    : interpolate(frame, [0, span], [1.0, vertical ? 1.016 : 1.032], {
        ...CLAMP,
        easing: Easing.inOut(Easing.sin),
      });
  const driftX = disableCameraDrift
    ? 0
    : interpolate(frame, [0, span], vertical ? [3, -3] : [6, -6], {
        ...CLAMP,
        easing: Easing.inOut(Easing.sin),
      });

  return (
    <BlueprintPaper vertical={vertical} tone={tone} showFrame={!vertical}>
      <div
        style={{
          position: "absolute",
          top: vertical ? SAFE_9X16.top - 96 : 62,
          left: vertical ? SAFE_9X16.left : 86,
          right: vertical ? SAFE_9X16.right + 16 : 86,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          pointerEvents: "none",
          zIndex: 5,
        }}
      >
        <div>
          <TelemetryLabelType
            text={eyebrow}
            startFrame={0}
            durationFrames={10}
            fontSize={15}
            color={accent}
            letterSpacing="0.14em"
            disableReveal={disableHeaderReveal}
          />
          <BlueprintHeadlineReveal
            text={headline}
            startFrame={2}
            durationFrames={12}
            fontSize={vertical ? 50 : 66}
            lineHeight={0.95}
            color={V10_COLORS.line}
            cursorColor={accent}
            disableReveal={disableHeaderReveal}
            style={{ marginTop: 6 }}
          />
        </div>

        {drawingNumber && (
          <div
            style={{
              borderBottom: `1.5px solid rgba(255,255,255,0.45)`,
              padding: "4px 2px",
              fontFamily: V10_FONTS.mono,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.10em",
              color: V10_COLORS.lineMuted,
              whiteSpace: "nowrap",
            }}
          >
            {drawingNumber}
          </div>
        )}
      </div>

      <div
        style={{
          position: "absolute",
          top: vertical ? 292 : 206,
          bottom: vertical ? 616 : 78,
          left: vertical ? SAFE_9X16.left : 86,
          right: vertical ? SAFE_9X16.right + 20 : 86,
          display: "flex",
          flexDirection: vertical ? "column" : "row",
          gap: vertical ? 28 : 42,
          alignItems: "center",
          justifyContent: "center",
          transform: disableCameraDrift
            ? undefined
            : `translate3d(${driftX.toFixed(2)}px, 0, 0) scale(${driftScale.toFixed(4)})`,
          transformOrigin: "center center",
        }}
      >
        {children}
      </div>
    </BlueprintPaper>
  );
};

export type BlueprintSpecCardProps = {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  /** v11.2: default "direct-grid" (borderless blueprint annotation integrated directly on grid). */
  surface?: "direct-grid" | "paper-prop" | "blueprint-panel";
  accent?: "brass" | "crimson";
  /** v12.4: Optional bold stat callout (auto-styled as high-contrast #D91E36 pill + #FFFFFF ink on crimson, vivid brass on brass). */
  statBadge?: string;
  /** v12.4: Optional safe top-right corner-badge crimson X-slash (`92×74`) that never overlaps card copy. */
  debunked?: boolean | { startFrame?: number; durationFrames?: number };
  tiltDeg?: number;
  width?: number;
  height?: number;
  /** v11.3+: frame to begin staggered reveal (set >0 on second card in 2-card comparisons). */
  revealStartFrame?: number;
  /** v11.3+: frame delay between sequential child lines/elements (0 disables stagger). */
  staggerFrames?: number;
};

/**
 * Technical annotation / myth / spec module for Blueprint Compare & Mechanism beats.
 * Default `surface="direct-grid"` renders borderless directly onto the cyanotype blueprint grid
 * with sleek drafting corner ticks, dashed rule, built-in Signal Crimson `statBadge` & `debunked`
 * corner badge, SI-unit-safe headers, and progressive line-by-line reveal.
 */
export const BlueprintSpecCard: React.FC<BlueprintSpecCardProps> = ({
  eyebrow,
  title,
  children,
  surface = "direct-grid",
  accent = "brass",
  statBadge,
  debunked = false,
  tiltDeg = 0,
  width = 520,
  height,
  revealStartFrame = 0,
  staggerFrames = 8,
}) => {
  const frame = useCurrentFrame();
  const isDirect = surface === "direct-grid";
  const isPaper = surface === "paper-prop";
  const isCrimson = accent === "crimson";
  const accentHex = isCrimson ? V10_COLORS.crimsonPillBg : V10_COLORS.brass;

  const baseOp =
    staggerFrames > 0
      ? interpolate(frame, [revealStartFrame, revealStartFrame + 6], [revealStartFrame === 0 ? 0.9 : 0, 1], CLAMP)
      : 1;
  const titleShiftY =
    staggerFrames > 0
      ? interpolate(frame, [revealStartFrame + 1, revealStartFrame + 9], [8, 0], { ...CLAMP, easing: Easing.out(Easing.cubic) })
      : 0;
  const titleOp =
    staggerFrames > 0
      ? interpolate(frame, [revealStartFrame + 1, revealStartFrame + 7], [revealStartFrame === 0 ? 0.75 : 0, 1], CLAMP)
      : 1;
  const rulePct =
    staggerFrames > 0
      ? interpolate(frame, [revealStartFrame + 2, revealStartFrame + 11], [revealStartFrame === 0 ? 30 : 0, 100], {
          ...CLAMP,
          easing: Easing.out(Easing.cubic),
        })
      : 100;

  const statBadgeNode = statBadge ? (
    <div
      data-spec-stat-badge={accent}
      style={
        isCrimson
          ? {
              display: "inline-block",
              backgroundColor: V10_COLORS.crimsonPillBg,
              color: V10_COLORS.crimsonPillText,
              border: "1.5px solid rgba(255, 255, 255, 0.78)",
              boxShadow: "0 4px 12px rgba(6, 11, 21, 0.32)",
              padding: "5px 15px",
              borderRadius: 4,
              fontFamily: V10_FONTS.condensed,
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: "0.02em",
              marginBottom: children ? 10 : 0,
            }
          : {
              fontFamily: V10_FONTS.condensed,
              fontSize: 38,
              fontWeight: 700,
              color: isPaper ? V10_COLORS.paper : V10_COLORS.brass,
              marginBottom: children ? 8 : 0,
            }
      }
    >
      {formatBlueprintCaps(statBadge)}
    </div>
  ) : null;

  const debunkStart =
    typeof debunked === "object" ? (debunked.startFrame ?? revealStartFrame + 5) : revealStartFrame + 5;
  const debunkDur = typeof debunked === "object" ? (debunked.durationFrames ?? 8) : 8;

  const childItems = [
    ...(statBadgeNode ? [statBadgeNode] : []),
    ...React.Children.toArray(children),
  ];
  const renderStaggeredChildren = () =>
    staggerFrames <= 0
      ? childItems
      : childItems.map((child, idx) => {
          const st = revealStartFrame + 3 + idx * staggerFrames;
          const cOp = interpolate(frame, [st, st + 5], [0, 1], CLAMP);
          const cY = interpolate(frame, [st, st + 7], [10, 0], { ...CLAMP, easing: Easing.out(Easing.cubic) });
          return (
            <div key={idx} style={{ opacity: cOp, transform: `translate3d(0, ${cY.toFixed(1)}px, 0)` }}>
              {child}
            </div>
          );
        });

  if (isDirect) {
    return (
      <div
        data-spec-surface="direct-grid"
        style={{
          position: "relative",
          width,
          height,
          padding: "18px 22px",
          boxSizing: "border-box",
          overflow: "visible",
          opacity: baseOp,
        }}
      >
        {/* Minimal blueprint drafting corner crop ticks (NO opaque box, NO frame-in-frame) */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 18, height: 18, borderTop: `2px solid ${accentHex}`, borderLeft: `2px solid ${accentHex}` }} />
        <div style={{ position: "absolute", top: 0, right: 0, width: 18, height: 18, borderTop: `2px solid rgba(255,255,255,0.55)`, borderRight: `2px solid rgba(255,255,255,0.55)` }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, width: 18, height: 18, borderBottom: `2px solid rgba(255,255,255,0.55)`, borderLeft: `2px solid rgba(255,255,255,0.55)` }} />
        <div style={{ position: "absolute", bottom: 0, right: 0, width: 18, height: 18, borderBottom: `2px solid ${accentHex}`, borderRight: `2px solid ${accentHex}` }} />

        {eyebrow && (
          <div
            style={{
              display: "inline-block",
              backgroundColor: isCrimson ? V10_COLORS.crimsonPillBg : "transparent",
              border: isCrimson ? "2px solid #FFFFFF" : "none",
              boxShadow: isCrimson ? "0 4px 12px rgba(6, 11, 21, 0.38)" : "none",
              padding: isCrimson ? "6px 14px" : 0,
              borderRadius: isCrimson ? 4 : 0,
              fontFamily: V10_FONTS.mono,
              fontSize: isCrimson ? 16 : 15,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: isCrimson ? V10_COLORS.crimsonPillText : accentHex,
              marginBottom: 10,
            }}
          >
            {formatBlueprintCaps(eyebrow)}
          </div>
        )}
        <div
          style={{
            fontFamily: V10_FONTS.condensed,
            fontSize: 40,
            fontWeight: 700,
            lineHeight: 1.0,
            color: V10_COLORS.line,
            paddingBottom: 12,
            paddingRight: debunked ? 98 : 0,
            opacity: titleOp,
            transform: `translate3d(0, ${titleShiftY.toFixed(1)}px, 0)`,
          }}
        >
          {formatBlueprintCaps(title)}
        </div>
        <div style={{ position: "relative", width: `${rulePct.toFixed(1)}%`, borderBottom: "1px dashed rgba(255,255,255,0.34)" }}>
          {rulePct >= 99 && (() => {
            const ruleShimmer = ((Math.max(0, frame - (revealStartFrame + 18)) % 60) / 60) * 82;
            return (
              <div
                data-rule-shimmer="true"
                style={{
                  position: "absolute",
                  top: -1,
                  left: `${ruleShimmer.toFixed(1)}%`,
                  width: "18%",
                  height: 2,
                  backgroundColor: accentHex,
                  opacity: 0.72,
                }}
              />
            );
          })()}
        </div>
        <div
          style={{
            position: "relative",
            marginTop: 14,
            fontFamily: V10_FONTS.body,
            fontSize: 22,
            lineHeight: 1.4,
            color: V10_COLORS.line,
          }}
        >
          {renderStaggeredChildren()}
        </div>

        {debunked && (
          <div style={{ position: "absolute", top: 10, right: 14, width: 92, height: 74, pointerEvents: "none" }}>
            <BlueprintMarkerAnnotate
              kind="x-slash"
              placement="corner-badge"
              width={92}
              height={74}
              startFrame={debunkStart}
              durationFrames={debunkDur}
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      data-spec-surface={surface}
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: isPaper ? V10_COLORS.deskPaper : V10_COLORS.boxBg,
        border: `${V10_STROKE.standard}px solid ${isPaper ? V10_COLORS.paper : V10_COLORS.lineMuted}`,
        borderTop: `8px solid ${isCrimson ? V10_COLORS.crimsonPillBg : V10_COLORS.brass}`,
        padding: "22px 26px",
        boxSizing: "border-box",
        boxShadow: "0 22px 44px rgba(5, 14, 28, 0.44)",
        transform: tiltDeg !== 0 ? `rotate(${tiltDeg}deg)` : undefined,
        overflow: "hidden",
      }}
    >
      {eyebrow && (
        <div
          style={{
            display: "inline-block",
            backgroundColor: isCrimson && !isPaper ? V10_COLORS.crimsonPillBg : "transparent",
            padding: isCrimson && !isPaper ? "3px 10px" : 0,
            borderRadius: isCrimson && !isPaper ? 3 : 0,
            fontFamily: V10_FONTS.mono,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.10em",
            color: isCrimson ? (isPaper ? V10_COLORS.crimson : V10_COLORS.crimsonPillText) : V10_COLORS.brass,
            marginBottom: 6,
          }}
        >
          {formatBlueprintCaps(eyebrow)}
        </div>
      )}
      <div
        style={{
          fontFamily: V10_FONTS.condensed,
          fontSize: 34,
          fontWeight: 700,
          lineHeight: 1.0,
          color: isPaper ? V10_COLORS.deskInk : V10_COLORS.line,
          paddingRight: debunked ? 98 : 0,
        }}
      >
        {formatBlueprintCaps(title)}
      </div>
      <div style={{ marginTop: 14 }}>
        {statBadgeNode}
        {children}
      </div>

      {debunked && (
        <div style={{ position: "absolute", top: 10, right: 14, width: 92, height: 74, pointerEvents: "none" }}>
          <BlueprintMarkerAnnotate
            kind="x-slash"
            placement="corner-badge"
            width={92}
            height={74}
            startFrame={debunkStart}
            durationFrames={debunkDur}
          />
        </div>
      )}
    </div>
  );
};

export type BlueprintBarRow = {
  label: string;
  value: number;
  displayValue: string;
  tone?: "cyan" | "brass" | "crimson";
  unitNote?: string;
};

export type BlueprintBarChartProps = {
  title: string;
  subtitle?: string;
  rows: BlueprintBarRow[];
  maxValue?: number;
  startFrame?: number;
  rowStaggerFrames?: number;
  barDurationFrames?: number;
  /** Default false — borderless direct-on-grid architectural blueprint chart. */
  framed?: boolean;
  width?: number;
  height?: number;
  disableHeaderReveal?: boolean;
};

/**
 * Blueprint Earth v12.3/v12.4 — Direct-on-Grid Horizontal Engineering Bar Chart with Synced Telemetry Labels
 * and leading-edge CAD caliper registration pointers.
 * Uses crisp 45-degree architectural drafting-hatch SVG patterns in cyanotype/brass/crimson (zero cream/serif,
 * zero CSS blur) with monospace labels typing in exact sync with each bar's horizontal sweep.
 */
export const BlueprintBarChart: React.FC<BlueprintBarChartProps> = ({
  title,
  subtitle,
  rows,
  maxValue,
  startFrame = 0,
  rowStaggerFrames = 16,
  barDurationFrames = 22,
  framed = false,
  width = 960,
  height = 520,
  disableHeaderReveal = false,
}) => {
  const frame = useCurrentFrame();
  const topVal = maxValue ?? Math.max(...rows.map((r) => Math.abs(r.value)), 1) * 1.15;
  const padX = framed ? 28 : 8;
  const innerW = width - padX * 2;
  const barMaxW = Math.max(260, innerW - 230);
  const barH = Math.min(60, Math.max(44, Math.floor((height - 150) / Math.max(1, rows.length) - 42)));
  const rowGap = Math.max(18, Math.min(28, Math.floor((height - 140 - rows.length * (barH + 38)) / Math.max(1, rows.length))));

  const tonePalette = {
    cyan: { fill: "rgba(56, 189, 248, 0.56)", hatch: "rgba(248, 250, 253, 0.65)", stroke: "#FFFFFF", text: V10_COLORS.line },
    brass: { fill: "rgba(245, 200, 75, 0.56)", hatch: "rgba(255, 244, 200, 0.85)", stroke: V10_COLORS.brass, text: V10_COLORS.brass },
    crimson: { fill: "rgba(217, 30, 54, 0.72)", hatch: "rgba(255, 255, 255, 0.68)", stroke: "#FFFFFF", text: "#FFFFFF" },
  };

  return (
    <div
      data-blueprint-bar-chart="true"
      data-chart-framed={framed ? "true" : "false"}
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: framed ? V10_COLORS.boxBg : "transparent",
        border: framed ? `${V10_STROKE.standard}px solid ${V10_COLORS.lineMuted}` : "none",
        borderTop: framed ? `8px solid ${V10_COLORS.brass}` : "none",
        padding: framed ? "22px 28px" : "6px 8px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ paddingBottom: 12, borderBottom: "1px dashed rgba(255,255,255,0.34)" }}>
        <BlueprintHeadlineReveal
          text={title}
          startFrame={startFrame}
          durationFrames={12}
          fontSize={40}
          lineHeight={1.0}
          color={V10_COLORS.line}
          cursorColor={V10_COLORS.brass}
          disableReveal={disableHeaderReveal}
        />
        {subtitle && (
          <TelemetryLabelType
            text={subtitle}
            startFrame={startFrame < 0 ? startFrame : startFrame + 4}
            durationFrames={10}
            fontSize={16}
            color={V10_COLORS.lineMuted}
            letterSpacing="0.08em"
            showCursor={false}
            disableReveal={disableHeaderReveal}
            style={{ marginTop: 6 }}
          />
        )}
      </div>

      <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: rowGap }}>
        {rows.map((row, idx) => {
          const tKey = row.tone ?? "cyan";
          const pal = tonePalette[tKey];
          const rowStart = startFrame < 0 ? -100 : startFrame + 12 + idx * rowStaggerFrames;
          const p =
            startFrame < 0
              ? 1
              : interpolate(frame, [rowStart, rowStart + barDurationFrames], [0, 1], {
                  ...CLAMP,
                  easing: Easing.out(Easing.cubic),
                });
          const lblP =
            startFrame < 0
              ? 1
              : interpolate(frame, [rowStart, rowStart + Math.round(barDurationFrames * 0.72)], [0, 1], {
                  ...CLAMP,
                  easing: Easing.out(Easing.quad),
                });
          const valOp = startFrame < 0 ? 1 : interpolate(p, [0.55, 0.98], [0, 1], CLAMP);
          const barW = Math.max(24, (Math.abs(row.value) / topVal) * barMaxW) * p;
          const patId = `bpe-hatch-${tKey}-${idx}`;

          return (
            <div key={idx} style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <TelemetryLabelType
                  text={row.label}
                  progress={lblP}
                  fontSize={19}
                  color={tKey === "brass" ? V10_COLORS.brass : V10_COLORS.line}
                  letterSpacing="0.07em"
                  showCursor={lblP > 0.04 && lblP < 0.94}
                  disableReveal={disableHeaderReveal && startFrame < 0}
                />
                {row.unitNote && (
                  <span
                    style={{
                      fontFamily: V10_FONTS.mono,
                      fontSize: 16,
                      color: V10_COLORS.lineMuted,
                      opacity: valOp,
                    }}
                  >
                    {formatBlueprintCaps(row.unitNote)}
                  </span>
                )}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <svg width={barMaxW + 10} height={barH + 10} viewBox={`0 -4 ${barMaxW + 10} ${barH + 10}`} style={{ overflow: "visible", flexShrink: 0 }}>
                  <defs>
                    <pattern id={patId} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <rect width="10" height="10" fill={pal.fill} />
                      <line x1="0" y1="0" x2="0" y2="10" stroke={pal.hatch} strokeWidth="2.2" />
                    </pattern>
                  </defs>
                  {/* Technical reference grid ticks (25/50/75/100%) */}
                  {[0.25, 0.5, 0.75, 1.0].map((frac) => (
                    <line
                      key={frac}
                      x1={2 + barMaxW * frac}
                      y1={0}
                      x2={2 + barMaxW * frac}
                      y2={barH + 2}
                      stroke="rgba(255,255,255,0.18)"
                      strokeWidth={1}
                      strokeDasharray="3 4"
                    />
                  ))}
                  <line x1={2} y1={barH + 2} x2={barMaxW + 2} y2={barH + 2} stroke="rgba(255,255,255,0.34)" strokeWidth={1.3} />
                  {barW > 1 && (
                    <>
                      <rect x={2} y={2} width={barW} height={barH - 2} fill={`url(#${patId})`} stroke={pal.stroke} strokeWidth={2.2} />
                      {/* Leading-edge precision CAD caliper jaw & pointer triangle */}
                      <line x1={2 + barW} y1={-3} x2={2 + barW} y2={barH + 4} stroke={pal.stroke} strokeWidth={3} />
                      <polygon
                        data-caliper-tick="true"
                        points={`${2 + barW},-4 ${2 + barW - 5},-10 ${2 + barW + 5},-10`}
                        fill={pal.stroke}
                      />
                    </>
                  )}
                </svg>

                <div
                  style={{
                    fontFamily: V10_FONTS.mono,
                    fontSize: 22,
                    fontWeight: 700,
                    color: pal.text,
                    backgroundColor: tKey === "crimson" ? V10_COLORS.crimsonPillBg : "transparent",
                    padding: tKey === "crimson" ? "4px 12px" : "2px 0",
                    borderRadius: tKey === "crimson" ? 4 : 0,
                    opacity: valOp,
                    whiteSpace: "nowrap",
                  }}
                >
                  {row.displayValue}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export type BlueprintVersusCardSpec = {
  eyebrow?: string;
  title: string;
  statBadge?: string;
  body: React.ReactNode;
  accent?: "brass" | "crimson";
  debunked?: boolean | { startFrame?: number; durationFrames?: number };
};

export type BlueprintVersusBeatProps = {
  eyebrow: string;
  headline: string;
  drawingNumber?: string;
  tone?: "lit-drafting" | "cyanotype" | "deep-lab" | "obsidian-lab";
  leftCard: BlueprintVersusCardSpec;
  rightCard: BlueprintVersusCardSpec;
  /** Path relative to public/ for center 2.5D hardware specimen cutout (breathing float animation) */
  cutoutSrc?: string;
  cutoutWidth?: number;
  cutoutHeight?: number;
  /** Optional center connector badge between cards (default "VS") */
  connectorLabel?: string;
  /** Stagger reveal start frame for the right/bottom comparison card (default 24 on 16:9, 8 on 9:16) */
  rightRevealStartFrame?: number;
  vertical?: boolean;
  disableCameraDrift?: boolean;
  disableHeaderReveal?: boolean;
};

/**
 * Blueprint Earth v12.4 — Unified High-Craft 2-Card + 2.5D Floating Specimen Comparison Beat.
 * Replaces repetitive 3-column `BlueprintCompareBeat` + `BlueprintSpecCard` + `<Img>` boilerplate,
 * locking in staggered Card-2 reveal, built-in Signal Crimson `statBadge` & `debunked` corner badge,
 * and a breathing 2.5D hardware specimen anchored on an animated CAD datum axis.
 */
export const BlueprintVersusBeat: React.FC<BlueprintVersusBeatProps> = ({
  eyebrow,
  headline,
  drawingNumber,
  tone = "lit-drafting",
  leftCard,
  rightCard,
  cutoutSrc,
  cutoutWidth,
  cutoutHeight,
  connectorLabel = "VS",
  rightRevealStartFrame,
  vertical = false,
  disableCameraDrift = false,
  disableHeaderReveal = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardW = vertical ? 720 : 520;
  const imgW = cutoutWidth ?? (vertical ? 230 : 320);
  const imgH = cutoutHeight ?? (vertical ? 195 : 290);
  const floatY = Math.sin(frame * 0.09) * 5;
  const centerPop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 170 } });
  const rightReveal = rightRevealStartFrame ?? (vertical ? 6 : 10);
  const renderCardBody = (body: React.ReactNode) =>
    typeof body === "string" ? (
      <div style={{ fontFamily: V10_FONTS.body, fontSize: vertical ? 20 : 21, color: V10_COLORS.line, lineHeight: 1.32 }}>
        {body}
      </div>
    ) : (
      body
    );

  return (
    <BlueprintCompareBeat
      eyebrow={eyebrow}
      headline={headline}
      drawingNumber={drawingNumber}
      tone={tone}
      vertical={vertical}
      disableCameraDrift={disableCameraDrift}
      disableHeaderReveal={disableHeaderReveal}
    >
      <div
        data-blueprint-versus-beat="true"
        style={{
          display: "flex",
          flexDirection: vertical ? "column" : "row",
          gap: vertical ? 14 : 36,
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <BlueprintSpecCard
          eyebrow={leftCard.eyebrow}
          title={leftCard.title}
          statBadge={leftCard.statBadge}
          accent={leftCard.accent ?? "crimson"}
          debunked={leftCard.debunked}
          width={cardW}
          staggerFrames={4}
        >
          {renderCardBody(leftCard.body)}
        </BlueprintSpecCard>

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minWidth: vertical ? undefined : Math.max(120, imgW),
            opacity: Math.min(1, centerPop * 1.4),
            transform: `scale(${(0.92 + centerPop * 0.08).toFixed(4)})`,
          }}
        >
          {!vertical && (
            <div
              aria-hidden
              style={{
                position: "absolute",
                top: -24,
                bottom: -24,
                left: "50%",
                width: 1,
                borderLeft: "1.5px dashed rgba(248, 250, 253, 0.34)",
                pointerEvents: "none",
              }}
            />
          )}
          {cutoutSrc && (
            <Img
              src={staticFile(cutoutSrc)}
              style={{
                width: imgW,
                height: imgH,
                objectFit: "contain",
                transform: `translate3d(0, ${floatY.toFixed(1)}px, 0)`,
                filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.48))",
                position: "relative",
                zIndex: 2,
              }}
            />
          )}
          {connectorLabel && (
            <div
              style={{
                position: "relative",
                zIndex: 3,
                marginTop: cutoutSrc ? 10 : 0,
                backgroundColor: "rgba(10, 31, 58, 0.94)",
                border: `2px solid ${V10_COLORS.brass}`,
                padding: "4px 14px",
                borderRadius: 4,
                fontFamily: V10_FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.10em",
                color: V10_COLORS.brass,
              }}
            >
              {formatBlueprintCaps(connectorLabel)}
            </div>
          )}
        </div>

        <BlueprintSpecCard
          eyebrow={rightCard.eyebrow}
          title={rightCard.title}
          statBadge={rightCard.statBadge}
          accent={rightCard.accent ?? "brass"}
          debunked={rightCard.debunked}
          width={cardW}
          revealStartFrame={rightReveal}
          staggerFrames={4}
        >
          {renderCardBody(rightCard.body)}
        </BlueprintSpecCard>
      </div>
    </BlueprintCompareBeat>
  );
};
