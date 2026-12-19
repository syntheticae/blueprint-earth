import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * Ep02 Signature Craft Upgrade #1:
 * Animated Archival Elevation Cross-Section & Gravity-Lock Water-Level Stepper
 * paired with a precision physical Vernier Altitude Gauge (+0.0m -> +26.0m)
 * and live buried 5.5m culvert gravity flow indicators (ZERO pumps!).
 *
 * Strict Editorial Palette (World A Warm Archival Drafting Paper):
 *   Paper #F2EDE4 | Blueprint Navy #0E2A4D | Pitch Ink #111318 | Signal Crimson #D91E36
 */
export const PanamaElevationLockStepper: React.FC<{
  vertical?: boolean;
  focusMode?: "full-climb" | "culvert-hydraulics";
  eyebrow?: string;
  headline?: string;
}> = ({
  vertical = false,
  focusMode = "full-climb",
  eyebrow = "ELEVATION PROFILE // ATLANTIC → GATUN LAKE",
  headline = "3-STEP GRAVITY STAIRCASE",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Normalized progression 0..1 across the scene
  const prog = interpolate(frame, [10, Math.max(24, durationInFrames - 18)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.quad),
  });

  // 3-step hydraulic choreography:
  // [0.00..0.28]: Chamber 1 fills (0.0 -> 8.7m), ship rises inside Ch1
  // [0.28..0.38]: Gate 1-2 opens, ship glides horizontally into Ch2
  // [0.38..0.64]: Chamber 2 fills (8.7 -> 17.3m), ship rises inside Ch2
  // [0.64..0.74]: Gate 2-3 opens, ship glides horizontally into Ch3
  // [0.74..0.94]: Chamber 3 fills (17.3 -> 26.0m), ship rises to Gatun Lake
  // [0.94..1.00]: Upper gate opens, ship cruises into Gatun Lake (+26.0m)
  const fill1 = interpolate(prog, [0.02, 0.27], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const move12 = interpolate(prog, [0.27, 0.37], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const fill2 = interpolate(prog, [0.38, 0.63], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const move23 = interpolate(prog, [0.63, 0.73], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const fill3 = interpolate(prog, [0.74, 0.93], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const moveLake = interpolate(prog, [0.93, 1.0], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  // Active valve highlights (only open while chamber is actively filling)
  const valve1Open = prog >= 0.02 && prog <= 0.27;
  const valve2Open = prog >= 0.38 && prog <= 0.63;
  const valve3Open = prog >= 0.74 && prog <= 0.93;

  // Ship altitude in meters (0.0m -> 26.0m)
  const altitudeM = fill1 * 8.7 + fill2 * 8.6 + fill3 * 8.7;
  const totalLitersM = Math.round((altitudeM / 26.0) * 197);

  // Chamber water levels in meters
  const wl1 = fill1 * 8.7;
  const wl2 = 8.7 + fill2 * 8.6;
  const wl3 = 17.3 + fill3 * 8.7;

  // Coordinate space for SVG cross-section diagram
  const svgW = vertical ? 920 : 1420;
  const svgH = vertical ? 760 : 690;

  // Mapping elevation meters (-4m floor to 30m top) -> SVG Y
  const baseFloorY = vertical ? 565 : 515;
  const pxPerMeter = vertical ? 11.4 : 12.2;
  const mToY = (m: number) => baseFloorY - m * pxPerMeter;

  // Chamber X spans
  const seaX0 = 30;
  const c1X0 = vertical ? 94 : 185;
  const cW = vertical ? 180 : 292;
  const c2X0 = c1X0 + cW + 26;
  const c3X0 = c2X0 + cW + 26;
  const lakeX0 = c3X0 + cW + 26;
  const lakeX1 = svgW - 24;

  // Ship horizontal center X
  const shipCenterX =
    c1X0 +
    cW * 0.5 +
    move12 * (c2X0 - c1X0) +
    move23 * (c3X0 - c2X0) +
    moveLake * (lakeX0 + 100 - (c3X0 + cW * 0.5));
  const shipWaterY = mToY(altitudeM);

  // Animated gravity flow dash offset inside underground culvert
  const flowDashOffset = -frame * 2.8;

  // Vernier altitude gauge tick definitions (0m..30m)
  const gaugeTicks = Array.from({ length: 31 }, (_, i) => i);
  const vernierY = interpolate(altitudeM, [0, 30], [vertical ? 500 : 540, vertical ? 60 : 60], CLAMP);

  const stageLabel =
    altitudeM < 8.6
      ? "STAGE 01 // LOWER LOCK FILLING"
      : altitudeM < 17.2
        ? "STAGE 02 // MIDDLE LOCK RISING"
        : altitudeM < 25.8
          ? "STAGE 03 // UPPER LOCK EQUALIZING"
          : "SUMMIT REACHED // GATUN LAKE (+26.0M)";

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paperWarm, overflow: "hidden" }}>
      {/* Warm Fibrous Archival Drafting Paper Texture */}
      <Img
        src={staticFile("media/ep01_v3/paper_texture_warm.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.04)",
        }}
      />

      {/* Fine Blueprint Navy Architectural Drafting Grid */}
      <svg
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="ep02DraftGridMinor" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(14,42,77,0.055)" strokeWidth="1" />
          </pattern>
          <pattern id="ep02DraftGridMajor" width="96" height="96" patternUnits="userSpaceOnUse">
            <rect width="96" height="96" fill="url(#ep02DraftGridMinor)" />
            <path d="M 96 0 L 0 0 0 96" fill="none" stroke="rgba(14,42,77,0.12)" strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ep02DraftGridMajor)" />
      </svg>

      {/* Top Editorial Drafting Header Block */}
      <div
        style={{
          position: "absolute",
          top: vertical ? 175 : 46,
          left: vertical ? 54 : 68,
          right: vertical ? 165 : 68,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          borderBottom: `2.5px solid ${EDITORIAL.blueprintNavy}`,
          paddingBottom: vertical ? 12 : 14,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: vertical ? 15 : 16,
              fontWeight: 700,
              letterSpacing: 3,
              color: EDITORIAL.blueprintNavy,
              marginBottom: 4,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              fontFamily: FONTS.condensed,
              fontSize: vertical ? 54 : 62,
              fontWeight: 700,
              lineHeight: 0.94,
              letterSpacing: 0.5,
              color: EDITORIAL.paperInk,
              textTransform: "uppercase",
            }}
          >
            {headline}
          </div>
        </div>

        {!vertical && (
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                backgroundColor: EDITORIAL.blueprintNavy,
                color: EDITORIAL.paperWarm,
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 2,
                padding: "8px 16px",
              }}
            >
              {stageLabel}
            </div>
            <div
              style={{
                border: `2px solid ${EDITORIAL.collageRed}`,
                color: EDITORIAL.collageRed,
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 2,
                padding: "6px 14px",
              }}
            >
              PUMPS: ZERO (GRAVITY ONLY)
            </div>
          </div>
        )}
      </div>

      {/* Main Layout: Left/Center Architectural Cross-Section + Right Physical Vernier Gauge */}
      <div
        style={{
          position: "absolute",
          top: vertical ? 310 : 178,
          left: vertical ? 44 : 58,
          right: vertical ? 160 : 58,
          bottom: vertical ? 605 : 120,
          display: "flex",
          flexDirection: vertical ? "column" : "row",
          gap: vertical ? 14 : 28,
          alignItems: "stretch",
        }}
      >
        {/* Cross-Section SVG Plate */}
        <div
          style={{
            flex: 1,
            position: "relative",
            border: `2px solid ${EDITORIAL.blueprintNavy}`,
            backgroundColor: "rgba(242, 237, 228, 0.58)",
            boxShadow: "0 14px 36px rgba(14,42,77,0.12)",
            overflow: "hidden",
          }}
        >
          <svg
            width="100%"
            height="100%"
            viewBox={`0 0 ${svgW} ${svgH}`}
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              {/* Architectural Concrete Hatch Pattern */}
              <pattern id="concreteHatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="12" stroke="rgba(17,19,24,0.22)" strokeWidth="1.5" />
              </pattern>
              {/* Blueprint Water Cross-Line Texture */}
              <pattern id="waterLines" width="28" height="10" patternUnits="userSpaceOnUse">
                <line x1="0" y1="5" x2="20" y2="5" stroke="rgba(242,237,228,0.28)" strokeWidth="1.2" />
              </pattern>
            </defs>

            {/* Horizontal Elevation Datum Lines (0m, 8.7m, 17.3m, 26.0m) */}
            {[
              { m: 0, lbl: vertical ? "0M" : "0.0M SEA" },
              { m: 8.7, lbl: vertical ? "+8.7M" : "+8.7M STEP 1" },
              { m: 17.3, lbl: vertical ? "+17.3M" : "+17.3M STEP 2" },
              { m: 26.0, lbl: vertical ? "+26M" : "+26.0M GATUN" },
            ].map((d) => {
              const y = mToY(d.m);
              const reached = altitudeM >= d.m - 0.3;
              return (
                <g key={d.m}>
                  <line
                    x1={20}
                    y1={y}
                    x2={svgW - 20}
                    y2={y}
                    stroke={reached ? EDITORIAL.collageRed : "rgba(14,42,77,0.25)"}
                    strokeWidth={reached ? 1.8 : 1}
                    strokeDasharray={d.m === 26.0 ? "8 5" : "4 6"}
                  />
                  <text
                    x={vertical ? 18 : 30}
                    y={y - 7}
                    fill={reached ? EDITORIAL.collageRed : EDITORIAL.blueprintNavy}
                    fontFamily={FONTS.mono}
                    fontSize={vertical ? 13 : 14}
                    fontWeight="700"
                    letterSpacing="1.0"
                  >
                    {d.lbl}
                  </text>
                </g>
              );
            })}

            {/* Atlantic Sea Approach Water (0m) */}
            <rect
              x={seaX0}
              y={mToY(0)}
              width={c1X0 - seaX0}
              height={svgH - mToY(0) - 55}
              fill="rgba(14, 42, 77, 0.36)"
            />

            {/* CHAMBER 1 WATER COLUMN (0 -> 8.7m) */}
            <rect
              x={c1X0}
              y={mToY(wl1)}
              width={cW}
              height={baseFloorY + 60 - mToY(wl1)}
              fill="rgba(14, 42, 77, 0.62)"
            />
            <rect
              x={c1X0}
              y={mToY(wl1)}
              width={cW}
              height={baseFloorY + 60 - mToY(wl1)}
              fill="url(#waterLines)"
            />
            <line x1={c1X0} y1={mToY(wl1)} x2={c1X0 + cW} y2={mToY(wl1)} stroke={EDITORIAL.blueprintNavy} strokeWidth="3.5" />

            {/* CHAMBER 2 WATER COLUMN (8.7 -> 17.3m) */}
            <rect
              x={c2X0}
              y={mToY(wl2)}
              width={cW}
              height={mToY(4.5) - mToY(wl2)}
              fill="rgba(14, 42, 77, 0.68)"
            />
            <rect
              x={c2X0}
              y={mToY(wl2)}
              width={cW}
              height={mToY(4.5) - mToY(wl2)}
              fill="url(#waterLines)"
            />
            <line x1={c2X0} y1={mToY(wl2)} x2={c2X0 + cW} y2={mToY(wl2)} stroke={EDITORIAL.blueprintNavy} strokeWidth="3.5" />

            {/* CHAMBER 3 WATER COLUMN (17.3 -> 26.0m) */}
            <rect
              x={c3X0}
              y={mToY(wl3)}
              width={cW}
              height={mToY(13.0) - mToY(wl3)}
              fill="rgba(14, 42, 77, 0.74)"
            />
            <rect
              x={c3X0}
              y={mToY(wl3)}
              width={cW}
              height={mToY(13.0) - mToY(wl3)}
              fill="url(#waterLines)"
            />
            <line x1={c3X0} y1={mToY(wl3)} x2={c3X0 + cW} y2={mToY(wl3)} stroke={EDITORIAL.blueprintNavy} strokeWidth="3.5" />

            {/* GATUN LAKE ELEVATED RESERVOIR (+26.0M!) */}
            <rect
              x={lakeX0}
              y={mToY(26.0)}
              width={lakeX1 - lakeX0}
              height={mToY(19.5) - mToY(26.0)}
              fill="rgba(14, 42, 77, 0.80)"
            />
            <rect
              x={lakeX0}
              y={mToY(26.0)}
              width={lakeX1 - lakeX0}
              height={mToY(19.5) - mToY(26.0)}
              fill="url(#waterLines)"
            />
            <line x1={lakeX0} y1={mToY(26.0)} x2={lakeX1} y2={mToY(26.0)} stroke={EDITORIAL.blueprintNavy} strokeWidth="4" />

            {/* Stepped Concrete Bedrock Foundation + Hatched Masonry Profile */}
            <path
              d={[
                `M ${seaX0} ${baseFloorY + 60}`,
                `L ${c1X0 + cW} ${baseFloorY + 60}`,
                `L ${c1X0 + cW} ${mToY(4.5)}`,
                `L ${c2X0 + cW} ${mToY(4.5)}`,
                `L ${c2X0 + cW} ${mToY(13.0)}`,
                `L ${c3X0 + cW} ${mToY(13.0)}`,
                `L ${c3X0 + cW} ${mToY(19.5)}`,
                `L ${lakeX1} ${mToY(19.5)}`,
                `L ${lakeX1} ${svgH - 22}`,
                `L ${seaX0} ${svgH - 22} Z`,
              ].join(" ")}
              fill="#D9D1C0"
              stroke={EDITORIAL.paperInk}
              strokeWidth="2.5"
            />
            <path
              d={[
                `M ${seaX0} ${baseFloorY + 60}`,
                `L ${c1X0 + cW} ${baseFloorY + 60}`,
                `L ${c1X0 + cW} ${mToY(4.5)}`,
                `L ${c2X0 + cW} ${mToY(4.5)}`,
                `L ${c2X0 + cW} ${mToY(13.0)}`,
                `L ${c3X0 + cW} ${mToY(13.0)}`,
                `L ${c3X0 + cW} ${mToY(19.5)}`,
                `L ${lakeX1} ${mToY(19.5)}`,
                `L ${lakeX1} ${svgH - 22}`,
                `L ${seaX0} ${svgH - 22} Z`,
              ].join(" ")}
              fill="url(#concreteHatch)"
            />

            {/* Buried 5.5m Main Gravity Culvert Conduit Inside Concrete Walls */}
            <path
              d={`M ${lakeX0 + 48} ${mToY(22.2)} L ${lakeX0 + 48} ${baseFloorY + 86} L ${c1X0 + cW * 0.5} ${baseFloorY + 86}`}
              fill="none"
              stroke={EDITORIAL.paperInk}
              strokeWidth={focusMode === "culvert-hydraulics" ? 26 : 20}
              strokeLinejoin="round"
            />
            <path
              d={`M ${lakeX0 + 48} ${mToY(22.2)} L ${lakeX0 + 48} ${baseFloorY + 86} L ${c1X0 + cW * 0.5} ${baseFloorY + 86}`}
              fill="none"
              stroke={EDITORIAL.blueprintNavy}
              strokeWidth={focusMode === "culvert-hydraulics" ? 18 : 13}
              strokeLinejoin="round"
            />
            {/* Animated Gravity Flow Arrows pulsing from Gatun Lake -> Chambers */}
            <path
              d={`M ${lakeX0 + 48} ${mToY(22.2)} L ${lakeX0 + 48} ${baseFloorY + 86} L ${c1X0 + cW * 0.5} ${baseFloorY + 86}`}
              fill="none"
              stroke={EDITORIAL.paperWarm}
              strokeWidth="4"
              strokeDasharray="14 14"
              strokeDashoffset={flowDashOffset}
              strokeLinejoin="round"
            />

            {/* Vertical Floor-Port Culvert Risers + Rising-Stem Valves into Each Chamber */}
            {[
              { x: c1X0 + cW * 0.5, topY: baseFloorY + 56, open: valve1Open, id: "V-01" },
              { x: c2X0 + cW * 0.5, topY: mToY(4.5), open: valve2Open, id: "V-02" },
              { x: c3X0 + cW * 0.5, topY: mToY(13.0), open: valve3Open, id: "V-03" },
            ].map((v) => (
              <g key={v.id}>
                <line
                  x1={v.x}
                  y1={baseFloorY + 86}
                  x2={v.x}
                  y2={v.topY}
                  stroke={v.open ? EDITORIAL.collageRed : EDITORIAL.paperInk}
                  strokeWidth="12"
                />
                {v.open && (
                  <line
                    x1={v.x}
                    y1={baseFloorY + 86}
                    x2={v.x}
                    y2={v.topY - 22}
                    stroke={EDITORIAL.paperWarm}
                    strokeWidth="4"
                    strokeDasharray="8 8"
                    strokeDashoffset={flowDashOffset * 1.4}
                  />
                )}
                {/* Valve Node Indicator */}
                <circle
                  cx={v.x}
                  cy={baseFloorY + 86}
                  r={v.open ? 12 : 9}
                  fill={v.open ? EDITORIAL.collageRed : EDITORIAL.paperWarm}
                  stroke={EDITORIAL.paperInk}
                  strokeWidth="3"
                />
                <text
                  x={v.x}
                  y={baseFloorY + 112}
                  textAnchor="middle"
                  fill={v.open ? EDITORIAL.collageRed : EDITORIAL.paperInk}
                  fontFamily={FONTS.mono}
                  fontSize="13"
                  fontWeight="700"
                >
                  {v.open ? `${v.id} OPEN` : v.id}
                </text>
              </g>
            ))}

            {/* 4 Massive Steel Miter Lock Gates (sinking/opening as ship passes) */}
            {[
              { x: c1X0 - 13, yTop: mToY(11.0), yBot: baseFloorY + 60, openAmt: 0 },
              { x: c2X0 - 13, yTop: mToY(19.5), yBot: mToY(4.5), openAmt: move12 > 0.05 && move12 < 0.95 ? 1 : 0 },
              { x: c3X0 - 13, yTop: mToY(28.0), yBot: mToY(13.0), openAmt: move23 > 0.05 && move23 < 0.95 ? 1 : 0 },
              { x: lakeX0 - 13, yTop: mToY(28.0), yBot: mToY(19.5), openAmt: moveLake > 0.05 ? 1 : 0 },
            ].map((g, idx) => (
              <g key={idx}>
                <rect
                  x={g.x - 10}
                  y={g.yTop}
                  width={20}
                  height={g.yBot - g.yTop}
                  fill={g.openAmt ? "rgba(17,19,24,0.18)" : EDITORIAL.paperInk}
                  stroke={EDITORIAL.paperInk}
                  strokeWidth="2"
                  strokeDasharray={g.openAmt ? "5 4" : undefined}
                />
                <text
                  x={g.x}
                  y={g.yTop - 10}
                  textAnchor="middle"
                  fill={EDITORIAL.blueprintNavy}
                  fontFamily={FONTS.mono}
                  fontSize="12"
                  fontWeight="700"
                >
                  G{idx + 1}
                </text>
              </g>
            ))}

            {/* Precision Architectural Container Ship Silhouette Floating on Exact Waterline */}
            <g transform={`translate(${shipCenterX}, ${shipWaterY})`}>
              {/* Hull */}
              <path
                d="M -98 -22 L 88 -22 L 106 -6 L 94 14 L -88 14 L -98 -2 Z"
                fill={EDITORIAL.paperInk}
                stroke={EDITORIAL.paperWarm}
                strokeWidth="1.5"
              />
              {/* Waterline Crimson Draft Stripe */}
              <line x1="-90" y1="6" x2="96" y2="6" stroke={EDITORIAL.collageRed} strokeWidth="4" />
              {/* Stacked Container Tiers */}
              <rect x="-78" y="-44" width="34" height="20" fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.paperWarm} strokeWidth="1" />
              <rect x="-42" y="-48" width="38" height="24" fill={EDITORIAL.paperInk} stroke={EDITORIAL.paperWarm} strokeWidth="1" />
              <rect x="-2" y="-44" width="36" height="20" fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.paperWarm} strokeWidth="1" />
              <rect x="36" y="-40" width="34" height="16" fill={EDITORIAL.collageRed} stroke={EDITORIAL.paperWarm} strokeWidth="1" />
              {/* Wheelhouse Bridge Superstructure */}
              <rect x="-76" y="-68" width="22" height="24" fill={EDITORIAL.paperWarm} stroke={EDITORIAL.paperInk} strokeWidth="2" />
              <line x1="-65" y1="-68" x2="-65" y2="-82" stroke={EDITORIAL.paperInk} strokeWidth="2.5" />
            </g>

            {/* Underground Culvert Architectural Callout (well below V-01/V-02/V-03 labels) */}
            <text
              x={svgW / 2}
              y={svgH - 36}
              textAnchor="middle"
              fill={EDITORIAL.blueprintNavy}
              fontFamily={FONTS.mono}
              fontSize={vertical ? 14 : 15}
              fontWeight="700"
              letterSpacing="1.8"
            >
              5.5M BURIED MAIN GRAVITY CULVERT · ZERO PUMPS
            </text>

            {/* Chamber Labels */}
            {[
              { x: c1X0 + cW * 0.5, lbl: "CHAMBER 01", sub: "0 → +8.7M" },
              { x: c2X0 + cW * 0.5, lbl: "CHAMBER 02", sub: "+8.7 → +17.3M" },
              { x: c3X0 + cW * 0.5, lbl: "CHAMBER 03", sub: "+17.3 → +26.0M" },
            ].map((c) => (
              <g key={c.lbl}>
                <text
                  x={c.x}
                  y={44}
                  textAnchor="middle"
                  fill={EDITORIAL.paperInk}
                  fontFamily={FONTS.mono}
                  fontSize="15"
                  fontWeight="700"
                  letterSpacing="1.6"
                >
                  {c.lbl}
                </text>
                <text
                  x={c.x}
                  y={64}
                  textAnchor="middle"
                  fill={EDITORIAL.paperMuted}
                  fontFamily={FONTS.mono}
                  fontSize="13"
                  fontWeight="700"
                >
                  {c.sub}
                </text>
              </g>
            ))}

            {/* Gatun Lake Label — lifted cleanly above G4 in vertical mode so G4 never touches 'G' */}
            <text
              x={lakeX0 + (lakeX1 - lakeX0) * 0.5}
              y={vertical ? mToY(29.4) : mToY(27.8)}
              textAnchor="middle"
              fill={EDITORIAL.blueprintNavy}
              fontFamily={FONTS.condensed}
              fontSize={vertical ? 20 : 26}
              fontWeight="700"
              letterSpacing={vertical ? "1.0" : "1.5"}
            >
              GATUN LAKE
            </text>
          </svg>
        </div>

        {/* Physical Vernier Altitude Gauge & Live Hydraulic Volume Panel */}
        <div
          style={{
            width: vertical ? "100%" : 320,
            height: vertical ? 152 : "auto",
            border: `2px solid ${EDITORIAL.paperInk}`,
            backgroundColor: EDITORIAL.blueprintNavy,
            color: EDITORIAL.paperWarm,
            padding: vertical ? "12px 18px" : "22px 24px",
            display: "flex",
            flexDirection: vertical ? "row" : "column",
            justifyContent: "space-between",
            alignItems: vertical ? "center" : "stretch",
            boxShadow: "0 18px 36px rgba(14,42,77,0.28)",
          }}
        >
          <div style={{ flex: vertical ? 1 : undefined }}>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: vertical ? 12 : 13,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: "rgba(242,237,228,0.72)",
                marginBottom: 4,
              }}
            >
              VERNIER ALTITUDE GAUGE
            </div>
            <div
              style={{
                fontFamily: FONTS.condensed,
                fontSize: vertical ? 50 : 84,
                fontWeight: 700,
                lineHeight: 0.92,
                color: EDITORIAL.paperWarm,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              +{altitudeM.toFixed(1)}M
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: FONTS.mono,
                fontSize: vertical ? 12 : 14,
                fontWeight: 700,
                color: EDITORIAL.collageRed,
                backgroundColor: EDITORIAL.paperWarm,
                display: "inline-block",
                padding: "3px 10px",
              }}
            >
              GRAVITY FLOW: {totalLitersM}M LITERS
            </div>
          </div>

          {/* Precision Machined Vertical Vernier Caliper Scale (16:9 full height / 9:16 compact meter) */}
          {!vertical ? (
            <div style={{ position: "relative", flex: 1, marginTop: 18 }}>
              <svg width="268" height="460" viewBox="0 0 268 580" style={{ width: "100%", height: "100%" }}>
                {/* Brass/Cream Vernier Spine */}
                <rect x="28" y="45" width="76" height="510" fill="rgba(242,237,228,0.08)" stroke="rgba(242,237,228,0.35)" strokeWidth="1.5" />
                {gaugeTicks.map((m) => {
                  const y = interpolate(m, [0, 30], [540, 60], CLAMP);
                  const major = m % 5 === 0;
                  return (
                    <g key={m}>
                      <line
                        x1={major ? 36 : 58}
                        y1={y}
                        x2={104}
                        y2={y}
                        stroke={m === 26 ? EDITORIAL.collageRed : EDITORIAL.paperWarm}
                        strokeWidth={major || m === 26 ? 2.5 : 1.1}
                        opacity={major || m === 26 ? 0.95 : 0.45}
                      />
                      {major && (
                        <text
                          x={116}
                          y={y + 5}
                          fill={EDITORIAL.paperWarm}
                          fontFamily={FONTS.mono}
                          fontSize="16"
                          fontWeight="700"
                        >
                          +{m}M
                        </text>
                      )}
                    </g>
                  );
                })}
                {/* Sliding Crimson Vernier Pointer Jaw */}
                <g transform={`translate(0, ${vernierY})`}>
                  <polygon points="104,0 132,-12 132,12" fill={EDITORIAL.collageRed} />
                  <line x1="22" y1="0" x2="104" y2="0" stroke={EDITORIAL.collageRed} strokeWidth="4" />
                  <rect x="134" y="-17" width="118" height="34" fill={EDITORIAL.collageRed} rx="3" />
                  <text
                    x="193"
                    y="6"
                    textAnchor="middle"
                    fill={EDITORIAL.paperWarm}
                    fontFamily={FONTS.mono}
                    fontSize="18"
                    fontWeight="700"
                  >
                    +{altitudeM.toFixed(1)}M
                  </text>
                </g>
              </svg>
            </div>
          ) : (
            <div style={{ width: 205, paddingLeft: 16, borderLeft: "1px solid rgba(242,237,228,0.28)" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 12, letterSpacing: 1.4, opacity: 0.78, marginBottom: 8 }}>
                LOCK STEP PROGRESS
              </div>
              <div style={{ width: "100%", height: 12, backgroundColor: "rgba(242,237,228,0.18)", marginBottom: 8 }}>
                <div
                  style={{
                    width: `${Math.min(100, (altitudeM / 26.0) * 100)}%`,
                    height: "100%",
                    backgroundColor: EDITORIAL.collageRed,
                  }}
                />
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: EDITORIAL.paperWarm }}>
                {stageLabel.split("//")[0]}
              </div>
            </div>
          )}

          {!vertical && (
            <div
              style={{
                borderTop: "1px solid rgba(242,237,228,0.25)",
                paddingTop: 12,
                fontFamily: FONTS.mono,
                fontSize: 13,
                lineHeight: 1.45,
                color: "rgba(242,237,228,0.82)",
              }}
            >
              HYDROSTATIC HEAD: 26.0M
              <br />
              ELECTRIC PUMPS USED: 0
            </div>
          )}
        </div>
      </div>

      {/* Subtle warm editorial frame vignette + vertical lower karaoke readability scrim */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: vertical
            ? [
                "radial-gradient(ellipse at 50% 42%, transparent 58%, rgba(17,15,12,0.24) 100%)",
                "linear-gradient(180deg, transparent 66%, rgba(9, 13, 20, 0.88) 100%)",
              ].join(", ")
            : "radial-gradient(ellipse at 50% 48%, transparent 64%, rgba(17,15,12,0.22) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
