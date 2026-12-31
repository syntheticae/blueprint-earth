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
  matchCutZoom,
  TelemetryCountdownHook,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { HullBendingStressSim } from "./HullBendingStressSim";
import { NonlinearWaveFocusSim } from "./NonlinearWaveFocusSim";
import { WavePressureComparator } from "./WavePressureComparator";
import { getEp06Teaser } from "./ep06Data";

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

/** VBeat 1 (Frame 0 TelemetryCountdownHook + Native 9:16 Seamless Storm Ocean B-Roll — ZERO cream newsprint!) */
const VBeat01TelemetryColdOpen: React.FC = () => (
  <TelemetryCountdownHook
    vertical
    videoSrc="media/ep06/broll_v01_storm_waves.mp4"
    imageSrc="media/ep06/ep06_thumb_hero.jpg"
    startValue={12}
    targetValue={30}
    unit="M"
    label="NORTH SEA · DRAUPNER LASER PROOF"
    accent={EDITORIAL.oxidizedBrass}
  />
);

/** VBeat 2: Native 9:16 Dark Swells B-Roll — Linear Math Failed */
const VBeat02LinearFailed: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep06/broll_v04_dark_swells.mp4"
      imageSrc="media/ep06/empty_ocean_trough.jpg"
      preset="tension-push"
      darken={0.38}
      lightBeam="bone"
      particles={false}
      seed="ep06-t1-b2"
    />
    <VerticalTopHook
      eyebrow="1 IN 10,000 YEARS MYTH"
      headline="Waves Become Energy Vampires"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 3: Vertical Animated Benjamin-Feir Nonlinear Wave-Focusing Simulator */
const VBeat03BenjaminFeirSim: React.FC = () => (
  <AbsoluteFill>
    <NonlinearWaveFocusSim mode="benjamin-feir" vertical />
    <VerticalTopHook
      eyebrow="BENJAMIN-FEIR INSTABILITY"
      headline="Stealing Energy From Neighbors"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4: Vertical 100 T/M² Slamming Pressure Comparator (60 SUVs on a Dining Table) */
const VBeat04SlammingPressure: React.FC = () => (
  <AbsoluteFill>
    <WavePressureComparator mode="pressure" vertical />
    <VerticalTopHook
      eyebrow="10× SHIP DESIGN LIMIT"
      headline="100 Tons Per Square Meter"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 5: Vertical Animated 300m Ship Hull Hogging & Sagging Keel-Snap Simulator */
const VBeat05HullSnapSim: React.FC = () => (
  <AbsoluteFill>
    <HullBendingStressSim mode="hogging-sagging" vertical />
    <VerticalTopHook
      eyebrow="100,000-TON HULL GIRDER"
      headline="Snapped Clean In Half"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Outro): Vertical DepthLayeredHero on EMPTY Storm Horizon + Draupner Rig Cutout */
const VBeat06BlueprintOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep06/empty_storm_horizon.jpg"
      fgCutoutSrc="media/ep06/draupner_rig_cutout.png"
      giantBackText="30M"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={310}
      giantTopPx={470}
      fgWidthPx={540}
      fgBottomPx={490}
      bgDarken={0.36}
      cameraDirection="pull-out"
    />
    <VerticalTopHook
      eyebrow="FULL PHYSICS BREAKDOWN LIVE"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep06Teaser1Vertical: React.FC = () => {
  const t = getEp06Teaser("teaser1");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const durs = computeTransitionDurations(t.beats, TRANSITION_FRAMES, t.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <VBeat01TelemetryColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02LinearFailed />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03BenjaminFeirSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04SlammingPressure />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <VBeat05HullSnapSim />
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
