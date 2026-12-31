import React from "react";
import {
  DimensionLine,
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

export const EP31_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "buoyant_hull", label: "EXCESS-BUOYANCY HULL", metric: "78,000 t LIFT · 60,000 t MASS" },
  { id: "tension_legs", label: "16× STEEL TENDONS", metric: "18,000 t PULL · < 3 cm HEAVE" },
  { id: "suction_piles", label: "SUCTION CAISSONS", metric: "3,000 t/PILE · 150 atm PRESS" },
  { id: "storm_handoff", label: "3 km DP3 & WIND", metric: "±1.5 m LOCK · 45 s EDS" },
];

/**
 * Recurring Deepwater Tension-Leg Platform Specimen Spine (1240x540 canonical viewBox).
 * Mounted across 4 chapters (Ch02, Ch03, Ch04, Ch06) with strictly increasing activeStageIndex [0,1,2,3].
 * Follows v12.4 N-1 safety laws: clean open-space pill parking, >= 28px clearance, zero label collisions.
 */
export const renderEp31SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const swayPx = Math.sin(progress * Math.PI * 2) * (stageIndex === 1 ? 14 : 7);
  const wavePhase = progress * Math.PI * 4;
  const cx = 620 + swayPx;

  // Build smooth ocean surface wave path across y=178
  const wavePts: string[] = [];
  for (let x = 76; x <= 1164; x += 24) {
    const y = 178 + Math.sin(x * 0.022 + wavePhase) * 6;
    wavePts.push(`${x === 76 ? "M" : "L"} ${x} ${y.toFixed(1)}`);
  }
  const waveD = wavePts.join(" ");

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Upper Datum Header */}
      <line x1={76} y1={42} x2={1164} y2={42} stroke="rgba(125,211,252,0.42)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={28}
        text="API RP 2T TENSION-LEG ARCHITECTURE · 60,000 t PLATFORM · 1,200–1,580 m TLP / 3,000 m DP3"
        fontSize={13}
        fill="#BAE6FD"
      />

      {/* Deep Ocean Water Column Shaded Band */}
      <rect x={76} y={178} width={1088} height={240} fill="rgba(10,36,78,0.42)" />

      {/* Animated Ocean Surface Swell */}
      <path d={waveD} fill="none" stroke="#7DD3FC" strokeWidth={2.8} />

      {/* Soft Marine Clay Seabed Strata (y = 418..476) */}
      <line x1={76} y1={418} x2={1164} y2={418} stroke="rgba(242,237,228,0.72)" strokeWidth={2.2} />
      <rect x={76} y={418} width={1088} height={58} fill="rgba(120,86,52,0.34)" />
      {[120, 220, 320, 420, 820, 920, 1020, 1120].map((sx, idx) => (
        <line
          key={`clay_${idx}`}
          x1={sx - 22}
          y1={436 + (idx % 2) * 14}
          x2={sx + 22}
          y2={436 + (idx % 2) * 14}
          stroke="rgba(217,155,38,0.34)"
          strokeWidth={1.6}
          strokeDasharray="6 6"
        />
      ))}

      {/* Seabed Suction Caisson Piles (Stage 2 Highlight) */}
      {[-128, 128].map((dx, i) => {
        const px = 620 + dx;
        const activePile = stageIndex === 2;
        return (
          <g key={`pile_${i}`}>
            {/* Inverted hollow steel bucket embedded into seabed clay */}
            <rect
              x={px - 28}
              y={404}
              width={56}
              height={64}
              rx={3}
              fill={activePile ? "rgba(217,155,38,0.46)" : "rgba(148,163,184,0.32)"}
              stroke={activePile ? V10_COLORS.brass : "#CBD5E1"}
              strokeWidth={activePile ? 3 : 2}
            />
            {/* Top sealed suction cap + ROV valve */}
            <rect x={px - 32} y={398} width={64} height={8} rx={2} fill={activePile ? V10_COLORS.brass : "#94A3B8"} />
            {/* Lower Elastomeric Flex-Joint socket */}
            <circle cx={px} cy={394} r={7} fill={activePile ? "#D91E36" : "#7DD3FC"} stroke="#FFFFFF" strokeWidth={1.6} />
          </g>
        );
      })}

      {/* 16x Taut Hollow Steel Tendons (4 groups represented cleanly on left/right columns) */}
      {[-138, -118, 118, 138].map((dx, i) => {
        const topX = cx + dx;
        const botX = 620 + (dx < 0 ? -128 : 128) + (dx % 20 === 0 ? 0 : dx < 0 ? (i === 0 ? -8 : 8) : (i === 2 ? -8 : 8));
        const activeTendon = stageIndex === 1 || stageIndex === 2;
        const pulseY = 388 - ((progress * 260 + i * 48) % 162);
        const tFrac = (388 - pulseY) / (388 - 224);
        const pulseX = botX + (topX - botX) * tFrac;
        return (
          <g key={`tendon_${i}`}>
            <line
              x1={topX}
              y1={224}
              x2={botX}
              y2={394}
              stroke={activeTendon ? V10_COLORS.brass : "rgba(186,230,253,0.78)"}
              strokeWidth={activeTendon ? 3.4 : 2.2}
            />
            <circle cx={pulseX} cy={pulseY} r={activeTendon ? 4.2 : 3} fill={activeTendon ? "#FDE047" : "#7DD3FC"} />
          </g>
        );
      })}

      {/* Central Steel Production Well Riser Pipe */}
      <line
        x1={cx}
        y1={154}
        x2={620}
        y2={418}
        stroke={stageIndex === 3 ? "#38BDF8" : "rgba(242,237,228,0.52)"}
        strokeWidth={stageIndex === 3 ? 4 : 2.4}
        strokeDasharray="10 5"
      />
      {/* Seabed Blowout Preventer (BOP) Stack */}
      <rect
        x={608}
        y={394}
        width={24}
        height={26}
        rx={3}
        fill={stageIndex === 3 ? "#D91E36" : "#475569"}
        stroke="#FFFFFF"
        strokeWidth={1.6}
      />

      {/* Floating 4-Column Ring-Pontoon TLP Hull (Stage 0 Highlight) */}
      <g>
        {/* Submerged Ring Pontoon */}
        <rect
          x={cx - 122}
          y={202}
          width={244}
          height={24}
          rx={4}
          fill={stageIndex === 0 ? "rgba(249,115,22,0.76)" : "rgba(51,65,85,0.88)"}
          stroke={stageIndex === 0 ? V10_COLORS.brass : "#CBD5E1"}
          strokeWidth={2.4}
        />
        {/* Left & Right Giant Buoyant Columns */}
        {[-106, 106].map((dx, i) => (
          <g key={`col_${i}`}>
            <rect
              x={cx + dx - 26}
              y={128}
              width={52}
              height={98}
              rx={4}
              fill={stageIndex === 0 ? "#EA580C" : "#C2410C"}
              stroke="#F8FAFC"
              strokeWidth={2}
            />
            <rect
              x={cx + dx - 26}
              y={128}
              width={52}
              height={42}
              rx={2}
              fill="#64748B"
              stroke="#F8FAFC"
              strokeWidth={1.8}
            />
            {/* Flared Tendon Porch + Upper Flex-Joint */}
            <rect
              x={cx + (dx < 0 ? dx - 44 : dx + 20)}
              y={210}
              width={24}
              height={16}
              rx={2}
              fill={V10_COLORS.brass}
              stroke="#FFFFFF"
              strokeWidth={1.5}
            />
          </g>
        ))}

        {/* Topside Production Truss Deck */}
        <rect
          x={cx - 142}
          y={104}
          width={284}
          height={26}
          rx={3}
          fill="#334155"
          stroke="#F8FAFC"
          strokeWidth={2.2}
        />
        {/* Central Drilling Derrick */}
        <polygon
          points={`${cx - 24},104 ${cx + 24},104 ${cx + 10},56 ${cx - 10},56`}
          fill="rgba(241,245,249,0.22)"
          stroke="#F8FAFC"
          strokeWidth={2.4}
        />
        <line x1={cx - 18} y1={86} x2={cx + 18} y2={86} stroke="#F8FAFC" strokeWidth={1.6} />
        <line x1={cx - 14} y1={72} x2={cx + 14} y2={72} stroke="#F8FAFC" strokeWidth={1.6} />
        {/* Helideck Cantilever on Left */}
        <line x1={cx - 142} y1={110} x2={cx - 178} y2={102} stroke="#F5C84B" strokeWidth={3.5} />
      </g>

      {/* Upward Excess-Buoyancy Callout Arrows (Clear of Hull on Left/Right) */}
      {[-188, 188].map((dx, i) => (
        <g key={`buoy_${i}`}>
          <line
            x1={cx + dx}
            y1={206}
            x2={cx + dx}
            y2={148}
            stroke={stageIndex === 0 || stageIndex === 1 ? "#38BDF8" : "rgba(125,211,252,0.5)"}
            strokeWidth={3}
          />
          <polygon
            points={`${cx + dx},138 ${cx + dx - 7},152 ${cx + dx + 7},152`}
            fill={stageIndex === 0 || stageIndex === 1 ? "#38BDF8" : "rgba(125,211,252,0.5)"}
          />
        </g>
      ))}

      {/* Clean Left & Right Depth Gauge Brackets (Text Parked Strictly Clear of Gauge Lines & Pills) */}
      <DimensionLine
        x1={118}
        y1={178}
        x2={118}
        y2={418}
        label=""
        color="#BAE6FD"
      />
      <DimensionLine
        x1={1126}
        y1={178}
        x2={1126}
        y2={418}
        label=""
        color={V10_COLORS.brass}
      />

      {/* Stage-Focused Open-Space Annotation Pills (Zero Overlap Across All 4 Stages) */}
      <SvgLabelPill
        x={276}
        y={104}
        text={stageIndex === 0 ? "EXCESS BUOYANCY: +18,000 t" : "78,000 t LIFT − 60,000 t RIG"}
        tone={stageIndex === 0 ? "crimson" : "navy"}
        fontSize={13}
      />
      <SvgLabelPill
        x={964}
        y={104}
        text={stageIndex === 3 ? "SLIP JOINT + 45 s EDS" : "HEAVE < 3 cm · SURGE ±25 m"}
        tone={stageIndex === 3 ? "crimson" : "navy"}
        fontSize={13}
      />
      <SvgLabelPill
        x={292}
        y={246}
        text="16× TENDONS · 1,125 t EACH"
        tone={stageIndex === 1 ? "brass" : "navy"}
        fontSize={13}
      />
      <SvgLabelPill
        x={252}
        y={356}
        text="1,200–1,580 m TLP DEPTH"
        tone="navy"
        fontSize={13}
      />
      <SvgLabelPill
        x={988}
        y={298}
        text="3,000 m DP3 ZONE"
        tone={stageIndex === 3 ? "brass" : "navy"}
        fontSize={13}
      />
      <SvgLabelPill
        x={954}
        y={452}
        text="SUCTION PILES · 150 atm CLAY LOCK"
        tone={stageIndex === 2 ? "brass" : "navy"}
        fontSize={13}
      />
    </svg>
  );
};
