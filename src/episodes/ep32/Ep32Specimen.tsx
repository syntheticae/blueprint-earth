import React from "react";
import {
  DimensionLine,
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

export const EP32_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "balloon_skin", label: "0.71 mm PRESSURIZED SKIN", metric: "57 kPa · 5.8 t/m² OUTWARD" },
  { id: "water_tank", label: "FARNBOROUGH WATER TANK", metric: "1.1M L · 3,057 FLIGHTS" },
  { id: "corner_crack", label: "90° CORNER FATIGUE", metric: "315 MPa · 30 mm UNZIP" },
  { id: "oval_failsafe", label: "OVAL + TEAR-STOPPERS", metric: "R >= 75 mm · 50 cm STRAPS" },
];

/**
 * Recurring De Havilland Comet Pressurized Fuselage Barrel Specimen Spine (1240x540 canonical viewBox).
 * Mounted across 4 chapters (Ch02, Ch03, Ch05, Ch06) with strictly increasing activeStageIndex [0,1,2,3].
 * Follows v12.5 N-1 safety laws: label="" on vertical DimensionLine gauges + open-space SvgLabelPill parking,
 * true SI lowercase units (mm, cm, kPa, MPa, m²), zero text collisions.
 */
export const renderEp32SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const pulse = 0.5 + 0.5 * Math.sin(progress * Math.PI * 4);
  const breathe = Math.sin(progress * Math.PI * 2) * (stageIndex === 0 ? 5 : 2.5);
  const crackLen = stageIndex === 2 ? 18 + progress * 46 : stageIndex > 2 ? 0 : 8;
  const cx = 620;
  const cy = 266;
  const barrelW = 540;
  const barrelH = 224 + breathe * 2;
  const topY = cy - barrelH / 2;
  const botY = cy + barrelH / 2;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Upper Technical Datum Line */}
      <line x1={76} y1={42} x2={1164} y2={42} stroke="rgba(125,211,252,0.42)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={28}
        text="RAE FARNBOROUGH 1955 INQUIRY SPECIMEN · DH-106 COMET FUSELAGE BARREL · DTD 546 ALLOY"
        fontSize={13}
        fill="#BAE6FD"
      />

      {/* Stage 1 Background: Submerged Farnborough Steel Water Tank Waterline */}
      {stageIndex === 1 && (
        <g>
          <rect
            x={250}
            y={104}
            width={740}
            height={328}
            rx={6}
            fill="rgba(14,116,144,0.28)"
            stroke="#38BDF8"
            strokeWidth={2.5}
            strokeDasharray="12 6"
          />
          {[0, 1, 2, 3, 4].map((bi) => {
            const bx = 310 + bi * 155;
            const by = 408 - ((progress * 260 + bi * 65) % 270);
            return (
              <circle
                key={`b_${bi}`}
                cx={bx}
                cy={by}
                r={5}
                fill="none"
                stroke="rgba(186,230,253,0.72)"
                strokeWidth={1.8}
              />
            );
          })}
        </g>
      )}

      {/* Pressurized Aluminum Fuselage Cylinder Elevation */}
      <g>
        {/* Main Cylindrical Fuselage Body */}
        <rect
          x={cx - barrelW / 2}
          y={topY}
          width={barrelW}
          height={barrelH}
          rx={26}
          fill={stageIndex === 3 ? "rgba(30,64,125,0.72)" : "rgba(51,65,85,0.68)"}
          stroke={stageIndex === 0 ? V10_COLORS.brass : "#E2E8F0"}
          strokeWidth={stageIndex === 0 ? 3.2 : 2.4}
        />

        {/* Circumferential Fuselage Frame Ribs / Stage 3 Fail-Safe Tear-Stopper Straps */}
        {[-200, -100, 0, 100, 200].map((dx, idx) => (
          <g key={`frame_${idx}`}>
            <line
              x1={cx + dx}
              y1={topY + 4}
              x2={cx + dx}
              y2={botY - 4}
              stroke={stageIndex === 3 ? V10_COLORS.brass : "rgba(226,232,240,0.34)"}
              strokeWidth={stageIndex === 3 ? 6 : 2}
            />
            {stageIndex === 3 && (
              <line
                x1={cx + dx}
                y1={topY + 4}
                x2={cx + dx}
                y2={botY - 4}
                stroke="#FFFFFF"
                strokeWidth={1.4}
                strokeDasharray="6 6"
              />
            )}
          </g>
        ))}

        {/* Longitudinal Aluminum Stringer Lines */}
        {[-68, 68].map((dy, i) => (
          <line
            key={`str_${i}`}
            x1={cx - barrelW / 2 + 18}
            y1={cy + dy}
            x2={cx + barrelW / 2 - 18}
            y2={cy + dy}
            stroke="rgba(186,230,253,0.32)"
            strokeWidth={1.4}
            strokeDasharray="8 6"
          />
        ))}

        {/* Cabin Windows: Sharp Square Cutouts (Stages 0..2) vs Smooth Oval Forged Frames (Stage 3) */}
        {[-150, -50, 50, 150].map((dx, idx) => {
          const wx = cx + dx;
          const wy = cy;
          const isFocusWin = idx === 2;
          const rx = stageIndex === 3 ? 22 : 3;
          return (
            <g key={`win_${idx}`}>
              <rect
                x={wx - 26}
                y={wy - 34}
                width={52}
                height={68}
                rx={rx}
                fill={isFocusWin && stageIndex === 2 ? "rgba(217,30,54,0.32)" : "rgba(15,62,126,0.92)"}
                stroke={
                  stageIndex === 3
                    ? "#38BDF8"
                    : isFocusWin && stageIndex >= 1
                    ? "#FFFFFF"
                    : "#CBD5E1"
                }
                strokeWidth={stageIndex === 3 ? 3.2 : isFocusWin ? 2.8 : 2}
              />
              {/* Punched corner rivet markers on square windows */}
              {stageIndex < 3 && isFocusWin && (
                <>
                  <circle cx={wx + 29} cy={wy - 37} r={3.8} fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.2} />
                  <circle cx={wx - 29} cy={wy - 37} r={2.4} fill="#E2E8F0" />
                  <circle cx={wx + 29} cy={wy + 37} r={2.4} fill="#E2E8F0" />
                  <circle cx={wx - 29} cy={wy + 37} r={2.4} fill="#E2E8F0" />
                </>
              )}
              {/* Stage 2 Corner Fatigue Crack Propagation from Punched Rivet */}
              {stageIndex === 2 && isFocusWin && (
                <g>
                  <circle
                    cx={wx + 29}
                    cy={wy - 37}
                    r={11 + pulse * 6}
                    fill="rgba(217,30,54,0.42)"
                    stroke="#FFFFFF"
                    strokeWidth={1.5}
                  />
                  <path
                    d={`M ${wx + 26} ${wy - 34} L ${wx + 26 + crackLen * 0.45} ${wy - 34 - crackLen * 0.42} L ${wx + 26 + crackLen * 0.72} ${wy - 34 - crackLen * 0.34} L ${wx + 26 + crackLen} ${wy - 34 - crackLen * 0.78}`}
                    fill="none"
                    stroke="#F5C84B"
                    strokeWidth={3.6}
                    strokeLinecap="round"
                  />
                </g>
              )}
              {/* Stage 3 Controlled Flap Arrest against Tear-Stopper Strap */}
              {stageIndex === 3 && isFocusWin && (
                <path
                  d={`M ${wx + 24} ${wy - 22} L ${wx + 46} ${wy - 22} L ${wx + 46} ${wy + 8}`}
                  fill="none"
                  stroke={V10_COLORS.brass}
                  strokeWidth={3.2}
                  strokeLinecap="round"
                />
              )}
            </g>
          );
        })}

        {/* Stage 0 Outward Cabin Pressurization Arrows (Top & Bottom Hoop Expansion) */}
        {[-160, 0, 160].map((dx, i) => {
          const activePress = stageIndex === 0 || stageIndex === 1;
          const col = activePress ? V10_COLORS.brass : "rgba(186,230,253,0.42)";
          return (
            <g key={`p_arrow_${i}`}>
              <line x1={cx + dx} y1={topY + 4} x2={cx + dx} y2={topY - 30} stroke={col} strokeWidth={2.8} />
              <polygon points={`${cx + dx},${topY - 38} ${cx + dx - 6},${topY - 26} ${cx + dx + 6},${topY - 26}`} fill={col} />
              <line x1={cx + dx} y1={botY - 4} x2={cx + dx} y2={botY + 30} stroke={col} strokeWidth={2.8} />
              <polygon points={`${cx + dx},${botY + 38} ${cx + dx - 6},${botY + 26} ${cx + dx + 6},${botY + 26}`} fill={col} />
            </g>
          );
        })}
      </g>

      {/* Clean Left & Right Vertical Gauges (label="" per Ep31 N-1 law — text strictly in parked pills!) */}
      <DimensionLine x1={116} y1={topY} x2={116} y2={botY} label="" color="#BAE6FD" />
      <DimensionLine x1={1124} y1={topY} x2={1124} y2={botY} label="" color={V10_COLORS.brass} />

      {/* Parked Open-Space Annotation Pills (Zero Overlap Across All 4 Stages) */}
      <SvgLabelPill
        x={236}
        y={104}
        text={stageIndex === 0 ? "CABIN LOAD: 57 kPa (5.8 t/m²)" : "HOOP 122 MPa · AXIAL 61 MPa"}
        tone={stageIndex === 0 ? "crimson" : "navy"}
        fontSize={13}
      />
      <SvgLabelPill
        x={992}
        y={104}
        text={
          stageIndex === 3
            ? "TEAR-STOPPERS EVERY 50 cm"
            : stageIndex === 2
            ? "CORNER PEAK: 315 MPa (70% UTS)"
            : "0.71 mm DTD 546 SKIN"
        }
        tone={stageIndex === 2 ? "crimson" : stageIndex === 3 ? "brass" : "navy"}
        fontSize={13}
      />
      <SvgLabelPill
        x={224}
        y={266}
        text="3.0 m FUSELAGE DIA"
        tone="navy"
        fontSize={13}
      />
      <SvgLabelPill
        x={1006}
        y={266}
        text={stageIndex === 3 ? "OVAL R >= 75 mm" : "90° SQUARE CUTOUT"}
        tone={stageIndex === 3 ? "brass" : "crimson"}
        fontSize={13}
      />
      <SvgLabelPill
        x={248}
        y={452}
        text={stageIndex === 1 ? "WATER TANK: 1.1M L · 0 BLAST" : "11 km CRUISE · 2× PISTON LOAD"}
        tone={stageIndex === 1 ? "brass" : "navy"}
        fontSize={13}
      />
      <SvgLabelPill
        x={972}
        y={452}
        text={
          stageIndex === 3
            ? "FAIL-SAFE FLAP ARREST"
            : stageIndex === 2
            ? "UNZIP: 0.03 s @ 1,000 m/s"
            : "G-ALYU TEST: 3,057 FLIGHTS"
        }
        tone={stageIndex === 2 ? "crimson" : stageIndex === 3 ? "brass" : "navy"}
        fontSize={13}
      />
    </svg>
  );
};
