import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { BlueprintLogoMark, DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  AeroelasticFlutterSim,
  AnnotatedCutawayOverlay,
  architecturalSplitPush,
  BrollMontageReel,
  directionalMaskSweep,
  KineticPhraseSlam,
  matchCutZoom,
  shutterIrisWipe,
  SplitCompareReveal,
} from "../../components/v6";
import {
  computeSubShots,
  computeTransitionDurations,
  computeTransitionTriggerFrames,
  findWordFrame,
} from "../../lib/autoBeatTimeline";
import { Ep12AudioBed } from "./Ep12AudioBed";
import { getEp12Chapter } from "./ep12Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Opening Archetype: SplitCompareReveal — 1940 Tacoma 68 km/h vs 2022 1915 Canakkale 300 km/h) */
const Beat01SplitCompareColdOpen: React.FC<{ wordHitFrame: number }> = ({ wordHitFrame }) => {
  const frame = useCurrentFrame();
  const phase2Start = Math.max(120, wordHitFrame);
  const showPhase2 = frame >= phase2Start;
  return (
    <AbsoluteFill>
      <SplitCompareReveal
        leftImageSrc="media/ep12/archival_tacoma_1940_plate.jpg"
        rightImageSrc="media/ep12/ep12_thumb_hero.jpg"
        rightVideoSrc="media/ep12/broll_01_red_bridge_fog_4k.mp4"
        leftTag="1940 TACOMA NARROWS • 68 KM/H"
        rightTag="2022 1915 CANAKKALE • 300 KM/H"
        headline={showPhase2 ? "2,023 METERS • ZERO TREMOR" : "68 KM/H VS 300 KM/H"}
      />
      {showPhase2 && (
        <KineticPhraseSlam
          eyebrow="DARDANELLES STRAIT // WORLD RECORD SPAN"
          phrase="4.4× FASTER WIND"
          accent={EDITORIAL.oxidizedBrass}
          enterFrame={phase2Start}
          align="right"
          fontSize={78}
          style={{ top: 196, bottom: undefined }}
        />
      )}
    </AbsoluteFill>
  );
};

/** Beat 2 (v8 BrollMontageReel — 6 distinct 4K/archival cuts @ ~4.6s/clip debunking resonance myth) */
const Beat02ResonanceMythMontage: React.FC = () => (
  <BrollMontageReel
    clips={[
      {
        imageSrc: "media/ep12/archival_tacoma_1940_plate.jpg",
        preset: "tension-push",
        darken: 0.36,
        leftScrim: true,
        eyebrow: "TEXTBOOK MYTH",
        stamp: "NOT RESONANCE",
        accent: EDITORIAL.signalCrimson,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_03_storm_ocean_waves_4k.mp4",
        imageSrc: "media/ep12/empty_strait_storm_sky.jpg",
        preset: "dolly-in",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "NOVEMBER 7, 1940",
        stamp: "STEADY 68 KM/H WIND",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_08_nasa_wind_tunnel_hd.mp4",
        imageSrc: "media/ep12/tour_twin_box_deck_windtunnel.jpg",
        preset: "slow-dolly",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "VORTEX SHEDDING",
        stamp: "WRONG FREQUENCY",
        accent: "#38BDF8",
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_02_mega_red_pylon_4k.mp4",
        imageSrc: "media/ep12/ep12_thumb_hero.jpg",
        preset: "pan-right",
        darken: 0.36,
        leftScrim: true,
        eyebrow: "TORSIONAL SNAP",
        stamp: "35° DECK TWIST",
        accent: EDITORIAL.signalCrimson,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_07_golden_gate_clouds_4k.mp4",
        imageSrc: "media/ep12/empty_coastal_fog_horizon.jpg",
        preset: "dolly-in",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "ZERO GUSTS NEEDED",
        stamp: "SELF-EXCITED TWIST",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_01_red_bridge_fog_4k.mp4",
        imageSrc: "media/ep12/archival_tacoma_1940_plate.jpg",
        preset: "tension-push",
        darken: 0.38,
        leftScrim: true,
        eyebrow: "FORTY MINUTES LATER",
        stamp: "CONCRETE SHATTERS",
        accent: EDITORIAL.signalCrimson,
        weight: 1.0,
      },
    ]}
  />
);

/** Beat 3 (v8 AnnotatedCutawayOverlay + AeroelasticFlutterSim bare=true with computeSubShots phased readout) */
const Beat03AeroelasticFlutterSim: React.FC<{ dur: number; beatStartSec: number; words: { word: string; startSec: number; endSec: number }[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const frame = useCurrentFrame();
  const shots = computeSubShots(dur, { targetShotFrames: 150, words, beatStartSec });
  const activeIdx = Math.max(0, shots.findIndex((s) => frame >= s.startFrame && frame < s.endFrame));
  const badges = ["2.4M SOLID WALL", "PRESSURE SPIKE +", "NEGATIVE DAMPING", "TORSIONAL RUNAWAY"];
  const metricBadge = badges[Math.min(activeIdx, badges.length - 1)];

  return (
    <AnnotatedCutawayOverlay
      imageSrc="media/ep12/archival_tacoma_1940_plate.jpg"
      preset="slow-dolly"
      darken={0.74}
      eyebrow="NEGATIVE AERODYNAMIC DAMPING"
      headline="AEROELASTIC FLUTTER"
      metricBadge={metricBadge}
      accent={EDITORIAL.signalCrimson}
    >
      <div style={{ position: "absolute", left: 110, right: 110, top: 230 }}>
        <AeroelasticFlutterSim mode="tacoma-solid" width={1700} height={580} bare={true} />
      </div>
    </AnnotatedCutawayOverlay>
  );
};

/** Beat 4 (v8 BrollMontageReel — 3-shot rapid kinetic cut @ ~4.5s/clip: airplane wing feedback loop) */
const Beat04AirplaneWingStakes: React.FC = () => (
  <BrollMontageReel
    clips={[
      {
        videoSrc: "media/ep12/broll_08_nasa_wind_tunnel_hd.mp4",
        imageSrc: "media/ep12/tour_twin_box_deck_windtunnel.jpg",
        preset: "slow-dolly",
        darken: 0.36,
        leftScrim: true,
        eyebrow: "2-DEGREE TILT",
        stamp: "WING LIFT TRAP",
        accent: EDITORIAL.signalCrimson,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_02_mega_red_pylon_4k.mp4",
        imageSrc: "media/ep12/ep12_thumb_hero.jpg",
        preset: "tension-push",
        darken: 0.36,
        leftScrim: true,
        eyebrow: "FEEDBACK LOOP",
        stamp: "AMPLITUDE DOUBLES",
        accent: EDITORIAL.signalCrimson,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_07_golden_gate_clouds_4k.mp4",
        imageSrc: "media/ep12/ep12_thumb_hero.jpg",
        preset: "dolly-in",
        darken: 0.38,
        leftScrim: true,
        eyebrow: "SELF-FEEDING ENERGY",
        stamp: "STEEL RIPS APART",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
    ]}
  />
);

/** Beat 5 (DepthLayeredHero #1/3 on EMPTY storm strait plate + 318m bridge pylon cutout) */
const Beat05OpenBlueprintBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep12/empty_strait_storm_sky.jpg"
    fgCutoutSrc="media/ep12/bridge_pylon_tower_cutout.png"
    giantBackText="2,023 M"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={315}
    giantTopPx={160}
    topHeadline="OPENING THE BLUEPRINT"
    topEyebrow="HOW TWO-KILOMETER SPANS DEFEAT HURRICANES"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={310}
    fgBottomPx={18}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep12Chapter01: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp12Chapter("ch01");
  const frame = useCurrentFrame();
  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);

  // Word-synced Phase-2 hit on Beat 1 when narrator says "2022" / "Canakkale"
  const canakkaleLocal = findWordFrame(ch.words, "2022", ch.beats[0].startFrame / 30, 30, 150);
  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01SplitCompareColdOpen wordHitFrame={canakkaleLocal} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02ResonanceMythMontage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03AeroelasticFlutterSim dur={durs[2]} beatStartSec={ch.beats[2].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04AirplaneWingStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05OpenBlueprintBridge />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 20 : undefined} />

      {standalone && (
        <Ep12AudioBed
          narrationFile={ch.narrationFile}
          bgmFile={ch.bgmFile}
          sequenceDurations={durs}
          transitionFrames={TRANSITION_FRAMES}
          transitionTriggers={triggers}
        />
      )}
      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
