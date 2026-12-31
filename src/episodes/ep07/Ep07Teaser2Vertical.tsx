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
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  directionalMaskSweep,
  hardBeatFlashCut,
  shutterIrisWipe,
  SplitCompareReveal,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { LifeSupportSpineSim } from "./LifeSupportSpineSim";
import { WindVortexTaperSim } from "./WindVortexTaperSim";
import { getEp07Teaser } from "./ep07Data";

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
          fontSize: 62,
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

/** VBeat 1 (Frame 0 SplitCompareReveal + 4K-Sourced 9:16 Seamless Moving Wind Clouds & Sleek Tapered Spire B-Roll) */
const VBeat01WindSplitColdOpen: React.FC = () => (
  <SplitCompareReveal
    vertical
    leftVideoSrc="media/ep07/broll_v03_upward_wind_clouds_v.mp4"
    leftImageSrc="media/ep07/burj_vs_clouds_plate.jpg"
    rightVideoSrc="media/ep07/broll_v02_tapered_spire_v.mp4"
    rightImageSrc="media/ep07/ep07_thumb_hero.jpg"
    leftTag="180 KM/H · JET GUSTS"
    rightTag="TRI-PETAL Y-TAPER · -62%"
    headline="CONFUSING 180 KM/H WIND"
  />
);

/** VBeat 2: Boundary-Layer Wind Tunnel Smoke Plate — Why Blunt Box Towers Whip Sideways */
const VBeat02BluntTowerResonance: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep07/broll_v04_taipei_tmd_v.mp4"
      imageSrc="media/ep07/wind_tunnel_smoke_plate.jpg"
      preset="tension-push"
      darken={0.38}
      lightBeam="bone"
      particles={false}
      seed="ep07-t2-b2"
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "linear-gradient(180deg, rgba(6, 10, 18, 0.86) 0%, rgba(6, 10, 18, 0.58) 26%, transparent 54%)",
        pointerEvents: "none",
      }}
    />
    <VerticalTopHook
      eyebrow="KÁRMÁN VORTEX SHEDDING"
      headline="Blunt Corners Whip Sideways"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 3: Vertical Animated Kármán Vortex-Shedding Wind-Tunnel Taper Simulator */
const VBeat03KarmanVortexSim: React.FC = () => (
  <AbsoluteFill>
    <WindVortexTaperSim mode="karman-vortex" vertical />
    <VerticalTopHook
      eyebrow="JEDDAH TRI-PETAL Y-TAPER"
      headline="Scrambling Vortex Frequencies"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4: Vertical 800-Ton Tuned Mass Damper (TMD) Pendulum Counterweight Simulator */
const VBeat04TmdPendulumSim: React.FC = () => (
  <AbsoluteFill>
    <WindVortexTaperSim mode="tmd-counterweight" vertical />
    <VerticalTopHook
      eyebrow="800-TON STEEL PENDULUM"
      headline="Swinging 180° Against Wind"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 5: Vertical Thermal Stack-Effect 84 km/h Shaft Winds & Refuge Floors Simulator */
const VBeat05StackEffectSim: React.FC = () => (
  <AbsoluteFill>
    <LifeSupportSpineSim mode="stack-effect" vertical />
    <VerticalTopHook
      eyebrow="84 KM/H INDOOR DRAFTS"
      headline="A 1KM Vertical Spaceship"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Outro): Vertical DepthLayeredHero on EMPTY Wind Tunnel Chamber + 800-Ton TMD Cutout */
const VBeat06TmdOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep07/empty_wind_tunnel_chamber.jpg"
      fgCutoutSrc="media/ep07/tmd_pendulum_cutout.png"
      giantBackText="800T"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={310}
      giantTopPx={470}
      fgWidthPx={410}
      fgBottomPx={490}
      bgDarken={0.36}
      cameraDirection="push-in"
    />
    <VerticalTopHook
      eyebrow="FULL BREAKDOWN LIVE NOW"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep07Teaser2Vertical: React.FC = () => {
  const t = getEp07Teaser("teaser2");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const durs = computeTransitionDurations(t.beats, TRANSITION_FRAMES, t.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/whoosh.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <VBeat01WindSplitColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02BluntTowerResonance />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03KarmanVortexSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04TmdPendulumSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <VBeat05StackEffectSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <VBeat06TmdOutro />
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
