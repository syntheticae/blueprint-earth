import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SvgHaloText, SvgLabelPill, V10_COLORS, V10_FONTS } from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const VERTICAL_SVG_STYLE: React.CSSProperties = { width: "86%", height: "94%", marginRight: "auto" };

/**
 * 1. HoopStressBalloonSim — Pressurized Thin-Wall Cylinder & Credit-Card Skin Comparison
 *    Modes: "pressure_compare" (Piston 28 kPa vs Comet 57 kPa + 0.71 mm vs 0.76 mm card)
 *           "hoop_vs_axial"    (122 MPa hoop = 2x 61 MPa axial stress vectors)
 */
export const HoopStressBalloonSim: React.FC<{
  mode?: "pressure_compare" | "hoop_vs_axial";
  vertical?: boolean;
}> = ({ mode = "pressure_compare", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(24, durationInFrames - 18)], [0, 1], CLAMP);
  const breathe = Math.sin(frame * 0.16) * 5;

  if (mode === "pressure_compare") {
    if (vertical) {
      return (
        <svg viewBox="0 0 840 940" style={VERTICAL_SVG_STYLE}>
          <SvgHaloText x={400} y={40} text="CABIN PRESSURE · PISTON VS COMET 1" fontSize={19} fill="#BAE6FD" />
          {/* Top: 1940s Piston Liner */}
          <rect x={28} y={76} width={744} height={350} rx={12} fill="rgba(15,62,126,0.52)" stroke="rgba(186,230,253,0.45)" strokeWidth={2} />
          <SvgLabelPill x={225} y={118} text="1940s PISTON LINER · 5.5 km" tone="navy" fontSize={15} />
          <circle cx={240} cy={272} r={88 + breathe * 0.4} fill="rgba(125,211,252,0.16)" stroke="#7DD3FC" strokeWidth={3.5} />
          <circle cx={240} cy={272} r={68} fill="none" stroke="rgba(186,230,253,0.35)" strokeWidth={1.5} strokeDasharray="6 6" />
          {[0, 90, 180, 270].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 240 + Math.cos(rad) * 58;
            const y1 = 272 + Math.sin(rad) * 58;
            const x2 = 240 + Math.cos(rad) * 82;
            const y2 = 272 + Math.sin(rad) * 82;
            return <line key={`pa_${deg}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#7DD3FC" strokeWidth={3} />;
          })}
          <text x={540} y={248} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill="#FFFFFF">
            28 kPa
          </text>
          <SvgLabelPill x={540} y={310} text="2.8 t/m² OUTWARD LOAD" tone="navy" fontSize={15} />

          {/* Bottom: 1952 Comet 1 */}
          <rect x={28} y={462} width={744} height={420} rx={12} fill="rgba(217,30,54,0.16)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
          <SvgLabelPill x={242} y={504} text="1952 COMET 1 · 11.0 km (2× HIGH)" tone="crimson" fontSize={15} />
          <circle cx={240} cy={676} r={104 + breathe} fill="rgba(217,30,54,0.22)" stroke={V10_COLORS.brass} strokeWidth={4.2} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 240 + Math.cos(rad) * 62;
            const y1 = 676 + Math.sin(rad) * 62;
            const x2 = 240 + Math.cos(rad) * (96 + breathe * 0.6);
            const y2 = 676 + Math.sin(rad) * (96 + breathe * 0.6);
            return <line key={`ca_${deg}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={V10_COLORS.brass} strokeWidth={3.5} />;
          })}
          <text x={540} y={644} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={58} fontWeight={700} fill={V10_COLORS.brass}>
            57 kPa
          </text>
          <SvgLabelPill x={540} y={704} text="5.8 t/m² ON 0.71 mm SKIN" tone="crimson" fontSize={15} />
          <SvgLabelPill x={540} y={770} text="THINNER THAN 0.76 mm CARD" tone="brass" fontSize={14} />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 1160 540" style={{ width: "100%", height: "100%" }}>
        <SvgHaloText x={580} y={32} text="STRATOSPHERIC PRESSURE LEAP · 0.71 mm SKIN VS 0.76 mm CREDIT CARD" fontSize={15} fill="#BAE6FD" />
        {/* Left: 1940s Piston Liner */}
        <rect x={44} y={56} width={508} height={446} rx={12} fill="rgba(15,62,126,0.48)" stroke="rgba(186,230,253,0.42)" strokeWidth={2} />
        <SvgLabelPill x={298} y={96} text="1940s PISTON LINER · 5.5 km CRUISE" tone="navy" fontSize={14} />
        <circle cx={298} cy={272} r={104 + breathe * 0.4} fill="rgba(125,211,252,0.14)" stroke="#7DD3FC" strokeWidth={3.5} />
        {[0, 90, 180, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={`lp_${deg}`}
              x1={298 + Math.cos(rad) * 62}
              y1={272 + Math.sin(rad) * 62}
              x2={298 + Math.cos(rad) * 96}
              y2={272 + Math.sin(rad) * 96}
              stroke="#7DD3FC"
              strokeWidth={3.2}
            />
          );
        })}
        <text x={298} y={266} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
          28 kPa
        </text>
        <text x={298} y={298} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#BAE6FD">
          4.0 psi
        </text>
        <SvgLabelPill x={298} y={448} text="2.8 t/m² OUTWARD LOAD · MILD STRESS" tone="navy" fontSize={14} />

        {/* Right: 1952 Comet 1 */}
        <rect x={608} y={56} width={508} height={446} rx={12} fill="rgba(217,30,54,0.16)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
        <SvgLabelPill x={862} y={96} text="1952 COMET 1 · 11.0 km (2× PRESSURE)" tone="crimson" fontSize={14} />
        <circle cx={862} cy={272} r={118 + breathe} fill="rgba(217,30,54,0.22)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x2 = 862 + Math.cos(rad) * (110 + breathe);
          const y2 = 272 + Math.sin(rad) * (110 + breathe);
          return (
            <g key={`rp_${deg}`}>
              <line x1={862 + Math.cos(rad) * 68} y1={272 + Math.sin(rad) * 68} x2={x2} y2={y2} stroke={V10_COLORS.brass} strokeWidth={3.4} />
              <circle cx={x2} cy={y2} r={4} fill="#FFFFFF" />
            </g>
          );
        })}
        <text x={862} y={266} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={48} fontWeight={700} fill={V10_COLORS.brass}>
          57 kPa
        </text>
        <text x={862} y={298} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
          8.25 psi · 0.71 mm SKIN
        </text>
        <SvgLabelPill x={862} y={448} text="5.8 t/m² LOAD · THINNER THAN 0.76 mm CARD" tone="crimson" fontSize={14} />
      </svg>
    );
  }

  // Mode 2: "hoop_vs_axial" (122 MPa hoop = 2x 61 MPa axial)
  const w = vertical ? 840 : 1160;
  const h = vertical ? 940 : 540;
  const cx = vertical ? 395 : w / 2;
  const cy = vertical ? 442 : 276;
  const cylW = vertical ? 430 : 580;
  const cylH = vertical ? 230 : 210;
  const travel = (p * 140) % 140;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={vertical ? VERTICAL_SVG_STYLE : { width: "100%", height: "100%" }}>
      <SvgHaloText
        x={cx}
        y={36}
        text={vertical ? "THIN-WALL CYLINDER · HOOP = 2× AXIAL" : "THIN-WALL CYLINDER LAW · HOOP STRESS = 2× AXIAL STRESS"}
        fontSize={vertical ? 19 : 15}
        fill="#BAE6FD"
      />

      {/* Pressurized Cylinder Barrel */}
      <rect
        x={cx - cylW / 2}
        y={cy - cylH / 2 - breathe * 0.4}
        width={cylW}
        height={cylH + breathe * 0.8}
        rx={34}
        fill="rgba(26,103,184,0.42)"
        stroke="#E2E8F0"
        strokeWidth={3.2}
      />

      {/* Circumferential Hoop Rings (2x Force — Signal Crimson / Brass) */}
      {(vertical ? [-130, 0, 130] : [-150, 0, 150]).map((dx, idx) => (
        <g key={`hr_${idx}`}>
          <ellipse
            cx={cx + dx}
            cy={cy}
            rx={26}
            ry={cylH / 2 + breathe * 0.4}
            fill="none"
            stroke={V10_COLORS.brass}
            strokeWidth={3.8}
          />
          <circle
            cx={cx + dx + Math.cos(p * Math.PI * 4 + idx) * 26}
            cy={cy + Math.sin(p * Math.PI * 4 + idx) * (cylH / 2)}
            r={5.5}
            fill="#F5C84B"
            stroke="#FFFFFF"
            strokeWidth={1.5}
          />
        </g>
      ))}

      {/* Axial Longitudinal Tension Vectors (1x Force — Cyan) */}
      {[-42, 42].map((dy, idx) => {
        const arrLen = vertical ? 54 : 74;
        const tipLen = vertical ? 64 : 86;
        const baseLen = vertical ? 48 : 68;
        return (
          <g key={`ax_${idx}`}>
            <line x1={cx - cylW / 2 - arrLen} y1={cy + dy} x2={cx - cylW / 2 - 12} y2={cy + dy} stroke="#7DD3FC" strokeWidth={4} />
            <polygon points={`${cx - cylW / 2 - tipLen},${cy + dy} ${cx - cylW / 2 - baseLen},${cy + dy - 8} ${cx - cylW / 2 - baseLen},${cy + dy + 8}`} fill="#7DD3FC" />
            <line x1={cx + cylW / 2 + 12} y1={cy + dy} x2={cx + cylW / 2 + arrLen} y2={cy + dy} stroke="#7DD3FC" strokeWidth={4} />
            <polygon points={`${cx + cylW / 2 + tipLen},${cy + dy} ${cx + cylW / 2 + baseLen},${cy + dy - 8} ${cx + cylW / 2 + baseLen},${cy + dy + 8}`} fill="#7DD3FC" />
            <circle cx={cx - 70 + travel} cy={cy + dy} r={4} fill="#7DD3FC" />
          </g>
        );
      })}

      {/* Top/Bottom Hoop Pull Indicators */}
      <line x1={cx} y1={cy - cylH / 2 - 10} x2={cx} y2={cy - cylH / 2 - 64} stroke="#D91E36" strokeWidth={4.5} />
      <polygon points={`${cx},${cy - cylH / 2 - 76} ${cx - 9},${cy - cylH / 2 - 58} ${cx + 9},${cy - cylH / 2 - 58}`} fill="#D91E36" />
      <line x1={cx} y1={cy + cylH / 2 + 10} x2={cx} y2={cy + cylH / 2 + 64} stroke="#D91E36" strokeWidth={4.5} />
      <polygon points={`${cx},${cy + cylH / 2 + 76} ${cx - 9},${cy + cylH / 2 + 58} ${cx + 9},${cy + cylH / 2 + 58}`} fill="#D91E36" />

      {/* Parked Pills — Clear of All Arrows */}
      <SvgLabelPill x={cx} y={vertical ? 182 : 84} text="HOOP STRESS σh = P·R / t = 122 MPa (2×)" tone="crimson" fontSize={vertical ? 16 : 15} preserveCase />
      <SvgLabelPill x={cx} y={vertical ? 700 : 482} text="AXIAL STRESS σa = P·R / 2t = 61 MPa (1×)" tone="navy" fontSize={vertical ? 16 : 15} preserveCase />
      {vertical && (
        <SvgLabelPill x={cx} y={785} text="0.71 mm SKIN STRETCHES EVERY CLIMB" tone="brass" fontSize={16} />
      )}
    </svg>
  );
};

/**
 * 2. WaterTankFatigueRigSim — 1954 RAE Farnborough Submerged Water Tank Simulator
 *    Modes: "air_vs_water" (Explosive gas blast vs incompressible water pressure freeze)
 *           "tank_cycles"  (Live 1,231 -> 3,057 cycle counter, flexing wing jacks & 2.4 m tear)
 */
export const WaterTankFatigueRigSim: React.FC<{
  mode?: "air_vs_water" | "tank_cycles";
  vertical?: boolean;
}> = ({ mode = "tank_cycles", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(24, durationInFrames - 18)], [0, 1], CLAMP);

  if (mode === "air_vs_water") {
    if (vertical) {
      return (
        <svg viewBox="0 0 840 940" style={VERTICAL_SVG_STYLE}>
          <SvgHaloText x={400} y={40} text="WHY ENGINEERS DROWNED AN INTACT JETLINER" fontSize={18} fill="#BAE6FD" />
          {/* Top: Compressed Air Explosion */}
          <rect x={28} y={76} width={744} height={370} rx={12} fill="rgba(217,30,54,0.18)" stroke="#FFFFFF" strokeWidth={2.2} />
          <SvgLabelPill x={245} y={118} text="COMPRESSED AIR TEST (FAIL)" tone="crimson" fontSize={15} />
          {[0, 35, 70, 110, 150, 190, 230, 270, 310, 345].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const r1 = 26 + p * 40;
            const r2 = 62 + p * 86;
            return (
              <line
                key={`sh_${idx}`}
                x1={230 + Math.cos(rad) * r1}
                y1={276 + Math.sin(rad) * r1}
                x2={230 + Math.cos(rad) * r2}
                y2={276 + Math.sin(rad) * r2}
                stroke={idx % 2 === 0 ? "#F5C84B" : V10_COLORS.brass}
                strokeWidth={3.5}
              />
            );
          })}
          <text x={555} y={248} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
            SHREDS CLUES
          </text>
          <SvgLabelPill x={555} y={310} text="STORED GAS EXPANDS LIKE DYNAMITE" tone="crimson" fontSize={13} />

          {/* Bottom: Incompressible Water Tank */}
          <rect x={28} y={482} width={744} height={400} rx={12} fill="rgba(14,116,144,0.34)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
          <SvgLabelPill x={265} y={524} text="1.1M L WATER TANK (FROZEN CLUE)" tone="brass" fontSize={15} />
          <rect x={92} y={626} width={280} height={134} rx={22} fill="rgba(226,232,240,0.22)" stroke="#FFFFFF" strokeWidth={3} />
          <rect x={200} y={662} width={54} height={60} rx={3} fill="#0F3E7E" stroke="#FFFFFF" strokeWidth={2.4} />
          <path d="M 254 662 L 276 640 L 298 634" fill="none" stroke="#F5C84B" strokeWidth={4} strokeLinecap="round" />
          <circle cx={270} cy={642} r={8 + p * 8} fill="none" stroke="#38BDF8" strokeWidth={2.5} />
          <text x={568} y={664} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={48} fontWeight={700} fill={V10_COLORS.brass}>
            57 → 0 kPa
          </text>
          <SvgLabelPill x={568} y={728} text="PRESSURE DROPS INSTANTLY · 0 BLAST" tone="navy" fontSize={13} />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 1160 540" style={{ width: "100%", height: "100%" }}>
        <SvgHaloText x={580} y={32} text="FORENSIC BREAKTHROUGH · COMPRESSED GAS VS INCOMPRESSIBLE WATER" fontSize={15} fill="#BAE6FD" />
        {/* Left: Compressed Air */}
        <rect x={44} y={56} width={510} height={446} rx={12} fill="rgba(217,30,54,0.16)" stroke="rgba(255,255,255,0.65)" strokeWidth={2.2} />
        <SvgLabelPill x={299} y={96} text="COMPRESSED AIR · EXPLOSIVE BLAST" tone="crimson" fontSize={14} />
        {[0, 30, 60, 95, 130, 165, 200, 235, 270, 305, 335].map((deg, idx) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={`ga_${idx}`}
              x1={299 + Math.cos(rad) * (24 + p * 44)}
              y1={270 + Math.sin(rad) * (24 + p * 44)}
              x2={299 + Math.cos(rad) * (72 + p * 84)}
              y2={270 + Math.sin(rad) * (72 + p * 84)}
              stroke={idx % 2 === 0 ? "#F5C84B" : V10_COLORS.brass}
              strokeWidth={3.6}
            />
          );
        })}
        <SvgLabelPill x={299} y={448} text="EXPANDING GAS DESTROYS ORIGIN CRACK" tone="crimson" fontSize={14} />

        {/* Right: Water Tank */}
        <rect x={606} y={56} width={510} height={446} rx={12} fill="rgba(14,116,144,0.34)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
        <SvgLabelPill x={861} y={96} text="INCOMPRESSIBLE WATER · 1.1M LITERS" tone="brass" fontSize={14} />
        <rect x={706} y={196} width={310} height={148} rx={24} fill="rgba(226,232,240,0.2)" stroke="#FFFFFF" strokeWidth={3} />
        <rect x={832} y={236} width={56} height={68} rx={3} fill="#0F3E7E" stroke="#FFFFFF" strokeWidth={2.6} />
        <path d="M 888 236 L 916 212 L 948 206" fill="none" stroke="#F5C84B" strokeWidth={4.2} strokeLinecap="round" />
        <circle cx={916} cy={214} r={10 + p * 12} fill="none" stroke="#7DD3FC" strokeWidth={2.5} />
        <SvgLabelPill x={861} y={448} text="57 kPa → 0 kPa IN MILLISECONDS · CLUE FROZEN" tone="navy" fontSize={14} />
      </svg>
    );
  }

  // Mode 2: "tank_cycles" (Live 1,231 -> 3,057 cycle counter + flexing wing jacks + 2.4 m corner tear)
  const flights = Math.round(1231 + p * 1826);
  const failed = p >= 0.78;
  const pressKpa = failed ? 0 : Math.round(57 * (0.5 + 0.5 * Math.sin(frame * 0.25)));
  const flexPx = failed ? 0 : Math.sin(frame * 0.25) * 18;
  const w = vertical ? 840 : 1160;
  const h = vertical ? 940 : 540;
  const cx = vertical ? 395 : w / 2;
  const tankY = vertical ? 240 : 140;
  const tankH = vertical ? 300 : 250;
  const tankW = vertical ? 370 : 520;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={vertical ? VERTICAL_SVG_STYLE : { width: "100%", height: "100%" }}>
      <SvgHaloText
        x={cx}
        y={36}
        text={vertical ? "1954 FARNBOROUGH TANK · G-ALYU (5-min CYCLES)" : "1954 RAE FARNBOROUGH FATIGUE TANK · COMET G-ALYU (5-min CYCLES)"}
        fontSize={vertical ? 17 : 15}
        fill="#BAE6FD"
        preserveCase
      />

      {/* Outer Steel Tank Frame + Water Volume */}
      <rect x={cx - tankW / 2} y={tankY} width={tankW} height={tankH} rx={8} fill="rgba(14,116,144,0.38)" stroke="#7DD3FC" strokeWidth={3} />
      {/* Submerged Fuselage Barrel */}
      <rect x={cx - (vertical ? 142 : 170)} y={tankY + tankH / 2 - 54} width={vertical ? 284 : 340} height={108} rx={24} fill="rgba(226,232,240,0.28)" stroke="#FFFFFF" strokeWidth={2.8} />
      {/* Square Hatch Window + 2.4 m Tear at Flight 3,057 */}
      <rect x={cx - 26} y={tankY + tankH / 2 - 30} width={52} height={60} rx={3} fill="#0F3E7E" stroke={failed ? "#F5C84B" : "#FFFFFF"} strokeWidth={2.6} />
      {failed && (
        <path
          d={`M ${cx + 26} ${tankY + tankH / 2 - 30} L ${cx + 64} ${tankY + tankH / 2 - 52} L ${cx + 114} ${tankY + tankH / 2 - 46}`}
          fill="none"
          stroke="#F5C84B"
          strokeWidth={4.5}
          strokeLinecap="round"
        />
      )}

      {/* Left & Right Protruding Wings + Hydraulic Flexing Rams */}
      {[-1, 1].map((side) => {
        const wallX = cx + side * (tankW / 2);
        const wingTipX = wallX + side * (vertical ? 128 : 210);
        const wingY = tankY + tankH / 2;
        return (
          <g key={`jack_${side}`}>
            <rect x={wallX - 10} y={wingY - 26} width={20} height={52} rx={3} fill="#1E293B" stroke={V10_COLORS.brass} strokeWidth={2.2} />
            <line x1={wallX} y1={wingY} x2={wingTipX} y2={wingY + flexPx} stroke="#E2E8F0" strokeWidth={12} strokeLinecap="round" />
            <line x1={wingTipX - side * 24} y1={tankY + tankH + 40} x2={wingTipX - side * 24} y2={wingY + flexPx + 6} stroke={V10_COLORS.brass} strokeWidth={9} />
            <rect x={wingTipX - side * 24 - 22} y={tankY + tankH + 32} width={44} height={20} rx={3} fill="#475569" stroke="#CBD5E1" strokeWidth={1.8} />
          </g>
        );
      })}

      {/* Live Telemetry Counter Pills */}
      <SvgLabelPill
        x={vertical ? 205 : 250}
        y={vertical ? 132 : 84}
        text={`TOTAL FLIGHTS: ${flights.toLocaleString("en-US")}`}
        tone={failed ? "crimson" : "brass"}
        fontSize={15}
      />
      <SvgLabelPill
        x={vertical ? 580 : 910}
        y={vertical ? 132 : 84}
        text={`CABIN PRESSURE: ${pressKpa} kPa`}
        tone={failed ? "crimson" : "navy"}
        fontSize={15}
      />
      <SvgLabelPill
        x={cx}
        y={vertical ? 718 : 478}
        text={
          failed
            ? "FLIGHT 3,057: 2.4 m TEAR FROZEN AT 90° HATCH"
            : "1,231 REAL + 1,826 TANK CYCLES = 3,057 FLIGHTS"
        }
        tone={failed ? "crimson" : "navy"}
        fontSize={vertical ? 15 : 15}
      />
      {vertical && (
        <SvgLabelPill x={cx} y={802} text="HYDRAULIC JACKS FLEX WINGS 24/7" tone="brass" fontSize={15} />
      )}
    </svg>
  );
};

/**
 * 3. StressConcentrationCrackSim — Autonomous Ep32 Craft Elevation!
 *    True Inglis-Kirsch Stress-Flow Streamline & Photoelastic Contour Simulator:
 *    K_t = 1 + 2 * sqrt(a / rho)
 *    Modes: "oval_flow"    (Smooth oval R=75 mm, K_t ~ 2.2x, wide gliding streamlines)
 *           "square_spike" (Sharp 90° corner + punched rivet burr, photoelastic hotspot 315 MPa / >7x theoretical)
 */
export const StressConcentrationCrackSim: React.FC<{
  mode?: "oval_flow" | "square_spike";
  vertical?: boolean;
}> = ({ mode = "square_spike", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(24, durationInFrames - 18)], [0, 1], CLAMP);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.28);
  const isSquare = mode === "square_spike";

  const w = vertical ? 840 : 1160;
  const h = vertical ? 940 : 540;
  const cx = vertical ? 395 : w / 2;
  const cy = vertical ? 452 : 272;
  const holeW = vertical ? 196 : 230;
  const holeH = vertical ? 248 : 210;
  const rx = isSquare ? 6 : 80;

  // Parametric vertical hoop-stress streamlines swerving cleanly around hole
  const laneOffsets = vertical
    ? [-255, -205, -155, -108, -64, 64, 108, 155, 205, 255]
    : [-310, -245, -180, -120, -68, 68, 120, 180, 245, 310];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={vertical ? VERTICAL_SVG_STYLE : { width: "100%", height: "100%" }}>
      <SvgHaloText
        x={cx}
        y={34}
        text={
          isSquare
            ? vertical
              ? "INGLIS-KIRSCH · Kt = 1 + 2·√(a / ρ) · 90° CORNER"
              : "INGLIS-KIRSCH STRESS CONCENTRATION · Kt = 1 + 2·√(a / ρ) · SHARP 90° CORNER"
            : vertical
            ? "ROUNDED OVAL CUTOUT · SMOOTH FLOW (R >= 75 mm)"
            : "ROUNDED OVAL CUTOUT · SMOOTH HOOP-STRESS DEFLECTION (R >= 75 mm)"
        }
        fontSize={vertical ? 16 : 15}
        fill="#BAE6FD"
        preserveCase
      />

      {/* Photoelastic Stress Fringe Contours Around Sharp 90° Corners (Square Mode Only) */}
      {isSquare &&
        [
          [cx - holeW / 2, cy - holeH / 2],
          [cx + holeW / 2, cy - holeH / 2],
          [cx - holeW / 2, cy + holeH / 2],
          [cx + holeW / 2, cy + holeH / 2],
        ].map(([kx, ky], idx) => (
          <g key={`fringe_${idx}`}>
            <circle cx={kx} cy={ky} r={64 + pulse * 8} fill="rgba(245,158,11,0.16)" stroke="rgba(245,158,11,0.52)" strokeWidth={1.6} />
            <circle cx={kx} cy={ky} r={40 + pulse * 6} fill="rgba(217,30,54,0.28)" stroke="#F5C84B" strokeWidth={2} />
            <circle cx={kx} cy={ky} r={18 + pulse * 4} fill="rgba(217,30,54,0.68)" stroke="#FFFFFF" strokeWidth={1.8} />
          </g>
        ))}

      {/* Animated Vertical Hoop-Stress Streamlines Swerving Around Window Opening */}
      {laneOffsets.map((dx, i) => {
        const sign = dx < 0 ? -1 : 1;
        const absDx = Math.abs(dx);
        const startX = cx + dx;
        const topY = vertical ? 150 : 72;
        const botY = vertical ? 752 : 472;
        const minEdge = holeW / 2 + (isSquare ? 12 : 24);
        const midX = absDx < minEdge + 55 ? cx + sign * (minEdge + (absDx / 320) * 58) : startX + sign * 12;
        const pinchTight = isSquare && absDx <= 135;
        const strokeCol = pinchTight ? "#F5C84B" : isSquare && absDx <= 190 ? V10_COLORS.brass : "#7DD3FC";
        const dPath = `M ${startX} ${topY} C ${startX} ${cy - holeH * 0.72}, ${midX} ${cy - holeH * 0.56}, ${midX} ${cy} C ${midX} ${cy + holeH * 0.56}, ${startX} ${cy + holeH * 0.72}, ${startX} ${botY}`;
        const beadT = (p * 1.4 + i * 0.13) % 1;
        const beadY = topY + beadT * (botY - topY);
        const nearMid = Math.exp(-Math.pow((beadY - cy) / (holeH * 0.55), 2));
        const beadX = startX + (midX - startX) * nearMid;
        return (
          <g key={`sl_${i}`}>
            <path d={dPath} fill="none" stroke={strokeCol} strokeWidth={pinchTight ? 3.4 : 2.2} strokeOpacity={0.86} />
            <circle cx={beadX} cy={beadY} r={pinchTight ? 4.8 : 3.4} fill={pinchTight ? "#FFFFFF" : strokeCol} />
          </g>
        );
      })}

      {/* Window Cutout Plate Opening */}
      <rect
        x={cx - holeW / 2}
        y={cy - holeH / 2}
        width={holeW}
        height={holeH}
        rx={rx}
        fill="#0F3E7E"
        stroke={isSquare ? "#FFFFFF" : "#38BDF8"}
        strokeWidth={isSquare ? 4 : 4.5}
      />

      {/* Inside-Window Metric Readout */}
      <text x={cx} y={cy - 14} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={vertical ? 52 : 52} fontWeight={700} fill={isSquare ? "#F5C84B" : "#38BDF8"}>
        {isSquare ? "Kt > 7×" : "Kt ≈ 2.2×"}
      </text>
      <text x={cx} y={cy + 24} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
        {isSquare ? "315 MPa AT RIVET" : "SMOOTH FLOW"}
      </text>

      {/* Punched Corner Rivet + Growing Crack in Square Mode */}
      {isSquare && (
        <g>
          <circle cx={cx + holeW / 2 + 12} cy={cy - holeH / 2 - 12} r={7} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
          <path
            d={`M ${cx + holeW / 2 + 4} ${cy - holeH / 2 - 4} L ${cx + holeW / 2 + 24 + p * 34} ${cy - holeH / 2 - 22 - p * 30} L ${cx + holeW / 2 + 42 + p * 48} ${cy - holeH / 2 - 18 - p * 38}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={3.8}
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Parked Pills — 100% Open Space & Inside Right-Rail Budget */}
      <SvgLabelPill
        x={vertical ? 205 : 210}
        y={vertical ? 104 : 96}
        text={isSquare ? "SHARP 90° CORNER PINCH" : "WIDE CURVE R >= 75 mm"}
        tone={isSquare ? "crimson" : "brass"}
        fontSize={13}
      />
      <SvgLabelPill
        x={vertical ? 580 : 950}
        y={vertical ? 104 : 96}
        text={isSquare ? "PUNCHED RIVET · 70% UTS" : "PEAK STRESS CUT > 50%"}
        tone={isSquare ? "crimson" : "navy"}
        fontSize={13}
      />
      <SvgLabelPill
        x={cx}
        y={vertical ? 828 : 504}
        text={
          isSquare
            ? "TINY CORNER RADIUS ρ → MASSIVE STRESS SPIKE"
            : "OVAL RADIUS KEEPS ALL LANES BELOW FATIGUE LIMIT"
        }
        tone={isSquare ? "brass" : "navy"}
        fontSize={vertical ? 14 : 14}
        preserveCase
      />
    </svg>
  );
};

/**
 * 4. FatigueAndTearStopperSim — Exponential Cyclic Crack Growth vs Modern Fail-Safe Tear-Stoppers
 *    Modes: "fatigue_unzip" (Paris-law curve 0 -> 1,286 cycles crossing 30 mm critical -> 0.03 s unzip)
 *           "tear_stopper"  (50 cm titanium straps turning a running crack 90° into a safe vent flap + 3-pane breather)
 */
export const FatigueAndTearStopperSim: React.FC<{
  mode?: "fatigue_unzip" | "tear_stopper";
  vertical?: boolean;
}> = ({ mode = "fatigue_unzip", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(24, durationInFrames - 18)], [0, 1], CLAMP);

  if (mode === "fatigue_unzip") {
    const w = vertical ? 840 : 1160;
    const h = vertical ? 940 : 540;
    const gx1 = vertical ? 72 : 128;
    const gx2 = vertical ? 724 : 1032;
    const gyTop = vertical ? 185 : 92;
    const gyBot = vertical ? 642 : 408;
    const gw = gx2 - gx1;
    const gh = gyBot - gyTop;
    const critY = gyBot - gh * 0.62; // 30 mm critical threshold

    // Build exponential Paris-law crack curve up to progress p
    const steps = 40;
    const maxStep = Math.max(2, Math.round(p * steps));
    const pts: string[] = [];
    let curX = gx1;
    let curY = gyBot;
    for (let i = 0; i <= maxStep; i++) {
      const t = i / steps;
      const x = gx1 + t * gw;
      const normY = Math.min(1.0, 0.04 * t + 0.96 * Math.pow(t, 4.4));
      const y = gyBot - normY * gh;
      pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
      curX = x;
      curY = y;
    }
    const crossedCrit = curY <= critY;
    const tick201X = gx1 + gw * 0.62;
    const tick781X = gx1 + gw * 0.88;

    return (
      <svg viewBox={`0 0 ${w} ${h}`} style={vertical ? VERTICAL_SVG_STYLE : { width: "100%", height: "100%" }}>
        <SvgHaloText
          x={vertical ? 398 : w / 2}
          y={36}
          text={vertical ? "EXPONENTIAL FATIGUE · HIDDEN CREEP TO 0.03 s" : "EXPONENTIAL METAL FATIGUE · HIDDEN CREEP TO 0.03 s UNZIP"}
          fontSize={vertical ? 17 : 15}
          fill="#BAE6FD"
        />

        {/* Axes */}
        <line x1={gx1} y1={gyTop} x2={gx1} y2={gyBot} stroke="#E2E8F0" strokeWidth={2.5} />
        <line x1={gx1} y1={gyBot} x2={gx2} y2={gyBot} stroke="#E2E8F0" strokeWidth={2.5} />

        {/* 30 mm Critical Threshold Dashed Line */}
        <line x1={gx1} y1={critY} x2={gx2} y2={critY} stroke="#F5C84B" strokeWidth={2.4} strokeDasharray="10 6" />
        <SvgLabelPill x={gx1 + 12} y={critY - 28} anchor="start" text="30 mm CRITICAL UNZIP THRESHOLD" tone="crimson" fontSize={13} />

        {/* Hidden Under-Rivet Zone Shade + Clean Open-Space Label ABOVE the Curve */}
        <rect x={gx1 + 2} y={gyBot - 28} width={gw * 0.56} height={26} fill="rgba(245,158,11,0.22)" />
        <line
          x1={gx1 + gw * 0.28}
          y1={gyBot - 78}
          x2={gx1 + gw * 0.28}
          y2={gyBot - 28}
          stroke={V10_COLORS.brass}
          strokeWidth={1.8}
          strokeDasharray="4 4"
        />
        <SvgLabelPill
          x={gx1 + 12}
          y={gyBot - 96}
          anchor="start"
          text="HIDDEN UNDER RIVET HEAD (0–900 FLIGHTS)"
          tone="navy"
          fontSize={13}
        />

        {/* Flight 201 (903) & Flight 781 (1,286) Vertical Reference Ticks — Staggered 2-Tier Pills (Zero Overlap, Flush Right) */}
        <line x1={tick201X} y1={gyTop + 42} x2={tick201X} y2={gyBot + 18} stroke="rgba(242,237,228,0.45)" strokeWidth={1.8} strokeDasharray="6 6" />
        <SvgLabelPill x={tick201X} y={gyBot + 34} anchor="middle" text="FLIGHT 201: 903" tone="navy" fontSize={13} />

        <line x1={tick781X} y1={gyTop + 42} x2={tick781X} y2={gyBot + 56} stroke="rgba(217,30,54,0.82)" strokeWidth={2.2} strokeDasharray="6 6" />
        <SvgLabelPill x={gx2} y={gyBot + 76} anchor="end" text="FLIGHT 781: 1,286" tone="crimson" fontSize={13} />

        {/* Exponential Curve */}
        <path d={pts.join(" ")} fill="none" stroke={crossedCrit ? "#F5C84B" : V10_COLORS.brass} strokeWidth={4.5} strokeLinecap="round" />
        <circle cx={curX} cy={curY} r={8} fill={crossedCrit ? "#D91E36" : V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2.5} />

        {/* Top-Right Status Pill — Strictly Flush Inside Right Axis Boundary */}
        <SvgLabelPill
          x={gx2}
          y={gyTop + 18}
          anchor="end"
          text={crossedCrit ? "RUNAWAY UNZIP: 1,000 m/s · 0.03 s" : "STRIATION GROWTH PER CLIMB"}
          tone={crossedCrit ? "crimson" : "navy"}
          fontSize={13}
        />
        {vertical && (
          <SvgLabelPill x={398} y={810} text="10× FASTER THAN A HUMAN BLINK" tone="brass" fontSize={15} />
        )}
      </svg>
    );
  }

  // Mode 2: "tear_stopper" (50 cm Circumferential Straps + Controlled 90° Flap Vent)
  const w = vertical ? 840 : 1160;
  const h = vertical ? 940 : 540;
  const cx = vertical ? 395 : w / 2;
  const bayTop = vertical ? 190 : 104;
  const bayH = vertical ? 390 : 296;
  const bayLeft = vertical ? 46 : 96;
  const bayW = vertical ? 698 : 968;
  const strap1X = bayLeft + bayW * 0.24;
  const strap2X = bayLeft + bayW * 0.58;
  const strap3X = bayLeft + bayW * 0.86;
  const midY = bayTop + bayH / 2;

  const runFrac = Math.min(1, p * 1.45);
  const turnFrac = Math.max(0, (p - 0.58) / 0.42);
  const crackStartX = strap1X + 44;
  const crackEndX = crackStartX + runFrac * (strap2X - 18 - crackStartX);
  const deflectLen = turnFrac * 92;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={vertical ? VERTICAL_SVG_STYLE : { width: "100%", height: "100%" }}>
      <SvgHaloText
        x={cx}
        y={36}
        text={vertical ? "FAIL-SAFE · 50 cm TEAR-STOPPER STRAPS" : "FAIL-SAFE DAMAGE TOLERANCE · 50 cm CIRCUMFERENTIAL TEAR-STOPPER STRAPS"}
        fontSize={vertical ? 17 : 15}
        fill="#BAE6FD"
      />

      {/* Pressurized Skin Panel */}
      <rect x={bayLeft} y={bayTop} width={bayW} height={bayH} rx={12} fill="rgba(26,103,184,0.44)" stroke="#E2E8F0" strokeWidth={2.5} />

      {/* Forged Oval Cabin Windows Inside Skin Bays */}
      {[bayLeft + bayW * 0.12, bayLeft + bayW * 0.41, bayLeft + bayW * 0.72].map((wx, idx) => (
        <rect
          key={`ov_${idx}`}
          x={wx - 28}
          y={midY - 38}
          width={56}
          height={76}
          rx={24}
          fill="#0F3E7E"
          stroke="#38BDF8"
          strokeWidth={3.2}
        />
      ))}

      {/* Three Thickened Circumferential Titanium Tear-Stopper Straps Every 50 cm */}
      {[strap1X, strap2X, strap3X].map((sx, idx) => (
        <g key={`st_${idx}`}>
          <rect x={sx - 15} y={bayTop + 4} width={30} height={bayH - 8} fill="rgba(217,155,38,0.42)" stroke={V10_COLORS.brass} strokeWidth={3} />
          {[0.14, 0.32, 0.5, 0.68, 0.86].map((ry, ri) => (
            <circle key={`rv_${idx}_${ri}`} cx={sx} cy={bayTop + bayH * ry} r={3.5} fill="#FFFFFF" />
          ))}
        </g>
      ))}

      {/* Running Skin Crack Deflected 90° Into Safe Controlled Decompression Flap */}
      <path
        d={`M ${crackStartX} ${midY - 72} L ${crackEndX} ${midY - 72}`}
        fill="none"
        stroke="#F5C84B"
        strokeWidth={4.8}
        strokeLinecap="round"
      />
      {turnFrac > 0.02 && (
        <g>
          <path
            d={`M ${strap2X - 18} ${midY - 72} L ${strap2X - 18} ${midY - 72 - deflectLen * 0.52} M ${strap2X - 18} ${midY - 72} L ${strap2X - 18} ${midY - 72 + deflectLen}`}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={4.8}
            strokeLinecap="round"
          />
          <circle cx={strap2X - 18} cy={midY - 72} r={11} fill="rgba(217,155,38,0.65)" stroke="#FFFFFF" strokeWidth={2} />
        </g>
      )}

      {/* Clean Parked Annotation Pills */}
      <SvgLabelPill x={vertical ? 205 : 290} y={vertical ? 132 : 76} text="STRAY CRACK STARTS IN 1 BAY" tone="crimson" fontSize={13} />
      <SvgLabelPill x={vertical ? 580 : 856} y={vertical ? 132 : 76} text="STRAP SPACING: EVERY 50 cm" tone="brass" fontSize={13} />
      <SvgLabelPill
        x={cx}
        y={vertical ? 656 : 458}
        text={
          turnFrac > 0.1
            ? "90° CRACK DEFLECTION → SAFE VENT FLAP"
            : "REINFORCED TITANIUM BANDS HALT RUNAWAY TEAR"
        }
        tone={turnFrac > 0.1 ? "brass" : "navy"}
        fontSize={vertical ? 15 : 15}
      />
      {vertical && (
        <SvgLabelPill x={cx} y={744} text="3-PANE OVAL GLASS + 1 mm BREATHER HOLE" tone="navy" fontSize={15} />
      )}
    </svg>
  );
};
