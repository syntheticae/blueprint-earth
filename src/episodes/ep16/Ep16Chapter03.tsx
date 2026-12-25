import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  Blueprint3DCutawayStage,
  CinemaAudioBedV9,
  CircularMagnifierLoupe,
  KineticMatchCutCard,
  KineticPhraseSlam,
  MultiAngleShotDirector,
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
import { BlackStartDeadlockSim } from "./Ep16Sims";

const TRANS = 16;

export const Ep16Chapter03: React.FC = () => {
  const ch = getEp16Chapter("ch03");
  const sequenceDurations = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 5);
  const b1Grid = buildShotGrid(sequenceDurations[1], 5);
  const b2Grid = buildShotGrid(sequenceDurations[2], 6);
  const b3Grid = buildShotGrid(sequenceDurations[3], 4);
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
        {/* BEAT 01: Fuel Waiting in the Yard — Why Won't the Plant Just Start? */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b0_plant_broll",
                startFrame: b0Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_05_thermal_powerplant_4k.mp4"
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch03-b0a"
                  />
                ),
              },
              {
                id: "ch03_b0_hall",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch03-b0b"
                  />
                ),
              },
              {
                id: "ch03_b0_matchcut_one",
                startFrame: b0Grid[2],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    eyebrow="THE BLACKOUT PARADOX"
                    headline="FULL FUEL • ZERO WATTS"
                    accent={EDITORIAL.signalCrimson}
                    theme="paper"
                  />
                ),
              },
              {
                id: "ch03_b0_substation",
                startFrame: b0Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch03-b0d"
                  />
                ),
              },
              {
                id: "ch03_b0_breaker",
                startFrame: b0Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch03-b0e"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 40 MW Parasitic Catch (`VisualMultiplicationStage` + `BlackStartDeadlockSim`) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b1_scale_40mw",
                startFrame: b1Grid[0],
                render: () => (
                  <VisualMultiplicationStage
                    mode="silhouette-scale"
                    bgTheme="light"
                    accent={EDITORIAL.signalCrimson}
                    eyebrow="STATION SERVICE PARASITIC CATCH"
                    metricLabel="POWER NEEDED JUST TO WAKE UP VS CAPACITY"
                    punchWord="40 MW REQUIRED"
                    leftItem={{ label: "STARTUP DRAW (30,000 HOMES)", metric: "40 MW", scaleRatio: 0.16 }}
                    rightItem={{ label: "IMMOBILIZED STEAM PLANT", metric: "1,000 MW", scaleRatio: 1.0 }}
                  />
                ),
              },
              {
                id: "ch03_b1_deadlock_sim",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => <BlackStartDeadlockSim mode="parasitic_trap" />,
              },
              {
                id: "ch03_b1_breaker_dead",
                startFrame: b1Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch03-b1c"
                  />
                ),
              },
              {
                id: "ch03_b1_pump_loupe",
                startFrame: b1Grid[3],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep16-ch03-b1d"
                    />
                    <CircularMagnifierLoupe
                      imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                      targetX={0.62}
                      targetY={0.58}
                      loupeX={0.28}
                      loupeY={0.38}
                      loupeRadius={160}
                      zoom={2.4}
                      label="40 MW AUXILIARY STATION SERVICE"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch03_b1_scada",
                startFrame: b1Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch03-b1e"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Boiler Feedwater Pumps (200 Bar), Fans, Lube Oil & Nuclear Decay Cooling */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b2_rotor_split",
                startFrame: b2Grid[0],
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep16/plate_control_room_scada.jpg"
                    mediaTag="BOILER FEED"
                    mediaMetric="200 BAR"
                    evidenceTag="AUXILIARY LOAD"
                    evidenceHeadline="PUMPS, FANS & OIL"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={46}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep16/steam_rotor_cutout.png")}
                        style={{ maxWidth: "86%", maxHeight: "80%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch03_b2_slam_200bar",
                startFrame: b2Grid[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep16-ch03-b2b"
                    />
                    <KineticPhraseSlam
                      eyebrow="BOILER FEEDWATER PUMPS"
                      phrase="200 BAR ELECTRIC"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch03_b2_nuclear_cooling",
                startFrame: b2Grid[2],
                cutAccent: "flash",
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_06_nuclear_cooling_4k.mp4"
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch03-b2c"
                  />
                ),
              },
              {
                id: "ch03_b2_breaker_cut",
                startFrame: b2Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch03-b2d"
                  />
                ),
              },
              {
                id: "ch03_b2_scada_valves",
                startFrame: b2Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch03-b2e"
                  />
                ),
              },
              {
                id: "ch03_b2_substation_yard",
                startFrame: b2Grid[5],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch03-b2f"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: No Permanent Magnet — Field Exciter Coil Needs Live Current (`Blueprint3DCutawayStage`) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b3_coil_3d",
                startFrame: b3Grid[0],
                render: () => (
                  <Blueprint3DCutawayStage
                    preset="coil-torus"
                    eyebrow="GENERATOR FIELD EXCITER"
                    title="NO PERMANENT MAGNET"
                    labels={["LIVE DC EXCITATION REQUIRED", "0 AMPS = 0 VOLTS"]}
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch03_b3_transformer_hero",
                startFrame: b3Grid[1],
                cutAccent: "punch",
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep16/empty_substation_sky_daylight.jpg"
                    fgCutoutSrc="media/ep16/transformer_giant_cutout.png"
                    giantBackText="0 VOLTS"
                    giantFontSize={310}
                    giantTopPx={185}
                    topEyebrow="500 KV STEP-UP SUBSTATION BUS"
                    topHeadline="0 VOLTS WITHOUT EXCITATION"
                    topAccentColor={EDITORIAL.signalCrimson}
                    lightingMode="daylight"
                    fgWidthPx={620}
                    fgBottomPx={72}
                  />
                ),
              },
              {
                id: "ch03_b3_coil_3d_return",
                startFrame: b3Grid[2],
                render: () => (
                  <Blueprint3DCutawayStage
                    preset="coil-torus"
                    eyebrow="COPPER STATOR INDUCTION"
                    title="EXTERNAL SPARK NEEDED"
                    labels={["FIELD COIL DEAD AT ZERO", "MUST CRANK FROM OUTSIDE"]}
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch03_b3_hall_silent",
                startFrame: b3Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch03-b3d"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Bridge to Chapter 04 — Lighting a Match in Total Darkness */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b4_spine_stage1",
                startFrame: b4Grid[0],
                render: () => (
                  <SpatialProgressAnchor
                    title="CONTINENTAL BLACK START BLUEPRINT"
                    axis="stages"
                    milestones={EP16_GRID_SPINE_MILESTONES}
                    activeIndex={1}
                    theme="paper"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch03_b4_hydro_tease",
                startFrame: b4Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_hydro_sluice_penstock.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch03-b4b"
                  />
                ),
              },
              {
                id: "ch03_b4_dark_city",
                startFrame: b4Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/ep16_thumb_dark_blackout.jpg"
                    lightingMode="balanced"
                    preset="dolly-in"
                    seed="ep16-ch03-b4c"
                  />
                ),
              },
              {
                id: "ch03_b4_substation",
                startFrame: b4Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch03-b4d"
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
