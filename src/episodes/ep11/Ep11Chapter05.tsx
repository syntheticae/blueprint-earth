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
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep11WorkbenchDissection } from "./Ep11WorkbenchDissection";
import { TbcThermalDropSim } from "./TbcThermalDropSim";
import { getEp11Chapter } from "./ep11Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1: Chapter 05 Opener over 4K Volcanic Thermal Shock B-Roll */
const Beat01CeramicShockParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep11/broll_04_volcanic_ash_lava_4k.mp4"
      imageSrc="media/ep11/eb_pvd_ceramic_chamber_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep11-ch05-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 05 // THE 200-MICRON CERAMIC SHIELD"
      rightText="THERMAL SHOCK: -50°C TO 1,700°C IN SECONDS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="THE CERAMIC MUG PARADOX"
        value="-50°C → 1,700°C"
        subline="Pour boiling water into a frozen ceramic mug and it fractures immediately—yet jet engineers armor every high-pressure turbine blade in ceramic specifically to survive extreme thermal shock."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Why Rigid Continuous Ceramic Shatters on Takeoff */
const Beat02ThermalExpansionMismatch: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep11/eb_pvd_ceramic_chamber_plate.jpg"
      preset="slow-dolly"
      darken={0.48}
      lightBeam="bone"
      particles={false}
      seed="ep11-ch05-b02"
    />
    <CinemaMinimalHud
      leftText="EXPANSION MISMATCH // NICKEL SUPERALLOY VS RIGID CERAMIC"
      rightText="SOLID SHELL SPALLS OFF ON FIRST TAKEOFF"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 170 }}>
      <EditorialHeroStat
        eyebrow="COEFFICIENT OF THERMAL EXPANSION"
        value="SPALLATION RISK"
        subline="Under full-power heating, the underlying nickel superalloy stretches far faster than a continuous ceramic shell—ripping ordinary solid coatings clean off the metal."
        accent={EDITORIAL.signalCrimson}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): 200-Micron EB-PVD Columnar YSZ Ceramic Pillars + Thermal Gradient Drop */
const Beat03TbcThermalDropSim: React.FC = () => <TbcThermalDropSim />;

/** Beat 4 (Human Analogy): Grounded TBC Ceramic Blade & Fir-Tree Root Dovetail Workbench (2/2 max uses) */
const Beat04FirTreeRootWorkbench: React.FC = () => (
  <Ep11WorkbenchDissection
    specimenSrc="media/ep11/tbc_ceramic_blade_cutout.png"
    specimenWidthPx={330}
    specimenBottomPx={90}
    eyebrow="COLUMNAR YSZ + PRECISION BROACHING // 18-TON DOVETAIL GRIP"
    title="CERAMIC SKIN & FIR-TREE ROOT"
    callouts={[
      {
        x: 96,
        y: 255,
        label: "200-MICRON YSZ COATING",
        sub: "FLEXES LIKE TOOTHBRUSH BRISTLES · -200°C DROP",
        delay: 14,
        arrowFrom: { x: 250, y: 58 },
        arrowTo: { x: 769, y: 131 },
      },
      {
        x: 96,
        y: 565,
        label: "NICKEL-ALUMINIDE BOND COAT",
        sub: "ANCHORS CERAMIC TO CMSX-4 SINGLE CRYSTAL",
        delay: 40,
        arrowFrom: { x: 250, y: 58 },
        arrowTo: { x: 784, y: 41 },
      },
      {
        x: 1315,
        y: 760,
        label: "FIR-TREE ROOT DOVETAIL",
        sub: "DISTRIBUTES 18 TONS PULL & DAMPENS VIBRATION",
        delay: 64,
        arrowFrom: { x: -24, y: 24 },
        arrowTo: { x: -245, y: 116 },
      },
    ]}
  />
);

/** Beat 5 (Stakes): Grounded SiC Ceramic Matrix Composite (CMC) Shroud Workbench (1/2 max uses) */
const Beat05CmcShroudWorkbench: React.FC = () => (
  <Ep11WorkbenchDissection
    specimenSrc="media/ep11/cmc_turbine_shroud_cutout.png"
    specimenWidthPx={580}
    specimenBottomPx={170}
    eyebrow="GE9X NEXT-GEN MATERIALS // 100+ SILICON-CARBIDE CMC PARTS"
    title="BEYOND NICKEL: CERAMIC MATRIX COMPOSITES"
    callouts={[
      {
        x: 96,
        y: 265,
        label: "1/3 THE WEIGHT OF NICKEL",
        sub: "WOVEN SILICON-CARBIDE FIBERS IN CERAMIC MATRIX",
        delay: 14,
        arrowFrom: { x: 250, y: 58 },
        arrowTo: { x: 724, y: 291 },
      },
      {
        x: 96,
        y: 610,
        label: "1,300°C UNCOOLED LIMIT",
        sub: "USES FAR LESS BLEED AIR FOR HIGHER EFFICIENCY",
        delay: 40,
        arrowFrom: { x: 250, y: 58 },
        arrowTo: { x: 714, y: 136 },
      },
      {
        x: 1320,
        y: 480,
        label: "SHROUDS & COMBUSTOR LINERS",
        sub: "ALREADY FLYING IN MODERN COMMERCIAL CORES",
        delay: 64,
        arrowFrom: { x: -24, y: 24 },
        arrowTo: { x: -170, y: 166 },
      },
    ]}
  />
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Hangar Blueprint Plate + CMC Shroud Cutout (2/2 max uses) */
const Beat06BladeOffBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep11/empty_hangar_blueprint_dark.jpg"
    fgCutoutSrc="media/ep11/cmc_turbine_shroud_cutout.png"
    giantBackText="200 MICRON"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={245}
    giantTopPx={175}
    topHeadline="THE FINAL CERTIFICATION TEST"
    topEyebrow="DELIBERATELY BLOWING UP A RUNNING 40-MILLION-DOLLAR ENGINE"
    topAccentColor={EDITORIAL.signalCrimson}
    fgWidthPx={540}
    fgBottomPx={65}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep11Chapter05: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp11Chapter("ch05");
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
          <Beat01CeramicShockParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02ThermalExpansionMismatch />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03TbcThermalDropSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04FirTreeRootWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 12 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05CmcShroudWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "X" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06BladeOffBridge />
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
