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
import { LiquidCoolingLoopSim } from "./LiquidCoolingLoopSim";
import { getEp08Chapter } from "./ep08Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving 4K Server Switch / Hardware Close-Up — Bringing Water Millimeters From $40k GPUs */
const Beat01WaterNearSilicon: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep08/broll_01_server_aisle_4k.mp4"
      imageSrc="media/ep08/cd_manifold_plate.jpg"
      preset="dolly-out"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep08-ch03-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 03 // 350-MICRON COLD PLATES & BOILING BATHS"
      rightText="WATER MILLIMETERS FROM LIVE SILICON"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="THE ELECTRICAL ENGINEER'S NIGHTMARE"
        value="350 MICRONS"
        subline="In 2025 and 2026, direct-to-chip pressurized liquid loops running millimeters above $40,000 processors became the only way 120 kW racks survive."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): ContinuousCameraStage Gliding From Stainless CDU Manifold -> Zero-Tolerance Leak Physics */
const Beat02ManifoldLeakStage: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <ContinuousCameraStage
      worldWidth={3500}
      worldHeight={1680}
      keyframes={[
        { frame: 0, fx: 1080, fy: 800, zoom: 1.04 },
        { frame: Math.round(durationInFrames * 0.5), fx: 1620, fy: 810, zoom: 0.74 },
        { frame: durationInFrames, fx: 2240, fy: 800, zoom: 1.04 },
      ]}
    >
      <div style={{ position: "absolute", left: 480, top: 430, width: 1020, height: 650, border: `2px solid ${EDITORIAL.oxidizedBrass}`, overflow: "hidden" }}>
        <Img src={staticFile("media/ep08/cd_manifold_plate.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 22, backgroundColor: "rgba(9,13,20,0.88)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.oxidizedBrass }}>
          RACK CDU DISTRIBUTION MANIFOLD // PRESSURIZED COOLANT RAIL
        </div>
      </div>

      <svg width="3500" height="1680" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1500 755 L 1840 755" color={EDITORIAL.signalCrimson} width={5} speedPxPerFrame={5.2} />
      </svg>

      <div style={{ position: "absolute", left: 1840, top: 430, width: 880, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.signalCrimson}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.crimsonText }}>ORDINARY TAP WATER HAZARD</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>ONE DROP = INSTANT ARC</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.mutedStone, marginTop: 8 }}>Minerals corrode microscopic fins while a single conductive droplet across 1,000-amp rails vaporizes a $40,000 sled.</div>
      </div>

      <div style={{ position: "absolute", left: 1840, top: 755, width: 880, backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `5px solid ${EDITORIAL.oxidizedBrass}`, padding: "26px 34px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: EDITORIAL.oxidizedBrass }}>PHARMACEUTICAL-GRADE FLUID CHEMISTRY</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 76, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>DEIONIZED WATER-GLYCOL</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.paperWarm, marginTop: 8 }}>25-micron filtration, biocide chemistry, and continuous negative-pressure leak sensors monitor every stainless riser 24/7.</div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 3 (SIGNATURE v7.2 SIMULATOR #2A): ThermalGradientTube 350-Micron Copper Cold Plate & Rack CDU Closed Loop */
const Beat03MicroChannelColdPlateSim: React.FC = () => (
  <AbsoluteFill>
    <LiquidCoolingLoopSim mode="microchannel-coldplate" />
    <CinemaMinimalHud
      leftText="DIRECT-TO-CHIP THERMODYNAMICS // 350 μm FINS"
      rightText="25°C SUPPLY → 48°C HOT RETURN"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (SIGNATURE v7.2 SIMULATOR #2B): Two-Phase Dielectric Fluorocarbon Immersion Boiling Bath */
const Beat04TwoPhaseImmersionSim: React.FC = () => (
  <AbsoluteFill>
    <LiquidCoolingLoopSim mode="two-phase-immersion" />
    <CinemaMinimalHud
      leftText="NEXT-GEN DENSITY // TWO-PHASE IMMERSION"
      rightText="50°C NUCLEATE BOILING · ZERO FANS"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Blind-Mate Drip-Free Quick-Disconnect Valve Specimen on Cleanroom ESD Workbench */
const Beat05QuickDisconnectWorkbench: React.FC = () => (
  <Ep08WorkbenchDissection
    specimenSrc="media/ep08/quick_disconnect_cutout.png"
    specimenWidthPx={700}
    specimenBottomPx={205}
    eyebrow="ZERO-DRIP SERVICEABILITY // BLIND-MATE VALVES"
    title="DRIP-FREE QUICK-DISCONNECT COUPLING"
    callouts={[
      { x: 96, y: 275, label: "FLAT-FACE BRASS POPPET", sub: "SPRING-SEALS UNDER LIVE PRESSURE", delay: 16, arrowFrom: { x: 255, y: 65 }, arrowTo: { x: 549, y: 391 } },
      { x: 1315, y: 265, label: "ANODIZED LOCKING COLLAR", sub: "BLIND-MATES AS GPU TRAY SLIDES IN", delay: 42, arrowFrom: { x: -20, y: 18 }, arrowTo: { x: -300, y: 279 } },
      { x: 1375, y: 745, label: "BRAIDED STAINLESS FLEX HOSES", sub: "RATED FOR 10,000+ HOT-SWAP CYCLES", delay: 68, arrowFrom: { x: -14, y: 12 }, arrowTo: { x: -115, y: -64 } },
    ]}
  />
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Stainless Mechanical Plant + Two-Phase Immersion Tank Cutout */
const Beat06ImmersionTankDepthBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep08/empty_coolant_hall.jpg"
    fgCutoutSrc="media/ep08/immersion_tank_cutout.png"
    giantBackText="50°C"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.90}
    giantFontSize={410}
    giantTopPx={195}
    topHeadline="COOLING SOLVED — POWER SHOCK NEXT"
    topEyebrow="INSIDE THE 20-MILLISECOND GRID HAMMER"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={560}
    fgBottomPx={24}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep08Chapter03: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp08Chapter("ch03");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/whoosh.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/seismic_impact.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01WaterNearSilicon />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02ManifoldLeakStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03MicroChannelColdPlateSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04TwoPhaseImmersionSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05QuickDisconnectWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06ImmersionTankDepthBridge />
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
