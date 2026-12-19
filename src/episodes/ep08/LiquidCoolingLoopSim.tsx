import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { StepMechanismStage, ThermalGradientTube } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type LiquidCoolMode = "microchannel-coldplate" | "two-phase-immersion";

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
 * Blueprint Earth EP08 Signature v7.2 Simulator #2:
 *   Mode A ("microchannel-coldplate"): Uses v7.2 ThermalGradientTube closed-loop manifold feeding 25°C coolant into
 *     350-micron CNC-skived copper micro-channels directly atop a 1,400W GPU die, exiting at 48°C to a rack CDU.
 *   Mode B ("two-phase-immersion"): Animated dielectric fluorocarbon immersion tank boiling at 50°C — nucleate
 *     vapor bubbles rise off submerged GPU blades, condense on overhead chilled copper coils, and rain silently back down.
 */
export const LiquidCoolingLoopSim: React.FC<{
  mode: LiquidCoolMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "two-phase-immersion") {
    return <TwoPhaseImmersionSim vertical={vertical} />;
  }
  return <MicroChannelColdPlateSim vertical={vertical} />;
};

const MicroChannelColdPlateSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const flowLpm = interpolate(p, [0.05, 0.45], [0.8, 2.4], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const dieSafeC = Math.round(interpolate(p, [0.05, 0.55], [84, 58], { ...CLAMP, easing: Easing.out(Easing.cubic) }));
  const capturePct = Math.round(interpolate(p, [0.05, 0.6], [42, 86], CLAMP));

  const vw = vertical ? 1080 : 1920;
  const vh = vertical ? 1920 : 1080;

  // Layout coordinates cleanly tailored for 16:9 and 9:16 safe margins
  const cduX = vertical ? 88 : 112;
  const cduY = vertical ? 660 : 280;
  const cduW = vertical ? 210 : 250;
  const cduH = vertical ? 440 : 470;

  const plateX = vertical ? 405 : 535;
  const plateY = vertical ? 720 : 340;
  const plateW = vertical ? 470 : 690;
  const plateH = vertical ? 310 : 345;

  return (
    <ScadaBackdrop>
      <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", inset: 0 }}>
        {/* Left: Rack Coolant Distribution Unit (CDU Heat Exchanger + Blind-Mate Manifold) */}
        <rect
          x={cduX}
          y={cduY}
          width={cduW}
          height={cduH}
          fill="rgba(14, 42, 77, 0.52)"
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={2.5}
        />
        <text x={cduX + cduW / 2} y={cduY + 34} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle" letterSpacing={2}>
          RACK CDU
        </text>
        <text x={cduX + cduW / 2} y={cduY + 58} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700} textAnchor="middle">
          HEAT EXCHANGER
        </text>
        {/* Internal plate heat-exchanger chevrons */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line
            key={`hx-${i}`}
            x1={cduX + 26}
            y1={cduY + 95 + i * 38}
            x2={cduX + cduW - 26}
            y2={cduY + 113 + i * 38}
            stroke="rgba(244, 241, 234, 0.28)"
            strokeWidth={2}
          />
        ))}
        <text x={cduX + cduW / 2} y={cduY + cduH - 44} fill="#60A5FA" fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle">
          SUPPLY · 25°C
        </text>
        <text x={cduX + cduW / 2} y={cduY + cduH - 20} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle">
          RETURN · 48°C
        </text>

        {/* v7.2 ThermalGradientTube: Cold Supply Line (routed cleanly ABOVE plate header) -> Copper Cold Plate -> Hot Return Loop */}
        <ThermalGradientTube
          id="ep08-supply"
          d={`M ${cduX + cduW} ${cduY + 42} L ${plateX + 64} ${cduY + 42} L ${plateX + 64} ${plateY}`}
          coldColor="#3B82F6"
          hotColor="#60A5FA"
          pipeWidth={12}
          speedPxPerFrame={4.6}
          gradientDir="horizontal"
        />
        <ThermalGradientTube
          id="ep08-return"
          d={`M ${plateX + plateW - 76} ${plateY + plateH} L ${plateX + plateW - 76} ${cduY + cduH - 72} L ${cduX + cduW} ${cduY + cduH - 72}`}
          coldColor={EDITORIAL.oxidizedBrass}
          hotColor={EDITORIAL.signalCrimson}
          pipeWidth={12}
          speedPxPerFrame={4.6}
          gradientDir="horizontal"
        />

        {/* Blind-Mate Drip-Free Quick-Disconnect Valve Collars */}
        {[
          { x: cduX + cduW + 42, y: cduY + 42, lbl: "QD IN" },
          { x: cduX + cduW + 42, y: cduY + cduH - 72, lbl: "QD OUT" },
        ].map((qd) => (
          <g key={qd.lbl}>
            <rect x={qd.x - 16} y={qd.y - 16} width={32} height={32} rx={4} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
            <text x={qd.x} y={qd.y - 24} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
              {qd.lbl}
            </text>
          </g>
        ))}

        {/* Right: CNC-Skived 350-Micron Copper Cold Plate Bolted Directly Over 1,400W GPU Silicon Die */}
        <rect
          x={plateX}
          y={plateY}
          width={plateW}
          height={plateH}
          fill="rgba(180, 92, 54, 0.22)"
          stroke="#D97745"
          strokeWidth={3.5}
        />
        <text
          x={plateX + 18}
          y={plateY + 28}
          fill={EDITORIAL.oxidizedBrass}
          fontFamily={FONTS.mono}
          fontSize={vertical ? 12 : 13}
          fontWeight={700}
          letterSpacing={vertical ? 1.2 : 2}
        >
          {vertical ? "COPPER COLD PLATE // 350 μm FINS" : "CNC-SKIVED COPPER COLD PLATE // 350-MICRON MICRO-CHANNELS"}
        </text>

        {/* Multi-channel ThermalGradientTubes sweeping cold->hot across skived copper micro-fins */}
        {[0, 1, 2, 3, 4, 5].map((row) => {
          const ry = plateY + 60 + row * ((plateH - 138) / 5);
          return (
            <ThermalGradientTube
              key={`fin-${row}`}
              id={`ep08-microfin-${row}`}
              d={`M ${plateX + 26} ${ry} L ${plateX + plateW - 26} ${ry}`}
              coldColor="#3B82F6"
              hotColor={EDITORIAL.signalCrimson}
              pipeWidth={8}
              speedPxPerFrame={5.4 + (row % 2) * 0.6}
              gradientDir="horizontal"
            />
          );
        })}

        {/* Underlying 1,400W Silicon Die + Thermal Interface Material (TIM) Layer */}
        <rect
          x={plateX + 36}
          y={plateY + plateH - 58}
          width={plateW - 72}
          height={44}
          fill="rgba(200, 30, 30, 0.36)"
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={2.5}
        />
        <text
          x={plateX + plateW / 2}
          y={plateY + plateH - 30}
          fill={EDITORIAL.boneWhite}
          fontFamily={FONTS.mono}
          fontSize={vertical ? 12 : 15}
          fontWeight={700}
          textAnchor="middle"
          letterSpacing={vertical ? 1.0 : 1.8}
        >
          {vertical ? "1,400W GPU DIE · DIRECT TIM" : "1,400W FRONTIER GPU SILICON DIE · DIRECT CONTACT TIM"}
        </text>

        {/* Micro-scale caliper callout */}
        <line x1={plateX + plateW - 210} y1={plateY - 26} x2={plateX + plateW - 18} y2={plateY - 26} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
        <text x={plateX + plateW - 114} y={plateY - 36} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle">
          CHANNEL WIDTH: 350 μm
        </text>
      </svg>

      {/* Right SCADA Telemetry Card */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 74,
          left: vertical ? 68 : undefined,
          top: vertical ? 360 : 210,
          width: vertical ? undefined : 545,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "12px 18px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.6, color: EDITORIAL.oxidizedBrass, marginBottom: vertical ? 6 : 12 }}>
          DIRECT-TO-CHIP LOOP // SCADA TELEMETRY
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "18px 22px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>COOLANT FLOW RATE</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {flowLpm.toFixed(1)} <span style={{ fontSize: 18, color: EDITORIAL.oxidizedBrass }}>L/MIN</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>HEAT CAPTURED</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {capturePct}<span style={{ fontSize: 24 }}>%</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>GPU JUNCTION TEMP</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {dieSafeC}<span style={{ fontSize: 22, color: "#60A5FA" }}>°C</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>RETURN DELTA-T</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95 }}>
              25→48<span style={{ fontSize: 20 }}>°C</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "LOOP 01", title: "25°C DEIONIZED SUPPLY", detail: "Rack CDU pumps treated water-glycol into blind-mate rails" },
            { code: "LOOP 02", title: "350 μm MICRO-FINS", detail: "Skived copper walls maximize wet contact surface over die" },
            { code: "LOOP 03", title: "48°C HOT RETURN", detail: "Coolant carries >80% of 1,400W die heat out silently" },
            { code: "LOOP 04", title: "DRIP-FREE HOT SWAP", detail: "Spring-loaded poppet valves seal shut before disconnection" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};

/** Mode B: Two-Phase Dielectric Fluorocarbon Immersion Boiling Bath Simulator */
const TwoPhaseImmersionSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const htcMult = Math.round(interpolate(p, [0.06, 0.6], [12, 40], { ...CLAMP, easing: Easing.out(Easing.cubic) }));
  const tankKw = Math.round(interpolate(p, [0.06, 0.6], [85, 250], CLAMP));

  const vw = vertical ? 1080 : 1920;
  const vh = vertical ? 1920 : 1080;

  const tx = vertical ? 88 : 112;
  const ty = vertical ? 610 : 210;
  const tw = vertical ? 785 : 1080;
  const th = vertical ? 650 : 610;
  const liquidTopY = ty + th * 0.42;

  return (
    <ScadaBackdrop>
      <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", inset: 0 }}>
        {/* Hermetically Sealed Stainless Steel Immersion Tank */}
        <rect x={tx} y={ty} width={tw} height={th} fill="rgba(9, 13, 20, 0.90)" stroke="rgba(244, 241, 234, 0.40)" strokeWidth={3.5} />
        {/* Vapor Condensation Zone (Upper Half) */}
        <rect x={tx + 6} y={ty + 6} width={tw - 12} height={liquidTopY - ty - 6} fill="rgba(14, 42, 77, 0.25)" />
        {/* Dielectric Fluorocarbon Liquid Bath (Lower Half, Boiling Point = 50°C) */}
        <rect x={tx + 6} y={liquidTopY} width={tw - 12} height={ty + th - liquidTopY - 6} fill="rgba(59, 130, 246, 0.16)" />
        <line x1={tx + 6} y1={liquidTopY} x2={tx + tw - 6} y2={liquidTopY} stroke="#60A5FA" strokeWidth={2.5} strokeDasharray="10 6" />

        {/* Overhead Chilled Copper Condenser Coil (ThermalGradientTube) */}
        <ThermalGradientTube
          id="ep08-condenser"
          d={`M ${tx + 44} ${ty + 54} L ${tx + tw - 44} ${ty + 54} L ${tx + tw - 44} ${ty + 96} L ${tx + 44} ${ty + 96}`}
          coldColor="#3B82F6"
          hotColor={EDITORIAL.oxidizedBrass}
          pipeWidth={11}
          speedPxPerFrame={4.0}
          gradientDir="horizontal"
        />
        <text x={tx + tw / 2} y={ty + 34} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle" letterSpacing={2.2}>
          CHILLED COPPER CONDENSER COIL // VAPOR → LIQUID RAIN
        </text>

        {/* Condensing Liquid Droplets Falling Back Into Bath */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((d) => {
          const dropProg = ((frame * 0.026 + d * 0.17) % 1);
          const dx = tx + 100 + d * ((tw - 200) / 7);
          const dy = ty + 112 + dropProg * (liquidTopY - ty - 124);
          return (
            <ellipse
              key={`drop-${d}`}
              cx={dx}
              cy={dy}
              rx={3.2}
              ry={6.5}
              fill="#93C5FD"
              opacity={interpolate(dropProg, [0, 0.15, 0.85, 1], [0.2, 0.9, 0.9, 0.1], CLAMP)}
            />
          );
        })}

        {/* Submerged Vertical AI Compute Blades */}
        {[0, 1, 2, 3, 4, 5].map((blade) => {
          const bx = tx + 86 + blade * ((tw - 210) / 5);
          const by = liquidTopY + 72;
          const bw = vertical ? 64 : 84;
          const bh = ty + th - by - 36;
          return (
            <g key={`blade-${blade}`}>
              <rect x={bx} y={by} width={bw} height={bh} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.2} />
              <rect x={bx + 12} y={by + 28} width={bw - 24} height={bh * 0.36} fill="rgba(200, 30, 30, 0.42)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.6} />
              <text x={bx + bw / 2} y={by + bh - 16} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
                GPU {blade + 1}
              </text>
              {/* Nucleate Boiling Vapor Bubbles Rising Off 50°C Silicon Surface */}
              {[0, 1, 2, 3].map((bIdx) => {
                const rise = ((frame * 0.032 + blade * 0.19 + bIdx * 0.25) % 1);
                const rbx = bx + bw * (0.25 + ((bIdx * 37) % 50) / 100) + Math.sin(frame * 0.18 + bIdx + blade) * 6;
                const rby = by + 26 - rise * (by - ty - 115);
                const r = 4.5 + rise * 6.5;
                return (
                  <circle
                    key={`bub-${blade}-${bIdx}`}
                    cx={rbx}
                    cy={rby}
                    r={r}
                    fill="rgba(244, 241, 234, 0.22)"
                    stroke={EDITORIAL.boneWhite}
                    strokeWidth={1.6}
                    opacity={interpolate(rise, [0, 0.12, 0.88, 1], [0.2, 0.92, 0.72, 0.08], CLAMP)}
                  />
                );
              })}
            </g>
          );
        })}

        <text
          x={tx + 24}
          y={liquidTopY + 34}
          fill="#93C5FD"
          fontFamily={FONTS.mono}
          fontSize={vertical ? 12 : 13}
          fontWeight={700}
          letterSpacing={vertical ? 1.2 : 1.8}
        >
          {vertical ? "FLUOROCARBON BATH · BOILS AT 50°C (ZERO PUMPS)" : "NON-CONDUCTIVE FLUOROCARBON BATH · BOILS AT 50°C (ZERO PUMPS / ZERO FANS)"}
        </text>
      </svg>

      {/* Right Telemetry Card */}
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
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.6, color: EDITORIAL.oxidizedBrass, marginBottom: vertical ? 6 : 12 }}>
          TWO-PHASE IMMERSION // LATENT HEAT SIPHON
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "18px 22px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>BOILING POINT</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              50<span style={{ fontSize: 22, color: EDITORIAL.oxidizedBrass }}>°C</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>HEAT TRANSFER JUMP</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {htcMult}<span style={{ fontSize: 24 }}>×</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>TANK RACK DENSITY</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {tankKw} <span style={{ fontSize: 18, color: EDITORIAL.mutedStone }}>KW</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>COOLING FANS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: "#60A5FA", lineHeight: 0.95 }}>
              ZERO
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "BOIL 01", title: "DIELECTRIC BATH", detail: "Non-conductive liquid touches live chips without shorting" },
            { code: "BOIL 02", title: "50°C NUCLEATE BOILING", detail: "Phase-change vapor absorbs huge latent heat off silicon" },
            { code: "BOIL 03", title: "PASSIVE VAPOR RISE", detail: "Buoyant bubbles carry heat upward with zero pump power" },
            { code: "BOIL 04", title: "COIL CONDENSATION", detail: "Chilled lid coils turn vapor back into clean liquid rain" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};
