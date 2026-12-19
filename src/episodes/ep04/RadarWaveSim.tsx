import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import {
  FlowStream,
  ForceVectorOverlay,
  ScaleComparator,
  StepMechanismStage,
} from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type RadarWaveSimMode = "deflection" | "s-duct" | "rcs-hud";
export type RcsHudPreset = "full-sweep" | "b52-anchor";

/**
 * EP04 Signature Elevated Craft Upgrade:
 * Animated Phased-Array Radar Wavefront Deflection, S-Duct RAM Absorption,
 * and Dynamic RCS Sphere Shrinkage Telemetry HUD built on `MechanismSimKit`.
 */
export const RadarWaveSim: React.FC<{
  mode: RadarWaveSimMode;
  vertical?: boolean;
  rcsPreset?: RcsHudPreset;
}> = ({ mode, vertical = false, rcsPreset = "full-sweep" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  if (mode === "deflection") {
    return <DeflectionSimulator frame={frame} p={p} vertical={vertical} />;
  }
  if (mode === "s-duct") {
    return <SDuctAbsorptionSimulator frame={frame} p={p} vertical={vertical} />;
  }
  return <RcsShrinkageHudSimulator frame={frame} p={p} vertical={vertical} rcsPreset={rcsPreset} />;
};

/** Mode 1: Conventional 90-deg Corner Reflector vs. Flying-Wing Specular Deflection */
const DeflectionSimulator: React.FC<{ frame: number; p: number; vertical: boolean }> = ({
  frame,
  p,
  vertical,
}) => {
  // Pulse wave propagation phase
  const waveCycle = (frame % 48) / 48;
  const splitProgress = interpolate(p, [0.35, 0.52], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const showStealth = vertical ? splitProgress > 0.45 : true;

  if (vertical) {
    // 1080x1920 vertical physics simulator (respecting right >= 175px safe rail!)
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
        {/* Architectural Blueprint Navy drafting grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: [
              "linear-gradient(rgba(244,241,234,0.045) 1px, transparent 1px)",
              "linear-gradient(90deg, rgba(244,241,234,0.045) 1px, transparent 1px)",
            ].join(", "),
            backgroundSize: "64px 64px",
          }}
        />
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Top panel: Conventional 90° Tailfin Corner Reflector */}
          <rect x={68} y={385} width={830} height={375} fill="rgba(14,42,77,0.34)" stroke="rgba(244,241,234,0.2)" strokeWidth={1.5} />
          <text x={94} y={425} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} letterSpacing={2.5}>
            CONVENTIONAL 90° TAILFIN // CORNER REFLECTOR
          </text>
          {/* Emitter */}
          <circle cx={155} cy={605} r={14} fill={EDITORIAL.boneWhite} />
          <circle cx={155} cy={605} r={24 + waveCycle * 34} fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={2} opacity={1 - waveCycle} />
          <text x={155} y={668} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={14} textAnchor="middle">
            X-BAND RADAR
          </text>

          {/* Conventional fuselage + 90-deg tailfin */}
          <path d="M 600 615 L 760 615 L 760 475 L 730 475 L 710 575 L 600 590 Z" fill="#1E293B" stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
          {/* Incoming radar stream -> 90 deg double bounce straight back! */}
          <FlowStream d="M 175 600 L 725 600" color={EDITORIAL.oxidizedBrass} width={4} speedPxPerFrame={4.5} />
          <FlowStream d="M 725 585 L 725 540 L 185 540" color={EDITORIAL.signalCrimson} width={5} speedPxPerFrame={5.0} />
          <ForceVectorOverlay x1={680} y1={518} x2={340} y2={518} label="100% ECHO RETURN" color={EDITORIAL.crimsonText} enterFrame={18} />

          {/* Bottom panel: Stealth Faceted / Blended Deflection */}
          <rect
            x={68}
            y={790}
            width={830}
            height={385}
            fill={showStealth ? "rgba(14,42,77,0.62)" : "rgba(14,42,77,0.22)"}
            stroke={EDITORIAL.oxidizedBrass}
            strokeWidth={2}
          />
          <text x={94} y={830} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} letterSpacing={2.5}>
            STEALTH 35° CHINE // SPECULAR DEFLECTION
          </text>
          <circle cx={155} cy={1010} r={14} fill={EDITORIAL.boneWhite} />
          <circle cx={155} cy={1010} r={24 + waveCycle * 34} fill="none" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} opacity={1 - waveCycle} />
          {/* Sleek slanted flying-wing airfoil cross-section */}
          <polygon points="560,1030 705,968 830,1024 705,1042" fill="#111827" stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
          {/* Incoming waves deflected 45°+ upward into empty sky */}
          <FlowStream d="M 175 1010 L 645 994" color={EDITORIAL.oxidizedBrass} width={4} speedPxPerFrame={4.5} />
          <FlowStream d="M 645 994 L 440 848" color={EDITORIAL.boneWhite} width={4} speedPxPerFrame={5.2} dashArray="14 14" />
          <FlowStream d="M 175 1026 L 620 1026" color={EDITORIAL.oxidizedBrass} width={3.5} speedPxPerFrame={4.2} opacity={0.7} />
          <FlowStream d="M 620 1026 L 460 1152" color={EDITORIAL.boneWhite} width={3.5} speedPxPerFrame={4.8} dashArray="14 14" opacity={0.75} />
          <ForceVectorOverlay x1={640} y1={968} x2={480} y2={858} label="DEFLECTED 48° AWAY" color={EDITORIAL.oxidizedBrass} enterFrame={40} labelDx={142} labelDy={-16} />
          <text x={104} y={1142} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} textAnchor="start">
            RECEIVER RETURN: ~0.00%
          </text>
        </svg>
      </AbsoluteFill>
    );
  }

  // 1920x1080 Side-by-Side Phased-Array Radar Wavefront Simulator
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(rgba(244,241,234,0.04) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(244,241,234,0.04) 1px, transparent 1px)",
          ].join(", "),
          backgroundSize: "72px 72px",
        }}
      />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {/* Left Viewport: Conventional Aircraft Corner-Reflector Backscatter */}
        <rect x={72} y={118} width={864} height={670} fill="rgba(17,24,39,0.55)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.5} />
        <rect x={72} y={118} width={864} height={46} fill="rgba(200,30,30,0.22)" />
        <text x={96} y={148} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} letterSpacing={2.5}>
          CASE A // CONVENTIONAL 90° TAILFIN (CORNER REFLECTOR)
        </text>

        {/* Left Radar Emitter */}
        <g transform="translate(152, 470)">
          <path d="M -26 -38 Q 8 0 -26 38" fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={4} />
          <line x1={-32} y1={0} x2={4} y2={0} stroke={EDITORIAL.boneWhite} strokeWidth={3} />
          {[0, 0.33, 0.66].map((off) => {
            const ph = (waveCycle + off) % 1;
            return (
              <path
                key={off}
                d={`M ${20 + ph * 80} ${-30 - ph * 55} Q ${48 + ph * 95} 0 ${20 + ph * 80} ${30 + ph * 55}`}
                fill="none"
                stroke={EDITORIAL.oxidizedBrass}
                strokeWidth={2.5}
                opacity={(1 - ph) * 0.85}
              />
            );
          })}
          <text x={0} y={88} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={14} textAnchor="middle">
            EMITTER DISH
          </text>
        </g>

        {/* Conventional Aircraft Profile (Fuselage + 90-degree Vertical Stabilizer) */}
        <path
          d="M 520 480 L 790 480 L 818 308 L 764 308 L 724 440 L 555 446 Z"
          fill="#1B2538"
          stroke={EDITORIAL.boneWhite}
          strokeWidth={2.5}
        />
        {/* 90-degree corner callout square */}
        <rect x={706} y={418} width={22} height={22} fill="none" stroke={EDITORIAL.crimsonText} strokeWidth={2.5} />
        <text x={690} y={396} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={15} fontWeight={700} textAnchor="end">
          90° TRAP
        </text>

        {/* Incoming Phased-Array Waves + Direct Backscatter Return */}
        <FlowStream d="M 192 462 L 732 462" color={EDITORIAL.oxidizedBrass} width={4.5} speedPxPerFrame={4.6} />
        <FlowStream d="M 192 496 L 740 496" color={EDITORIAL.oxidizedBrass} width={4} speedPxPerFrame={4.6} opacity={0.75} />
        <FlowStream d="M 734 452 L 758 378 L 198 378" color={EDITORIAL.signalCrimson} width={5.5} speedPxPerFrame={5.4} />
        <ForceVectorOverlay x1={715} y1={352} x2={315} y2={352} label="DIRECT BACKSCATTER (100 M² RCS)" color={EDITORIAL.crimsonText} enterFrame={18} />

        {/* Radar Receiver Spike Graph (Left Bottom — spike peak lowered cleanly below header line) */}
        <rect x={108} y={650} width={792} height={110} fill="rgba(9,13,20,0.88)" stroke="rgba(200,30,30,0.45)" strokeWidth={1.5} />
        <text x={128} y={676} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
          RECEIVER SIGNAL // HARD TARGET LOCK (SNR +34 dB)
        </text>
        <polyline
          points={`130,744 280,744 330,740 385,744 445,${698 + Math.sin(frame * 0.35) * 4} 475,744 560,741 720,744 875,744`}
          fill="none"
          stroke={EDITORIAL.crimsonText}
          strokeWidth={3.5}
        />

        {/* Right Viewport: Flying-Wing Stealth Specular Deflection */}
        <rect x={984} y={118} width={864} height={670} fill="rgba(14,42,77,0.42)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
        <rect x={984} y={118} width={864} height={46} fill="rgba(14,42,77,0.92)" />
        <text x={1008} y={148} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} letterSpacing={2.5}>
          CASE B // BLENDED FLYING WING (UFIMTSEV SPECULAR DEFLECTION)
        </text>

        {/* Right Radar Emitter */}
        <g transform="translate(1064, 470)">
          <path d="M -26 -38 Q 8 0 -26 38" fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={4} />
          <line x1={-32} y1={0} x2={4} y2={0} stroke={EDITORIAL.boneWhite} strokeWidth={3} />
          {[0, 0.33, 0.66].map((off) => {
            const ph = (waveCycle + off) % 1;
            return (
              <path
                key={off}
                d={`M ${20 + ph * 80} ${-30 - ph * 55} Q ${48 + ph * 95} 0 ${20 + ph * 80} ${30 + ph * 55}`}
                fill="none"
                stroke={EDITORIAL.oxidizedBrass}
                strokeWidth={2.5}
                opacity={(1 - ph) * 0.85}
              />
            );
          })}
          <text x={0} y={88} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={14} textAnchor="middle">
            EMITTER DISH
          </text>
        </g>

        {/* Sleek Stealth Wing Razor-Chine Cross Section (zero 90-degree vertical surface!) */}
        <polygon
          points="1420,486 1595,420 1776,478 1605,500"
          fill="#111827"
          stroke={EDITORIAL.boneWhite}
          strokeWidth={2.5}
        />
        {/* Incoming Rays Deflected Safely Away at 48° Up & Down */}
        <FlowStream d="M 1104 460 L 1522 448" color={EDITORIAL.oxidizedBrass} width={4.5} speedPxPerFrame={4.6} />
        <FlowStream d="M 1522 448 L 1320 220" color={EDITORIAL.boneWhite} width={4} speedPxPerFrame={5.4} dashArray="14 14" />
        <FlowStream d="M 1104 494 L 1510 494" color={EDITORIAL.oxidizedBrass} width={4} speedPxPerFrame={4.6} opacity={0.78} />
        <FlowStream d="M 1510 494 L 1365 628" color={EDITORIAL.boneWhite} width={3.5} speedPxPerFrame={5.0} dashArray="14 14" opacity={0.78} />
        <ForceVectorOverlay x1={1545} y1={408} x2={1385} y2={236} label="DEFLECTED 48° INTO SKY" color={EDITORIAL.oxidizedBrass} enterFrame={34} labelDx={156} labelDy={-14} />

        {/* Radar Receiver Flatline Graph (Right Bottom) */}
        <rect x={1020} y={650} width={792} height={110} fill="rgba(9,13,20,0.88)" stroke="rgba(200,155,84,0.45)" strokeWidth={1.5} />
        <text x={1040} y={678} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
          RECEIVER SIGNAL // BURIED IN NOISE FLOOR (0.001 M² RCS)
        </text>
        <polyline
          points={`1042,738 1190,736 1280,739 1360,735 1440,${733 + Math.sin(frame * 0.4) * 2} 1520,738 1640,736 1790,738`}
          fill="none"
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={3}
        />
      </svg>

      <StepMechanismStage
        steps={[
          { code: "STEP 01", title: "PHASED PULSE", detail: "X-band 3cm radar illuminates airframe" },
          { code: "STEP 02", title: "BANISH 90° CORNERS", detail: "Zero vertical tailfins or box seams" },
          { code: "STEP 03", title: "SPECULAR BOUNCE", detail: "Chined faces ricochet beams 48° off-axis" },
          { code: "STEP 04", title: "SILENT RECEIVER", detail: "Echo drops below ground-clutter floor" },
        ]}
      />
    </AbsoluteFill>
  );
};

/** Mode 2: Serpentine S-Duct Intake RAM Attenuation (-12 dB -> -24 dB -> -38 dB) */
const SDuctAbsorptionSimulator: React.FC<{ frame: number; p: number; vertical: boolean }> = ({
  frame,
  p,
  vertical,
}) => {
  const rotorAngle = (frame * 14) % 360;
  const bounceStage = interpolate(p, [0.1, 0.78], [0, 3], CLAMP);
  const dbLoss = Math.round(interpolate(p, [0.1, 0.78], [0, -38], CLAMP));
  const absorbedPct = ((1 - Math.pow(10, Math.min(0, dbLoss) / 10)) * 100).toFixed(2);

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: [
              "linear-gradient(rgba(244,241,234,0.04) 1px, transparent 1px)",
              "linear-gradient(90deg, rgba(244,241,234,0.04) 1px, transparent 1px)",
            ].join(", "),
            backgroundSize: "64px 64px",
          }}
        />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <rect x={68} y={440} width={830} height={740} fill="rgba(14,42,77,0.36)" stroke="rgba(244,241,234,0.22)" strokeWidth={1.5} />
          <text x={94} y={486} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} letterSpacing={2.5}>
            SERPENTINE S-DUCT // RAM ATTENUATION
          </text>

          {/* Outer Carbon S-Duct Walls (RAM lined) */}
          <path
            d="M 110 680 C 310 680, 340 845, 520 845 L 740 845"
            fill="none"
            stroke={EDITORIAL.oxidizedBrass}
            strokeWidth={14}
            strokeOpacity={0.35}
          />
          <path
            d="M 110 815 C 295 815, 340 980, 520 980 L 740 980"
            fill="none"
            stroke={EDITORIAL.oxidizedBrass}
            strokeWidth={14}
            strokeOpacity={0.35}
          />
          <path d="M 110 680 C 310 680, 340 845, 520 845 L 740 845" fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={3} />
          <path d="M 110 815 C 295 815, 340 980, 520 980 L 740 980" fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={3} />

          {/* Smooth Subsonic Airflow Curve */}
          <FlowStream d="M 105 748 C 300 748, 340 912, 520 912 L 735 912" color="#64829E" width={5} speedPxPerFrame={5.5} dashArray="22 18" opacity={0.78} />

          {/* Radar Bounces Attenuating Across RAM Walls */}
          <FlowStream d="M 110 730 L 348 758" color={EDITORIAL.crimsonText} width={5.5} speedPxPerFrame={4.8} opacity={0.95} />
          <FlowStream d="M 348 758 L 315 882" color={EDITORIAL.crimsonText} width={4.2} speedPxPerFrame={4.8} opacity={0.68} />
          <FlowStream d="M 315 882 L 490 855" color={EDITORIAL.oxidizedBrass} width={3} speedPxPerFrame={4.8} opacity={0.42} />
          <FlowStream d="M 490 855 L 555 966" color={EDITORIAL.oxidizedBrass} width={2} speedPxPerFrame={4.8} opacity={0.22} />

          {/* Attenuation Badges */}
          <text x={352} y={732} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={16} fontWeight={700}>-12 dB</text>
          <text x={240} y={918} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={16} fontWeight={700}>-24 dB</text>
          <text x={505} y={830} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={16} fontWeight={700}>-38 dB (HEAT)</text>

          {/* Buried Spinning Titanium Turbofan Face (Zero Line-of-Sight!) */}
          <g transform="translate(762, 912)">
            <circle cx={0} cy={0} r={66} fill="#1E293B" stroke={EDITORIAL.boneWhite} strokeWidth={3} />
            <g transform={`rotate(${rotorAngle})`}>
              {Array.from({ length: 12 }, (_, i) => (
                <line
                  key={i}
                  x1={0}
                  y1={0}
                  x2={Math.cos((i * Math.PI) / 6) * 58}
                  y2={Math.sin((i * Math.PI) / 6) * 58}
                  stroke="#94A3B8"
                  strokeWidth={4}
                />
              ))}
            </g>
            <circle cx={0} cy={0} r={16} fill={EDITORIAL.oxidizedBrass} />
          </g>
          <text x={762} y={1012} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={15} fontWeight={700} textAnchor="middle">
            BURIED TURBOFAN
          </text>

          {/* Telemetry Readout */}
          <rect x={94} y={1055} width={778} height={96} fill="rgba(9,13,20,0.9)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={1.5} />
          <text x={118} y={1092} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={15} letterSpacing={2}>
            RADAR ATTENUATION BEFORE FAN BLADES
          </text>
          <text x={118} y={1134} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={40} fontWeight={700}>
            {dbLoss} dB // {absorbedPct}% ABSORBED AS HEAT
          </text>
        </svg>
      </AbsoluteFill>
    );
  }

  // 1920x1080 Full Widescreen Serpentine S-Duct RAM Simulator
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(rgba(244,241,234,0.04) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(244,241,234,0.04) 1px, transparent 1px)",
          ].join(", "),
          backgroundSize: "72px 72px",
        }}
      />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {/* Main Blueprint Frame */}
        <rect x={72} y={110} width={1776} height={688} fill="rgba(14,42,77,0.34)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.5} />
        <text x={106} y={154} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} letterSpacing={3}>
          MECHANISM SIM 02 // DORSAL SERPENTINE S-DUCT & IRON-FERRITE RAM CAVITY
        </text>

        {/* Wing Cross-Section Silhouette */}
        <path
          d="M 160 415 L 430 302 L 1540 315 L 1780 445 L 1540 618 L 280 568 Z"
          fill="rgba(15,23,42,0.72)"
          stroke="rgba(244,241,234,0.22)"
          strokeWidth={2}
        />

        {/* Upper & Lower RAM-Lined Serpentine Duct Walls */}
        <path
          d="M 380 318 C 680 318, 760 470, 1080 470 L 1460 470"
          fill="none"
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={18}
          strokeOpacity={0.34}
        />
        <path
          d="M 380 436 C 650 436, 750 600, 1080 600 L 1460 600"
          fill="none"
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={18}
          strokeOpacity={0.34}
        />
        <path d="M 380 318 C 680 318, 760 470, 1080 470 L 1460 470" fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={3} />
        <path d="M 380 436 C 650 436, 750 600, 1080 600 L 1460 600" fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={3} />

        {/* Smooth Laminar Subsonic Airflow Passing Unhindered into Compressor */}
        <FlowStream d="M 180 365 C 670 365, 760 520, 1080 520 L 1455 520" color="#64829E" width={5} speedPxPerFrame={5.8} dashArray="26 18" opacity={0.8} />
        <FlowStream d="M 180 398 C 660 398, 755 552, 1080 552 L 1455 552" color="#64829E" width={4} speedPxPerFrame={5.8} dashArray="22 20" opacity={0.62} />

        {/* Radar Wavefront Entering Straight -> 4 Consecutive RAM Wall Absorptions */}
        <FlowStream d="M 160 348 L 725 398" color={EDITORIAL.crimsonText} width={6} speedPxPerFrame={5.0} opacity={0.96} />
        {bounceStage >= 0.6 && (
          <FlowStream d="M 725 398 L 690 502" color={EDITORIAL.crimsonText} width={4.5} speedPxPerFrame={5.0} opacity={0.72} />
        )}
        {bounceStage >= 1.4 && (
          <FlowStream d="M 690 502 L 965 478" color={EDITORIAL.oxidizedBrass} width={3.2} speedPxPerFrame={5.0} opacity={0.48} />
        )}
        {bounceStage >= 2.1 && (
          <FlowStream d="M 965 478 L 1115 592" color={EDITORIAL.oxidizedBrass} width={2.2} speedPxPerFrame={5.0} opacity={0.26} />
        )}

        {/* RAM Bounce Nodes & dB Attenuation Tags */}
        <circle cx={725} cy={398} r={10} fill={EDITORIAL.crimsonText} opacity={0.85} />
        <text x={745} y={376} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={16} fontWeight={700}>
          BOUNCE 1: -12 dB
        </text>
        <circle cx={690} cy={502} r={8} fill={EDITORIAL.oxidizedBrass} opacity={bounceStage >= 0.8 ? 0.85 : 0.2} />
        <text x={555} y={534} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} opacity={bounceStage >= 0.8 ? 1 : 0.2}>
          BOUNCE 2: -24 dB
        </text>
        <circle cx={965} cy={478} r={7} fill={EDITORIAL.boneWhite} opacity={bounceStage >= 1.5 ? 0.85 : 0.2} />
        <text x={1055} y={418} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="start" opacity={bounceStage >= 1.5 ? 1 : 0.2}>
          BOUNCE 3: -38 dB (THERMAL LOSS)
        </text>

        {/* Buried Spinning Titanium Compressor Wheel (Completely Shielded) */}
        <g transform="translate(1488, 535)">
          <circle cx={0} cy={0} r={74} fill="#1E293B" stroke={EDITORIAL.boneWhite} strokeWidth={3.5} />
          <g transform={`rotate(${rotorAngle})`}>
            {Array.from({ length: 16 }, (_, i) => (
              <line
                key={i}
                x1={0}
                y1={0}
                x2={Math.cos((i * Math.PI) / 8) * 66}
                y2={Math.sin((i * Math.PI) / 8) * 66}
                stroke="#94A3B8"
                strokeWidth={4}
              />
            ))}
          </g>
          <circle cx={0} cy={0} r={18} fill={EDITORIAL.oxidizedBrass} />
        </g>
        <text x={1488} y={644} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="middle">
          SHIELDED TITANIUM FAN
        </text>
        <text x={1488} y={668} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} textAnchor="middle">
          ZERO DIRECT RADAR LINE-OF-SIGHT
        </text>

        {/* Live Telemetry Box (Top Right — widened to 600px with physically dynamic dB->% readout) */}
        <rect x={1212} y={145} width={600} height={116} fill="rgba(9,13,20,0.92)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={1.5} />
        <text x={1238} y={178} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
          LIVE S-DUCT ATTENUATION
        </text>
        <text x={1238} y={230} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={38} fontWeight={700}>
          {dbLoss} dB // {absorbedPct}% ABSORBED
        </text>

        {/* Airflow Label */}
        <ForceVectorOverlay x1={210} y1={310} x2={365} y2={342} label="SUBSONIC AIRFLOW" color="#64829E" enterFrame={12} pulse={false} labelDx={0} labelDy={-14} />
      </svg>

      <StepMechanismStage
        steps={[
          { code: "STAGE 01", title: "DORSAL INLET", detail: "Wing hides intake from ground radar" },
          { code: "STAGE 02", title: "S-CURVE BEND", detail: "Blocks straight sightline to compressor" },
          { code: "STAGE 03", title: "RAM WALL TRAPS", detail: "4 bounces strip -38 dB into silent heat" },
          { code: "STAGE 04", title: "CLEAN THRUST", detail: "Air curves freely into 4 buried turbofans" },
        ]}
      />
    </AbsoluteFill>
  );
};

/** Mode 3: Dynamic RCS Sphere Shrinkage Telemetry HUD + Fourth-Root Detection Range Scope */
const RcsShrinkageHudSimulator: React.FC<{
  frame: number;
  p: number;
  vertical: boolean;
  rcsPreset: RcsHudPreset;
}> = ({ frame, p, vertical, rcsPreset }) => {
  const sweepDeg = (frame * 3.8) % 360;
  const isB52Anchor = rcsPreset === "b52-anchor";

  // "b52-anchor" aligns Ch01 Beat 3 exactly to the narrator revealing B-52 Stratofortress (100 m²) at p=0.45..1.0;
  // "full-sweep" shrinks progressively from B-52 (100 m²) -> F-15 (25 m²) -> F-16 (1.2 m²) -> B-2 (0.001 m²).
  const sphereRadius = isB52Anchor
    ? interpolate(p, [0.05, 0.35, 0.56, 0.92], [38, 118, 192, 196], {
        ...CLAMP,
        easing: Easing.inOut(Easing.cubic),
      })
    : interpolate(p, [0.06, 0.34, 0.62, 0.86], [190, 118, 46, 7], {
        ...CLAMP,
        easing: Easing.inOut(Easing.cubic),
      });
  const rangeKm = isB52Anchor
    ? Math.round(interpolate(p, [0.05, 0.56], [115, 400], { ...CLAMP, easing: Easing.inOut(Easing.cubic) }))
    : Math.round(interpolate(p, [0.06, 0.86], [400, 40], { ...CLAMP, easing: Easing.inOut(Easing.cubic) }));
  const isStealthStage = !isB52Anchor && p > 0.75;

  const stageLabel = isB52Anchor
    ? p < 0.24
      ? { name: "F-16 FIGHTING FALCON", rcs: "1.2 m²", analogy: "COMPACT MOTORCYCLE" }
      : p < 0.44
        ? { name: "F-15 EAGLE", rcs: "25.0 m²", analogy: "BOX TRUCK ECHO" }
        : { name: "B-52 STRATOFORTRESS", rcs: "100.0 m²", analogy: "FLYING BARN DOOR" }
    : p < 0.3
      ? { name: "B-52 STRATOFORTRESS", rcs: "100.0 m²", analogy: "FLYING BARN DOOR" }
      : p < 0.56
        ? { name: "F-15 EAGLE", rcs: "25.0 m²", analogy: "BOX TRUCK ECHO" }
        : p < 0.78
          ? { name: "F-16 FIGHTING FALCON", rcs: "1.2 m²", analogy: "COMPACT MOTORCYCLE" }
          : { name: "B-2 SPIRIT STEALTH", rcs: "0.001 m²", analogy: "SINGLE BUMBLEBEE" };

  const cx = vertical ? 485 : 530;
  const cy = vertical ? 790 : 470;
  const maxR = vertical ? 290 : 300;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(rgba(244,241,234,0.04) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(244,241,234,0.04) 1px, transparent 1px)",
          ].join(", "),
          backgroundSize: "72px 72px",
        }}
      />

      <svg
        width={vertical ? 1080 : 1920}
        height={vertical ? 1920 : 1080}
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Radar Polar Scope Rings */}
        {[1, 0.75, 0.5, 0.25].map((frac) => (
          <circle
            key={frac}
            cx={cx}
            cy={cy}
            r={maxR * frac}
            fill={frac === 1 ? "rgba(14,42,77,0.34)" : "none"}
            stroke="rgba(244,241,234,0.2)"
            strokeWidth={frac === 1 ? 2 : 1}
            strokeDasharray={frac === 0.5 ? "6 6" : undefined}
          />
        ))}
        <line x1={cx - maxR} y1={cy} x2={cx + maxR} y2={cy} stroke="rgba(244,241,234,0.16)" strokeWidth={1} />
        <line x1={cx} y1={cy - maxR} x2={cx} y2={cy + maxR} stroke="rgba(244,241,234,0.16)" strokeWidth={1} />

        {/* Rotating Radar Sweep Wedge */}
        <g transform={`translate(${cx}, ${cy}) rotate(${sweepDeg})`}>
          <path
            d={`M 0 0 L ${maxR} 0 A ${maxR} ${maxR} 0 0 0 ${maxR * Math.cos(-0.42)} ${maxR * Math.sin(-0.42)} Z`}
            fill="rgba(200,155,84,0.18)"
          />
          <line x1={0} y1={0} x2={maxR} y2={0} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
        </g>

        {/* Dynamic Shrinking RCS Signature Sphere */}
        <circle
          cx={cx}
          cy={cy}
          r={sphereRadius * 1.24}
          fill={isStealthStage ? "rgba(200,155,84,0.22)" : "rgba(200,30,30,0.20)"}
        />
        <circle
          cx={cx}
          cy={cy}
          r={sphereRadius}
          fill={isStealthStage ? EDITORIAL.oxidizedBrass : EDITORIAL.signalCrimson}
          fillOpacity={0.78}
          stroke={EDITORIAL.boneWhite}
          strokeWidth={2.5}
        />

        {/* Caliper Label */}
        <text x={cx} y={cy - maxR - 20} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="middle" letterSpacing={2.5}>
          DYNAMIC RCS SPHERE TELEMETRY // R ∝ RCS^(1/4)
        </text>
        <text x={cx} y={cy + maxR + 38} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} textAnchor="middle">
          SAM DETECTION RADIUS: {rangeKm} KM
        </text>
      </svg>

      {/* Right / Lower Telemetry Readout & ScaleComparator */}
      <div
        style={{
          position: "absolute",
          left: vertical ? SAFE_9X16.left : 950,
          right: vertical ? SAFE_9X16.right : 86,
          top: vertical ? 1155 : 152,
          display: "flex",
          flexDirection: "column",
          gap: vertical ? 18 : 26,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(14, 42, 77, 0.86)",
            borderLeft: `5px solid ${isStealthStage ? EDITORIAL.oxidizedBrass : EDITORIAL.signalCrimson}`,
            padding: vertical ? "18px 22px" : "24px 30px",
          }}
        >
          <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 2.5, color: EDITORIAL.oxidizedBrass }}>
            ACTIVE PROFILE // {stageLabel.analogy}
          </div>
          <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.96, marginTop: 6 }}>
            {stageLabel.name}
          </div>
          <div style={{ fontFamily: FONTS.mono, fontSize: vertical ? 34 : 42, fontWeight: 700, color: isStealthStage ? EDITORIAL.oxidizedBrass : EDITORIAL.crimsonText, marginTop: 8 }}>
            RCS: {stageLabel.rcs}
          </div>
        </div>

        {!vertical && (
          <ScaleComparator
            title="RADAR CROSS-SECTION REDUCTION (LOG SCALE)"
            enterFrame={14}
            items={[
              { label: "B-52 Stratofortress", metric: "100.0 m²", ratio: 1.0 },
              { label: "F-15 Eagle", metric: "25.0 m²", ratio: 0.62 },
              { label: "F-16 Fighting Falcon", metric: "1.2 m²", ratio: 0.28 },
              { label: "B-2 Spirit (52m Wing)", metric: "0.001 m²", ratio: 0.04, highlight: true },
            ]}
          />
        )}
      </div>

      {!vertical && (
        <StepMechanismStage
          steps={[
            { code: "100 M²", title: "B-52 BARN DOOR", detail: "Detected from 400+ km away" },
            { code: "25 M²", title: "F-15 FIGHTER", detail: "Twin vertical tails bounce radar" },
            { code: "1.2 M²", title: "F-16 COMPACT", detail: "Smaller fuselage trims echo" },
            { code: "0.001 M²", title: "B-2 BUMBLEBEE", detail: "10× shorter detection dome (40 km)" },
          ]}
        />
      )}
    </AbsoluteFill>
  );
};
