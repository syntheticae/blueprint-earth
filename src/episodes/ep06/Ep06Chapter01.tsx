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
  TelemetryCountdownHook,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep06WorkbenchDissection } from "./Ep06WorkbenchDissection";
import { WavePressureComparator } from "./WavePressureComparator";
import { DRAUPNER_NORTH_SEA_MARKERS, DRAUPNER_NORTH_SEA_ROUTE, getEp06Chapter } from "./ep06Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Opening Archetype: TelemetryCountdownHook + Seamless-Loop Storm Ocean B-Roll on 0-5s, ZERO cream!) */
const Beat01TelemetryColdOpen: React.FC = () => (
  <AbsoluteFill>
    <TelemetryCountdownHook
      videoSrc="media/ep06/broll_01_storm_waves.mp4"
      imageSrc="media/ep06/ep06_thumb_hero.jpg"
      startValue={12}
      targetValue={26}
      unit="M"
      label="DRAUPNER PLATFORM // NORTH SEA · JAN 1, 1995"
      accent={EDITORIAL.oxidizedBrass}
    />
    <CinemaMinimalHud
      leftText="BLUEPRINT EARTH // EP06"
      rightText="CHAPTER 01 · THE NEW YEAR'S DAY MONSTER"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): 300 Years of Sailor Myth Dismissed — Smooth Seamless-Loop Rough Ocean Swell B-Roll */
const Beat02SailorMythArchival: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep06/broll_07_rough_ocean_swell.mp4"
      imageSrc="media/ep06/empty_storm_horizon.jpg"
      preset="dolly-in"
      darken={0.42}
      lightBeam="bone"
      particles={false}
      seed="ep06-ch01-b02"
    />
    <CinemaMinimalHud
      leftText="LINEAR TEXTBOOK STATISTICS // RAYLEIGH MODEL"
      rightText="DISMISSED FOR 300 YEARS AS FOLKLORE"
      accent={EDITORIAL.mutedStone}
    />
    <div style={{ position: "absolute", left: 96, top: 155 }}>
      <EditorialHeroStat
        eyebrow="PREDICTED LINEAR RETURN PERIOD"
        value="1 / 10,000 YR"
        subline="Classical wave math swore a 25-meter vertical wall could almost never rise inside 12-meter storm seas."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Intro): Downward-Pointing Draupner Laser Wave Sensor on Naval Architect's Chart Table */
const Beat03LaserSensorWorkbench: React.FC = () => (
  <Ep06WorkbenchDissection
    specimenSrc="media/ep06/laser_sensor_cutout.png"
    specimenWidthPx={620}
    eyebrow="DRAUPNER E PLATFORM // JAN 1, 1995"
    title="DOWNWARD LASER ALTIMETER"
    callouts={[
      { x: 120, y: 310, label: "2 HZ LASER RANGEFINDER", sub: "2 CRISP READINGS PER SECOND", delay: 16, arrowFrom: { x: 280, y: 22 }, arrowTo: { x: 645, y: 72 } },
      { x: 1320, y: 335, label: "MARINE PRESSURE HOUSING", sub: "MOUNTED UNDER DECK AT +20M", delay: 42, arrowFrom: { x: -16, y: 22 }, arrowTo: { x: -290, y: 120 } },
      { x: 1320, y: 635, label: "SAPPHIRE OPTICAL EMITTER", sub: "LOCKED TO SEA SURFACE BELOW", delay: 68, arrowFrom: { x: -16, y: 12 }, arrowTo: { x: -195, y: 70 } },
    ]}
  />
);

/** Beat 4 (Human Analogy): 12m Seas vs 25.6m Draupner vs 30m Rogue Wall vs 10-Story Apartment Building */
const Beat04HeightScaleComparator: React.FC = () => (
  <AbsoluteFill>
    <WavePressureComparator mode="height" />
    <CinemaMinimalHud
      leftText="15:24 UTC // DRAUPNER WAVE TRACE"
      rightText="8-TO-10-STORY SOLID SEAWATER WALL"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes — Single MapLibre Flyover for Entire Episode): North Sea Draupner E Platform (1995) */
const Beat05NorthSeaDraupnerMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={DRAUPNER_NORTH_SEA_ROUTE}
      markers={DRAUPNER_NORTH_SEA_MARKERS}
      center={[2.2, 57.9]}
      zoom={5.1}
      lineColor={EDITORIAL.oxidizedBrass}
      coreColor={EDITORIAL.boneWhite}
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <CinemaMinimalHud
      leftText="NORTH SEA CONTINENTAL SHELF // 58.19°N, 2.47°E"
      rightText="DRAUPNER E GAS RISER PLATFORM"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 84, bottom: 148 }}>
      <EditorialHeroStat
        eyebrow="FIRST INSTRUMENTED PROOF // 1995"
        value="25.6 METERS"
        subline="Twisted heavy steel deck stairs and damaged structural hardware 20 meters above the North Sea waterline."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={18}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Storm Horizon + Draupner Steel Jacket Rig Cutout */
const Beat06DraupnerDepthBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep06/empty_storm_horizon.jpg"
    fgCutoutSrc="media/ep06/draupner_rig_cutout.png"
    giantBackText="25.6M"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={395}
    giantTopPx={180}
    topHeadline="OPENING THE BLUEPRINT"
    topEyebrow="HOW NORMAL SWELLS BECOME 10-STORY WALLS"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={560}
    fgBottomPx={32}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep06Chapter01: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp06Chapter("ch01");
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
          <Beat01TelemetryColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02SailorMythArchival />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03LaserSensorWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04HeightScaleComparator />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05NorthSeaDraupnerMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06DraupnerDepthBridge />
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
