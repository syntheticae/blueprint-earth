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
import { ChalkMarlStrataSim } from "./ChalkMarlStrataSim";
import { TbmBreakthroughSim } from "./TbmBreakthroughSim";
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

/** VBeat 1 (Frame 0 v7.3 LiveFootageKineticSlam + Native 4K Vertical Cargo Ship Strait B-Roll — ZERO cream!) */
const VBeat01KineticSlamColdOpen: React.FC = () => (
  <LiveFootageKineticSlam
    vertical
    videoSrc="media/ep09/broll_v03_cargo_sea_v.mp4"
    imageSrc="media/ep09/dover_cliffs_strait_plate.jpg"
    eyebrow="37.9 KM UNDER THE OCEAN"
    lines={["75 METERS BELOW", "500 DAILY SHIPS"]}
    subline="ZERO OCEAN LEAKING ONTO THE RAILS"
    accent={EDITORIAL.oxidizedBrass}
  />
);

/** VBeat 2: Vertical v7.3 GeologicalStrataCrossSection — Flood Above vs Crush Below */
const VBeat02GeologicalViseSim: React.FC = () => (
  <AbsoluteFill>
    <ChalkMarlStrataSim mode="seabed-strata-corridor" vertical />
    <VerticalTopHook
      eyebrow="GEOLOGICAL VISE"
      headline="Flood Above · Crush Below"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 3: Vertical Folded Tectonic Bedsheet — Winding 25m Waterproof Chalk Marl Corridor */
const VBeat03WindingChalkMarlSim: React.FC = () => (
  <AbsoluteFill>
    <ChalkMarlStrataSim mode="3d-winding-profile" vertical />
    <VerticalTopHook
      eyebrow="25-METER WATERPROOF RIBBON"
      headline="The Chalk Marl Path"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4: Vertical Blind 38km Laser-Theodolite Rendezvous — Dec 1, 1990 358mm Accuracy */
const VBeat04BlindBreakthroughSim: React.FC = () => (
  <AbsoluteFill>
    <TbmBreakthroughSim mode="laser-rendezvous-358mm" vertical />
    <VerticalTopHook
      eyebrow="DEC 1, 1990 · BLIND BREAKTHROUGH"
      headline="358mm Under The Sea"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 5: Vertical 11-Bar Submarine EPB & 6-Segment Keystone Ring Simulator */
const VBeat05ElevenBarKeystoneSim: React.FC = () => (
  <AbsoluteFill>
    <TbmBreakthroughSim mode="open-vs-epb-tbm" vertical />
    <VerticalTopHook
      eyebrow="11 BARS OF SEAWATER"
      headline="120-Year Keystone Rings"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Outro): Vertical DepthLayeredHero on EMPTY Chalk Marl Cavern + 6-Segment Concrete Keystone Ring Cutout (<=2x reuse) */
const VBeat06BlueprintOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep09/empty_chalk_marl_cavern.jpg"
      fgCutoutSrc="media/ep09/concrete_keystone_ring_cutout.png"
      giantBackText="38KM"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={310}
      giantTopPx={495}
      fgWidthPx={455}
      fgBottomPx={540}
      bgDarken={0.34}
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

export const Ep09Teaser1Vertical: React.FC = () => {
  const t = getEp09Teaser("teaser1");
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
          <VBeat01KineticSlamColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02GeologicalViseSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03WindingChalkMarlSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04BlindBreakthroughSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <VBeat05ElevenBarKeystoneSim />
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
