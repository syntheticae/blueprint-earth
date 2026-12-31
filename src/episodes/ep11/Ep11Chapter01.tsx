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
  TelemetryCountdownHook,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep11WorkbenchDissection } from "./Ep11WorkbenchDissection";
import { TurbofanBraytonCutawaySim } from "./TurbofanBraytonCutawaySim";
import { getEp11Chapter } from "./ep11Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Opening Archetype: TelemetryCountdownHook on 4K Spinning Turbofan Intake B-Roll — ZERO cream!) */
const Beat01TelemetryColdOpen: React.FC = () => (
  <AbsoluteFill>
    <TelemetryCountdownHook
      videoSrc="media/ep11/broll_01_turbofan_intake_4k.mp4"
      imageSrc="media/ep11/ep11_thumb_hero.jpg"
      startValue={1080}
      targetValue={1700}
      unit="°C"
      label="BLUEPRINT EARTH // EP11 · HIGH-PRESSURE TURBINE CORE"
      thresholdBadge="NICKEL SUPERALLOY MELTING POINT: 1,350°C"
      subline="300°C HOTTER THAN MELTING METAL • 18 TONS CENTRIFUGAL PULL PER BLADE"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Moving 4K Widebody Climb — Why Ordinary Aerospace Steel & Titanium Melt in Seconds */
const Beat02MeltingMetalTrap: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep11/broll_02_widebody_climb_4k.mp4"
      imageSrc="media/ep11/turbofan_intake_cleanroom_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep11-ch01-b02"
    />
    <CinemaMinimalHud
      leftText="FLAGSHIP TURBOFANS // GE9X & ROLLS-ROYCE TRENT XWB"
      rightText="25,000+ FLIGHT HOURS IN WHITE-HOT EXHAUST"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="THERMAL IMPOSSIBILITY AT 35,000 FEET"
        value="+350°C OVER MELT"
        subline="Ordinary aerospace steel or titanium loses structural strength and liquefies inside seconds, yet commercial high-pressure turbine blades survive tens of thousands of hours inside the flame."
        accent={EDITORIAL.signalCrimson}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): Centrifugal Furnace Cutaway — 1,700C Flame vs 1,350C Alloy Limit + 18T Pull */
const Beat03CentrifugalFurnaceSim: React.FC = () => (
  <TurbofanBraytonCutawaySim mode="centrifugal-furnace" />
);

/** Beat 4 (Human Analogy): Grounded Single-Crystal Blade Cutout on Propulsion Workbench (1/2 max uses) */
const Beat04ButterKnifeAnalogyWorkbench: React.FC = () => (
  <Ep11WorkbenchDissection
    specimenSrc="media/ep11/single_crystal_blade_cutout.png"
    specimenWidthPx={330}
    specimenBottomPx={90}
    eyebrow="CENTRIFUGAL LOAD ANALOGY // 11,000 RPM HIGH-PRESSURE ROTOR"
    title="CITY BUS ON A BUTTER KNIFE"
    callouts={[
      {
        x: 96,
        y: 255,
        label: "18 METRIC TONS PULL",
        sub: "LOADED CITY BUS PER PALM-SIZED BLADE",
        delay: 14,
        arrowFrom: { x: 250, y: 58 },
        arrowTo: { x: 744, y: 111 },
      },
      {
        x: 96,
        y: 560,
        label: "ZERO CREEP TOLERANCE",
        sub: "CANNOT STRETCH EVEN 1 MILLIMETER",
        delay: 40,
        arrowFrom: { x: 250, y: 58 },
        arrowTo: { x: 764, y: 46 },
      },
      {
        x: 1315,
        y: 760,
        label: "FIR-TREE ROOT ANCHOR",
        sub: "LOCKS INTO SPINNING TURBINE HUB",
        delay: 64,
        arrowFrom: { x: -24, y: 24 },
        arrowTo: { x: -245, y: 116 },
      },
    ]}
  />
);

/** Beat 5 (Stakes): 2mm Supersonic Tip-Rub Catastrophe inside a $40-Million Engine */
const Beat05TipRubStakes: React.FC = () => (
  <ContinuousCameraStage
    worldWidth={1920}
    worldHeight={1080}
    showBlueprintGrid={false}
    keyframes={[
      { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
      { frame: 180, fx: 952, fy: 536, zoom: 1.024 },
      { frame: 400, fx: 968, fy: 542, zoom: 1.012 },
    ]}
  >
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep11/blade_off_test_cell_plate.jpg"
        preset="dolly-in"
        darken={0.48}
        lightBeam="crimson"
        particles={false}
        seed="ep11-ch01-b05"
      />
      <CinemaMinimalHud
        leftText="CLEARANCE MARGIN // SUB-MILLIMETER SHROUD GAP"
        rightText="SUPERSONIC TIP RUB DESTROYS CORE IN MILLISECONDS"
        accent={EDITORIAL.signalCrimson}
      />
      <div style={{ position: "absolute", left: 96, top: 174 }}>
        <EditorialHeroStat
          eyebrow="CATASTROPHIC CREEP FAILURE LIMIT"
          value="2 MILLIMETERS"
          subline="Stretch a single high-pressure blade by just two millimeters under heat and load, and its tip impacts the outer shroud at supersonic speed—tearing apart a 40-million-dollar engine in milliseconds."
          accent={EDITORIAL.signalCrimson}
          delayFrames={10}
        />
      </div>
    </AbsoluteFill>
  </ContinuousCameraStage>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Test Cell Plate + Turbine Disk Hub Cutout (1/2 max uses) */
const Beat06OpenBlueprintBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep11/empty_turbine_testcell_dark.jpg"
    fgCutoutSrc="media/ep11/turbine_disk_hub_cutout.png"
    giantBackText="1,700°C"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={305}
    giantTopPx={165}
    topHeadline="OPENING THE BLUEPRINT"
    topEyebrow="FIVE STACKED BREAKTHROUGHS BEYOND MELTING METAL"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={420}
    fgBottomPx={28}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep11Chapter01: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp11Chapter("ch01");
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
          <Beat01TelemetryColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02MeltingMetalTrap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03CentrifugalFurnaceSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04ButterKnifeAnalogyWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05TipRubStakes />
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
