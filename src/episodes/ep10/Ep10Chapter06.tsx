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
import { FissionStirlingRadiatorSim } from "./FissionStirlingRadiatorSim";
import { getEp10Chapter } from "./ep10Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1: Chapter 06 Opener over 4K Earth Nuclear Cooling Tower Steam B-Roll (Convection Contrast!) */
const Beat01EarthConvectionContrast: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep10/broll_07_cooling_tower_steam_4k.mp4"
      imageSrc="media/ep10/lunar_fission_radiator_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep10-ch06-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 06 // RADIATING HEAT INTO VACUUM & THE LUNAR GRID"
      rightText="EARTH AIR CONVECTION VS LUNAR VACUUM"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="THE WEIRDEST ENGINEERING PARADOX IN SPACE"
        value="ZERO AIR COOLING"
        subline="On Earth, rivers and giant cooling towers sweep reactor heat away effortlessly. In the hard lunar vacuum, empty space acts like an insulating thermos bottle."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): 160 kWt Thermal -> 120 kWt Waste Heat Trapped in Vacuum Thermos Bottle */
const Beat02ThermosBottleHeatTrap: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep10/lunar_fission_radiator_plate.jpg"
      preset="slow-dolly"
      darken={0.48}
      lightBeam="bone"
      particles={false}
      seed="ep10-ch06-b02"
    />
    <CinemaMinimalHud
      leftText="HARD VACUUM THERMODYNAMICS // 0 W/M² AIR CONVECTION"
      rightText="120 KWT WASTE HEAT MUST ESCAPE"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 170 }}>
      <EditorialHeroStat
        eyebrow="THE ULTIMATE THERMOS BOTTLE"
        value="120 KWT WASTE"
        subline="Every 40 kWe lunar reactor generates 160 kWt of raw nuclear heat. With zero air or river water to carry heat away, the Stirling engines stall within minutes unless infrared wings radiate it into deep space."
        accent={EDITORIAL.signalCrimson}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): v7.4 VacuumRadiatorFinArray — Stefan-Boltzmann P = e*sigma*A*T^4 & 16m / 134 m² Wings */
const Beat03VacuumRadiatorSim: React.FC = () => (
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
    <FissionStirlingRadiatorSim mode="vacuum-t4-radiator" />
  </ContinuousCameraStage>
);

/** Beat 4 (Human Analogy): 1 km Crater Berm Shielding + High-Voltage Hybrid Lunar Microgrid Architecture */
const Beat04HybridMicrogridPlate: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep10/shackleton_vertical_solar_plate.jpg"
      preset="dolly-out"
      darken={0.52}
      lightBeam="bone"
      particles={false}
      seed="ep10-ch06-b04"
    />
    <CinemaMinimalHud
      leftText="HYBRID ARTEMIS MICROGRID // 1 KM BERM ISOLATION"
      rightText="FISSION + VERTICAL SOLAR + H2 FUEL CELLS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 174 }}>
      <EditorialHeroStat
        eyebrow="SHIELDED 1 KM BEHIND CRATER RIM"
        value="HYBRID GRID"
        subline="Pivoting sled outriggers anchor the 16-meter nuclear radiator behind a natural regolith berm, feeding high-voltage cables into ridge-top solar arrays and hydrogen storage."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={8}
      />
    </div>
    <div style={{ position: "absolute", right: 86, top: 245 }}>
      <ScaleComparator
        title="PERMANENT LUNAR BASE ARCHITECTURE"
        enterFrame={14}
        items={[
          { label: "40 kWe Fission Anchor (24/7 Life Support)", metric: "100% uptime", ratio: 1.0, highlight: true },
          { label: "16m Polar Solar Towers (Daytime ISRU)", metric: "86% annual", ratio: 0.86, highlight: true },
          { label: "Regenerative H2/O2 Fuel Cell Peak Buffer", metric: "1,000 Wh/kg", ratio: 0.62 },
        ]}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (Stakes): NASA SVS Earthrise / Lunar Horizon B-Roll — Mining Polar Ice Into Rocket Fuel */
const Beat05IceMiningStakes: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep10/broll_03_ia_earthrise_horizon_hd.mp4"
      imageSrc="media/ep10/empty_shackleton_crater_rim.jpg"
      preset="slow-dolly"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep10-ch06-b05"
    />
    <CinemaMinimalHud
      leftText="IN-SITU RESOURCE UTILIZATION // POLAR WATER ICE"
      rightText="LIQUID OXYGEN + HYDROGEN PROPELLANT"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 170 }}>
      <EditorialHeroStat
        eyebrow="SOLAR + NUCLEAR SYNERGY"
        value="PERMANENT FOOTHOLD"
        subline="Ridge-top vertical solar sails harvest cheap daytime megawatts to crack polar water ice into rocket fuel — while silent fission reactors keep crews alive through every 354-hour freeze."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Outro Bridge): DepthLayeredHero on EMPTY Lunar Plains + Vacuum Radiator Wing Cutout (1st of 2 max uses) */
const Beat06BlueprintOutro: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep10/empty_lunar_plains_night.jpg"
    fgCutoutSrc="media/ep10/vacuum_radiator_wing_cutout.png"
    giantBackText="134 M²"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={325}
    giantTopPx={170}
    topHeadline="BLUEPRINT EARTH"
    topEyebrow="ONE PERMANENT FOOTHOLD OFF EARTH — ONE BLUEPRINT AT A TIME"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={215}
    fgBottomPx={10}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep10Chapter06: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp10Chapter("ch06");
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

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 18, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01EarthConvectionContrast />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02ThermosBottleHeatTrap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03VacuumRadiatorSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04HybridMicrogridPlate />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05IceMiningStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06BlueprintOutro />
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
