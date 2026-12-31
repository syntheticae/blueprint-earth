import React from "react";
import {
  DimensionLine,
  DrawOnPath,
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

export const EP28_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "hull_rings", label: "HY-100 STEEL HULL", metric: "3.0 MPa · 50 mm" },
  { id: "double_raft", label: "FLOATING DOUBLE RAFT", metric: "-35 dB · -15 dB" },
  { id: "pumpjet_shroud", label: "SHROUDED PUMP-JET", metric: "0 BUBBLES · 3,100 kPa" },
  { id: "closed_life", label: "CLOSED LIFE SUPPORT", metric: "40,000 L/day · 90 d" },
];

/**
 * Recurring 170-Meter Stealth Submarine Cutaway Specimen Spine (1240x540 canonical viewBox).
 * Mounted across 4 chapters (Ch02, Ch03, Ch04, Ch05) with strictly increasing activeStageIndex [0,1,2,3].
 * Follows v12.4 N-1 Laws: ZERO diagonal/short ForceVector labels, ZERO DimensionLine/SvgHaloText
 * vertical overlap (<= 24px), every callout parked cleanly in open negative space.
 */
export const renderEp28SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const flowP = Math.min(1, progress * 1.35);

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Waterline / 300 m Patrol Depth Datum */}
      <line x1={76} y1={72} x2={1164} y2={72} stroke="rgba(125,211,252,0.45)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText x={620} y={56} text="300 m PATROL DEPTH · 3.0 MPa HYDROSTATIC LOAD · 95 dB RADIATED FLOOR" fontSize={13} fill="#BAE6FD" />

      {/* Outer Anechoic-Tiled Submarine Silhouette (Bow Left -> Conning Sail -> Tapered Stern Right) */}
      {/* Sail / Conning Tower */}
      <path
        d="M 412 196 L 430 118 L 516 118 L 528 196 Z"
        fill="rgba(15,38,76,0.90)"
        stroke="rgba(248,250,253,0.78)"
        strokeWidth={2.2}
      />
      {/* Diving Plane on Sail */}
      <rect x={448} y={148} width={52} height={10} rx={3} fill="#CBD5E1" opacity={0.85} />

      {/* Main Outer Pressure Hull Envelope (170 m x 13 m) */}
      <path
        d="M 218 268 C 218 206, 290 196, 360 196 L 866 196 C 928 196, 984 222, 1024 252 L 1024 284 C 984 314, 928 340, 866 340 L 360 340 C 290 340, 218 330, 218 268 Z"
        fill="rgba(15,62,126,0.78)"
        stroke={stageIndex === 0 ? V10_COLORS.brass : "rgba(248,250,253,0.84)"}
        strokeWidth={stageIndex === 0 ? 3.5 : 2.5}
      />

      {/* Outer 50 mm Matte-Black Anechoic Rubber Tile Band Along Hull */}
      <path
        d="M 232 268 C 232 214, 296 205, 360 205 L 864 205 L 864 331 L 360 331 C 296 331, 232 322, 232 268 Z"
        fill="none"
        stroke={stageIndex === 1 ? V10_COLORS.brass : "rgba(56,189,248,0.45)"}
        strokeWidth={2}
        strokeDasharray="16 5"
      />

      {/* Stage 0: Internal HY-100 Welded T-Frame Ring Stiffeners (spaced ~1 m) */}
      {[330, 386, 442, 498, 554, 610, 666, 722, 778, 834].map((rx, idx) => (
        <line
          key={idx}
          x1={rx}
          y1={202}
          x2={rx}
          y2={334}
          stroke={stageIndex === 0 ? V10_COLORS.brass : "rgba(186,230,253,0.42)"}
          strokeWidth={stageIndex === 0 ? 3.2 : 1.8}
        />
      ))}

      {/* Stage 3: Forward Closed Life-Support & O2 Electrolysis / CO2 Scrubber Deck */}
      <rect
        x={338}
        y={222}
        width={196}
        height={92}
        rx={6}
        fill={stageIndex === 3 ? "rgba(56,189,248,0.34)" : "rgba(10,31,58,0.72)"}
        stroke={stageIndex === 3 ? "#38BDF8" : "rgba(186,230,253,0.58)"}
        strokeWidth={stageIndex === 3 ? 3 : 1.8}
      />
      <SvgHaloText x={436} y={258} text="O2 ELECTROLYSIS" fontSize={12} fill="#FFFFFF" />
      <SvgHaloText x={436} y={282} text="AMINE SCRUBBER" fontSize={11} fill="#BAE6FD" />
      <SvgHaloText x={436} y={302} text="40,000 L/day RO" fontSize={11} fill="#F5C84B" />

      {/* Reactor Shielded Bulkhead Compartment */}
      <rect
        x={552}
        y={222}
        width={106}
        height={92}
        rx={6}
        fill="rgba(10,31,58,0.84)"
        stroke="rgba(245,200,75,0.68)"
        strokeWidth={2}
      />
      <circle cx={605} cy={268} r={24} fill="rgba(217,155,38,0.28)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
      <SvgHaloText x={605} y={272} text="30-YR" fontSize={12} fill="#FFFFFF" />

      {/* Stage 1: Aft Floating Double-Raft Engine Room on Elastomer Rubber Mounts */}
      <rect
        x={676}
        y={226}
        width={186}
        height={74}
        rx={6}
        fill={stageIndex === 1 ? "rgba(217,155,38,0.32)" : "rgba(10,31,58,0.78)"}
        stroke={stageIndex === 1 ? V10_COLORS.brass : "rgba(186,230,253,0.64)"}
        strokeWidth={stageIndex === 1 ? 3 : 1.8}
      />
      <SvgHaloText x={769} y={258} text="DOUBLE-RAFT DECK" fontSize={12} fill="#FFFFFF" />
      <SvgHaloText x={769} y={280} text="100-TON TURBINES" fontSize={11} fill="#BAE6FD" />
      {/* Elastomer Isolation Mount Springs Beneath Raft */}
      {[704, 748, 792, 836].map((mx, i) => (
        <rect
          key={i}
          x={mx - 8}
          y={304}
          width={16}
          height={24}
          rx={3}
          fill={stageIndex === 1 ? "#D91E36" : "#334155"}
          stroke="#FFFFFF"
          strokeWidth={1.6}
        />
      ))}

      {/* Propulsion Shaft Running Aft to Shrouded Pump-Jet */}
      <line x1={862} y1={268} x2={1028} y2={268} stroke="#E2E8F0" strokeWidth={5} />

      {/* Stage 2: Stern Shrouded Pump-Jet Propulsor Duct */}
      <g>
        <rect
          x={1016}
          y={224}
          width={48}
          height={88}
          rx={8}
          fill={stageIndex === 2 ? "rgba(56,189,248,0.36)" : "rgba(15,38,76,0.88)"}
          stroke={stageIndex === 2 ? V10_COLORS.brass : "#7DD3FC"}
          strokeWidth={stageIndex === 2 ? 3.2 : 2.2}
        />
        <line x1={1032} y1={230} x2={1032} y2={306} stroke={V10_COLORS.brass} strokeWidth={3} />
        <line x1={1048} y1={230} x2={1048} y2={306} stroke="#FFFFFF" strokeWidth={2.5} />
      </g>

      {/* Horizontal Spine Axis Draw-On */}
      <DrawOnPath
        d="M 218 268 L 1068 268"
        startFrame={4}
        durFrames={28}
        weight="hairline"
        color={V10_COLORS.brass}
      />

      {/* Hull Length Caliper Below (Clear of All Halo Text!) */}
      <DimensionLine x1={218} y1={374} x2={1064} y2={374} label="170 m LENGTH · 18,750 t SUBMERGED" side="below" offset={16} startFrame={6} />

      {/* Stage-Specific Clean SvgLabelPills Parked Strictly in Open Lower & Upper Negative Space */}
      {stageIndex === 0 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <SvgLabelPill x={240} y={454} text="HY-100 ALLOY" subtext="690 MPa YIELD · 50 mm WALL" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={620} y={454} text="T-FRAME RING RIBS" subtext="~1 m SPACING BEATS BUCKLING" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1000} y={454} text="15 mm ELASTIC SHRINK" subtext="300 t/m² AT 300 m DEPTH" tone="crimson" fontSize={15} subFontSize={12} />
        </g>
      )}
      {stageIndex === 1 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <SvgLabelPill x={240} y={454} text="BARE HULL: 130 dB" subtext="STEEL RINGS LIKE A DRUM" tone="crimson" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={620} y={454} text="DOUBLE RAFT: -35 dB" subtext="130 dB -> 95 dB FLOOR" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1000} y={454} text="30,000 RUBBER TILES" subtext="-15 dB ACTIVE SONAR ECHO" tone="cyan" fontSize={15} subFontSize={12} />
        </g>
      )}
      {stageIndex === 2 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <SvgLabelPill x={240} y={454} text="0.8 kPa VAPOR DROP" subtext="COLD 4°C WATER BOILS" tone="crimson" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={620} y={454} text="3,100 kPa DEPTH SQUEEZE" subtext="300 m CRUSHES BUBBLES" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1000} y={454} text="SHROUDED PUMP-JET" subtext="TRAPS TIP VORTICES SILENTLY" tone="brass" fontSize={15} subFontSize={12} />
        </g>
      )}
      {stageIndex === 3 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <SvgLabelPill x={240} y={454} text="30-YEAR URANIUM CORE" subtext="ZERO OXYGEN BURNED" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={620} y={454} text="40,000 L/day RO + H2O" subtext="SPLITS SEAWATER INTO O2" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1000} y={454} text="90-DAY SEALED PATROL" subtext="155 SAILORS · AMINE CO2 SCRUB" tone="navy" fontSize={15} subFontSize={12} />
        </g>
      )}
    </svg>
  );
};
