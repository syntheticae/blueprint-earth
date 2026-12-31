import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, ForceVectorOverlay, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type LifeSupportMode = "stack-effect" | "water-pressure";

const SpineBackdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: EDITORIAL.obsidian,
      backgroundImage: [
        "radial-gradient(ellipse at 50% 48%, rgba(14, 42, 77, 0.56) 0%, rgba(9, 13, 20, 0.96) 76%)",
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
 * Blueprint Earth EP07 Signature Physics Simulator #4:
 *   Mode A ("stack-effect"): Thermal Stack-Effect Shaft Hurricane (45°C outside vs 22°C core -> 84 km/h shaft wind)
 *     + Pressurized Refuge Floors every 20 levels & vestibule airlocks.
 *   Mode B ("water-pressure"): 100-Bar Vertical Water Pressure Zoning Simulator (single suicidal 1,000m riser at 100 bar
 *     vs staged intermediate break-tank floors keeping every tap calm <= 15 bar).
 */
export const LifeSupportSpineSim: React.FC<{
  mode: LifeSupportMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "water-pressure") {
    return <WaterPressureZoningSim vertical={vertical} />;
  }
  return <StackEffectRefugeSim vertical={vertical} />;
};

const StackEffectRefugeSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const sealEngage = interpolate(p, [0.42, 0.72], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const shaftWindKmh = Math.round(interpolate(sealEngage, [0, 1], [84, 7], CLAMP));
  const doorForceN = Math.round(interpolate(sealEngage, [0, 1], [420, 28], CLAMP));

  const unsealedX = vertical ? 245 : 310;
  const sealedX = vertical ? 615 : 695;
  const topY = vertical ? 634 : 202;
  const botY = vertical ? 1344 : 815;
  const span = botY - topY;
  const shaftW = vertical ? 185 : 210;

  return (
    <SpineBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Outside vs Inside Thermal Delta Header Strip — strictly ABOVE & CLEAR of both shafts */}
        <g>
          <rect
            x={vertical ? 68 : 205}
            y={vertical ? 546 : 114}
            width={vertical ? 827 : 595}
            height={34}
            rx={3}
            fill="rgba(9, 13, 20, 0.92)"
            stroke="rgba(244, 241, 234, 0.20)"
            strokeWidth={1.2}
          />
          <text
            x={vertical ? 92 : 228}
            y={vertical ? 568 : 136}
            fill={EDITORIAL.crimsonText}
            fontFamily={FONTS.mono}
            fontSize={13}
            fontWeight={700}
            letterSpacing={1.4}
          >
            EXTERIOR: 45°C DESERT
          </text>
          <text
            x={vertical ? 872 : 776}
            y={vertical ? 568 : 136}
            fill={EDITORIAL.oxidizedBrass}
            fontFamily={FONTS.mono}
            fontSize={13}
            fontWeight={700}
            letterSpacing={1.4}
            textAnchor="end"
          >
            INTERIOR: 22°C CHILLED
          </text>
        </g>

        {/* LEFT SHAFT: UNSEALED 1KM CHIMNEY (84 KM/H THERMAL STACK-EFFECT DOWNDRAFT!) */}
        <rect
          x={unsealedX - shaftW / 2}
          y={topY}
          width={shaftW}
          height={span}
          fill="rgba(200, 30, 30, 0.08)"
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={2.2}
        />
        <text x={unsealedX} y={topY - 22} fill={EDITORIAL.crimsonText} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700} textAnchor="middle">
          UNSEALED 1KM SHAFT
        </text>
        {[-44, 0, 44].map((dx, i) => (
          <FlowStream
            key={`draft-${i}`}
            d={`M ${unsealedX + dx} ${topY + 18} L ${unsealedX + dx} ${botY - 18}`}
            color={EDITORIAL.signalCrimson}
            width={4}
            speedPxPerFrame={7.4}
            dashArray="16 10"
            opacity={0.86}
          />
        ))}
        {/* Lobby Door Jam Callout */}
        <rect x={unsealedX - 78} y={botY - 62} width={156} height={46} rx={3} fill="rgba(200, 30, 30, 0.85)" />
        <text x={unsealedX} y={botY - 41} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
          84 KM/H HOWL
        </text>
        <text x={unsealedX} y={botY - 24} fill={EDITORIAL.paperWarm} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
          ELEVATOR DOORS JAM
        </text>

        {/* RIGHT SHAFT: COMPARTMENTALIZED AIRLOCKS + PRESSURIZED REFUGE FLOORS EVERY 20 LEVELS */}
        <rect
          x={sealedX - shaftW / 2}
          y={topY}
          width={shaftW}
          height={span}
          fill="rgba(14, 42, 77, 0.34)"
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={2.4}
        />
        <text x={sealedX} y={topY - 22} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700} textAnchor="middle">
          AIRLOCK + REFUGE SPINE
        </text>

        {/* 5 Pressurized Fire-Refuge Mechanical Floors (Every 20 Levels) */}
        {[0.16, 0.34, 0.52, 0.70, 0.88].map((frac, idx) => {
          const ry = topY + frac * span;
          const level = 140 - idx * 20;
          return (
            <g key={`ref-${idx}`}>
              <rect
                x={sealedX - shaftW / 2 - 8}
                y={ry - 14}
                width={shaftW + 16}
                height={28}
                fill={EDITORIAL.blueprintNavy}
                stroke={EDITORIAL.oxidizedBrass}
                strokeWidth={2.2}
              />
              <text x={sealedX} y={ry + 5} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
                REFUGE L{level} · +50 PA
              </text>
            </g>
          );
        })}

        {/* Calm controlled micro-airflow inside sealed vestibules */}
        <FlowStream
          d={`M ${sealedX} ${topY + 20} L ${sealedX} ${topY + span * 0.14}`}
          color={EDITORIAL.oxidizedBrass}
          width={2.5}
          speedPxPerFrame={1.8}
          dashArray="8 14"
          opacity={0.65}
        />
        <rect x={sealedX - 78} y={botY - 58} width={156} height={42} rx={3} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
        <text x={sealedX} y={botY - 33} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
          REVOLVING AIRLOCK
        </text>

        {/* 16:9 Architectural Diagram Explaining Reverse-Chimney Buoyancy Physics — outer flank arrows clear of center text */}
        {!vertical && (
          <g>
            <rect x={960} y={485} width={860} height={330} fill="rgba(9, 13, 20, 0.90)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.6} />
            <text x={988} y={518} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
              REVERSE-CHIMNEY STACK EFFECT · ΔP = 0.0342 × P × H × (1/T_in − 1/T_out)
            </text>
            {/* Outer Left Flank Down-Arrow (x=1025) */}
            <ForceVectorOverlay x1={1025} y1={560} x2={1025} y2={748} label="" color={EDITORIAL.signalCrimson} enterFrame={10} />
            <text x={1025} y={782} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
              22°C FALLS
            </text>
            {/* Outer Right Flank Up-Arrow (x=1755) */}
            <ForceVectorOverlay x1={1755} y1={748} x2={1755} y2={560} label="" color={EDITORIAL.oxidizedBrass} enterFrame={20} />
            <text x={1755} y={782} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
              45°C RISES
            </text>
            {/* Center Open Band (x=1120..1660) — 100% clear of arrow strokes */}
            <text x={1390} y={644} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={44} fontWeight={700} textAnchor="middle">
              2-HR PRESSURIZED LIFEBOATS
            </text>
            <text x={1390} y={682} fill={EDITORIAL.mutedStone} fontFamily={FONTS.body} fontSize={19} textAnchor="middle">
              Refuge floors every 20 levels break shaft air pressure
            </text>
            <text x={1390} y={708} fill={EDITORIAL.mutedStone} fontFamily={FONTS.body} fontSize={19} textAnchor="middle">
              and seal smoke completely out of express hoistways
            </text>
          </g>
        )}
      </svg>

      {/* Telemetry HUD */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 100,
          left: vertical ? 68 : undefined,
          top: vertical ? 356 : 185,
          width: vertical ? undefined : 860,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid ${EDITORIAL.signalCrimson}`,
          padding: vertical ? "12px 18px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.crimsonText, marginBottom: vertical ? 6 : 10 }}>
          INTERNAL WEATHER SOLVER // THERMAL STACK EFFECT
        </div>
        <div style={{ display: "grid", gridTemplateColumns: vertical ? "1fr 1fr" : "1fr 1fr 1fr 1fr", gap: vertical ? "6px 14px" : "14px 20px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>SHAFT AIRSPEED</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 56, fontWeight: 700, color: shaftWindKmh > 30 ? EDITORIAL.crimsonText : EDITORIAL.oxidizedBrass, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {shaftWindKmh} <span style={{ fontSize: 18 }}>KM/H</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>DOOR DRAG LOAD</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {doorForceN} <span style={{ fontSize: 18, color: EDITORIAL.mutedStone }}>N</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>REFUGE SPACING</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 56, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95 }}>
              20 <span style={{ fontSize: 18 }}>FLRS</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>FIRE BARRIER</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              2.0 <span style={{ fontSize: 18, color: EDITORIAL.oxidizedBrass }}>HR</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.signalCrimson}
          steps={[
            { code: "MEP 01", title: "23°C THERMAL DELTA", detail: "45°C desert heat outside vs 22°C cooled tower core" },
            { code: "MEP 02", title: "84 KM/H DOWNDRAFT", detail: "Dense cold column plunges down 1km open elevator shafts" },
            { code: "MEP 03", title: "AIRLOCK VESTIBULES", detail: "Revolving doors & pressure seals cut lobby gusts" },
            { code: "MEP 04", title: "REFUGE LIFEBOATS", detail: "Pressurized +50 Pa refuge floors every 20 levels" },
          ]}
        />
      )}
    </SpineBackdrop>
  );
};

/** Mode B: 100-Bar Vertical Water Pressure Zoning Simulator */
const WaterPressureZoningSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const dropFrac = interpolate(p, [0.06, 0.78], [0.1, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const rawBar = Math.round(dropFrac * 100);
  const rawPsi = Math.round(rawBar * 14.5);

  const leftX = vertical ? 245 : 320;
  const rightX = vertical ? 615 : 705;
  const topY = vertical ? 580 : 185;
  const botY = vertical ? 1310 : 815;
  const span = botY - topY;
  const burstPulse = rawBar > 85 ? 0.65 + 0.35 * Math.sin(frame * 0.35) : 0;

  return (
    <SpineBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* LEFT: SINGLE UNBROKEN 1,000M WATER PIPE (100 BAR / 1,450 PSI SUBMARINE BURST!) */}
        <text x={leftX} y={topY - 22} fill={EDITORIAL.crimsonText} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700} textAnchor="middle">
          1 UNBROKEN 1KM PIPE
        </text>
        <rect x={leftX - 18} y={topY} width={36} height={span} fill="rgba(200,30,30,0.14)" stroke={EDITORIAL.signalCrimson} strokeWidth={2.6} />
        <FlowStream
          d={`M ${leftX} ${topY + 12} L ${leftX} ${topY + dropFrac * (span - 24)}`}
          color={EDITORIAL.signalCrimson}
          width={9}
          speedPxPerFrame={6.4}
          dashArray="14 10"
        />
        {/* Pressure gradient ticks */}
        {[0.25, 0.5, 0.75, 1.0].map((f) => (
          <text
            key={f}
            x={leftX - 28}
            y={topY + f * span}
            fill={f > 0.7 ? EDITORIAL.crimsonText : EDITORIAL.mutedStone}
            fontFamily={FONTS.mono}
            fontSize={12}
            fontWeight={700}
            textAnchor="end"
          >
            {Math.round(f * 100)} BAR
          </text>
        ))}
        {/* Burst Alert at Lobby Base */}
        {rawBar > 85 && (
          <g opacity={burstPulse}>
            <circle cx={leftX} cy={botY - 14} r={28} fill="rgba(200,30,30,0.4)" stroke={EDITORIAL.signalCrimson} strokeWidth={3} />
            <rect x={leftX - 78} y={botY - 68} width={156} height={32} rx={3} fill={EDITORIAL.signalCrimson} />
            <text x={leftX} y={botY - 47} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
              100 BAR · VALVE BURST!
            </text>
          </g>
        )}

        {/* RIGHT: 6 STAGED BREAK-TANK MECHANICAL PRESSURE ZONES (MAX 15 BAR!) */}
        <text x={rightX} y={topY - 22} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700} textAnchor="middle">
          6 BREAK-TANK ZONES
        </text>
        {[0, 1, 2, 3, 4, 5].map((z) => {
          const zy0 = topY + (z / 6) * span;
          const zy1 = topY + ((z + 1) / 6) * span - 14;
          return (
            <g key={`zone-${z}`}>
              {/* Break-Tank Mechanical Reservoir */}
              <rect x={rightX - 58} y={zy0} width={116} height={24} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
              <text x={rightX} y={zy0 + 16} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={10} fontWeight={700} textAnchor="middle">
                TANK Z{6 - z} · 0 BAR
              </text>
              {/* Short 160m gravity drop capped <= 15 bar */}
              <rect x={rightX - 10} y={zy0 + 24} width={20} height={Math.max(12, zy1 - zy0 - 24)} fill="rgba(14,42,77,0.5)" stroke={EDITORIAL.boneWhite} strokeWidth={1.6} />
              <FlowStream
                d={`M ${rightX} ${zy0 + 26} L ${rightX} ${zy1 - 4}`}
                color={EDITORIAL.oxidizedBrass}
                width={4}
                speedPxPerFrame={2.8}
                dashArray="8 10"
              />
              <text x={rightX + 26} y={zy1 - 4} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
                ≤15 BAR
              </text>
            </g>
          );
        })}

        {/* 16:9 Hydrostatic Analogy Card */}
        {!vertical && (
          <g>
            <rect x={960} y={485} width={860} height={330} fill="rgba(9, 13, 20, 0.90)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.6} />
            <text x={988} y={520} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
              HYDROSTATIC HEAD RULE // +1 ATMOSPHERE EVERY 10 METERS
            </text>
            <text x={988} y={596} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={56} fontWeight={700}>
              1,000M = 1,000M OCEAN DEPTH
            </text>
            <text x={988} y={648} fill={EDITORIAL.paperWarm} fontFamily={FONTS.body} fontSize={19.5}>
              An unbroken 1km plumbing riser puts deep-sea submarine pressure
            </text>
            <text x={988} y={678} fill={EDITORIAL.paperWarm} fontFamily={FONTS.body} fontSize={19.5}>
              (100 bar / 1,450 psi) straight onto ground-floor valves and sprinklers.
            </text>
            <text x={988} y={744} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14.5} fontWeight={700}>
              SOLUTION: BREAK-TANK DECKS EVERY 30 FLOORS RESET HEAD TO 0 BAR
            </text>
          </g>
        )}
      </svg>

      {/* Telemetry HUD */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 100,
          left: vertical ? 68 : undefined,
          top: vertical ? 364 : 185,
          width: vertical ? undefined : 860,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "14px 20px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.oxidizedBrass, marginBottom: 10 }}>
          VERTICAL PLUMBING &amp; FIRE-SUPPRESSION // HYDROSTATIC ZONES
        </div>
        <div style={{ display: "grid", gridTemplateColumns: vertical ? "1fr 1fr" : "1fr 1fr 1fr 1fr", gap: vertical ? "8px 16px" : "14px 20px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>UNBROKEN 1KM PIPE</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 56, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {rawBar} <span style={{ fontSize: 20 }}>BAR</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>IMPERIAL EQUIV.</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {rawPsi.toLocaleString("en-US")} <span style={{ fontSize: 18, color: EDITORIAL.mutedStone }}>PSI</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>ZONED TAP LIMIT</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 56, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95 }}>
              ≤15 <span style={{ fontSize: 20 }}>BAR</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>BREAK TANKS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              6 <span style={{ fontSize: 20, color: EDITORIAL.oxidizedBrass }}>ZONES</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "H2O 01", title: "10M = +1 BAR", detail: "Gravity column multiplies hydrostatic load linearly" },
            { code: "H2O 02", title: "100-BAR BASEMENT", detail: "1,450 psi blows out ordinary valves and fire risers" },
            { code: "H2O 03", title: "STAGED BREAK TANKS", detail: "Mechanical reservoirs reset head every 30 floors" },
            { code: "H2O 04", title: "CALM ≤15-BAR ZONES", detail: "Safe potable water & fire pressure across 200+ levels" },
          ]}
        />
      )}
    </SpineBackdrop>
  );
};
