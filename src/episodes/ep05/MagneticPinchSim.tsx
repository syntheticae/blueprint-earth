import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, ForceVectorOverlay, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type PinchSimMode = "capacitor-ring" | "lorentz-pinch" | "maglif-instability" | "direct-recovery";

/**
 * Blueprint Earth Ep05 Signature Physics Simulator:
 * Animated 60-MA Capacitor-Bank Discharge + Lorentz Force JxB Magnetic Pinch + MagLIF + Inductive Recovery.
 * 100% GPU-fast SVG + MechanismSimKit primitives (zero live CSS blur, zero plastic Three.js cylinders).
 */
export const MagneticPinchSim: React.FC<{
  mode: PinchSimMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "capacitor-ring") {
    return <CapacitorRingSim vertical={vertical} />;
  }
  if (mode === "maglif-instability") {
    return <MagLifInstabilitySim vertical={vertical} />;
  }
  if (mode === "direct-recovery") {
    return <DirectRecoverySim vertical={vertical} />;
  }
  return <LorentzPinchSim vertical={vertical} />;
};

const BlueprintSimBackdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: EDITORIAL.obsidian,
      backgroundImage: [
        "radial-gradient(ellipse at 50% 48%, rgba(14, 42, 77, 0.52) 0%, rgba(9, 13, 20, 0.96) 76%)",
        "linear-gradient(rgba(244, 241, 234, 0.035) 1px, transparent 1px)",
        "linear-gradient(90deg, rgba(244, 241, 234, 0.035) 1px, transparent 1px)",
      ].join(", "),
      backgroundSize: "100% 100%, 64px 64px, 64px 64px",
      overflow: "hidden",
    }}
  >
    {children}
  </AbsoluteFill>
);

/** Mode 1: 33-Meter Radial 60-MA Marx Capacitor Bank Discharge & Time-Compression Simulator */
const CapacitorRingSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const chargePct = interpolate(p, [0.02, 0.34], [0, 100], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const triggerRing = interpolate(p, [0.34, 0.56], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const pulseInward = interpolate(p, [0.54, 0.86], [0, 1], { ...CLAMP, easing: Easing.in(Easing.cubic) });
  const coreFlash = interpolate(p, [0.80, 0.90, 1.0], [0, 1, 0.65], CLAMP);

  const currentMA = interpolate(p, [0.56, 0.88], [0, 60], { ...CLAMP, easing: Easing.in(Easing.quad) });
  const powerTW = interpolate(p, [0.62, 0.89], [0.2, 290], { ...CLAMP, easing: Easing.in(Easing.cubic) });

  const cx = vertical ? 486 : 610;
  const cy = vertical ? 970 : 445;
  const rOuter = vertical ? 268 : 292;
  const rSwitch = vertical ? 184 : 198;
  const rInner = vertical ? 62 : 66;

  const spokes = Array.from({ length: 18 }, (_, i) => (i / 18) * Math.PI * 2);

  return (
    <BlueprintSimBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Outer Oil Tank (Marx Banks) & Inner Deionized Water Pulse-Forming Tank */}
        <circle cx={cx} cy={cy} r={rOuter + 30} fill="rgba(14, 42, 77, 0.34)" stroke={EDITORIAL.mutedStone} strokeWidth={2} strokeDasharray="8 6" />
        <circle cx={cx} cy={cy} r={rSwitch} fill="rgba(14, 42, 77, 0.42)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} strokeOpacity={0.75} />
        <circle cx={cx} cy={cy} r={rInner + 34} fill="rgba(9, 13, 20, 0.92)" stroke={EDITORIAL.boneWhite} strokeWidth={2} />

        {/* 18 Radial Marx Capacitor Spokes & Converging FlowStreams */}
        {spokes.map((ang, idx) => {
          const xOut = cx + Math.cos(ang) * rOuter;
          const yOut = cy + Math.sin(ang) * rOuter;
          const xSw = cx + Math.cos(ang) * rSwitch;
          const ySw = cy + Math.sin(ang) * rSwitch;
          const xIn = cx + Math.cos(ang) * rInner;
          const yIn = cy + Math.sin(ang) * rInner;

          const spokeCharged = chargePct > (idx / 18) * 85;
          const activeDischarge = p > 0.48;

          return (
            <g key={idx}>
              {/* Outer Marx Bank Capacitor Block */}
              <line
                x1={xOut}
                y1={yOut}
                x2={xSw}
                y2={ySw}
                stroke={spokeCharged ? EDITORIAL.oxidizedBrass : "rgba(168,164,155,0.28)"}
                strokeWidth={11}
                strokeLinecap="butt"
              />
              {/* Laser-Triggered SF6 Rimfire Switch Node */}
              <circle
                cx={xSw}
                cy={ySw}
                r={triggerRing > 0.15 ? 9 : 6}
                fill={triggerRing > 0.25 ? EDITORIAL.boneWhite : EDITORIAL.blueprintNavy}
                stroke={EDITORIAL.oxidizedBrass}
                strokeWidth={2}
              />
              {/* Radial Water Pulse-Forming Line + Converging MITL Flow */}
              <line x1={xSw} y1={ySw} x2={xIn} y2={yIn} stroke="rgba(244,241,234,0.22)" strokeWidth={3} />
              {activeDischarge && (
                <FlowStream
                  d={`M ${xSw.toFixed(1)} ${ySw.toFixed(1)} L ${xIn.toFixed(1)} ${yIn.toFixed(1)}`}
                  color={pulseInward > 0.65 ? EDITORIAL.boneWhite : EDITORIAL.oxidizedBrass}
                  width={3.8}
                  speedPxPerFrame={4.5 + pulseInward * 6.5}
                  dashArray="14 14"
                  opacity={0.92}
                />
              )}
            </g>
          );
        })}

        {/* Expanding Laser Trigger Sync Wave */}
        {triggerRing > 0 && triggerRing < 1 && (
          <circle
            cx={cx}
            cy={cy}
            r={rSwitch * (0.92 + triggerRing * 0.12)}
            fill="none"
            stroke={EDITORIAL.boneWhite}
            strokeWidth={3}
            strokeOpacity={1 - triggerRing}
          />
        )}

        {/* Collapsing Electromagnetic Wavefront Ring */}
        {pulseInward > 0.02 && (
          <circle
            cx={cx}
            cy={cy}
            r={interpolate(pulseInward, [0, 1], [rSwitch, 18], CLAMP)}
            fill="none"
            stroke={EDITORIAL.boneWhite}
            strokeWidth={4.5}
            strokeOpacity={0.85}
          />
        )}

        {/* Central 3-Meter Vacuum Target Core Flash */}
        <circle cx={cx} cy={cy} r={rInner * 0.56} fill={EDITORIAL.obsidian} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
        <circle
          cx={cx}
          cy={cy}
          r={14 + coreFlash * 38}
          fill={EDITORIAL.boneWhite}
          fillOpacity={0.22 + coreFlash * 0.78}
        />
        <circle cx={cx} cy={cy} r={8 + coreFlash * 10} fill="#FFFFFF" fillOpacity={0.4 + coreFlash * 0.6} />

        {/* Engineering Zone Labels */}
        <text x={cx} y={cy - rOuter - 46} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2.2} textAnchor="middle">
          33-METER OIL MARX RING · 36 CAPACITOR BANKS
        </text>
        <text x={cx} y={cy + rOuter + 58} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={1.8} textAnchor="middle">
          2M LITERS DEIONIZED WATER LINES → 3M VACUUM CORE
        </text>
      </svg>

      {/* Right-Side Live Pulse Compression Telemetry Panel (16:9) or Safe-Rail Upper-Mid Strip (9:16) */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 84,
          left: vertical ? 68 : undefined,
          top: vertical ? 368 : 138,
          width: vertical ? undefined : 620,
          backgroundColor: "rgba(9, 13, 20, 0.88)",
          border: `1px solid rgba(244, 241, 234, 0.18)`,
          borderTop: `3px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "16px 20px" : "26px 30px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass, marginBottom: 10 }}>
          TIME-COMPRESSION TELEMETRY // 10⁹ : 1 SQUEEZE
        </div>
        <div style={{ display: "flex", gap: vertical ? 18 : 28, justifyContent: "space-between", marginBottom: vertical ? 6 : 18 }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>PEAK CURRENT</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 48 : 68, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {currentMA.toFixed(1)} <span style={{ fontSize: vertical ? 24 : 28, color: EDITORIAL.oxidizedBrass }}>MA</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>INSTANT POWER</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 48 : 68, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {Math.round(powerTW)} <span style={{ fontSize: vertical ? 24 : 28, color: EDITORIAL.crimsonText }}>TW</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>MARX CHARGE</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 48 : 68, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {Math.round(chargePct)}<span style={{ fontSize: vertical ? 24 : 28, color: EDITORIAL.oxidizedBrass }}>%</span>
            </div>
          </div>
        </div>

        {/* Live Pulse-Compression Oscilloscope Trace */}
        {!vertical && (
          <svg width="556" height="156" viewBox="0 0 556 156" style={{ display: "block", marginTop: 8 }}>
            <rect x="0" y="0" width="556" height="156" fill="rgba(14, 42, 77, 0.25)" stroke="rgba(244,241,234,0.14)" />
            <line x1="0" y1="128" x2="556" y2="128" stroke="rgba(244,241,234,0.2)" strokeDasharray="4 4" />
            {/* Slow Charge Ramp + Razor 100-ns Terawatt Spike (peaked at y=46 cleanly below y=22 label) */}
            <path
              d="M 16 128 L 320 122 Q 392 120 416 102 L 444 46 L 474 114 L 542 128"
              fill="none"
              stroke={EDITORIAL.oxidizedBrass}
              strokeWidth="3.5"
              strokeDasharray="680"
              strokeDashoffset={interpolate(p, [0.05, 0.92], [680, 0], CLAMP)}
            />
            <text x="18" y="22" fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize="12">
              MINUTES OF WALL TRICKLE (kW)
            </text>
            <text x="540" y="22" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize="12" fontWeight="700" textAnchor="end">
              100 NS SPIKE (290 TW)
            </text>
          </svg>
        )}
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "STAGE 01", title: "OIL MARX CHARGE", detail: "36 capacitor banks trickle-charge slowly over minutes" },
            { code: "STAGE 02", title: "LASER TRIGGER", detail: "UV beams close SF6 rimfire switches to sub-ns sync" },
            { code: "STAGE 03", title: "WATER COMPRESSION", detail: "2M liters of deionized water squeeze pulse width" },
            { code: "STAGE 04", title: "60-MA MITL IMPACT", detail: "Radial vacuum discs slam 100-ns bolt into core" },
          ]}
        />
      )}
    </BlueprintSimBackdrop>
  );
};

/** Mode 2: Animated Lorentz Force J x B Magnetic Pinch Physics Simulator */
const LorentzPinchSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  // Smooth physical implosion curve: stable liner -> accelerating magnetic pinch -> stagnation flash
  const crush = interpolate(p, [0.24, 0.80], [0, 1], { ...CLAMP, easing: Easing.in(Easing.cubic) });
  const flash = interpolate(p, [0.76, 0.87, 1.0], [0, 1, 0.72], CLAMP);

  const cx = vertical ? 475 : 610;
  const topY = vertical ? 665 : 185;
  const botY = vertical ? 1215 : 700;
  const midY = (topY + botY) / 2;

  const rStart = vertical ? 160 : 210;
  const rEnd = 22;
  const rCurr = interpolate(crush, [0, 1], [rStart, rEnd], CLAMP);
  const elecHalfW = vertical ? 195 : 255;

  const elapsedNs = interpolate(p, [0.06, 0.88], [0, 100], CLAMP);
  const currentMA = interpolate(p, [0.08, 0.84], [0, 60], { ...CLAMP, easing: Easing.out(Easing.quad) });
  const velKmS = interpolate(crush, [0, 0.95], [0, 100], CLAMP);
  const tempM = interpolate(p, [0.35, 0.86], [0.01, 100], { ...CLAMP, easing: Easing.in(Easing.cubic) });
  const fluxT = Math.round(interpolate(crush, [0, 1], [20, 10400], { ...CLAMP, easing: Easing.in(Easing.cubic) }));

  // Outer azimuthal B-field rings tighten inward with collapsing liner
  const bRingYs = [topY + 115, midY, botY - 115];

  return (
    <BlueprintSimBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Top & Bottom Coaxial Tungsten/Copper Anode-Cathode Electrodes */}
        <rect x={cx - elecHalfW} y={topY - 54} width={elecHalfW * 2} height={54} rx={4} fill="#182231" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
        <rect x={cx - elecHalfW} y={botY} width={elecHalfW * 2} height={54} rx={4} fill="#182231" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
        <text x={cx} y={topY - 21} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={vertical ? 13 : 15} fontWeight={700} letterSpacing={vertical ? 1.8 : 2.5} textAnchor="middle">
          {vertical ? "UPPER CATHODE // 60 MA AXIAL FEED" : "UPPER COAXIAL CATHODE // 60 MA AXIAL FEED"}
        </text>
        <text x={cx} y={botY + 33} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={vertical ? 13 : 14} fontWeight={700} letterSpacing={vertical ? 1.8 : 2.5} textAnchor="middle">
          LOWER RETURN ANODE // MITL GROUND
        </text>

        {/* Ghost Initial 5mm Liner Outline */}
        <rect
          x={cx - rStart}
          y={topY}
          width={rStart * 2}
          height={botY - topY}
          fill="none"
          stroke="rgba(244, 241, 234, 0.16)"
          strokeWidth={1.8}
          strokeDasharray="6 6"
        />

        {/* Collapsing Cylindrical Beryllium/Plasma Liner Volume */}
        <rect
          x={cx - rCurr}
          y={topY}
          width={rCurr * 2}
          height={botY - topY}
          fill={flash > 0.2 ? "rgba(244, 232, 198, 0.36)" : "rgba(14, 42, 77, 0.55)"}
          stroke={flash > 0.35 ? "#FFFFFF" : EDITORIAL.oxidizedBrass}
          strokeWidth={4}
        />

        {/* Trapped Axial Seed Magnetic Flux Lines Compressing Inside Liner */}
        {[-0.62, -0.31, 0, 0.31, 0.62].map((frac, idx) => {
          const fx = cx + frac * rCurr * 0.85;
          return (
            <line
              key={idx}
              x1={fx}
              y1={topY + 8}
              x2={fx}
              y2={botY - 8}
              stroke={EDITORIAL.boneWhite}
              strokeWidth={1.4 + crush * 1.4}
              strokeOpacity={0.28 + crush * 0.62}
              strokeDasharray="10 6"
            />
          );
        })}

        {/* Incandescent Stagnation Plasma Core Flash at Peak Pinch */}
        {flash > 0.05 && (
          <g opacity={flash}>
            <ellipse cx={cx} cy={midY} rx={16 + flash * 26} ry={(botY - topY) * 0.48} fill="#FFF7DF" fillOpacity={0.85} />
            <ellipse cx={cx} cy={midY} rx={7 + flash * 10} ry={(botY - topY) * 0.45} fill="#FFFFFF" />
            {/* Radial Fusion Neutron Burst Lines */}
            {[0, 35, 70, 110, 145, 180, 215, 250, 290, 325].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const len = 65 + flash * 115;
              return (
                <line
                  key={deg}
                  x1={cx + Math.cos(rad) * 18}
                  y1={midY + Math.sin(rad) * 28}
                  x2={cx + Math.cos(rad) * len}
                  y2={midY + Math.sin(rad) * len * 0.72}
                  stroke={EDITORIAL.oxidizedBrass}
                  strokeWidth={2}
                  strokeDasharray="8 10"
                  strokeOpacity={flash * 0.8}
                />
              );
            })}
          </g>
        )}

        {/* Axial Current J FlowStreams Racing Vertically Down Both Liner Walls */}
        <FlowStream
          d={`M ${(cx - rCurr).toFixed(1)} ${topY} L ${(cx - rCurr).toFixed(1)} ${botY}`}
          color={EDITORIAL.oxidizedBrass}
          width={6}
          speedPxPerFrame={6.5}
          dashArray="20 12"
        />
        <FlowStream
          d={`M ${(cx + rCurr).toFixed(1)} ${topY} L ${(cx + rCurr).toFixed(1)} ${botY}`}
          color={EDITORIAL.oxidizedBrass}
          width={6}
          speedPxPerFrame={6.5}
          dashArray="20 12"
        />
        <text x={cx - rCurr - 22} y={topY + 42} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} textAnchor="end">
          J ↓ (60 MA)
        </text>

        {/* Encircling Azimuthal Magnetic Field B Loops */}
        {bRingYs.map((ry, idx) => {
          const rxRing = rCurr + (vertical ? 52 : 68);
          return (
            <g key={idx} opacity={interpolate(p, [0.10, 0.24], [0, 0.92], CLAMP)}>
              <ellipse
                cx={cx}
                cy={ry}
                rx={rxRing}
                ry={24}
                fill="none"
                stroke={EDITORIAL.boneWhite}
                strokeWidth={2.6}
                strokeDasharray="16 10"
                strokeDashoffset={-frame * 3.2}
              />
              {idx === 1 && (
                <text x={cx + rxRing + 12} y={ry + 6} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={vertical ? 14 : 16} fontWeight={700}>
                  B-FIELD (↻)
                </text>
              )}
            </g>
          );
        })}

        {/* Opposing Inward Lorentz Force J x B Vector Arrows (strictly <= x=900 on 9:16) */}
        <ForceVectorOverlay
          x1={cx - rStart - (vertical ? 68 : 95)}
          y1={midY - 68}
          x2={cx - rCurr - 16}
          y2={midY - 68}
          label="J × B"
          color={EDITORIAL.signalCrimson}
          enterFrame={Math.round(durationInFrames * 0.20)}
        />
        <ForceVectorOverlay
          x1={cx - rStart - (vertical ? 68 : 95)}
          y1={midY + 68}
          x2={cx - rCurr - 16}
          y2={midY + 68}
          label="CRUSH"
          color={EDITORIAL.signalCrimson}
          enterFrame={Math.round(durationInFrames * 0.24)}
        />
        <ForceVectorOverlay
          x1={cx + rStart + (vertical ? 68 : 95)}
          y1={midY - 68}
          x2={cx + rCurr + 16}
          y2={midY - 68}
          label="J × B"
          color={EDITORIAL.signalCrimson}
          enterFrame={Math.round(durationInFrames * 0.20)}
        />
        <ForceVectorOverlay
          x1={cx + rStart + (vertical ? 68 : 95)}
          y1={midY + 68}
          x2={cx + rCurr + 16}
          y2={midY + 68}
          label="100 KM/S"
          color={EDITORIAL.signalCrimson}
          enterFrame={Math.round(durationInFrames * 0.24)}
        />
      </svg>

      {/* Live Physics Telemetry Readout Box (strictly inside 9:16 safe rail [68..905]) */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 84,
          left: vertical ? 68 : undefined,
          top: vertical ? 368 : 148,
          width: vertical ? undefined : 560,
          backgroundColor: "rgba(9, 13, 20, 0.90)",
          border: `1px solid rgba(244, 241, 234, 0.18)`,
          borderLeft: `4px solid ${EDITORIAL.signalCrimson}`,
          padding: vertical ? "16px 20px" : "26px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.crimsonText, marginBottom: 12 }}>
          LORENTZ MAGNETIC PINCH // F = J × B
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "12px 20px" : "20px 28px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>ELAPSED PULSE</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 48 : 62, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {elapsedNs.toFixed(1)} <span style={{ fontSize: 24, color: EDITORIAL.oxidizedBrass }}>NS</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>AXIAL CURRENT J</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 48 : 62, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {currentMA.toFixed(1)} <span style={{ fontSize: 24, color: EDITORIAL.oxidizedBrass }}>MA</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>IMPLOSION SPEED</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 48 : 62, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {Math.round(velKmS)} <span style={{ fontSize: 22, color: EDITORIAL.crimsonText }}>KM/S</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>CORE TEMPERATURE</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 48 : 62, fontWeight: 700, color: flash > 0.3 ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {Math.round(tempM)}M<span style={{ fontSize: 24 }}>°C</span>
            </div>
          </div>
        </div>
        {!vertical && (
          <div style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid rgba(244,241,234,0.14)", display: "flex", justifyContent: "space-between", fontFamily: FONTS.mono, fontSize: 14 }}>
            <span style={{ color: EDITORIAL.mutedStone }}>COMPRESSED SEED FLUX</span>
            <span style={{ color: EDITORIAL.boneWhite, fontWeight: 700 }}>{fluxT.toLocaleString("en-US")} TESLA</span>
          </div>
        )}
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.signalCrimson}
          steps={[
            { code: "STEP 01", title: "AXIAL SURGE J", detail: "60 MA races straight down 5mm beryllium liner" },
            { code: "STEP 02", title: "AZIMUTHAL FIELD B", detail: "Self-generated circular magnetic loops wrap shell" },
            { code: "STEP 03", title: "J × B CRUSH", detail: "Inward Lorentz pressure accelerates liner past Mach 200" },
            { code: "STEP 04", title: "100M°C STAGNATION", detail: "Fuel stalls on axis; D-T fusion ignites in 100 ns" },
          ]}
        />
      )}
    </BlueprintSimBackdrop>
  );
};

/** Mode 3: MagLIF 3-Stage Instability Suppression vs Unmagnetized Rayleigh-Taylor Failure */
const MagLifInstabilitySim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const rippleAmp = interpolate(p, [0.15, 0.85], [4, 46], CLAMP);
  const magCrush = interpolate(p, [0.42, 0.88], [0, 1], { ...CLAMP, easing: Easing.in(Easing.cubic) });
  const laserPulse = interpolate(p, [0.22, 0.44, 0.56], [0, 1, 0], CLAMP);
  const seedOn = interpolate(p, [0.05, 0.22], [0, 1], CLAMP);

  const buildWavyPoints = (baseX: number, side: 1 | -1, yTop: number, yBot: number) => {
    const steps = 96;
    const pts: [number, number][] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = yTop + t * (yBot - yTop);
      const envelope = Math.sin(t * Math.PI);
      const wave =
        (Math.sin(t * Math.PI * 7 + frame * 0.14) * 0.72 +
          Math.sin(t * Math.PI * 13 - frame * 0.09) * 0.28) *
        rippleAmp *
        (0.35 + 0.65 * envelope);
      const x = baseX + side * (78 - p * 30 + wave);
      pts.push([x, y]);
    }
    return pts;
  };

  const leftCx = vertical ? 300 : 480;
  const rightCx = vertical ? 780 : 1380;
  const yTop = vertical ? 590 : 230;
  const yBot = vertical ? 1150 : 730;
  const magR = interpolate(magCrush, [0, 1], [105, 22], CLAMP);

  const leftPts = buildWavyPoints(leftCx, -1, yTop, yBot);
  const rightPts = buildWavyPoints(leftCx, 1, yTop, yBot);
  const leftPath = leftPts.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const rightPath = rightPts.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const plasmaFillPath =
    leftPath +
    " " +
    [...rightPts]
      .reverse()
      .map(([x, y]) => `L ${x.toFixed(1)} ${y.toFixed(1)}`)
      .join(" ") +
    " Z";

  return (
    <BlueprintSimBackdrop>
      <svg width="100%" height="100%" viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"} style={{ position: "absolute", inset: 0 }}>
        {/* Divider */}
        <line x1={vertical ? 540 : 960} y1={yTop - 70} x2={vertical ? 540 : 960} y2={yBot + 70} stroke="rgba(244,241,234,0.18)" strokeDasharray="8 8" strokeWidth={2} />

        {/* LEFT: FAILED UNMAGNETIZED Z-PINCH (SMOOTH FLUID RAYLEIGH-TAYLOR BREAKUP) */}
        <text x={leftCx} y={yTop - 44} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} letterSpacing={2.5} textAnchor="middle">
          PURE Z-PINCH // RAYLEIGH-TAYLOR BREAKUP
        </text>
        <path d={plasmaFillPath} fill="rgba(200, 30, 30, 0.24)" />
        <path d={leftPath} fill="none" stroke={EDITORIAL.signalCrimson} strokeWidth={4.5} strokeLinejoin="round" />
        <path d={rightPath} fill="none" stroke={EDITORIAL.signalCrimson} strokeWidth={4.5} strokeLinejoin="round" />
        <text x={leftCx} y={yBot + 42} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={14} textAnchor="middle">
          SAUSAGE &amp; KINK RIPPLES LEAK CORE HEAT
        </text>

        {/* RIGHT: MAGLIF 3-STAGE STABILIZED IMPLOSION */}
        <text x={rightCx} y={yTop - 44} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} letterSpacing={2.5} textAnchor="middle">
          MAGLIF 3-STAGE // 10,000-TESLA HEAT BOTTLE
        </text>

        {/* External Helmholtz Axial Seed Coils + Crisp Engineering Labels */}
        <g opacity={seedOn}>
          <rect x={rightCx - 165} y={yTop + 25} width={26} height={70} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
          <rect x={rightCx + 139} y={yTop + 25} width={26} height={70} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
          <rect x={rightCx - 165} y={yBot - 95} width={26} height={70} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
          <rect x={rightCx + 139} y={yBot - 95} width={26} height={70} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
          <text x={rightCx - 178} y={yTop + 65} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="end">
            20T COIL
          </text>
          <text x={rightCx + 178} y={yTop + 65} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="start">
            20T COIL
          </text>
          <text x={rightCx - 178} y={yBot - 55} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="end">
            20T COIL
          </text>
          <text x={rightCx + 178} y={yBot - 55} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="start">
            20T COIL
          </text>
        </g>

        {/* Pre-heat Laser Beam Entering Top Window */}
        {laserPulse > 0.02 && (
          <g opacity={laserPulse}>
            <line x1={rightCx} y1={yTop - 95} x2={rightCx} y2={yBot - 40} stroke={EDITORIAL.boneWhite} strokeWidth={10 * laserPulse} strokeOpacity={0.35} />
            <line x1={rightCx} y1={yTop - 95} x2={rightCx} y2={yBot - 40} stroke="#F2EDE4" strokeWidth={3} />
          </g>
        )}

        {/* Smooth Magnetized Liner Collapsing Without Breakup */}
        <rect
          x={rightCx - magR}
          y={yTop}
          width={magR * 2}
          height={yBot - yTop}
          fill={magCrush > 0.65 ? "rgba(242, 237, 228, 0.34)" : "rgba(14, 42, 77, 0.50)"}
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={4}
        />
        {[-0.55, 0, 0.55].map((f, i) => (
          <FlowStream
            key={i}
            d={`M ${(rightCx + f * magR * 0.78).toFixed(1)} ${yBot} L ${(rightCx + f * magR * 0.78).toFixed(1)} ${yTop}`}
            color={EDITORIAL.boneWhite}
            width={2.4}
            speedPxPerFrame={3.6}
            dashArray="12 10"
            opacity={seedOn * 0.85}
          />
        ))}
        <text x={rightCx} y={yBot + 42} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} textAnchor="middle">
          SEED FLUX + LASER PRE-HEAT → STABLE 100M°C CORE
        </text>
      </svg>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "MAGLIF 01", title: "20T SEED COILS", detail: "Helmholtz coils magnetize D-T gas before implosion" },
            { code: "MAGLIF 02", title: "LASER PRE-HEAT", detail: "Multi-kJ pulse heats fuel prior to magnetic crush" },
            { code: "MAGLIF 03", title: "FLUX COMPRESSION", detail: "Liner squeezes trapped field past 10,000 Tesla" },
            { code: "MAGLIF 04", title: "ALPHA TRAPPING", detail: "Fusion heat stays bottled instead of hitting walls" },
          ]}
        />
      )}
    </BlueprintSimBackdrop>
  );
};

/** Mode 4: Next-Gen Solid-State Driver Bricks & Regenerative Direct Electromagnetic Recovery */
const DirectRecoverySim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  // Continuous 2-cycle pulse heartbeat showing repetitive firing (vs 1 shot/day!)
  const cycle = ((frame / Math.max(1, durationInFrames)) * 2.0) % 1.0;
  const firingIn = cycle < 0.45;
  const flash = cycle >= 0.40 && cycle <= 0.56 ? 1 - Math.abs(cycle - 0.48) / 0.08 : 0;
  const rebound = cycle > 0.52;

  const cx = vertical ? 540 : 960;
  const cy = vertical ? 920 : 440;
  const rCore = firingIn
    ? interpolate(cycle, [0, 0.45], [130, 26], CLAMP)
    : interpolate(cycle, [0.45, 0.95], [26, 145], CLAMP);

  const brickAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <BlueprintSimBackdrop>
      <svg width="100%" height="100%" viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"} style={{ position: "absolute", inset: 0 }}>
        {/* 1) Current FlowStreams rendered FIRST, starting cleanly at inner brick terminal face */}
        {brickAngles.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const bx = cx + Math.cos(rad) * 320;
          const by = cy + Math.sin(rad) * 225;
          const tx = bx - Math.cos(rad) * 38;
          const ty = by - Math.sin(rad) * 24;
          const ix = cx + Math.cos(rad) * 160;
          const iy = cy + Math.sin(rad) * 130;
          const dPath = firingIn
            ? `M ${tx.toFixed(1)} ${ty.toFixed(1)} L ${ix.toFixed(1)} ${iy.toFixed(1)}`
            : `M ${ix.toFixed(1)} ${iy.toFixed(1)} L ${tx.toFixed(1)} ${ty.toFixed(1)}`;
          return (
            <FlowStream
              key={`flow-${deg}`}
              d={dPath}
              color={rebound ? EDITORIAL.boneWhite : EDITORIAL.oxidizedBrass}
              width={4.5}
              speedPxPerFrame={5.5}
              dashArray="16 12"
            />
          );
        })}

        {/* 2) Modular Solid-State Semiconductor Driver Bricks Ring rendered ABOVE terminals */}
        {brickAngles.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const bx = cx + Math.cos(rad) * 320;
          const by = cy + Math.sin(rad) * 225;
          return (
            <g key={`brick-${deg}`}>
              <rect
                x={bx - 38}
                y={by - 21}
                width={76}
                height={42}
                rx={4}
                fill={rebound ? EDITORIAL.blueprintNavy : "#141D2B"}
                stroke={rebound ? EDITORIAL.boneWhite : EDITORIAL.oxidizedBrass}
                strokeWidth={2.5}
              />
              <circle cx={bx} cy={by} r={4} fill={rebound ? EDITORIAL.boneWhite : EDITORIAL.oxidizedBrass} opacity={0.8} />
            </g>
          );
        })}

        {/* Pulsing Plasma Core & Expanding Magnetic Recovery Boundary */}
        <circle cx={cx} cy={cy} r={168} fill="none" stroke="rgba(244,241,234,0.22)" strokeWidth={2} strokeDasharray="8 6" />
        <circle
          cx={cx}
          cy={cy}
          r={rCore}
          fill={flash > 0.2 ? "rgba(255, 245, 214, 0.72)" : "rgba(14, 42, 77, 0.55)"}
          stroke={rebound ? EDITORIAL.boneWhite : EDITORIAL.oxidizedBrass}
          strokeWidth={4}
        />

        {rebound && (
          <>
            <ForceVectorOverlay x1={cx - 60} y1={cy} x2={cx - 165} y2={cy} label="INDUCTIVE REBOUND" color={EDITORIAL.boneWhite} enterFrame={0} pulse={false} />
            <ForceVectorOverlay x1={cx + 60} y1={cy} x2={cx + 165} y2={cy} label="RECHARGE COILS" color={EDITORIAL.boneWhite} enterFrame={0} pulse={false} />
          </>
        )}

        <text x={cx} y={cy - 275} fill={rebound ? EDITORIAL.boneWhite : EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={17} fontWeight={700} letterSpacing={3} textAnchor="middle">
          {rebound ? "PHASE 2 // DIRECT ELECTROMAGNETIC RECOVERY (REGENERATIVE BRAKING)" : "PHASE 1 // SOLID-STATE DRIVER BRICKS PULSE COMPRESSION"}
        </text>
      </svg>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "GRID 01", title: "SOLID-STATE BRICKS", detail: "Compact semiconductor switches replace oil & water tanks" },
            { code: "GRID 02", title: "RECYCLABLE CARTRIDGE", detail: "Automated injection replaces manual chamber rebuilds" },
            { code: "GRID 03", title: "MAGNETIC REBOUND", detail: "Expanding plasma pushes back against coils directly" },
            { code: "GRID 04", title: "DIRECT ELECTRICITY", detail: "Inductive recharge skips giant steam turbines" },
          ]}
        />
      )}
    </BlueprintSimBackdrop>
  );
};
