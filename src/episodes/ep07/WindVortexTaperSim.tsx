import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, ForceVectorOverlay, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type WindSimMode = "karman-vortex" | "tmd-counterweight";

const StructuralBackdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: EDITORIAL.obsidian,
      backgroundImage: [
        "radial-gradient(ellipse at 50% 46%, rgba(14, 42, 77, 0.56) 0%, rgba(9, 13, 20, 0.96) 76%)",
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

/**
 * Blueprint Earth EP07 Signature Physics Simulator #1:
 *   Mode A ("karman-vortex"): Animated Kármán Vortex-Shedding Wind-Tunnel Taper Simulator
 *     comparing Blunt Rectangular Box resonance (±3.8m sway) vs Jeddah Tri-Petal Y-Shaped Stepped Taper (-62% lateral load).
 *   Mode B ("tmd-counterweight"): 800-Ton Tuned Mass Damper (TMD) Pendulum Counterweight Simulator
 *     swinging 180° out of phase with 180 km/h upper-troposphere gusts.
 */
export const WindVortexTaperSim: React.FC<{
  mode: WindSimMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "tmd-counterweight") {
    return <TmdCounterweightSim vertical={vertical} />;
  }
  return <KarmanVortexSim vertical={vertical} />;
};

const KarmanVortexSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const windKmh = Math.round(interpolate(p, [0.05, 0.55], [95, 184], { ...CLAMP, easing: Easing.out(Easing.cubic) }));
  const boxSwayM = interpolate(p, [0.08, 0.65], [0.9, 3.8], CLAMP);
  const ySwayM = interpolate(p, [0.08, 0.65], [0.18, 0.42], CLAMP);

  // Live lateral oscillation angles
  const boxOsc = Math.sin(frame * 0.24) * (vertical ? 18 : 22) * interpolate(p, [0.05, 0.5], [0.35, 1], CLAMP);
  const yOsc = Math.sin(frame * 0.31) * (vertical ? 3.5 : 4.2);

  // Geometry coordinates cleanly laid out for both 16:9 (1920x1080) and 9:16 (1080x1920, safe x: 68..905, y: 590..1350)
  const topPanelY = vertical ? 592 : 195;
  const botPanelY = vertical ? 978 : 525;
  const panelH = vertical ? 344 : 300;
  const xStart = vertical ? 68 : 96;
  const xEnd = vertical ? 895 : 1245;
  const objX = vertical ? 285 : 395;

  // Build alternating Kármán vortex street behind blunt box
  const vortexIndices = [0, 1, 2, 3, 4, 5];

  return (
    <StructuralBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* TOP WIND TUNNEL: BLUNT RECTANGULAR TOWER (VIOLENT KÁRMÁN VORTEX RESONANCE) */}
        <rect
          x={xStart}
          y={topPanelY}
          width={xEnd - xStart}
          height={panelH}
          fill="rgba(200, 30, 30, 0.07)"
          stroke="rgba(235, 74, 74, 0.42)"
          strokeWidth={1.8}
        />
        <text
          x={xStart + 18}
          y={topPanelY + 28}
          fill={EDITORIAL.crimsonText}
          fontFamily={FONTS.mono}
          fontSize={vertical ? 14 : 15}
          fontWeight={700}
          letterSpacing={2}
        >
          NAIVE RECTANGULAR BOX // SYNCHRONIZED KÁRMÁN VORTEX RESONANCE
        </text>

        {/* Incoming 180 km/h laminar gusts on left */}
        {[-65, -22, 22, 65].map((dy, idx) => {
          const cy = topPanelY + panelH * 0.54 + dy;
          return (
            <FlowStream
              key={`box-in-${idx}`}
              d={`M ${xStart + 16} ${cy} L ${objX - 48} ${cy}`}
              color={EDITORIAL.boneWhite}
              width={3}
              speedPxPerFrame={5.4}
              dashArray="16 14"
              opacity={0.72}
            />
          );
        })}

        {/* Blunt Rectangular Tower Cross-Section oscillating laterally under vortex lift */}
        <g transform={`translate(0, ${boxOsc.toFixed(1)})`}>
          <rect
            x={objX - 42}
            y={topPanelY + panelH * 0.54 - 44}
            width={84}
            height={88}
            fill={EDITORIAL.blueprintNavy}
            stroke={EDITORIAL.signalCrimson}
            strokeWidth={3.5}
          />
          <text
            x={objX}
            y={topPanelY + panelH * 0.54 + 5}
            fill={EDITORIAL.boneWhite}
            fontFamily={FONTS.mono}
            fontSize={13}
            fontWeight={700}
            textAnchor="middle"
          >
            BOX
          </text>
          {/* Violent alternating lateral whip arrows */}
          <line
            x1={objX}
            y1={topPanelY + panelH * 0.54 - 52}
            x2={objX}
            y2={topPanelY + panelH * 0.54 - 84}
            stroke={EDITORIAL.signalCrimson}
            strokeWidth={3.5}
          />
          <polygon
            points={`${objX},${topPanelY + panelH * 0.54 - 92} ${objX - 8},${topPanelY + panelH * 0.54 - 76} ${objX + 8},${topPanelY + panelH * 0.54 - 76}`}
            fill={EDITORIAL.signalCrimson}
          />
          <line
            x1={objX}
            y1={topPanelY + panelH * 0.54 + 52}
            x2={objX}
            y2={topPanelY + panelH * 0.54 + 84}
            stroke={EDITORIAL.signalCrimson}
            strokeWidth={3.5}
          />
          <polygon
            points={`${objX},${topPanelY + panelH * 0.54 + 92} ${objX - 8},${topPanelY + panelH * 0.54 + 76} ${objX + 8},${topPanelY + panelH * 0.54 + 76}`}
            fill={EDITORIAL.signalCrimson}
          />
        </g>

        {/* Alternating Violent Kármán Vortex Street Shedding Downstream */}
        {vortexIndices.map((idx) => {
          const travel = ((idx / vortexIndices.length) + frame * 0.015) % 1;
          const vx = objX + 68 + travel * (xEnd - objX - 110);
          const sign = idx % 2 === 0 ? -1 : 1;
          const vy = topPanelY + panelH * 0.54 + sign * (36 + travel * 28);
          const r = 18 + travel * 24;
          const spin = (frame * 7 * sign + idx * 55) % 360;
          const op = interpolate(travel, [0, 0.12, 0.85, 1], [0.2, 0.94, 0.78, 0.08], CLAMP);
          return (
            <g key={`vort-${idx}`} transform={`translate(${vx.toFixed(1)}, ${vy.toFixed(1)}) rotate(${spin})`} opacity={op}>
              <circle cx={0} cy={0} r={r} fill="rgba(200, 30, 30, 0.16)" stroke={EDITORIAL.signalCrimson} strokeWidth={2.8} strokeDasharray="14 8" />
              <circle cx={0} cy={0} r={r * 0.52} fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={1.8} strokeDasharray="8 6" />
              <circle cx={0} cy={0} r={4} fill={EDITORIAL.crimsonText} />
            </g>
          );
        })}

        {/* Violent Sinusoidal Vortex Wake Spine */}
        <path
          d={Array.from({ length: 44 }, (_, i) => {
            const u = i / 43;
            const sx = objX + 54 + u * (xEnd - objX - 80);
            const sy = topPanelY + panelH * 0.54 + Math.sin(u * Math.PI * 5 - frame * 0.24) * (24 + u * 34);
            return `${i === 0 ? "M" : "L"} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
          }).join(" ")}
          fill="none"
          stroke={EDITORIAL.crimsonText}
          strokeWidth={2.5}
          strokeOpacity={0.72}
        />

        {/* BOTTOM WIND TUNNEL: JEDDAH TRI-PETAL Y-SHAPED STEPPED TAPER (CONFUSED VORTICES) */}
        <rect
          x={xStart}
          y={botPanelY}
          width={xEnd - xStart}
          height={panelH}
          fill="rgba(14, 42, 77, 0.28)"
          stroke="rgba(200, 155, 84, 0.48)"
          strokeWidth={1.8}
        />
        <text
          x={xStart + 18}
          y={botPanelY + 28}
          fill={EDITORIAL.oxidizedBrass}
          fontFamily={FONTS.mono}
          fontSize={vertical ? 14 : 15}
          fontWeight={700}
          letterSpacing={2}
        >
          JEDDAH TRI-PETAL Y-TAPER // SCRAMBLED VORTEX FREQUENCIES (-62% LOAD)
        </text>

        {/* Smooth deflected streamlines gliding cleanly past tapered Y-wings */}
        {[-76, -38, 0, 38, 76].map((dy, idx) => {
          const cy = botPanelY + panelH * 0.54 + dy;
          const deflect = dy === 0 ? 18 : Math.sign(dy) * 28;
          return (
            <FlowStream
              key={`y-flow-${idx}`}
              d={`M ${xStart + 16} ${cy} Q ${objX - 18} ${cy} ${objX + 24} ${cy + deflect} T ${xEnd - 24} ${cy + deflect * 0.55}`}
              color={EDITORIAL.oxidizedBrass}
              width={3.2}
              speedPxPerFrame={5.0}
              dashArray="18 14"
              opacity={0.78}
            />
          );
        })}

        {/* Stepped Concentric Tri-Petal Y-Shaped Tower Planform (3 Setback Tiers: 0m, 500m, 950m) */}
        <g transform={`translate(${objX}, ${(botPanelY + panelH * 0.54 + yOsc).toFixed(1)})`}>
          {[
            { scale: 1.0, fill: "rgba(14, 42, 77, 0.88)", stroke: EDITORIAL.oxidizedBrass, sw: 2.8 },
            { scale: 0.72, fill: "rgba(28, 68, 114, 0.88)", stroke: EDITORIAL.boneWhite, sw: 2.0 },
            { scale: 0.42, fill: EDITORIAL.oxidizedBrass, stroke: EDITORIAL.boneWhite, sw: 1.5 },
          ].map((tier, tIdx) => {
            const rOuter = 66 * tier.scale;
            const rInner = 19 * tier.scale;
            const pts: string[] = [];
            for (let k = 0; k < 3; k++) {
              const aTip = (-Math.PI / 2) + (k * 2 * Math.PI) / 3;
              const aLeft = aTip - 0.32;
              const aRight = aTip + 0.32;
              const aMid = aTip + Math.PI / 3;
              pts.push(`${(Math.cos(aLeft) * (rOuter * 0.65)).toFixed(1)},${(Math.sin(aLeft) * (rOuter * 0.65)).toFixed(1)}`);
              pts.push(`${(Math.cos(aTip) * rOuter).toFixed(1)},${(Math.sin(aTip) * rOuter).toFixed(1)}`);
              pts.push(`${(Math.cos(aRight) * (rOuter * 0.65)).toFixed(1)},${(Math.sin(aRight) * (rOuter * 0.65)).toFixed(1)}`);
              pts.push(`${(Math.cos(aMid) * rInner).toFixed(1)},${(Math.sin(aMid) * rInner).toFixed(1)}`);
            }
            return (
              <polygon
                key={`petal-${tIdx}`}
                points={pts.join(" ")}
                fill={tier.fill}
                stroke={tier.stroke}
                strokeWidth={tier.sw}
                strokeLinejoin="round"
              />
            );
          })}
          <circle cx={0} cy={0} r={6} fill={EDITORIAL.boneWhite} />
        </g>

        {/* Small incoherent scattered micro-eddies dissipating quickly downstream */}
        {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
          const travel = ((idx / 7) + frame * 0.017) % 1;
          const vx = objX + 78 + travel * (xEnd - objX - 135);
          const vy = botPanelY + panelH * 0.54 + Math.sin(idx * 2.7) * 52;
          const r = 10 - travel * 6;
          return (
            <circle
              key={`micro-${idx}`}
              cx={vx}
              cy={vy}
              r={Math.max(2, r)}
              fill="none"
              stroke={EDITORIAL.boneWhite}
              strokeWidth={1.4}
              strokeDasharray="4 4"
              opacity={Math.max(0.08, 0.55 * (1 - travel))}
            />
          );
        })}
        <text
          x={xEnd - 22}
          y={botPanelY + panelH - 18}
          fill={EDITORIAL.boneWhite}
          fontFamily={FONTS.mono}
          fontSize={13}
          fontWeight={700}
          textAnchor="end"
        >
          STAGGERED SHEDDING · ZERO LOCK-IN RESONANCE
        </text>
      </svg>

      {/* Live Wind-Tunnel Telemetry HUD */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 78,
          left: vertical ? 68 : undefined,
          top: vertical ? 356 : 195,
          width: vertical ? undefined : 550,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "12px 18px" : "26px 30px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.oxidizedBrass, marginBottom: vertical ? 6 : 10 }}>
          BOUNDARY-LAYER WIND TUNNEL // 1,000M
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "6px 14px" : "20px 24px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>PEAK GUST SPEED</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 62, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {windKmh} <span style={{ fontSize: 18, color: EDITORIAL.oxidizedBrass }}>KM/H</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>LATERAL LOAD CUT</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 62, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95 }}>
              -62<span style={{ fontSize: 22 }}>%</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>BLUNT BOX SWAY</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 56, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              ±{boxSwayM.toFixed(1)} <span style={{ fontSize: 18 }}>M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>Y-TAPER SWAY</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              ±{ySwayM.toFixed(2)} <span style={{ fontSize: 18, color: EDITORIAL.mutedStone }}>M</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "AERO 01", title: "180 KM/H JET GUSTS", detail: "Upper-troposphere wind slams slender 1km facade" },
            { code: "AERO 02", title: "VORTEX LOCK-IN", detail: "Blunt corners shed alternating low-pressure eddies" },
            { code: "AERO 03", title: "Y-SHAPED SETBACKS", detail: "3 tapered wings shrink width across 250+ floors" },
            { code: "AERO 04", title: "CONFUSED WIND", detail: "Staggered vortex frequencies cancel lateral resonance" },
          ]}
        />
      )}
    </StructuralBackdrop>
  );
};

/** Mode B: 800-Ton Tuned Mass Damper (TMD) Out-of-Phase Pendulum Counterweight Simulator */
const TmdCounterweightSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  // Building crown sways gently; 800-ton pendulum swings 180° out of phase to counter wind drift
  const dampEngage = interpolate(p, [0.18, 0.58], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const phase = frame * 0.11;
  const crownShift = Math.sin(phase) * interpolate(dampEngage, [0, 1], [34, 8], CLAMP);
  const pendulumAngleRad = -Math.sin(phase) * interpolate(dampEngage, [0, 1], [0.05, 0.24], CLAMP);
  const accelCut = Math.round(interpolate(dampEngage, [0, 1], [0, 81], CLAMP));
  const peakDrift = interpolate(dampEngage, [0, 1], [1.45, 0.28], CLAMP);

  const cx = vertical ? 485 : 640;
  const pivotY = vertical ? 645 : 240;
  const cableLen = vertical ? 310 : 280;
  const bobX = cx + crownShift + Math.sin(pendulumAngleRad) * cableLen;
  const bobY = pivotY + Math.cos(pendulumAngleRad) * cableLen;
  const bobR = vertical ? 82 : 76;

  return (
    <StructuralBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Incoming Lateral Gust Vectors Pushing Crown Right -> Left */}
        <ForceVectorOverlay
          x1={cx - 340}
          y1={pivotY + 120}
          x2={cx - 190}
          y2={pivotY + 120}
          label="180 KM/H GUST"
          color={EDITORIAL.signalCrimson}
          enterFrame={8}
        />

        {/* Upper Megatall Crown Chamber Frame shifting with wind */}
        <g transform={`translate(${crownShift.toFixed(1)}, 0)`}>
          <rect
            x={cx - 210}
            y={pivotY - 22}
            width={420}
            height={cableLen + 175}
            fill="rgba(14, 42, 77, 0.32)"
            stroke={EDITORIAL.boneWhite}
            strokeOpacity={0.38}
            strokeWidth={2.4}
          />
          <line x1={cx - 210} y1={pivotY} x2={cx + 210} y2={pivotY} stroke={EDITORIAL.oxidizedBrass} strokeWidth={6} />
          <text x={cx} y={pivotY - 34} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} textAnchor="middle" letterSpacing={2.2}>
            CROWN MECHANICAL CHAMBER // LEVEL 160+
          </text>

          {/* 4 Heavy Steel Suspension Cables */}
          {[-56, -24, 24, 56].map((dx, i) => (
            <line
              key={i}
              x1={cx + dx}
              y1={pivotY}
              x2={bobX - crownShift + dx * 0.65}
              y2={bobY - bobR * 0.72}
              stroke={EDITORIAL.boneWhite}
              strokeOpacity={0.78}
              strokeWidth={3.2}
            />
          ))}

          {/* Hydraulic Viscous Damper Pistons Absorbing Energy Into Heat */}
          <line
            x1={cx - 195}
            y1={pivotY + cableLen + 105}
            x2={bobX - crownShift - bobR * 0.65}
            y2={bobY + bobR * 0.42}
            stroke={EDITORIAL.crimsonText}
            strokeWidth={9}
            strokeLinecap="round"
          />
          <line
            x1={cx + 195}
            y1={pivotY + cableLen + 105}
            x2={bobX - crownShift + bobR * 0.65}
            y2={bobY + bobR * 0.42}
            stroke={EDITORIAL.crimsonText}
            strokeWidth={9}
            strokeLinecap="round"
          />
          <text
            x={cx}
            y={pivotY + cableLen + 136}
            fill={EDITORIAL.mutedStone}
            fontFamily={FONTS.mono}
            fontSize={13}
            fontWeight={700}
            textAnchor="middle"
          >
            HYDRAULIC VISCOUS PISTONS · KINETIC → HEAT
          </text>

          {/* 800-Ton Forged Steel & Brass Spherical TMD Counterweight */}
          <circle
            cx={bobX - crownShift}
            cy={bobY}
            r={bobR}
            fill={EDITORIAL.blueprintNavy}
            stroke={EDITORIAL.oxidizedBrass}
            strokeWidth={5}
          />
          {[-54, -38, 38, 54].map((dy, idx) => (
            <line
              key={`plate-${idx}`}
              x1={bobX - crownShift - Math.sqrt(Math.max(10, bobR * bobR - dy * dy)) + 6}
              y1={bobY + dy}
              x2={bobX - crownShift + Math.sqrt(Math.max(10, bobR * bobR - dy * dy)) - 6}
              y2={bobY + dy}
              stroke="rgba(200, 155, 84, 0.42)"
              strokeWidth={2}
            />
          ))}
          <text
            x={bobX - crownShift}
            y={bobY - 4}
            fill={EDITORIAL.boneWhite}
            fontFamily={FONTS.condensed}
            fontSize={31}
            fontWeight={700}
            textAnchor="middle"
          >
            800 TONS
          </text>
          <text
            x={bobX - crownShift}
            y={bobY + 19}
            fill={EDITORIAL.oxidizedBrass}
            fontFamily={FONTS.mono}
            fontSize={11.5}
            fontWeight={700}
            textAnchor="middle"
          >
            180° COUNTER-PHASE
          </text>
        </g>

        {/* Live Oscilloscope: Undamped Wind Drift vs TMD-Damped Response */}
        {(() => {
          const gx = vertical ? 80 : 1220;
          const gy = vertical ? 1165 : 515;
          const gw = vertical ? 810 : 610;
          const gh = vertical ? 185 : 230;
          const midY = gy + gh / 2;
          const rawPath = Array.from({ length: 70 }, (_, i) => {
            const u = i / 69;
            const px = gx + 16 + u * (gw - 32);
            const py = midY - Math.sin(u * Math.PI * 6 - frame * 0.14) * (gh * 0.36);
            return `${i === 0 ? "M" : "L"} ${px.toFixed(1)} ${py.toFixed(1)}`;
          }).join(" ");
          const dampPath = Array.from({ length: 70 }, (_, i) => {
            const u = i / 69;
            const px = gx + 16 + u * (gw - 32);
            const py = midY - Math.sin(u * Math.PI * 6 - frame * 0.14) * (gh * 0.36 * (1 - dampEngage * 0.78));
            return `${i === 0 ? "M" : "L"} ${px.toFixed(1)} ${py.toFixed(1)}`;
          }).join(" ");
          return (
            <g>
              <rect x={gx} y={gy} width={gw} height={gh} fill="rgba(9,13,20,0.88)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.5} />
              <line x1={gx + 14} y1={midY} x2={gx + gw - 14} y2={midY} stroke="rgba(244,241,234,0.15)" strokeDasharray="6 6" />
              <path d={rawPath} fill="none" stroke={EDITORIAL.signalCrimson} strokeWidth={2} strokeDasharray="6 5" strokeOpacity={0.62} />
              <path d={dampPath} fill="none" stroke={EDITORIAL.oxidizedBrass} strokeWidth={3.8} />
              <text x={gx + 16} y={gy + 22} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
                SWAY OSCILLOSCOPE · DASHED = UNDAMPED · GOLD = TMD ACTIVE
              </text>
            </g>
          );
        })()}
      </svg>

      {/* TMD Telemetry Card */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 90,
          left: vertical ? 68 : undefined,
          top: vertical ? 364 : 195,
          width: vertical ? undefined : 610,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "14px 20px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.oxidizedBrass, marginBottom: 10 }}>
          TUNED MASS DAMPER // ANTI-RESONANCE PENDULUM
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 16px" : "18px 24px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>COUNTERWEIGHT MASS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              800 <span style={{ fontSize: 20, color: EDITORIAL.oxidizedBrass }}>TONS</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>SWAY ACCELERATION</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 58, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              -{accelCut}<span style={{ fontSize: 24 }}>%</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>CROWN TIP DRIFT</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 42 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              ±{peakDrift.toFixed(2)} <span style={{ fontSize: 20, color: EDITORIAL.mutedStone }}>M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>PHASE OFFSET</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 42 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              180<span style={{ fontSize: 24, color: EDITORIAL.oxidizedBrass }}>°</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "TMD 01", title: "CROWN ACCELERATION", detail: "High-altitude gust pushes spire sideways" },
            { code: "TMD 02", title: "INERTIAL LAG", detail: "800-ton steel pendulum resists moving with frame" },
            { code: "TMD 03", title: "180° COUNTER-SWING", detail: "Pendulum pulls tower back against wind force" },
            { code: "TMD 04", title: "VISCOUS DAMPING", detail: "Hydraulic pistons bleed oscillation safely into heat" },
          ]}
        />
      )}
    </StructuralBackdrop>
  );
};
