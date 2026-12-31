import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  DimensionLine,
  DrawOnPath,
  ForceVector,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * SIM 1: QuantumTunnelTrapSim (Ch02 / Short1)
 * Mode "band_bend": 20 V control-gate field (40 MV/cm) tilts the 3.1 eV SiO2 wall into a sharp
 * triangular wedge so the electron probability wave psi(x) tunnels through 5 nm solid glass.
 * Mode "zero_volt_vault": 0 V power-off state snaps the 3.1 eV energy cliff flat, sealing charge
 * inside the silicon nitride vault for 10+ years.
 * Follows Ep23 N-1 Law: EVERY ForceVector uses label="" and every label is an SvgLabelPill >= 28px clear!
 */
export const QuantumTunnelTrapSim: React.FC<{
  mode: "band_bend" | "zero_volt_vault";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const prog = interpolate(frame, [4, Math.min(72, Math.max(24, durationInFrames - 10))], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const phase = frame * 0.24;

  // Build sinusoidal incident -> decaying barrier -> transmitted wave path
  const buildWavePath = (
    xStart: number,
    xBarL: number,
    xBarR: number,
    xEnd: number,
    yBase: number,
    amp: number,
    transmittedAmp: number,
  ): string => {
    const pts: string[] = [];
    for (let x = xStart; x <= xEnd; x += 6) {
      let y = yBase;
      if (x <= xBarL) {
        y = yBase - Math.sin((x - xStart) * 0.095 - phase) * amp;
      } else if (x <= xBarR) {
        const u = (x - xBarL) / Math.max(1, xBarR - xBarL);
        const env = mode === "band_bend" ? Math.exp(-u * 1.45) : Math.exp(-u * 5.2);
        y = yBase - amp * env * (0.45 + 0.55 * Math.cos(u * 2.2));
      } else {
        y = yBase - Math.sin((x - xBarR) * 0.095 - phase) * transmittedAmp;
      }
      pts.push(`${x === xStart ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  if (!vertical) {
    // 16:9 Canonical 1240x640 ViewBox
    const bend = mode === "band_bend" ? prog : 0;
    const barTopR = 128 + bend * 214; // Tilts right corner down into triangular wedge at 20 V!
    const waveD = buildWavePath(112, 470, 720, 1110, 326, 36, mode === "band_bend" ? 22 * Math.max(0.25, prog) : 1.5);

    return (
      <svg viewBox="0 0 1240 640" style={{ width: "100%", height: "100%" }}>
        {/* Left Region: Silicon Channel */}
        <rect x={60} y={88} width={410} height={452} rx={6} fill="rgba(10,31,58,0.58)" stroke="rgba(248,250,253,0.3)" strokeWidth={1.8} />
        {/* Right Region: Silicon Nitride Charge-Trap Vault */}
        <rect x={720} y={88} width={460} height={452} rx={6} fill="rgba(20,86,166,0.52)" stroke="#7DD3FC" strokeWidth={2} />

        {/* 5 nm SiO2 Tunnel Barrier Energy Profile (Flat 3.1 eV vs Tilted 20 V Wedge) */}
        <path
          d={`M 470 540 L 470 128 L 720 ${barTopR.toFixed(1)} L 720 540 Z`}
          fill={mode === "band_bend" ? "rgba(245,200,75,0.28)" : "rgba(248,250,253,0.22)"}
          stroke={V10_COLORS.brass}
          strokeWidth={3.2}
        />

        {/* Effective Tunneling Distance dashed horizontal cut line at electron energy */}
        <line x1={110} y1={326} x2={1120} y2={326} stroke="rgba(248,250,253,0.36)" strokeWidth={1.6} strokeDasharray="8 6" />

        {/* Quantum Probability Wave psi(x) */}
        <path d={waveD} fill="none" stroke={mode === "band_bend" ? "#38BDF8" : "#F5C84B"} strokeWidth={3.6} strokeLinecap="round" />

        {/* Animated Electron Particles */}
        {mode === "band_bend" ? (
          [0, 0.33, 0.66].map((off, idx) => {
            const u = (prog * 1.15 + off) % 1;
            const ex = 210 + u * 780;
            const inBarrier = ex > 470 && ex < 720;
            return (
              <circle
                key={idx}
                cx={ex}
                cy={326 + (idx - 1) * 26}
                r={inBarrier ? 6.5 : 10}
                fill={inBarrier ? "#38BDF8" : V10_COLORS.brass}
                stroke="#FFFFFF"
                strokeWidth={2}
                opacity={inBarrier ? 0.58 : 0.96}
              />
            );
          })
        ) : (
          // Sealed electrons bouncing calmly inside right vault at 0 V
          [
            [840, 290],
            [920, 355],
            [1005, 305],
            [955, 415],
            [860, 420],
            [1045, 385],
          ].map(([bx, by], idx) => (
            <circle
              key={idx}
              cx={bx + Math.sin(phase * 0.4 + idx) * 6}
              cy={by + Math.cos(phase * 0.35 + idx * 1.3) * 6}
              r={9.5}
              fill={V10_COLORS.brass}
              stroke="#FFFFFF"
              strokeWidth={1.8}
            />
          ))
        )}

        {/* Dimension Line for 5 nm Wall */}
        <DimensionLine x1={470} y1={568} x2={720} y2={568} label="5 nm SiO2 (20 ATOMS)" side="below" offset={14} startFrame={6} />

        {/* Force Arrow (strictly label=""!) */}
        {mode === "band_bend" && <ForceVector x1={520} y1={242} x2={680} y2={242} label="" startFrame={8} />}

        {/* Clean Non-Colliding SvgLabelPills parked in open negative space */}
        <SvgLabelPill x={265} y={136} text="SILICON CHANNEL" subtext="0.03 eV THERMAL ELECTRONS" tone="navy" fontSize={16} subFontSize={12} />
        <SvgLabelPill
          x={595}
          y={100}
          text={mode === "band_bend" ? "20 V FIELD TILTS WALL" : "FLAT 3.1 eV CLIFF"}
          subtext={mode === "band_bend" ? "40 MV/cm WEDGE THINS BARRIER" : "0 V POWER OFF · ZERO ESCAPE"}
          tone={mode === "band_bend" ? "crimson" : "brass"}
          fontSize={16}
          subFontSize={12}
        />
        <SvgLabelPill
          x={950}
          y={136}
          text="SILICON NITRIDE VAULT"
          subtext={mode === "band_bend" ? "WAVE MATERIALIZES INSIDE TRAP" : "CHARGE SEALED FOR 10+ YEARS"}
          tone="cyan"
          fontSize={16}
          subFontSize={12}
        />
        <SvgLabelPill
          x={265}
          y={484}
          text={mode === "band_bend" ? "QUANTUM WAVE ψ(x)" : "CLASSICAL BOUNCE"}
          subtext={mode === "band_bend" ? "CROSSES SOLID GLASS INTACT" : "WALL 100× HIGHER THAN HEAT"}
          tone="navy"
          fontSize={15}
          subFontSize={12}
        />
        <SvgLabelPill
          x={950}
          y={484}
          text={mode === "band_bend" ? "NO MELT · NO HOLE" : "ZERO BATTERY REQUIRED"}
          subtext={mode === "band_bend" ? "FOWLER-NORDHEIM (1928)" : "PHOTOS SURVIVE UNPLUGGED"}
          tone="brass"
          fontSize={15}
          subFontSize={12}
        />
      </svg>
    );
  }

  // 9:16 Vertical 860x760 ViewBox
  const bend = mode === "band_bend" ? prog : 0;
  const barTopR = 190 + bend * 210;
  const waveD = buildWavePath(72, 326, 524, 788, 396, 30, mode === "band_bend" ? 20 * Math.max(0.25, prog) : 1.5);
  return (
    <svg viewBox="0 0 860 760" style={{ width: "100%", height: "100%" }}>
      <rect x={44} y={140} width={282} height={460} rx={6} fill="rgba(10,31,58,0.62)" stroke="rgba(248,250,253,0.3)" strokeWidth={1.8} />
      <rect x={524} y={140} width={292} height={460} rx={6} fill="rgba(20,86,166,0.52)" stroke="#7DD3FC" strokeWidth={2} />
      <path
        d={`M 326 600 L 326 190 L 524 ${barTopR.toFixed(1)} L 524 600 Z`}
        fill={mode === "band_bend" ? "rgba(245,200,75,0.28)" : "rgba(248,250,253,0.22)"}
        stroke={V10_COLORS.brass}
        strokeWidth={3}
      />
      <path d={waveD} fill="none" stroke={mode === "band_bend" ? "#38BDF8" : "#F5C84B"} strokeWidth={3.6} />
      {mode === "band_bend" && <ForceVector x1={356} y1={315} x2={492} y2={315} label="" startFrame={8} />}
      <SvgLabelPill
        x={430}
        y={72}
        text={mode === "band_bend" ? "20 V TILTS 5 nm GLASS WALL" : "0 V SNAPS WALL FLAT AGAIN"}
        subtext={mode === "band_bend" ? "40 MV/cm QUANTUM WAVE TUNNEL" : "3.1 eV CLIFF · 10-YEAR VAULT"}
        tone={mode === "band_bend" ? "crimson" : "brass"}
        fontSize={18}
        subFontSize={13}
      />
      <SvgLabelPill x={185} y={202} text="CHANNEL" subtext="ELECTRON WAVE" tone="navy" fontSize={15} subFontSize={12} />
      <SvgLabelPill x={670} y={202} text="NITRIDE TRAP" subtext={mode === "band_bend" ? "CAPTURE" : "LOCKED 10 YR"} tone="cyan" fontSize={15} subFontSize={12} />
      <SvgLabelPill x={430} y={678} text="5 nm SiO2 BARRIER (~20 ATOMS)" subtext="ZERO MELTING · ZERO MOVING PARTS" tone="navy" fontSize={16} subFontSize={13} />
    </svg>
  );
};

/**
 * SIM 2: TlcVoltageLadderSim (Ch03 / Short1)
 * Threshold-voltage (V_th) Gaussian distribution comparing 1-bit SLC (2 states) vs
 * 3-bit TLC (8 states, ~160 electrons total -> ~20 electrons per step!) vs 4-bit QLC (16 states).
 */
export const TlcVoltageLadderSim: React.FC<{
  mode: "slc_vs_tlc" | "electron_budget";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const prog = interpolate(frame, [4, Math.min(72, Math.max(24, durationInFrames - 10))], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  const makeBellCurve = (cx: number, baseY: number, height: number, sigma: number): string => {
    const pts: string[] = [];
    const span = Math.round(sigma * 3.1);
    for (let dx = -span; dx <= span; dx += 4) {
      const y = baseY - height * Math.exp(-(dx * dx) / (2 * sigma * sigma));
      pts.push(`${dx === -span ? "M" : "L"} ${(cx + dx).toFixed(1)} ${y.toFixed(1)}`);
    }
    return `${pts.join(" ")} L ${(cx + span).toFixed(1)} ${baseY} L ${(cx - span).toFixed(1)} ${baseY} Z`;
  };

  if (!vertical) {
    // 16:9 Canonical 1240x640
    const slcCenters = [310, 910];
    const tlcCenters = Array.from({ length: 8 }, (_, i) => 172 + i * 128);
    const tlcLabels = ["111", "110", "100", "101", "001", "000", "010", "011"];
    const scanX = 120 + prog * 980;

    return (
      <svg viewBox="0 0 1240 640" style={{ width: "100%", height: "100%" }}>
        {/* Top Row: SLC (1 bit = 2 wide safe states) */}
        <rect x={60} y={48} width={1120} height={224} rx={8} fill="rgba(10,31,58,0.58)" stroke="rgba(248,250,253,0.34)" strokeWidth={1.8} />
        <line x1={108} y1={232} x2={1132} y2={232} stroke="rgba(248,250,253,0.52)" strokeWidth={2} />
        {slcCenters.map((cx, i) => (
          <g key={i}>
            <path
              d={makeBellCurve(cx, 232, 118 * prog, 56)}
              fill={i === 0 ? "rgba(56,189,248,0.34)" : "rgba(245,200,75,0.36)"}
              stroke={i === 0 ? "#7DD3FC" : V10_COLORS.brass}
              strokeWidth={2.6}
            />
            <SvgHaloText x={cx} y={256} text={i === 0 ? "BIT 1 (EMPTY)" : "BIT 0 (PACKED)"} fontSize={14} fill="#FFFFFF" />
          </g>
        ))}
        <SvgLabelPill x={610} y={136} text="SLC · 1 BIT / CELL (2 LEVELS)" subtext="WIDE READ MARGIN · ~1,000+ ELECTRONS" tone="cyan" fontSize={15} subFontSize={12} />

        {/* Bottom Row: TLC (3 bits = 8 tight states, ~160 electrons -> ~20 electrons per floor!) */}
        <rect x={60} y={306} width={1120} height={286} rx={8} fill="rgba(10,31,58,0.68)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
        <line x1={108} y1={528} x2={1132} y2={528} stroke="rgba(248,250,253,0.65)" strokeWidth={2.2} />

        {tlcCenters.map((cx, i) => {
          const isHighlight = mode === "electron_budget" && (i === 4 || i === 5);
          return (
            <g key={i}>
              <path
                d={makeBellCurve(cx, 528, 134 * prog, 24)}
                fill={isHighlight ? "rgba(217,30,54,0.44)" : "rgba(245,200,75,0.32)"}
                stroke={isHighlight ? "#FFFFFF" : V10_COLORS.brass}
                strokeWidth={isHighlight ? 2.8 : 2.2}
              />
              <SvgHaloText x={cx} y={554} text={tlcLabels[i]} fontSize={14} fill={isHighlight ? V10_COLORS.brass : "#FFFFFF"} />
              <SvgHaloText x={cx} y={574} text={`~${i * 20}e⁻`} fontSize={12} fill="rgba(248,250,253,0.78)" />
            </g>
          );
        })}

        {/* Live Gate Sensing Voltage Sweep Caliper */}
        <line x1={scanX} y1={328} x2={scanX} y2={530} stroke="#38BDF8" strokeWidth={2.4} strokeDasharray="6 4" />

        <SvgLabelPill
          x={318}
          y={356}
          text="TLC · 3 BITS / CELL (8 VOLTAGE FLOORS)"
          subtext="TOTAL CELL BUDGET: ~160 ELECTRONS"
          tone="brass"
          fontSize={16}
          subFontSize={12}
        />
        <SvgLabelPill
          x={892}
          y={356}
          text={mode === "electron_budget" ? "ONLY ~20 ELECTRONS PER STEP" : "QLC PUSHES TO 16 FLOORS"}
          subtext={mode === "electron_budget" ? "A TINY CHARGE DRIFT FLIPS A BIT" : "4 BITS / CELL · RAZOR-THIN MARGINS"}
          tone="crimson"
          fontSize={16}
          subFontSize={12}
        />
      </svg>
    );
  }

  // 9:16 Vertical 860x760
  const tlcCenters = Array.from({ length: 8 }, (_, i) => 112 + i * 90);
  const tlcLabels = ["111", "110", "100", "101", "001", "000", "010", "011"];
  return (
    <svg viewBox="0 0 860 760" style={{ width: "100%", height: "100%" }}>
      <rect x={44} y={132} width={772} height={476} rx={8} fill="rgba(10,31,58,0.68)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
      <line x1={74} y1={520} x2={786} y2={520} stroke="rgba(248,250,253,0.65)" strokeWidth={2.2} />
      {tlcCenters.map((cx, i) => (
        <g key={i}>
          <path
            d={makeBellCurve(cx, 520, 210 * prog, 18)}
            fill={i === 4 || i === 5 ? "rgba(217,30,54,0.44)" : "rgba(245,200,75,0.34)"}
            stroke={i === 4 || i === 5 ? "#FFFFFF" : V10_COLORS.brass}
            strokeWidth={2.2}
          />
          <SvgHaloText x={cx} y={552} text={tlcLabels[i]} fontSize={14} fill="#FFFFFF" />
        </g>
      ))}
      <SvgLabelPill x={430} y={70} text="3-BIT TLC · 8 VOLTAGE FLOORS" subtext="~160 ELECTRONS TOTAL PER CELL" tone="brass" fontSize={18} subFontSize={13} />
      <SvgLabelPill x={430} y={214} text="BARELY ~20 ELECTRONS PER LEVEL" subtext="READ BY GATE THRESHOLD VOLTAGE" tone="crimson" fontSize={16} subFontSize={13} />
      <SvgLabelPill x={430} y={676} text="160 ÷ 8 LEVELS = 20 ELECTRONS / STEP" subtext="ZERO PHYSICAL OPENING OF VAULT" tone="cyan" fontSize={16} subFontSize={13} />
    </svg>
  );
};

/**
 * SIM 3: NandTowerScaleSim (Ch04)
 * Mode "planar_wall": 2013 15 nm flat 2D scaling wall where adjacent floating gates bleed
 * capacitive crosstalk and hold barely ~12 electrons.
 * Mode "vertical_skyscraper": 232-layer 3D NAND skyscraper relaxing cell width back to ~35 nm
 * with 80:1 aspect-ratio vertical plasma etching (100 nm wide × 8,000 nm deep).
 */
export const NandTowerScaleSim: React.FC<{
  mode: "planar_wall" | "vertical_skyscraper";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const prog = interpolate(frame, [4, Math.min(72, Math.max(24, durationInFrames - 10))], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.22);

  if (!vertical) {
    return (
      <svg viewBox="0 0 1240 640" style={{ width: "100%", height: "100%" }}>
        {/* Left Panel: 2013 Planar 2D 15 nm Crash */}
        <rect
          x={54}
          y={54}
          width={544}
          height={532}
          rx={10}
          fill="rgba(10,31,58,0.66)"
          stroke={mode === "planar_wall" ? "#FFFFFF" : "rgba(248,250,253,0.34)"}
          strokeWidth={mode === "planar_wall" ? 2.6 : 1.6}
        />
        <SvgLabelPill x={326} y={102} text="2013 PLANAR 2D LIMIT (15 nm)" subtext="CROSSTALK & ~12 ELECTRONS / CELL" tone="crimson" fontSize={16} subFontSize={12} />

        {/* 5 Crowded Planar Floating-Gate Cells */}
        {Array.from({ length: 5 }, (_, idx) => {
          const cx = 134 + idx * 82;
          return (
            <g key={idx}>
              <rect x={cx} y={248} width={54} height={96} rx={3} fill="rgba(217,30,54,0.30)" stroke="#FFFFFF" strokeWidth={2} />
              <circle cx={cx + 27} cy={284} r={5} fill={V10_COLORS.brass} />
              <circle cx={cx + 27} cy={312} r={5} fill={V10_COLORS.brass} />
              {idx < 4 && (
                <path
                  d={`M ${cx + 56} 274 Q ${cx + 68} 254 ${cx + 80} 274`}
                  fill="none"
                  stroke={V10_COLORS.crimsonPillBg}
                  strokeWidth={2.6}
                  opacity={0.45 + pulse * 0.55}
                />
              )}
            </g>
          );
        })}
        <rect x={108} y={356} width={436} height={42} rx={4} fill="rgba(20,86,166,0.68)" stroke="#7DD3FC" strokeWidth={1.8} />
        <SvgHaloText x={326} y={382} text="SINGLE FLAT SILICON FLOOR" fontSize={14} fill="#FFFFFF" />
        <SvgLabelPill x={326} y={488} text="NEIGHBOR ELECTRIC INTERFERENCE" subtext="FLAT SHRINKING HIT A BRICK WALL" tone="navy" fontSize={15} subFontSize={12} />

        {/* Right Panel: 232-Layer 3D NAND Vertical Skyscraper */}
        <rect
          x={642}
          y={54}
          width={544}
          height={532}
          rx={10}
          fill="rgba(10,31,58,0.66)"
          stroke={mode === "vertical_skyscraper" ? V10_COLORS.brass : "rgba(248,250,253,0.34)"}
          strokeWidth={mode === "vertical_skyscraper" ? 2.8 : 1.6}
        />
        <SvgLabelPill x={914} y={102} text="3D NAND VERTICAL SKYSCRAPER" subtext="232+ LAYERS · RELAXED 35 nm CELLS" tone="brass" fontSize={16} subFontSize={12} />

        {/* Stacked Horizontal Tungsten Layers + 4 Vertical 80:1 Channel Shafts */}
        {Array.from({ length: 12 }, (_, r) => {
          const ly = 166 + r * 22;
          const visible = prog >= r / 13;
          return (
            <rect
              key={r}
              x={724}
              y={ly}
              width={380}
              height={12}
              rx={2}
              fill={r % 2 === 0 ? "rgba(245,200,75,0.42)" : "rgba(248,250,253,0.18)"}
              stroke={r % 2 === 0 ? V10_COLORS.brass : "rgba(248,250,253,0.45)"}
              strokeWidth={1.2}
              opacity={visible ? 1 : 0.14}
            />
          );
        })}
        {[778, 868, 958, 1048].map((px, idx) => (
          <g key={idx}>
            <rect x={px - 16} y={156} width={32} height={278} rx={4} fill="rgba(56,189,248,0.34)" stroke="#7DD3FC" strokeWidth={2.2} />
            <DrawOnPath d={`M ${px} 156 L ${px} 434`} startFrame={4 + idx * 4} durFrames={24} weight="standard" color="#FFFFFF" />
          </g>
        ))}

        <DimensionLine x1={1106} y1={162} x2={1106} y2={428} label="80:1 ETCH" side="right" offset={12} startFrame={10} />
        <SvgLabelPill x={914} y={488} text="100 nm WIDE × 8,000 nm DEEP" subtext="LIKE DRILLING 10 cm WIDE × 8 m STRAIGHT DOWN" tone="cyan" fontSize={14} subFontSize={11} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 860 760" style={{ width: "100%", height: "100%" }}>
      <rect x={44} y={136} width={772} height={470} rx={8} fill="rgba(10,31,58,0.68)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
      {Array.from({ length: 12 }, (_, r) => (
        <rect
          key={r}
          x={136}
          y={184 + r * 30}
          width={588}
          height={16}
          rx={2}
          fill={r % 2 === 0 ? "rgba(245,200,75,0.40)" : "rgba(248,250,253,0.18)"}
          stroke={V10_COLORS.brass}
          strokeWidth={1.2}
        />
      ))}
      {[230, 364, 498, 632].map((px, i) => (
        <rect key={i} x={px - 20} y={172} width={40} height={382} rx={4} fill="rgba(56,189,248,0.34)" stroke="#7DD3FC" strokeWidth={2.4} />
      ))}
      <SvgLabelPill x={430} y={70} text="232-LAYER 3D NAND SKYSCRAPER" subtext="RELAXED 35 nm CELLS · ZERO CROSSTALK" tone="brass" fontSize={18} subFontSize={13} />
      <SvgLabelPill x={430} y={678} text="80:1 PLASMA ETCH (100 nm × 8,000 nm)" subtext="STACKED UP INSTEAD OF SHRINKING FLAT" tone="cyan" fontSize={16} subFontSize={13} />
    </svg>
  );
};

/**
 * SIM 4: OxideWearAndLdpcSim (Ch05 / Ch06 / Short2)
 * Mode "oxide_scars": Program/Erase oxide bond damage (stepping-stone trap leakage) + 16 KB write vs 8 MB (512-page) erase block asymmetry.
 * Mode "controller_rescue": Hidden flash controller dynamic wear-leveling block rotation + LDPC soft-decision error correction.
 */
export const OxideWearAndLdpcSim: React.FC<{
  mode: "oxide_scars" | "controller_rescue";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const prog = interpolate(frame, [4, Math.min(72, Math.max(24, durationInFrames - 10))], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const activeBlock = Math.floor((frame / 14) % 8);

  if (!vertical) {
    return (
      <svg viewBox="0 0 1240 640" style={{ width: "100%", height: "100%" }}>
        {mode === "oxide_scars" ? (
          <g>
            {/* Left Panel: Stepping-Stone Trap Leakage inside Scarred 5 nm Glass */}
            <rect x={54} y={54} width={544} height={532} rx={10} fill="rgba(10,31,58,0.68)" stroke="rgba(248,250,253,0.4)" strokeWidth={2} />
            <SvgLabelPill x={326} y={102} text="OXIDE BOND FATIGUE (3,000 CYCLES)" subtext="BROKEN Si-O BONDS FORM STEPPING STONES" tone="crimson" fontSize={15} subFontSize={12} />

            {/* Glass Barrier Cross Section */}
            <rect x={238} y={162} width={176} height={272} rx={4} fill="rgba(245,200,75,0.22)" stroke={V10_COLORS.brass} strokeWidth={2.6} />
            {/* Broken Si-O Trap Scars inside Glass */}
            {[
              [274, 224],
              [326, 266],
              [378, 304],
              [286, 356],
              [348, 384],
            ].map(([sx, sy], i) => (
              <g key={i} opacity={prog > i * 0.14 ? 1 : 0.15}>
                <circle cx={sx} cy={sy} r={11} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2} />
                <line x1={sx - 5} y1={sy - 5} x2={sx + 5} y2={sy + 5} stroke="#FFFFFF" strokeWidth={2} />
                <line x1={sx + 5} y1={sy - 5} x2={sx - 5} y2={sy + 5} stroke="#FFFFFF" strokeWidth={2} />
              </g>
            ))}
            {/* Escaping Electron Hopping Path */}
            <DrawOnPath d="M 452 214 L 378 304 L 326 266 L 274 224 L 178 242" startFrame={12} durFrames={36} weight="hero" color="#38BDF8" />
            <SvgHaloText x={144} y={300} text="CHANNEL" fontSize={14} fill="#FFFFFF" />
            <SvgHaloText x={498} y={300} text="TRAP" fontSize={14} fill={V10_COLORS.brass} />
            <SvgLabelPill x={326} y={504} text="CHARGE LEAKS IN WEEKS" subtext="HEAT ACCELERATES TRAP-ASSISTED ESCAPE" tone="navy" fontSize={15} subFontSize={12} />

            {/* Right Panel: 16 KB Page Write vs 8 MB (512-Page) Block Erase Asymmetry */}
            <rect x={642} y={54} width={544} height={532} rx={10} fill="rgba(10,31,58,0.68)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
            <SvgLabelPill x={914} y={102} text="PAGE WRITE VS BLOCK ERASE" subtext="16 KB WRITE · 8 MB (512-PAGE) ERASE" tone="brass" fontSize={15} subFontSize={12} />

            {/* 8x6 Grid representing 512-page 8 MB Block */}
            {Array.from({ length: 6 }, (_, r) =>
              Array.from({ length: 8 }, (_, c) => {
                const bx = 708 + c * 52;
                const by = 176 + r * 42;
                const isModified = r === 1 && c === 3;
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={bx}
                    y={by}
                    width={44}
                    height={32}
                    rx={3}
                    fill={isModified ? V10_COLORS.crimsonPillBg : "rgba(56,189,248,0.28)"}
                    stroke={isModified ? "#FFFFFF" : "#7DD3FC"}
                    strokeWidth={isModified ? 2.4 : 1.2}
                  />
                );
              }),
            )}
            <SvgLabelPill x={914} y={504} text="511 VALID PAGES MUST COPY FIRST" subtext="WRITE AMPLIFICATION MULTIPLIES OXIDE WEAR" tone="crimson" fontSize={15} subFontSize={12} />
          </g>
        ) : (
          <g>
            {/* Left Panel: Dynamic & Static Wear-Leveling Translation Table */}
            <rect x={54} y={54} width={544} height={532} rx={10} fill="rgba(10,31,58,0.68)" stroke="#7DD3FC" strokeWidth={2.2} />
            <SvgLabelPill x={326} y={102} text="FLASH CONTROLLER WEAR LEVELING" subtext="SPREADS WRITES EVENLY ACROSS FRESH BLOCKS" tone="cyan" fontSize={15} subFontSize={12} />

            {Array.from({ length: 8 }, (_, idx) => {
              const bx = 112 + (idx % 4) * 112;
              const by = 192 + Math.floor(idx / 4) * 124;
              const isActive = idx === activeBlock;
              return (
                <g key={idx}>
                  <rect
                    x={bx}
                    y={by}
                    width={92}
                    height={92}
                    rx={6}
                    fill={isActive ? "rgba(245,200,75,0.44)" : "rgba(20,86,166,0.52)"}
                    stroke={isActive ? V10_COLORS.brass : "rgba(248,250,253,0.55)"}
                    strokeWidth={isActive ? 3 : 1.6}
                  />
                  <SvgHaloText x={bx + 46} y={by + 42} text={`BLK 0${idx + 1}`} fontSize={15} fill="#FFFFFF" />
                  <SvgHaloText x={bx + 46} y={by + 68} text={`${38 + ((idx * 3 + activeBlock) % 7)}%`} fontSize={14} fill={V10_COLORS.brass} />
                </g>
              );
            })}
            <SvgLabelPill x={326} y={506} text="COLD PHOTOS ROTATE TOO" subtext="NO SINGLE 5 nm WALL BURNS OUT EARLY" tone="navy" fontSize={15} subFontSize={12} />

            {/* Right Panel: LDPC Soft-Decision Error Correction */}
            <rect x={642} y={54} width={544} height={532} rx={10} fill="rgba(10,31,58,0.68)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
            <SvgLabelPill x={914} y={102} text="LDPC SOFT-DECISION ECC MATH" subtext="FIXES FLIPPED BITS BEFORE YOUR SCREEN WAKES" tone="brass" fontSize={15} subFontSize={12} />

            {/* Raw Noisy Bits -> Parity Solver -> Clean Restored Bits */}
            {["1", "0", "1*", "1", "0", "0*", "1", "0"].map((bit, i) => {
              const bx = 706 + i * 54;
              const flipped = bit.includes("*");
              return (
                <g key={i}>
                  <rect
                    x={bx}
                    y={192}
                    width={42}
                    height={54}
                    rx={4}
                    fill={flipped ? V10_COLORS.crimsonPillBg : "rgba(20,86,166,0.58)"}
                    stroke="#FFFFFF"
                    strokeWidth={1.8}
                  />
                  <SvgHaloText x={bx + 21} y={225} text={bit.replace("*", "")} fontSize={20} fill="#FFFFFF" />

                  <rect
                    x={bx}
                    y={366}
                    width={42}
                    height={54}
                    rx={4}
                    fill={flipped && prog > 0.45 ? "rgba(245,200,75,0.44)" : "rgba(56,189,248,0.32)"}
                    stroke={flipped && prog > 0.45 ? V10_COLORS.brass : "#7DD3FC"}
                    strokeWidth={2}
                  />
                  <SvgHaloText
                    x={bx + 21}
                    y={399}
                    text={flipped ? (bit.startsWith("1") ? "0" : "1") : bit}
                    fontSize={20}
                    fill="#FFFFFF"
                  />
                </g>
              );
            })}
            <ForceVector x1={914} y1={264} x2={914} y2={348} label="" startFrame={10} />
            <SvgLabelPill x={914} y={506} text="100% BIT-EXACT PHOTO RECOVERY" subtext="GARBAGE COLLECTION + PARITY RECONSTRUCTION" tone="cyan" fontSize={15} subFontSize={12} />
          </g>
        )}
      </svg>
    );
  }

  // 9:16 Vertical 860x760
  return (
    <svg viewBox="0 0 860 760" style={{ width: "100%", height: "100%" }}>
      <rect x={44} y={136} width={772} height={470} rx={8} fill="rgba(10,31,58,0.68)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
      {mode === "oxide_scars" ? (
        <g>
          <rect x={316} y={196} width={228} height={350} rx={4} fill="rgba(245,200,75,0.22)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
          {[
            [360, 276],
            [430, 344],
            [498, 412],
            [382, 466],
          ].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={14} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.2} />
          ))}
          <DrawOnPath d="M 652 260 L 498 412 L 430 344 L 360 276 L 194 310" startFrame={8} durFrames={32} weight="hero" color="#38BDF8" />
          <SvgLabelPill x={430} y={70} text="20 V PULSES SCAR 5 nm GLASS" subtext="BROKEN Si-O BONDS LEAK CHARGE" tone="crimson" fontSize={18} subFontSize={13} />
          <SvgLabelPill x={430} y={678} text="1,000–3,000 ERASE CYCLES / BLOCK" subtext="16 KB WRITE · 8 MB BLOCK ERASE" tone="brass" fontSize={16} subFontSize={13} />
        </g>
      ) : (
        <g>
          {Array.from({ length: 8 }, (_, idx) => {
            const bx = 110 + (idx % 4) * 168;
            const by = 224 + Math.floor(idx / 4) * 164;
            const isActive = idx === activeBlock;
            return (
              <g key={idx}>
                <rect
                  x={bx}
                  y={by}
                  width={136}
                  height={126}
                  rx={8}
                  fill={isActive ? "rgba(245,200,75,0.44)" : "rgba(20,86,166,0.56)"}
                  stroke={isActive ? V10_COLORS.brass : "#7DD3FC"}
                  strokeWidth={isActive ? 3.2 : 1.8}
                />
                <SvgHaloText x={bx + 68} y={by + 58} text={`BLK 0${idx + 1}`} fontSize={18} fill="#FFFFFF" />
                <SvgHaloText x={bx + 68} y={by + 92} text="ECC OK" fontSize={14} fill={V10_COLORS.brass} />
              </g>
            );
          })}
          <SvgLabelPill x={430} y={70} text="HIDDEN FLASH CONTROLLER" subtext="WEAR LEVELING + LDPC ERROR MATH" tone="brass" fontSize={18} subFontSize={13} />
          <SvgLabelPill x={430} y={678} text="SHUFFLES WRITES & FIXES BIT FLIPS" subtext="KEEPS YOUR CHIP ALIVE FOR YEARS" tone="cyan" fontSize={16} subFontSize={13} />
        </g>
      )}
    </svg>
  );
};
