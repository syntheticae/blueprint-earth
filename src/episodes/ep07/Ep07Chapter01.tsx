import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { BlueprintLogoMark, DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  CinemaMediaPlate,
  CinemaMinimalHud,
  EditorialHeroStat,
} from "../../components/CinemaCameraRig";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { MapLibreCableFlyover } from "../../components/MapLibreCableFlyover";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  directionalMaskSweep,
  matchCutZoom,
  shutterIrisWipe,
  SplitCompareReveal,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep07WorkbenchDissection } from "./Ep07WorkbenchDissection";
import { TowerScaleComparator } from "./TowerScaleComparator";
import { getEp07Chapter, JEDDAH_RED_SEA_MARKERS, JEDDAH_RED_SEA_ROUTE } from "./ep07Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Opening Archetype: SplitCompareReveal over Full-HD 4K-Sourced Moving Skyscraper B-Roll — ZERO cream!) */
const Beat01SplitCompareColdOpen: React.FC = () => (
  <AbsoluteFill>
    <SplitCompareReveal
      leftVideoSrc="media/ep07/broll_01_burj_night_4k.mp4"
      leftImageSrc="media/ep07/burj_vs_clouds_plate.jpg"
      rightVideoSrc="media/ep07/broll_02_skyscraper_clouds_4k.mp4"
      rightImageSrc="media/ep07/ep07_thumb_hero.jpg"
      leftTag="828M · BURJ KHALIFA (2010)"
      rightTag="1,000M · JEDDAH TOWER (2026+)"
      headline="CROSSING THE 1-KILOMETER WALL"
    />
    <CinemaMinimalHud
      leftText="BLUEPRINT EARTH // EP07"
      rightText="CHAPTER 01 · THE 1,000-METER WALL"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Moving 4K Dubai Dusk Skyline — Why +20% Height Is An Exponential Physics Cliff */
const Beat02ExponentialCliff: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep07/broll_03_dubai_dusk_4k.mp4"
      imageSrc="media/ep07/burj_vs_clouds_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep07-ch01-b02"
    />
    <CinemaMinimalHud
      leftText="NONLINEAR SCALING LAW // WIND TORQUE ∝ H³"
      rightText="+20% HEIGHT ≠ +20% DIFFICULTY"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="828M → 1,000M STRUCTURAL PENALTY"
        value="+76% WIND LOAD"
        subline="Adding 172 meters above Burj Khalifa slams base overturning torque upward exponentially while braided steel ropes hit their 500m self-weight wall."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Intro): Ultrasonic 3D Structural Wind Sensor & Strain Probe on Structural Drafting Table */
const Beat03WindSensorWorkbench: React.FC = () => (
  <Ep07WorkbenchDissection
    specimenSrc="media/ep07/anemometer_sensor_cutout.png"
    specimenWidthPx={430}
    eyebrow="MEGATALL TELEMETRY // STRUCTURAL MONITORING"
    title="3D ULTRASONIC WIND & STRAIN PROBE"
    callouts={[
      { x: 96, y: 295, label: "ULTRASONIC TRANSDUCERS", sub: "TRACKS 180 KM/H 3D GUST VECTORS", delay: 16, arrowFrom: { x: 165, y: 56 }, arrowTo: { x: 740, y: 120 } },
      { x: 1340, y: 315, label: "TITANIUM ACOUSTIC FRAME", sub: "ZERO MOVING PARTS AT +1,000M", delay: 42, arrowFrom: { x: -20, y: 16 }, arrowTo: { x: -240, y: 145 } },
      { x: 1340, y: 655, label: "REAL-TIME DRIFT FEEDBACK", sub: "LOGS MILLIMETER CORE DEFLECTION", delay: 68, arrowFrom: { x: -20, y: 14 }, arrowTo: { x: -345, y: 135 } },
    ]}
  />
);

/** Beat 4 (Human Analogy — SIGNATURE SIMULATOR #5A): True Metric Scale Comparator (330m Eiffel -> 1,000m Jeddah) */
const Beat04MetricScaleComparator: React.FC = () => (
  <AbsoluteFill>
    <TowerScaleComparator mode="height-cliff" />
    <CinemaMinimalHud
      leftText="METRIC ALTITUDE BENCHMARK // 1889–2026"
      rightText="3× TALLER THAN THE EIFFEL TOWER"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes — Single MapLibre Flyover for Entire Episode): Jeddah Red Sea Coastline & Obhur Creek */
const Beat05JeddahRedSeaMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={JEDDAH_RED_SEA_ROUTE}
      markers={JEDDAH_RED_SEA_MARKERS}
      center={[39.06, 21.68]}
      zoom={9.6}
      lineColor={EDITORIAL.oxidizedBrass}
      coreColor={EDITORIAL.boneWhite}
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <CinemaMinimalHud
      leftText="RED SEA COASTLINE // 21.73°N, 39.08°E"
      rightText="OBHUR CREEK · JEDDAH, SAUDI ARABIA"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 84, bottom: 148 }}>
      <EditorialHeroStat
        eyebrow="COASTAL EXTREME SITE // RED SEA"
        value="900,000 TONS"
        subline="Anchored directly into porous coastal coral limestone under 45°C desert heat and corrosive marine gales."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={18}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Desert Twilight Horizon + Jeddah Tri-Petal Needle Cutout */
const Beat06NeedleDepthBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep07/empty_desert_sky_horizon.jpg"
    fgCutoutSrc="media/ep07/jeddah_needle_cutout.png"
    giantBackText="1,000M"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={370}
    giantTopPx={185}
    topHeadline="OPENING THE BLUEPRINT"
    topEyebrow="WIND · ELEVATORS · CONCRETE · LIFE SUPPORT"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={235}
    fgBottomPx={-10}
    bgDarken={0.32}
    cameraDirection="pull-out"
  />
);

export const Ep07Chapter01: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp07Chapter("ch01");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/whoosh.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01SplitCompareColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02ExponentialCliff />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03WindSensorWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04MetricScaleComparator />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05JeddahRedSeaMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06NeedleDepthBridge />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 20 : undefined} />

      {standalone && (
        <>
          <Audio src={staticFile(ch.narrationFile)} volume={1.0} />
          <Audio src={staticFile(ch.bgmFile)} volume={0.28} />
          <Sequence from={0} durationInFrames={46}>
            <Audio src={staticFile("audio/sfx/chapter_sting.wav")} volume={0.5} />
          </Sequence>
          {triggers.map((tr, i) => (
            <Sequence key={i} from={tr} durationInFrames={36}>
              <Audio src={staticFile(sfxFiles[i % sfxFiles.length])} volume={0.46} />
            </Sequence>
          ))}
        </>
      )}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
