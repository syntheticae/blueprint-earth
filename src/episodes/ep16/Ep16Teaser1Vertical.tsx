import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  CinemaAudioBedV9,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  TelemetryCountdownHook,
  blueprintFoldReveal,
  matchCutZoom,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp16Teaser } from "./ep16Data";
import { BlackStartDeadlockSim, GridInertiaFrequencySim } from "./Ep16Sims";

const TRANS = 12;

/**
 * Ep16 v9.2 Launch Funnel Teaser (`31.0s`):
 * "4 Minutes 37 Seconds From a Dead Power Grid"
 * - Frame 0 concrete object paradox (`TelemetryCountdownHook` over native 1080x1920 500 kV tower!).
 * - Zero blank cards, <= 4.2s per shot, Related Video funnel CTA.
 */
export const Ep16Teaser1Vertical: React.FC = () => {
  const ts = getEp16Teaser("teaser1");
  const sequenceDurations = computeTransitionDurations(ts.beats, TRANS, ts.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 2);
  const b1Grid = buildShotGrid(sequenceDurations[1], 2);
  const b2Grid = buildShotGrid(sequenceDurations[2], 3);
  const b3Grid = buildShotGrid(sequenceDurations[3], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E2440", overflow: "hidden" }}>
      <CinemaAudioBedV9
        narrationFile={ts.narrationFile}
        bgmFile={ts.bgmFile}
        ambienceFile={ts.ambienceFile ?? undefined}
        pauseWindowsSec={ts.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        openingSting="audio/sfx/sub_drop.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: TelemetryCountdownHook on Frame 0 (6.9s / 2 shots = 3.45s) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b0_countdown",
                startFrame: b0Grid[0],
                render: () => (
                  <TelemetryCountdownHook
                    vertical
                    videoSrc="media/ep16/broll_v01_powerlines_v.mp4"
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    startValue={60.0}
                    targetValue={59.3}
                    decimals={1}
                    unit="HZ"
                    label="FEB 15, 2021 • 4M 37S LEFT"
                    thresholdBadge="59.4 HZ TRIP CLIFF"
                    subline="17,000 MW ABOUT TO TRIP"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "t1_b0_dark_city",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/ep16_thumb_dark_blackout.jpg"
                    lightingMode="balanced"
                    preset="dolly-in"
                    seed="ep16-t1-b0b"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 0.7 Hz Drop -> Frequency Cliff Sim (6.9s / 2 shots = 3.45s) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b1_cliff_sim",
                startFrame: b1Grid[0],
                render: () => <GridInertiaFrequencySim vertical mode="frequency_cliff" />,
              },
              {
                id: "t1_b1_nyc_v",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_v02_nyc_skyline_v.mp4"
                    imageSrc="media/ep16/ep16_thumb_lit_aligned.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-t1-b1b"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Why Billion-Dollar Plants Can't Self-Start — 40 MW Deadlock (12.5s / 3 shots = 4.17s) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b2_deadlock_sim",
                startFrame: b2Grid[0],
                render: () => <BlackStartDeadlockSim vertical mode="parasitic_trap" />,
              },
              {
                id: "t1_b2_transformer_hero",
                startFrame: b2Grid[1],
                cutAccent: "punch",
                render: () => (
                  <DepthLayeredHero
                    vertical
                    lightingMode="daylight"
                    bgImageSrc="media/ep16/empty_substation_sky_daylight.jpg"
                    fgCutoutSrc="media/ep16/transformer_giant_cutout.png"
                    giantBackText="40 MW"
                    giantFontSize={205}
                    giantTopPx={335}
                    topEyebrow="PARASITIC STARTUP CATCH"
                    topHeadline="DEAD WITHOUT POWER"
                    topAccentColor={EDITORIAL.signalCrimson}
                    topHeadlineFontSize={56}
                    topEyebrowFontSize={19}
                    fgWidthPx={425}
                    fgBottomPx={630}
                  />
                ),
              },
              {
                id: "t1_b2_hydro_v",
                startFrame: b2Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_v03_hydro_blackstart_v.mp4"
                    imageSrc="media/ep16/plate_hydro_sluice_penstock.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-t1-b2c"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Related Video Funnel CTA (4.8s / 2 shots = 2.4s) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b3_bootstrap_sim",
                startFrame: b3Grid[0],
                render: () => <BlackStartDeadlockSim vertical mode="island_bootstrap" />,
              },
              {
                id: "t1_b3_cta_lit",
                startFrame: b3Grid[1],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/ep16_thumb_lit_aligned.jpg"
                      lightingMode="balanced"
                      preset="dolly-in"
                      seed="ep16-t1-b3b"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="TAP RELATED VIDEO"
                      phrase="THE BLACK START"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ts.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
