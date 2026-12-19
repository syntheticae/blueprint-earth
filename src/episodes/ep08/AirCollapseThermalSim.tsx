import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, ForceVectorOverlay, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type AirCollapseMode = "air-vs-water-capacity" | "acoustic-fan-wall";

const ScadaBackdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => (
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
 * Blueprint Earth EP08 Signature Simulator #1:
 *   Mode A ("air-vs-water-capacity"): Live 120 kW/rack air thermal runaway vs 3,500x volumetric heat-capacity gap of liquid.
 *   Mode B ("acoustic-fan-wall"): Cubic fan-power explosion (P ∝ RPM³) hitting 115 dB jet howl and 25% parasitic rack load.
 */
export const AirCollapseThermalSim: React.FC<{
  mode: AirCollapseMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "acoustic-fan-wall") {
    return <AcousticFanWallSim vertical={vertical} />;
  }
  return <AirVsWaterCapacitySim vertical={vertical} />;
};

const AirVsWaterCapacitySim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const rackKw = Math.round(interpolate(p, [0.06, 0.62], [12, 120], { ...CLAMP, easing: Easing.out(Easing.cubic) }));
  const dieTempC = Math.round(interpolate(p, [0.06, 0.68], [52, 98], { ...CLAMP, easing: Easing.out(Easing.cubic) }));
  const throttled = dieTempC >= 85;

  const vw = vertical ? 1080 : 1920;
  const vh = vertical ? 1920 : 1080;
  const x0 = vertical ? 68 : 96;
  const panelW = vertical ? 825 : 1140;
  const topY = vertical ? 610 : 192;
  const panelH = vertical ? 310 : 295;
  const botY = vertical ? 962 : 522;
  const botH = vertical ? 320 : 300;

  return (
    <ScadaBackdrop>
      <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="airHeatFlash" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45" />
            <stop offset="32%" stopColor={EDITORIAL.oxidizedBrass} stopOpacity="0.65" />
            <stop offset="100%" stopColor={EDITORIAL.signalCrimson} stopOpacity="0.92" />
          </linearGradient>
        </defs>

        {/* TOP PANEL: 120 KW AIR-COOLED RACK THERMAL FLASH */}
        <rect
          x={x0}
          y={topY}
          width={panelW}
          height={panelH}
          fill="rgba(200, 30, 30, 0.08)"
          stroke={throttled ? EDITORIAL.signalCrimson : "rgba(244, 241, 234, 0.24)"}
          strokeWidth={2}
        />
        <text
          x={x0 + 20}
          y={topY + 30}
          fill={EDITORIAL.crimsonText}
          fontFamily={FONTS.mono}
          fontSize={vertical ? 14 : 15}
          fontWeight={700}
          letterSpacing={2}
        >
          120 KW AIR RACK // INTAKE AIR FLASH-HEATS BEFORE REACHING REAR GPUS
        </text>

        {/* Rack chassis cross-section with 4 stacked 1,400W GPU sleds (wider chassis in 9:16 so 4 GPU labels never collide) */}
        {(() => {
          const margin = vertical ? 88 : 180;
          const chassisX = x0 + margin;
          const chassisW = panelW - margin * 2;
          const pad = vertical ? 14 : 24;
          const gap = vertical ? 10 : 16;
          const sw = (chassisW - pad * 2 - gap * 3) / 4;
          return (
            <>
              <rect
                x={chassisX}
                y={topY + 56}
                width={chassisW}
                height={panelH - 92}
                fill="url(#airHeatFlash)"
                fillOpacity={interpolate(p, [0.05, 0.65], [0.22, 0.72], CLAMP)}
                stroke="rgba(244, 241, 234, 0.35)"
                strokeWidth={2}
              />
              {[0, 1, 2, 3].map((idx) => {
                const sx = chassisX + pad + idx * (sw + gap);
                const hot = idx >= 2 && throttled;
                return (
                  <g key={`gpu-${idx}`}>
                    <rect
                      x={sx}
                      y={topY + 80}
                      width={sw}
                      height={panelH - 140}
                      fill="rgba(9, 13, 20, 0.90)"
                      stroke={hot ? EDITORIAL.signalCrimson : EDITORIAL.oxidizedBrass}
                      strokeWidth={hot ? 3 : 1.8}
                    />
                    {vertical ? (
                      <>
                        <text
                          x={sx + sw / 2}
                          y={topY + panelH * 0.5 - 12}
                          fill={hot ? EDITORIAL.crimsonText : EDITORIAL.boneWhite}
                          fontFamily={FONTS.condensed}
                          fontSize={22}
                          fontWeight={700}
                          textAnchor="middle"
                        >
                          {hot ? "98°C" : `GPU ${idx + 1}`}
                        </text>
                        <text
                          x={sx + sw / 2}
                          y={topY + panelH * 0.5 + 12}
                          fill={hot ? EDITORIAL.crimsonText : EDITORIAL.oxidizedBrass}
                          fontFamily={FONTS.condensed}
                          fontSize={19}
                          fontWeight={700}
                          textAnchor="middle"
                        >
                          {hot ? "THROTTLE" : "1.4 KW"}
                        </text>
                        <text
                          x={sx + sw / 2}
                          y={topY + panelH * 0.5 + 34}
                          fill={EDITORIAL.mutedStone}
                          fontFamily={FONTS.mono}
                          fontSize={10.5}
                          fontWeight={700}
                          textAnchor="middle"
                        >
                          {idx === 0 ? "18°C IN" : idx === 1 ? "49°C AIR" : idx === 2 ? "74°C HOT" : "92°C OUT"}
                        </text>
                      </>
                    ) : (
                      <>
                        <text
                          x={sx + sw / 2}
                          y={topY + panelH * 0.5 + 2}
                          fill={hot ? EDITORIAL.crimsonText : EDITORIAL.boneWhite}
                          fontFamily={FONTS.condensed}
                          fontSize={24}
                          fontWeight={700}
                          textAnchor="middle"
                        >
                          {hot ? "98°C THROTTLE" : `GPU ${idx + 1} · 1.4KW`}
                        </text>
                        <text
                          x={sx + sw / 2}
                          y={topY + panelH * 0.5 + 24}
                          fill={EDITORIAL.mutedStone}
                          fontFamily={FONTS.mono}
                          fontSize={11}
                          fontWeight={700}
                          textAnchor="middle"
                        >
                          {idx === 0 ? "18°C IN" : idx === 1 ? "49°C AIR" : idx === 2 ? "74°C STARVED" : "92°C EXHAUST"}
                        </text>
                      </>
                    )}
                  </g>
                );
              })}

              {/* Animated cold-to-scorching air streamlines */}
              {[-52, 0, 52].map((dy, idx) => {
                const sy = topY + panelH * 0.54 + dy;
                return (
                  <g key={`air-${idx}`}>
                    <FlowStream d={`M ${x0 + 14} ${sy} L ${chassisX - 2} ${sy}`} color="#3B82F6" width={3.4} speedPxPerFrame={5.5} />
                    <FlowStream d={`M ${chassisX + chassisW + 2} ${sy} L ${x0 + panelW - 14} ${sy}`} color={EDITORIAL.signalCrimson} width={4.2} speedPxPerFrame={7.4} />
                  </g>
                );
              })}
            </>
          );
        })()}

        {/* BOTTOM PANEL: 3,500x VOLUMETRIC HEAT CAPACITY CHASM */}
        <rect
          x={x0}
          y={botY}
          width={panelW}
          height={botH}
          fill="rgba(14, 42, 77, 0.28)"
          stroke="rgba(200, 155, 84, 0.45)"
          strokeWidth={2}
        />
        <text
          x={x0 + 20}
          y={botY + 32}
          fill={EDITORIAL.oxidizedBrass}
          fontFamily={FONTS.mono}
          fontSize={vertical ? 14 : 15}
          fontWeight={700}
          letterSpacing={2}
        >
          VOLUMETRIC HEAT CAPACITY (KJ / M³·K) // WHY AIR CANNOT CARRY 120 KW
        </text>

        {/* Air microscopic sliver bar vs Water full-width bar */}
        <text x={x0 + 24} y={botY + 92} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
          AIR (20°C ATMOSPHERIC)
        </text>
        <text x={x0 + panelW - 24} y={botY + 92} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="end">
          1.2 kJ / m³·K (1×)
        </text>
        <rect x={x0 + 24} y={botY + 104} width={panelW - 48} height={32} fill="rgba(244, 241, 234, 0.08)" />
        <rect x={x0 + 24} y={botY + 104} width={6} height={32} fill={EDITORIAL.signalCrimson} />
        <text x={x0 + 42} y={botY + 125} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
          ◄ 0.03% OF WATER&apos;S THERMAL CAPACITY (BARELY VISIBLE AT TRUE SCALE)
        </text>

        <text x={x0 + 24} y={botY + 186} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
          DEIONIZED WATER / GLYCOL LOOP
        </text>
        <text x={x0 + panelW - 24} y={botY + 186} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="end">
          4,186 kJ / m³·K (3,500×)
        </text>
        <rect x={x0 + 24} y={botY + 198} width={panelW - 48} height={42} fill="rgba(244, 241, 234, 0.08)" />
        <rect
          x={x0 + 24}
          y={botY + 198}
          width={(panelW - 48) * interpolate(p, [0.12, 0.65], [0.06, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) })}
          height={42}
          fill={EDITORIAL.blueprintNavy}
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={2.5}
        />
        <text x={x0 + 42} y={botY + 225} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={22} fontWeight={700} letterSpacing={1.5}>
          3,500× MORE HEAT ABSORBED PER LITER — ZERO SILICON THROTTLING
        </text>
      </svg>

      {/* Telemetry HUD */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 78,
          left: vertical ? 68 : undefined,
          top: vertical ? 364 : 192,
          width: vertical ? undefined : 550,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid ${throttled ? EDITORIAL.signalCrimson : EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "12px 18px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.6, color: EDITORIAL.oxidizedBrass, marginBottom: vertical ? 6 : 12 }}>
          THERMAL TELEMETRY // RACK HEAT FLUX
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "18px 22px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>RACK LOAD DENSITY</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 62, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {rackKw} <span style={{ fontSize: 20, color: EDITORIAL.oxidizedBrass }}>KW</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>WATER VS AIR RATIO</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 62, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95 }}>
              3,500<span style={{ fontSize: 28 }}>×</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>REAR DIE JUNCTION</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 56, fontWeight: 700, color: throttled ? EDITORIAL.crimsonText : EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {dieTempC}<span style={{ fontSize: 22 }}>°C</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>AIR COOLING STATUS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 32 : 44, fontWeight: 700, color: throttled ? EDITORIAL.crimsonText : EDITORIAL.oxidizedBrass, lineHeight: 1.05 }}>
              {throttled ? "THERMAL WALL" : "RAMPING"}
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "THERM 01", title: "10 KW LEGACY ERA", detail: "Raised-floor chilled air easily cooled web servers" },
            { code: "THERM 02", title: "120 KW AI JUMP", detail: "1,400W chips pack 12× heat into one steel frame" },
            { code: "THERM 03", title: "AIR FLASH-HEATS", detail: "1.2 kJ/m³·K air saturates before reaching back chips" },
            { code: "THERM 04", title: "LIQUID IMPERATIVE", detail: "3,500× denser fluid unlocks full silicon clocks" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};

/** Mode B: Cubic Fan-Power Law (P ∝ RPM³) & 115 dB Acoustic Collapse Simulator */
const AcousticFanWallSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const rpmScale = interpolate(p, [0.06, 0.72], [1.0, 2.0], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const fanPowerMult = Math.pow(rpmScale, 3); // 1x -> 8x cubic penalty!
  const acousticDb = Math.round(interpolate(p, [0.06, 0.72], [74, 117], CLAMP));
  const parasiticPct = Math.round(interpolate(p, [0.06, 0.72], [4, 26], CLAMP));
  const bladeRot = (frame * (8 + rpmScale * 14)) % 360;

  const vw = vertical ? 1080 : 1920;
  const vh = vertical ? 1920 : 1080;
  const cx = vertical ? 310 : 450;
  const cy = vertical ? 890 : 510;
  const fanR = vertical ? 165 : 185;

  // Plot cubic power curve P = (RPM/RPM0)^3
  const gx = vertical ? 520 : 810;
  const gy = vertical ? 660 : 250;
  const gw = vertical ? 375 : 480;
  const gh = vertical ? 440 : 490;
  const curvePts = Array.from({ length: 48 }, (_, i) => {
    const u = i / 47;
    const val = Math.pow(1 + u, 3); // 1 .. 8
    const px = gx + 36 + u * (gw - 64);
    const py = gy + gh - 44 - ((val - 1) / 7.5) * (gh - 92);
    return [px, py] as const;
  });
  const activeCount = Math.max(2, Math.round(interpolate(p, [0.06, 0.72], [0.08, 1], CLAMP) * curvePts.length));
  const activePts = curvePts.slice(0, activeCount);
  const lastPt = activePts[activePts.length - 1];

  return (
    <ScadaBackdrop>
      <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", inset: 0 }}>
        {/* Spinning High-Static-Pressure Server Fan Impeller */}
        <circle cx={cx} cy={cy} r={fanR + 18} fill="rgba(14, 42, 77, 0.35)" stroke={EDITORIAL.signalCrimson} strokeWidth={3} strokeDasharray="10 6" />
        <circle cx={cx} cy={cy} r={fanR} fill="rgba(9, 13, 20, 0.92)" stroke={EDITORIAL.boneWhite} strokeOpacity={0.35} strokeWidth={2.5} />
        <g transform={`translate(${cx}, ${cy}) rotate(${bladeRot})`}>
          {[0, 1, 2, 3, 4, 5, 6].map((b) => (
            <path
              key={b}
              d={`M 0 0 Q ${fanR * 0.45} ${-fanR * 0.25} ${fanR * 0.88} ${-fanR * 0.08} L ${fanR * 0.82} ${fanR * 0.16} Q ${fanR * 0.38} ${fanR * 0.12} 0 0 Z`}
              fill={EDITORIAL.blueprintNavy}
              stroke={EDITORIAL.oxidizedBrass}
              strokeWidth={2}
              transform={`rotate(${(b * 360) / 7})`}
            />
          ))}
          <circle cx={0} cy={0} r={34} fill={EDITORIAL.obsidian} stroke={EDITORIAL.oxidizedBrass} strokeWidth={3.5} />
        </g>

        {/* Radiating Acoustic Shockwave Rings (>115 dB Jet Howl) */}
        {[0, 1, 2].map((ring) => {
          const wave = ((frame * 0.03 + ring / 3) % 1);
          const rr = fanR + 24 + wave * 95;
          return (
            <circle
              key={ring}
              cx={cx}
              cy={cy}
              r={rr}
              fill="none"
              stroke={EDITORIAL.signalCrimson}
              strokeWidth={2.4}
              opacity={(1 - wave) * 0.72}
            />
          );
        })}

        <ForceVectorOverlay
          x1={cx - 120}
          y1={cy + fanR + 68}
          x2={cx + 120}
          y2={cy + fanR + 68}
          label="2× RPM = 8× FAN POWER"
          color={EDITORIAL.signalCrimson}
          enterFrame={8}
        />

        {/* Cubic Affinity Law Graph (P ∝ RPM³) */}
        <rect x={gx} y={gy} width={gw} height={gh} fill="rgba(9, 13, 20, 0.90)" stroke="rgba(244, 241, 234, 0.20)" strokeWidth={1.8} />
        <text x={gx + 22} y={gy + 30} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={2}>
          FAN AFFINITY LAW · P ∝ RPM³
        </text>
        {[0.25, 0.5, 0.75].map((r) => (
          <line key={r} x1={gx + 32} y1={gy + 46 + r * (gh - 90)} x2={gx + gw - 24} y2={gy + 46 + r * (gh - 90)} stroke="rgba(244, 241, 234, 0.10)" />
        ))}
        <polyline
          fill="none"
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={4.5}
          strokeLinejoin="round"
          points={activePts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")}
        />
        <circle cx={lastPt[0]} cy={lastPt[1]} r={7} fill={EDITORIAL.signalCrimson} />
        <text x={gx + gw - 26} y={gy + gh - 16} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="end">
          ROTOR SPEED (1.0× → 2.0× RPM)
        </text>
      </svg>

      {/* Right Telemetry Panel */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 72,
          left: vertical ? 68 : undefined,
          top: vertical ? 360 : 250,
          width: vertical ? undefined : 510,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderLeft: `4px solid ${EDITORIAL.signalCrimson}`,
          padding: vertical ? "14px 18px" : "26px 30px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.6, color: EDITORIAL.crimsonText, marginBottom: 10 }}>
          AERODYNAMIC &amp; ACOUSTIC COLLAPSE
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "20px 24px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>FAN POWER MULTIPLIER</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 40 : 62, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {fanPowerMult.toFixed(1)}<span style={{ fontSize: 24 }}>×</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>NOISE FLOOR</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 40 : 62, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {acousticDb} <span style={{ fontSize: 20, color: EDITORIAL.oxidizedBrass }}>dB</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>PARASITIC FAN LOAD</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 54, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {parasiticPct}<span style={{ fontSize: 22 }}>% RACK</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>SPEED RATIO</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {rpmScale.toFixed(2)}<span style={{ fontSize: 22, color: EDITORIAL.mutedStone }}>×</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.signalCrimson}
          steps={[
            { code: "FAN 01", title: "TIGHT 1U FIN STACK", detail: "Forcing airflow through razor-thin gaps spikes static drag" },
            { code: "FAN 02", title: "CUBIC POWER LAW", detail: "Doubling airflow multiplies electrical fan draw 8×" },
            { code: "FAN 03", title: "115+ dB JET SCREECH", detail: "Deafening rotor turbulence vibrates hard drives & optics" },
            { code: "FAN 04", title: "25% WASTED WATTS", detail: "Cooling fans cannibalize power meant for AI compute" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};
