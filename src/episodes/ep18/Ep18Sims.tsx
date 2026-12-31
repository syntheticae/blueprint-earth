import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  DimensionLine,
  DrawOnPath,
  ForceVector,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * 1. PanconeSoilStrataSim — Borderless Direct-on-Grid Bright Cyanotype Geotechnical Cross-Section.
 * Modes:
 *  - "strata": 3 coastal horizons (Horizon A uneven estuarine sand/silt, Horizon B 30m Pancone clay, Horizon C dense sand) + differential south settlement
 *  - "instability": Memory-foam rotational stiffness cliff (overturning torque vs resisting moment reaching 5.44 deg cliff & 5.5 deg 1990 state)
 */
export const PanconeSoilStrataSim: React.FC<{
  mode?: "strata" | "instability";
  vertical?: boolean;
}> = ({ mode = "strata", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(24, durationInFrames - 1)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const isStrata = mode === "strata";
  const tiltDeg = isStrata ? 1.5 + t * 3.8 : 2.8 + t * 2.7;
  const vbW = vertical ? 820 : 1240;
  const vbH = vertical ? 840 : 620;
  const groundY = vertical ? 440 : 350;
  const towerX = vertical ? 410 : 460;

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      <defs>
        <pattern id="simClayHatch18" width="20" height="12" patternUnits="userSpaceOnUse">
          <line x1="0" y1="6" x2="12" y2="6" stroke="rgba(248,250,253,0.24)" strokeWidth="1.3" />
          <line x1="14" y1="11" x2="20" y2="11" stroke="rgba(248,250,253,0.14)" strokeWidth="1.0" />
        </pattern>
        <pattern id="simSandDots18" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.2" fill="rgba(245,200,75,0.34)" />
          <circle cx="12" cy="11" r="1.1" fill="rgba(248,250,253,0.24)" />
        </pattern>
      </defs>

      {/* Horizon A: Estuarine Sand/Silt — noticeably thicker on North (left), thinner soft silt on South (right) */}
      <path
        d={`M 36 ${groundY} L ${vbW - 36} ${groundY} L ${vbW - 36} ${groundY + 56} C ${towerX + 120} ${groundY + 52} ${towerX} ${groundY + 76} ${towerX - 140} ${groundY + 96} L 36 ${groundY + 98} Z`}
        fill="rgba(245, 200, 75, 0.16)"
        stroke="rgba(245, 200, 75, 0.56)"
        strokeWidth={1.8}
      />
      <path
        d={`M 36 ${groundY} L ${vbW - 36} ${groundY} L ${vbW - 36} ${groundY + 56} C ${towerX + 120} ${groundY + 52} ${towerX} ${groundY + 76} ${towerX - 140} ${groundY + 96} L 36 ${groundY + 98} Z`}
        fill="url(#simSandDots18)"
      />

      {/* Horizon B: 30m Soft Marine Pancone Clay */}
      <path
        d={`M 36 ${groundY + 98} L ${towerX - 140} ${groundY + 96} C ${towerX} ${groundY + 76} ${towerX + 120} ${groundY + 52} ${vbW - 36} ${groundY + 56} L ${vbW - 36} ${groundY + 198} L 36 ${groundY + 198} Z`}
        fill="rgba(10, 45, 96, 0.58)"
        stroke="rgba(248, 250, 253, 0.42)"
        strokeWidth={1.7}
      />
      <path
        d={`M 36 ${groundY + 98} L ${towerX - 140} ${groundY + 96} C ${towerX} ${groundY + 76} ${towerX + 120} ${groundY + 52} ${vbW - 36} ${groundY + 56} L ${vbW - 36} ${groundY + 198} L 36 ${groundY + 198} Z`}
        fill="url(#simClayHatch18)"
      />

      {/* Horizon C: 40m Deep Dense Sand */}
      <rect
        x={36}
        y={groundY + 198}
        width={vbW - 72}
        height={48}
        fill="rgba(31, 108, 194, 0.48)"
        stroke="rgba(248, 250, 253, 0.35)"
        strokeWidth={1.5}
      />

      {/* Ground Datum Line */}
      <DrawOnPath d={`M 36 ${groundY} L ${vbW - 36} ${groundY}`} startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />

      {/* Animated Consolidation Compression Bulge under South Foundation Edge */}
      <ellipse
        cx={towerX + 58}
        cy={groundY + 102}
        rx={62 + t * 24}
        ry={26 + t * 14}
        fill={V10_COLORS.crimsonGlow}
        stroke={V10_COLORS.crimsonText}
        strokeWidth={2.2}
        strokeDasharray="6 5"
      />
      {/* Pore water drainage arrows escaping horizontally from compressed clay */}
      {[0, 1, 2].map((i) => (
        <g key={i} opacity={0.45 + 0.55 * t}>
          <line
            x1={towerX + 102 + i * 16}
            y1={groundY + 86 + i * 18}
            x2={towerX + 148 + t * 32 + i * 16}
            y2={groundY + 86 + i * 18}
            stroke={V10_COLORS.crimsonText}
            strokeWidth={2.2}
          />
          <polygon
            points={`${towerX + 154 + t * 32 + i * 16},${groundY + 86 + i * 18} ${towerX + 144 + t * 32 + i * 16},${groundY + 81 + i * 18} ${towerX + 144 + t * 32 + i * 16},${groundY + 91 + i * 18}`}
            fill={V10_COLORS.crimsonText}
          />
        </g>
      ))}

      {/* Vertical Plumb Axis Reference */}
      <line
        x1={towerX}
        y1={42}
        x2={towerX}
        y2={groundY + 42}
        stroke="rgba(248,250,253,0.48)"
        strokeWidth={1.8}
        strokeDasharray="8 6"
      />

      {/* Tilted Architectural Cutaway Tower */}
      <g transform={`translate(${towerX}, ${groundY + 14}) rotate(${tiltDeg.toFixed(2)})`}>
        {/* 3m shallow ring foundation (19.58m wide) */}
        <rect x={-90} y={-6} width={180} height={28} fill="rgba(31,108,194,0.88)" stroke={V10_COLORS.line} strokeWidth={2.8} />
        <line x1={-40} y1={-6} x2={-40} y2={22} stroke={V10_COLORS.brass} strokeWidth={1.6} strokeDasharray="4 3" />
        <line x1={40} y1={-6} x2={40} y2={22} stroke={V10_COLORS.brass} strokeWidth={1.6} strokeDasharray="4 3" />

        {/* Lower Masonry Drum + Hollow Core */}
        <rect x={-64} y={-66} width={128} height={60} fill="rgba(31,108,194,0.72)" stroke={V10_COLORS.line} strokeWidth={2.8} />
        <rect x={-28} y={-278} width={56} height={272} fill="rgba(10,45,96,0.76)" stroke="rgba(248,250,253,0.48)" strokeWidth={1.5} strokeDasharray="5 4" />

        {/* 6 Open Gallery Stories */}
        {[0, 1, 2, 3, 4, 5].map((tier) => {
          const yT = -102 - tier * 32;
          return (
            <g key={tier}>
              <rect x={-58} y={yT} width={116} height={32} fill="rgba(31,108,194,0.58)" stroke={V10_COLORS.line} strokeWidth={2.2} />
              {[-44, -26, -8, 10, 28, 44].map((cx) => (
                <line key={cx} x1={cx} y1={yT + 4} x2={cx} y2={yT + 29} stroke={V10_COLORS.line} strokeWidth={1.5} />
              ))}
            </g>
          );
        })}

        {/* Bell Chamber */}
        <rect x={-44} y={-308} width={88} height={42} fill="rgba(31,108,194,0.78)" stroke={V10_COLORS.line} strokeWidth={2.5} />

        {/* Center of Gravity Dot + Gravity Vector */}
        <circle cx={0} cy={-148} r={9} fill={V10_COLORS.brass} stroke={V10_COLORS.line} strokeWidth={2.4} />
        <line x1={0} y1={-139} x2={0} y2={10} stroke={V10_COLORS.brass} strokeWidth={2.4} strokeDasharray="6 4" />

        {/* South Wall Crushing Stress Band */}
        {!isStrata && (
          <rect x={28} y={-138} width={34} height={132} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimsonText} strokeWidth={2.8} />
        )}
      </g>

      {/* Stratum Depth Callouts */}
      <text x={54} y={groundY + 46} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        HORIZON A · 0–10M SILTY SAND (THIN ON SOUTH)
      </text>
      <text x={54} y={groundY + 148} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.line}>
        HORIZON B · 30M SOFT PANCONE MARINE CLAY
      </text>
      <text x={54} y={groundY + 228} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={600} fill={V10_COLORS.lineMuted}>
        HORIZON C · 40M+ DEEP DENSE SAND
      </text>

      {/* Borderless Direct-on-Grid Engineering Readout Column (16:9 right side / 9:16 top bar) */}
      {!vertical ? (
        <g transform="translate(760, 56)">
          <line x1={0} y1={0} x2={430} y2={0} stroke={V10_COLORS.brass} strokeWidth={2.4} />
          <text x={0} y={30} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass} letterSpacing="0.1em">
            {isStrata ? "DIFFERENTIAL CLAY CONSOLIDATION" : "LEANING INSTABILITY EQUATION"}
          </text>
          <text x={0} y={84} fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill={isStrata ? V10_COLORS.line : V10_COLORS.crimsonText}>
            {isStrata ? `${tiltDeg.toFixed(1)}° SOUTH SINK` : `${tiltDeg.toFixed(2)}° / 5.44° CLIFF`}
          </text>
          <text x={0} y={120} fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={600} fill={V10_COLORS.lineMuted}>
            {isStrata ? "FOUNDATION RING: ONLY 3.0 M DEEP" : "OVERTURNING TORQUE > SOIL STIFFNESS"}
          </text>

          {/* Direct-on-grid horizontal stability bar (zero box border!) */}
          <g transform="translate(0, 154)">
            <text x={0} y={0} fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.line}>
              {isStrata ? "SOUTH CLAY COMPRESSION" : "RUNAWAY COLLAPSE PROXIMITY"}
            </text>
            <line x1={0} y1={24} x2={410} y2={24} stroke="rgba(248,250,253,0.28)" strokeWidth={10} strokeLinecap="round" />
            <line
              x1={0}
              y1={24}
              x2={Math.round(410 * (isStrata ? 0.45 + t * 0.4 : 0.58 + t * 0.39))}
              y2={24}
              stroke={isStrata ? V10_COLORS.brass : V10_COLORS.crimsonText}
              strokeWidth={10}
              strokeLinecap="round"
            />
            <text x={0} y={56} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.crimsonText}>
              {isStrata ? "SOUTH RIM SINKS FASTER THAN NORTH" : "1990 CREEP: +1.5 MM / YEAR • 4.7 M OVERHANG"}
            </text>
          </g>
        </g>
      ) : (
        <g transform="translate(46, 36)">
          <line x1={0} y1={0} x2={728} y2={0} stroke={V10_COLORS.brass} strokeWidth={2.4} />
          <text x={0} y={32} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
            {isStrata ? "3-HORIZON SOFT CLAY TRAP" : "LEANING INSTABILITY CLIFF"}
          </text>
          <text x={0} y={84} fontFamily={V10_FONTS.condensed} fontSize={52} fontWeight={700} fill={V10_COLORS.crimsonText}>
            {isStrata ? `3.0 M FOOTING • ${tiltDeg.toFixed(1)}° TILT` : `${tiltDeg.toFixed(2)}° VS 5.44° LIMIT`}
          </text>
        </g>
      )}

      <DimensionLine
        x1={towerX - 135}
        y1={groundY - 295}
        x2={towerX - 135}
        y2={groundY}
        label="58.4 M"
        offset={54}
        fontSize={18}
        startFrame={6}
      />
      <ForceVector
        x1={towerX + 265}
        y1={groundY - 34}
        x2={towerX + 108}
        y2={groundY - 52}
        label={isStrata ? "SOFT SOUTH SILT" : "SPIRAL STAIR STRESS"}
        accent
        startFrame={10}
      />
    </svg>
  );
};

/**
 * 2. UnderExcavationAugerSim — Borderless Direct-on-Grid Comparison of Black September vs John Burland's North Augers.
 * Modes:
 *  - "black_september": Sept 1995 liquid-nitrogen ground freezing ice-lens heave + 4 arc-sec/night lurch + 900T lead ingots
 *  - "north_augers": 41 inclined 168mm extraction pipes removing 15-20L clay passes -> 38 m^3 -> 45 cm north pullback!
 */
export const UnderExcavationAugerSim: React.FC<{
  mode?: "black_september" | "north_augers";
  vertical?: boolean;
}> = ({ mode = "north_augers", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(24, durationInFrames - 1)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const isFreeze = mode === "black_september";
  const tiltDeg = isFreeze ? 5.45 + t * 0.45 : 5.5 - t * 1.53;
  const vbW = vertical ? 820 : 1240;
  const vbH = vertical ? 840 : 620;
  const groundY = vertical ? 470 : 370;
  const pivotX = vertical ? 440 : 520;

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      {/* Subsoil Cutaway Block */}
      <rect
        x={40}
        y={groundY}
        width={vbW - 80}
        height={210}
        fill="rgba(10, 45, 96, 0.56)"
        stroke="rgba(248, 250, 253, 0.36)"
        strokeWidth={1.6}
      />
      <DrawOnPath d={`M 40 ${groundY} L ${vbW - 40} ${groundY}`} startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />

      {/* Compass Indicators Placed Cleanly Inside Lower Subsoil Margin (Zero stay-cable crossing!) */}
      <text x={vertical ? 168 : 185} y={groundY + 190} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={vertical ? 15 : 16} fontWeight={700} fill={V10_COLORS.brass}>
        ◀ NORTH (HIGH SIDE)
      </text>
      <text x={vertical ? 652 : vbW - 185} y={groundY + 190} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={vertical ? 15 : 16} fontWeight={700} fill={V10_COLORS.crimsonText}>
        SOUTH (LOW SIDE) ▶
      </text>

      {/* Mode A: Black September Liquid-Nitrogen Freeze Bulge under base */}
      {isFreeze && (
        <g>
          <path
            d={`M ${pivotX - 125} ${groundY + 34} Q ${pivotX - 65} ${groundY + 12 - t * 16} ${pivotX - 5} ${groundY + 38} Q ${pivotX - 65} ${groundY + 95 + t * 14} ${pivotX - 125} ${groundY + 34} Z`}
            fill="rgba(217, 38, 38, 0.34)"
            stroke={V10_COLORS.crimsonText}
            strokeWidth={2.8}
          />
          <text x={pivotX - 70} y={groundY + 64} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.line}>
            ICE HEAVE +9%
          </text>
          {/* Liquid nitrogen pipe */}
          <line x1={pivotX - 245} y1={groundY - 40} x2={pivotX - 85} y2={groundY + 46} stroke={V10_COLORS.crimsonText} strokeWidth={4} strokeDasharray="10 6" />
        </g>
      )}

      {/* Mode B: 41 Inclined North-Side Steel Extraction Augers + Closing Micro-Cavities */}
      {!isFreeze && (
        <g>
          {[0, 1, 2, 3, 4].map((idx) => {
            const x0 = pivotX - 300 + idx * 26;
            const y0 = groundY;
            const x1 = pivotX - 110 + idx * 24;
            const y1 = groundY + 64 + idx * 14;
            const reach = Math.min(1, t * 1.35);
            const ex = x0 + (x1 - x0) * reach;
            const ey = y0 + (y1 - y0) * reach;
            const cavityR = 11 * Math.sin(Math.min(1, Math.max(0, t * 1.4 - idx * 0.1)) * Math.PI);
            return (
              <g key={idx}>
                <line x1={x0} y1={y0} x2={ex} y2={ey} stroke={V10_COLORS.brass} strokeWidth={4.2} strokeLinecap="round" />
                <line x1={x0} y1={y0} x2={ex} y2={ey} stroke={V10_COLORS.line} strokeWidth={1.3} strokeDasharray="5 5" />
                {cavityR > 1 && (
                  <circle cx={x1} cy={y1} r={cavityR + 4} fill="rgba(245, 200, 75, 0.36)" stroke={V10_COLORS.brass} strokeWidth={2} />
                )}
              </g>
            );
          })}
          {/* Overburden downward settling arrows above north edge */}
          {[-72, -38, -8].map((dx, i) => (
            <g key={i} opacity={0.45 + 0.55 * t}>
              <line x1={pivotX + dx} y1={groundY + 28} x2={pivotX + dx} y2={groundY + 62} stroke={V10_COLORS.brass} strokeWidth={2.4} />
              <polygon points={`${pivotX + dx},${groundY + 68} ${pivotX + dx - 5},${groundY + 58} ${pivotX + dx + 5},${groundY + 58}`} fill={V10_COLORS.brass} />
            </g>
          ))}
        </g>
      )}

      {/* Plumb Line — Starts cleanly below vertical header so it never slices text */}
      <line x1={pivotX} y1={vertical ? 156 : 42} x2={pivotX} y2={groundY + 34} stroke="rgba(248,250,253,0.44)" strokeWidth={1.6} strokeDasharray="7 6" />

      {/* Tilted Tower Lower 6 Stories + Foundation Ring + Lead Counterweights */}
      <g transform={`translate(${pivotX}, ${groundY + 12}) rotate(${tiltDeg.toFixed(2)})`}>
        <rect x={-88} y={-6} width={176} height={26} fill="rgba(31,108,194,0.86)" stroke={V10_COLORS.line} strokeWidth={2.8} />
        <rect x={-60} y={-66} width={120} height={60} fill="rgba(31,108,194,0.70)" stroke={V10_COLORS.line} strokeWidth={2.6} />
        {[0, 1, 2, 3, 4].map((tier) => (
          <g key={tier}>
            <rect x={-55} y={-100 - tier * 34} width={110} height={34} fill="rgba(31,108,194,0.58)" stroke={V10_COLORS.line} strokeWidth={2.2} />
            {[-38, -19, 0, 19, 38].map((cx) => (
              <line key={cx} x1={cx} y1={-96 - tier * 34} x2={cx} y2={-68 - tier * 34} stroke={V10_COLORS.line} strokeWidth={1.5} />
            ))}
          </g>
        ))}

        {/* 2nd-story steel ring tendons */}
        <line x1={-62} y1={-84} x2={62} y2={-84} stroke={V10_COLORS.brass} strokeWidth={4} />
        <line x1={-62} y1={-76} x2={62} y2={-76} stroke={V10_COLORS.brass} strokeWidth={2.5} />

        {/* Emergency Lead Ingot Stack on North Plinth (600T -> 900T) */}
        <g>
          <rect x={-142} y={-34} width={74} height={28} fill="rgba(245,200,75,0.34)" stroke={V10_COLORS.brass} strokeWidth={2.5} />
          <line x1={-142} y1={-20} x2={-68} y2={-20} stroke={V10_COLORS.brass} strokeWidth={1.6} />
          {isFreeze && t > 0.45 && (
            <rect x={-136} y={-52} width={62} height={18} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimsonText} strokeWidth={2.4} />
          )}
        </g>

        {/* Safety Stay-Cables (North Anchors) */}
        {!isFreeze && (
          <line x1={-56} y1={-142} x2={-275} y2={-8} stroke="rgba(248,250,253,0.72)" strokeWidth={2.4} strokeDasharray="8 5" />
        )}
      </g>

      {/* Telemetry Readouts Directly on Grid (Zero Boxes) */}
      {!vertical ? (
        <g transform="translate(780, 62)">
          <line x1={0} y1={0} x2={410} y2={0} stroke={isFreeze ? V10_COLORS.crimsonText : V10_COLORS.brass} strokeWidth={2.4} />
          <text x={0} y={30} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={isFreeze ? V10_COLORS.crimsonText : V10_COLORS.brass} letterSpacing="0.1em">
            {isFreeze ? "SEPT 1995 · BLACK SEPTEMBER CRISIS" : "1999–2001 · SOIL UNDER-EXCAVATION"}
          </text>
          <text x={0} y={86} fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill={isFreeze ? V10_COLORS.crimsonText : V10_COLORS.line}>
            {isFreeze ? "900 TONS OF LEAD" : "−45 CM PULLED BACK"}
          </text>
          <text x={0} y={124} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={600} fill={V10_COLORS.lineMuted}>
            {isFreeze ? "1 NIGHT FREEZE = 1 FULL YEAR OF TILT" : "41 PIPES • 168 MM AUGER • 38 M³ CLAY"}
          </text>
          <text x={0} y={158} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
            {isFreeze ? "EMERGENCY +300 T ADDED OVERNIGHT" : "5.5° → 5.0° BASE (3.97° CURVED AXIS)"}
          </text>
        </g>
      ) : (
        <g transform="translate(46, 32)">
          <line x1={0} y1={0} x2={728} y2={0} stroke={isFreeze ? V10_COLORS.crimsonText : V10_COLORS.brass} strokeWidth={2.4} />
          <text x={0} y={34} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={isFreeze ? V10_COLORS.crimsonText : V10_COLORS.brass}>
            {isFreeze ? "SEPT 1995 · BLACK SEPTEMBER" : "NORTH SOIL UNDER-EXCAVATION"}
          </text>
          <text x={0} y={88} fontFamily={V10_FONTS.condensed} fontSize={52} fontWeight={700} fill={V10_COLORS.line}>
            {isFreeze ? "ICE HEAVE + 900 T LEAD" : "38 M³ REMOVED → −45 CM"}
          </text>
        </g>
      )}

      {/* Physics-Correct Rotation Vector: North pullback points LEFT (NORTH), Black September lurch points RIGHT below right telemetry */}
      <ForceVector
        x1={isFreeze ? pivotX + 125 : pivotX - 88}
        y1={isFreeze ? groundY - 92 : groundY - 224}
        x2={isFreeze ? pivotX + 315 : pivotX - 285}
        y2={isFreeze ? groundY - 92 : groundY - 224}
        label={isFreeze ? "SUDDEN SOUTH LURCH" : "GRAVITY ROTATES NORTH"}
        accent={isFreeze}
        startFrame={10}
      />
    </svg>
  );
};

/**
 * 3. RainwaterRatchetSim — Autumn Groundwater Ratchet vs 3 Permanent North Drainage Wells (Ch05).
 */
export const RainwaterRatchetSim: React.FC<{
  mode?: "ratchet" | "drain_wells";
  vertical?: boolean;
}> = ({ mode = "ratchet", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(24, durationInFrames - 1)], [0, 1], CLAMP);

  const isDrain = mode === "drain_wells";
  const vbW = vertical ? 820 : 1240;
  const vbH = vertical ? 820 : 600;
  const groundY = vertical ? 440 : 340;
  const centerX = vertical ? 410 : 450;

  // Water table surges up rapidly on the sandy North (left) side during storms unless drained!
  const stormPulse = Math.sin(t * Math.PI * 2.5) * 0.5 + 0.5;
  const northWaterY = isDrain ? groundY + 62 : groundY + 62 - stormPulse * 46;
  const southWaterY = groundY + 66 - (isDrain ? 0 : stormPulse * 10);
  const ratchetTilt = isDrain ? 3.97 : 4.2 + t * 1.1;

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      {/* Animated Autumn Rain Streaks */}
      {!isDrain &&
        Array.from({ length: 16 }, (_, i) => {
          const rx = 80 + i * 68;
          const ry = 42 + ((frame * 14 + i * 47) % (groundY - 60));
          return (
            <line
              key={i}
              x1={rx}
              y1={ry}
              x2={rx - 10}
              y2={ry + 28}
              stroke="rgba(248,250,253,0.42)"
              strokeWidth={2}
              strokeLinecap="round"
            />
          );
        })}

      {/* Soil Cross Section */}
      <rect x={44} y={groundY} width={vbW - 88} height={216} fill="rgba(10,45,96,0.52)" stroke="rgba(248,250,253,0.34)" strokeWidth={1.6} />

      {/* Dynamic Groundwater Table Wave */}
      <path
        d={`M 44 ${northWaterY.toFixed(1)} C ${centerX - 100} ${northWaterY.toFixed(1)} ${centerX + 80} ${southWaterY.toFixed(1)} ${vbW - 44} ${southWaterY.toFixed(1)} L ${vbW - 44} ${groundY + 216} L 44 ${groundY + 216} Z`}
        fill={isDrain ? "rgba(31, 108, 194, 0.48)" : "rgba(245, 200, 75, 0.24)"}
        stroke={isDrain ? V10_COLORS.brass : V10_COLORS.crimsonText}
        strokeWidth={3}
      />

      {/* Ground Datum */}
      <DrawOnPath d={`M 44 ${groundY} L ${vbW - 44} ${groundY}`} startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />

      {/* Mode B: 3 Permanent North Drainage Wells + Sub-Horizontal Radial Pipes */}
      {isDrain && (
        <g>
          {[centerX - 280, centerX - 210, centerX - 140].map((wx, idx) => (
            <g key={idx}>
              <rect x={wx - 10} y={groundY - 8} width={20} height={144} fill="rgba(245,200,75,0.28)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
              <line x1={wx + 10} y1={groundY + 86} x2={centerX - 40} y2={groundY + 62} stroke={V10_COLORS.brass} strokeWidth={2.8} strokeDasharray="8 5" />
            </g>
          ))}
          <text x={centerX - 210} y={groundY + 168} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
            3 NORTH DRAINAGE WELLS + RADIAL PIPES
          </text>
        </g>
      )}

      {/* Tilted Tower Footing */}
      <g transform={`translate(${centerX}, ${groundY + 12}) rotate(${ratchetTilt.toFixed(2)})`}>
        <rect x={-96} y={-8} width={192} height={30} fill="rgba(31,108,194,0.88)" stroke={V10_COLORS.line} strokeWidth={2.8} />
        <rect x={-64} y={-236} width={128} height={228} fill="rgba(31,108,194,0.62)" stroke={V10_COLORS.line} strokeWidth={2.6} />
        {[0, 1, 2, 3].map((k) => (
          <line key={k} x1={-64} y1={-46 - k * 48} x2={64} y2={-46 - k * 48} stroke={V10_COLORS.line} strokeWidth={2} />
        ))}
      </g>

      {/* Upward Hydraulic Lift Arrows Placed Cleanly Left of Tower Foundation Ring */}
      {!isDrain && (
        <g>
          <ForceVector x1={centerX - 210} y1={groundY + 146} x2={centerX - 210} y2={groundY + 56} label="NORTH UPLIFT" accent startFrame={6} />
          <ForceVector x1={centerX + 86} y1={groundY - 124} x2={centerX + 185} y2={groundY - 102} label="NO REBOUND" accent startFrame={12} />
        </g>
      )}

      {/* Direct-on-grid Status Header with generous right-edge margin */}
      <g transform={`translate(${vertical ? 50 : 680}, 58)`}>
        <line x1={0} y1={0} x2={500} y2={0} stroke={isDrain ? V10_COLORS.brass : V10_COLORS.crimsonText} strokeWidth={2.4} />
        <text x={0} y={30} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={isDrain ? V10_COLORS.brass : V10_COLORS.crimsonText}>
          {isDrain ? "PERMANENT HYDROSTATIC LOCK" : "AUTUMN GROUNDWATER RATCHET"}
        </text>
        <text x={0} y={82} fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.line}>
          {isDrain ? "STABLE FOR 300 YEARS" : "EACH STORM NUDGES SOUTH"}
        </text>
        <text x={0} y={116} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={600} fill={V10_COLORS.lineMuted}>
          {isDrain ? "FLAT WATER TABLE • ZERO SEASONAL CREEP" : "SANDY NORTH SURGES FASTER THAN SOUTH SILT"}
        </text>
      </g>
    </svg>
  );
};

/**
 * 4. SeismicDssiResonanceSim — Borderless Direct-on-Grid Earthquake Resonance vs Soft-Clay DSSI Isolation (Ch06 & Short2).
 * Structurally distinct modes:
 *  - "bedrock_snap": Single-focus rigid bedrock resonance trap (T = 0.35s / 2.8 Hz matching Italian seismic pulse -> violent snapping resonance, zero spoiler of soft clay answer)
 *  - "clay_cushion": Full side-by-side comparison contrasting Bedrock 0.35s snap vs Pisa 30m Pancone Clay 1.04s world-record DSSI detuning!
 */
export const SeismicDssiResonanceSim: React.FC<{
  mode?: "bedrock_snap" | "clay_cushion";
  vertical?: boolean;
}> = ({ mode = "clay_cushion", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(24, durationInFrames - 1)], [0, 1], CLAMP);

  const isClay = mode === "clay_cushion";
  const vbW = vertical ? 820 : 1240;
  const vbH = vertical ? 840 : 620;

  // High-frequency ground wave (~2.8 Hz / 0.35s period)
  const quakeX = Math.sin(t * Math.PI * 14) * 14;
  // Rigid tower resonates violently in sync with ground wave; clay tower sways gently at 1/3 frequency!
  const bedrockSwayDeg = Math.sin(t * Math.PI * 14) * (4.5 + t * 9.5);
  const clayRockDeg = 3.97 + Math.sin(t * Math.PI * 4.2) * 1.15;

  const baseY = vertical ? 520 : 420;

  // Build live seismic waveform path across bottom
  const wavePath = Array.from({ length: 48 }, (_, i) => {
    const wx = 56 + (i / 47) * (vbW - 112);
    const wy = baseY + 144 + Math.sin(i * 0.65 - t * Math.PI * 12) * 24;
    return `${i === 0 ? "M" : "L"} ${wx.toFixed(1)} ${wy.toFixed(1)}`;
  }).join(" ");

  // MODE A: Single-Focus Rigid Bedrock Resonance Trap (No spoiler of clay solution!)
  if (!isClay) {
    const cx = vertical ? 410 : 340;
    const ampPct = Math.round(52 + t * 48);
    return (
      <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
        {/* Hard Bedrock Slab shaking violently */}
        <rect
          x={cx - 210 + quakeX * 0.5}
          y={baseY}
          width={420}
          height={68}
          fill="rgba(217, 38, 38, 0.28)"
          stroke={V10_COLORS.crimsonText}
          strokeWidth={2.8}
        />
        <text x={cx + quakeX * 0.5} y={baseY + 42} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.crimsonText}>
          HARD BEDROCK · RIGID COUPLING
        </text>

        {/* Violent Harmonic Resonance Arcs */}
        <path
          d={`M ${cx - 110} ${baseY - 220} Q ${cx} ${baseY - 265} ${cx + 110} ${baseY - 220}`}
          fill="none"
          stroke={V10_COLORS.crimsonText}
          strokeWidth={2.6}
          strokeDasharray="8 6"
        />

        {/* Violently Swaying Fracturing Stone Tower */}
        <g transform={`translate(${cx + quakeX * 0.5}, ${baseY}) rotate(${bedrockSwayDeg.toFixed(2)})`}>
          <rect x={-56} y={-250} width={112} height={250} fill="rgba(217,38,38,0.3)" stroke={V10_COLORS.crimsonText} strokeWidth={3} />
          {[-205, -155, -105, -55].map((y) => (
            <line key={y} x1={-56} y1={y} x2={56} y2={y} stroke="rgba(255,92,92,0.55)" strokeWidth={1.6} />
          ))}
          <path d="M -56 -118 L -18 -134 L 12 -108 L 56 -128" fill="none" stroke={V10_COLORS.line} strokeWidth={4} />
        </g>

        {/* Resonance Lock Telemetry Readout with generous right-edge margin */}
        <g transform={vertical ? "translate(64, 44)" : "translate(625, 92)"}>
          <line x1={0} y1={0} x2={vertical ? 692 : 535} y2={0} stroke={V10_COLORS.crimsonText} strokeWidth={2.6} />
          <text x={0} y={32} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.crimsonText}>
            HARMONIC LOCK-IN · RIGID STONE ON BEDROCK
          </text>
          <text x={0} y={84} fontFamily={V10_FONTS.condensed} fontSize={vertical ? 46 : 46} fontWeight={700} fill={V10_COLORS.line}>
            TOWER 0.35 S = QUAKE 0.35 S
          </text>
          <text x={0} y={124} fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={600} fill={V10_COLORS.crimsonText}>
            AMPLIFICATION: {ampPct}% → MORTAR SHEAR FRACTURE
          </text>
          {/* Animated Stress Meter Bar */}
          <rect x={0} y={148} width={vertical ? 640 : 500} height={22} fill="rgba(10,45,96,0.65)" stroke="rgba(255,92,92,0.55)" strokeWidth={1.8} />
          <rect x={2} y={150} width={((vertical ? 636 : 496) * ampPct) / 100} height={18} fill={V10_COLORS.crimsonText} />
        </g>

        <path d={wavePath} fill="none" stroke={V10_COLORS.crimsonText} strokeWidth={4} strokeLinecap="round" />
        <text x={vbW / 2} y={baseY + 196} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={vertical ? 14 : 15} fontWeight={700} fill={V10_COLORS.line}>
          TUSCAN SEISMIC PULSE (~2.8 HZ / 0.35 S) MATCHES RIGID STONE FREQUENCY
        </text>
      </svg>
    );
  }

  // MODE B: Side-by-Side Reveal (Bedrock 0.35s Snap vs Pancone Clay 1.04s Detuned DSSI)
  const leftX = vertical ? 205 : 320;
  const rightX = vertical ? 615 : 880;

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      {/* Vertical Center Divider Hairline (Borderless Blueprint Split) */}
      <line x1={vbW / 2} y1={34} x2={vbW / 2} y2={baseY + 86} stroke="rgba(248,250,253,0.34)" strokeWidth={1.6} strokeDasharray="8 6" />

      {/* LEFT SIDE: Rigid Tower Bolted to Hard Bedrock (T = 0.35s -> VIOLENT RESONANCE) */}
      <g opacity={0.72}>
        <rect
          x={44 + quakeX * 0.4}
          y={baseY}
          width={vbW / 2 - 74}
          height={68}
          fill="rgba(217, 38, 38, 0.24)"
          stroke={V10_COLORS.crimsonText}
          strokeWidth={2.4}
        />
        <text x={leftX} y={baseY + 42} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={vertical ? 14 : 15} fontWeight={700} fill={V10_COLORS.crimsonText}>
          HARD BEDROCK · RIGID BASE
        </text>

        <g transform={`translate(${leftX + quakeX * 0.4}, ${baseY}) rotate(${bedrockSwayDeg.toFixed(2)})`}>
          <rect x={-44} y={-224} width={88} height={224} fill="rgba(217,38,38,0.28)" stroke={V10_COLORS.crimsonText} strokeWidth={2.8} />
          <path d="M -44 -106 L -14 -118 L 10 -98 L 44 -114" fill="none" stroke={V10_COLORS.line} strokeWidth={3.4} />
        </g>

        <text x={leftX} y={56} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={vertical ? 14 : 15} fontWeight={700} fill={V10_COLORS.crimsonText}>
          BEDROCK RESONANCE
        </text>
        <text x={leftX} y={98} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={vertical ? 36 : 44} fontWeight={700} fill={V10_COLORS.crimsonText}>
          {vertical ? "0.35 S · SNAPS" : "T = 0.35 SEC · SNAPS"}
        </text>
      </g>

      {/* RIGHT SIDE: Leaning Tower on 30m Soft Pancone Clay (T = 1.04s -> DETUNED DSSI CUSHION) */}
      <g>
        <path
          d={`M ${vbW / 2 + 30} ${baseY} L ${vbW - 44} ${baseY} L ${vbW - 44} ${baseY + 68} L ${vbW / 2 + 30} ${baseY + 68} Z`}
          fill="rgba(245, 200, 75, 0.22)"
          stroke={V10_COLORS.brass}
          strokeWidth={2.6}
        />
        {[-68, 0, 68].map((dx) => (
          <path
            key={dx}
            d={`M ${rightX + dx} ${baseY + 8} L ${rightX + dx - 10} ${baseY + 22} L ${rightX + dx + 10} ${baseY + 38} L ${rightX + dx - 8} ${baseY + 52} L ${rightX + dx} ${baseY + 62}`}
            fill="none"
            stroke={V10_COLORS.brass}
            strokeWidth={2.5}
          />
        ))}
        <text x={rightX} y={baseY + 94} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={vertical ? 14 : 15} fontWeight={700} fill={V10_COLORS.brass}>
          30 M PANCONE CLAY CUSHION
        </text>

        {/* Slowly Rocking Tilted Pisa Tower — Generous >= 45px clearance below header! */}
        <g transform={`translate(${rightX}, ${baseY}) rotate(${clayRockDeg.toFixed(2)})`}>
          <rect x={-48} y={-224} width={96} height={224} fill="rgba(31,108,194,0.74)" stroke={V10_COLORS.line} strokeWidth={2.8} />
          {[0, 1, 2, 3, 4].map((tier) => (
            <line key={tier} x1={-48} y1={-38 - tier * 36} x2={48} y2={-38 - tier * 36} stroke={V10_COLORS.line} strokeWidth={1.8} />
          ))}
          <rect x={-34} y={-256} width={68} height={32} fill="rgba(31,108,194,0.88)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
        </g>

        <text x={rightX} y={56} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={vertical ? 14 : 15} fontWeight={700} fill={V10_COLORS.brass}>
          WORLD-RECORD DSSI
        </text>
        <text x={rightX} y={98} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={vertical ? 36 : 44} fontWeight={700} fill={V10_COLORS.line}>
          {vertical ? "1.04 S · DETUNED" : "T = 1.04 SEC · DETUNED"}
        </text>
      </g>

      {/* Live High-Frequency Apennine Seismic Wave Train Across Bottom */}
      <path d={wavePath} fill="none" stroke={V10_COLORS.brass} strokeWidth={4} strokeLinecap="round" />
      <text x={vbW / 2} y={baseY + 196} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={vertical ? 14 : 15} fontWeight={700} fill={V10_COLORS.line}>
        {vertical
          ? "SEISMIC GROUND WAVES (~0.35 S PULSE) • 4 QUAKES SINCE 1280"
          : "HIGH-FREQUENCY SEISMIC GROUND WAVES (~0.35 S PULSE) — 4 STRONG QUAKES SINCE 1280"}
      </text>
    </svg>
  );
};
