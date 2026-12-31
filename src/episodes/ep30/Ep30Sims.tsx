import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  DimensionLine,
  ForceVector,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

interface SimProps {
  vertical?: boolean;
}

/**
 * 1. GuyedMastPinPivotSim (Ch02 bolted_cantilever / pinned_hinge, Short1 bolted_cantilever / pinned_hinge)
 *    Contrasts rigid bolted cantilever bending moment (180 MN·m tearing bolts/concrete)
 *    against the zero-moment ball-and-socket pivot cone (M = 0 MN·m, pure axial load).
 */
export const GuyedMastPinPivotSim: React.FC<
  SimProps & { mode: "bolted_cantilever" | "pinned_hinge" }
> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const gust = Math.sin(frame * 0.14);
  const vbW = vertical ? 860 : 1240;
  const vbH = vertical ? 860 : 540;
  const cx = vbW / 2;
  const groundY = vertical ? 660 : 422;
  const mastTopY = vertical ? 150 : 88;
  const mastH = groundY - mastTopY - 46;

  const isBolted = mode === "bolted_cantilever";
  const tipBend = isBolted ? 52 + gust * 14 : 36 + gust * 12;
  const crackPulse = 0.55 + 0.45 * Math.sin(frame * 0.25);

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      {/* Wind Gust Streamlines on Left */}
      {[0, 1, 2, 3].map((row) => {
        const wy = mastTopY + 42 + row * (vertical ? 105 : 72);
        const shift = ((frame * 5 + row * 38) % 140) - 70;
        return (
          <g key={`wind_${row}`} opacity={0.78}>
            <line
              x1={68 + shift * 0.4}
              y1={wy}
              x2={cx - (vertical ? 118 : 185) + shift * 0.4}
              y2={wy}
              stroke="#7DD3FC"
              strokeWidth={2.4}
              strokeDasharray="16 10"
            />
            <polygon
              points={`${cx - (vertical ? 110 : 176) + shift * 0.4},${wy} ${cx - (vertical ? 124 : 190) + shift * 0.4},${wy - 6} ${cx - (vertical ? 124 : 190) + shift * 0.4},${wy + 6}`}
              fill="#7DD3FC"
            />
          </g>
        );
      })}

      {/* Ground Concrete Pier */}
      <line x1={68} y1={groundY} x2={vbW - 68} y2={groundY} stroke="rgba(242,237,228,0.65)" strokeWidth={2.4} />
      <rect
        x={cx - 110}
        y={groundY}
        width={220}
        height={64}
        rx={4}
        fill="rgba(30,58,95,0.84)"
        stroke={isBolted ? "#EF4444" : "#CBD5E1"}
        strokeWidth={2.4}
      />

      {isBolted ? (
        <g>
          {/* Rigid Wide Bolted Flange + Snapping Concrete Cracks */}
          <rect x={cx - 72} y={groundY - 14} width={144} height={14} rx={2} fill="#94A3B8" stroke="#FFFFFF" strokeWidth={1.8} />
          {[-56, -34, 34, 56].map((bx, i) => (
            <rect
              key={`bolt_${i}`}
              x={cx + bx - 5}
              y={groundY - 24}
              width={10}
              height={40}
              rx={2}
              fill={bx < 0 ? "#D91E36" : "#F5C84B"}
              stroke="#FFFFFF"
              strokeWidth={1.2}
            />
          ))}
          {/* Fracture Cracks Under Uplift Side */}
          <path
            d={`M ${cx - 56} ${groundY + 4} L ${cx - 74} ${groundY + 28} L ${cx - 46} ${groundY + 44} L ${cx - 64} ${groundY + 58}`}
            fill="none"
            stroke="#EF4444"
            strokeWidth={3.2}
            opacity={crackPulse}
          />
          {/* Bowed Cantilever Mast Shaft */}
          <path
            d={`M ${cx - 32} ${groundY - 14} Q ${cx - 12} ${groundY - mastH * 0.55} ${cx - 18 + tipBend} ${mastTopY}`}
            fill="none"
            stroke="#EF4444"
            strokeWidth={4.2}
          />
          <path
            d={`M ${cx + 32} ${groundY - 14} Q ${cx + 42} ${groundY - mastH * 0.55} ${cx + 18 + tipBend} ${mastTopY}`}
            fill="none"
            stroke="#F8FAFC"
            strokeWidth={4.2}
          />
          {/* Cross-bracing struts */}
          {[0.18, 0.36, 0.54, 0.72, 0.88].map((frac, idx) => {
            const yy = groundY - 14 - mastH * frac;
            const bend = tipBend * frac * frac;
            return (
              <line
                key={`bbrace_${idx}`}
                x1={cx - 26 + bend}
                y1={yy}
                x2={cx + 26 + bend}
                y2={yy}
                stroke="rgba(248,250,252,0.75)"
                strokeWidth={2}
              />
            );
          })}
          {/* Overturning Moment Arc Arrow (Zero label on ForceVector) */}
          <ForceVector x1={cx - 56} y1={groundY - 28} x2={cx - 56} y2={groundY - 104} accent label="" startFrame={4} />
          <ForceVector x1={cx + 56} y1={groundY - 104} x2={cx + 56} y2={groundY - 28} accent label="" startFrame={8} />
        </g>
      ) : (
        <g>
          {/* Tapered Steel Cone + Single Glazed Ceramic Rocker Ball (M = 0) */}
          <circle cx={cx} cy={groundY - 16} r={16} fill="#FFFFFF" stroke="#F5C84B" strokeWidth={3} />
          <path
            d={`M ${cx - 30} ${groundY - 68} L ${cx + 30} ${groundY - 68} L ${cx + 8} ${groundY - 30} L ${cx - 8} ${groundY - 30} Z`}
            fill="#475569"
            stroke="#F5C84B"
            strokeWidth={2.4}
          />
          {/* Pivoting Mast Flexing Cleanly Above Hinge */}
          <path
            d={`M ${cx - 28} ${groundY - 68} Q ${cx - 14 + tipBend * 0.4} ${groundY - mastH * 0.52} ${cx - 16 + tipBend} ${mastTopY}`}
            fill="none"
            stroke="#F8FAFC"
            strokeWidth={4}
          />
          <path
            d={`M ${cx + 28} ${groundY - 68} Q ${cx + 38 + tipBend * 0.4} ${groundY - mastH * 0.52} ${cx + 16 + tipBend} ${mastTopY}`}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={4}
          />
          {/* Guy Support Lines Holding Pivoting Mast */}
          <line x1={cx - 14 + tipBend * 0.7} y1={mastTopY + 75} x2={88} y2={groundY} stroke={V10_COLORS.brass} strokeWidth={2.6} />
          <line x1={cx + 14 + tipBend * 0.7} y1={mastTopY + 75} x2={vbW - 88} y2={groundY} stroke={V10_COLORS.brass} strokeWidth={2.6} strokeDasharray="7 5" />
          {/* Pure Vertical Compression Vector Into Pier */}
          <ForceVector x1={cx} y1={groundY - 120} x2={cx} y2={groundY - 34} accent={false} label="" startFrame={4} />
        </g>
      )}

      {/* Clean SvgLabelPills Strictly in Open Negative Space */}
      <SvgLabelPill
        x={vertical ? 205 : 230}
        y={vertical ? 105 : 108}
        text="160 km/h GALE"
        subtext="HALF-KM LEVER ARM"
        tone="cyan"
        fontSize={15}
        subFontSize={12}
      />
      {isBolted ? (
        <>
          <SvgLabelPill
            x={vertical ? 580 : 960}
            y={vertical ? 105 : 122}
            text="180 MN·m TORQUE"
            subtext="CANTILEVER BASE MOMENT"
            tone="crimson"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={vertical ? 580 : 960}
            y={vertical ? 245 : 254}
            text="BOLTS RIP CONCRETE"
            subtext="3.0 m TRIANGLE CRUSHES"
            tone="crimson"
            fontSize={15}
            subFontSize={12}
          />
        </>
      ) : (
        <>
          <SvgLabelPill
            x={vertical ? 580 : 960}
            y={vertical ? 105 : 122}
            text="M = 0 MN·m HINGE"
            subtext="ROCKS SMOOTHLY IN GUSTS"
            tone="brass"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={vertical ? 580 : 960}
            y={vertical ? 245 : 254}
            text="100% AXIAL LOAD"
            subtext="ZERO ANCHOR BOLTS NEEDED"
            tone="cyan"
            fontSize={15}
            subFontSize={12}
          />
        </>
      )}

      <DimensionLine
        x1={cx - 110}
        y1={groundY + 86}
        x2={cx + 110}
        y2={groundY + 86}
        label={isBolted ? "RIGID CANTILEVER FOOTING (FAILS)" : "BALL-AND-SOCKET PIN PIER (SAFE)"}
        side="below"
        offset={14}
        startFrame={6}
      />
    </svg>
  );
};

/**
 * 2. PorcelainCompressionRfSim (Ch03 compression_triaxial / rf_isolation, Short2 compression_triaxial)
 *    Shows why brittle glazed alumina porcelain survives 750 t pure compression (500 MPa > 250 MPa steel)
 *    AND isolates 120 kV / 2 MW live longwave AM towers with interlocking Johnny-ball & Austin ring air gap.
 */
export const PorcelainCompressionRfSim: React.FC<
  SimProps & { mode: "compression_triaxial" | "rf_isolation" }
> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.22);
  const vbW = vertical ? 860 : 1240;
  const vbH = vertical ? 860 : 540;

  if (mode === "compression_triaxial") {
    const barBaseY = vertical ? 690 : 418;
    const bars = [
      { label: "CERAMIC TENSION", val: "40 MPa", h: vertical ? 44 : 30, col: "#D91E36", bodyFont: false },
      { label: "CONCRETE COMP.", val: "40 MPa", h: vertical ? 44 : 30, col: "#94A3B8", bodyFont: false },
      { label: "A36 STEEL YIELD", val: "250 MPa", h: vertical ? 210 : 152, col: "#38BDF8", bodyFont: false },
      { label: "Al₂O₃ CERAMIC", val: "500 MPa", h: vertical ? 395 : 292, col: "#F5C84B", bodyFont: true },
    ];
    const startX = vertical ? 115 : 225;
    const gap = vertical ? 175 : 255;

    return (
      <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
        <SvgHaloText
          x={vbW / 2}
          y={44}
          text="MATERIAL STRESS CAPACITY: PURE COMPRESSION vs TENSION (MPa)"
          fontSize={vertical ? 15 : 16}
          fill="#BAE6FD"
        />
        <line x1={64} y1={barBaseY} x2={vbW - 64} y2={barBaseY} stroke="#F2EDE4" strokeWidth={2.4} />
        {bars.map((b, i) => {
          const grow = interpolate(frame, [i * 4, i * 4 + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const curH = b.h * grow;
          const bx = startX + i * gap;
          const bw = vertical ? 112 : 148;
          return (
            <g key={b.label}>
              <rect
                x={bx - bw / 2}
                y={barBaseY - curH}
                width={bw}
                height={curH}
                rx={4}
                fill={b.col}
                stroke="#FFFFFF"
                strokeWidth={1.8}
              />
              <SvgHaloText x={bx} y={barBaseY - curH - 16} text={b.val} fontSize={18} fill="#FFFFFF" />
              <SvgHaloText
                x={bx}
                y={barBaseY + 30}
                text={b.label}
                font={b.bodyFont ? "body" : "mono"}
                fontSize={b.bodyFont ? 16 : 14}
                fontWeight={700}
                fill={b.bodyFont ? "#F5C84B" : "#E2E8F0"}
                preserveCase
              />
            </g>
          );
        })}
        <SvgLabelPill
          x={vertical ? 260 : 350}
          y={vertical ? 148 : 138}
          text="420 t + 330 t = 750 t"
          subtext="PURE DOWNWARD COMPRESSION"
          tone="cyan"
          fontSize={15}
          subFontSize={12}
        />
        <SvgLabelPill
          x={vertical ? 260 : 350}
          y={vertical ? 255 : 236}
          text="2× STEEL · 12.5× CONCRETE"
          subtext="ZERO BENDING = ZERO SHATTER"
          tone="brass"
          fontSize={15}
          subFontSize={12}
        />
      </svg>
    );
  }

  // RF Isolation mode (120 kV AM mast radiator + Austin ring transformer + ceramic Johnny-ball)
  const cx = vbW / 2;
  const baseY = vertical ? 645 : 412;
  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      {/* Live 225 kHz Radio Wave Arcs Radiating From Entire Steel Mast */}
      {[1, 2, 3].map((rIdx) => {
        const rad = 55 + ((frame * 4 + rIdx * 65) % 210);
        const op = interpolate(rad, [55, 160, 265], [0.75, 0.45, 0.04]);
        return (
          <g key={`rf_${rIdx}`} opacity={op}>
            <path d={`M ${cx - 32} ${baseY - 220} Q ${cx - rad} ${baseY - 190} ${cx - 32} ${baseY - 160}`} fill="none" stroke="#F5C84B" strokeWidth={2.6} />
            <path d={`M ${cx + 32} ${baseY - 220} Q ${cx + rad} ${baseY - 190} ${cx + 32} ${baseY - 160}`} fill="none" stroke="#F5C84B" strokeWidth={2.6} />
          </g>
        );
      })}

      {/* Live Energized Steel Mast */}
      <rect x={cx - 24} y={vertical ? 140 : 84} width={48} height={baseY - (vertical ? 245 : 190)} fill="rgba(217,30,54,0.28)" stroke="#EF4444" strokeWidth={3} />
      {/* Glazed Porcelain Base Insulator Block */}
      <rect x={cx - 34} y={baseY - 96} width={68} height={58} rx={10} fill="#FFFFFF" stroke="#38BDF8" strokeWidth={3} />
      {[-84, -68, -52].map((dy, i) => (
        <line key={`sh_${i}`} x1={cx - 44} y1={baseY + dy} x2={cx + 44} y2={baseY + dy} stroke="#38BDF8" strokeWidth={3} />
      ))}
      {/* Grounded Earth Pier */}
      <rect x={cx - 95} y={baseY - 38} width={190} height={38} rx={3} fill="#475569" stroke="#CBD5E1" strokeWidth={2} />
      <line x1={68} y1={baseY} x2={vbW - 68} y2={baseY} stroke="#F2EDE4" strokeWidth={2.4} />

      {/* Air-Gap Austin Ring Transformer (Interlocking Inductors Feeding Beacon Power Across Air Gap) */}
      <g transform={`translate(${cx + (vertical ? 120 : 190)}, ${baseY - 78})`}>
        <circle cx={0} cy={0} r={34} fill="none" stroke="#CBD5E1" strokeWidth={7} />
        <circle cx={38} cy={0} r={34} fill="none" stroke="#F5C84B" strokeWidth={7} opacity={0.85 + 0.15 * pulse} />
      </g>

      {/* Guy Cable With Interlocking Ceramic Johnny-Ball Strain Insulator */}
      <line x1={cx - 24} y1={baseY - 190} x2={108} y2={baseY} stroke="#CBD5E1" strokeWidth={3} />
      <ellipse cx={(cx - 24 + 108) / 2} cy={(baseY - 190 + baseY) / 2} rx={22} ry={14} fill="#FFFFFF" stroke="#F5C84B" strokeWidth={3} />

      <SvgLabelPill x={vertical ? 200 : 240} y={vertical ? 120 : 112} text="120 kV LIVE MAST" subtext="2 MW · 225 kHz ANTENNA" tone="crimson" fontSize={15} subFontSize={12} />
      <SvgLabelPill x={vertical ? 200 : 240} y={vertical ? 250 : 240} text="JOHNNY-BALL INSULATOR" subtext="CERAMIC IN COMPRESSION" tone="cyan" fontSize={15} subFontSize={12} />
      <SvgLabelPill x={vertical ? 580 : 980} y={vertical ? 120 : 112} text="AUSTIN RING AIR GAP" subtext="POWERS BEACON · ZERO WIRE" tone="brass" fontSize={15} subFontSize={12} />
      <SvgLabelPill x={vertical ? 580 : 980} y={vertical ? 250 : 240} text="0 VOLTS AT EARTH" subtext="NO SHORT TO DAMP SOIL" tone="cyan" fontSize={15} subFontSize={12} />
    </svg>
  );
};

/**
 * 3. GuyWireEulerCatenarySim (Ch04 euler_buckling / catenary_thermal, Short1 euler_buckling)
 *    Shows Euler P_cr ∝ 1/L² (600m column split into 8 bays -> 64× buckling strength)
 *    AND seasonal -30°C to +40°C (70°C swing) catenary sag thermal shock absorber.
 */
export const GuyWireEulerCatenarySim: React.FC<
  SimProps & { mode: "euler_buckling" | "catenary_thermal" }
> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const vbW = vertical ? 860 : 1240;
  const vbH = vertical ? 860 : 540;

  if (mode === "euler_buckling") {
    const leftX = vertical ? 240 : 340;
    const rightX = vertical ? 610 : 870;
    const topY = vertical ? 155 : 108;
    const botY = vertical ? 690 : 438;
    const bow = 64 + Math.sin(frame * 0.16) * 18;
    const h = botY - topY;

    return (
      <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
        <SvgHaloText x={vbW / 2} y={44} text="EULER COLUMN BUCKLING LAW: P_cr = π² E I / L²" fontSize={16} fill="#BAE6FD" />

        {/* Left: Unbraced 600 m Slender Column Snapping Sideways */}
        <path
          d={`M ${leftX} ${botY} Q ${leftX + bow} ${(topY + botY) / 2} ${leftX} ${topY}`}
          fill="none"
          stroke="#EF4444"
          strokeWidth={6}
        />
        <ForceVector x1={leftX} y1={topY - 46} x2={leftX} y2={topY - 6} accent label="" startFrame={4} />
        <SvgLabelPill x={leftX} y={botY + 56} text="1 SPAN (600 m)" subtext="1× BUCKLING STRENGTH" tone="crimson" fontSize={15} subFontSize={12} />

        {/* Right: 8 Braced Bays of 75 m = 64x Buckling Strength */}
        <line x1={rightX} y1={topY} x2={rightX} y2={botY} stroke="#38BDF8" strokeWidth={6} />
        {[1, 2, 3, 4, 5, 6, 7].map((i) => {
          const ny = topY + (h * i) / 8;
          return (
            <g key={`bay_node_${i}`}>
              <circle cx={rightX} cy={ny} r={5} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.5} />
              <line x1={rightX - 68} y1={ny + 22} x2={rightX} y2={ny} stroke={V10_COLORS.brass} strokeWidth={1.8} opacity={0.8} />
              <line x1={rightX + 68} y1={ny + 22} x2={rightX} y2={ny} stroke={V10_COLORS.brass} strokeWidth={1.8} opacity={0.8} />
            </g>
          );
        })}
        <ForceVector x1={rightX} y1={topY - 46} x2={rightX} y2={topY - 6} accent={false} label="" startFrame={8} />
        <SvgLabelPill x={rightX} y={botY + 56} text="8 BAYS (75 m EACH)" subtext="8² = 64× BUCKLING GAIN" tone="brass" fontSize={15} subFontSize={12} />

        <DimensionLine
          x1={rightX + 94}
          y1={topY}
          x2={rightX + 94}
          y2={topY + h / 8}
          label="L = 75 m"
          side="right"
          offset={14}
          startFrame={10}
        />
      </svg>
    );
  }

  // Catenary Thermal Spring (-30°C winter vs +40°C summer, 70°C swing)
  const tCycle = 0.5 + 0.5 * Math.sin(frame * 0.1);
  const mastX = vertical ? 150 : 210;
  const ancX = vertical ? 720 : 1040;
  const topY = vertical ? 185 : 126;
  const ancY = vertical ? 580 : 396;
  const sagPx = interpolate(tCycle, [0, 1], [16, 76]);
  const midX = (mastX + ancX) / 2;
  const midY = (topY + ancY) / 2 + sagPx;
  const tempC = Math.round(interpolate(tCycle, [0, 1], [-30, 40]));

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      <SvgHaloText x={vbW / 2} y={44} text="CATENARY SAG THERMAL SHOCK ABSORBER (−30°C TO +40°C = 70°C SWING)" fontSize={15} fill="#BAE6FD" />
      <line x1={mastX} y1={topY - 36} x2={mastX} y2={ancY + 14} stroke="#F8FAFC" strokeWidth={8} />
      <rect x={ancX - 24} y={ancY - 12} width={48} height={28} rx={4} fill="#64748B" stroke="#F5C84B" strokeWidth={2.2} />
      {/* Reference taut chord (what NOT to do) */}
      <line x1={mastX} y1={topY} x2={ancX} y2={ancY} stroke="rgba(239,68,68,0.48)" strokeWidth={2} strokeDasharray="8 6" />
      {/* Live Breathing Catenary Strand */}
      <path d={`M ${mastX} ${topY} Q ${midX} ${midY} ${ancX} ${ancY}`} fill="none" stroke="#F5C84B" strokeWidth={5} />
      <circle cx={midX} cy={(topY + ancY) / 2 + sagPx * 0.5} r={7} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />

      <SvgLabelPill
        x={vertical ? 450 : 620}
        y={vertical ? 145 : 134}
        text={`AMBIENT: ${tempC > 0 ? `+${tempC}` : tempC}°C`}
        subtext={tempC < 5 ? "WINTER SHRINK -> SAG UNFOLDS" : "SUMMER EXPAND -> SAG DEEPENS"}
        tone={tempC < 5 ? "cyan" : "brass"}
        fontSize={16}
        subFontSize={12}
      />
      <SvgLabelPill
        x={vertical ? 450 : 620}
        y={vertical ? 705 : 464}
        text="10% TIA-222 PRE-TENSION"
        subtext="PROTECTS PIN & ANCHORS ACROSS 70°C"
        tone="brass"
        fontSize={15}
        subFontSize={12}
      />
    </svg>
  );
};

/**
 * 4. IceGallopingTorqueSim (Ch05 ice_gallop / torsion_arrestor)
 *    Shows 35 mm asymmetric glaze ice airfoil turning round wire into 8 m galloping wave
 *    vs Stockbridge dumbbell damper, AND 1991 Warsaw single-pin twist vs Anti-Torque Star Arm.
 */
export const IceGallopingTorqueSim: React.FC<
  SimProps & { mode: "ice_gallop" | "torsion_arrestor" }
> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const vbW = vertical ? 860 : 1240;
  const vbH = vertical ? 860 : 540;

  if (mode === "ice_gallop") {
    const waveY = vertical ? 350 : 252;
    const pts: string[] = [];
    const dampedPts: string[] = [];
    const x0 = 96;
    const x1 = vbW - 96;
    for (let i = 0; i <= 40; i++) {
      const f = i / 40;
      const x = x0 + (x1 - x0) * f;
      const env = Math.sin(f * Math.PI);
      const y1 = waveY + env * Math.sin(frame * 0.22 + f * Math.PI * 2) * 74;
      const y2 = waveY + 128 + env * Math.sin(frame * 0.22 + f * Math.PI * 2) * 11;
      pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y1.toFixed(1)}`);
      dampedPts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y2.toFixed(1)}`);
    }
    return (
      <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
        <SvgHaloText x={vbW / 2} y={42} text="35 mm GLAZE ICE AIRFOIL -> 8 m GALLOPING vs STOCKBRIDGE DAMPER" fontSize={15} fill="#BAE6FD" />

        {/* Un-damped Violent Ice Galloping Wave */}
        <path d={pts.join(" ")} fill="none" stroke="#EF4444" strokeWidth={5} />
        {/* Damped Cable With Stockbridge Dumbbell Near Anchor */}
        <path d={dampedPts.join(" ")} fill="none" stroke="#38BDF8" strokeWidth={4.5} />
        <g transform={`translate(${x0 + 96}, ${waveY + 132})`}>
          <line x1={-32} y1={14} x2={32} y2={14} stroke="#F5C84B" strokeWidth={4} />
          <circle cx={-34} cy={14} r={11} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.8} />
          <circle cx={34} cy={14} r={11} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.8} />
          <rect x={-7} y={-8} width={14} height={24} rx={2} fill="#CBD5E1" />
        </g>

        {/* Cross-Section Inset: Crescent Ice Wing on Round Wire */}
        <g transform={`translate(${vbW - 210}, ${vertical ? 148 : 114})`}>
          <circle cx={0} cy={0} r={22} fill="#94A3B8" stroke="#FFFFFF" strokeWidth={2} />
          <path d="M -18 -20 C -54 -14 -58 14 -18 20 C -26 6 -26 -6 -18 -20 Z" fill="#E0F2FE" stroke="#38BDF8" strokeWidth={2.4} />
          <SvgHaloText x={0} y={44} text="35 mm ICE WING" fontSize={13} fill="#E0F2FE" />
        </g>

        <SvgLabelPill x={vertical ? 230 : 280} y={vertical ? 145 : 116} text="UNDAMPED: 8 m WHIPS" subtext="AERODYNAMIC LIFT RESONANCE" tone="crimson" fontSize={15} subFontSize={12} />
        <SvgLabelPill x={vertical ? 540 : 880} y={vertical ? 700 : 464} text="STOCKBRIDGE DAMPED" subtext="OUT-OF-PHASE WEIGHTS -> HEAT" tone="cyan" fontSize={15} subFontSize={12} />
      </svg>
    );
  }

  // Top-Down Plan View: 1991 Warsaw Unbalanced Twist vs Anti-Torque Star Arrestor
  const lx = vertical ? 240 : 340;
  const rx = vertical ? 620 : 900;
  const cy = vertical ? 440 : 286;
  const spinDeg = (frame * 1.4) % 36;

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      <SvgHaloText x={vbW / 2} y={42} text="TOP-DOWN PLAN VIEW: 1991 WARSAW TORSION vs ANTI-TORQUE STAR ARM" fontSize={15} fill="#BAE6FD" />

      {/* Left: Single-Point Pin Unbalanced Twist (2 Wires Unhooked -> Snap) */}
      <g transform={`translate(${lx}, ${cy})`}>
        <polygon
          points="0,-38 33,19 -33,19"
          fill="rgba(217,30,54,0.34)"
          stroke="#EF4444"
          strokeWidth={3.2}
          transform={`rotate(${spinDeg})`}
        />
        <line x1={0} y1={-38} x2={0} y2={-130} stroke="#EF4444" strokeWidth={2.2} strokeDasharray="6 6" opacity={0.45} />
        <line x1={33} y1={19} x2={120} y2={76} stroke="#F5C84B" strokeWidth={3.2} />
        <line x1={-33} y1={19} x2={-120} y2={76} stroke="#F5C84B" strokeWidth={3.2} />
        <path d="M -54 -48 A 72 72 0 0 1 54 -48" fill="none" stroke="#EF4444" strokeWidth={3.5} />
      </g>
      <SvgLabelPill x={lx} y={cy + 148} text="WARSAW 1991: UNBALANCED" subtext="0 PIN TORQUE RESISTANCE -> SNAP" tone="crimson" fontSize={14} subFontSize={12} />

      {/* Right: Anti-Torque Star Outrigger Arm With Split Dual Cables */}
      <g transform={`translate(${rx}, ${cy})`}>
        <polygon points="0,-34 29,17 -29,17" fill="rgba(56,189,248,0.28)" stroke="#38BDF8" strokeWidth={3} />
        {[0, 120, 240].map((deg) => (
          <g key={`st_${deg}`} transform={`rotate(${deg})`}>
            <line x1={0} y1={-34} x2={0} y2={-86} stroke="#F5C84B" strokeWidth={6} strokeLinecap="round" />
            <line x1={-22} y1={-86} x2={22} y2={-86} stroke="#F5C84B" strokeWidth={5} strokeLinecap="round" />
            <line x1={-22} y1={-86} x2={-78} y2={-138} stroke="#7DD3FC" strokeWidth={2.4} />
            <line x1={22} y1={-86} x2={78} y2={-138} stroke="#7DD3FC" strokeWidth={2.4} />
          </g>
        ))}
      </g>
      <SvgLabelPill x={rx} y={cy + 148} text="STAR TORQUE ARRESTOR" subtext="DUAL SPLIT CABLES LOCK TWIST" tone="brass" fontSize={14} subFontSize={12} />
    </svg>
  );
};
