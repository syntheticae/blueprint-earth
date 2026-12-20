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
  matchCutZoom,
  ScaleComparator,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep10WorkbenchDissection } from "./Ep10WorkbenchDissection";
import { FissionStirlingRadiatorSim } from "./FissionStirlingRadiatorSim";
import { getEp10Chapter } from "./ep10Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1: Chapter 05 Opener over Lunar Fission Surface Power Reactor Plate */
const Beat01NuclearEnergyDensity: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep10/lunar_fission_radiator_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep10-ch05-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 05 // THE 40-KILOWATT LUNAR NUCLEAR REACTOR"
      rightText="2018 KRUSTY KILOPOWER → 2030 ARTEMIS FSP"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="ONE LANDER INSTEAD OF A ROCKET FLEET"
        value="2,000,000× DENSITY"
        subline="One kilogram of uranium packs roughly two million times more usable energy than a kilogram of lithium-ion batteries — fitting an entire 10-year base reactor inside one lander."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Uranium Energy Density vs Early Pumped-Loop Thermocouples */
const Beat02EnergyDensityComparison: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep10/broll_05_orbital_solar_array_4k.mp4"
      imageSrc="media/ep10/empty_cislunar_orbit_dark.jpg"
      preset="slow-dolly"
      darken={0.54}
      lightBeam="none"
      particles={false}
      seed="ep10-ch05-b02"
    />
    <CinemaMinimalHud
      leftText="SPECIFIC ENERGY // URANIUM-235 VS SPACE LI-ION"
      rightText="1 SINGLE LANDER VS FLEET OF HEAVY ROCKETS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 170 }}>
      <EditorialHeroStat
        eyebrow="REPLACING MECHANICAL COOLANT PUMPS"
        value="40 KW · 10 YRS"
        subline="Early 1965 space reactors ran fragile mechanical pumps and 5% thermocouples. NASA replaced every moving coolant pump with passive capillary heat pipes."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
    <div style={{ position: "absolute", right: 86, top: 250 }}>
      <ScaleComparator
        title="CONVERSION EFFICIENCY & MASS"
        enterFrame={14}
        items={[
          { label: "Free-Piston Stirling Convertor", metric: "25–30% eff.", ratio: 1.0, highlight: true },
          { label: "1965 SNAP-10A Thermocouple", metric: "5% eff.", ratio: 0.18 },
          { label: "Fission Sled Total Mass (40 kWe)", metric: "~6.0 tons", ratio: 0.25, highlight: true },
        ]}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): NASA KRUSTY 2018 / 40kW Passive Sodium Heat Pipes & Free-Piston Stirling Core */
const Beat03SodiumStirlingSim: React.FC = () => (
  <ContinuousCameraStage
    worldWidth={1920}
    worldHeight={1080}
    showBlueprintGrid={false}
    keyframes={[
      { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
      { frame: 200, fx: 952, fy: 536, zoom: 1.022 },
      { frame: 440, fx: 968, fy: 542, zoom: 1.012 },
    ]}
  >
    <FissionStirlingRadiatorSim mode="sodium-stirling-core" />
  </ContinuousCameraStage>
);

/** Beat 4 (Human Analogy): Grounded Free-Piston Stirling Convertor Cutout on Aerospace Workbench (1x use) */
const Beat04StirlingConvertorWorkbench: React.FC = () => (
  <Ep10WorkbenchDissection
    specimenSrc="media/ep10/stirling_convertor_cutout.png"
    specimenWidthPx={640}
    specimenBottomPx={185}
    eyebrow="HERMETICALLY SEALED HELIUM ENGINE // ZERO LUBRICATION"
    title="FREE-PISTON STIRLING"
    callouts={[
      {
        x: 96,
        y: 268,
        label: "800°C SODIUM HOT HEAD",
        sub: "PASSIVE VAPOR DELIVERS HEAT WITHOUT PUMPS",
        delay: 14,
        arrowFrom: { x: 260, y: 58 },
        arrowTo: { x: 649, y: 393 },
      },
      {
        x: 96,
        y: 635,
        label: "MAGNETIC PISTON COILS",
        sub: "25–30% THERMAL-TO-ELECTRIC EFFICIENCY",
        delay: 42,
        arrowFrom: { x: 260, y: 58 },
        arrowTo: { x: 899, y: 76 },
      },
      {
        x: 1320,
        y: 485,
        label: "10-YEAR CONTINUOUS DUTY",
        sub: "ZERO CONTACT BEARINGS OR WEAR PARTS",
        delay: 64,
        arrowFrom: { x: -24, y: 24 },
        arrowTo: { x: -155, y: 126 },
      },
    ]}
  />
);

/** Beat 5 (Stakes): Grounded Kilopower Uranium Core Cutout on Aerospace Workbench (1st of 2 uses) */
const Beat05SelfRegulatingCoreWorkbench: React.FC = () => (
  <Ep10WorkbenchDissection
    specimenSrc="media/ep10/kilopower_core_cutout.png"
    specimenWidthPx={410}
    specimenBottomPx={115}
    eyebrow="NEGATIVE TEMPERATURE COEFFICIENT // WALK-AWAY SAFE"
    title="SELF-REGULATING CORE"
    callouts={[
      {
        x: 96,
        y: 265,
        label: "SOLID URANIUM EXPANDS",
        sub: "HIGHER HEAT NATURALLY SLOWS FISSION RATE",
        delay: 14,
        arrowFrom: { x: 260, y: 58 },
        arrowTo: { x: 739, y: 141 },
      },
      {
        x: 96,
        y: 585,
        label: "CAPILLARY SODIUM PIPES",
        sub: "ZERO ACTIVE CONTROL RODS NEEDED TO STABILIZE",
        delay: 40,
        arrowFrom: { x: 260, y: 58 },
        arrowTo: { x: 749, y: 81 },
      },
      {
        x: 1315,
        y: 475,
        label: "CANNOT MELT DOWN",
        sub: "STABLE EVEN IF RADIO CONTACT IS LOST",
        delay: 64,
        arrowFrom: { x: -24, y: 24 },
        arrowTo: { x: -200, y: 91 },
      },
    ]}
  />
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Lunar Orbit + Kilopower Core Cutout (2nd of 2 max uses) */
const Beat06VacuumCoolingParadoxBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep10/empty_cislunar_orbit_dark.jpg"
    fgCutoutSrc="media/ep10/kilopower_core_cutout.png"
    giantBackText="800°C"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={335}
    giantTopPx={180}
    topHeadline="THE VACUUM COOLING PARADOX"
    topEyebrow="HOW DO YOU COOL A REACTOR WITH ZERO AIR?"
    topAccentColor={EDITORIAL.signalCrimson}
    fgWidthPx={365}
    fgBottomPx={28}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep10Chapter05: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp10Chapter("ch05");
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
          <Beat01NuclearEnergyDensity />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02EnergyDensityComparison />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03SodiumStirlingSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04StirlingConvertorWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05SelfRegulatingCoreWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06VacuumCoolingParadoxBridge />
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
