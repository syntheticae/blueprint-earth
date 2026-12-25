import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import {
  Blueprint3DFieldStage,
  CinemaAudioBedV9,
  KineticPhraseSlam,
  LogScaleRuler,
  MultiAngleShotDirector,
  ScientificEvidenceOverlay,
  SpatialProgressAnchor,
  SplitScreenEvidence,
  VisualMultiplicationStage,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { EP16_GRID_SPINE_MILESTONES, buildShotGrid, getEp16Chapter } from "./ep16Data";
import { ColdLoadInrushInverterSim, SynchroscopePhaseSim } from "./Ep16Sims";

const TRANS = 16;

export const Ep16Chapter05: React.FC = () => {
  const ch = getEp16Chapter("ch05");
  const sequenceDurations = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 5);
  const b1Grid = buildShotGrid(sequenceDurations[1], 5);
  const b2Grid = buildShotGrid(sequenceDurations[2], 5);
  const b3Grid = buildShotGrid(sequenceDurations[3], 6);
  const b4Grid = buildShotGrid(sequenceDurations[4], 4);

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
        {/* BEAT 01: Load Diversity vs Reconnecting a Dark City All at Once */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b0_substation_broll",
                startFrame: b0Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_02_substation_pylon_4k.mp4"
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch05-b0a"
                  />
                ),
              },
              {
                id: "ch05_b0_nyc_lit",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_nyc_daylight_aerial.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch05-b0b"
                  />
                ),
              },
              {
                id: "ch05_b0_slam_2sec",
                startFrame: b0Grid[2],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/ep16_thumb_dark_blackout.jpg"
                      lightingMode="balanced"
                      leftScrim
                      preset="dolly-out"
                      seed="ep16-ch05-b0c"
                    />
                    <KineticPhraseSlam
                      eyebrow="FLIP EVERY BREAKER AT ONCE"
                      phrase="DEAD IN 2 SECONDS"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch05_b0_cold_sim_intro",
                startFrame: b0Grid[3],
                render: () => <ColdLoadInrushInverterSim mode="cold_load_pickup" />,
              },
              {
                id: "ch05_b0_scada",
                startFrame: b0Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch05-b0e"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Cold Load Pickup — 5x Compressor Avalanche (`VisualMultiplicationStage` + Sim) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b1_unit_march",
                startFrame: b1Grid[0],
                render: () => (
                  <VisualMultiplicationStage
                    mode="unit-march"
                    bgTheme="light"
                    accent={EDITORIAL.signalCrimson}
                    eyebrow="LOSS OF THERMOSTAT DIVERSITY"
                    metricLabel="100% COMPRESSORS SLAM ON TOGETHER"
                    punchWord="5× INRUSH SURGE"
                    unitCount={15}
                    unitShape="bar"
                  />
                ),
              },
              {
                id: "ch05_b1_cold_sim",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => <ColdLoadInrushInverterSim mode="cold_load_pickup" />,
              },
              {
                id: "ch05_b1_breaker",
                startFrame: b1Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch05-b1c"
                  />
                ),
              },
              {
                id: "ch05_b1_substation",
                startFrame: b1Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch05-b1d"
                  />
                ),
              },
              {
                id: "ch05_b1_cold_sim2",
                startFrame: b1Grid[4],
                render: () => <ColdLoadInrushInverterSim mode="cold_load_pickup" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Surgical 5 MW Feeder Slices & Logarithmic Grid Timescales (`LogScaleRuler`) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b2_nyc_bridge_broll",
                startFrame: b2Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_03_nyc_manhattan_bridge_4k.mp4"
                    imageSrc="media/ep16/plate_nyc_daylight_aerial.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch05-b2a"
                  />
                ),
              },
              {
                id: "ch05_b2_log_ruler",
                startFrame: b2Grid[1],
                cutAccent: "flash",
                render: () => (
                  <ScientificEvidenceOverlay
                    eyebrow="EIGHT ORDERS OF MAGNITUDE IN TIME"
                    headline="FROM 0.46 MS SYNC TO 24-HOUR RESTART"
                    theme="light"
                    accent={EDITORIAL.blueprintNavy}
                  >
                    <LogScaleRuler
                      title="GRID RECOVERY TIMESCALES (SECONDS)"
                      domainMin={0.0004}
                      domainMax={100000}
                      activeValue={0.00046}
                      theme="light"
                      accent={EDITORIAL.signalCrimson}
                      markers={[
                        { value: 0.00046, label: "0.46 MS — 10° PHASE SYNC RAZOR" },
                        { value: 0.25, label: "0.25 S — GRID-FORMING BESS RESPONSE" },
                        { value: 6, label: "6 S — 2003 NEW YORK TIE SEPARATION" },
                        { value: 540, label: "540 S — 9-MIN TURBINE RELAY LIMIT" },
                        { value: 86400, label: "86,400 S — FULL CITY BLACK START" },
                      ]}
                    />
                  </ScientificEvidenceOverlay>
                ),
              },
              {
                id: "ch05_b2_scada_slices",
                startFrame: b2Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch05-b2c"
                  />
                ),
              },
              {
                id: "ch05_b2_stage3_spine",
                startFrame: b2Grid[3],
                render: () => (
                  <SpatialProgressAnchor
                    title="CONTINENTAL BLACK START BLUEPRINT"
                    axis="stages"
                    milestones={EP16_GRID_SPINE_MILESTONES}
                    activeIndex={3}
                    theme="paper"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch05_b2_nyc_lit_blocks",
                startFrame: b2Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/ep16_thumb_lit_aligned.jpg"
                    lightingMode="balanced"
                    preset="dolly-out"
                    seed="ep16-ch05-b2e"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Stitching Two Live Islands — Precision Analog Synchroscope (< 10° / 0.46 ms) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b3_3d_wave_interference",
                startFrame: b3Grid[0],
                render: () => (
                  <Blueprint3DFieldStage
                    mode="wave-interference"
                    eyebrow="TWO LIVE ELECTRICAL ISLANDS"
                    title="AC PHASE INTERFERENCE"
                    formula="60 HZ CYCLE = 16.67 MS • ±10° = 0.46 MS"
                    metricTag="LOCKSTEP REQUIRED"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch05_b3_synchroscope_cutout",
                startFrame: b3Grid[1],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep16/plate_control_room_scada.jpg"
                    mediaTag="DISPATCH DESK"
                    mediaMetric="60.00 HZ"
                    evidenceTag="PHASE METER"
                    evidenceHeadline="THE SYNCHROSCOPE"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={44}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep16/synchroscope_dial_cutout.png")}
                        style={{ maxWidth: "78%", maxHeight: "78%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch05_b3_sync_lock_sim",
                startFrame: b3Grid[2],
                cutAccent: "flash",
                render: () => <SynchroscopePhaseSim mode="breaker_sync_lock" />,
              },
              {
                id: "ch05_b3_breaker_close",
                startFrame: b3Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch05-b3d"
                  />
                ),
              },
              {
                id: "ch05_b3_sync_lock_sim2",
                startFrame: b3Grid[4],
                render: () => <SynchroscopePhaseSim mode="breaker_sync_lock" />,
              },
              {
                id: "ch05_b3_substation_merge",
                startFrame: b3Grid[5],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch05-b3f"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Out-of-Phase Breaker Closure Shears a 200-Ton Shaft */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b4_out_of_phase_sim",
                startFrame: b4Grid[0],
                render: () => <SynchroscopePhaseSim mode="out_of_phase_crash" />,
              },
              {
                id: "ch05_b4_turbine_shaft",
                startFrame: b4Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch05-b4b"
                  />
                ),
              },
              {
                id: "ch05_b4_out_of_phase_sim2",
                startFrame: b4Grid[2],
                render: () => <SynchroscopePhaseSim mode="out_of_phase_crash" />,
              },
              {
                id: "ch05_b4_scada_watch",
                startFrame: b4Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch05-b4d"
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
