import React from "react";
import {
  DimensionLine,
  DrawOnPath,
  ForceVector,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
  type SpecimenStage,
} from "../../components/v10";

export const EP17_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "descent", label: "GRADE DESCENT", metric: "7% • 130 KM/H" },
  { id: "fade", label: "BRAKE FADE", metric: "315°C • +1 CM" },
  { id: "plunge", label: "GRAVEL PLUNGE", metric: "50 CM • 0.25 R" },
  { id: "lock", label: "ARREST LOCK", metric: "23 MJ • 0.45 G" },
];

export const renderEp17SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  // Truck x advances across stages along the cross-section profile
  const truckBaseX = [170, 390, 670, 880][stageIndex] ?? 170;
  const truckX = truckBaseX + progress * 34;
  // Stage 0-1: rolling on downhill asphalt; Stage 2-3: sinking axle-deep into pea gravel trough
  const sinkPx = stageIndex === 2 ? 22 + progress * 18 : stageIndex >= 3 ? 42 : 0;
  const truckY = stageIndex === 0 ? 195 : stageIndex === 1 ? 235 : 265 + sinkPx;
  const tiltDeg = stageIndex <= 1 ? 6 : -4;
  const stressGlow = stageIndex >= 1;

  return (
    <svg viewBox="0 0 1200 500" style={{ width: "100%", height: "100%" }}>
      {/* Mountain highway descending grade (left half) transitioning to uphill gravel trough (right half) */}
      <DrawOnPath
        d="M 60 215 L 540 295 L 1140 245"
        startFrame={0}
        durFrames={22}
        weight="hero"
        color={V10_COLORS.line}
      />

      {/* Concrete arrestor trough cutaway (x=540..1120) */}
      <DrawOnPath
        d="M 540 295 L 560 365 L 1120 330 L 1140 245"
        startFrame={4}
        durFrames={26}
        weight="standard"
        color={V10_COLORS.lineMuted}
        fill="rgba(22, 58, 102, 0.52)"
      />

      {/* Tapered pea-gravel pebble matrix inside trough */}
      {Array.from({ length: 34 }, (_, i) => {
        const col = i % 17;
        const row = Math.floor(i / 17);
        const cx = 575 + col * 31 + (row % 2) * 14;
        const cy = 310 + row * 19 - col * 2.2;
        const displaced = stageIndex >= 2 && cx > truckX + 40 && cx < truckX + 185;
        return (
          <circle
            key={i}
            cx={cx + (displaced ? progress * 16 : 0)}
            cy={cy - (displaced ? progress * 24 : 0)}
            r={6.5}
            fill={displaced ? V10_COLORS.crimsonGlow : "rgba(244,241,234,0.22)"}
            stroke={displaced ? V10_COLORS.crimson : V10_COLORS.lineMuted}
            strokeWidth={1.4}
          />
        );
      })}

      {/* Under-bed drainage pipe (Stage 2-3 engineering detail) */}
      <DrawOnPath
        d="M 580 385 L 1100 352"
        startFrame={10}
        durFrames={22}
        weight="hairline"
        color={V10_COLORS.brass}
        dasharray="10 8"
      />
      <text
        x={840}
        y={415}
        textAnchor="middle"
        fontFamily={V10_FONTS.mono}
        fontSize={16}
        fill={V10_COLORS.brass}
        letterSpacing="0.08em"
      >
        PERFORATED SUB-BED DRAINAGE + 1.0 M TAPERED PEA GRAVEL TROUGH
      </text>

      {/* Class-8 Semi-Truck CAD Silhouette */}
      <g transform={`translate(${truckX}, ${truckY}) rotate(${tiltDeg})`}>
        {/* 53-ft Freight Trailer */}
        <rect
          x={-110}
          y={-76}
          width={158}
          height={58}
          fill="rgba(22,58,102,0.78)"
          stroke={V10_COLORS.line}
          strokeWidth={2.8}
        />
        <line x1={-110} y1={-46} x2={48} y2={-46} stroke={V10_COLORS.lineMuted} strokeWidth={1.3} />
        {/* Tractor Cab */}
        <path
          d="M 54 -70 L 96 -70 L 112 -46 L 130 -40 L 130 -18 L 54 -18 Z"
          fill="rgba(22,58,102,0.92)"
          stroke={V10_COLORS.line}
          strokeWidth={2.8}
        />
        {/* Windshield */}
        <polygon points="84,-64 106,-46 84,-46" fill="rgba(244,241,234,0.2)" stroke={V10_COLORS.lineMuted} strokeWidth={1.2} />
        {/* Wheels */}
        {[-82, -52, 68, 114].map((wx, idx) => {
          const hotBrake = stageIndex === 1 && idx <= 2;
          const buried = stageIndex >= 2;
          return (
            <g key={wx}>
              <circle
                cx={wx}
                cy={-8}
                r={14}
                fill={hotBrake ? V10_COLORS.crimsonGlow : V10_COLORS.paperEdge}
                stroke={hotBrake || buried ? V10_COLORS.crimson : V10_COLORS.line}
                strokeWidth={hotBrake ? 3.2 : 2.2}
              />
              <circle cx={wx} cy={-8} r={5} fill={hotBrake ? V10_COLORS.crimson : V10_COLORS.lineMuted} />
            </g>
          );
        })}
        {/* Stage-specific physics indicator */}
        {stressGlow && stageIndex === 1 && (
          <path
            d="M -92 -22 Q -105 -52 -80 -80 M -62 -22 Q -72 -56 -48 -84"
            fill="none"
            stroke={V10_COLORS.crimson}
            strokeWidth={2.5}
            strokeDasharray="6 5"
          />
        )}
      </g>

      {/* Dimension & Force Callouts per stage (strictly in open blueprint space, zero silhouette overlap) */}
      {stageIndex === 0 && (
        <>
          <DimensionLine x1={70} y1={118} x2={480} y2={182} label="7% DOWNGRADE • 23 MJ KINETIC" offset={-28} startFrame={8} />
          <ForceVector x1={270} y1={172} x2={380} y2={190} label="" accent startFrame={12} />
          <text x={335} y={154} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.crimsonText}>
            130 KM/H DESCENT
          </text>
        </>
      )}
      {stageIndex === 1 && (
        <>
          <ForceVector x1={250} y1={104} x2={342} y2={156} label="" accent startFrame={8} />
          <text x={245} y={88} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.crimsonText}>
            315°C DRUM GROWTH
          </text>
          <DimensionLine x1={130} y1={340} x2={435} y2={376} label="5 CM STROKE EXHAUSTED" offset={32} startFrame={12} />
        </>
      )}
      {stageIndex === 2 && (
        <>
          <DimensionLine x1={555} y1={142} x2={1110} y2={108} label="190 M TAPERED ARRESTER BED" offset={-26} startFrame={8} />
          <ForceVector x1={960} y1={196} x2={845} y2={204} label="" accent startFrame={12} />
          <text x={905} y={178} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.crimsonText}>
            0.25 R GRANULAR DRAG
          </text>
        </>
      )}
      {stageIndex >= 3 && (
        <>
          <DimensionLine x1={600} y1={132} x2={1090} y2={102} label="0.45 G SAFE DECELERATION • 0 ROLLBACK" offset={-26} startFrame={6} />
          <ForceVector x1={1095} y1={196} x2={1005} y2={202} label="" accent startFrame={10} />
          <text x={1035} y={178} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.crimsonText}>
            23 MJ LOCKED
          </text>
        </>
      )}
    </svg>
  );
};

export const Ep17SpecimenBeat: React.FC<{
  activeStageIndex: number;
  stressLevel: number;
  vertical?: boolean;
}> = ({ activeStageIndex, stressLevel, vertical = false }) => (
  <SpecimenSpine
    specimenCode="RIG-40T"
    specimenName="40-TON RUNAWAY ARREST PROFILE"
    stages={EP17_SPECIMEN_STAGES}
    activeStageIndex={activeStageIndex}
    stressLevel={stressLevel}
    renderSpecimenSvg={renderEp17SpecimenSvg}
    vertical={vertical}
  />
);
