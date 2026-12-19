import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, LiveTelemetryWaveform, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type GridHammerMode = "allreduce-grid-hammer" | "copper-busbar-1000a";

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

// Deterministic SCADA waveform samples showing 100,000-GPU synchronized All-Reduce +500 MW / 20 ms spikes!
const RAW_MW_SPIKE_SAMPLES = [
  420, 425, 422, 418, 424, 928, 940, 932, 926, 412, 405, 416, 422, 935, 948, 938, 925, 410, 408, 420, 942, 952, 930, 415, 418, 938, 945, 936,
];
const BUFFERED_MW_SAMPLES = [
  610, 616, 622, 628, 635, 678, 694, 690, 682, 650, 634, 628, 632, 675, 692, 688, 676, 646, 632, 634, 680, 695, 684, 648, 638, 676, 690, 682,
];

/**
 * Blueprint Earth EP08 Signature v7.2 Simulator #3:
 *   Mode A ("allreduce-grid-hammer"): Live SCADA LiveTelemetryWaveform oscilloscope showing 100,000 synchronized GPUs
 *     slamming +500 MW in 20 ms (dragging 60.00 Hz grid frequency toward 59.4 Hz relay trip) + spinning steel flywheel buffer!
 *   Mode B ("copper-busbar-1000a"): 48V DC solid copper rack busbar stepping down to 1.0V @ 1,000A per GPU die, proving
 *     P = I²R resistive heat loss savings (16× lower distribution losses vs legacy 12V rails).
 */
export const GridHammerOscilloscopeSim: React.FC<{
  mode: GridHammerMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "copper-busbar-1000a") {
    return <CopperBusbarSim vertical={vertical} />;
  }
  return <AllReduceGridHammerSim vertical={vertical} />;
};

const AllReduceGridHammerSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const rotorDeg = (frame * 19) % 360;
  const spikeActive = Math.sin(frame * 0.24) > 0.15;
  const rawGridHz = p > 0.46 ? 59.46 : spikeActive ? 59.46 : 60.01;
  // Sync flywheel damping cleanly with GRID 04 (p > 0.74) so GRID 03 FREQUENCY SAG displays 59.46 Hz in red!
  const flywheelActive = p > 0.74;
  const displayHz = flywheelActive ? 59.97 : rawGridHz;

  const vw = vertical ? 1080 : 1920;
  const vh = vertical ? 1920 : 1080;

  return (
    <ScadaBackdrop>
      {/* Left/Upper Live v7.2 SCADA Oscilloscope Waveforms */}
      <div
        style={{
          position: "absolute",
          left: vertical ? 68 : 88,
          top: vertical ? 580 : 188,
          display: "flex",
          flexDirection: "column",
          gap: vertical ? 18 : 24,
        }}
      >
        <LiveTelemetryWaveform
          title="UNFILTERED ALL-REDUCE CAMPUS LOAD (+500MW / 20MS)"
          unit="MW"
          samples={RAW_MW_SPIKE_SAMPLES}
          threshold={850}
          thresholdLabel="59.4 HZ RELAY TRIP ZONE"
          accentColor={EDITORIAL.signalCrimson}
          width={vertical ? 820 : 1040}
          height={vertical ? 210 : 285}
          enterFrame={4}
        />
        <LiveTelemetryWaveform
          title="FLYWHEEL + SUPERCAP BUFFERED UTILITY TIE-LINE"
          unit="MW"
          samples={BUFFERED_MW_SAMPLES}
          threshold={850}
          thresholdLabel="UTILITY RAMP LIMIT"
          accentColor={EDITORIAL.oxidizedBrass}
          width={vertical ? 820 : 1040}
          height={vertical ? 210 : 285}
          enterFrame={18}
        />
      </div>

      {/* Right: Spinning Steel Kinetic Flywheel + Utility Frequency Meter */}
      <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {(() => {
          const fx = vertical ? 230 : 1325;
          const fy = vertical ? 1226 : 610;
          const fr = vertical ? 88 : 104;
          const txtX = fx + fr + 28;
          return (
            <g>
              <rect
                x={vertical ? 68 : 1190}
                y={vertical ? 1055 : 420}
                width={vertical ? 820 : 645}
                height={vertical ? 295 : 370}
                fill="rgba(9, 13, 20, 0.90)"
                stroke={flywheelActive ? EDITORIAL.oxidizedBrass : "rgba(244, 241, 234, 0.20)"}
                strokeWidth={2}
              />
              <text
                x={vertical ? 90 : 1218}
                y={vertical ? 1084 : 454}
                fill={EDITORIAL.oxidizedBrass}
                fontFamily={FONTS.mono}
                fontSize={13}
                fontWeight={700}
                letterSpacing={2.2}
              >
                KINETIC FLYWHEEL + SUPERCAP SHOCK ABSORBER
              </text>
              {/* Spinning Machined Steel Rotor */}
              <circle cx={fx} cy={fy} r={fr + 12} fill="rgba(14, 42, 77, 0.45)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={3} strokeDasharray="12 8" />
              <g transform={`translate(${fx}, ${fy}) rotate(${rotorDeg})`}>
                <circle cx={0} cy={0} r={fr} fill="rgba(26, 38, 58, 0.95)" stroke={EDITORIAL.boneWhite} strokeWidth={3} />
                {[0, 60, 120, 180, 240, 300].map((ang) => (
                  <line
                    key={ang}
                    x1={0}
                    y1={0}
                    x2={Math.cos((ang * Math.PI) / 180) * (fr - 10)}
                    y2={Math.sin((ang * Math.PI) / 180) * (fr - 10)}
                    stroke={EDITORIAL.oxidizedBrass}
                    strokeWidth={4}
                  />
                ))}
                <circle cx={0} cy={0} r={22} fill={EDITORIAL.obsidian} stroke={EDITORIAL.oxidizedBrass} strokeWidth={3} />
              </g>
              {/* Bidirectional Kinetic Energy Injection Stream */}
              <FlowStream
                d={`M ${fx + fr + 20} ${fy - 22} L ${vertical ? 855 : 1810} ${fy - 22}`}
                color={EDITORIAL.oxidizedBrass}
                width={4.5}
                speedPxPerFrame={6.0}
              />
              <text x={txtX} y={fy + 14} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700}>
                20 MS RIDE-THROUGH
              </text>
              <text x={txtX} y={fy + 40} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
                ABSORBS STEP SURGES BEFORE
              </text>
              <text x={txtX} y={fy + 58} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
                STEAM TURBINES EVEN REACT
              </text>
            </g>
          );
        })()}
      </svg>

      {/* Top-Right SCADA Frequency HUD */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 85,
          left: vertical ? 68 : undefined,
          top: vertical ? 356 : 188,
          width: vertical ? undefined : 645,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid ${displayHz < 59.7 ? EDITORIAL.signalCrimson : EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "12px 18px" : "22px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.6, color: EDITORIAL.oxidizedBrass, marginBottom: vertical ? 6 : 10 }}>
          GRID FREQUENCY &amp; RAMP TELEMETRY
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: vertical ? "6px 10px" : "12px 18px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: EDITORIAL.mutedStone }}>LOAD STEP</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 34 : 50, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95 }}>
              +500 <span style={{ fontSize: 17 }}>MW</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: EDITORIAL.mutedStone }}>RISE TIME</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 34 : 50, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              20 <span style={{ fontSize: 17, color: EDITORIAL.oxidizedBrass }}>MS</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: EDITORIAL.mutedStone }}>GRID FREQ</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 34 : 50, fontWeight: 700, color: displayHz < 59.7 ? EDITORIAL.crimsonText : EDITORIAL.oxidizedBrass, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {displayHz.toFixed(2)} <span style={{ fontSize: 16 }}>HZ</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.signalCrimson}
          steps={[
            { code: "GRID 01", title: "100,000-GPU LOCKSTEP", detail: "Training matrix math pauses together at All-Reduce sync" },
            { code: "GRID 02", title: "+500MW IN 20MS", detail: "Cluster snaps back to peak power faster than a blink" },
            { code: "GRID 03", title: "FREQUENCY SAG", detail: "Grid drags toward 59.4 Hz before utility turbines react" },
            { code: "GRID 04", title: "KINETIC DAMPING", detail: "Flywheels + supercaps flatten shocks onto smooth ramp" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};

/** Mode B: 48V Solid Copper Busbar -> 1V @ 1,000A Point-of-Load Ohmic Physics (P = I²R) */
const CopperBusbarSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);
  const amps = Math.round(interpolate(p, [0.08, 0.65], [180, 1080], { ...CLAMP, easing: Easing.out(Easing.cubic) }));

  const vw = vertical ? 1080 : 1920;
  const vh = vertical ? 1920 : 1080;
  const x0 = vertical ? 68 : 96;
  const wTotal = vertical ? 820 : 1140;
  const yTop = vertical ? 600 : 210;
  const yBot = vertical ? 965 : 535;
  const boxH = vertical ? 310 : 285;

  return (
    <ScadaBackdrop>
      <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", inset: 0 }}>
        {/* TOP: LEGACY 12V RAIL (16x HIGHER I²R HEAT LOSS!) */}
        <rect x={x0} y={yTop} width={wTotal} height={boxH} fill="rgba(200, 30, 30, 0.08)" stroke="rgba(235, 74, 74, 0.45)" strokeWidth={2} />
        <text x={x0 + 20} y={yTop + 30} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
          LEGACY 12V RACK RAIL // 4× CURRENT = 16× COPPER HEAT LOSS (P = I²R)
        </text>
        <rect x={x0 + 36} y={yTop + 82} width={wTotal - 72} height={58} fill="rgba(180, 74, 48, 0.35)" stroke={EDITORIAL.signalCrimson} strokeWidth={2.5} />
        <FlowStream d={`M ${x0 + 48} ${yTop + 111} L ${x0 + wTotal - 48} ${yTop + 111}`} color={EDITORIAL.signalCrimson} width={9} speedPxPerFrame={6.4} />
        <text x={x0 + 36} y={yTop + 178} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={36} fontWeight={700}>
          10,000 AMPS ACROSS CABINET = MASSIVE OHMIC HEAT WASTE
        </text>
        <text x={x0 + 36} y={yTop + 210} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
          DISTRIBUTION COPPER LOSSES EAT ~8% OF RACK POWER BEFORE SILICON EVEN COMPUTES
        </text>

        {/* BOTTOM: 48V SOLID COPPER BUSBAR -> VERTICAL BACKSIDE 1V / 1,000A VRM */}
        <rect x={x0} y={yBot} width={wTotal} height={boxH} fill="rgba(14, 42, 77, 0.30)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
        <text x={x0 + 20} y={yBot + 30} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
          48V SOLID COPPER BUSBAR → VERTICAL 1V / 1,000A POINT-OF-LOAD (-93% DISTRIBUTION LOSS)
        </text>

        {/* 3-stage architecture boxes */}
        {[
          { x: x0 + 36, w: wTotal * 0.27, title: "48V BUSBAR", sub: "2,500A RACK · 16× LESS I²R", accent: EDITORIAL.oxidizedBrass },
          { x: x0 + wTotal * 0.36, w: wTotal * 0.27, title: "VERTICAL VRM", sub: "48V → 1.0V STEP-DOWN", accent: "#60A5FA" },
          { x: x0 + wTotal * 0.69, w: wTotal * 0.27, title: "1,000A GPU DIE", sub: "MILLIMETERS OF COPPER", accent: EDITORIAL.boneWhite },
        ].map((st, idx) => (
          <g key={st.title}>
            <rect x={st.x} y={yBot + 72} width={st.w} height={162} fill="rgba(9, 13, 20, 0.90)" stroke={st.accent} strokeWidth={2.5} />
            <text x={st.x + st.w / 2} y={yBot + 138} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={vertical ? 28 : 36} fontWeight={700} textAnchor="middle">
              {st.title}
            </text>
            <text x={st.x + st.w / 2} y={yBot + 174} fill={st.accent} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
              {st.sub}
            </text>
            {idx < 2 && (
              <FlowStream
                d={`M ${st.x + st.w} ${yBot + 153} L ${st.x + st.w + wTotal * 0.06} ${yBot + 153}`}
                color={EDITORIAL.oxidizedBrass}
                width={5}
                speedPxPerFrame={5.0}
              />
            )}
          </g>
        ))}
      </svg>

      {/* Right Ohmic Physics Card */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 74,
          left: vertical ? 68 : undefined,
          top: vertical ? 356 : 210,
          width: vertical ? undefined : 545,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "12px 18px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.6, color: EDITORIAL.oxidizedBrass, marginBottom: vertical ? 6 : 12 }}>
          SILICON POWER DELIVERY // OHM&apos;S LAW
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "18px 22px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>PER-CHIP CURRENT</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {amps.toLocaleString("en-US")} <span style={{ fontSize: 20, color: EDITORIAL.oxidizedBrass }}>A</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>CORE VOLTAGE</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: "#60A5FA", lineHeight: 0.95 }}>
              0.9<span style={{ fontSize: 22 }}>V</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>48V VS 12V LOSS CUT</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95 }}>
              16<span style={{ fontSize: 22 }}>× LESS</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>ANALOGY</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 30 : 42, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 1.05 }}>
              ARC WELDER
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "OHM 01", title: "1V / 1,000A SILICON", detail: "Modern GPUs pull arc-welder current onto one substrate" },
            { code: "OHM 02", title: "P = I²R CLIFF", detail: "Every milliohm of PCB trace boils off dozens of watts" },
            { code: "OHM 03", title: "48V COPPER BUSBARS", detail: "Quadrupling rack voltage cuts distribution heat 16×" },
            { code: "OHM 04", title: "VERTICAL DELIVERY", detail: "VRMs mount directly underneath the die to shorten copper" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};
