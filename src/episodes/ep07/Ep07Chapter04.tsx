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
  directionalMaskSweep,
  hardBeatFlashCut,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { ConcretePumpFoundationSim } from "./ConcretePumpFoundationSim";
import { Ep07WorkbenchDissection } from "./Ep07WorkbenchDissection";
import { getEp07Chapter } from "./ep07Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving 4K Coastal High-Rise Concrete Tower Crane — 900,000 Tons Of Concrete & Rebar */
const Beat01CoastalTowerCraneParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep07/broll_07_crane_coast_4k.mp4"
      imageSrc="media/ep07/concrete_night_pour_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep07-ch04-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 04 // PUMPING LIQUID ROCK 600M UP"
      rightText="500,000 M³ C85 CONCRETE + 80,000 T REBAR"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="TOTAL STRUCTURAL DEAD MASS"
        value="900,000 TONS"
        subline="Hauling half a million cubic meters of liquid rock up a kilometer in crane buckets would take decades."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Moving 4K Concrete Rebar Pour — Why Ordinary Concrete Seizes Solid In 45°C Pipes */
const Beat02ConcreteSeizureFail: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep07/broll_08_concrete_rebar_4k.mp4"
      imageSrc="media/ep07/concrete_night_pour_plate.jpg"
      preset="tension-push"
      darken={0.46}
      lightBeam="bone"
      particles={false}
      seed="ep07-ch04-b02"
    />
    <CinemaMinimalHud
      leftText="HYDRAULIC PIPE FAILURE // BLEED & FLASH-SET"
      rightText="45°C DESERT DAYTIME POURS BANNED"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="CRITICAL PIPELINE HAZARD"
        value="600M ROCK PLUG"
        subline="Under 250-bar pressure and scorching desert sun, ordinary mix bleeds water and flashes solid—seizing the entire vertical steel riser."
        accent={EDITORIAL.signalCrimson}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (SIGNATURE SIMULATOR #3A): 600-Meter High-Pressure Concrete Pumping Simulator */
const Beat03HighPressurePumpSim: React.FC = () => (
  <AbsoluteFill>
    <ConcretePumpFoundationSim mode="concrete-pump" />
    <CinemaMinimalHud
      leftText="HIGH-PRESSURE CONCRETE RISER // NOCTURNAL POUR"
      rightText="250-BAR PISTONS · ICE-CHILLED <10°C C85 MIX"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): Twin-Cylinder 250-Bar Hydraulic Concrete Line Pump Dissection on Structural Desk */
const Beat04PumpMachineWorkbench: React.FC = () => (
  <Ep07WorkbenchDissection
    specimenSrc="media/ep07/highpressure_pump_cutout.png"
    specimenWidthPx={820}
    specimenBottomPx={210}
    eyebrow="HYDRAULIC LINE PUMP // 3,625 PSI DISCHARGE"
    title="TWIN-CYLINDER 250-BAR CONCRETE PUMP"
    callouts={[
      { x: 96, y: 275, label: "CHROME HYDRAULIC RAMS", sub: "145 BAR GRAVITY + 105 BAR FRICTION", delay: 16, arrowFrom: { x: 165, y: 56 }, arrowTo: { x: 580, y: 405 } },
      { x: 1360, y: 275, label: "FLAKED-ICE CHILLED HOPPER", sub: "MIX COOLED BELOW 10°C AT NIGHT", delay: 42, arrowFrom: { x: -20, y: 18 }, arrowTo: { x: -315, y: 255 } },
      { x: 1360, y: 605, label: "125MM SEAMLESS RISER", sub: "SHOOTS ROCK UP TWO EIFFEL TOWERS", delay: 68, arrowFrom: { x: -20, y: 14 }, arrowTo: { x: -135, y: 78 } },
    ]}
  />
);

/** Beat 5 (SIGNATURE SIMULATOR #3B): 105-Meter Deep 270-Pile Raft Foundation Simulator */
const Beat05PiledRaftSim: React.FC = () => (
  <AbsoluteFill>
    <ConcretePumpFoundationSim mode="piled-raft" />
    <CinemaMinimalHud
      leftText="RED SEA GEOTECHNICAL FOUNDATION // OBHUR CREEK"
      rightText="270 BORED PILES · 105M DEEP · 5M RAFT"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Nocturnal Concrete Slab Deck + Drilled Pile Core Cutout */
const Beat06FoundationPileBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep07/empty_concrete_plaza_night.jpg"
    fgCutoutSrc="media/ep07/drilled_pile_core_cutout.png"
    giantBackText="105M"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.90}
    giantFontSize={410}
    giantTopPx={220}
    topHeadline="LOCKED TO THE EARTH"
    topEyebrow="NEXT: THE 1KM INDOOR WEATHER MACHINE"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={280}
    fgBottomPx={-55}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep07Chapter04: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp07Chapter("ch04");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01CoastalTowerCraneParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02ConcreteSeizureFail />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03HighPressurePumpSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04PumpMachineWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05PiledRaftSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06FoundationPileBridge />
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
