import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { BlueprintLogoMark, DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  AnnotatedCutawayOverlay,
  architecturalSplitPush,
  blueprintFoldReveal,
  BrollMontageReel,
  CatenaryTensionLoadSim,
  directionalMaskSweep,
  GuidedCameraTour,
  shutterIrisWipe,
  VisualMetaphorStage,
} from "../../components/v6";
import {
  computeSubShots,
  computeTransitionDurations,
  computeTransitionTriggerFrames,
} from "../../lib/autoBeatTimeline";
import { Ep12AudioBed } from "./Ep12AudioBed";
import { CaissonSeismicFaultSim } from "./Ep12Sims";
import { getEp12Chapter } from "./ep12Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

type SimpleWord = { word: string; startSec: number; endSec: number };

/** Beat 1 (v8 BrollMontageReel — 5 rapid 4K cuts @ ~4.8s/clip setting up Jan 17, 1995 Kobe M6.9 quake) */
const Beat01KobeQuakeMontage: React.FC = () => (
  <BrollMontageReel
    clips={[
      {
        videoSrc: "media/ep12/broll_04_akashi_kaikyo_night_4k.mp4",
        imageSrc: "media/ep12/tour_subsea_caisson_tower.jpg",
        preset: "dolly-in",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "AKASHI STRAIT // JAPAN",
        stamp: "ACTIVE FAULT ZONE",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_03_storm_ocean_waves_4k.mp4",
        imageSrc: "media/ep12/empty_strait_storm_sky.jpg",
        preset: "tension-push",
        darken: 0.38,
        leftScrim: true,
        eyebrow: "JAN 17, 1995 • 05:46 AM",
        stamp: "MAGNITUDE 6.9",
        accent: EDITORIAL.signalCrimson,
        weight: 1.0,
      },
      {
        imageSrc: "media/ep12/tour_subsea_caisson_tower.jpg",
        preset: "pan-right",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "EPICENTER DIRECTLY BELOW",
        stamp: "HALF-BUILT TOWERS",
        accent: EDITORIAL.signalCrimson,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_02_mega_red_pylon_4k.mp4",
        imageSrc: "media/ep12/ep12_thumb_hero.jpg",
        preset: "tension-push",
        darken: 0.36,
        leftScrim: true,
        eyebrow: "283M STEEL PYLONS",
        stamp: "VIOLENT WHIPLASH",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_01_red_bridge_fog_4k.mp4",
        imageSrc: "media/ep12/empty_coastal_fog_horizon.jpg",
        preset: "dolly-in",
        darken: 0.36,
        leftScrim: true,
        eyebrow: "TWENTY SECONDS LATER",
        stamp: "STRAIT RIPPED WIDER",
        accent: EDITORIAL.signalCrimson,
        weight: 1.0,
      },
    ]}
  />
);

/** Beat 2 (v8 VisualMetaphorStage #3: impact-clash — 1995 Fault Shift vs 20 Tower TMDs with phased badge!) */
const Beat02OneMeterShiftMetaphor: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const frame = useCurrentFrame();
  const shots = computeSubShots(dur, { targetShotFrames: 145, words, beatStartSec });
  const idx = Math.max(0, shots.findIndex((s) => frame >= s.startFrame && frame < s.endFrame));
  const badges = ["1,990M → 1,991M", "+1.00 M SEABED SHIFT", "20 TOWER MASS DAMPERS", "ZERO CRACKS FOUND"];
  return (
    <VisualMetaphorStage
      bgImageSrc="media/ep12/tour_subsea_caisson_tower_blur.jpg"
      eyebrow="20-SECOND SEABED RUPTURE"
      headline="STRETCHED ONE FULL METER OVERNIGHT"
      relationBadge={badges[Math.min(idx, badges.length - 1)]}
      mode="impact-clash"
      accent={EDITORIAL.signalCrimson}
      leftObject={{
        cutoutSrc: "media/ep12/seismic_fault_block_cutout.png",
        label: "SOUTH SEABED FAULT",
        metric: "+1.00 M SHIFT",
        widthPx: 340,
      }}
      rightObject={{
        cutoutSrc: "media/ep12/tmd_tower_damper_cutout.png",
        label: "20 TOWER MASS DAMPERS",
        metric: "ZERO CRACKS",
        widthPx: 300,
      }}
    />
  );
};

/** Beat 3 (v8 AnnotatedCutawayOverlay + CaissonSeismicFaultSim — live fault rupture + 60m granite caissons!) */
const Beat03CaissonFaultSim: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const frame = useCurrentFrame();
  const shots = computeSubShots(dur, { targetShotFrames: 145, words, beatStartSec });
  const idx = Math.max(0, shots.findIndex((s) => frame >= s.startFrame && frame < s.endFrame));
  const badges = ["60M GRANITE BEDROCK", "80M STEEL CAISSONS", "FAULT RUPTURE +1.0M", "20 INTERNAL TMDS", "BOTH TOWERS INTACT"];
  return (
    <AnnotatedCutawayOverlay
      imageSrc="media/ep12/tour_subsea_caisson_tower.jpg"
      preset="slow-dolly"
      darken={0.68}
      eyebrow="SEISMIC ISOLATION & SUBSEA CAISSONS"
      headline="WHY BOTH TOWERS SURVIVED"
      metricBadge={badges[Math.min(idx, badges.length - 1)]}
      accent={EDITORIAL.oxidizedBrass}
    >
      <div style={{ position: "absolute", left: 100, right: 100, top: 235 }}>
        <CaissonSeismicFaultSim width={1720} height={580} bare={true} />
      </div>
    </AnnotatedCutawayOverlay>
  );
};

/** Beat 4 (v8 GuidedCameraTour #3: 2 crisp macro zoom stops @ ~3.2s/stop across tour_subsea_caisson_tower.jpg) */
const Beat04CaissonCameraTour: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const shots = computeSubShots(dur, { targetShotFrames: 95, minShotFrames: 60, words, beatStartSec });
  const s1 = shots[1]?.startFrame ?? Math.round(dur * 0.5);
  return (
    <GuidedCameraTour
      imageSrc="media/ep12/tour_subsea_caisson_tower.jpg"
      darken={0.28}
      stops={[
        {
          startFrame: 0,
          focusX: 820,
          focusY: 740,
          zoom: 1.4,
          eyebrow: "HOLLOW STEEL CAISSON",
          metric: "80M WIDE PIER",
          pointerX: 820,
          pointerY: 740,
          accent: EDITORIAL.oxidizedBrass,
        },
        {
          startFrame: s1,
          focusX: 1420,
          focusY: 620,
          zoom: 1.42,
          eyebrow: "UNBUILT DECK PANELS",
          metric: "REDESIGNED +1.0M",
          pointerX: 1420,
          pointerY: 650,
          accent: "#38BDF8",
        },
      ]}
    />
  );
};

/** Beat 5 (v8 AnnotatedCutawayOverlay + CatenaryTensionLoadSim thermal-breathe with interleaved comb teeth!) */
const Beat05ThermalBreathingJoints: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const frame = useCurrentFrame();
  const shots = computeSubShots(dur, { targetShotFrames: 135, words, beatStartSec });
  const idx = Math.max(0, shots.findIndex((s) => frame >= s.startFrame && frame < s.endFrame));
  const badges = ["-10°C WINTER SHRINK", "+45°C SUMMER EXPAND", "INTERLOCKING COMB", "+1.5M THERMAL SLIDE"];
  return (
    <AnnotatedCutawayOverlay
      imageSrc="media/ep12/plate_expansion_finger_joint.jpg"
      preset="slow-dolly"
      darken={0.6}
      eyebrow="WINTER FREEZE TO SUMMER HEAT"
      headline="THE BRIDGE THAT BREATHES"
      metricBadge={badges[Math.min(idx, badges.length - 1)]}
      accent={EDITORIAL.oxidizedBrass}
    >
      <div style={{ position: "absolute", left: 100, right: 100, top: 245 }}>
        <CatenaryTensionLoadSim mode="thermal-breathe" width={1720} height={560} bare={true} />
      </div>
    </AnnotatedCutawayOverlay>
  );
};

export const Ep12Chapter05: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp12Chapter("ch05");
  const frame = useCurrentFrame();
  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01KobeQuakeMontage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02OneMeterShiftMetaphor dur={durs[1]} beatStartSec={ch.beats[1].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03CaissonFaultSim dur={durs[2]} beatStartSec={ch.beats[2].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04CaissonCameraTour dur={durs[3]} beatStartSec={ch.beats[3].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "X" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05ThermalBreathingJoints dur={durs[4]} beatStartSec={ch.beats[4].startFrame / 30} words={ch.words} />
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
