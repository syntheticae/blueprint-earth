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
  BlueprintUnfoldStage,
  directionalMaskSweep,
  matchCutZoom,
  ScaleComparator,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep08WorkbenchDissection } from "./Ep08WorkbenchDissection";
import { EP08_CAD_SCHEMATIC_16X9, getEp08Chapter } from "./ep08Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (v7.2 Opening Archetype: BlueprintUnfoldStage over Live 4K Server Hardware B-Roll — ZERO cream!) */
const Beat01BlueprintUnfoldColdOpen: React.FC = () => (
  <AbsoluteFill>
    <BlueprintUnfoldStage
      videoSrc="media/ep08/broll_01_server_aisle_4k.mp4"
      imageSrc="media/ep08/ep08_thumb_hero.jpg"
      schematicPath={EP08_CAD_SCHEMATIC_16X9[0]}
      schematicPaths={EP08_CAD_SCHEMATIC_16X9}
      code="BLUEPRINT EARTH // EP08 · CHAPTER 01"
      headline="THE 1,000-MEGAWATT WALL"
      subline="1 AI SUPERCLUSTER = 800,000 HOMES · 120 KW PER LIQUID RACK"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Moving 4K Server Rack Patch Hardware — Every Watt Leaves As Pure Heat */
const Beat02BlastFurnacePhysics: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep08/broll_02_datacenter_patch_4k.mp4"
      imageSrc="media/ep08/hot_aisle_thermal_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep08-ch01-b02"
    />
    <CinemaMinimalHud
      leftText="FIRST LAW OF THERMODYNAMICS // 100% HEAT CONVERSION"
      rightText="100,000 FRONTIER GPUS INDOORS"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="INDOOR THERMAL BLAST FURNACE"
        value="100% HEAT"
        subline="Every single watt entering an AI accelerator leaves as pure thermal exhaust — turning a quiet server warehouse into an industrial heat core."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Intro): CNC-Skived Copper Micro-Channel Cold Plate on Cleanroom ESD Workbench */
const Beat03ColdPlateWorkbench: React.FC = () => (
  <Ep08WorkbenchDissection
    specimenSrc="media/ep08/coldplate_copper_cutout.png"
    specimenWidthPx={640}
    specimenBottomPx={160}
    eyebrow="DIRECT-TO-CHIP HARDWARE // SILICON SURVIVAL"
    title="350-MICRON COPPER COLD PLATE"
    callouts={[
      { x: 96, y: 295, label: "SKIVED COPPER MICRO-FINS", sub: "350 μm CHANNELS FLUSH OVER GPU DIE", delay: 16, arrowFrom: { x: 255, y: 58 }, arrowTo: { x: 799, y: 346 } },
      { x: 1330, y: 265, label: "STAINLESS COOLANT BARBS", sub: "25°C INLET → 48°C HOT RETURN", delay: 42, arrowFrom: { x: -20, y: 18 }, arrowTo: { x: -205, y: 206 } },
      { x: 1330, y: 720, label: "ANODIZED TORQUE BRACKET", sub: "CLAMPS 1,400W PACKAGE FLAT", delay: 68, arrowFrom: { x: -20, y: 14 }, arrowTo: { x: -100, y: -79 } },
    ]}
  />
);

/** Beat 4 (Human Analogy): Power-Density Scale Explosion (10 kW Legacy Rack -> 120 kW Liquid AI -> 1 GW City Load) */
const Beat04GigawattScaleAnalogy: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep08/gpu_cluster_aisle_plate.jpg"
      preset="slow-dolly"
      darken={0.56}
      lightBeam="bone"
      particles={false}
      seed="ep08-ch01-b04"
    />
    <CinemaMinimalHud
      leftText="POWER DENSITY EXPLOSION // 2015–2026"
      rightText="1 GIGAWATT = 800,000 HOMES"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 180 }}>
      <EditorialHeroStat
        eyebrow="CITY-SCALE COMPUTE FOOTPRINT"
        value="1,000 MW"
        subline="One frontier AI campus now draws the continuous electrical demand of Seattle — twelve times denser per steel cabinet than legacy cloud servers."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={8}
      />
    </div>
    <div style={{ position: "absolute", right: 92, top: 255 }}>
      <ScaleComparator
        title="POWER DENSITY JUMP (PER CABINET & CAMPUS)"
        enterFrame={14}
        items={[
          { label: "2015 Legacy Cloud Server Rack", metric: "10 kW", ratio: 0.08 },
          { label: "2022 Air-Cooled GPU Rack Limit", metric: "45 kW", ratio: 0.37 },
          { label: "2026 Liquid AI Rack (NVL72)", metric: "120 kW", ratio: 1.0, highlight: true },
          { label: "1 GW AI Campus vs US City Load", metric: "800,000 Homes", ratio: 0.94, highlight: true },
        ]}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Moving 4K High-Voltage Electrical Transmission Grid — AI Collides With Physical Grid Limits */
const Beat05GridPhysicsStakes: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep08/broll_03_power_grid_4k.mp4"
      imageSrc="media/ep08/nuclear_substation_plate.jpg"
      preset="dolly-in"
      darken={0.42}
      lightBeam="bone"
      particles={false}
      seed="ep08-ch01-b05"
    />
    <CinemaMinimalHud
      leftText="PHYSICAL BOTTLENECK // NORTHERN VIRGINIA · TEXAS · MIDWEST"
      rightText="THERMODYNAMICS MEETS UTILITY GRIDS"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="NO LONGER JUST A SOFTWARE PROBLEM"
        value="HARD PHYSICS"
        subline="Scaling frontier AI now hits three physical walls simultaneously: heat transfer, copper I²R resistance, and multi-gigawatt nuclear transmission."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Dark Cleanroom Hall + 120 kW Liquid-Cooled AI Rack Cutout */
const Beat06LiquidRackDepthBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep08/empty_cleanroom_aisle.jpg"
    fgCutoutSrc="media/ep08/liquid_rack_cutout.png"
    giantBackText="1,000MW"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={350}
    giantTopPx={195}
    topHeadline="OPENING THE BLUEPRINT"
    topEyebrow="LIQUID LOOPS · 20MS GRID SHOCKS · NUCLEAR SUBSTATIONS"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={310}
    fgBottomPx={12}
    bgDarken={0.32}
    cameraDirection="pull-out"
  />
);

export const Ep08Chapter01: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp08Chapter("ch01");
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
          <Beat01BlueprintUnfoldColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02BlastFurnacePhysics />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03ColdPlateWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04GigawattScaleAnalogy />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05GridPhysicsStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06LiquidRackDepthBridge />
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
