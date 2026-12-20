import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { BlueprintLogoMark, DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  AnnotatedCutawayOverlay,
  architecturalSplitPush,
  blueprintFoldReveal,
  BrollMontageReel,
  directionalMaskSweep,
  GuidedCameraTour,
  matchCutZoom,
} from "../../components/v6";
import {
  computeSubShots,
  computeTransitionDurations,
  computeTransitionTriggerFrames,
} from "../../lib/autoBeatTimeline";
import { Ep12AudioBed } from "./Ep12AudioBed";
import { MessinaThreeKmLimitSim } from "./Ep12Sims";
import { getEp12Chapter, splitBeatAtSubMid } from "./ep12Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

type SimpleWord = { word: string; startSec: number; endSec: number };

/** Beat 1 (v8 BrollMontageReel — 5 distinct 4K shots @ ~4.5s/clip bridging 2,023m Canakkale to 3,300m Messina) */
const Beat01MessinaFrontierMontage: React.FC = () => (
  <BrollMontageReel
    clips={[
      {
        videoSrc: "media/ep12/broll_06_bosphorus_turkey_night_4k.mp4",
        imageSrc: "media/ep12/ep12_thumb_hero.jpg",
        preset: "dolly-in",
        darken: 0.32,
        leftScrim: true,
        eyebrow: "CURRENT RECORD",
        stamp: "2,023 METERS",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_05_bridge_traffic_drone_4k.mp4",
        imageSrc: "media/ep12/empty_twilight_strait_open.jpg",
        preset: "pan-right",
        darken: 0.38,
        leftScrim: true,
        eyebrow: "STRAIT OF MESSINA // ITALY",
        stamp: "3,300M LEAP",
        accent: "#38BDF8",
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_07_golden_gate_clouds_4k.mp4",
        imageSrc: "media/ep12/empty_coastal_fog_horizon.jpg",
        preset: "tension-push",
        darken: 0.36,
        leftScrim: true,
        eyebrow: "+63% LONGER SPAN",
        stamp: "SEISMIC WIND CHANNEL",
        accent: EDITORIAL.signalCrimson,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_03_storm_ocean_waves_4k.mp4",
        imageSrc: "media/ep12/empty_strait_storm_sky.jpg",
        preset: "dolly-in",
        darken: 0.36,
        leftScrim: true,
        eyebrow: "DEEP TECTONIC STRAIT",
        stamp: "ZERO MID-CHANNEL PIERS",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_02_mega_red_pylon_4k.mp4",
        imageSrc: "media/ep12/ep12_thumb_hero.jpg",
        preset: "pan-right",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "399M RECORD TOWERS",
        stamp: "AT STEEL'S EDGE",
        accent: "#38BDF8",
        weight: 1.0,
      },
    ]}
  />
);

/** Beat 2A (v8 BrollMontageReel — 3 cuts @ ~4.4s/shot showing the exponential square-cube weight trap!) */
const Beat02ASquareCubeTrapMontage: React.FC = () => (
  <BrollMontageReel
    clips={[
      {
        imageSrc: "media/ep12/tour_main_cable_catwalk.jpg",
        preset: "tension-push",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "THE SQUARE-CUBE TRAP",
        stamp: "EXPONENTIAL WEIGHT",
        accent: EDITORIAL.signalCrimson,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_05_bridge_traffic_drone_4k.mp4",
        imageSrc: "media/ep12/ep12_thumb_hero.jpg",
        preset: "dolly-in",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "AT 3,300 METERS",
        stamp: "CABLES HOLD THEMSELVES",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
      {
        imageSrc: "media/ep12/tour_twin_box_deck_windtunnel.jpg",
        preset: "pan-right",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "TRIPLE-BOX AERODYNAMICS",
        stamp: "60 METERS WIDE",
        accent: "#38BDF8",
        weight: 1.0,
      },
    ]}
  />
);

/** Beat 2B (v8 AnnotatedCutawayOverlay + MessinaThreeKmLimitSim — staggered 3-row 80% Self-Weight Wall!) */
const Beat02BSelfWeightWallSim: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const frame = useCurrentFrame();
  const shots = computeSubShots(dur, { targetShotFrames: 140, words, beatStartSec });
  const idx = Math.max(0, shots.findIndex((s) => frame >= s.startFrame && frame < s.endFrame));
  const badges = ["2,023M CANAKKALE: 54%", "3,300M MESSINA: 81%", "5,000M STEEL CLIFF: 100%", "60M TRIPLE-BOX DECK"];
  return (
    <AnnotatedCutawayOverlay
      imageSrc="media/ep12/tour_twin_box_deck_windtunnel.jpg"
      preset="slow-dolly"
      darken={0.72}
      eyebrow="PHYSICS OF THE 3-KILOMETER WALL"
      headline="80% DEAD SELF-WEIGHT"
      metricBadge={badges[Math.min(idx, badges.length - 1)]}
      accent={EDITORIAL.signalCrimson}
    >
      <div style={{ position: "absolute", left: 100, right: 100, top: 235 }}>
        <MessinaThreeKmLimitSim width={1720} height={580} bare={true} />
      </div>
    </AnnotatedCutawayOverlay>
  );
};

/** Beat 3 (v8 GuidedCameraTour #4: 6 word-synced macro stops @ ~4.3s/stop across tour_carbon_cable_sensors.jpg!) */
const Beat03CarbonFiberCameraTour: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const shots = computeSubShots(dur, { targetShotFrames: 130, words, beatStartSec });
  const stopAt = (idx: number, fallbackFrac: number) =>
    shots[idx]?.startFrame ?? Math.round(dur * fallbackFrac);

  return (
    <GuidedCameraTour
      imageSrc="media/ep12/tour_carbon_cable_sensors.jpg"
      darken={0.28}
      stops={[
        {
          startFrame: 0,
          focusX: 960,
          focusY: 540,
          zoom: 1.04,
          eyebrow: "BEYOND 5 KILOMETERS",
          metric: "STEEL SNAPS ITSELF",
          pointerX: 960,
          pointerY: 540,
          accent: EDITORIAL.signalCrimson,
        },
        {
          startFrame: stopAt(1, 0.17),
          focusX: 1120,
          focusY: 560,
          zoom: 1.54,
          eyebrow: "CARBON-FIBER COMPOSITE",
          metric: "1/5 WEIGHT OF STEEL",
          pointerX: 1100,
          pointerY: 560,
          accent: EDITORIAL.oxidizedBrass,
        },
        {
          startFrame: stopAt(2, 0.34),
          focusX: 840,
          focusY: 420,
          zoom: 1.5,
          eyebrow: "ZERO RUST FATIGUE",
          metric: "HIGHER TENSILE RATIO",
          pointerX: 840,
          pointerY: 420,
          accent: "#38BDF8",
        },
        {
          startFrame: stopAt(3, 0.51),
          focusX: 1380,
          focusY: 630,
          zoom: 1.56,
          eyebrow: "FIBER-OPTIC ACOUSTIC EARS",
          metric: "HEARS 1 SNAPPED WIRE",
          pointerX: 1380,
          pointerY: 620,
          accent: "#38BDF8",
        },
        {
          startFrame: stopAt(4, 0.68),
          focusX: 540,
          focusY: 460,
          zoom: 1.46,
          eyebrow: "40,000-STRAND MONITORING",
          metric: "REAL-TIME TELEMETRY",
          pointerX: 520,
          pointerY: 440,
          accent: EDITORIAL.oxidizedBrass,
        },
        {
          startFrame: stopAt(5, 0.84),
          focusX: 980,
          focusY: 520,
          zoom: 1.18,
          eyebrow: "NEXT-GEN SUPER SPANS",
          metric: "LIVING STRUCTURES",
          pointerX: 980,
          pointerY: 520,
          accent: "#38BDF8",
        },
      ]}
    />
  );
};

/** Beat 4 (DepthLayeredHero #3/3 — MAX CAP! Empty Twilight Strait + 318m Bridge Pylon Cutout 2/2) */
const Beat04TwilightBridgeFinale: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep12/empty_twilight_strait_open.jpg"
    fgCutoutSrc="media/ep12/bridge_pylon_tower_cutout.png"
    giantBackText="BLUEPRINT"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={270}
    giantTopPx={170}
    topHeadline="ACTIVE TRIUMPH OF PHYSICS"
    topEyebrow="AERODYNAMICS • PURE TENSION • EARTH'S CURVATURE"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={310}
    fgBottomPx={18}
    bgDarken={0.3}
    cameraDirection="pull-out"
  />
);

export const Ep12Chapter06: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp12Chapter("ch06");
  const frame = useCurrentFrame();
  const beats = splitBeatAtSubMid(ch.beats, 1, 0.44);
  const durs = computeTransitionDurations(beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 18, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01MessinaFrontierMontage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02ASquareCubeTrapMontage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat02BSelfWeightWallSim dur={durs[2]} beatStartSec={beats[2].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat03CarbonFiberCameraTour dur={durs[3]} beatStartSec={beats[3].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat04TwilightBridgeFinale />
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
