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
  matchCutZoom,
  ScaleComparator,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep05WorkbenchDissection } from "./Ep05WorkbenchDissection";
import { MagneticPinchSim } from "./MagneticPinchSim";
import { getEp05Chapter } from "./ep05Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): 1 Shot Per Day vs 30 Million Pulses Per Year */
const Beat01RepetitionRateParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep05/z_machine_highbay_wide.jpg"
      preset="dolly-out"
      darken={0.40}
      lightBeam="brass"
      particles={false}
      seed="ep05-ch06-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 06 // FROM SINGLE SHOT TO POWER PLANT"
      rightText="1 SHOT / DAY → 30,000,000 PULSES / YEAR"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 152 }}>
      <EditorialHeroStat
        eyebrow="COMMERCIAL FUSION REPETITION GAP"
        value="30M / YR"
        subline="Sandia's Z-Machine fires roughly once per day—a grid plant must pulse every few seconds nonstop."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Moving Industrial Laser Sparks B-Roll — Zero Human Wrench Refurbishment */
const Beat02NoWrenchRefurbish: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep05/broll_03_laser_sparks.mp4"
      imageSrc="media/ep05/capacitor_bank_oil_blur.jpg"
      preset="dolly-in"
      darken={0.38}
      lightBeam="crimson"
      particles={false}
      seed="ep05-ch06-b02"
    />
    <CinemaMinimalHud
      leftText="INDUSTRIAL AUTOMATION LIMIT"
      rightText="NO MANUAL VACUUM REBUILDS EVERY 3 SECONDS"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 156 }}>
      <EditorialHeroStat
        eyebrow="THE MAINTENANCE WALL"
        value="EVERY 3 SEC"
        subline="No crew with wrenches can enter a radioactive tank to swap melted cones or flush giant oil vaults."
        accent={EDITORIAL.crimsonText}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (SIGNATURE SIMULATOR 4): Solid-State Driver Bricks & Direct Electromagnetic Inductive Recovery */
const Beat03DirectRecoverySim: React.FC = () => (
  <AbsoluteFill>
    <MagneticPinchSim mode="direct-recovery" />
    <CinemaMinimalHud
      leftText="NEXT-GEN REPETITIVE ARCHITECTURE"
      rightText="SOLID-STATE BRICKS · REGENERATIVE MAGNETIC RECOVERY"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy / Hardware Specimen): Next-Gen Solid-State Pulsed Driver Brick on Walnut Workbench */
const Beat04SolidStateBrickBench: React.FC = () => (
  <Ep05WorkbenchDissection
    specimenSrc="media/ep05/solidstate_brick_cutout.png"
    specimenWidthPx={740}
    eyebrow="MODULAR PULSED-POWER REPLACEMENT"
    title="SOLID-STATE DRIVER BRICK"
    callouts={[
      { x: 115, y: 525, label: "LAMINATED COPPER BUSBARS", sub: "DIRECT INDUCTIVE RECHARGE", delay: 16, arrowFrom: { x: 295, y: 22 }, arrowTo: { x: 525, y: 95 } },
      { x: 1320, y: 315, label: "SILICON-CARBIDE SWITCHES", sub: "ZERO SPARK-GAP EROSION", delay: 44, arrowFrom: { x: -16, y: 20 }, arrowTo: { x: -255, y: 118 } },
      { x: 1320, y: 635, label: "ANODIZED COOLING CHASSIS", sub: "THOUSANDS FIRED IN LOCKSTEP", delay: 72, arrowFrom: { x: -16, y: 12 }, arrowTo: { x: -215, y: -42 } },
    ]}
  />
);

/** Beat 5 (Stakes): Moving Power Substation B-Roll + Modular Pulsed Fusion vs $20B Cathedral Comparator */
const Beat05ModularGridStakes: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep05/broll_04_power_substation.mp4"
      imageSrc="media/ep05/tokamak_giant_hall_blur.jpg"
      preset="pan-left"
      darken={0.48}
      lightBeam="brass"
      particles={false}
      seed="ep05-ch06-b05"
    />
    <CinemaMinimalHud
      leftText="NET-GAIN ENERGY FRONTIER"
      rightText="MODULAR ITERATION VS 20-YEAR MEGASTRUCTURE"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 88, top: 158 }}>
      <EditorialHeroStat
        eyebrow="REGENERATIVE MAGNETIC BRAKING"
        value="DIRECT GRID"
        subline="Harvesting electricity straight from expanding plasma—skipping giant steam turbines."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
    <div style={{ position: "absolute", right: 88, bottom: 158 }}>
      <ScaleComparator
        title="NEXT-GEN PULSED COMMERCIAL ROADMAP"
        enterFrame={18}
        items={[
          { label: "DIRECT INDUCTIVE EFFICIENCY", metric: "NO STEAM", ratio: 0.92, highlight: true },
          { label: "SOLID-STATE DRIVER MODULARITY", metric: "MASS-BUILT", ratio: 0.96, highlight: true },
          { label: "CONSTRUCTION LEAD TIME", metric: "YEARS VS DECADES", ratio: 0.85, highlight: true },
        ]}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Outro CTA): DepthLayeredHero on EMPTY Desert High Bay + Solid-State Driver Brick Cutout */
const Beat06OutroDepthHero: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep05/desert_highbay_empty.jpg"
    fgCutoutSrc="media/ep05/solidstate_brick_cutout.png"
    giantBackText="100M°C"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={370}
    giantTopPx={185}
    topHeadline="BLUEPRINT EARTH"
    topEyebrow="SUBSCRIBE FOR THE HIDDEN SYSTEMS SHAPING OUR WORLD"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={760}
    fgBottomPx={48}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep05Chapter06: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp05Chapter("ch06");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 18, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01RepetitionRateParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02NoWrenchRefurbish />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03DirectRecoverySim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04SolidStateBrickBench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05ModularGridStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06OutroDepthHero />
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
            <Sequence key={i} from={tr} durationInFrames={44}>
              <Audio src={staticFile(sfxFiles[i % sfxFiles.length])} volume={0.46} />
            </Sequence>
          ))}
        </>
      )}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
