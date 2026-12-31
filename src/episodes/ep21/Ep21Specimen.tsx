import React from "react";
import { DimensionLine, DrawOnPath, ForceVector, SpecimenStage, V10_COLORS, V10_FONTS } from "../../components/v10";

export const EP21_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "eggshell", label: "EGGSHELL RATIO", metric: "20 CM · 1:1,000 SKIN" },
  { id: "ruled", label: "STRAIGHT RULINGS", metric: "K < 0 · -50% CONCRETE" },
  { id: "buoyancy", label: "BUOYANT DRAFT", metric: "2% EVAP · 25 T/S AIR" },
  { id: "ribs", label: "ACI 334.2R RIBS", metric: "2× REBAR · -30% SUCTION" },
];

/**
 * Recurring 200m Hyperbolic Cooling Tower Structural Specimen Spine (1240x540 canonical viewBox).
 * Mounted across 4 chapters with strictly increasing activeStageIndex [0,1,2,3].
 */
export const renderEp21SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const cx = 620;
  const topY = 82;
  const waistY = 212;
  const botY = 438;
  const baseY = 478;
  const topHalfW = 148;
  const waistHalfW = 112;
  const botHalfW = 218;

  const leftWallPath = `M ${cx - topHalfW} ${topY} Q ${cx - waistHalfW} ${waistY} ${cx - botHalfW} ${botY}`;
  const shellFillPath = `${leftWallPath} L ${cx + botHalfW} ${botY} Q ${cx + waistHalfW} ${waistY} ${cx + topHalfW} ${topY} Z`;

  const shellFill =
    stageIndex === 0
      ? "rgba(24, 96, 178, 0.50)"
      : stageIndex === 1
        ? "rgba(245, 200, 75, 0.22)"
        : stageIndex === 2
          ? "rgba(56, 189, 248, 0.26)"
          : "rgba(24, 96, 178, 0.56)";

  // Helper point on hyperboloid curve at normalized height u in [0..1] (0=top, 1=bot)
  const shellHalfW = (u: number) => {
    const one = 1 - u;
    return one * one * topHalfW + 2 * one * u * waistHalfW + u * u * botHalfW;
  };
  const shellY = (u: number) => {
    const one = 1 - u;
    return one * one * topY + 2 * one * u * waistY + u * u * botY;
  };

  // Straight diagonal ruled-surface lines across the curved hyperboloid face
  const rulingAngles = [-0.88, -0.58, -0.28, 0.02, 0.32, 0.62, 0.9];
  const vStruts = [-196, -152, -108, -64, -20, 24, 68, 112, 156, 200];

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Subtle architectural datum centerlines */}
      <line x1={cx} y1={42} x2={cx} y2={500} stroke="rgba(248,250,253,0.20)" strokeWidth={1.5} strokeDasharray="10 8" />
      <line x1={150} y1={baseY} x2={1090} y2={baseY} stroke="rgba(248,250,253,0.45)" strokeWidth={2.4} />

      {/* Ground foundation ring beam */}
      <rect
        x={cx - botHalfW - 14}
        y={baseY}
        width={(botHalfW + 14) * 2}
        height={16}
        rx={3}
        fill="rgba(10,31,58,0.85)"
        stroke={V10_COLORS.line}
        strokeWidth={2}
      />

      {/* Open perimeter diagonal V-columns supporting the hollow concrete shell */}
      {vStruts.map((dx, i) => {
        const xBase = cx + dx;
        const xLeft = cx + dx - 18;
        const xRight = cx + dx + 18;
        return (
          <g key={i}>
            <line x1={xLeft} y1={botY} x2={xBase} y2={baseY} stroke={V10_COLORS.line} strokeWidth={3.2} />
            <line x1={xRight} y1={botY} x2={xBase} y2={baseY} stroke={V10_COLORS.line} strokeWidth={3.2} />
          </g>
        );
      })}

      {/* Hyperboloid Concrete Shell Body */}
      <path d={shellFillPath} fill={shellFill} stroke={V10_COLORS.line} strokeWidth={3.4} />
      {/* Open elliptical top lip & lower lintel ring */}
      <ellipse
        cx={cx}
        cy={topY}
        rx={topHalfW}
        ry={16}
        fill="rgba(10,45,96,0.72)"
        stroke={stageIndex >= 3 ? V10_COLORS.brass : V10_COLORS.line}
        strokeWidth={stageIndex >= 3 ? 4.4 : 2.8}
      />
      <line x1={cx - botHalfW} y1={botY} x2={cx + botHalfW} y2={botY} stroke={V10_COLORS.line} strokeWidth={3} />

      {/* Stage 1+: Doubly-Ruled Straight Diagonal Rebar Generator Lines */}
      {stageIndex >= 1 &&
        rulingAngles.map((f, idx) => {
          const xTop1 = cx + f * topHalfW * 0.92;
          const xBot1 = cx + Math.max(-0.96, Math.min(0.96, f + 0.42)) * botHalfW * 0.94;
          const xTop2 = cx + f * topHalfW * 0.92;
          const xBot2 = cx + Math.max(-0.96, Math.min(0.96, f - 0.42)) * botHalfW * 0.94;
          const activeCol = stageIndex === 1 ? V10_COLORS.brass : "rgba(248,250,253,0.26)";
          const w = stageIndex === 1 ? 2.4 : 1.3;
          return (
            <g key={idx} opacity={stageIndex === 1 ? 0.35 + 0.65 * progress : 0.45}>
              <line x1={xTop1} y1={topY + 4} x2={xBot1} y2={botY - 2} stroke={activeCol} strokeWidth={w} />
              <line x1={xTop2} y1={topY + 4} x2={xBot2} y2={botY - 2} stroke={activeCol} strokeWidth={w} />
            </g>
          );
        })}

      {/* Stage 2: Internal Spray Zone, Corrugated Fill Pack & Buoyant H2O Vapor Draft */}
      {stageIndex === 2 && (
        <g>
          {/* Corrugated PVC film-fill deck */}
          <rect
            x={cx - 196}
            y={382}
            width={392}
            height={36}
            rx={4}
            fill="rgba(10,31,58,0.88)"
            stroke={V10_COLORS.brass}
            strokeWidth={2.2}
          />
          {Array.from({ length: 14 }).map((_, k) => (
            <line
              key={k}
              x1={cx - 182 + k * 28}
              y1={386}
              x2={cx - 170 + k * 28}
              y2={414}
              stroke="rgba(245,200,75,0.65)"
              strokeWidth={1.8}
            />
          ))}
          {/* Rising buoyant warm vapor plume arrows */}
          <DrawOnPath
            d={`M ${cx - 58} 366 Q ${cx - 42} 225 ${cx - 32} 46`}
            startFrame={4}
            durFrames={26}
            weight="hero"
            color="#38BDF8"
          />
          <DrawOnPath
            d={`M ${cx} 366 L ${cx} 38`}
            startFrame={6}
            durFrames={26}
            weight="hero"
            color="#FFFFFF"
          />
          <DrawOnPath
            d={`M ${cx + 58} 366 Q ${cx + 42} 225 ${cx + 32} 46`}
            startFrame={8}
            durFrames={26}
            weight="hero"
            color="#38BDF8"
          />
        </g>
      )}

      {/* Stage 3: Exterior Vertical 3cm Aerodynamic Ribs + Top Stiffening Cornice Ring */}
      {stageIndex >= 3 && (
        <g>
          {[-0.82, -0.62, -0.42, -0.22, 0.0, 0.22, 0.42, 0.62, 0.82].map((frac, idx) => {
            const pts = [0, 0.25, 0.5, 0.75, 1]
              .map((u) => `${(cx + frac * shellHalfW(u)).toFixed(1)},${shellY(u).toFixed(1)}`)
              .join(" ");
            return (
              <polyline
                key={idx}
                points={pts}
                fill="none"
                stroke={V10_COLORS.brass}
                strokeWidth={2.6}
                opacity={0.45 + 0.55 * progress}
              />
            );
          })}
        </g>
      )}

      {/* Stage-Specific Safe Annotations (Zero Edge Clipping, Wide Pill Boxes) */}
      {stageIndex === 0 && (
        <>
          <DimensionLine
            x1={cx - botHalfW - 46}
            y1={topY}
            x2={cx - botHalfW - 46}
            y2={baseY}
            label="200 M HEIGHT"
            offset={28}
            side="left"
            startFrame={6}
            fontSize={18}
          />
          <ForceVector
            x1={cx + 265}
            y1={waistY}
            x2={cx + waistHalfW + 12}
            y2={waistY}
            label="20 CM WAIST WALL"
            accent
            startFrame={10}
          />
          <g>
            <rect x={852} y={310} width={348} height={94} rx={8} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
            <text x={1026} y={348} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={26} fontWeight={700} fill={V10_COLORS.brass}>
              1 : 1,000 SKIN RATIO
            </text>
            <text x={1026} y={382} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
              6.4× THINNER THAN EGGSHELL
            </text>
          </g>
        </>
      )}

      {stageIndex === 1 && (
        <>
          <ForceVector
            x1={170}
            y1={178}
            x2={440}
            y2={212}
            label="STRAIGHT REBAR"
            startFrame={6}
            fontSize={16}
          />
          <ForceVector
            x1={cx + 362}
            y1={292}
            x2={cx + 184}
            y2={292}
            label="MEMBRANE TENSION"
            accent
            startFrame={12}
            fontSize={16}
          />
          <g>
            <rect x={858} y={76} width={342} height={88} rx={8} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
            <text x={1029} y={114} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={25} fontWeight={700} fill={V10_COLORS.brass}>
              DOUBLY-RULED SADDLE
            </text>
            <text x={1029} y={146} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
              K &lt; 0 · −50% CONCRETE
            </text>
          </g>
        </>
      )}

      {stageIndex === 2 && (
        <>
          <ForceVector
            x1={146}
            y1={456}
            x2={376}
            y2={456}
            label="COOL INTAKE"
            startFrame={6}
            fontSize={16}
          />
          <ForceVector
            x1={cx + 392}
            y1={456}
            x2={cx + 252}
            y2={456}
            label="ZERO FANS"
            accent
            startFrame={10}
            fontSize={16}
          />
          <g>
            <rect x={840} y={96} width={368} height={92} rx={8} fill="rgba(10,31,58,0.92)" stroke="#38BDF8" strokeWidth={2.2} />
            <text x={1024} y={134} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={24} fontWeight={700} fill="#38BDF8">
              H2O (18) &lt; DRY AIR (29)
            </text>
            <text x={1024} y={168} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
              25,000 KG/S BUOYANT DRAFT
            </text>
          </g>
        </>
      )}

      {stageIndex >= 3 && (
        <>
          <ForceVector
            x1={154}
            y1={92}
            x2={428}
            y2={86}
            label="CORNICE TOP RING"
            startFrame={6}
            fontSize={16}
          />
          <ForceVector
            x1={cx + 380}
            y1={236}
            x2={cx + 158}
            y2={236}
            label="3 CM VERTICAL RIBS"
            accent
            startFrame={12}
            fontSize={16}
          />
          <g>
            <rect x={840} y={326} width={368} height={92} rx={8} fill={V10_COLORS.crimsonPillBg} />
            <text x={1024} y={364} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={24} fontWeight={700} fill="#FFFFFF">
              ACI 334.2R DOUBLE CAGE
            </text>
            <text x={1024} y={398} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
              −30% PEAK FLANK SUCTION
            </text>
          </g>
        </>
      )}
    </svg>
  );
};
