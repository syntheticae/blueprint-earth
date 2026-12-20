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
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  ContinuousCameraStage,
  directionalMaskSweep,
  MacroPortalZoom,
  matchCutZoom,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep10WorkbenchDissection } from "./Ep10WorkbenchDissection";
import { LunarNightFreezeSim } from "./LunarNightFreezeSim";
import { getEp10Chapter } from "./ep10Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (v7.4 Opening Archetype: MacroPortalZoom on REAL NASA Artemis Orion Solar Array + Moon HD B-Roll — ZERO cream!) */
const Beat01MacroPortalColdOpen: React.FC = () => (
  <AbsoluteFill>
    <MacroPortalZoom
      videoSrc="media/ep10/broll_01_nasa_orion_solar_moon_hd.mp4"
      imageSrc="media/ep10/ep10_thumb_hero.jpg"
      metricBadge="BLUEPRINT EARTH // EP10 · 1,361 W/M² ZERO CLOUDS"
      headline="WHY SOLAR FAILS ON THE MOON"
      subline="36% STRONGER SUNLIGHT THAN EARTH — YET LANDERS FREEZE IN 14 DAYS"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Moving 4K Lunar Eclipse Shadow — Why Robotic Landers Die in Two Weeks */
const Beat02LunarShadowTrap: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep10/broll_04_lunar_eclipse_shadow_4k.mp4"
      imageSrc="media/ep10/empty_lunar_plains_night.jpg"
      preset="dolly-in"
      darken={0.42}
      lightBeam="bone"
      particles={false}
      seed="ep10-ch01-b02"
    />
    <CinemaMinimalHud
      leftText="SYNODIC ROTATION // 29.53 EARTH DAYS PER LUNAR DAY"
      rightText="MULTI-MILLION-DOLLAR LANDERS LOST AT SUNSET"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="THE ORBITAL BOTTLENECK"
        value="29.53 EARTH DAYS"
        subline="Zero clouds and 1,361 W/m² of unfiltered sunlight make the Moon look like a solar paradise — until one painfully slow lunar rotation plunges every solar array into two straight weeks of darkness."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): v7.4 OrbitalIlluminationArc — 14.7 Days +120°C Sun vs 354 Hours -180°C Night */
const Beat03SynodicTerminatorSim: React.FC = () => (
  <LunarNightFreezeSim mode="synodic-terminator" />
);

/** Beat 4 (Human Analogy): Grounded Multi-Junction Solar Panel on Aerospace Workbench */
const Beat04FrostedSolarWorkbench: React.FC = () => (
  <Ep10WorkbenchDissection
    specimenSrc="media/ep10/solar_cell_frosted_cutout.png"
    specimenWidthPx={620}
    specimenBottomPx={185}
    eyebrow="VACUUM THERMAL SHOCK // 300°C TEMPERATURE SWING"
    title="SOLAR CELL AT -180°C"
    callouts={[
      {
        x: 96,
        y: 268,
        label: "NO ATMOSPHERIC BLANKET",
        sub: "HEAT RADIATES TO 3K SPACE AT SUNSET",
        delay: 14,
        arrowFrom: { x: 240, y: 58 },
        arrowTo: { x: 664, y: 378 },
      },
      {
        x: 96,
        y: 590,
        label: "BRITTLE SOLDER JOINTS",
        sub: "+120°C DAY → -180°C NIGHT FATIGUE",
        delay: 40,
        arrowFrom: { x: 430, y: 24 },
        arrowTo: { x: 624, y: 166 },
      },
      {
        x: 1320,
        y: 470,
        label: "-230°C POLAR CRATERS",
        sub: "COLDER THAN SURFACE OF PLUTO",
        delay: 64,
        arrowFrom: { x: -24, y: 24 },
        arrowTo: { x: -160, y: 196 },
      },
    ]}
  />
);

/** Beat 5 (Stakes): Cryogenic Thermal Crash Telemetry + Frozen Robotic Lander Staging */
const Beat05CryogenicFailureStakes: React.FC = () => (
  <ContinuousCameraStage
    worldWidth={1920}
    worldHeight={1080}
    showBlueprintGrid={false}
    keyframes={[
      { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
      { frame: 180, fx: 952, fy: 536, zoom: 1.022 },
      { frame: 420, fx: 968, fy: 542, zoom: 1.012 },
    ]}
  >
    <LunarNightFreezeSim mode="cryo-crash-curve" />
  </ContinuousCameraStage>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Lunar Plains + Space Battery Pack Cutout */
const Beat06OpenBlueprintBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep10/empty_lunar_plains_night.jpg"
    fgCutoutSrc="media/ep10/space_battery_pack_cutout.png"
    giantBackText="354 HRS"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={315}
    giantTopPx={195}
    topHeadline="OPENING THE BLUEPRINT"
    topEyebrow="FOUR RUTHLESS LAWS OF LUNAR POWER PHYSICS"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={560}
    fgBottomPx={75}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep10Chapter01: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp10Chapter("ch01");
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
          <Beat01MacroPortalColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02LunarShadowTrap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03SynodicTerminatorSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04FrostedSolarWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05CryogenicFailureStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06OpenBlueprintBridge />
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
