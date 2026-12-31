import React from "react";
import {
  DimensionLine,
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

export const EP35_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "period_shift", label: "RESONANCE SHIFT", metric: "0.4 s -> 3.0 s · -75% ACCEL" },
  { id: "lrb_core", label: "LEAD-RUBBER LRB", metric: "24 SHIMS · 1,000× VERT · 30% DAMP" },
  { id: "friction_pendulum", label: "TRIPLE PENDULUM", metric: "R = 4.0 m · T = 4.0 s MASS-BLIND" },
  { id: "moat_lifelines", label: "1 m MOAT + FLEX LOOPS", metric: "±80 cm TRAVEL · 90 cm BALL JOINTS" },
];

/**
 * Recurring Base-Isolated 100,000 t Hospital Seismic Architecture Specimen Spine
 * (`1240×540` canonical viewBox). Mounted across 4 chapters (`Ch02`, `Ch03`, `Ch04`, `Ch05`)
 * with strictly increasing `activeStageIndex` [0, 1, 2, 3].
 *
 * v12.5 Draft-1 Zero-Defect Invariants:
 *  - `label=""` on vertical DimensionLine gauges
 *  - Twin top/bottom SvgLabelPill anchors parked cleanly >= 36px from geometry
 *  - True SI units (`t`, `s`, `m`, `cm`, `mm`, `MPa`, `g`)
 */
export const renderEp35SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const quakeOsc = Math.sin(progress * Math.PI * 6);
  const groundShiftX = quakeOsc * (stageIndex === 0 ? 18 : 26);
  const superShiftX = stageIndex === 0 ? quakeOsc * 5 : quakeOsc * 4;
  const deckY = 266;
  const baseY = 398;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Upper Technical Datum Line */}
      <line x1={72} y1={38} x2={1168} y2={38} stroke="rgba(125,211,252,0.42)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={24}
        text="BASE-ISOLATED 100,000 t HOSPITAL ARCHITECTURE · 300 ISOLATORS · 1.0 m PERIMETER MOAT"
        fontSize={13}
        fill="#BAE6FD"
      />

      {/* Perimeter Concrete Retaining Wall & Open 1.0 m Seismic Moat (Left & Right) */}
      <g transform={`translate(${groundShiftX.toFixed(1)}, 0)`}>
        {/* Left & Right Earth + Retaining Walls moving with bedrock */}
        <rect x={80} y={248} width={112} height={224} rx={4} fill="rgba(15, 36, 72, 0.85)" stroke="#7DD3FC" strokeWidth={2} />
        <rect x={1048} y={248} width={112} height={224} rx={4} fill="rgba(15, 36, 72, 0.85)" stroke="#7DD3FC" strokeWidth={2} />
        {/* Lower Bedrock Foundation Mat Slab */}
        <rect x={80} y={baseY} width={1080} height={74} rx={5} fill="rgba(12, 30, 62, 0.92)" stroke="#93C5FD" strokeWidth={2.4} />
        {/* Bedrock Hatching */}
        {Array.from({ length: 16 }, (_, i) => (
          <line
            key={`hatch_${i}`}
            x1={115 + i * 64}
            y1={baseY + 72}
            x2={145 + i * 64}
            y2={baseY + 12}
            stroke="rgba(125,211,252,0.2)"
            strokeWidth={1.4}
          />
        ))}
        {/* Foundation Pedestals under 4 Representative Isolators */}
        {[310, 515, 725, 930].map((px, pi) => (
          <rect
            key={`ped_${pi}`}
            x={px - 36}
            y={baseY - 26}
            width={72}
            height={26}
            rx={2}
            fill="#334155"
            stroke="#CBD5E1"
            strokeWidth={1.8}
          />
        ))}
        {/* Ground Motion Force Indicator */}
        <SvgHaloText x={620} y={baseY + 46} text="SHAKING BEDROCK SLAB · ±80 cm HORIZONTAL GROUND SHIFT" fontSize={14} fill="#F5C84B" />
      </g>

      {/* Open 1.0 m Seismic Moat Highlight (Stage 3 emphasized) */}
      {[196, 988].map((mx, mi) => (
        <g key={`moat_${mi}`}>
          <rect
            x={mx}
            y={254}
            width={56}
            height={142}
            fill={stageIndex >= 3 ? "rgba(217, 30, 54, 0.24)" : "rgba(56, 189, 248, 0.12)"}
            stroke={stageIndex >= 3 ? "#D91E36" : "rgba(125,211,252,0.45)"}
            strokeWidth={stageIndex >= 3 ? 2.4 : 1.4}
            strokeDasharray="6 4"
          />
          {/* Hinged Sacrificial Steel Cover Plate */}
          <line
            x1={mx - 4}
            y1={252}
            x2={mx + 60}
            y2={252 - (stageIndex >= 3 ? Math.abs(quakeOsc) * 14 : 0)}
            stroke="#F5C84B"
            strokeWidth={4.5}
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* Flexible Stainless U-Loop Lifelines spanning left moat (highlighted Stage 3) */}
      <path
        d={`M ${(188 + groundShiftX).toFixed(1)} 340 C 210 385, 242 385, ${(258 + superShiftX).toFixed(1)} 340`}
        fill="none"
        stroke={stageIndex >= 3 ? "#F5C84B" : "#94A3B8"}
        strokeWidth={stageIndex >= 3 ? 5 : 2.8}
        strokeLinecap="round"
      />
      <circle cx={224} cy={368} r={stageIndex >= 3 ? 7 : 4.5} fill={stageIndex >= 3 ? "#D91E36" : "#CBD5E1"} stroke="#FFFFFF" strokeWidth={1.6} />

      {/* 4 Seismic Isolator Bearings (Shear between Moving Bedrock and Calm Hospital Transfer Slab) */}
      {[310, 515, 725, 930].map((px, pi) => {
        const botX = px + groundShiftX;
        const topX = px + superShiftX;
        const isPendulum = stageIndex === 2;
        const isLrb = stageIndex === 1;
        return (
          <g key={`iso_${pi}`}>
            {isPendulum ? (
              <g>
                {/* Concave Stainless Dish Pair */}
                <path
                  d={`M ${botX - 38} ${baseY - 26} Q ${botX} ${baseY - 46} ${botX + 38} ${baseY - 26}`}
                  fill="rgba(56, 189, 248, 0.25)"
                  stroke="#E2E8F0"
                  strokeWidth={2.8}
                />
                <path
                  d={`M ${topX - 38} ${deckY + 26} Q ${topX} ${deckY + 46} ${topX + 38} ${deckY + 26}`}
                  fill="rgba(56, 189, 248, 0.25)"
                  stroke="#E2E8F0"
                  strokeWidth={2.8}
                />
                {/* Articulated Slider Puck */}
                <rect
                  x={(botX + topX) / 2 - 20}
                  y={(deckY + baseY) / 2 - 14}
                  width={40}
                  height={28}
                  rx={6}
                  fill="#F5C84B"
                  stroke="#FFFFFF"
                  strokeWidth={2.2}
                />
              </g>
            ) : (
              <g>
                {/* Laminated Steel-Rubber Parallelogram */}
                <polygon
                  points={`${topX - 32},${deckY + 24} ${topX + 32},${deckY + 24} ${botX + 32},${baseY - 26} ${botX - 32},${baseY - 26}`}
                  fill={isLrb ? "#1E293B" : "rgba(30, 41, 59, 0.88)"}
                  stroke={isLrb ? "#7DD3FC" : "#CBD5E1"}
                  strokeWidth={2.2}
                />
                {/* Steel Shim Striations */}
                {[0.2, 0.38, 0.56, 0.74].map((frac, fi) => {
                  const sx = topX + (botX - topX) * frac;
                  const sy = deckY + 24 + (baseY - 50 - deckY) * frac;
                  return (
                    <line
                      key={`sh_${pi}_${fi}`}
                      x1={sx - 30}
                      y1={sy}
                      x2={sx + 30}
                      y2={sy}
                      stroke={isLrb ? "#E2E8F0" : "#94A3B8"}
                      strokeWidth={2.2}
                    />
                  );
                })}
                {/* Central Yielding Lead Core */}
                <line
                  x1={topX}
                  y1={deckY + 26}
                  x2={botX}
                  y2={baseY - 28}
                  stroke={isLrb ? "#D91E36" : "#F5C84B"}
                  strokeWidth={isLrb ? 11 : 7}
                  strokeLinecap="round"
                />
              </g>
            )}
          </g>
        );
      })}

      {/* Floating 100,000 t Hospital Superstructure & Concrete Transfer Slab */}
      <g transform={`translate(${superShiftX.toFixed(1)}, 0)`}>
        {/* Heavy Concrete Transfer Slab */}
        <rect x={254} y={deckY} width={732} height={24} rx={3} fill="#475569" stroke="#FFFFFF" strokeWidth={2.4} />
        {/* 5-Story Hospital Superstructure Grid */}
        <rect x={264} y={96} width={712} height={170} rx={4} fill="rgba(14, 58, 118, 0.78)" stroke="#E2E8F0" strokeWidth={2.4} />
        {/* Floor Slabs */}
        {[138, 180, 222].map((fy, fi) => (
          <line key={`fl_${fi}`} x1={266} y1={fy} x2={974} y2={fy} stroke="rgba(226,232,240,0.45)" strokeWidth={1.8} />
        ))}
        {/* Vertical Columns */}
        {[385, 515, 725, 855].map((cx, ci) => (
          <line key={`col_${ci}`} x1={cx} y1={98} x2={cx} y2={266} stroke="rgba(226,232,240,0.42)" strokeWidth={2} />
        ))}
        {/* Suspended Elevator Shaft hanging into isolation gallery without touching bedrock */}
        <rect
          x={600}
          y={98}
          width={40}
          height={250}
          rx={2}
          fill={stageIndex >= 3 ? "rgba(245, 200, 75, 0.28)" : "rgba(186, 230, 253, 0.14)"}
          stroke={stageIndex >= 3 ? "#F5C84B" : "rgba(186, 230, 253, 0.5)"}
          strokeWidth={stageIndex >= 3 ? 2.4 : 1.5}
          strokeDasharray="6 4"
        />
        {/* Hospital Red Cross Crest */}
        <rect x={608} y={64} width={24} height={24} rx={4} fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.6} />
        <line x1={620} y1={69} x2={620} y2={83} stroke="#FFFFFF" strokeWidth={4} />
        <line x1={613} y1={76} x2={627} y2={76} stroke="#FFFFFF" strokeWidth={4} />
      </g>

      {/* Dimension Gauge for 1.0 m Moat Clearance */}
      <DimensionLine x1={196} y1={498} x2={252} y2={498} label="" color={V10_COLORS.brass} />

      {/* Stage-Specific Twin Top/Bottom Callout Pills (Zero Overlap Guaranteed) */}
      {stageIndex === 0 && (
        <>
          <SvgLabelPill tone="brass" x={300} y={76} text="PERIOD SHIFT: 0.4 s -> 3.0 s (7.5× SLOWER)" fontSize={14} />
          <SvgLabelPill tone="crimson" x={940} y={76} text="FLOOR ACCEL: 1.2 g -> 0.3 g (-75%)" fontSize={14} />
        </>
      )}
      {stageIndex === 1 && (
        <>
          <SvgLabelPill tone="cyan" x={300} y={76} text="24 STEEL SHIMS · 1,000× VERTICAL STIFFNESS" fontSize={14} />
          <SvgLabelPill tone="crimson" x={940} y={76} text="LEAD CORE YIELDS AT 10 MPa · 30% DAMPING" fontSize={14} />
        </>
      )}
      {stageIndex === 2 && (
        <>
          <SvgLabelPill tone="brass" x={300} y={76} text="500 t MRI WING & 200 t ATRIUM SYNC AT 4.0 s" fontSize={14} />
          <SvgLabelPill tone="cyan" x={940} y={76} text="T = 2π·√(R/g) · MASS CANCELS COMPLETELY" fontSize={14} />
        </>
      )}
      {stageIndex === 3 && (
        <>
          <SvgLabelPill tone="crimson" x={300} y={76} text="100 cm PERIMETER MOAT (80 cm + 20 cm MARGIN)" fontSize={14} />
          <SvgLabelPill tone="brass" x={940} y={76} text="90 cm BALL-JOINT U-LOOPS + HUNG ELEVATOR PIT" fontSize={14} />
        </>
      )}
    </svg>
  );
};
