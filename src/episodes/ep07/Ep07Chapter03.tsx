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
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  ContinuousCameraStage,
  directionalMaskSweep,
  hardBeatFlashCut,
  matchCutZoom,
  ScaleComparator,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { ElevatorRopeSnapSim } from "./ElevatorRopeSnapSim";
import { Ep07WorkbenchDissection } from "./Ep07WorkbenchDissection";
import { getEp07Chapter } from "./ep07Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving 4K Night Glass Skyscraper Canyon — Vertical Transit Machine */
const Beat01VerticalTransitParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep07/broll_06_glass_facade_night_4k.mp4"
      imageSrc="media/ep07/empty_elevator_shaft_void.jpg"
      preset="rise-up"
      darken={0.42}
      lightBeam="bone"
      particles={false}
      seed="ep07-ch03-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 03 // THE 500-METER STEEL ROPE CLIFF"
      rightText="VERTICAL TRANSIT BOTTLENECK"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="MEGATALL ECONOMIC DEADLINE"
        value="< 120 SEC"
        subline="If residents cannot rocket from lobby to 1,000 meters in under two minutes, a supertall tower fails before excavation begins."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Braided Steel Wire Rope Specimen Dissected on Structural Drafting Table */
const Beat02SteelCableWorkbench: React.FC = () => (
  <Ep07WorkbenchDissection
    specimenSrc="media/ep07/steel_cable_fray_cutout.png"
    specimenWidthPx={860}
    specimenBottomPx={245}
    eyebrow="CONVENTIONAL HOIST ROPE // SELF-WEIGHT LIMIT"
    title="BRAIDED STEEL WIRE ROPE"
    lightWrapTint="rgba(200, 30, 30, 0.24)"
    callouts={[
      { x: 96, y: 270, label: "18.7 TONS AT 500M", sub: "DEAD STEEL WEIGHT ALONE", delay: 16, arrowFrom: { x: 170, y: 56 }, arrowTo: { x: 525, y: 315 } },
      { x: 1310, y: 270, label: "HELICAL STEEL STRANDS", sub: "THICKENING JUST ADDS DEAD LOAD", delay: 42, arrowFrom: { x: -20, y: 18 }, arrowTo: { x: -235, y: 375 } },
      { x: 1360, y: 505, label: "100% TENSILE CLIFF", sub: "ZERO MARGIN FOR PASSENGERS PAST 500M", delay: 68, arrowFrom: { x: -20, y: 18 }, arrowTo: { x: -45, y: 220 } },
    ]}
  />
);

/** Beat 3 (SIGNATURE SIMULATOR #2A): Steel vs Carbon-Fiber Elevator Cable Self-Weight Snap Simulator */
const Beat03SteelVsCarbonSnapSim: React.FC = () => (
  <AbsoluteFill>
    <ElevatorRopeSnapSim mode="steel-vs-carbon" />
    <CinemaMinimalHud
      leftText="CHIEF ELEVATOR ENGINEER // SELF-WEIGHT YIELD SOLVER"
      rightText="500M STEEL SNAP VS 1,000M ULTRAROPE"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy — SIGNATURE SIMULATOR #2B): Multi-Transfer Sky Lobbies vs Carbon Express Core */
const Beat04SkyLobbyEfficiencySim: React.FC = () => (
  <AbsoluteFill>
    <ElevatorRopeSnapSim mode="sky-lobby-vs-direct" />
    <CinemaMinimalHud
      leftText="FLOORPLATE EFFICIENCY // CORE PENALTY"
      rightText="RECLAIMING +22% USABLE AREA"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes): KONE Carbon-Fiber UltraRope Cutaway Specimen Dissection on Structural Desk */
const Beat05UltraRopeWorkbench: React.FC = () => (
  <Ep07WorkbenchDissection
    specimenSrc="media/ep07/ultrarope_ribbon_cutout.png"
    specimenWidthPx={750}
    specimenBottomPx={185}
    eyebrow="CARBON-FIBER BREAKTHROUGH // KONE ULTRAROPE"
    title="4-CORE CARBON HOISTING BELT"
    callouts={[
      { x: 96, y: 295, label: "4 WOVEN CARBON CORES", sub: "90% LIGHTER THAN BRAIDED STEEL", delay: 16, arrowFrom: { x: 165, y: 56 }, arrowTo: { x: 615, y: 425 } },
      { x: 1360, y: 300, label: "HIGH-FRICTION POLYMER", sub: "ZERO STEEL-TO-STEEL RESONANCE", delay: 42, arrowFrom: { x: -20, y: 18 }, arrowTo: { x: -245, y: 225 } },
      { x: 1360, y: 625, label: "10 M/S · 1,000M SINGLE RUN", sub: "CUTS MOVING-MASS ENERGY BY 60%", delay: 68, arrowFrom: { x: -20, y: 14 }, arrowTo: { x: -275, y: 70 } },
    ]}
  />
);

/** Beat 6 (Bridge): ContinuousCameraStage Gliding Up Monumental Empty 1KM Hoistway Void + Scale Comparator */
const Beat06HoistwayVoidBridge: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <ContinuousCameraStage
      worldWidth={3200}
      worldHeight={1600}
      keyframes={[
        { frame: 0, fx: 1360, fy: 860, zoom: 1.06 },
        { frame: durationInFrames, fx: 1680, fy: 740, zoom: 0.96 },
      ]}
    >
      <div style={{ position: "absolute", left: 520, top: 240, width: 1080, height: 1080, border: `2px solid ${EDITORIAL.oxidizedBrass}`, overflow: "hidden" }}>
        <Img src={staticFile("media/ep07/empty_elevator_shaft_void.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 26, bottom: 26, backgroundColor: "rgba(9,13,20,0.88)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.oxidizedBrass }}>
          1,000M UNINTERRUPTED EXPRESS HOISTWAY // 10 M/S
        </div>
      </div>

      <div style={{ position: "absolute", left: 1690, top: 430 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass, marginBottom: 10 }}>
          ELEVATOR ROPE MASS AT 500M–1,000M
        </div>
        <ScaleComparator
          title="SINGLE-SHAFT MOVING ROPE DEADWEIGHT"
          enterFrame={8}
          items={[
            { label: "Braided Steel Rope (500m Limit)", metric: "18.7 TONS · SNAP", ratio: 1.0 },
            { label: "Carbon-Fiber UltraRope (500m)", metric: "1.1 TONS · -94%", ratio: 0.11, highlight: true },
            { label: "Carbon-Fiber UltraRope (1,000m)", metric: "1.9 TONS · DIRECT", ratio: 0.18, highlight: true },
          ]}
        />
      </div>
    </ContinuousCameraStage>
  );
};

export const Ep07Chapter03: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp07Chapter("ch03");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01VerticalTransitParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02SteelCableWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03SteelVsCarbonSnapSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04SkyLobbyEfficiencySim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05UltraRopeWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06HoistwayVoidBridge />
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
