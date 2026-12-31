import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  Blueprint3DFieldStage,
  CinemaAudioBedV9,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  PrimarySourceProofCard,
  SpatialProgressAnchor,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { EP16_GRID_SPINE_MILESTONES, buildShotGrid, getEp16Chapter } from "./ep16Data";
import { ColdLoadInrushInverterSim, GridInertiaFrequencySim } from "./Ep16Sims";

const TRANS = 16;

export const Ep16Chapter06: React.FC = () => {
  const ch = getEp16Chapter("ch06");
  const sequenceDurations = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 5);
  const b1Grid = buildShotGrid(sequenceDurations[1], 6);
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
        {/* BEAT 01: April 28, 2025 Iberian Peninsula Blackout — 55 Million Europeans Dark */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b0_europe_grid",
                startFrame: b0Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_12_europe_grid_twilight_4k.mp4"
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch06-b0a"
                  />
                ),
              },
              {
                id: "ch06_b0_entsoe_proof",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    sourceName="ENTSO-E EXPERT PANEL // GRID INCIDENT REPORT"
                    dateLabel="APRIL 28, 2025 • 12:33 CEST"
                    headline="Iberian Peninsula Loss of Synchronism Cascade"
                    quoteLines={[
                      "0.2 Hz inter-area oscillations and overvoltage swept across Spain and Portugal.",
                      "AC tie lines to France tripped on loss of synchronism within seconds.",
                      "55 million people across Iberia lost power before staged black start began.",
                    ]}
                    highlightPhrase="55 million people across Iberia lost power"
                    citation="ENTSO-E Factual Incident Report (Oct 2025)"
                    pointerLabel="MODERN LOW-INERTIA WAKE-UP CALL"
                    theme="paper"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch06_b0_scada_osc",
                startFrame: b0Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch06-b0c"
                  />
                ),
              },
              {
                id: "ch06_b0_substation",
                startFrame: b0Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch06-b0d"
                  />
                ),
              },
              {
                id: "ch06_b0_slam_55m",
                startFrame: b0Grid[4],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep16-ch06-b0e"
                    />
                    <KineticPhraseSlam
                      eyebrow="APRIL 28, 2025 • SPAIN & PORTUGAL"
                      phrase="55 MILLION DARK"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: The Inertia Crisis — Solid-State Inverters vs 500-Ton Spinning Steel */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b1_wind_solar_broll",
                startFrame: b1Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_08_wind_solar_grid_4k.mp4"
                    imageSrc="media/ep16/plate_bess_grid_forming_farm.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch06-b1a"
                  />
                ),
              },
              {
                id: "ch06_b1_ia_wind_pd",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_11_ia_wind_turbines_pd.mp4"
                    imageSrc="media/ep16/plate_bess_grid_forming_farm.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch06-b1b"
                  />
                ),
              },
              {
                id: "ch06_b1_inertia_sim",
                startFrame: b1Grid[2],
                cutAccent: "flash",
                render: () => <GridInertiaFrequencySim mode="synchronous_shaft" />,
              },
              {
                id: "ch06_b1_bess_aerial",
                startFrame: b1Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_bess_grid_forming_farm.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch06-b1d"
                  />
                ),
              },
              {
                id: "ch06_b1_gfm_sim",
                startFrame: b1Grid[4],
                render: () => <ColdLoadInrushInverterSim mode="grid_forming_bess" />,
              },
              {
                id: "ch06_b1_turbine_hall",
                startFrame: b1Grid[5],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch06-b1f"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Guardian #1 — 100-Ton Spinning Synchronous Condensers (`DepthLayeredHero`) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b2_scada_guard",
                startFrame: b2Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch06-b2a"
                  />
                ),
              },
              {
                id: "ch06_b2_condenser_hero",
                startFrame: b2Grid[1],
                cutAccent: "punch",
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep16/empty_substation_sky_daylight.jpg"
                    fgCutoutSrc="media/ep16/synchronous_condenser_cutout.png"
                    giantBackText="100 TONS"
                    giantFontSize={310}
                    giantTopPx={185}
                    topEyebrow="PURE KINETIC INERTIA • ZERO FUEL"
                    topHeadline="SYNCHRONOUS CONDENSER"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    lightingMode="daylight"
                    fgWidthPx={920}
                    fgBottomPx={86}
                  />
                ),
              },
              {
                id: "ch06_b2_ia_wind2",
                startFrame: b2Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_11_ia_wind_turbines_pd.mp4"
                    imageSrc="media/ep16/plate_bess_grid_forming_farm.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch06-b2c"
                  />
                ),
              },
              {
                id: "ch06_b2_substation_yard",
                startFrame: b2Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch06-b2d"
                  />
                ),
              },
              {
                id: "ch06_b2_hydro_gallery",
                startFrame: b2Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_hydro_sluice_penstock.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch06-b2e"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Guardian #2 — Grid-Forming Battery Stations (`Blueprint3DFieldStage magnetic-flux`) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b3_bess_farm",
                startFrame: b3Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_bess_grid_forming_farm.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch06-b3a"
                  />
                ),
              },
              {
                id: "ch06_b3_3d_flux",
                startFrame: b3Grid[1],
                cutAccent: "flash",
                render: () => (
                  <Blueprint3DFieldStage
                    mode="magnetic-flux"
                    eyebrow="VIRTUAL SYNCHRONOUS MACHINE"
                    title="SYNTHETIC INERTIA FIELD"
                    formula="250 MS FAST FREQUENCY RESPONSE"
                    metricTag="KAPOLEI 185 MW • DALRYMPLE 30 MW"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch06_b3_wind_solar2",
                startFrame: b3Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_08_wind_solar_grid_4k.mp4"
                    imageSrc="media/ep16/plate_bess_grid_forming_farm.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch06-b3c"
                  />
                ),
              },
              {
                id: "ch06_b3_gfm_sim2",
                startFrame: b3Grid[3],
                cutAccent: "punch",
                render: () => <ColdLoadInrushInverterSim mode="grid_forming_bess" />,
              },
              {
                id: "ch06_b3_stage4_spine",
                startFrame: b3Grid[4],
                render: () => (
                  <SpatialProgressAnchor
                    title="CONTINENTAL BLACK START BLUEPRINT"
                    axis="stages"
                    milestones={EP16_GRID_SPINE_MILESTONES}
                    activeIndex={4}
                    theme="paper"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Closing Reflection — Balancing on a 60-Hertz Tightrope */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b4_nyc_golden",
                startFrame: b4Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_04_nyc_skyline_golden_4k.mp4"
                    imageSrc="media/ep16/ep16_thumb_lit_aligned.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch06-b4a"
                  />
                ),
              },
              {
                id: "ch06_b4_scada_steady",
                startFrame: b4Grid[1],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch06-b4b"
                  />
                ),
              },
              {
                id: "ch06_b4_slam_tightrope",
                startFrame: b4Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/ep16_thumb_lit_aligned.jpg"
                      lightingMode="balanced"
                      leftScrim
                      preset="dolly-in"
                      seed="ep16-ch06-b4c"
                    />
                    <KineticPhraseSlam
                      eyebrow="EVERY QUIET SECOND"
                      phrase="60 HZ TIGHTROPE"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch06_b4_daylight_finale",
                startFrame: b4Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_nyc_daylight_aerial.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch06-b4d"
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
