import React from "react";
import { DimensionLine, DrawOnPath, ForceVector, SpecimenStage, V10_COLORS, V10_FONTS } from "../../components/v10";

export const EP20_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "tarmac", label: "COLD TARMAC", metric: "20°C · SEAMS OPEN" },
  { id: "stretch", label: "MACH 3 STRETCH", metric: "+10 CM · 300°C SEAL" },
  { id: "heatsink", label: "JP-7 HEAT SINK", metric: "700 KW · 16 TEB SHOTS" },
  { id: "redline", label: "CIT REDLINE", metric: "427°C · MACH 3.34" },
];

/**
 * Recurring SR-71 Blackbird Thermal Airframe Specimen SVG (1240x540 canonical viewBox).
 * Renders cleanly across 4 chapters with strictly rising stageIndex [0,1,2,3] & zero label collisions.
 */
export const renderEp20SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const stretchPx = stageIndex >= 1 ? Math.round(28 * progress) : 0;
  const spikeSlidePx = stageIndex >= 3 ? Math.round(26 * progress) : stageIndex === 2 ? 12 : 0;
  const seamGap = stageIndex === 0 ? 11 : Math.max(1.5, 11 * (1 - progress));
  const hotFill =
    stageIndex === 0
      ? "rgba(24, 96, 178, 0.56)"
      : stageIndex === 1
        ? "rgba(245, 200, 75, 0.28)"
        : stageIndex === 2
          ? "rgba(56, 189, 248, 0.30)"
          : "rgba(217, 30, 54, 0.38)";
  const accentStroke = stageIndex >= 3 ? "#FFFFFF" : V10_COLORS.brass;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Subtle architectural datum centerlines */}
      <line x1={120} y1={270} x2={1120} y2={270} stroke="rgba(248,250,253,0.22)" strokeWidth={1.5} strokeDasharray="10 8" />
      <line x1={620} y1={52} x2={620} y2={480} stroke="rgba(248,250,253,0.18)" strokeWidth={1.5} strokeDasharray="8 8" />

      {/* Top-down SR-71 Blackbird delta fuselage + chines + twin nacelles (scaled wide to fill >60% canvas) */}
      <g transform={`translate(${stretchPx / 2}, 0)`}>
        {/* Main fuselage & chine silhouette */}
        <path
          d={`M ${150 - stretchPx} 270
              C 245 244, 380 232, 490 226
              L 545 142 L 665 134 L 770 112 L 915 72 L 965 72 L 948 164
              L 985 186 L 985 224 L 918 232 L 950 270
              L 918 308 L 985 316 L 985 354 L 948 376
              L 965 468 L 915 468 L 770 428 L 665 406 L 545 398
              L 490 314 C 380 308, 245 296, ${150 - stretchPx} 270 Z`}
          fill={hotFill}
          stroke={V10_COLORS.line}
          strokeWidth={3.2}
        />

        {/* Corrugated titanium inboard wing ribs (upper & lower bays) */}
        {[178, 194, 210, 330, 346, 362].map((ry) => (
          <line
            key={ry}
            x1={660}
            y1={ry}
            x2={895}
            y2={ry}
            stroke={stageIndex >= 1 ? V10_COLORS.brass : "rgba(248,250,253,0.52)"}
            strokeWidth={2}
            strokeDasharray={stageIndex === 0 ? "12 6" : undefined}
          />
        ))}

        {/* Twin J58 Nacelles & Translating Inlet Spikes */}
        {[172, 368].map((ny, idx) => (
          <g key={idx}>
            <rect
              x={555}
              y={ny - 26}
              width={360}
              height={52}
              rx={10}
              fill="rgba(10, 45, 96, 0.85)"
              stroke={accentStroke}
              strokeWidth={2.6}
            />
            {/* Sliding titanium shock cone spike */}
            <polygon
              points={`${505 + spikeSlidePx},${ny} ${568 + spikeSlidePx},${ny - 18} ${568 + spikeSlidePx},${ny + 18}`}
              fill={stageIndex >= 3 ? V10_COLORS.crimsonPillBg : V10_COLORS.brass}
              stroke="#FFFFFF"
              strokeWidth={2}
            />
            {/* Afterburner nozzle chevrons */}
            <polygon
              points={`915,${ny - 22} 968,${ny - 14} 968,${ny + 14} 915,${ny + 22}`}
              fill="rgba(245,200,75,0.28)"
              stroke={V10_COLORS.line}
              strokeWidth={2}
            />
          </g>
        ))}

        {/* Wet-Wing Integral Fuel Tank Bays (6 tanks along fuselage spine) */}
        {[340, 425, 510, 610, 710, 810].map((tx, idx) => (
          <g key={tx}>
            <rect
              x={tx}
              y={246}
              width={66}
              height={48}
              rx={4}
              fill={stageIndex === 2 ? "rgba(56,189,248,0.42)" : "rgba(20,86,166,0.75)"}
              stroke={stageIndex === 0 ? "#FFFFFF" : V10_COLORS.brass}
              strokeWidth={2}
              strokeDasharray={stageIndex === 0 ? "6 4" : undefined}
            />
            <text
              x={tx + 33}
              y={275}
              textAnchor="middle"
              fontFamily={V10_FONTS.mono}
              fontSize={13}
              fontWeight={700}
              fill="#FFFFFF"
            >
              T{idx + 1}
            </text>
          </g>
        ))}

        {/* Expansion seam visual indicator at mid-fuselage */}
        <line
          x1={600}
          y1={238 - seamGap}
          x2={600}
          y2={302 + seamGap}
          stroke={stageIndex === 0 ? V10_COLORS.brass : "#22C55E"}
          strokeWidth={stageIndex === 0 ? 4 : 3}
          strokeDasharray={stageIndex === 0 ? "5 4" : undefined}
        />
      </g>

      {/* Stage-specific physics annotations safely inset from edges */}
      {stageIndex === 0 && (
        <>
          <ForceVector x1={490} y1={108} x2={585} y2={228} label="COLD SLIP SEAMS OPEN" accent startFrame={6} />
          <DimensionLine x1={150} y1={488} x2={965} y2={488} label="32.7 M TITANIUM AIRFRAME" offset={22} side="below" startFrame={10} fontSize={18} />
        </>
      )}
      {stageIndex === 1 && (
        <>
          <ForceVector x1={275} y1={130} x2={155} y2={248} label="NOSE STRETCH +10 CM" startFrame={6} />
          <ForceVector x1={765} y1={504} x2={765} y2={394} label="CORRUGATED RIBS FLEX" startFrame={12} />
          <g>
            <rect x={340} y={44} width={560} height={48} rx={6} fill="rgba(10,31,58,0.94)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
            <text x={620} y={76} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill={V10_COLORS.brass}>
              300°C CRUISE · TANKS SEALED TIGHT
            </text>
          </g>
        </>
      )}
      {stageIndex === 2 && (
        <>
          {/* Route cyan JP-7 cooling manifold cleanly along tank upper/lower rails without striking T1-T3 text */}
          <DrawOnPath d="M 345 232 L 620 232 L 725 172 L 905 172" startFrame={4} durFrames={28} weight="hero" color="#38BDF8" />
          <DrawOnPath d="M 345 308 L 620 308 L 725 368 L 905 368" startFrame={6} durFrames={28} weight="hero" color="#38BDF8" />
          <g>
            <rect x={310} y={42} width={620} height={50} rx={6} fill="rgba(10,31,58,0.94)" stroke="#38BDF8" strokeWidth={2.2} />
            <text x={620} y={75} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill="#FFFFFF">
              JP-7 LIQUID RADIATOR · 700 KW HEAT SINK
            </text>
          </g>
          <ForceVector x1={1125} y1={112} x2={980} y2={166} label="16 TEB SHOTS" startFrame={14} />
        </>
      )}
      {stageIndex >= 3 && (
        <>
          <ForceVector x1={230} y1={146} x2={495} y2={172} label="427°C COMPRESSOR WALL" accent startFrame={6} />
          <g>
            <rect x={310} y={40} width={620} height={52} rx={6} fill={V10_COLORS.crimsonPillBg} />
            <text x={620} y={75} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={30} fontWeight={700} fill="#FFFFFF">
              MACH 3.34 THERMAL WALL · 427°C LIMIT
            </text>
          </g>
          <DimensionLine x1={505} y1={465} x2={595} y2={465} label="66 CM SPIKE" offset={22} side="below" startFrame={12} fontSize={18} />
        </>
      )}
    </svg>
  );
};
