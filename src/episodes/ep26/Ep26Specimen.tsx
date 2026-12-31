import React from "react";
import {
  DimensionLine,
  DrawOnPath,
  ForceVector,
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

export const EP26_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "sapphire_base", label: "Al2O3 SAPPHIRE", metric: "16% LATTICE GAP" },
  { id: "buffer_layer", label: "20 nm GaN BUFFER", metric: "510°C -> 1,050°C" },
  { id: "ptype_anneal", label: "p-GaN N2 ANNEAL", metric: "Mg-H UNLOCKED" },
  { id: "ingan_white", label: "3 nm InGaN + YAG", metric: "450 nm · 160 lm/W" },
];

/**
 * Recurring Gallium Nitride Blue LED Epitaxial Stack Specimen Spine (1240x540 canonical viewBox).
 * Mounted across 4 chapters (Ch01, Ch03, Ch04, Ch06) with strictly increasing activeStageIndex [0,1,2,3].
 * Follows v12.4 N-1 Law: ZERO diagonal/short ForceVector labels — every callout uses SvgLabelPill
 * cleanly parked >= 28px clear of shafts and lines in open negative space.
 */
export const renderEp26SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const flowP = Math.min(1, progress * 1.35);

  const stackX = 360;
  const stackW = 520;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Outer Cleanroom Axis Datum */}
      <line x1={68} y1={454} x2={1172} y2={454} stroke="rgba(248,250,253,0.68)" strokeWidth={2} strokeDasharray="8 6" />
      <SvgHaloText x={620} y={482} text="EPITAXIAL WAFER GROWTH DATUM · 2-INCH SAPPHIRE SUBSTRATE (Al2O3)" fontSize={13} fill="#FFFFFF" />

      {/* Stage 0: Sapphire Substrate Base (Al2O3) */}
      <rect
        x={stackX}
        y={378}
        width={stackW}
        height={74}
        rx={4}
        fill={stageIndex === 0 ? "rgba(56,189,248,0.34)" : "rgba(10,31,58,0.72)"}
        stroke={stageIndex === 0 ? V10_COLORS.brass : "rgba(248,250,253,0.74)"}
        strokeWidth={stageIndex === 0 ? 3 : 2}
      />
      {[404, 466, 528, 590, 652, 714, 776, 838].map((ax, i) => (
        <circle
          key={i}
          cx={ax}
          cy={415}
          r={6}
          fill={stageIndex === 0 ? V10_COLORS.brass : "#7DD3FC"}
          opacity={0.85}
        />
      ))}
      <SvgHaloText x={620} y={442} text="SAPPHIRE SUBSTRATE (Al2O3) · +16% WIDER SPACING" fontSize={12} fill="#FFFFFF" />

      {/* Stage 1: Low-Temp 20 nm Buffer Layer + n-GaN Base */}
      <rect
        x={stackX}
        y={336}
        width={stackW}
        height={38}
        rx={3}
        fill={stageIndex === 1 ? "rgba(245,200,75,0.34)" : "rgba(15,62,126,0.78)"}
        stroke={stageIndex === 1 ? V10_COLORS.brass : "#7DD3FC"}
        strokeWidth={stageIndex === 1 ? 3 : 2}
      />
      {/* Strain-absorbing buffer islands */}
      {[386, 444, 502, 560, 618, 676, 734, 792, 850].map((bx, i) => (
        <rect
          key={i}
          x={bx - 16}
          y={346}
          width={32}
          height={18}
          rx={4}
          fill={stageIndex === 1 ? V10_COLORS.brass : "rgba(125,211,252,0.42)"}
          opacity={0.85}
        />
      ))}
      <rect
        x={stackX}
        y={264}
        width={stackW}
        height={68}
        rx={4}
        fill={stageIndex === 1 ? "rgba(56,189,248,0.28)" : "rgba(15,62,126,0.72)"}
        stroke={stageIndex === 1 ? V10_COLORS.brass : "rgba(248,250,253,0.72)"}
        strokeWidth={2.2}
      />
      <SvgHaloText x={620} y={304} text="n-TYPE GaN (Si DOPED · SPARE ELECTRONS)" fontSize={14} fill="#FFFFFF" />

      {/* Stage 3 Active Quantum Well Slice (3 nm InGaN sandwiched between n-GaN & p-GaN) */}
      <rect
        x={stackX}
        y={224}
        width={stackW}
        height={36}
        rx={3}
        fill={stageIndex === 3 ? "rgba(47,183,255,0.52)" : "rgba(10,31,58,0.78)"}
        stroke={stageIndex === 3 ? "#38BDF8" : V10_COLORS.brass}
        strokeWidth={stageIndex === 3 ? 3.2 : 2}
      />
      {/* Indium-rich localization pockets */}
      {[420, 500, 580, 660, 740, 820].map((px, i) => (
        <ellipse
          key={i}
          cx={px}
          cy={242}
          rx={22}
          ry={10}
          fill={stageIndex === 3 ? "#38BDF8" : "rgba(56,189,248,0.34)"}
          stroke="#FFFFFF"
          strokeWidth={1.5}
        />
      ))}
      <SvgHaloText x={620} y={247} text="3 nm InGaN QUANTUM WELL · 2.75 eV (450 nm BLUE)" fontSize={13} fill="#FFFFFF" />

      {/* Stage 2: p-Type Mg-Doped GaN Layer (Unlocked by N2 Anneal) */}
      <rect
        x={stackX}
        y={144}
        width={stackW}
        height={76}
        rx={4}
        fill={stageIndex === 2 ? "rgba(217,30,54,0.32)" : "rgba(15,62,126,0.76)"}
        stroke={stageIndex === 2 ? V10_COLORS.brass : "#FFFFFF"}
        strokeWidth={stageIndex === 2 ? 3 : 2}
      />
      <SvgHaloText x={620} y={187} text="p-TYPE GaN (Mg DOPED · N2 ANNEALED AT 400–700°C)" fontSize={14} fill="#FFFFFF" />

      {/* Stage 3: YAG:Ce Yellow Phosphor Dome Cap */}
      <path
        d={`M ${stackX + 56} 142 Q 620 26 ${stackX + stackW - 56} 142 Z`}
        fill={stageIndex === 3 ? "rgba(245,200,75,0.38)" : "rgba(245,200,75,0.14)"}
        stroke={stageIndex === 3 ? V10_COLORS.brass : "rgba(245,200,75,0.55)"}
        strokeWidth={stageIndex === 3 ? 3 : 2}
      />
      <SvgHaloText x={620} y={110} text="YAG:Ce PHOSPHOR DOME -> WHITE LIGHT" fontSize={13} fill="#FFFFFF" />

      {/* Animated Vertical Growth / Photon Flow Spine */}
      <DrawOnPath
        d="M 620 426 L 620 68"
        startFrame={4}
        durFrames={30}
        weight="hairline"
        color={stageIndex === 3 ? "#38BDF8" : V10_COLORS.brass}
      />

      {/* Stage-Specific Clean SvgLabelPills Parked Strictly in Left & Right Open Negative Space */}
      {stageIndex === 0 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <DimensionLine x1={328} y1={378} x2={328} y2={452} label="Al2O3" side="left" offset={12} startFrame={6} />
          <SvgLabelPill x={182} y={248} text="NO MOLTEN GaN" subtext="DECOMPOSES PAST 1,000°C" tone="crimson" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={182} y={368} text="16% LATTICE GAP" subtext="SAPPHIRE STUDS TOO WIDE" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1054} y={248} text="2.75 eV CLIFF" subtext="450 nm ROYAL BLUE TARGET" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1054} y={368} text="10¹⁰ CRACKS / cm²" subtext="DIRECT GROWTH SHATTERS" tone="crimson" fontSize={15} subFontSize={12} />
        </g>
      )}

      {stageIndex === 1 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <ForceVector x1={620} y1={52} x2={620} y2={122} label="" startFrame={6} />
          <SvgLabelPill x={182} y={214} text="510°C GaN BUFFER" subtext="20 nm COMPLIANT CUSHION" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={182} y={346} text="TWO-FLOW REACTOR" subtext="VERTICAL N2/H2 GAS CURTAIN" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1054} y={214} text="1,050°C RAMP" subtext="MIRROR-SMOOTH SINGLE CRYSTAL" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1054} y={346} text="NAGOYA + TOKUSHIMA" subtext="1986 AlN -> 1991 GaN BUFFER" tone="navy" fontSize={15} subFontSize={12} />
        </g>
      )}

      {stageIndex === 2 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <ForceVector x1={448} y1={172} x2={448} y2={106} label="" accent startFrame={6} />
          <ForceVector x1={792} y1={172} x2={792} y2={106} label="" accent startFrame={10} />
          <SvgLabelPill x={182} y={196} text="Mg-H HANDCUFFS" subtext="NH3 GAS TRAPPED HOLES" tone="crimson" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={182} y={336} text="10⁸ Ω·cm INSULATOR" subtext="DEAD BRICK FOR 20 YEARS" tone="navy" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1054} y={196} text="400–700°C N2 BAKE" subtext="BOILS H2 GAS OUT IN MINUTES" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1054} y={336} text="1,000,000× DROP" subtext="TRUE p-TYPE CONDUCTIVITY" tone="cyan" fontSize={15} subFontSize={12} />
        </g>
      )}

      {stageIndex === 3 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <ForceVector x1={528} y1={134} x2={474} y2={62} label="" startFrame={6} />
          <ForceVector x1={712} y1={134} x2={766} y2={62} label="" startFrame={10} />
          <SvgLabelPill x={182} y={192} text="3 nm InGaN WELLS" subtext="INDIUM POCKETS DODGE CRACKS" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={182} y={334} text="YAG:Ce PHOSPHOR" subtext="BLUE + YELLOW -> WHITE LIGHT" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1054} y={192} text="160 lm/W LED" subtext="10× OVER 16 lm/W FILAMENT" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1054} y={334} text="10 W = 1,600 lm" subtext="2014 NOBEL PRIZE IN PHYSICS" tone="navy" fontSize={15} subFontSize={12} />
        </g>
      )}
    </svg>
  );
};
