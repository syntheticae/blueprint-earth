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
  hardBeatFlashCut,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep11WorkbenchDissection } from "./Ep11WorkbenchDissection";
import { TurbofanBraytonCutawaySim } from "./TurbofanBraytonCutawaySim";
import { getEp11Chapter } from "./ep11Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1: Chapter 02 Opener over 4K Widebody Takeoff Wing B-Roll */
const Beat01WhyNotRunCooler: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep11/broll_06_wing_runway_takeoff_4k.mp4"
      imageSrc="media/ep11/turbofan_intake_cleanroom_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep11-ch02-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 02 // WHY HOTTER CORES BURN LESS FUEL"
      rightText="CARNOT & BRAYTON THERMODYNAMIC EFFICIENCY"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="THE OBVIOUS QUESTION"
        value="1,000°C vs 1,700°C"
        subline="If 1,700-degree combustion threatens to liquefy the engine core, why not simply dial the flame down to a safer 1,000 degrees?"
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Brayton & Carnot Law Penalty for Cool Engines */
const Beat02CarnotPenalty: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep11/turbofan_intake_cleanroom_plate.jpg"
      preset="slow-dolly"
      darken={0.48}
      lightBeam="bone"
      particles={false}
      seed="ep11-ch02-b02"
    />
    <CinemaMinimalHud
      leftText="THERMAL EFFICIENCY // ΔT = T_HOT − T_AMBIENT (-50°C)"
      rightText="COOLER CORES WASTE JET FUEL ON EVERY MILE"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 170 }}>
      <EditorialHeroStat
        eyebrow="CARNOT & BRAYTON LAWS"
        value="HIGHER ΔT = LESS FUEL"
        subline="The wider the temperature gap between freezing minus-50-degree cruise air and peak combustion heat, the more mechanical work engineers extract from every kilogram of kerosene."
        accent={EDITORIAL.signalCrimson}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): 60:1 Overall Pressure Ratio & 10:1 High-Bypass Turbofan Airflow Simulator */
const Beat03BraytonBypassSim: React.FC = () => (
  <TurbofanBraytonCutawaySim mode="brayton-bypass" />
);

/** Beat 4 (Human Analogy): Grounded 3.4m Carbon-Fiber Fan Blade on Workbench (1/2 max uses) */
const Beat04CarbonFanWorkbench: React.FC = () => (
  <Ep11WorkbenchDissection
    specimenSrc="media/ep11/carbon_fan_blade_cutout.png"
    specimenWidthPx={265}
    specimenBottomPx={85}
    eyebrow="HIGH-BYPASS THRUST ENGINE // GE9X COMPOSITE FRONT FAN"
    title="3.4-METER CARBON FAN BLADE"
    callouts={[
      {
        x: 96,
        y: 255,
        label: "TITANIUM LEADING EDGE",
        sub: "ARMORS CARBON COMPOSITE AGAINST BIRD STRIKES",
        delay: 14,
        arrowFrom: { x: 250, y: 58 },
        arrowTo: { x: 769, y: 131 },
      },
      {
        x: 96,
        y: 570,
        label: "10 : 1 COLD BYPASS AIR",
        sub: "GENERATES ~85% OF TOTAL THRUST QUIETLY",
        delay: 40,
        arrowFrom: { x: 250, y: 58 },
        arrowTo: { x: 834, y: 46 },
      },
      {
        x: 1315,
        y: 770,
        label: "WIDER THAN A 737 CABIN",
        sub: "ONLY 16 COMPOSITE BLADES NEEDED",
        delay: 64,
        arrowFrom: { x: -24, y: 24 },
        arrowTo: { x: -285, y: 146 },
      },
    ]}
  />
);

/** Beat 5 (Stakes): +50°C Turbine Inlet Gain = 1–2% Fleet Fuel Savings */
const Beat05FleetCarbonStakes: React.FC = () => (
  <ContinuousCameraStage
    worldWidth={1920}
    worldHeight={1080}
    showBlueprintGrid={false}
    keyframes={[
      { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
      { frame: 180, fx: 954, fy: 536, zoom: 1.022 },
      { frame: 400, fx: 968, fy: 542, zoom: 1.012 },
    ]}
  >
    <AbsoluteFill>
      <CinemaMediaPlate
        videoSrc="media/ep11/broll_02_widebody_climb_4k.mp4"
        imageSrc="media/ep11/empty_jet_runway_dusk.jpg"
        preset="dolly-out"
        darken={0.46}
        lightBeam="bone"
        particles={false}
        seed="ep11-ch02-b05"
      />
      <CinemaMinimalHud
        leftText="GLOBAL AVIATION ECONOMICS // WIDEBODY FLEETS"
        rightText="+50°C CORE TEMP = 1–2% LESS KEROSENE BURNED"
        accent={EDITORIAL.oxidizedBrass}
      />
      <div style={{ position: "absolute", left: 96, top: 172 }}>
        <EditorialHeroStat
          eyebrow="WHY ENGINEERS NEVER DIAL DOWN THE HEAT"
          value="BILLIONS SAVED"
          subline="Every 50-degree rise in turbine inlet temperature trims 1 to 2 percent off fuel burn—saving airlines billions of dollars and millions of tons of carbon across global widebody fleets."
          accent={EDITORIAL.oxidizedBrass}
          delayFrames={10}
        />
      </div>
    </AbsoluteFill>
  </ContinuousCameraStage>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Jet Runway Dusk + Carbon Fan Blade Cutout (2/2 max uses) */
const Beat06MetallurgyBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep11/empty_jet_runway_dusk.jpg"
    fgCutoutSrc="media/ep11/carbon_fan_blade_cutout.png"
    giantBackText="60 : 1"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={325}
    giantTopPx={170}
    topHeadline="REWRITING METAL ATOMS"
    topEyebrow="ERASING EVERY CRYSTAL SEAM INSIDE THE TURBINE BLADE"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={215}
    fgBottomPx={12}
    bgDarken={0.34}
    cameraDirection="push-in"
  />
);

export const Ep11Chapter02: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp11Chapter("ch02");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01WhyNotRunCooler />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02CarnotPenalty />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03BraytonBypassSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 12 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04CarbonFanWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05FleetCarbonStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "X" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06MetallurgyBridge />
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
