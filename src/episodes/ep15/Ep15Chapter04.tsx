import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import {
  Blueprint3DCutawayStage,
  CinemaAudioBedV9,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  PrimarySourceProofCard,
  SpatialProgressAnchor,
  VisualMultiplicationStage,
  architecturalSplitPush,
  blueprintFoldReveal,
  shutterIrisWipe,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { EP15_DAM_SPINE_MILESTONES, buildShotGrid, getEp15Chapter, splitBeatAtSubMid } from "./ep15Data";
import { AeratorFlipBucketSim } from "./Ep15Sims";

const TRANS = 16;

export const Ep15Chapter04: React.FC = () => {
  const ch = getEp15Chapter("ch04");
  const beats = splitBeatAtSubMid(ch.beats, 3, 0.50);
  const sequenceDurations = computeTransitionDurations(beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 4);
  const b1Grid = buildShotGrid(sequenceDurations[1], 4);
  const b2Grid = buildShotGrid(sequenceDurations[2], 4);
  const b3Grid = buildShotGrid(sequenceDurations[3], 3);
  const b4Grid = buildShotGrid(sequenceDurations[4], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E2440", overflow: "hidden" }}>
      <CinemaAudioBedV9
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        ambienceFile={ch.ambienceFile ?? undefined}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        openingSting="audio/sfx/chapter_sting.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: 50,000 m³/s = 20 Olympic Swimming Pools Every Second (VisualMultiplicationStage unit-march!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b0_hydro_aerial",
                startFrame: b0Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep15/broll_03_hydro_megadam_aerial.mp4"
                      imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep15-ch04-aerial"
                    />
                    <KineticPhraseSlam
                      eyebrow="CENTURY MONSOON FLOOD"
                      phrase="50,000 M³ PER SECOND"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch04_b0_unit_march",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <VisualMultiplicationStage
                    mode="unit-march"
                    bgTheme="light"
                    accent={EDITORIAL.blueprintNavy}
                    eyebrow="FLOOD SPILLWAY DISCHARGE RATE"
                    metricLabel="20 OLYMPIC SWIMMING POOLS"
                    punchWord="EVERY SECOND"
                    unitCount={20}
                    unitShape="bar"
                  />
                ),
              },
              {
                id: "ch04_b0_skijump_plate",
                startFrame: b0Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch04-ski1"
                  />
                ),
              },
              {
                id: "ch04_b0_spine_toe",
                startFrame: b0Grid[3],
                cutAccent: "flash",
                render: () => (
                  <SpatialProgressAnchor
                    title="220-METER MEGA-DAM ANATOMY"
                    axis="depth"
                    milestones={EP15_DAM_SPINE_MILESTONES}
                    activeIndex={3}
                    theme="paper"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 75 GW Flood Kinetic Power vs 32 Francis Turbines (3D CAD Cutaway Stage!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b1_3d_turbine",
                startFrame: b1Grid[0],
                render: () => (
                  <Blueprint3DCutawayStage
                    preset="turbine-ring"
                    eyebrow="PENSTOCK & FRANCIS RUNNER CUTAWAY"
                    title="75 GW FLOOD VS 22.5 GW TURBINES"
                    labels={[
                      "OUTER SPIRAL SCROLL CASE",
                      "32 FRANCIS TURBINE RUNNERS (22.5 GW)",
                      "UNCONTROLLED FLOOD: 3× PLANT POWER",
                    ]}
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch04_b1_turbine_hall",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_francis_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch04-hall"
                  />
                ),
              },
              {
                id: "ch04_b1_3d_turbine2",
                startFrame: b1Grid[2],
                render: () => (
                  <Blueprint3DCutawayStage
                    preset="turbine-ring"
                    eyebrow="ENERGY CONSERVATION LAW // E = m·g·h"
                    title="WHERE DOES 75 GIGAWATTS GO?"
                    labels={[
                      "100 M VERTICAL DROP HEAD",
                      "FOUNDATION SCOUR HAZARD",
                      "MUST DISSIPATE CLEAR OF DAM TOE",
                    ]}
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch04_b1_chute_risk",
                startFrame: b1Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch04-chute"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Oroville Dam 2017 Hydraulic Jacking + Independent Forensic Primary Source Proof */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b2_oroville_aerial",
                startFrame: b2Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/plate_oroville_chute_damage.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep15-ch04-oro1"
                    />
                    <KineticPhraseSlam
                      eyebrow="FEBRUARY 7, 2017 • CALIFORNIA"
                      phrase="HYDRAULIC JACKING"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch04_b2_oroville_proof",
                startFrame: b2Grid[1],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    sourceName="INDEPENDENT FORENSIC TEAM REPORT // OROVILLE DAM"
                    dateLabel="JANUARY 5, 2018"
                    headline="Service Spillway Slab Uplift & Chute Breach"
                    quoteLines={[
                      "High-velocity flow injected water directly through cracks and slab joints.",
                      "Stagnation uplift forces beneath the chute exceeded structural slab strength.",
                      "Rapid bedrock erosion forced the evacuation of 188,000 downstream residents.",
                    ]}
                    highlightPhrase="Stagnation uplift forces beneath the chute exceeded structural slab strength."
                    citation="Independent Forensic Team Final Report, California DWR (2018)"
                    pointerLabel="188,000 EVACUATED"
                    theme="paper"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch04_b2_oroville_close",
                startFrame: b2Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_oroville_chute_damage.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch04-oro2"
                  />
                ),
              },
              {
                id: "ch04_b2_skijump_broll",
                startFrame: b2Grid[3],
                cutAccent: "flash",
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep15/broll_02_flips_ski_jump.mp4"
                    imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch04-flip1"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Flip-Bucket Ski-Jump Simulator */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b3_sim_skijump",
                startFrame: b3Grid[0],
                render: () => <AeratorFlipBucketSim mode="ski_jump" />,
              },
              {
                id: "ch04_b3_skijump_photo",
                startFrame: b3Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch04-ski2"
                  />
                ),
              },
              {
                id: "ch04_b3_sim_skijump2",
                startFrame: b3Grid[2],
                render: () => <AeratorFlipBucketSim mode="ski_jump" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={architecturalSplitPush()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Aerodynamic Mist Dispersion & Deep Plunge Pool */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b4_canyon_wm",
                startFrame: b4Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep15/broll_10_canyon_aerial_wm.mp4"
                    imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch04-wm"
                  />
                ),
              },
              {
                id: "ch04_b4_plunge_slam",
                startFrame: b4Grid[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-out"
                      seed="ep15-ch04-plunge"
                    />
                    <KineticPhraseSlam
                      eyebrow="80–100 METERS THROUGH THE SKY"
                      phrase="AERODYNAMIC SHREDDER"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch04_b4_next_hoover",
                startFrame: b4Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_hoover_blocks_1934.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch04-next"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
