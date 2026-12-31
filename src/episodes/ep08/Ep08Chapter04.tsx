import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL, FONTS } from "../../design/tokens";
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
  FlowStream,
  hardBeatFlashCut,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep08WorkbenchDissection } from "./Ep08WorkbenchDissection";
import { GridHammerOscilloscopeSim } from "./GridHammerOscilloscopeSim";
import { getEp08Chapter } from "./ep08Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving 4K High-Voltage Transmission Pylon — AI Acts Like A 500 MW Electrical Sledgehammer */
const Beat01GridHammerParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep08/broll_03_power_grid_4k.mp4"
      imageSrc="media/ep08/nuclear_substation_plate.jpg"
      preset="tension-push"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep08-ch04-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 04 // THE 20-MILLISECOND GRID HAMMER"
      rightText="SYNCHRONIZED 100,000-GPU LOCKSTEP"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="NOT A POLITE WEB DATA CENTER"
        value="+500 MW / 20MS"
        subline="Instead of millions of random clicks averaging flat, frontier AI training clusters snap from idle to peak gigawatt power on the exact same clock tick."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): ContinuousCameraStage Gliding From GPU Training Hall -> Synchronized All-Reduce Barrier */
const Beat02AllReduceBarrierStage: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <ContinuousCameraStage
      worldWidth={3500}
      worldHeight={1680}
      keyframes={[
        { frame: 0, fx: 1090, fy: 800, zoom: 1.04 },
        { frame: Math.round(durationInFrames * 0.5), fx: 1620, fy: 810, zoom: 0.74 },
        { frame: durationInFrames, fx: 2250, fy: 800, zoom: 1.04 },
      ]}
    >
      <div style={{ position: "absolute", left: 480, top: 430, width: 1020, height: 650, border: `2px solid ${EDITORIAL.oxidizedBrass}`, overflow: "hidden" }}>
        <Img src={staticFile("media/ep08/gpu_cluster_aisle_plate.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 22, backgroundColor: "rgba(9,13,20,0.88)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.oxidizedBrass }}>
          100,000-GPU TRAINING FABRIC // SYNCHRONIZED CLOCK DOMAIN
        </div>
      </div>

      <svg width="3500" height="1680" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1500 755 L 1840 755" color={EDITORIAL.signalCrimson} width={5.5} speedPxPerFrame={6.2} />
      </svg>

      <div style={{ position: "absolute", left: 1840, top: 430, width: 880, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>ALL-REDUCE GRADIENT SYNC</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>ALL CHIPS HALT &amp; FIRE AS ONE</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.mutedStone, marginTop: 8 }}>Every GPU finishes matrix multiplication together, waits during fiber gradient exchange, then spikes simultaneously.</div>
      </div>

      <div style={{ position: "absolute", left: 1840, top: 755, width: 880, backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `5px solid ${EDITORIAL.signalCrimson}`, padding: "26px 34px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: EDITORIAL.crimsonText }}>UTILITY TURBINE INERTIA LIMIT</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 76, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>FASTER THAN A HUMAN BLINK</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.paperWarm, marginTop: 8 }}>Gas and steam generators need seconds to throttle up — leaving regional grid frequency exposed to sudden 59.4 Hz relay trips.</div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 3 (SIGNATURE v7.2 SIMULATOR #3A): LiveTelemetryWaveform 20ms All-Reduce Grid Hammer + Flywheel Buffer */
const Beat03GridHammerOscilloscope: React.FC = () => (
  <AbsoluteFill>
    <GridHammerOscilloscopeSim mode="allreduce-grid-hammer" />
    <CinemaMinimalHud
      leftText="SCADA OSCILLOSCOPE // 20MS STEP SURGE"
      rightText="UNFILTERED SPIKE VS KINETIC FLYWHEEL BUFFER"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** Beat 4 (SIGNATURE v7.2 SIMULATOR #3B): 48V Copper Busbar -> 1V / 1,000A Ohmic Physics (P = I²R) */
const Beat04CopperBusbarOhmicSim: React.FC = () => (
  <AbsoluteFill>
    <GridHammerOscilloscopeSim mode="copper-busbar-1000a" />
    <CinemaMinimalHud
      leftText="CABINET POWER DISTRIBUTION // OHM'S LAW"
      rightText="48V BUSBARS CUT COPPER LOSSES 16×"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Forged Steel Kinetic Flywheel & Supercap Shock Absorber Cutaway on Cleanroom ESD Workbench */
const Beat05CopperBusbarWorkbench: React.FC = () => (
  <Ep08WorkbenchDissection
    specimenSrc="media/ep08/flywheel_ups_cutout.png"
    specimenWidthPx={430}
    specimenBottomPx={160}
    eyebrow="20MS GRID SHOCK ABSORBER // KINETIC BUFFER"
    title="STEEL FLYWHEEL & SUPERCAP UPS ROTOR"
    callouts={[
      { x: 96, y: 295, label: "VACUUM STEEL ROTOR", sub: "STORES KINETIC ENERGY AT 10,000+ RPM", delay: 16, arrowFrom: { x: 255, y: 60 }, arrowTo: { x: 739, y: 361 } },
      { x: 1320, y: 265, label: "MAGNETIC BEARINGS", sub: "FRICTIONLESS LEVITATION IN VACUUM", delay: 42, arrowFrom: { x: -20, y: 18 }, arrowTo: { x: -295, y: 306 } },
      { x: 1320, y: 720, label: "20MS STATOR INVERTER", sub: "INJECTS MEGAWATTS BEFORE TURBINES REACT", delay: 68, arrowFrom: { x: -20, y: 12 }, arrowTo: { x: -250, y: 36 } },
    ]}
  />
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Dusk Switchyard + Solid 48V Copper Busbar & VRM Array Cutout */
const Beat06FlywheelDepthBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep08/empty_substation_dusk.jpg"
    fgCutoutSrc="media/ep08/copper_busbar_cutout.png"
    giantBackText="20MS"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.90}
    giantFontSize={410}
    giantTopPx={190}
    topHeadline="SHOCKS TAMED — GIGAWATTS NEXT"
    topEyebrow="INSIDE DEDICATED 500KV NUCLEAR SUBSTATIONS"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={620}
    fgBottomPx={32}
    bgDarken={0.34}
    cameraDirection="push-in"
  />
);

export const Ep08Chapter04: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp08Chapter("ch04");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/whoosh.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01GridHammerParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02AllReduceBarrierStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03GridHammerOscilloscope />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04CopperBusbarOhmicSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05CopperBusbarWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06FlywheelDepthBridge />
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
