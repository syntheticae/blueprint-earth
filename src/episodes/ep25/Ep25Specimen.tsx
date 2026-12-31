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

export const EP25_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "drop_silos", label: "5 VORTEX SILOS", metric: "70 m DEEP · 30 m WIDE" },
  { id: "slurry_tunnel", label: "6.3 km TUNNEL", metric: "50 m DEEP · 10.6 m BORE" },
  { id: "pillar_vault", label: "59-PILLAR VAULT", metric: "29,500 t BALLAST" },
  { id: "jet_pumps", label: "4 JET TURBINES", metric: "56,000 hp · 200 t/s" },
];

/**
 * Recurring G-Cans Subterranean Flood Discharge System Specimen Spine (1240x540 canonical viewBox).
 * Mounted across 4 chapters (Ch01, Ch04, Ch05, Ch06) with strictly increasing activeStageIndex [0,1,2,3].
 * Follows Ep23/Ep24 N-1 Law: ZERO diagonal/short ForceVector labels — every label uses SvgLabelPill
 * cleanly parked >= 28px clear of shafts and lines in open negative space.
 */
export const renderEp25SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const flowP = Math.min(1, progress * 1.35);

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Surface Datum Line: Kasukabe Suburbs / Route 16 / Soccer Field / Edo River Levee */}
      <line x1={60} y1={116} x2={1180} y2={116} stroke="rgba(248,250,253,0.72)" strokeWidth={2.2} strokeDasharray="8 6" />
      <SvgHaloText x={225} y={96} text="NAKAGAWA BASIN RIVERS (SURFACE)" fontSize={13} fill="#FFFFFF" />
      <SvgHaloText x={765} y={96} text="KASUKABE SOCCER FIELD" fontSize={13} fill={V10_COLORS.brass} />
      <SvgHaloText x={1075} y={96} text="EDO RIVER LEVEE" fontSize={13} fill="#7DD3FC" />

      {/* Soccer Field Turf Band over Pressure-Adjusting Tank */}
      <rect x={630} y={108} width={270} height={8} rx={2} fill="#34D399" opacity={0.85} />

      {/* Stage 0: Five 70 m Concrete Drop Silos (Left Intake Shaft Cluster) */}
      {[126, 214, 302].map((sx, idx) => {
        const active = stageIndex === 0;
        return (
          <g key={idx}>
            <rect
              x={sx}
              y={116}
              width={48}
              height={286}
              rx={3}
              fill={active ? "rgba(56,189,248,0.28)" : "rgba(10,31,58,0.62)"}
              stroke={active ? V10_COLORS.brass : "rgba(248,250,253,0.68)"}
              strokeWidth={active ? 2.6 : 1.8}
            />
            {/* Spiral Vortex Baffle Lines inside Shaft 3 */}
            <path
              d={`M ${sx + 8} 145 Q ${sx + 24} 165 ${sx + 40} 182 Q ${sx + 24} 202 ${sx + 8} 222 Q ${sx + 24} 242 ${sx + 40} 262`}
              fill="none"
              stroke={active ? "#7DD3FC" : "rgba(125,211,252,0.42)"}
              strokeWidth={2}
            />
            <SvgHaloText x={sx + 24} y={422} text={`S${5 - idx}`} fontSize={12} fill="rgba(248,250,253,0.85)" />
          </g>
        );
      })}

      {/* Stage 1: 6.3 km Main Subterranean Concrete Tunnel (50 m Underground, 10.6 m Bore) */}
      <rect
        x={126}
        y={356}
        width={512}
        height={46}
        rx={6}
        fill={stageIndex === 1 ? "rgba(56,189,248,0.34)" : "rgba(15,62,126,0.72)"}
        stroke={stageIndex === 1 ? V10_COLORS.brass : "#7DD3FC"}
        strokeWidth={stageIndex === 1 ? 3 : 2}
      />
      <SvgHaloText x={470} y={384} text="6.3 km TUNNEL · 10.6 m DIAMETER (-50 m)" fontSize={13} fill="#FFFFFF" />

      {/* Animated Hydraulic Flow Path along Tunnel */}
      <DrawOnPath
        d="M 150 132 L 150 379 L 642 379 L 642 252 L 902 252 L 976 252 L 976 144 L 1126 144"
        startFrame={4}
        durFrames={32}
        weight="standard"
        color={stageIndex >= 2 ? V10_COLORS.brass : "#38BDF8"}
      />

      {/* Stage 2: Pressure-Adjusting Water Tank ("Underground Temple" 177 m x 78 m x 18 m, 59 Pillars) */}
      <rect
        x={630}
        y={178}
        width={272}
        height={138}
        rx={4}
        fill={stageIndex === 2 ? "rgba(245,200,75,0.22)" : "rgba(10,31,58,0.70)"}
        stroke={stageIndex === 2 ? V10_COLORS.brass : "#FFFFFF"}
        strokeWidth={stageIndex === 2 ? 3 : 2}
      />
      {/* Mini Concrete Colonnade Inside Vault */}
      {[652, 690, 728, 766, 804, 842, 878].map((px, idx) => (
        <rect
          key={idx}
          x={px}
          y={184}
          width={14}
          height={126}
          fill={stageIndex === 2 ? V10_COLORS.brass : "rgba(248,250,253,0.45)"}
          opacity={stageIndex === 2 ? 0.85 : 0.65}
        />
      ))}
      {/* Water Wave Fill Inside Vault */}
      <rect
        x={634}
        y={252}
        width={264}
        height={60}
        fill="rgba(56,189,248,0.34)"
      />
      <SvgHaloText x={766} y={338} text="177 m × 78 m × 18 m SURGE VAULT (59 PILLARS)" fontSize={13} fill="#FFFFFF" />

      {/* Stage 3: Showa Drainage Pump Station (4 x 14,000 hp Gas Turbines -> 14 m Lift into Edo River) */}
      <rect
        x={936}
        y={136}
        width={92}
        height={180}
        rx={4}
        fill={stageIndex === 3 ? "rgba(217,30,54,0.26)" : "rgba(15,62,126,0.74)"}
        stroke={stageIndex === 3 ? V10_COLORS.brass : "#FFFFFF"}
        strokeWidth={stageIndex === 3 ? 2.8 : 2}
      />
      {/* Turbine Head & Vertical Pump Shaft */}
      <rect x={950} y={148} width={64} height={34} rx={3} fill={V10_COLORS.brass} opacity={0.9} />
      <line x1={982} y1={182} x2={982} y2={284} stroke="#FFFFFF" strokeWidth={4} />
      <circle cx={982} cy={284} r={18} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2.2} />

      {/* 14 m Discharge Sluiceway into Edo River Basin */}
      <path
        d="M 1028 164 L 1126 164 L 1168 122 L 1188 122 L 1188 188 L 1028 188 Z"
        fill="rgba(56,189,248,0.38)"
        stroke="#7DD3FC"
        strokeWidth={2}
      />
      <SvgHaloText x={1108} y={208} text="200 m³/s → EDO RIVER" fontSize={13} fill={V10_COLORS.brass} />

      {/* Stage-Specific Clean SvgLabelPills Parked Strictly in Open Negative Space */}
      {stageIndex === 0 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <DimensionLine x1={88} y1={116} x2={88} y2={402} label="70 m" side="left" offset={12} startFrame={6} />
          <SvgLabelPill x={496} y={214} text="PASSIVE OVERFLOW WEIRS" subtext="ZERO ELECTRIC GATES TO JAM" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={496} y={292} text="SPIRAL VORTEX WALLS" subtext="BLEEDS 110 km/h DROP SHOCK" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={980} y={448} text="5 SILOS · 30 m WIDE" subtext="FITS SPACE SHUTTLE UPRIGHT (56 m)" tone="navy" fontSize={15} subFontSize={12} />
        </g>
      )}

      {stageIndex === 1 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <SvgLabelPill x={496} y={212} text="UNDER NATIONAL ROUTE 16" subtext="PUBLIC CORRIDOR · 50 m DEPTH" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={496} y={292} text="SLURRY SHIELD BALANCE" subtext="5 atm GROUNDWATER COUNTERFORCE" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={980} y={448} text="670,000 m³ CAPACITY" subtext="PRECAST WATERPROOF CONCRETE RING" tone="navy" fontSize={15} subFontSize={12} />
        </g>
      )}

      {stageIndex === 2 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <ForceVector x1={715} y1={408} x2={715} y2={352} label="" accent startFrame={6} />
          <ForceVector x1={818} y1={408} x2={818} y2={352} label="" accent startFrame={10} />
          <SvgLabelPill x={476} y={226} text="~250,000 t UPLIFT" subtext="EMPTY VAULT ACTS LIKE SUBMARINE" tone="crimson" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={766} y={456} text="59 × 500 t = 29,500 t PILLARS" subtext="DEAD-WEIGHT ANCHORS + ROOF SOIL" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1068} y={392} text="SURGE CUSHION" subtext="ABSORBS PUMP BRAKE HAMMER" tone="cyan" fontSize={14} subFontSize={12} />
        </g>
      )}

      {stageIndex === 3 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <ForceVector x1={1082} y1={284} x2={1082} y2={224} label="" startFrame={6} />
          <SvgLabelPill x={476} y={226} text="4 × 14,000 hp JET CORES" subtext="56,000 hp · OFF-GRID FUEL TANKS" tone="crimson" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={766} y={456} text="3.8 m MIXED-FLOW IMPELLERS" subtext="14 m VERTICAL LIFT · ZERO STALL" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1068} y={392} text="4 × 50 = 200 t/s" subtext="1 SCHOOL POOL EVERY SECOND" tone="cyan" fontSize={15} subFontSize={12} />
        </g>
      )}
    </svg>
  );
};
