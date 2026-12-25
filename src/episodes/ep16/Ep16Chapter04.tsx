import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import {
  CinemaAudioBedV9,
  CircularMagnifierLoupe,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  SpatialProgressAnchor,
  SplitScreenEvidence,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { EP16_GRID_SPINE_MILESTONES, buildShotGrid, getEp16Chapter } from "./ep16Data";
import { BlackStartDeadlockSim } from "./Ep16Sims";

const TRANS = 16;

export const Ep16Chapter04: React.FC = () => {
  const ch = getEp16Chapter("ch04");
  const sequenceDurations = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 5);
  const b1Grid = buildShotGrid(sequenceDurations[1], 4);
  const b2Grid = buildShotGrid(sequenceDurations[2], 5);
  const b3Grid = buildShotGrid(sequenceDurations[3], 5);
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
        {/* BEAT 01: Step 1 of Black Start — Strip the Grid Down to an Empty Copper Skeleton */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b0_rural_skeleton",
                startFrame: b0Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_09_rural_transmission_4k.mp4"
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch04-b0a"
                  />
                ),
              },
              {
                id: "ch04_b0_breaker_loupe",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep16-ch04-b0b"
                    />
                    <CircularMagnifierLoupe
                      imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                      targetX={0.62}
                      targetY={0.68}
                      loupeX={0.28}
                      loupeY={0.38}
                      loupeRadius={160}
                      zoom={2.6}
                      label="OPEN ALL FEEDER BREAKERS"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch04_b0_scada_plan",
                startFrame: b0Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch04-b0c"
                  />
                ),
              },
              {
                id: "ch04_b0_slam_skeleton",
                startFrame: b0Grid[3],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep16-ch04-b0d"
                    />
                    <KineticPhraseSlam
                      eyebrow="BLACK START STEP ONE"
                      phrase="EMPTY SKELETON"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch04_b0_stage2_spine",
                startFrame: b0Grid[4],
                render: () => (
                  <SpatialProgressAnchor
                    title="CONTINENTAL BLACK START BLUEPRINT"
                    axis="stages"
                    milestones={EP16_GRID_SPINE_MILESTONES}
                    activeIndex={2}
                    theme="paper"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Rare Black Start Units — 125V Station Battery Opens Hydro Sluice */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b1_hydro_broll",
                startFrame: b1Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_07_hydro_dam_blackstart_4k.mp4"
                    imageSrc="media/ep16/plate_hydro_sluice_penstock.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch04-b1a"
                  />
                ),
              },
              {
                id: "ch04_b1_hydro_gallery",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_hydro_sluice_penstock.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch04-b1b"
                  />
                ),
              },
              {
                id: "ch04_b1_bootstrap_sim",
                startFrame: b1Grid[2],
                render: () => <BlackStartDeadlockSim mode="island_bootstrap" focusStage={2} />,
              },
              {
                id: "ch04_b1_scada_battery",
                startFrame: b1Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch04-b1d"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Pure Gravity -> 50 MW 60 Hz Matchstick (Hydro or Diesel-Jet Gas) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b2_hydro_broll2",
                startFrame: b2Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_07_hydro_dam_blackstart_4k.mp4"
                    imageSrc="media/ep16/plate_hydro_sluice_penstock.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch04-b2a"
                  />
                ),
              },
              {
                id: "ch04_b2_slam_gravity",
                startFrame: b2Grid[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/plate_hydro_sluice_penstock.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep16-ch04-b2b"
                    />
                    <KineticPhraseSlam
                      eyebrow="ZERO EXTERNAL POWER"
                      phrase="50 MW MATCHSTICK"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch04_b2_hydro_split",
                startFrame: b2Grid[2],
                cutAccent: "flash",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    mediaTag="BLACK START BUS"
                    mediaMetric="50 MW"
                    evidenceTag="SYNCHRONOUS SEED"
                    evidenceHeadline="PURE 60 HZ WAVE"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={44}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep16/synchronous_condenser_cutout.png")}
                        style={{ maxWidth: "86%", maxHeight: "80%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch04_b2_turbine_hall",
                startFrame: b2Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch04-b2d"
                  />
                ),
              },
              {
                id: "ch04_b2_substation",
                startFrame: b2Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch04-b2e"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Isolated 345 kV Cranking Path & Ferranti Voltage Control */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b3_pylon_broll",
                startFrame: b3Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_01_powerlines_pylon_4k.mp4"
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch04-b3a"
                  />
                ),
              },
              {
                id: "ch04_b3_bootstrap_crank",
                startFrame: b3Grid[1],
                cutAccent: "punch",
                render: () => <BlackStartDeadlockSim mode="island_bootstrap" focusStage={4} />,
              },
              {
                id: "ch04_b3_substation_ferranti",
                startFrame: b3Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch04-b3c"
                  />
                ),
              },
              {
                id: "ch04_b3_scada_voltage",
                startFrame: b3Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch04-b3d"
                  />
                ),
              },
              {
                id: "ch04_b3_breaker",
                startFrame: b3Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch04-b3e"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: 40 MW Trickles In -> 1,000 MW Giant Wakes Up -> Bridge to Chapter 05 */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b4_crank_substation",
                startFrame: b4Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch04-b4a"
                  />
                ),
              },
              {
                id: "ch04_b4_slam_awake",
                startFrame: b4Grid[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-out"
                      seed="ep16-ch04-b4b"
                    />
                    <KineticPhraseSlam
                      eyebrow="40 MW CRANKING PATH COMPLETE"
                      phrase="1,000 MW AWAKE"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch04_b4_nyc_dark_wait",
                startFrame: b4Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/ep16_thumb_dark_blackout.jpg"
                    lightingMode="balanced"
                    preset="dolly-in"
                    seed="ep16-ch04-b4c"
                  />
                ),
              },
              {
                id: "ch04_b4_nyc_lit_hope",
                startFrame: b4Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/ep16_thumb_lit_aligned.jpg"
                    lightingMode="balanced"
                    preset="dolly-out"
                    seed="ep16-ch04-b4d"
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
