import React from "react";
import {
  DimensionLine,
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

export const EP33_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "voltage_funnel", label: "SINGLE 3 m ROD FUNNEL", metric: "30 Ω · 12 kV -> 6 kV/m" },
  { id: "copper_waffle", label: "BURIED COPPER WAFFLE", metric: "0.5 Ω · 2,500°C WELDS" },
  { id: "granite_armor", label: "15 cm WASHED GRANITE", metric: "3,000 Ω·m · +13 kΩ BOOTS" },
  { id: "ieee80_stack", label: "4-LAYER IEEE 80 STACK", metric: "50 ms TRIP · 519 mA SAFE" },
];

/**
 * Recurring 500 kV Substation Ground-Grid Cross-Section Specimen Spine (1240x540 canonical viewBox).
 * Mounted across 4 chapters (Ch02, Ch03, Ch04, Ch06) with strictly increasing activeStageIndex [0,1,2,3].
 * Zero-defect v12.5 invariants: label="" on vertical DimensionLine gauges, parked open-space SvgLabelPill
 * annotations, true SI units (Ω·m, kΩ, mA, ms, cm, kV, kA), zero overlap.
 */
export const renderEp33SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const pulse = 0.5 + 0.5 * Math.sin(progress * Math.PI * 4);
  const cx = 620;
  const groundY = 232;
  const gravelTopY = stageIndex >= 2 ? 204 : groundY;
  const meshY = 304;
  const rodBottomY = 426;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Upper Technical Datum Line */}
      <line x1={76} y1={42} x2={1164} y2={42} stroke="rgba(125,211,252,0.42)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={28}
        text="IEEE STD 80 SUBSTATION GROUNDING SPECIMEN · 500 kV BAY · 20 kA FAULT ARCHITECTURE"
        fontSize={13}
        fill="#BAE6FD"
      />

      {/* Deep Clay Soil Strata Cutaway */}
      <rect
        x={270}
        y={groundY}
        width={700}
        height={210}
        rx={6}
        fill="rgba(15,43,88,0.72)"
        stroke="rgba(186,230,253,0.45)"
        strokeWidth={2}
      />
      {[276, 332, 388].map((sy, idx) => (
        <line
          key={`strata_${idx}`}
          x1={276}
          y1={sy}
          x2={964}
          y2={sy}
          stroke="rgba(186,230,253,0.18)"
          strokeWidth={1.4}
          strokeDasharray="10 8"
        />
      ))}

      {/* Stage 2+ Crushed Washed Granite Surface Blanket (15 cm, 3,000 Ω·m) */}
      {stageIndex >= 2 && (
        <g>
          <rect
            x={270}
            y={gravelTopY}
            width={700}
            height={groundY - gravelTopY}
            fill="rgba(226,232,240,0.28)"
            stroke={V10_COLORS.brass}
            strokeWidth={2.4}
          />
          {Array.from({ length: 26 }, (_, i) => {
            const gx = 286 + i * 26;
            const gy = gravelTopY + 9 + (i % 3) * 6;
            return (
              <polygon
                key={`stone_${i}`}
                points={`${gx},${gy} ${gx + 9},${gy - 4} ${gx + 15},${gy + 4} ${gx + 4},${gy + 7}`}
                fill="rgba(241,245,249,0.78)"
                stroke="#0F3E7E"
                strokeWidth={0.9}
              />
            );
          })}
        </g>
      )}

      {/* Above-Ground 500 kV Steel Pylon Footing & Ribbed Porcelain Bushing */}
      <g>
        {/* Concrete Plinth */}
        <rect
          x={cx - 46}
          y={gravelTopY - 18}
          width={92}
          height={22}
          rx={2}
          fill="#475569"
          stroke="#E2E8F0"
          strokeWidth={2}
        />
        {/* Galvanized Steel Frame */}
        <path
          d={`M ${cx - 34} ${gravelTopY - 18} L ${cx - 22} 112 L ${cx + 22} 112 L ${cx + 34} ${gravelTopY - 18} Z`}
          fill="rgba(148,163,184,0.34)"
          stroke="#E2E8F0"
          strokeWidth={2.4}
        />
        <line x1={cx - 28} y1={164} x2={cx + 28} y2={132} stroke="#CBD5E1" strokeWidth={2} />
        <line x1={cx + 28} y1={164} x2={cx - 28} y2={132} stroke="#CBD5E1" strokeWidth={2} />
        {/* Porcelain Insulator Stack */}
        {[82, 92, 102].map((iy, idx) => (
          <ellipse
            key={`ins_${idx}`}
            cx={cx}
            cy={iy}
            rx={18}
            ry={4.2}
            fill="#9A3412"
            stroke="#FED7AA"
            strokeWidth={1.3}
          />
        ))}
        <line x1={cx} y1={62} x2={cx} y2={112} stroke="#F5C84B" strokeWidth={3.2} />
      </g>

      {/* Stage 0: Steep Single-Rod Hemispherical Voltage Funnel (12 kV -> 6 kV) */}
      {stageIndex === 0 && (
        <g>
          {[68, 128, 196].map((r, i) => (
            <path
              key={`hemi_${i}`}
              d={`M ${cx - r} ${groundY} A ${r} ${r * 0.85} 0 0 0 ${cx + r} ${groundY}`}
              fill={i === 0 ? "rgba(217,30,54,0.34)" : "none"}
              stroke={i === 0 ? "#FF6B7E" : i === 1 ? V10_COLORS.brass : "#7DD3FC"}
              strokeWidth={i === 0 ? 3.2 : 2.2}
              strokeDasharray={i === 0 ? undefined : "8 6"}
            />
          ))}
          {/* Steep 1/r Potential Profile Curve Above Ground */}
          <path
            d={`M 300 222 Q 480 218 555 178 Q 595 142 620 88 Q 645 142 685 178 Q 760 218 940 222`}
            fill="none"
            stroke="#D91E36"
            strokeWidth={3.6}
          />
          <circle cx={620} cy={88} r={7 + pulse * 4} fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.8} />
          {/* Single Lonely Copper Rod */}
          <line x1={cx} y1={groundY} x2={cx} y2={rodBottomY} stroke="#F59E0B" strokeWidth={7} strokeLinecap="round" />
        </g>
      )}

      {/* Stage 1..3: Buried Exothermic-Welded 4/0 Copper Grid Waffle + Deep Vertical Rods */}
      {stageIndex >= 1 && (
        <g>
          {/* Flattened Equipotential Raft Profile Above Ground */}
          <path
            d={`M 278 214 L 320 144 L 920 144 L 962 214`}
            fill="none"
            stroke={stageIndex === 3 ? "#38BDF8" : V10_COLORS.brass}
            strokeWidth={3.2}
            strokeDasharray="10 5"
          />
          {/* Main Horizontal 4/0 Bare Copper Grid Bus (0.5 m Deep) */}
          <line x1={310} y1={meshY} x2={930} y2={meshY} stroke="#F59E0B" strokeWidth={6} strokeLinecap="round" />
          {/* Deep Vertical Ground Rods + Exothermic Cadweld Cross Nodes */}
          {[330, 475, 620, 765, 910].map((rx, idx) => (
            <g key={`rod_${idx}`}>
              <line
                x1={rx}
                y1={idx === 2 ? gravelTopY : meshY}
                x2={rx}
                y2={rodBottomY}
                stroke="#EA580C"
                strokeWidth={5.5}
                strokeLinecap="round"
              />
              {/* Exothermic Molten-Fused Copper Node */}
              <circle
                cx={rx}
                cy={meshY}
                r={idx === 2 ? 9 + pulse * 2.5 : 7.5}
                fill="#F5C84B"
                stroke="#FFFFFF"
                strokeWidth={1.6}
              />
            </g>
          ))}
          {/* Stage 2+ Outer Perimeter Gradient Control Loop (1 m Outside Fence) */}
          {stageIndex >= 2 && (
            <g>
              <line x1={296} y1={gravelTopY - 42} x2={296} y2={gravelTopY} stroke="#E2E8F0" strokeWidth={3} />
              <line x1={944} y1={gravelTopY - 42} x2={944} y2={gravelTopY} stroke="#E2E8F0" strokeWidth={3} />
              <circle cx={278} cy={meshY} r={7} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.6} />
              <circle cx={962} cy={meshY} r={7} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.6} />
            </g>
          )}
          {/* Stage 3 High-Speed 50 ms SF6 Breaker Trip Pulse */}
          {stageIndex === 3 && (
            <g>
              <rect
                x={574}
                y={104}
                width={92}
                height={34}
                rx={4}
                fill="rgba(14,165,233,0.28)"
                stroke="#38BDF8"
                strokeWidth={2.2}
              />
              <SvgHaloText x={620} y={126} text="SF6 TRIP 50 ms" fontSize={12} fill="#FFFFFF" />
            </g>
          )}
        </g>
      )}

      {/* Clean Left & Right Vertical Gauges (label="" per Ep31/32 N-1 law — text strictly in parked pills!) */}
      <DimensionLine x1={116} y1={gravelTopY} x2={116} y2={rodBottomY} label="" color="#BAE6FD" />
      <DimensionLine x1={1124} y1={gravelTopY} x2={1124} y2={rodBottomY} label="" color={V10_COLORS.brass} />

      {/* Parked Open-Space Annotation Pills (Zero Overlap Across All 4 Stages) */}
      <SvgLabelPill
        x={240}
        y={104}
        text={
          stageIndex === 0
            ? "STEP CLIFF: 12 kV -> 6 kV"
            : stageIndex === 1
            ? "YARD RAFT: 10 kV FLAT GPR"
            : "PERIMETER FENCE LOOP: 1 m OUT"
        }
        tone={stageIndex === 0 ? "crimson" : stageIndex === 1 ? "brass" : "navy"}
        fontSize={13}
      />
      <SvgLabelPill
        x={990}
        y={104}
        text={
          stageIndex === 3
            ? "DALZIEL SAFE: 519 mA @ 50 ms"
            : stageIndex === 2
            ? "WASHED GRANITE: 3,000 Ω·m"
            : "FAULT LOAD: 20 kA @ 500 kV"
        }
        tone={stageIndex === 3 ? "brass" : stageIndex === 2 ? "brass" : "crimson"}
        fontSize={13}
      />
      <SvgLabelPill
        x={216}
        y={274}
        text={stageIndex >= 2 ? "15 cm ROCK + 0.5 m GRID" : "0.5 m TRENCH · 100 Ω·m CLAY"}
        tone="navy"
        fontSize={13}
      />
      <SvgLabelPill
        x={1016}
        y={274}
        text={stageIndex === 0 ? "SINGLE ROD: 30 Ω FAIL" : "EXOTHERMIC 2,500°C WELD"}
        tone={stageIndex === 0 ? "crimson" : "brass"}
        fontSize={13}
      />
      <SvgLabelPill
        x={244}
        y={474}
        text={stageIndex === 0 ? "BODY SHORTCUT: 6 A (60× LETHAL)" : "TOTAL GRID RESISTANCE: 0.5 Ω"}
        tone={stageIndex === 0 ? "crimson" : "navy"}
        fontSize={13}
      />
      <SvgLabelPill
        x={984}
        y={474}
        text={
          stageIndex === 3
            ? "4-LAYER STACK: 0 SHOCKS"
            : stageIndex === 2
            ? "BOOT SERIES: 14 kΩ (14× SAFE)"
            : "3 m DEEP VERTICAL RODS"
        }
        tone={stageIndex >= 2 ? "brass" : "navy"}
        fontSize={13}
      />
    </svg>
  );
};
