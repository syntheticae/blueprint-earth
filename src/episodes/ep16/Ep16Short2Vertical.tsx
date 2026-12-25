import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  CinemaAudioBedV9,
  CircularMagnifierLoupe,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  VisualMultiplicationStage,
  blueprintFoldReveal,
  matchCutZoom,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp16Short } from "./ep16Data";
import { ColdLoadInrushInverterSim, SynchroscopePhaseSim } from "./Ep16Sims";

const TRANS = 12;

/**
 * Ep16 v9.2 Standalone Explainer Short 2 (`54.7s` — INDEPENDENT Mechanism B):
 * "Why Turning a City Back On Can Crash the Grid"
 * - Concrete object paradox on Frame 0 (Manhattan skyline + substation switch, 0 blank cards!)
 * - Cold Load Pickup 5x inrush surge -> surgical 5 MW slices -> 10-degree synchroscope phase lock!
 * - 4-beat Seamless Loop straight back into Beat 01 opening line — ZERO dead-stop promo outro!
 */
export const Ep16Short2Vertical: React.FC = () => {
  const sh = getEp16Short("short2");
  const sequenceDurations = computeTransitionDurations(sh.beats, TRANS, sh.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 2);
  const b1Grid = buildShotGrid(sequenceDurations[1], 7);
  const b2Grid = buildShotGrid(sequenceDurations[2], 3);
  const b3Grid = buildShotGrid(sequenceDurations[3], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E2440", overflow: "hidden" }}>
      <CinemaAudioBedV9
        narrationFile={sh.narrationFile}
        bgmFile={sh.bgmFile}
        ambienceFile={sh.ambienceFile ?? undefined}
        pauseWindowsSec={sh.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        openingSting="audio/sfx/sub_drop.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: Concrete Object Paradox (7.4s / 2 shots = 3.7s) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b0_nyc_v",
                startFrame: b0Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep16/broll_v02_nyc_skyline_v.mp4"
                      imageSrc="media/ep16/ep16_thumb_lit_aligned.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep16-s2-b0a"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="AFTER A TOTAL BLACKOUT"
                      phrase="5X SURGE TRAP"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "s2_b0_breaker_loupe",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep16-s2-b0b"
                    />
                    <CircularMagnifierLoupe
                      imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                      targetX={0.62}
                      targetY={0.64}
                      loupeX={0.46}
                      loupeY={0.34}
                      loupeRadius={148}
                      zoom={2.6}
                      label="FEEDER BREAKER SWITCH"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Load Diversity Lost -> 5x Cold Load Pickup Avalanche (28.3s / 7 shots = 4.04s) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_daylight_nyc",
                startFrame: b1Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_nyc_daylight_aerial.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-s2-b1a"
                  />
                ),
              },
              {
                id: "s2_b1_unit_march",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => (
                  <VisualMultiplicationStage
                    vertical
                    mode="unit-march"
                    bgTheme="light"
                    accent={EDITORIAL.signalCrimson}
                    eyebrow="LOSS OF APPLIANCE DIVERSITY"
                    metricLabel="100% MOTORS SLAM ON"
                    punchWord="5× INRUSH"
                    unitCount={12}
                    unitShape="bar"
                  />
                ),
              },
              {
                id: "s2_b1_dark_city",
                startFrame: b1Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/ep16_thumb_dark_blackout.jpg"
                    lightingMode="balanced"
                    preset="dolly-in"
                    seed="ep16-s2-b1c"
                  />
                ),
              },
              {
                id: "s2_b1_cold_load_sim",
                startFrame: b1Grid[3],
                cutAccent: "flash",
                render: () => <ColdLoadInrushInverterSim vertical mode="cold_load_pickup" />,
              },
              {
                id: "s2_b1_substation",
                startFrame: b1Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-s2-b1e"
                  />
                ),
              },
              {
                id: "s2_b1_scada",
                startFrame: b1Grid[5],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-s2-b1f"
                  />
                ),
              },
              {
                id: "s2_b1_wind_v",
                startFrame: b1Grid[6],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_v04_wind_vertical_v.mp4"
                    imageSrc="media/ep16/plate_bess_grid_forming_farm.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-s2-b1g"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Surgical 5 MW Slices + 10° Synchroscope Lock (13.0s / 3 shots = 4.33s) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_synchro_hero",
                startFrame: b2Grid[0],
                render: () => (
                  <DepthLayeredHero
                    vertical
                    lightingMode="daylight"
                    bgImageSrc="media/ep16/empty_substation_sky_daylight.jpg"
                    fgCutoutSrc="media/ep16/synchroscope_dial_cutout.png"
                    giantBackText="±10°"
                    giantFontSize={220}
                    giantTopPx={335}
                    topEyebrow="0.46 MILLISECOND WINDOW"
                    topHeadline="MATCH PHASE TO LOCK"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    topHeadlineFontSize={54}
                    topEyebrowFontSize={19}
                    fgWidthPx={430}
                    fgBottomPx={630}
                  />
                ),
              },
              {
                id: "s2_b2_sync_sim",
                startFrame: b2Grid[1],
                cutAccent: "punch",
                render: () => <SynchroscopePhaseSim vertical mode="breaker_sync_lock" />,
              },
              {
                id: "s2_b2_out_of_phase",
                startFrame: b2Grid[2],
                render: () => <SynchroscopePhaseSim vertical mode="out_of_phase_crash" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Seamless Loop Back to Beat 01 (5.9s / 2 shots = 2.95s, ZERO promo outro!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_slice_win",
                startFrame: b3Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/ep16_thumb_lit_aligned.jpg"
                      lightingMode="balanced"
                      preset="dolly-in"
                      seed="ep16-s2-b3a"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="5 MW AT A TIME • 60.00 HZ"
                      phrase="HOLD THE LOCK"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "s2_b3_loop_return",
                startFrame: b3Grid[1],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_v02_nyc_skyline_v.mp4"
                    imageSrc="media/ep16/ep16_thumb_lit_aligned.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-s2-b3loop"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={sh.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
