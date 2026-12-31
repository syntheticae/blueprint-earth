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
import { Ep09WorkbenchDissection } from "./Ep09WorkbenchDissection";
import { ThermalLifeboatScadaSim } from "./ThermalLifeboatScadaSim";
import { getEp09Chapter } from "./ep09Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving 4K Industrial Chiller Piping — 250 MW Trapped Underground Friction Heat */
const Beat01TrappedHeatFurnace: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep09/broll_05_chiller_plant_4k.mp4"
      imageSrc="media/ep09/cooling_chiller_plant_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep09-ch05-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 05 // 250 MW HEAT & THE +50 PASCAL LIFEBOAT"
      rightText="INSULATING SEABED CHALK · ZERO SKY VENT"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="SUBTERRANEAN THERMAL FURNACE"
        value="250 MEGAWATTS"
        subline="Every express and heavy freight shuttle turns electrical traction and braking energy into continuous thermal heat—trapped inside solid chalk with nowhere to escape."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Grounded 400mm Chilled-Water Pipe Manifold Dissection — Preventing the 50°C Cliff */
const Beat02ChilledManifoldWorkbench: React.FC = () => (
  <Ep09WorkbenchDissection
    specimenSrc="media/ep09/chilled_pipe_manifold_cutout.png"
    specimenWidthPx={680}
    specimenBottomPx={160}
    eyebrow="THERMAL REJECTION HARDWARE // 480 KM LOOP"
    title="400MM CHILLED RADIATOR"
    callouts={[
      {
        x: 100,
        y: 280,
        label: "SECTOR ISOLATION VALVE",
        sub: "ROUTES 3°C COASTAL CHILLER FLOW",
        delay: 14,
        arrowFrom: { x: 355, y: 24 },
        arrowTo: { x: 755, y: 145 },
      },
      {
        x: 100,
        y: 695,
        label: "BARE 400MM STEEL SKIN",
        sub: "UNINSULATED TO ABSORB TUNNEL AIR HEAT",
        delay: 40,
        arrowFrom: { x: 350, y: 18 },
        arrowTo: { x: 560, y: 20 },
      },
      {
        x: 1350,
        y: 650,
        label: "THERMAL DELTA GAUGE",
        sub: "BLOCKS 50°C INVERTER TRIP MID-OCEAN",
        delay: 64,
        arrowFrom: { x: -20, y: 18 },
        arrowTo: { x: -315, y: 92 },
      },
    ]}
  />
);

/** Beat 3 (SIGNATURE v7.3 SIMULATOR #4A): ThermalGradientTube 480 km 3°C Chilled-Water Radiator Loop */
const Beat03ChilledRadiatorSim: React.FC = () => (
  <AbsoluteFill>
    <ThermalLifeboatScadaSim mode="480km-chilled-radiator" />
    <CinemaMinimalHud
      leftText="SHAKESPEARE CLIFF & SANGATTE REFRIGERATION PLANTS"
      rightText="480 KM PIPING · 3°C WATER → 25°C SAFE AIR"
      accent="#60A5FA"
    />
  </AbsoluteFill>
);

/** Beat 4 (SIGNATURE v7.3 SIMULATOR #4B): +50 Pa Central Service Tunnel Fire-Lock Airlock & SCADA */
const Beat04Plus50PaLifeboatSim: React.FC = () => (
  <AbsoluteFill>
    <ThermalLifeboatScadaSim mode="plus50pa-fire-airlock" />
    <CinemaMinimalHud
      leftText="4.8M CENTRAL SERVICE TUNNEL // PNEUMATIC LIFEBOAT"
      rightText="+50 PASCALS HIGHER · 375M CROSS-PASSAGES"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Grounded 2-Hour Fireproof Steel Cross-Passage Blast Door Dissection (1996 & 2008: 0 Fatalities) */
const Beat05FireBlastDoorWorkbench: React.FC = () => (
  <Ep09WorkbenchDissection
    specimenSrc="media/ep09/blast_door_cutout.png"
    specimenWidthPx={410}
    specimenBottomPx={135}
    eyebrow="1996 & 2008 INFERNOS // ZERO FATALITIES"
    title="375M FIREPROOF BLAST DOOR"
    callouts={[
      {
        x: 110,
        y: 295,
        label: "2-HOUR FIREPROOF STEEL",
        sub: "WITHSTOOD 1,000°C TRUCK SHUTTLE FIRES",
        delay: 14,
        arrowFrom: { x: 345, y: 24 },
        arrowTo: { x: 685, y: 120 },
      },
      {
        x: 1320,
        y: 340,
        label: "+50 PA PRESSURE GAUGE",
        sub: "VERIFIES OUTWARD CLEAN-AIR SHIELD",
        delay: 40,
        arrowFrom: { x: -20, y: 24 },
        arrowTo: { x: -175, y: 205 },
      },
      {
        x: 110,
        y: 660,
        label: "CENTRAL WHEEL LATCH",
        sub: "CREW & PASSENGERS WALKED OUT SAFE",
        delay: 64,
        arrowFrom: { x: 355, y: 18 },
        arrowTo: { x: 810, y: -25 },
      },
    ]}
  />
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Chalk Marl Cavern + 25kV Catenary Pantograph Cutout (<=2x reuse across Ep09) */
const Beat06ServiceLifeboatBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep09/empty_chalk_marl_cavern.jpg"
    fgCutoutSrc="media/ep09/catenary_pantograph_cutout.png"
    giantBackText="156M"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={400}
    giantTopPx={185}
    topHeadline="CATHEDRAL CAVERNS NEXT"
    topEyebrow="156-METER SWITCH CHAMBERS & 25KV DUAL-GRID POWER"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={510}
    fgBottomPx={24}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep09Chapter05: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp09Chapter("ch05");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/whip.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01TrappedHeatFurnace />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "X" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02ChilledManifoldWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03ChilledRadiatorSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04Plus50PaLifeboatSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe({ centerX: "46%", centerY: "50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05FireBlastDoorWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06ServiceLifeboatBridge />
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
