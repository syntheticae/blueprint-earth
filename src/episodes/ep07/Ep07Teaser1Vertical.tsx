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
  SplitCompareReveal,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { ConcretePumpFoundationSim } from "./ConcretePumpFoundationSim";
import { ElevatorRopeSnapSim } from "./ElevatorRopeSnapSim";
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

/** VBeat 1 (Frame 0 SplitCompareReveal + 4K-Sourced Native 9:16 Seamless Moving B-Roll — ZERO cream newsprint!) */
const VBeat01SplitCompareColdOpen: React.FC = () => (
  <SplitCompareReveal
    vertical
    leftVideoSrc="media/ep07/broll_v01_burj_night_v.mp4"
    leftImageSrc="media/ep07/burj_vs_clouds_plate.jpg"
    rightVideoSrc="media/ep07/broll_v02_tapered_spire_v.mp4"
    rightImageSrc="media/ep07/ep07_thumb_hero.jpg"
    leftTag="828M · BURJ KHALIFA"
    rightTag="1,000M · JEDDAH TOWER"
    headline="WHY STEEL SNAPS AT 500M"
  />
);

/** VBeat 2: Monumental Empty 1KM Elevator Shaft Void — 19-Ton Steel Cable Self-Weight Cliff */
const VBeat02SteelSelfWeightCliff: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep07/empty_elevator_shaft_void.jpg"
      preset="tension-push"
      darken={0.34}
      lightBeam="bone"
      particles={false}
      seed="ep07-t1-b2"
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "linear-gradient(180deg, rgba(6, 10, 18, 0.84) 0%, rgba(6, 10, 18, 0.54) 26%, transparent 52%)",
        pointerEvents: "none",
      }}
    />
    <VerticalTopHook
      eyebrow="19 TONS OF DEAD STEEL ROPE"
      headline="The 500-Meter Yield Cliff"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 3: Vertical Animated Steel vs Carbon-Fiber Elevator Rope Self-Weight Snap Simulator */
const VBeat03SteelVsCarbonSim: React.FC = () => (
  <AbsoluteFill>
    <ElevatorRopeSnapSim mode="steel-vs-carbon" vertical />
    <VerticalTopHook
      eyebrow="KONE CARBON ULTRAROPE"
      headline="90% Lighter · 1KM Single Shaft"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4: Vertical 600-Meter High-Pressure Concrete Pumping Simulator */
const VBeat04ConcretePumpSim: React.FC = () => (
  <AbsoluteFill>
    <ConcretePumpFoundationSim mode="concrete-pump" vertical />
    <VerticalTopHook
      eyebrow="250-BAR PISTON PUMPS"
      headline="Shooting Liquid Rock 600M Up"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 5: Vertical 105-Meter Deep 270-Pile Raft Foundation Simulator */
const VBeat05PiledRaftSim: React.FC = () => (
  <AbsoluteFill>
    <ConcretePumpFoundationSim mode="piled-raft" vertical />
    <VerticalTopHook
      eyebrow="JEDDAH RESTART · 2025–2026"
      headline="270 Piles · 105M Deep"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Outro): Vertical DepthLayeredHero on EMPTY Desert Twilight Horizon + Jeddah Needle Cutout Seated In Shadow */
const VBeat06BlueprintOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep07/empty_desert_sky_horizon.jpg"
      fgCutoutSrc="media/ep07/jeddah_needle_cutout.png"
      giantBackText="1KM"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={315}
      giantTopPx={470}
      fgWidthPx={235}
      fgBottomPx={410}
      bgDarken={0.34}
      cameraDirection="pull-out"
    />
    {/* Soft twilight coastal horizon mist blending needle base organically into the dark shoreline */}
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
      eyebrow="FULL STRUCTURAL BLUEPRINT LIVE"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep07Teaser1Vertical: React.FC = () => {
  const t = getEp07Teaser("teaser1");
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
          <VBeat01SplitCompareColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02SteelSelfWeightCliff />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03SteelVsCarbonSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04ConcretePumpSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <VBeat05PiledRaftSim />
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
