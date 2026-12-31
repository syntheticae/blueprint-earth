import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  Blueprint3DCutawayStage,
  CinemaAudioBedV9,
  CircularMagnifierLoupe,
  KineticPhraseSlam,
  MacroPortalZoom,
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp15Teaser } from "./ep15Data";
import { AeratorFlipBucketSim, CavitationImplosionSim } from "./Ep15Sims";

const TRANS = 12;

/**
 * Ep15 v9.1 Launch Funnel Teaser (`32–42s`, `41.14s` actual):
 * - Concrete object-paradox hook on Frame 0 (`MacroPortalZoom` over native 1080x1920 4K-cropped spillway B-roll)
 * - ZERO blank `KineticMatchCutCard` slides in opening 15s (0 total!)
 * - 6 rapid visual shots in opening 15s (every shot <= 4.0s)
 * - Contextual Related Video CTA pointing to 16:9 Master.
 */
export const Ep15Teaser1Vertical: React.FC = () => {
  const ts = getEp15Teaser("teaser1");
  const sequenceDurations = computeTransitionDurations(ts.beats, TRANS, ts.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 3);
  const b1Grid = buildShotGrid(sequenceDurations[1], 3);
  const b2Grid = buildShotGrid(sequenceDurations[2], 3);
  const b3Grid = buildShotGrid(sequenceDurations[3], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E2440", overflow: "hidden" }}>
      <CinemaAudioBedV9
        narrationFile={ts.narrationFile}
        bgmFile={ts.bgmFile}
        ambienceFile={ts.ambienceFile ?? undefined}
        pauseWindowsSec={ts.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        openingSting="audio/sfx/chapter_sting.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: Concrete Object Paradox Hook (MacroPortalZoom + native 9:16 spillway + 6.5mm loupe) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b0_macro",
                startFrame: b0Grid[0],
                render: () => (
                  <MacroPortalZoom
                    vertical
                    videoSrc="media/ep15/broll_v01_dam_spillway_v.mp4"
                    imageSrc="media/ep15/ep15_thumb_hero.jpg"
                    metricBadge="40 MILLION TONS OF WATER"
                    headline="BROKEN BY 6 MM"
                    subline="GLEN CANYON DAM • 1983"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "t1_b0_dam_arch",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-t1-b0b"
                  />
                ),
              },
              {
                id: "t1_b0_calcite",
                startFrame: b0Grid[2],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep15-t1-b0c"
                    />
                    <CircularMagnifierLoupe
                      imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                      targetX={0.58}
                      targetY={0.74}
                      loupeX={0.46}
                      loupeY={0.34}
                      loupeRadius={148}
                      zoom={2.6}
                      label="6.5 MM CALCITE BUMP"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 72-Hour Cavern Escalation */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b1_skijump_v",
                startFrame: b1Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep15/broll_v02_ski_jump_v.mp4"
                    imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-t1-b1a"
                  />
                ),
              },
              {
                id: "t1_b1_crater_photo",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/plate_glen_canyon_crater.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep15-t1-b1b"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="72 HOURS OF FLOOD RELEASE"
                      phrase="10-METER CAVERN"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "t1_b1_pitted_hero",
                startFrame: b1Grid[2],
                render: () => (
                  <DepthLayeredHero
                    vertical
                    lightingMode="daylight"
                    bgImageSrc="media/ep15/empty_canyon_daylight.jpg"
                    fgCutoutSrc="media/ep15/pitted_turbine_blade_cutout.png"
                    giantBackText="10 M"
                    giantFontSize={300}
                    giantTopPx={430}
                    topEyebrow="CHEWED THROUGH STEEL & ROCK"
                    topHeadline="PLAIN RIVER WATER"
                    topAccentColor={EDITORIAL.signalCrimson}
                    topHeadlineFontSize={56}
                    topEyebrowFontSize={19}
                    fgWidthPx={490}
                    fgBottomPx={490}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Cavitation 10,000-Bar Implosion + 3D CAD Cutaway */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b2_sim_microjet",
                startFrame: b2Grid[0],
                render: () => <CavitationImplosionSim vertical mode="microjet_blast" />,
              },
              {
                id: "t1_b2_3d_cut",
                startFrame: b2Grid[1],
                cutAccent: "flash",
                render: () => (
                  <Blueprint3DCutawayStage
                    vertical
                    preset="turbine-ring"
                    eyebrow="COLD WATER BOILS AT 160 KM/H"
                    title="10,000 BAR BUBBLES"
                    labels={["0.023 BAR VAPOR BOIL", "500 M/S MICROJET"]}
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "t1_b2_whitewater_v",
                startFrame: b2Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep15/broll_v04_whitewater_v.mp4"
                    imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-t1-b2c"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 8% Air-Shield Tease + Related Video Funnel CTA */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b3_air_sim",
                startFrame: b3Grid[0],
                render: () => <AeratorFlipBucketSim vertical mode="air_cushion" />,
              },
              {
                id: "t1_b3_ramp_hero",
                startFrame: b3Grid[1],
                cutAccent: "punch",
                render: () => (
                  <DepthLayeredHero
                    vertical
                    lightingMode="daylight"
                    bgImageSrc="media/ep15/empty_canyon_daylight.jpg"
                    fgCutoutSrc="media/ep15/aerator_ramp_cutout.png"
                    giantBackText="8% AIR"
                    giantFontSize={250}
                    giantTopPx={430}
                    topEyebrow="THE COUNTERINTUITIVE CURE"
                    topHeadline="AIR SAVED THE DAM"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    topHeadlineFontSize={56}
                    topEyebrowFontSize={19}
                    fgWidthPx={560}
                    fgBottomPx={495}
                  />
                ),
              },
              {
                id: "t1_b3_cta_plate",
                startFrame: b3Grid[2],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/ep15_thumb_hero.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep15-t1-cta"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="RELATED VIDEO BELOW ↓"
                      phrase="FULL DAM BLUEPRINT"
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
