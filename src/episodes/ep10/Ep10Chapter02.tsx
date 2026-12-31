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
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  ContinuousCameraStage,
  directionalMaskSweep,
  hardBeatFlashCut,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { BatteryMassWallSim } from "./BatteryMassWallSim";
import { Ep10WorkbenchDissection } from "./Ep10WorkbenchDissection";
import { getEp10Chapter } from "./ep10Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1: Chapter 02 Opener over 4K Orbital Solar Array B-Roll */
const Beat01EarthVsMoonNight: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep10/broll_05_orbital_solar_array_4k.mp4"
      imageSrc="media/ep10/battery_bank_cleanroom_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep10-ch02-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 02 // THE 95-TON BATTERY WALL"
      rightText="EARTH 12 HRS VS MOON 354 HRS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="30× LONGER DARKNESS THAN EARTH"
        value="354 HOURS"
        subline="Earth solar farms only bridge 12 hours until sunrise. A lunar battery bank must carry life support through two uninterrupted Earth weeks of vacuum cold."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2: 40 kW Four-Astronaut Outpost Baseline Load on Aerospace Cleanroom Battery Bank */
const Beat02OutpostBaselineLoad: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep10/battery_bank_cleanroom_plate.jpg"
      preset="slow-dolly"
      darken={0.48}
      lightBeam="bone"
      particles={false}
      seed="ep10-ch02-b02"
    />
    <CinemaMinimalHud
      leftText="NASA OUTPOST BASELINE // 4 ASTRONAUTS CONTINUOUS"
      rightText="30 SUBURBAN HOMES = 40 KW"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 172 }}>
      <EditorialHeroStat
        eyebrow="40 KILOWATTS × 354 HOURS"
        value="14,160 KWH"
        subline="Running oxygen scrubbers, water recovery, and cabin heaters nonstop across one lunar night demands 14.2 megawatt-hours stockpiled before sunset."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): Animated 95-Ton Battery Mass Equation & Stack Simulator */
const Beat03BatteryMassWallSim: React.FC = () => (
  <BatteryMassWallSim mode="storage-mass-math" />
);

/** Beat 4 (Human Analogy): Grounded Space Battery Pack Cutout on Aerospace Workbench */
const Beat04BatteryModuleWorkbench: React.FC = () => (
  <Ep10WorkbenchDissection
    specimenSrc="media/ep10/space_battery_pack_cutout.png"
    specimenWidthPx={560}
    specimenBottomPx={160}
    eyebrow="FLIGHT-QUALIFIED LITHIUM-ION // 150 WH/KG"
    title="TITANIUM SPACE PACK"
    callouts={[
      {
        x: 96,
        y: 268,
        label: "THERMAL ENCLOSURE MASS",
        sub: "HEATED HOUSING CUTS DENSITY TO 150 WH/KG",
        delay: 14,
        arrowFrom: { x: 260, y: 58 },
        arrowTo: { x: 679, y: 268 },
      },
      {
        x: 96,
        y: 590,
        label: "94.4 METRIC TONS TOTAL",
        sub: "HEAVIER THAN A LOADED BOEING 737",
        delay: 42,
        arrowFrom: { x: 420, y: 24 },
        arrowTo: { x: 639, y: 126 },
      },
      {
        x: 1320,
        y: 510,
        label: "2× DAYTIME SOLAR FIELD",
        sub: "HALF RECHARGES BANK BEFORE SUNSET",
        delay: 64,
        arrowFrom: { x: -24, y: 24 },
        arrowTo: { x: -150, y: 136 },
      },
    ]}
  />
);

/** Beat 5 (Stakes): 4K Rocket Launch Ascent — $1,000,000+/kg Lunar Delivery Wall */
const Beat05MillionDollarLaunchWall: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep10/broll_06_rocket_launch_ascent_4k.mp4"
      imageSrc="media/ep10/empty_cislunar_orbit_dark.jpg"
      preset="tension-push"
      darken={0.44}
      lightBeam="none"
      particles={false}
      seed="ep10-ch02-b05"
    />
    <CinemaMinimalHud
      leftText="CISLUNAR PAYLOAD DELIVERY // 384,400 KM"
      rightText="COMMERCIAL LUNAR LANDERS: $1M+ / KG"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 170 }}>
      <EditorialHeroStat
        eyebrow="THE LAUNCH LOGISTICS IMPOSSIBILITY"
        value="$1,000,000 / KG"
        subline="Hauling 95 metric tons of batteries softly onto the lunar surface turns pure solar storage into a multi-billion-dollar fleet of heavy-lift missions."
        accent={EDITORIAL.signalCrimson}
        delayFrames={8}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge): ContinuousCameraStage Launch Cascade Comparison Leading Into Dust Attack */
const Beat06LaunchCascadeBridge: React.FC = () => (
  <ContinuousCameraStage
    worldWidth={1920}
    worldHeight={1080}
    showBlueprintGrid={false}
    keyframes={[
      { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
      { frame: 200, fx: 970, fy: 536, zoom: 1.022 },
      { frame: 400, fx: 954, fy: 542, zoom: 1.012 },
    ]}
  >
    <BatteryMassWallSim mode="launch-cost-cascade" />
  </ContinuousCameraStage>
);

export const Ep10Chapter02: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp10Chapter("ch02");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01EarthVsMoonNight />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02OutpostBaselineLoad />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "48% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03BatteryMassWallSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "X" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04BatteryModuleWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05MillionDollarLaunchWall />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06LaunchCascadeBridge />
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
