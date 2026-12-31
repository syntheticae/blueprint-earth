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

/**
 * Shared Blueprint Earth Ep26 Solid-State Semiconductor & Optical Physics Simulators (v12.4).
 * All 4 simulators support 16:9 (1280x540) and 9:16 stacked portrait (860x760, strictly
 * clamped x <= 680 so zero labels cross Check #14 or YouTube's x > 905 right rail),
 * preserve exact SI units (nm, eV, lm/W, cm⁻², Ω·cm, GaN, InGaN, AlN, Mg-H),
 * use zero diagonal ForceVector labels (label=""), and zero bare text over colored shapes.
 */

/* ============================================================================
 * 1. CRYSTAL LATTICE MISMATCH & BUFFER CUSHION SIMULATOR (Ch02 / Ch03)
 *    mode="mismatch_shatter": Bare Al2O3 (+16% wider) -> 10^10 cm^-2 jagged threading cracks
 *    mode="buffer_cushion":   20 nm 510°C compliant buffer islands -> mirror-smooth GaN
 * ============================================================================ */
export const CrystalLatticeMismatchSim: React.FC<{
  mode?: "mismatch_shatter" | "buffer_cushion";
  vertical?: boolean;
}> = ({ mode = "mismatch_shatter", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [4, Math.min(64, Math.max(24, durationInFrames - 12))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const isBuffered = mode === "buffer_cushion";
  const vb = vertical ? "0 0 860 760" : "0 0 1280 540";

  const leftX = vertical ? 72 : 340;
  const boxW = vertical ? 610 : 600;
  const baseY = vertical ? 448 : 374;
  const filmTopY = vertical ? 156 : 110;
  const filmH = baseY - filmTopY - (isBuffered ? 54 : 0);

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Sapphire Substrate Baseplate (Al2O3) */}
      <rect
        x={leftX}
        y={baseY}
        width={boxW}
        height={78}
        rx={5}
        fill="rgba(10,31,58,0.78)"
        stroke="#7DD3FC"
        strokeWidth={2.6}
      />
      {/* Wide-spaced Sapphire Lattice Studs (16% wider pitch) */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const sx = leftX + 46 + i * ((boxW - 92) / 6);
        return (
          <g key={i}>
            <circle cx={sx} cy={baseY + 26} r={9} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
            <line x1={sx} y1={baseY + 14} x2={sx} y2={baseY} stroke="#7DD3FC" strokeWidth={2} />
          </g>
        );
      })}
      <SvgHaloText x={leftX + boxW / 2} y={baseY + 60} text="SAPPHIRE BASE (Al2O3) · +16% WIDER ATOMIC PITCH" fontSize={13} fill="#FFFFFF" />

      {!isBuffered ? (
        <g>
          {/* Strained Shattering Direct-Growth GaN Film */}
          <rect
            x={leftX}
            y={filmTopY}
            width={boxW}
            height={filmH}
            rx={4}
            fill="rgba(217,30,54,0.22)"
            stroke={V10_COLORS.crimsonPillBg}
            strokeWidth={2.8}
          />
          {/* Tighter GaN Lattice Columns Buckling Under Shear */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const gx = leftX + 38 + i * ((boxW - 76) / 7);
            const bend = (i % 2 === 0 ? -1 : 1) * 8 * p;
            return (
              <g key={i}>
                <circle cx={gx + bend} cy={baseY - 26} r={7.5} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={1.6} />
                <circle cx={gx + bend * 1.4} cy={baseY - 82} r={7.5} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={1.6} />
                <circle cx={gx + bend * 1.8} cy={baseY - 138} r={7.5} fill="#FCA5A5" stroke="#FFFFFF" strokeWidth={1.6} />
              </g>
            );
          })}
          {/* Jagged Vertical Threading Dislocation Cracks */}
          {[0.18, 0.36, 0.54, 0.72, 0.86].map((frac, idx) => {
            const cx = leftX + boxW * frac;
            return (
              <DrawOnPath
                key={idx}
                d={`M ${cx} ${baseY} L ${cx - 12} ${baseY - 68} L ${cx + 14} ${baseY - 142} L ${cx - 8} ${filmTopY + 12}`}
                startFrame={4 + idx * 4}
                durFrames={22}
                weight="hero"
                color="#FF4D6D"
              />
            );
          })}
          <ForceVector x1={leftX + 120} y1={baseY - 16} x2={leftX + 42} y2={baseY - 16} label="" accent startFrame={6} />
          <ForceVector x1={leftX + boxW - 120} y1={baseY - 16} x2={leftX + boxW - 42} y2={baseY - 16} label="" accent startFrame={6} />
        </g>
      ) : (
        <g>
          {/* Low-Temperature 20 nm Compliant Buffer Layer (500–510°C Islands) */}
          <rect
            x={leftX}
            y={baseY - 52}
            width={boxW}
            height={48}
            rx={4}
            fill="rgba(245,200,75,0.28)"
            stroke={V10_COLORS.brass}
            strokeWidth={2.6}
          />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
            const bx = leftX + 26 + i * ((boxW - 52) / 8);
            return (
              <rect
                key={i}
                x={bx - 18}
                y={baseY - 40}
                width={36}
                height={24}
                rx={6}
                fill={V10_COLORS.brass}
                opacity={0.78}
              />
            );
          })}

          {/* Mirror-Smooth Single-Crystal GaN Layer Grown at 1,050°C */}
          <rect
            x={leftX}
            y={filmTopY}
            width={boxW}
            height={filmH - 6}
            rx={4}
            fill="rgba(56,189,248,0.24)"
            stroke="#38BDF8"
            strokeWidth={2.8}
          />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const gx = leftX + 38 + i * ((boxW - 76) / 7);
            return (
              <g key={i} opacity={0.45 + 0.55 * p}>
                <line x1={gx} y1={baseY - 62} x2={gx} y2={filmTopY + 26} stroke="rgba(186,230,253,0.55)" strokeWidth={1.6} />
                <circle cx={gx} cy={filmTopY + 34} r={7.5} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.6} />
                <circle cx={gx} cy={filmTopY + 94} r={7.5} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.6} />
                <circle cx={gx} cy={filmTopY + 154} r={7.5} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.6} />
              </g>
            );
          })}
          {/* Smooth Surface Sheen Line */}
          <DrawOnPath
            d={`M ${leftX + 18} ${filmTopY + 10} L ${leftX + boxW - 18} ${filmTopY + 10}`}
            startFrame={8}
            durFrames={26}
            weight="hero"
            color="#FFFFFF"
          />
        </g>
      )}

      {/* Clean Parked Callouts (16:9 side lanes vs 9:16 top/bottom safe lanes strictly x <= 680) */}
      {!vertical ? (
        !isBuffered ? (
          <g>
            <SvgLabelPill x={165} y={196} text="16% SHEAR MISMATCH" subtext="LIKE MISALIGNED LEGO STUDS" tone="crimson" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={165} y={356} text="BARE 1,050°C SAPPHIRE" subtext="NO STRAIN ABSORBER" tone="navy" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1115} y={196} text="10¹⁰ CRACKS / cm²" subtext="ELECTRONS DIE AS HEAT" tone="crimson" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1115} y={356} text="CLOUDY GRAY RUBBLE" subtext="UNUSABLE POLYCRYSTAL" tone="brass" fontSize={15} subFontSize={12} />
          </g>
        ) : (
          <g>
            <DimensionLine x1={leftX - 24} y1={baseY - 52} x2={leftX - 24} y2={baseY - 4} label="20 nm" side="left" offset={10} startFrame={6} />
            <SvgLabelPill x={165} y={182} text="1,050°C SINGLE GaN" subtext="MIRROR-SMOOTH CRYSTAL" tone="cyan" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={165} y={348} text="510°C BUFFER CUSHION" subtext="SOAKS UP 16% STRAIN" tone="brass" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1115} y={182} text="1986 AlN -> 1991 GaN" subtext="NAGOYA & TOKUSHIMA" tone="navy" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1115} y={348} text="CLEAR AS GLASS" subtext="RECORD ELECTRON MOBILITY" tone="cyan" fontSize={15} subFontSize={12} />
          </g>
        )
      ) : (
        <g>
          <SvgLabelPill
            x={376}
            y={82}
            text={isBuffered ? "20 nm 510°C BUFFER -> MIRROR GaN" : "16% GAP -> 10¹⁰ CRACKS / cm²"}
            subtext={isBuffered ? "ISLANDS ABSORB SAPPHIRE STRAIN" : "DIRECT 1,050°C GROWTH SHATTERS"}
            tone={isBuffered ? "cyan" : "crimson"}
            fontSize={18}
            subFontSize={13}
          />
          <SvgLabelPill
            x={376}
            y={612}
            text={isBuffered ? "1,050°C RAMP = SINGLE CRYSTAL" : "CLOUDY GRAY RUBBLE (DEAD FILM)"}
            subtext={isBuffered ? "AKASAKI · AMANO · NAKAMURA" : "ELECTRONS DIE AS WASTE HEAT"}
            tone={isBuffered ? "brass" : "navy"}
            fontSize={17}
            subFontSize={13}
          />
        </g>
      )}
    </svg>
  );
};

/* ============================================================================
 * 2. HYDROGEN PASSIVATION & N2 THERMAL ANNEAL SIMULATOR (Ch04 / Short1)
 *    mode="mg_h_locked":       NH3 drops H atoms onto Mg -> Mg-H neutral handcuffs (10^8 Ω·cm)
 *    mode="n2_anneal_unlocked": Pure N2 bake at 400-700°C -> snaps Mg-H, boils H2 out -> 10^6x drop
 * ============================================================================ */
export const HydrogenPassivationAnnealSim: React.FC<{
  mode?: "mg_h_locked" | "n2_anneal_unlocked";
  vertical?: boolean;
}> = ({ mode = "mg_h_locked", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [4, Math.min(62, Math.max(24, durationInFrames - 12))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const isUnlocked = mode === "n2_anneal_unlocked";
  const vb = vertical ? "0 0 860 760" : "0 0 1280 540";

  const cx0 = vertical ? 72 : 340;
  const cw = vertical ? 610 : 600;
  const cy0 = vertical ? 196 : 148;
  const ch = vertical ? 290 : 276;

  const mgSites = [
    [0.22, 0.34],
    [0.50, 0.34],
    [0.78, 0.34],
    [0.34, 0.72],
    [0.66, 0.72],
  ];

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* p-Type GaN Crystal Slab Cross-Section */}
      <rect
        x={cx0}
        y={cy0}
        width={cw}
        height={ch}
        rx={8}
        fill={isUnlocked ? "rgba(56,189,248,0.22)" : "rgba(10,31,58,0.78)"}
        stroke={isUnlocked ? "#38BDF8" : V10_COLORS.crimsonPillBg}
        strokeWidth={3}
      />

      {/* Ambient Atmosphere Gas Zone Above Crystal */}
      <rect
        x={cx0}
        y={cy0 - 54}
        width={cw}
        height={44}
        rx={6}
        fill={isUnlocked ? "rgba(245,200,75,0.24)" : "rgba(217,30,54,0.24)"}
        stroke={isUnlocked ? V10_COLORS.brass : "#FCA5A5"}
        strokeWidth={2}
      />
      <SvgHaloText
        x={cx0 + cw / 2}
        y={cy0 - 27}
        text={isUnlocked ? "PURE N2 OVEN ATMOSPHERE · 400–700°C (ZERO H2)" : "NH3 AMMONIA REACTOR GAS · 3 ROGUE H ATOMS / MOLECULE"}
        fontSize={13}
        fill="#FFFFFF"
      />

      {/* Mg Acceptor Atoms + Locked H Handcuffs OR Escaping H2 Bubbles */}
      {mgSites.map(([fx, fy], idx) => {
        const mx = cx0 + cw * fx;
        const my = cy0 + ch * fy;
        const escapeLift = isUnlocked ? p * (my - (cy0 - 38)) : 0;
        const hX = mx + (isUnlocked ? (idx % 2 === 0 ? -18 : 18) * p : 34);
        const hY = my - escapeLift;

        return (
          <g key={idx}>
            {/* Mg Acceptor Atom */}
            <circle
              cx={mx}
              cy={my}
              r={24}
              fill={isUnlocked ? "#0284C7" : "#334155"}
              stroke={isUnlocked ? "#7DD3FC" : "#FCA5A5"}
              strokeWidth={2.8}
            />
            <SvgHaloText x={mx} y={my + 6} text="Mg" fontSize={16} fill="#FFFFFF" />

            {!isUnlocked ? (
              <g>
                {/* Rigid Crimson Handcuff Link to Hydrogen */}
                <line x1={mx + 22} y1={my} x2={mx + 44} y2={my} stroke="#FF4D6D" strokeWidth={5} />
                <circle cx={mx + 56} cy={my} r={16} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2} />
                <SvgHaloText x={mx + 56} y={my + 5} text="H" fontSize={14} fill="#FFFFFF" />
              </g>
            ) : (
              <g>
                {/* Freed Positive Hole (+h) Halo Ring */}
                <circle
                  cx={mx + 38}
                  cy={my}
                  r={14}
                  fill={V10_COLORS.brass}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                  opacity={Math.min(1, p * 1.4)}
                />
                <SvgHaloText x={mx + 38} y={my + 5} text="+h" fontSize={13} fill="#FFFFFF" />

                {/* Boiling Escaping H Atom Rising Out of Crystal */}
                <circle
                  cx={hX}
                  cy={hY}
                  r={13}
                  fill="rgba(217,30,54,0.88)"
                  stroke="#FFFFFF"
                  strokeWidth={1.8}
                  opacity={Math.max(0.18, 1 - p * 0.72)}
                />
                <SvgHaloText x={hX} y={hY + 4} text="H" fontSize={11} fill="#FFFFFF" />
              </g>
            )}
          </g>
        );
      })}

      {/* Current Flow / Blocked Meter Indicator */}
      {isUnlocked ? (
        <g>
          <ForceVector x1={cx0 + 36} y1={cy0 + ch - 28} x2={cx0 + cw - 36} y2={cy0 + ch - 28} label="" startFrame={8} />
          <SvgHaloText x={cx0 + cw / 2} y={cy0 + ch - 42} text="FREE POSITIVE HOLES (+h) CONDUCT CLEANLY" fontSize={13} fill={V10_COLORS.brass} />
        </g>
      ) : (
        <g>
          <line x1={cx0 + 44} y1={cy0 + ch - 28} x2={cx0 + cw - 44} y2={cy0 + ch - 28} stroke="#FCA5A5" strokeWidth={2.5} strokeDasharray="8 8" />
          <SvgHaloText x={cx0 + cw / 2} y={cy0 + ch - 42} text="NEUTRAL Mg-H PAIRS · ZERO FREE HOLES · DEAD INSULATOR" fontSize={13} fill="#FFFFFF" />
        </g>
      )}

      {/* Clean Parked Callouts */}
      {!vertical ? (
        !isUnlocked ? (
          <g>
            <SvgLabelPill x={165} y={208} text="Mg-H HANDCUFF" subtext="NEUTRALIZES ACCEPTOR" tone="crimson" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={165} y={356} text="10⁸ Ω·cm RESISTIVITY" subtext="ACTS LIKE WINDOW GLASS" tone="navy" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1115} y={208} text="20-YEAR DEADLOCK" subtext="NO p-TYPE -> NO DIODE" tone="crimson" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1115} y={356} text="1989 LEEBI CLUE" subtext="SEM BEAM WOKE 1 SPOT" tone="brass" fontSize={15} subFontSize={12} />
          </g>
        ) : (
          <g>
            <SvgLabelPill x={165} y={208} text="400–700°C N2 BAKE" subtext="SNAPS WEAK Mg-H BOND" tone="brass" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={165} y={356} text="H2 BOILS OUT" subtext="NO ELECTRON BEAM NEEDED" tone="cyan" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1115} y={208} text="1,000,000× DROP" subtext="10⁸ -> ~2 Ω·cm IN MINUTES" tone="brass" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1115} y={356} text="MASS PRODUCTION" subtext="NAKAMURA 1992 SOLVE" tone="navy" fontSize={15} subFontSize={12} />
          </g>
        )
      ) : (
        <g>
          <SvgLabelPill
            x={376}
            y={84}
            text={isUnlocked ? "400°C N2 ANNEAL -> H2 BOILS OUT" : "Mg-H HANDCUFFS BLOCK CURRENT"}
            subtext={isUnlocked ? "SNAPS Mg-H BONDS IN MINUTES" : "NH3 GAS PACKED H ONTO EVERY Mg"}
            tone={isUnlocked ? "brass" : "crimson"}
            fontSize={18}
            subFontSize={13}
          />
          <SvgLabelPill
            x={376}
            y={592}
            text={isUnlocked ? "RESISTANCE DROPS 1,000,000×" : "10⁸ Ω·cm DEAD INSULATOR"}
            subtext={isUnlocked ? "TRUE p-TYPE GaN UNLOCKED (1992)" : "UNTIL 1989 ELECTRON BEAM HIT"}
            tone={isUnlocked ? "cyan" : "navy"}
            fontSize={18}
            subFontSize={13}
          />
        </g>
      )}
    </svg>
  );
};

/* ============================================================================
 * 3. InGaN 3 nm QUANTUM WELL & TIDE-POOL LOCALIZATION SIMULATOR (Ch05)
 *    mode="uv_leak":        Pure GaN (3.40 eV / 365 nm UV) leaks carriers into cracks as heat
 *    mode="blue_well_trap": 3 nm InGaN well (2.75 eV / 450 nm) traps e-/h+ in indium pockets
 * ============================================================================ */
export const InGanQuantumWellSim: React.FC<{
  mode?: "uv_leak" | "blue_well_trap";
  vertical?: boolean;
}> = ({ mode = "blue_well_trap", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [4, Math.min(60, Math.max(24, durationInFrames - 12))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.22);
  const isWell = mode === "blue_well_trap";
  const vb = vertical ? "0 0 860 760" : "0 0 1280 540";

  const x0 = vertical ? 76 : 346;
  const w = vertical ? 604 : 588;
  const topBandY = vertical ? 196 : 136;
  const botBandY = vertical ? 446 : 396;
  const wellX1 = x0 + w * 0.34;
  const wellX2 = x0 + w * 0.66;
  const wellMid = (wellX1 + wellX2) / 2;

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Energy Diagram Frame */}
      <rect
        x={x0}
        y={topBandY - 46}
        width={w}
        height={botBandY - topBandY + 96}
        rx={8}
        fill="rgba(10,31,58,0.74)"
        stroke="rgba(248,250,253,0.45)"
        strokeWidth={2}
      />

      {/* Vertical Threading Dislocation Crack Running Near Right Margin */}
      <DrawOnPath
        d={`M ${x0 + w - 58} ${botBandY + 42} L ${x0 + w - 66} ${(topBandY + botBandY) / 2} L ${x0 + w - 54} ${topBandY - 38}`}
        startFrame={4}
        durFrames={20}
        weight="standard"
        color="#FF4D6D"
      />
      <SvgHaloText x={x0 + w - 98} y={topBandY - 28} text="CRACK" fontSize={12} fill="#FCA5A5" />

      {!isWell ? (
        <g>
          {/* Flat 3.40 eV Pure GaN Conduction & Valence Bands */}
          <line x1={x0 + 24} y1={topBandY} x2={x0 + w - 24} y2={topBandY} stroke="#7DD3FC" strokeWidth={4} />
          <line x1={x0 + 24} y1={botBandY} x2={x0 + w - 24} y2={botBandY} stroke={V10_COLORS.brass} strokeWidth={4} />
          <DimensionLine x1={x0 + 88} y1={topBandY} x2={x0 + 88} y2={botBandY} label="3.40 eV" side="right" offset={12} startFrame={6} />

          {/* Wandering Electron Drifting Right Into Threading Crack & Dying as Heat */}
          <circle cx={x0 + 180 + p * (w - 242)} cy={topBandY - 14} r={11} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
          <SvgHaloText x={x0 + 180 + p * (w - 242)} y={topBandY - 10} text="e-" fontSize={11} fill="#FFFFFF" />
          <circle cx={x0 + w - 58} cy={topBandY + 24} r={22 + pulse * 8} fill="rgba(217,30,54,0.42)" stroke="#FCA5A5" strokeWidth={2} />
          <SvgHaloText x={x0 + w / 2 + 24} y={botBandY - 38} text="365 nm UV (INVISIBLE) + HEAT LOSS AT CRACKS" fontSize={13} fill="#FFFFFF" />
        </g>
      ) : (
        <g>
          {/* 3 nm InGaN Quantum Well Dip in Conduction & Valence Bands */}
          <path
            d={`M ${x0 + 24} ${topBandY} L ${wellX1} ${topBandY} L ${wellX1} ${topBandY + 72} Q ${wellMid - 34} ${topBandY + 98} ${wellMid} ${topBandY + 78} Q ${wellMid + 34} ${topBandY + 102} ${wellX2} ${topBandY + 72} L ${wellX2} ${topBandY} L ${x0 + w - 24} ${topBandY}`}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={4.2}
          />
          <path
            d={`M ${x0 + 24} ${botBandY} L ${wellX1} ${botBandY} L ${wellX1} ${botBandY - 46} Q ${wellMid} ${botBandY - 62} ${wellX2} ${botBandY - 46} L ${wellX2} ${botBandY} L ${x0 + w - 24} ${botBandY}`}
            fill="none"
            stroke={V10_COLORS.brass}
            strokeWidth={4.2}
          />
          {/* Indium-Rich Localization Pocket Glow */}
          <rect
            x={wellX1 + 4}
            y={topBandY + 72}
            width={wellX2 - wellX1 - 8}
            height={botBandY - topBandY - 120}
            fill="rgba(47,183,255,0.22)"
          />
          {/* Trapped Electron & Hole Recombining Inside Safe Pocket */}
          <circle cx={wellMid - 24} cy={topBandY + 66} r={12} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
          <SvgHaloText x={wellMid - 24} y={topBandY + 70} text="e-" fontSize={11} fill="#FFFFFF" />
          <circle cx={wellMid - 24} cy={botBandY - 64} r={12} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2} />
          <SvgHaloText x={wellMid - 24} y={botBandY - 60} text="+h" fontSize={10} fill="#FFFFFF" />

          {/* Vertical Radiative Drop Arrow -> 450 nm Royal Blue Photon Wave */}
          <ForceVector x1={wellMid - 24} y1={topBandY + 84} x2={wellMid - 24} y2={botBandY - 82} label="" startFrame={8} />
          <DrawOnPath
            d={`M ${wellMid - 6} ${(topBandY + botBandY) / 2} q 12 -18 24 0 t 24 0 t 24 0 t 24 0`}
            startFrame={14}
            durFrames={22}
            weight="hero"
            color="#38BDF8"
          />
          <circle cx={wellMid + 98} cy={(topBandY + botBandY) / 2} r={14 + pulse * 5} fill="rgba(56,189,248,0.45)" stroke="#FFFFFF" strokeWidth={2} />
          <SvgHaloText x={wellMid} y={botBandY + 30} text="3 nm InGaN WELL · 2.75 eV -> 450 nm ROYAL BLUE" fontSize={13} fill="#FFFFFF" />
        </g>
      )}

      {/* Clean Parked Callouts */}
      {!vertical ? (
        !isWell ? (
          <g>
            <SvgLabelPill x={168} y={196} text="PURE GaN = 3.40 eV" subtext="FIRES INVISIBLE 365 nm UV" tone="navy" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={168} y={356} text="10⁸ CRACKS / cm² LEFT" subtext="STILL LETHAL IN GaAs LEDS" tone="crimson" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1112} y={196} text="ELECTRON DRIFTS" subtext="SLAMS INTO THREADING CRACK" tone="crimson" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1112} y={356} text="DIES AS HEAT" subtext="ZERO VISIBLE BLUE PHOTONS" tone="brass" fontSize={15} subFontSize={12} />
          </g>
        ) : (
          <g>
            <SvgLabelPill x={168} y={192} text="3.40 − 0.65 = 2.75 eV" subtext="15–20% INDIUM TUNES BLUE" tone="cyan" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={168} y={356} text="3 nm QUANTUM WELL" subtext="SANDWICHED IN AlGaN WALLS" tone="brass" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1112} y={192} text="INDIUM TIDE POOLS" subtext="TRAPS e- AWAY FROM CRACKS" tone="cyan" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1112} y={356} text="NOV 1993 BREAKTHROUGH" subtext="100× BRIGHTER THAN RIVALS" tone="brass" fontSize={15} subFontSize={12} />
          </g>
        )
      ) : (
        <g>
          <SvgLabelPill
            x={376}
            y={82}
            text={isWell ? "3 nm InGaN WELL -> 2.75 eV BLUE" : "3.40 eV PURE GaN -> UV + CRACK LOSS"}
            subtext={isWell ? "3.40 − 0.65 = 2.75 eV (450 nm)" : "ELECTRONS DIE AT 10⁸ cm⁻² CRACKS"}
            tone={isWell ? "cyan" : "crimson"}
            fontSize={18}
            subFontSize={13}
          />
          <SvgLabelPill
            x={376}
            y={592}
            text={isWell ? "INDIUM POCKETS DODGE DEFECTS" : "NEEDS QUANTUM TRAP TO SHINE"}
            subtext={isWell ? "FIRES PHOTONS BEFORE REACHING CRACKS" : "TIDE-POOL PHYSICS SAVES THE CHIP"}
            tone={isWell ? "brass" : "navy"}
            fontSize={17}
            subFontSize={13}
          />
        </g>
      )}
    </svg>
  );
};

/* ============================================================================
 * 4. PHOSPHOR WHITE SPECTRUM & 10x EFFICIENCY SIMULATOR (Ch06 / Short2)
 *    mode="incandescent_heat":   100 W filament -> >90% infrared waste heat, 16 lm/W
 *    mode="blue_phosphor_white": 10 W 450 nm blue + yellow YAG:Ce -> 1,600 lm (160 lm/W)
 * ============================================================================ */
export const PhosphorWhiteSpectrumSim: React.FC<{
  mode?: "incandescent_heat" | "blue_phosphor_white";
  vertical?: boolean;
}> = ({ mode = "blue_phosphor_white", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [4, Math.min(58, Math.max(24, durationInFrames - 12))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const isLed = mode === "blue_phosphor_white";
  const vb = vertical ? "0 0 860 760" : "0 0 1280 540";

  const gx = vertical ? 78 : 346;
  const gw = vertical ? 600 : 588;
  const gy = vertical ? 190 : 124;
  const gh = vertical ? 286 : 292;
  const baseLine = gy + gh;

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Optical Spectrum Plot Frame */}
      <rect x={gx} y={gy} width={gw} height={gh} rx={8} fill="rgba(10,31,58,0.78)" stroke="rgba(248,250,253,0.52)" strokeWidth={2.2} />

      {/* Visible Spectrum Band (400-700 nm) vs Infrared Heat Waste Zone (>700 nm) */}
      <rect x={gx + gw * 0.68} y={gy + 2} width={gw * 0.32 - 2} height={gh - 4} fill="rgba(217,30,54,0.18)" />
      <line x1={gx + gw * 0.68} y1={gy} x2={gx + gw * 0.68} y2={baseLine} stroke="#FCA5A5" strokeWidth={2} strokeDasharray="6 6" />
      <SvgHaloText x={gx + gw * 0.34} y={gy + 26} text="VISIBLE LIGHT (400–700 nm)" fontSize={13} fill="#FFFFFF" />
      <SvgHaloText x={gx + gw * 0.84} y={gy + 26} text="IR WASTE HEAT" fontSize={12} fill="#FCA5A5" />

      {/* Wavelength Axis Ticks */}
      {[
        [0.14, "450 nm"],
        [0.38, "560 nm"],
        [0.62, "680 nm"],
        [0.86, "1,000 nm"],
      ].map(([frac, lbl], idx) => {
        const tx = gx + gw * (frac as number);
        return (
          <g key={idx}>
            <line x1={tx} y1={baseLine} x2={tx} y2={baseLine + 8} stroke="#FFFFFF" strokeWidth={2} />
            <SvgHaloText x={tx} y={baseLine + 26} text={lbl as string} fontSize={12} fill="rgba(248,250,253,0.9)" />
          </g>
        );
      })}

      {!isLed ? (
        <g>
          {/* Incandescent Blackbody Ramp -> Massive IR Waste Heat Peak */}
          <path
            d={`M ${gx + 16} ${baseLine - 4} Q ${gx + gw * 0.42} ${baseLine - 22} ${gx + gw * 0.68} ${baseLine - 96} Q ${gx + gw * 0.84} ${baseLine - 220 * p} ${gx + gw - 12} ${baseLine - 238 * p} L ${gx + gw - 12} ${baseLine} L ${gx + 16} ${baseLine} Z`}
            fill="rgba(217,30,54,0.36)"
          />
          <DrawOnPath
            d={`M ${gx + 16} ${baseLine - 4} Q ${gx + gw * 0.42} ${baseLine - 22} ${gx + gw * 0.68} ${baseLine - 96} Q ${gx + gw * 0.84} ${baseLine - 220} ${gx + gw - 12} ${baseLine - 238}`}
            startFrame={4}
            durFrames={26}
            weight="hero"
            color="#FF6B6B"
          />
          <SvgHaloText x={gx + gw * 0.78} y={baseLine - 110} text="> 90% HEAT" fontSize={16} fill="#FFFFFF" />
        </g>
      ) : (
        <g>
          {/* Sharp 450 nm Royal Blue Spike + Broad YAG:Ce Yellow-Red Phosphor Hump -> 0% IR Waste! */}
          <path
            d={`M ${gx + 28} ${baseLine} L ${gx + gw * 0.10} ${baseLine - 8} Q ${gx + gw * 0.14} ${baseLine - 246 * p} ${gx + gw * 0.18} ${baseLine - 58 * p} Q ${gx + gw * 0.24} ${baseLine - 34 * p} ${gx + gw * 0.38} ${baseLine - 168 * p} Q ${gx + gw * 0.56} ${baseLine - 126 * p} ${gx + gw * 0.67} ${baseLine - 6} L ${gx + gw * 0.67} ${baseLine} Z`}
            fill="rgba(56,189,248,0.28)"
          />
          {/* Blue 450 nm Spike Curve */}
          <DrawOnPath
            d={`M ${gx + 28} ${baseLine} L ${gx + gw * 0.10} ${baseLine - 8} Q ${gx + gw * 0.14} ${baseLine - 246} ${gx + gw * 0.18} ${baseLine - 58}`}
            startFrame={4}
            durFrames={20}
            weight="hero"
            color="#38BDF8"
          />
          {/* Yellow YAG:Ce Broad Down-Converted Curve */}
          <DrawOnPath
            d={`M ${gx + gw * 0.18} ${baseLine - 58} Q ${gx + gw * 0.24} ${baseLine - 34} ${gx + gw * 0.38} ${baseLine - 168} Q ${gx + gw * 0.56} ${baseLine - 126} ${gx + gw * 0.67} ${baseLine - 6}`}
            startFrame={14}
            durFrames={24}
            weight="hero"
            color={V10_COLORS.brass}
          />
          <SvgHaloText x={gx + gw * 0.15} y={gy + 58} text="450 nm" fontSize={13} fill="#7DD3FC" />
          <SvgHaloText x={gx + gw * 0.42} y={gy + 96} text="YAG:Ce PHOSPHOR" fontSize={13} fill={V10_COLORS.brass} />
        </g>
      )}

      {/* Clean Parked Callouts */}
      {!vertical ? (
        !isLed ? (
          <g>
            <SvgLabelPill x={168} y={196} text="100 W TUNGSTEN COIL" subtext="BURNS > 90% AS IR HEAT" tone="crimson" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={168} y={356} text="ONLY 16 lm/W" subtext="1,600 lm COSTS 100 W" tone="navy" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1112} y={196} text="WASTED SPECTRUM" subtext="PEAKS PAST 1,000 nm IR" tone="crimson" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1112} y={356} text="~1,000 hr LIFESPAN" subtext="FILAMENT EVAPORATES" tone="brass" fontSize={15} subFontSize={12} />
          </g>
        ) : (
          <g>
            <SvgLabelPill x={168} y={192} text="450 nm BLUE SPIKE" subtext="HALF SHOOTS STRAIGHT THROUGH" tone="cyan" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={168} y={356} text="YELLOW PHOSPHOR DUST" subtext="DOWN-CONVERTS TO WARM BAND" tone="brass" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1112} y={192} text="160 lm/W WHITE LED" subtext="10× OVER 16 lm/W FILAMENT" tone="brass" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1112} y={356} text="10 W = 1,600 lm" subtext="ZERO INFRARED HEAT TAIL" tone="navy" fontSize={15} subFontSize={12} />
          </g>
        )
      ) : (
        <g>
          <SvgLabelPill
            x={376}
            y={84}
            text={isLed ? "BLUE SPIKE + YELLOW DUST = WHITE" : "100 W BULB WASTES > 90% AS HEAT"}
            subtext={isLed ? "450 nm + YAG:Ce PHOSPHOR DOME" : "ONLY 16 lm/W IN VISIBLE BAND"}
            tone={isLed ? "cyan" : "crimson"}
            fontSize={18}
            subFontSize={13}
          />
          <SvgLabelPill
            x={376}
            y={592}
            text={isLed ? "10 W LED = 1,600 lm (160 lm/W)" : "100 W FILAMENT = 1,600 lm"}
            subtext={isLed ? "10× EFFICIENCY · COOL TO TOUCH" : "GLOWING SPACE HEATER"}
            tone={isLed ? "brass" : "navy"}
            fontSize={18}
            subFontSize={13}
          />
        </g>
      )}
    </svg>
  );
};
