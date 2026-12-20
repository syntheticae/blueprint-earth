import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import {
  FlowStream,
  ForceVectorOverlay,
  LiveTelemetryWaveform,
  StepMechanismStage,
  ThermalGradientTube,
} from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type ThermalLifeboatMode = "480km-chilled-radiator" | "plus50pa-fire-airlock";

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

const UNCOOLED_TEMP_SAMPLES = [
  24, 26, 29, 32, 35, 38, 41, 44, 47, 49, 51, 52.5, 53.8, 54.4, 55.1, 55.6, 56.0, 56.2,
];
const COOLED_TEMP_SAMPLES = [
  24, 24.6, 25.1, 25.4, 25.8, 26.0, 25.6, 25.2, 25.0, 24.9, 25.1, 25.3, 25.0, 24.8, 25.1, 25.0, 24.9, 25.0,
];
const PLUS50PA_SAMPLES = [
  50.0, 50.4, 50.2, 51.0, 52.4, 53.8, 52.2, 51.4, 50.8, 51.6, 52.8, 53.4, 51.8, 51.2, 50.9, 51.5, 52.0, 51.4,
];

/**
 * Blueprint Earth EP09 Signature v7.3 Simulator #4:
 *   Mode A ("480km-chilled-radiator"): Uses v7.2/v7.3 ThermalGradientTube (userSpaceOnUse) + LiveTelemetryWaveform
 *     showing 480 km of bare 400mm steel cooling pipes carrying 3°C coastal chiller water stripping 250 MW of rail heat.
 *   Mode B ("plus50pa-fire-airlock"): Animated 3-bore pneumatic lifeboat cross-section + LiveTelemetryWaveform proving
 *     how the +50 Pa central Service Tunnel blasts clean air outward through 375m blast doors (0 fatalities in 1996/2008).
 */
export const ThermalLifeboatScadaSim: React.FC<{
  mode: ThermalLifeboatMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "plus50pa-fire-airlock") {
    return <Plus50PaFireAirlockSim vertical={vertical} />;
  }
  return <ChilledWaterRadiatorSim vertical={vertical} />;
};

const ChilledWaterRadiatorSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const strippedMw = Math.round(interpolate(p, [0.06, 0.65], [64, 250], { ...CLAMP, easing: Easing.out(Easing.cubic) }));
  const airTempC = interpolate(p, [0.08, 0.65], [46.5, 25.2], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  const stageW = vertical ? 836 : 1140;
  const leftX = vertical ? 68 : 78;
  const topY = vertical ? 575 : 210;
  const pipeSvgH = vertical ? 315 : 320;

  return (
    <ScadaBackdrop>
      {/* Upper Stage: 480km Bare Steel 400mm Chilled-Water Radiator Loop (ThermalGradientTube) */}
      <svg
        width={stageW}
        height={pipeSvgH}
        viewBox={`0 0 ${stageW} ${pipeSvgH}`}
        style={{
          position: "absolute",
          left: leftX,
          top: topY,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.22)",
        }}
      >
        <text x={24} y={32} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={vertical ? 12 : 13} fontWeight={700} letterSpacing={vertical ? 1.3 : 2}>
          {vertical ? "480 KM BARE 400MM STEEL RADIATOR PIPES // 3°C LOOP" : "480 KM BARE 400MM STEEL RADIATOR PIPES // SHAKESPEARE CLIFF & SANGATTE CHILLERS"}
        </text>

        {/* Left Coastal Chiller Plant Box */}
        <rect x={24} y={64} width={174} height={212} fill="rgba(14, 42, 77, 0.58)" stroke="#60A5FA" strokeWidth={2.5} />
        <text x={111} y={102} fill="#93C5FD" fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
          COASTAL PLANT
        </text>
        <text x={111} y={136} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={36} fontWeight={700} textAnchor="middle">
          3°C OUT
        </text>
        <text x={111} y={168} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
          28°C RETURN
        </text>
        <text x={111} y={248} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={10} fontWeight={700} textAnchor="middle">
          REFRIGERATION LOOP
        </text>

        {/* Insulated Seabed Chalk Rock Tunnel Envelope */}
        <rect x={230} y={64} width={stageW - 256} height={212} fill="rgba(200, 30, 30, 0.08)" stroke="rgba(244, 241, 234, 0.24)" strokeWidth={2} />
        <text x={252} y={92} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
          SEALED CHALK BORE · 250 MW TRACTION &amp; BRAKING HEAT LOAD
        </text>

        {/* Top & Bottom 400mm Bare Steel ThermalGradientTubes (Guaranteed userSpaceOnUse!) */}
        <ThermalGradientTube
          id="ep09-chiller-supply-top"
          d={`M 198 124 L ${stageW - 60} 124`}
          coldColor="#3B82F6"
          hotColor={EDITORIAL.oxidizedBrass}
          pipeWidth={12}
          speedPxPerFrame={4.8}
          gradientDir="horizontal"
        />
        <ThermalGradientTube
          id="ep09-chiller-return-bot"
          d={`M ${stageW - 60} 230 L 198 230`}
          coldColor={EDITORIAL.oxidizedBrass}
          hotColor={EDITORIAL.signalCrimson}
          pipeWidth={12}
          speedPxPerFrame={4.8}
          gradientDir="horizontal"
        />
        {/* Mid-Channel Return Turnaround Header */}
        <path
          d={`M ${stageW - 60} 124 L ${stageW - 44} 124 L ${stageW - 44} 230 L ${stageW - 60} 230`}
          fill="none"
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={8}
        />

        {/* Radiant Heat Absorption Arrows From Hot Passing Train Into Exposed Pipe Walls */}
        {[0.36, 0.54, 0.72].map((u, i) => {
          const hx = Math.round(stageW * u);
          return (
            <g key={i}>
              <FlowStream d={`M ${hx} 174 L ${hx} 134`} color={EDITORIAL.signalCrimson} width={3.5} speedPxPerFrame={2.8} dashArray="8 8" />
              <FlowStream d={`M ${hx} 182 L ${hx} 220`} color={EDITORIAL.signalCrimson} width={3.5} speedPxPerFrame={2.8} dashArray="8 8" />
            </g>
          );
        })}
        <rect x={stageW * 0.36} y={162} width={stageW * 0.46} height={32} rx={6} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.boneWhite} strokeWidth={2} />
        <text x={stageW * 0.59} y={183} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={vertical ? 11 : 12} fontWeight={700} textAnchor="middle">
          {vertical ? "160 KM/H TRAIN · 250 MW FRICTION HEAT" : "160 KM/H TRAIN · AIR FRICTION + BRAKE HEAT"}
        </text>
      </svg>

      {/* Lower Stage: Side-by-Side LiveTelemetryWaveform Thermal Comparison */}
      <div
        style={{
          position: "absolute",
          left: leftX,
          top: topY + pipeSvgH + 20,
          display: "flex",
          flexDirection: vertical ? "column" : "row",
          gap: 18,
        }}
      >
        <LiveTelemetryWaveform
          title="UNCOOLED SUBSEA BORE TEMP"
          unit="°C"
          samples={UNCOOLED_TEMP_SAMPLES}
          threshold={50}
          thresholdLabel="50°C INVERTER TRIP"
          accentColor={EDITORIAL.signalCrimson}
          width={vertical ? 836 : 561}
          height={vertical ? 168 : 200}
          enterFrame={6}
        />
        <LiveTelemetryWaveform
          title="480KM CHILLED PIPE LOOP TEMP"
          unit="°C"
          samples={COOLED_TEMP_SAMPLES}
          threshold={50}
          thresholdLabel="SAFE THERMAL CEILING"
          accentColor="#60A5FA"
          width={vertical ? 836 : 561}
          height={vertical ? 168 : 200}
          enterFrame={14}
        />
      </div>

      {/* Right / Top SCADA Telemetry Card */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 74,
          left: vertical ? 68 : undefined,
          top: vertical ? 356 : 210,
          width: vertical ? undefined : 550,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid #60A5FA`,
          padding: vertical ? "12px 18px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.4, color: "#60A5FA", marginBottom: vertical ? 6 : 14 }}>
          THERMAL REJECTION // CHILLED LOOP
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "18px 22px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>HEAT REJECTED</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {strippedMw} <span style={{ fontSize: 20 }}>MW</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>STABILIZED AIR</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: "#60A5FA", lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {airTempC.toFixed(1)}<span style={{ fontSize: 22 }}>°C</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>PIPE NETWORK</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              480 <span style={{ fontSize: 18, color: EDITORIAL.oxidizedBrass }}>KM</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>WATER SUPPLY</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95 }}>
              3°C <span style={{ fontSize: 18, color: EDITORIAL.mutedStone }}>400MM</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor="#60A5FA"
          steps={[
            { code: "HEAT 01", title: "250 MW TRAPPED LOAD", detail: "Insulating seabed chalk traps train traction & brake heat" },
            { code: "HEAT 02", title: "50°C THERMAL CLIFF", detail: "Uncooled bores would cook track signaling & rail inverters" },
            { code: "HEAT 03", title: "3°C COASTAL CHILLERS", detail: "Giant plants pump icy water across 480 km of steel piping" },
            { code: "HEAT 04", title: "50KM RADIATOR WALL", detail: "Uninsulated 400mm pipe skins absorb air heat continuously" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};

/** Mode B: +50 Pa Pressurized Central Service Tunnel Fire-Lock Lifeboat & Live Differential Pressure SCADA */
const Plus50PaFireAirlockSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const doorOpen = interpolate(p, [0.16, 0.34], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const stageW = vertical ? 836 : 1140;
  const leftX = vertical ? 68 : 78;
  const topY = vertical ? 575 : 210;
  const diagH = vertical ? 345 : 330;

  const leftBoreX = stageW * 0.21;
  const svcBoreX = stageW * 0.54;
  const rightBoreX = stageW * 0.84;
  const boreY = 194;

  return (
    <ScadaBackdrop>
      {/* Upper Stage: 3-Bore +50 Pa Pneumatic Airlock Cross-Section */}
      <svg
        width={stageW}
        height={diagH}
        viewBox={`0 0 ${stageW} ${diagH}`}
        style={{
          position: "absolute",
          left: leftX,
          top: topY,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: `1.5px solid ${EDITORIAL.oxidizedBrass}`,
        }}
      >
        <text x={24} y={32} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={vertical ? 12 : 13} fontWeight={700} letterSpacing={vertical ? 1.3 : 2}>
          {vertical ? "PNEUMATIC LIFEBOAT // +50 PA SERVICE TUNNEL AIRLOCK" : "PNEUMATIC LIFEBOAT // +50 PA CENTRAL SERVICE TUNNEL VS 1,000°C RAIL FIRE"}
        </text>

        {/* Cross-Passage Corridor (Every 375m) Connecting Service Tunnel -> Fire-Engulfed North Rail Bore */}
        <rect x={leftBoreX + 74} y={boreY - 26} width={svcBoreX - leftBoreX - 134} height={52} fill="rgba(14, 42, 77, 0.82)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
        {/* Fireproof Steel Blast Door Recessing Smoothly Downward Into Duct Floor (Zero Overhead Arrow Overlap!) */}
        <rect
          x={leftBoreX + 106}
          y={boreY - 26 + doorOpen * 40}
          width={14}
          height={52}
          fill={EDITORIAL.oxidizedBrass}
          stroke={EDITORIAL.boneWhite}
          strokeWidth={1.5}
        />

        {/* North Rail Tube: 1,000°C Heavy-Truck Shuttle Fire (0 Pa Baseline) */}
        <circle cx={leftBoreX} cy={boreY} r={82} fill="rgba(200, 30, 30, 0.24)" stroke={EDITORIAL.signalCrimson} strokeWidth={4} />
        {/* Animated Smoke Plumes Rebounding Backward Away From Clean Air Blast */}
        {[0, 1, 2, 3].map((s) => {
          const drift = ((frame * 0.03 + s * 0.25) % 1);
          return (
            <circle
              key={s}
              cx={leftBoreX - 24 - drift * 30}
              cy={boreY - 26 - drift * 22 + Math.sin(frame * 0.14 + s) * 6}
              r={10 + drift * 12}
              fill="rgba(235, 74, 74, 0.20)"
              stroke={EDITORIAL.crimsonText}
              strokeWidth={1}
              opacity={(1 - drift * 0.7) * 0.72}
            />
          );
        })}
        <text x={leftBoreX} y={boreY - 6} fill={EDITORIAL.crimsonText} fontFamily={FONTS.condensed} fontSize={21} fontWeight={700} textAnchor="middle">
          1,000°C FIRE
        </text>
        <text x={leftBoreX} y={boreY + 18} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
          RAIL BORE · 0 PA
        </text>

        {/* Central 4.8m Service Tunnel (+50 Pa Pressurized Clean-Air Sanctuary) */}
        <circle cx={svcBoreX} cy={boreY} r={66} fill="rgba(14, 42, 77, 0.92)" stroke="#60A5FA" strokeWidth={4} />
        <text x={svcBoreX} y={boreY - 6} fill="#93C5FD" fontFamily={FONTS.condensed} fontSize={28} fontWeight={700} textAnchor="middle">
          +50 PA
        </text>
        <text x={svcBoreX} y={boreY + 18} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
          4.8M SERVICE
        </text>

        {/* High-Velocity Clean Air Jet Blasting OUTWARD From +50 Pa Service Tunnel Into Burning Bore! */}
        <FlowStream
          d={`M ${svcBoreX - 58} ${boreY} L ${leftBoreX + 76} ${boreY}`}
          color="#60A5FA"
          width={9}
          speedPxPerFrame={6.4}
        />
        <ForceVectorOverlay
          x1={svcBoreX - 66}
          y1={boreY - 98}
          x2={leftBoreX + 86}
          y2={boreY - 98}
          label="CLEAN AIR JET BLOCKS SMOKE"
          color="#60A5FA"
          enterFrame={12}
          labelDy={-10}
        />

        {/* Right 7.6m South Rail Tube (Isolated Safe) */}
        <circle cx={rightBoreX} cy={boreY} r={74} fill="rgba(14, 42, 77, 0.45)" stroke="rgba(244, 241, 234, 0.42)" strokeWidth={3} />
        <text x={rightBoreX} y={boreY - 4} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
          SOUTH RAIL
        </text>
        <text x={rightBoreX} y={boreY + 16} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={10} fontWeight={700} textAnchor="middle">
          ISOLATED SAFE
        </text>

        <text x={stageW / 2} y={diagH - 18} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={vertical ? 11 : 12} fontWeight={700} textAnchor="middle" letterSpacing={vertical ? 1.0 : 1.4}>
          {vertical ? "COASTAL FANS HOLD +50 PA — BLOCKING SMOKE AT 375M DOORS" : "COASTAL FANS FORCE +50 PA OVERPRESSURE — SMOKE CANNOT ENTER OPEN 375M EVACUATION DOORS"}
        </text>
      </svg>

      {/* Lower Stage: Live Differential Pressure SCADA Oscilloscope (Blueprint Cobalt Safe Lock — Zero False-Alarm Red!) */}
      <div style={{ position: "absolute", left: leftX, top: topY + diagH + 18 }}>
        <LiveTelemetryWaveform
          title="CENTRAL SERVICE TUNNEL OVERPRESSURE LOCK (+50 PA SAFE TARGET)"
          unit="Pa"
          samples={PLUS50PA_SAMPLES}
          accentColor="#60A5FA"
          width={stageW}
          height={vertical ? 185 : 196}
          enterFrame={8}
        />
      </div>

      {/* Right / Top SCADA Telemetry Card */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 74,
          left: vertical ? 68 : undefined,
          top: vertical ? 356 : 210,
          width: vertical ? undefined : 550,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "12px 18px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.4, color: EDITORIAL.oxidizedBrass, marginBottom: vertical ? 6 : 14 }}>
          FIRE LIFEBOAT RECORD // 1996 &amp; 2008
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "18px 22px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>OVERPRESSURE LOCK</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: "#60A5FA", lineHeight: 0.95 }}>
              +50 <span style={{ fontSize: 20 }}>PA</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>FIRE FATALITIES</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95 }}>
              ZERO
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>CROSS-PASSAGES</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              375 <span style={{ fontSize: 18, color: EDITORIAL.mutedStone }}>M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>PEAK FIRE HEAT</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95 }}>
              1,000<span style={{ fontSize: 20 }}>°C</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "SAFE 01", title: "375M BLAST DOORS", detail: "Fireproof cross-passages link rail tracks to center bore" },
            { code: "SAFE 02", title: "+50 PA OVERPRESSURE", detail: "Coastal fans keep Service Tunnel air higher than rail tubes" },
            { code: "SAFE 03", title: "OUTWARD AIR WALL", detail: "Opening evacuation doors blasts clean air into smoke zone" },
            { code: "SAFE 04", title: "1996 & 2008 PROVEN", detail: "1,000°C truck infernos spalled concrete — zero lives lost" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};
