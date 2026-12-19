import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, LiveTelemetryWaveform, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type PowerCascadeMode = "500kv-stepdown-cascade" | "nuclear-smr-direct";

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

const NUCLEAR_BASELOAD_MW = [
  940, 942, 941, 943, 940, 942, 944, 941, 942, 940, 943, 941, 942, 943, 940, 942, 941, 944, 942, 941, 943, 942, 940, 942,
];
const INTERMITTENT_RENEWABLE_MW = [
  110, 140, 260, 480, 740, 910, 960, 880, 620, 340, 180, 95, 85, 130, 310, 560, 840, 920, 770, 410, 190, 120, 90, 105,
];

/**
 * Blueprint Earth EP08 Signature v7.2 Simulator #4:
 *   Mode A ("500kv-stepdown-cascade"): Animated 500 kV -> 34.5 kV -> 480 V -> 48 V DC -> 1 V step-down power cascade
 *     visualizing 500,000x current multiplication and the 3-to-4-year 400-ton silicon-steel transformer bottleneck.
 *   Mode B ("nuclear-smr-direct"): Behind-the-meter dedicated nuclear / Small Modular Reactor (SMR) substation
 *     delivering 94% flat 24/7 baseload vs intermittent solar/wind ramps using v7.2 LiveTelemetryWaveform.
 */
export const PowerCascadeSubstationSim: React.FC<{
  mode: PowerCascadeMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "nuclear-smr-direct") {
    return <NuclearSmrDirectSim vertical={vertical} />;
  }
  return <StepDownCascadeSim vertical={vertical} />;
};

const StepDownCascadeSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const stages = [
    { label: "500 kV", role: "TRANSMISSION LINE", detail: "2,000 A · CROSS-COUNTRY", color: "#60A5FA" },
    { label: "34.5 kV", role: "400-TON TRANSFORMER", detail: "3–4 YR STEEL WAITLIST", color: EDITORIAL.signalCrimson },
    { label: "480 V", role: "CAMPUS SWITCHGEAR", detail: "MEGAWATT UPS BUS", color: EDITORIAL.oxidizedBrass },
    { label: "48 V DC", role: "COPPER RACK BUSBAR", detail: "2,500 A / CABINET", color: EDITORIAL.oxidizedBrass },
    { label: "1.0 V", role: "SILICON GPU DIE", detail: "1,000 A / PACKAGE", color: EDITORIAL.boneWhite },
  ];

  const activeStage = Math.min(stages.length - 1, Math.floor(p * stages.length * 1.15));
  const waitMonths = Math.round(interpolate(p, [0.08, 0.65], [14, 44], { ...CLAMP, easing: Easing.out(Easing.cubic) }));

  const vw = vertical ? 1080 : 1920;
  const vh = vertical ? 1920 : 1080;

  return (
    <ScadaBackdrop>
      <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", inset: 0 }}>
        {vertical ? (
          // Vertical stacked cascade strictly respecting SAFE_9X16 (x: 68..895, y: 580..1380)
          stages.map((st, idx) => {
            const sy = 588 + idx * 156;
            const lit = idx <= activeStage;
            return (
              <g key={st.label}>
                <rect
                  x={78}
                  y={sy}
                  width={800}
                  height={118}
                  fill={lit ? "rgba(14, 42, 77, 0.56)" : "rgba(9, 13, 20, 0.85)"}
                  stroke={lit ? st.color : "rgba(244, 241, 234, 0.18)"}
                  strokeWidth={lit ? 3 : 1.5}
                />
                <text x={108} y={sy + 68} fill={st.color} fontFamily={FONTS.condensed} fontSize={54} fontWeight={700}>
                  {st.label}
                </text>
                <text x={320} y={sy + 48} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={15} fontWeight={700} letterSpacing={1.8}>
                  {st.role}
                </text>
                <text x={320} y={sy + 80} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
                  {st.detail}
                </text>
                {idx < stages.length - 1 && (
                  <FlowStream
                    d={`M 478 ${sy + 118} L 478 ${sy + 156}`}
                    color={st.color}
                    width={4 + idx * 1.4}
                    speedPxPerFrame={4.5 + idx * 0.6}
                  />
                )}
              </g>
            );
          })
        ) : (
          // Landscape 5-tier electrical cascade spanning x=84..1836
          stages.map((st, idx) => {
            const boxW = 304;
            const gap = 58;
            const sx = 84 + idx * (boxW + gap);
            const sy = 365;
            const boxH = 385;
            const lit = idx <= activeStage;
            return (
              <g key={st.label}>
                <rect
                  x={sx}
                  y={sy}
                  width={boxW}
                  height={boxH}
                  fill={lit ? "rgba(14, 42, 77, 0.54)" : "rgba(9, 13, 20, 0.86)"}
                  stroke={lit ? st.color : "rgba(244, 241, 234, 0.18)"}
                  strokeWidth={lit ? 3.2 : 1.5}
                />
                <text x={sx + 22} y={sy + 36} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} letterSpacing={2.2}>
                  TIER 0{idx + 1}
                </text>
                <text x={sx + boxW / 2} y={sy + 132} fill={st.color} fontFamily={FONTS.condensed} fontSize={74} fontWeight={700} textAnchor="middle">
                  {st.label}
                </text>
                <line x1={sx + 26} y1={sy + 162} x2={sx + boxW - 26} y2={sy + 162} stroke="rgba(244, 241, 234, 0.18)" />
                <text x={sx + boxW / 2} y={sy + 214} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700} textAnchor="middle">
                  {st.role}
                </text>
                <text x={sx + boxW / 2} y={sy + 248} fill={st.color} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle">
                  {st.detail}
                </text>
                {/* Rising visual current bar showing 500,000x current multiplication */}
                <rect x={sx + 28} y={sy + 284} width={boxW - 56} height={18} fill="rgba(244, 241, 234, 0.10)" />
                <rect
                  x={sx + 28}
                  y={sy + 284}
                  width={(boxW - 56) * ((idx + 1) / stages.length)}
                  height={18}
                  fill={st.color}
                />
                <text x={sx + 28} y={sy + 324} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
                  CURRENT DENSITY SCALING →
                </text>
                {idx < stages.length - 1 && (
                  <FlowStream
                    d={`M ${sx + boxW} ${sy + 190} L ${sx + boxW + gap} ${sy + 190}`}
                    color={st.color}
                    width={4 + idx * 1.8}
                    speedPxPerFrame={4.2 + idx * 0.8}
                  />
                )}
              </g>
            );
          })
        )}
      </svg>

      {/* Top Bottleneck Telemetry Strip */}
      <div
        style={{
          position: "absolute",
          left: vertical ? 68 : 84,
          right: vertical ? 175 : 84,
          top: vertical ? 356 : 184,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderLeft: `4px solid ${EDITORIAL.signalCrimson}`,
          padding: vertical ? "12px 18px" : "20px 30px",
          display: "grid",
          gridTemplateColumns: vertical ? "1fr 1fr" : "1.5fr 1fr 1fr 1fr",
          gap: vertical ? "8px 14px" : "12px 24px",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 700, letterSpacing: 2.6, color: EDITORIAL.crimsonText }}>
            500,000× VOLTAGE STEP-DOWN CASCADE
          </div>
          <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 28 : 40, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 1.0 }}>
            400-TON TRANSFORMER BOTTLENECK
          </div>
        </div>
        <div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: EDITORIAL.mutedStone }}>FACTORY LEAD TIME</div>
          <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 34 : 50, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
            {waitMonths} <span style={{ fontSize: 18 }}>MOS</span>
          </div>
        </div>
        {!vertical && (
          <>
            <div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: EDITORIAL.mutedStone }}>CORE MATERIAL</div>
              <div style={{ fontFamily: FONTS.condensed, fontSize: 38, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 1.0 }}>
                GOES SILICON STEEL
              </div>
            </div>
            <div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: EDITORIAL.mutedStone }}>GRID QUEUE WAIT</div>
              <div style={{ fontFamily: FONTS.condensed, fontSize: 50, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
                5–7 <span style={{ fontSize: 18, color: EDITORIAL.oxidizedBrass }}>YRS</span>
              </div>
            </div>
          </>
        )}
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "HV 01", title: "500 KV BACKBONE", detail: "High voltage minimizes I²R loss over hundreds of miles" },
            { code: "HV 02", title: "400-TON STEP-DOWN", detail: "Rare grain-oriented steel coils face 3–4 yr waitlists" },
            { code: "HV 03", title: "CAMPUS MEDIUM-V", detail: "34.5 kV switchgear feeds dozens of 25 MW data halls" },
            { code: "HV 04", title: "1V SILICON ENDPOINT", detail: "Current explodes 500,000× by the time it hits silicon" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};

/** Mode B: Behind-the-Meter Dedicated Nuclear / SMR Substation vs Intermittent Grid Waveform */
const NuclearSmrDirectSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);
  const nuclearCap = Math.round(interpolate(p, [0.06, 0.55], [72, 94], CLAMP));

  return (
    <ScadaBackdrop>
      {/* v7.2 LiveTelemetryWaveform Dual Baseload vs Intermittent Comparison */}
      <div
        style={{
          position: "absolute",
          left: vertical ? 68 : 88,
          top: vertical ? 580 : 190,
          display: "flex",
          flexDirection: "column",
          gap: vertical ? 18 : 24,
        }}
      >
        <LiveTelemetryWaveform
          title="BEHIND-THE-METER NUCLEAR / SMR SUBSTATION (94% BASELOAD)"
          unit="MW"
          samples={NUCLEAR_BASELOAD_MW}
          threshold={999}
          accentColor={EDITORIAL.oxidizedBrass}
          width={vertical ? 820 : 1060}
          height={vertical ? 210 : 280}
          enterFrame={4}
        />
        <LiveTelemetryWaveform
          title="INTERMITTENT WIND + SOLAR WITHOUT MULTI-DAY STORAGE"
          unit="MW"
          samples={INTERMITTENT_RENEWABLE_MW}
          threshold={900}
          thresholdLabel="AI 95% UTILIZATION FLOOR"
          accentColor="#60A5FA"
          width={vertical ? 820 : 1060}
          height={vertical ? 210 : 280}
          enterFrame={16}
        />
      </div>

      {/* Right Architecture Diagram & Telemetry Card */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 82,
          left: vertical ? 68 : undefined,
          top: vertical ? 356 : 190,
          width: vertical ? undefined : 620,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "12px 18px" : "26px 30px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.6, color: EDITORIAL.oxidizedBrass, marginBottom: vertical ? 6 : 12 }}>
          DEDICATED ZERO-CARBON BASELOAD // 2024–2030
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "20px 24px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>NUCLEAR CAPACITY FACTOR</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 40 : 62, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {nuclearCap}<span style={{ fontSize: 24 }}>%</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>AI CLUSTER UTILIZATION</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 40 : 62, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              95<span style={{ fontSize: 24, color: EDITORIAL.mutedStone }}>%</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>SMR MODULE OUTPUT</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 52, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              300 <span style={{ fontSize: 18, color: EDITORIAL.oxidizedBrass }}>MW</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>DIRECT CARBON</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 52, fontWeight: 700, color: "#60A5FA", lineHeight: 0.95 }}>
              ZERO
            </div>
          </div>
        </div>
        {!vertical && (
          <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid rgba(244, 241, 234, 0.14)", fontFamily: FONTS.body, fontSize: 18, color: EDITORIAL.paperWarm, lineHeight: 1.4 }}>
            Wiring dedicated nuclear &amp; modular reactors directly onto private 500 kV campus busbars bypasses decade-long interstate transmission delays.
          </div>
        )}
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "NUC 01", title: "95% FLAT-OUT LOAD", detail: "AI clusters train 24/7 with zero night-time demand drop" },
            { code: "NUC 02", title: "REACTOR RESTARTS", detail: "2024–2026 pacts revive shuttered gigawatt nuclear units" },
            { code: "NUC 03", title: "FACTORY SMRS", detail: "300 MW modular cores scale right beside AI data halls" },
            { code: "NUC 04", title: "BEHIND-THE-METER", detail: "Direct tie-lines deliver clean baseload straight to busbars" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};
