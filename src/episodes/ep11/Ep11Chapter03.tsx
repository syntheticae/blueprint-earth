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
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep11WorkbenchDissection } from "./Ep11WorkbenchDissection";
import { SingleCrystalCreepSim } from "./SingleCrystalCreepSim";
import { getEp11Chapter } from "./ep11Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1: Chapter 03 Opener over 4K Molten Alloy Vacuum Furnace Pour B-Roll */
const Beat01MicroscopicCrystalPatchwork: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep11/broll_03_molten_alloy_furnace_4k.mp4"
      imageSrc="media/ep11/bridgman_vacuum_foundry_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep11-ch03-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 03 // GROWING ONE UNBROKEN METAL CRYSTAL"
      rightText="CMSX-4 NICKEL-RHENIUM SINGLE-CRYSTAL SUPERALLOY"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="THE HIDDEN FLAW IN ORDINARY METAL"
        value="MILLIONS OF SEAMS"
        subline="Under an electron microscope, ordinary cast alloy is not a solid block at all—it is a patchwork of microscopic crystal grains colliding along weak fault lines called grain boundaries."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): GrainBoundaryCreepSim — Intergranular Creep Crack Propagation vs Single Crystal */
const Beat02GrainBoundaryCreepSim: React.FC = () => (
  <SingleCrystalCreepSim mode="grain-boundary-creep" />
);

/** Beat 3 (Mechanism Sim): Bridgman Vacuum Furnace Withdrawal (1,450C -> 3-5 mm/min) */
const Beat03BridgmanVacuumCasting: React.FC = () => (
  <SingleCrystalCreepSim mode="spiral-helix-cast" />
);

/** Beat 4 (Human Analogy): Grounded Spiral Grain Selector Helix Casting on Workbench (1/2 max uses) */
const Beat04SpiralHelixWorkbench: React.FC = () => (
  <Ep11WorkbenchDissection
    specimenSrc="media/ep11/spiral_helix_cast_cutout.png"
    specimenWidthPx={270}
    specimenBottomPx={85}
    eyebrow="BRIDGMAN DIRECTIONAL SOLIDIFICATION // 3–5 MM PER MINUTE"
    title="THE CORKSCREW CRYSTAL FILTER"
    callouts={[
      {
        x: 96,
        y: 255,
        label: "ONE UNBROKEN LATTICE",
        sub: "ENTIRE AIRFOIL = ONE [001] CRYSTAL",
        delay: 14,
        arrowFrom: { x: 250, y: 58 },
        arrowTo: { x: 794, y: 121 },
      },
      {
        x: 96,
        y: 580,
        label: "SPIRAL PIGTAIL SELECTOR",
        sub: "BLOCKS ALL COMPETING GRAINS EXCEPT ONE",
        delay: 40,
        arrowFrom: { x: 250, y: 58 },
        arrowTo: { x: 814, y: 136 },
      },
      {
        x: 1315,
        y: 790,
        label: "WATER-COOLED CHILL PLATE",
        sub: "STARTS UPWARD SOLIDIFICATION IN VACUUM",
        delay: 64,
        arrowFrom: { x: -24, y: 24 },
        arrowTo: { x: -305, y: 136 },
      },
    ]}
  />
);

/** Beat 5 (Stakes): 3% Rhenium + 70% Gamma-Prime Interlocking Cubic Blocks (25,000+ Hours Creep Life) */
const Beat05RheniumGammaPrimeStakes: React.FC = () => (
  <ContinuousCameraStage
    worldWidth={1920}
    worldHeight={1080}
    showBlueprintGrid={false}
    keyframes={[
      { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
      { frame: 180, fx: 952, fy: 536, zoom: 1.024 },
      { frame: 400, fx: 968, fy: 544, zoom: 1.012 },
    ]}
  >
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep11/bridgman_vacuum_foundry_plate.jpg"
        preset="slow-dolly"
        darken={0.48}
        lightBeam="bone"
        particles={false}
        seed="ep11-ch03-b05"
      />
      <CinemaMinimalHud
        leftText="RARE-EARTH METALLURGY // 3% RHENIUM + GAMMA-PRIME CUBES"
        rightText="70% INTERLOCKING NANOCUBES · 25,000 HRS @ 1,100°C"
        accent={EDITORIAL.oxidizedBrass}
      />
      <div style={{ position: "absolute", left: 96, top: 170 }}>
        <EditorialHeroStat
          eyebrow="GAMMA-PRIME ATOMIC ARMOR"
          value="70% CUBIC LOCK"
          subline="Blending 3 percent rhenium—one of Earth's rarest elements—and precision heat-treating packs 70 percent of the interior with interlocking gamma-prime cubes that arrest atomic slip for 25,000+ hours."
          accent={EDITORIAL.oxidizedBrass}
          delayFrames={10}
        />
      </div>
    </AbsoluteFill>
  </ContinuousCameraStage>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Vacuum Foundry Plate + Spiral Helix Cutout (2/2 max uses) */
const Beat06AirBlanketBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep11/empty_foundry_vacuum_dark.jpg"
    fgCutoutSrc="media/ep11/spiral_helix_cast_cutout.png"
    giantBackText="1 CRYSTAL"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={255}
    giantTopPx={175}
    topHeadline="STILL MELTS AT 1,350°C"
    topEyebrow="NEXT: EXHALING AN INVISIBLE AIR BLANKET THROUGH ITS OWN SKIN"
    topAccentColor={EDITORIAL.signalCrimson}
    fgWidthPx={220}
    fgBottomPx={12}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep11Chapter03: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp11Chapter("ch03");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01MicroscopicCrystalPatchwork />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02GrainBoundaryCreepSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03BridgmanVacuumCasting />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04SpiralHelixWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05RheniumGammaPrimeStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06AirBlanketBridge />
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
