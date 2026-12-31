import React from "react";
import {
  DimensionLine,
  DrawOnPath,
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

export const EP30_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "hinge_base", label: "ZERO-MOMENT PIN", metric: "M = 0 MN·m · 0 BOLTS" },
  { id: "ceramic_core", label: "ALUMINA PORCELAIN", metric: "750 t · 500 MPa · 120 kV" },
  { id: "guy_spiderweb", label: "120° GUY SPIDERWEB", metric: "8 BAYS · 64× EULER" },
  { id: "torque_crown", label: "TORQUE STAR & DAMPERS", metric: "629 m · 392 t STEEL" },
];

/**
 * Recurring 600-Meter Guyed Steel Broadcast Mast Specimen Spine (1240x540 canonical viewBox).
 * Mounted across 4 chapters (Ch02, Ch03, Ch04, Ch06) with strictly increasing activeStageIndex [0,1,2,3].
 * Follows v12.4 N-1 Laws: ZERO diagonal/short ForceVector labels, ZERO DimensionLine/SvgHaloText
 * vertical overlap (> 28px clearance), every callout parked cleanly in open negative space.
 */
export const renderEp30SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const flowP = Math.min(1, progress * 1.35);
  const swayPx = Math.sin(progress * Math.PI * 2) * (stageIndex === 0 ? 7 : 3.5);
  const mastTopX = 620 + swayPx;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Upper Structural Datum Line */}
      <line x1={76} y1={46} x2={1164} y2={46} stroke="rgba(125,211,252,0.42)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={32}
        text="629 m KVLY-TV & 646 m WARSAW MAST ARCHITECTURE · 3.0 m FACE · >200:1 ASPECT RATIO"
        fontSize={13}
        fill="#BAE6FD"
      />

      {/* Ground Horizon Datum Line */}
      <line x1={88} y1={392} x2={1152} y2={392} stroke="rgba(242,237,228,0.68)" strokeWidth={2.2} />
      <rect x={88} y={392} width={1064} height={24} fill="rgba(15,38,76,0.48)" />

      {/* Left & Right Buried Concrete Guy Deadman Anchor Blocks (400 m Radius) */}
      {[178, 344, 896, 1062].map((ax, i) => (
        <g key={`anc_${i}`}>
          <rect
            x={ax - 18}
            y={386}
            width={36}
            height={22}
            rx={3}
            fill={stageIndex === 2 ? "rgba(217,155,38,0.42)" : "rgba(148,163,184,0.34)"}
            stroke={stageIndex === 2 ? V10_COLORS.brass : "#CBD5E1"}
            strokeWidth={2}
          />
          <circle cx={ax} cy={386} r={4} fill={V10_COLORS.brass} />
        </g>
      ))}

      {/* Symmetrical Pre-Tensioned Catenary Guy Wires (Stage 2 Highlight) */}
      {[
        { ax: 178, ty: 88, sag: 16 },
        { ax: 178, ty: 176, sag: 12 },
        { ax: 344, ty: 266, sag: 9 },
        { ax: 1062, ty: 88, sag: 16 },
        { ax: 1062, ty: 176, sag: 12 },
        { ax: 896, ty: 266, sag: 9 },
      ].map((g, i) => {
        const mx = (g.ax + mastTopX) / 2;
        const my = (386 + g.ty) / 2 + g.sag;
        const activeGuy = stageIndex === 2 || stageIndex === 3;
        return (
          <path
            key={`guy_${i}`}
            d={`M ${g.ax} 386 Q ${mx} ${my} ${620 + swayPx * ((386 - g.ty) / 310)} ${g.ty}`}
            fill="none"
            stroke={activeGuy ? V10_COLORS.brass : "rgba(186,230,253,0.52)"}
            strokeWidth={activeGuy ? 2.6 : 1.7}
            strokeDasharray={stageIndex === 2 ? undefined : "6 4"}
          />
        );
      })}

      {/* Upper Anti-Torque Star Outrigger Arm (Stage 3 Highlight) */}
      <g>
        <line
          x1={mastTopX - 58}
          y1={96}
          x2={mastTopX + 58}
          y2={96}
          stroke={stageIndex === 3 ? "#F5C84B" : "#94A3B8"}
          strokeWidth={stageIndex === 3 ? 5 : 3}
          strokeLinecap="round"
        />
        <circle cx={mastTopX - 58} cy={96} r={5} fill={stageIndex === 3 ? "#D91E36" : "#7DD3FC"} />
        <circle cx={mastTopX + 58} cy={96} r={5} fill={stageIndex === 3 ? "#D91E36" : "#7DD3FC"} />
      </g>

      {/* Slender Red-and-White Steel Lattice Mast Column */}
      <g>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((bay) => {
          const yBot = 352 - bay * 34;
          const yTop = yBot - 34;
          const xBot = 620 + swayPx * ((352 - yBot) / 290);
          const xTop = 620 + swayPx * ((352 - yTop) / 290);
          const isRed = bay % 2 === 0;
          const col = isRed ? "#EF4444" : "#F8FAFC";
          return (
            <g key={`bay_${bay}`}>
              <line x1={xBot - 15} y1={yBot} x2={xTop - 15} y2={yTop} stroke={col} strokeWidth={3.2} />
              <line x1={xBot + 15} y1={yBot} x2={xTop + 15} y2={yTop} stroke={col} strokeWidth={3.2} />
              <line x1={xBot - 15} y1={yBot} x2={xTop + 15} y2={yTop} stroke={col} strokeWidth={1.6} opacity={0.85} />
              <line x1={xBot + 15} y1={yBot} x2={xTop - 15} y2={yTop} stroke={col} strokeWidth={1.6} opacity={0.85} />
              <line x1={xTop - 15} y1={yTop} x2={xTop + 15} y2={yTop} stroke={col} strokeWidth={1.8} />
            </g>
          );
        })}
        {/* Aviation Warning Beacon Tip */}
        <circle cx={mastTopX} cy={72} r={7} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
      </g>

      {/* Tapered Steel Pivot Cone + Ribbed Glazed Alumina Porcelain Base Insulator (Stages 0 & 1 Highlight) */}
      <g>
        <path
          d="M 605 352 L 635 352 L 625 369 L 615 369 Z"
          fill={stageIndex === 0 ? "#F5C84B" : "#94A3B8"}
          stroke="#FFFFFF"
          strokeWidth={1.8}
        />
        <ellipse
          cx={620}
          cy={377}
          rx={13}
          ry={8}
          fill={stageIndex === 1 ? "#FFFFFF" : "#E2E8F0"}
          stroke={stageIndex === 1 ? "#38BDF8" : V10_COLORS.brass}
          strokeWidth={stageIndex <= 1 ? 2.8 : 1.6}
        />
        {/* Concrete Base Pier */}
        <rect x={590} y={385} width={60} height={18} rx={2} fill="#475569" stroke="#CBD5E1" strokeWidth={1.8} />
      </g>

      {/* Animated Vertical Spine Axis Draw-On */}
      <DrawOnPath
        d="M 620 352 L 620 76"
        startFrame={4}
        durFrames={24}
        weight="hairline"
        color={V10_COLORS.brass}
      />

      {/* Span Radius Dimension Caliper (Strictly Clear of Halo Text) */}
      <DimensionLine
        x1={178}
        y1={426}
        x2={1062}
        y2={426}
        label="800 m GUY-ANCHOR CIRCLE (400 m RADIUS × 3 LANES @ 120°)"
        side="below"
        offset={18}
        startFrame={6}
      />

      {/* Stage-Specific Clean SvgLabelPills Parked Strictly in Open Negative Space */}
      {stageIndex === 0 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <SvgLabelPill x={240} y={120} text="RIGID BOLTS: 180 MN·m" subtext="RIPS CONCRETE & FLANGES" tone="crimson" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={990} y={120} text="TAPERED PIN: 0 MN·m" subtext="FREELY ROCKS IN GALES" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={990} y={246} text="ZERO BASE BOLTS" subtext="PURE AXIAL TRANSFER" tone="cyan" fontSize={15} subFontSize={12} />
        </g>
      )}
      {stageIndex === 1 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <SvgLabelPill x={240} y={120} text="420 t + 330 t = 750 t" subtext="DEAD CALM COMPRESSION" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={990} y={120} text="500 MPa ALUMINA CERAMIC" subtext="2× STEEL · 12.5× CONCRETE" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={990} y={246} text="120 kV RF ISOLATION" subtext="2 MW · 225 kHz WARSAW" tone="crimson" fontSize={15} subFontSize={12} />
        </g>
      )}
      {stageIndex === 2 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <SvgLabelPill x={240} y={120} text="15–27 STEEL STRANDS" subtext="10% TIA-222 PRE-TENSION" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={990} y={120} text="8 BAYS × 75 m = 64×" subtext="EULER BUCKLING 1/L²" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={990} y={246} text="CATENARY SAG SPRING" subtext="70°C THERMAL BUFFER" tone="brass" fontSize={15} subFontSize={12} />
        </g>
      )}
      {stageIndex === 3 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <SvgLabelPill x={240} y={120} text="STAR TORQUE ARRESTOR" subtext="STOPS 1991 WARSAW TWIST" tone="crimson" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={990} y={120} text="STOCKBRIDGE DAMPERS" subtext="KILLS 8 m ICE GALLOPING" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={990} y={246} text="392 t vs 50,000 t" subtext=">100× STEEL EFFICIENCY" tone="brass" fontSize={15} subFontSize={12} />
        </g>
      )}
    </svg>
  );
};
