import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  directionalMaskSweep,
  hardBeatFlashCut,
  LiveFootageKineticSlam,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { PistonReliefAeroSim } from "./PistonReliefAeroSim";
import { ThermalLifeboatScadaSim } from "./ThermalLifeboatScadaSim";
import { getEp09Teaser } from "./ep09Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 14;

/** Clean 9:16 Reels/Shorts top editorial lockup strictly respecting right-rail safe zone (>= 175px) */
const VerticalTopHook: React.FC<{ eyebrow: string; headline: string; accent?: string }> = ({
  eyebrow,
  headline,
  accent = EDITORIAL.oxidizedBrass,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 20, stiffness: 165 } });
  const eyebrowColor = accent === EDITORIAL.signalCrimson ? EDITORIAL.crimsonText : accent;

  return (
    <div
      style={{
        position: "absolute",
        top: 168,
        left: SAFE_9X16.left,
        right: SAFE_9X16.right,
        opacity: enter,
        transform: `translateY(${(1 - enter) * 18}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 3.0,
          color: eyebrowColor,
          textTransform: "uppercase",
          textShadow: "0 3px 14px rgba(0,0,0,0.95)",
          marginBottom: 8,
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          fontFamily: FONTS.condensed,
          fontSize: 60,
          fontWeight: 700,
          lineHeight: 0.96,
          letterSpacing: 0.5,
          color: EDITORIAL.boneWhite,
          textTransform: "uppercase",
          textShadow: "0 6px 28px rgba(0,0,0,0.95)",
        }}
      >
        {headline}
      </div>
      <div style={{ width: 130, height: 3.5, backgroundColor: accent, marginTop: 14 }} />
    </div>
  );
};

/** VBeat 1 (Frame 0 v7.3 LiveFootageKineticSlam + Native 4K Vertical Rail Tunnel POV B-Roll — ZERO cream!) */
const VBeat01KineticSlamColdOpen: React.FC = () => (
  <LiveFootageKineticSlam
    vertical
    videoSrc="media/ep09/broll_v01_tunnel_pov_v.mp4"
    imageSrc="media/ep09/ep09_thumb_hero.jpg"
    eyebrow="160 KM/H IN A CONCRETE PIPE"
    lines={["160 KM/H", "AIR SYRINGE"]}
    subline="50 KM CHANNEL TUNNEL AERODYNAMICS"
    accent={EDITORIAL.oxidizedBrass}
  />
);

/** VBeat 2: Vertical v7.3 PressureWaveTube — Unvented +4.2 kPa Nose Wall (1:1 Audio-Visual Match) */
const VBeat02AirWallSim: React.FC = () => (
  <AbsoluteFill>
    <PistonReliefAeroSim mode="sealed-bore-airwall" vertical />
    <VerticalTopHook
      eyebrow="PISTON-EFFECT BLOCKAGE"
      headline="+4.2 kPa Air Wall"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 3: Vertical v7.3 PressureWaveTube — 187 Overhead 250m Relief Arches (-30% Drag) */
const VBeat03ReliefArchesSim: React.FC = () => (
  <AbsoluteFill>
    <PistonReliefAeroSim mode="250m-relief-ducts" vertical />
    <VerticalTopHook
      eyebrow="187 OVERHEAD ARCHES"
      headline="-30% Drag Every 250m"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4: Vertical ThermalGradientTube — 480 km Bare Steel 3°C Undersea Chilled-Water Radiator */
const VBeat04ChilledPipesSim: React.FC = () => (
  <AbsoluteFill>
    <ThermalLifeboatScadaSim mode="480km-chilled-radiator" vertical />
    <VerticalTopHook
      eyebrow="480 KM CHILLED PIPES"
      headline="3°C Undersea Radiator"
      accent="#60A5FA"
    />
  </AbsoluteFill>
);

/** VBeat 5: Vertical +50 Pa Central Service Tunnel Fire-Lock Airlock (1996 & 2008: 0 Fatalities!) */
const VBeat05Plus50PaAirlockSim: React.FC = () => (
  <AbsoluteFill>
    <ThermalLifeboatScadaSim mode="plus50pa-fire-airlock" vertical />
    <VerticalTopHook
      eyebrow="+50 PA CENTRAL AIRLOCK"
      headline="1,000°C Fires · 0 Deaths"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Outro): Vertical DepthLayeredHero on EMPTY Service Tunnel Corridor + Fireproof Steel Blast Door Cutout (+50Pa Theme, <=2x reuse) */
const VBeat06BlueprintOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep09/empty_service_tunnel_corridor.jpg"
      fgCutoutSrc="media/ep09/blast_door_cutout.png"
      giantBackText="+50PA"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={300}
      giantTopPx={495}
      fgWidthPx={400}
      fgBottomPx={540}
      bgDarken={0.36}
      cameraDirection="pull-out"
    />
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 540,
        backgroundImage:
          "linear-gradient(180deg, transparent 0%, rgba(7, 11, 18, 0.72) 28%, rgba(7, 11, 18, 0.96) 60%, #070B12 100%)",
        pointerEvents: "none",
      }}
    />
    <VerticalTopHook
      eyebrow="FULL 50KM BLUEPRINT LIVE"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep09Teaser2Vertical: React.FC = () => {
  const t = getEp09Teaser("teaser2");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const durs = computeTransitionDurations(t.beats, TRANSITION_FRAMES, t.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <VBeat01KineticSlamColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02AirWallSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03ReliefArchesSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04ChilledPipesSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <VBeat05Plus50PaAirlockSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <VBeat06BlueprintOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={t.words} mode="karaoke9x16" />

      <Audio src={staticFile(t.narrationFile)} volume={1.0} />
      <Audio src={staticFile(t.bgmFile)} volume={0.28} />
      <Sequence from={0} durationInFrames={42}>
        <Audio src={staticFile("audio/sfx/chapter_sting.wav")} volume={0.5} />
      </Sequence>
      {triggers.map((tr, i) => (
        <Sequence key={i} from={tr} durationInFrames={42}>
          <Audio src={staticFile(sfxFiles[i % sfxFiles.length])} volume={0.48} />
        </Sequence>
      ))}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
