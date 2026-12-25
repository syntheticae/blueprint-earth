import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import {
  Blueprint3DCutawayStage,
  CinemaAudioBedV9,
  CleanSpectrumChart,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  PeriodicElementTile,
  ScientificEvidenceOverlay,
  SplitScreenEvidence,
  StudioLightCanvas,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp16Chapter } from "./ep16Data";
import { GridInertiaFrequencySim } from "./Ep16Sims";

const TRANS = 16;

export const Ep16Chapter02: React.FC = () => {
  const ch = getEp16Chapter("ch02");
  const sequenceDurations = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 5);
  const b1Grid = buildShotGrid(sequenceDurations[1], 7);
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
        {/* BEAT 01: Naive Water-Tank Myth vs Zero Storage in Copper Wires */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b0_rural_lines",
                startFrame: b0Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_09_rural_transmission_4k.mp4"
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch02-b0a"
                  />
                ),
              },
              {
                id: "ch02_b0_zero_storage_slam",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-out"
                      seed="ep16-ch02-b0b"
                    />
                    <KineticPhraseSlam
                      eyebrow="REAL-TIME BALANCE EVERY MILLISECOND"
                      phrase="ZERO WIRE STORAGE"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch02_b0_studio_cu_fe",
                startFrame: b0Grid[2],
                cutAccent: "flash",
                render: () => (
                  <StudioLightCanvas
                    eyebrow="ELECTROMAGNETIC COUPLING"
                    headline="COPPER WINDINGS & 500-TON STEEL"
                    accent={EDITORIAL.blueprintNavy}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 310,
                        left: 120,
                        right: 120,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 72,
                      }}
                    >
                      <PeriodicElementTile
                        atomicNumber={29}
                        symbol="Cu"
                        name="Copper"
                        compounds={["STATOR COILS", "345 KV BUS"]}
                        theme="light"
                        accent={EDITORIAL.oxidizedBrass}
                      />
                      <div
                        style={{
                          fontFamily: FONTS.condensed,
                          fontSize: 66,
                          fontWeight: 700,
                          color: EDITORIAL.blueprintNavy,
                          textAlign: "center",
                          lineHeight: 0.96,
                          maxWidth: 420,
                        }}
                      >
                        SUPPLY = DEMAND
                        <div style={{ marginTop: 12, fontFamily: FONTS.mono, fontSize: 20, color: EDITORIAL.signalCrimson }}>
                          EXACT MILLISECOND MATCH
                        </div>
                      </div>
                      <PeriodicElementTile
                        atomicNumber={26}
                        symbol="Fe"
                        name="Iron"
                        compounds={["500-TON ROTOR", "MAGNETIC CORE"]}
                        theme="light"
                        accent={EDITORIAL.blueprintNavy}
                      />
                    </div>
                  </StudioLightCanvas>
                ),
              },
              {
                id: "ch02_b0_nyc_demand",
                startFrame: b0Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_nyc_daylight_aerial.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch02-b0d"
                  />
                ),
              },
              {
                id: "ch02_b0_scada",
                startFrame: b0Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch02-b0e"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Invisible 60 Hz Continental Shaft Simulator (7 shots across 42.8s = 6.1s avg) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b1_thermal_broll",
                startFrame: b1Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_05_thermal_powerplant_4k.mp4"
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch02-b1a"
                  />
                ),
              },
              {
                id: "ch02_b1_shaft_sim",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => <GridInertiaFrequencySim mode="synchronous_shaft" />,
              },
              {
                id: "ch02_b1_turbine_hall",
                startFrame: b1Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch02-b1c"
                  />
                ),
              },
              {
                id: "ch02_b1_hydro_hall",
                startFrame: b1Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_hydro_sluice_penstock.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch02-b1d"
                  />
                ),
              },
              {
                id: "ch02_b1_substation_sync",
                startFrame: b1Grid[4],
                cutAccent: "flash",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch02-b1e"
                  />
                ),
              },
              {
                id: "ch02_b1_scada_telemetry",
                startFrame: b1Grid[5],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch02-b1f"
                  />
                ),
              },
              {
                id: "ch02_b1_breaker_lock",
                startFrame: b1Grid[6],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch02-b1g"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Rotational Inertia — 500-Ton Rotor Cutaway + 3D CAD Turbine Ring */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b2_nuclear_broll",
                startFrame: b2Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_06_nuclear_cooling_4k.mp4"
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch02-b2a"
                  />
                ),
              },
              {
                id: "ch02_b2_3d_turbine",
                startFrame: b2Grid[1],
                cutAccent: "flash",
                render: () => (
                  <Blueprint3DCutawayStage
                    preset="turbine-ring"
                    eyebrow="ROTATIONAL INERTIA CAD"
                    title="500-TON STEAM ROTOR"
                    labels={["3,600 RPM LOCKSTEP", "KINETIC SHOCK ABSORBER"]}
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch02_b2_split_rotor",
                startFrame: b2Grid[2],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    mediaTag="TURBINE HALL"
                    mediaMetric="3,600 RPM"
                    evidenceTag="SPINNING MASS"
                    evidenceHeadline="ROTATIONAL INERTIA"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={48}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep16/steam_rotor_cutout.png")}
                        style={{ maxWidth: "88%", maxHeight: "82%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch02_b2_scada_drop",
                startFrame: b2Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch02-b2d"
                  />
                ),
              },
              {
                id: "ch02_b2_substation",
                startFrame: b2Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch02-b2e"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Harmonic Blade Resonance Below 59.4 Hz (`CleanSpectrumChart` light theme!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b3_spectrum",
                startFrame: b3Grid[0],
                render: () => (
                  <ScientificEvidenceOverlay
                    eyebrow="STEAM BLADE HARMONIC TUNING"
                    headline="WHY 59.4 HZ SHATTERS TURBINE STEEL"
                    theme="light"
                    accent={EDITORIAL.signalCrimson}
                  >
                    <CleanSpectrumChart
                      title="TURBINE BLADE RESONANCE VS FREQUENCY"
                      peakLabel="58.5 HZ PEAK"
                      axisLabel="SAFE 60.0 HZ BAND  --->  59.4 HZ RELAY TRIP  --->  BLADE FATIGUE PEAK"
                      samples={[0.08, 0.1, 0.12, 0.18, 0.34, 0.62, 0.94, 0.68, 0.36, 0.16, 0.1]}
                      peakIndex={6}
                      width={1180}
                      height={440}
                      accent={EDITORIAL.signalCrimson}
                      theme="light"
                    />
                  </ScientificEvidenceOverlay>
                ),
              },
              {
                id: "ch02_b3_turbine_close",
                startFrame: b3Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch02-b3b"
                  />
                ),
              },
              {
                id: "ch02_b3_cliff_sim",
                startFrame: b3Grid[2],
                render: () => <GridInertiaFrequencySim mode="frequency_cliff" />,
              },
              {
                id: "ch02_b3_breaker",
                startFrame: b3Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch02-b3d"
                  />
                ),
              },
              {
                id: "ch02_b3_slam_trip",
                startFrame: b3Grid[4],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-out"
                      seed="ep16-ch02-b3e"
                    />
                    <KineticPhraseSlam
                      eyebrow="UNDER-FREQUENCY PROTECTION"
                      phrase="SAVE THE STEEL"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Domino Collapse to 0 Hz Bridge into Chapter 03 */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b4_blackout",
                startFrame: b4Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/ep16_thumb_dark_blackout.jpg"
                    lightingMode="balanced"
                    preset="dolly-in"
                    seed="ep16-ch02-b4a"
                  />
                ),
              },
              {
                id: "ch02_b4_breaker_open",
                startFrame: b4Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch02-b4b"
                  />
                ),
              },
              {
                id: "ch02_b4_turbine_silent",
                startFrame: b4Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch02-b4c"
                  />
                ),
              },
              {
                id: "ch02_b4_scada_zero",
                startFrame: b4Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch02-b4d"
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
