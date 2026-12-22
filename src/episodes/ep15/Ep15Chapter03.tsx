import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  CinemaAudioBedV9,
  CleanSpectrumChart,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  ScientificEvidenceOverlay,
  SpatialProgressAnchor,
  SplitScreenEvidence,
  blueprintFoldReveal,
  directionalMaskSweep,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { EP15_DAM_SPINE_MILESTONES, buildShotGrid, getEp15Chapter } from "./ep15Data";
import { AeratorFlipBucketSim } from "./Ep15Sims";

const TRANS = 16;

export const Ep15Chapter03: React.FC = () => {
  const ch = getEp15Chapter("ch03");
  const sequenceDurations = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 6);
  const b1Grid = buildShotGrid(sequenceDurations[1], 2);
  const b2Grid = buildShotGrid(sequenceDurations[2], 5);
  const b3Grid = buildShotGrid(sequenceDurations[3], 3);
  const b4Grid = buildShotGrid(sequenceDurations[4], 4);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E2440", overflow: "hidden" }}>
      <CinemaAudioBedV9
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        ambienceFile={ch.ambienceFile ?? undefined}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        openingSting="audio/sfx/metal_clank.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: 1983 Desperate Plywood Flashboards & 2m Margin Below Crest */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b0_flood_broll",
                startFrame: b0Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep15/broll_04_buttress_flood.mp4"
                      imageSrc="media/ep15/ep15_thumb_hero.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep15-ch03-flood"
                    />
                    <KineticPhraseSlam
                      eyebrow="JUNE 6, 1983 EMERGENCY"
                      phrase="PLYWOOD SAVED THE DAM"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch03_b0_radial_split",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                    mediaTag="JULY 14, 1983 PEAK"
                    mediaMetric="2 M BELOW CREST"
                    evidenceTag="EMERGENCY FLASHBOARDS"
                    evidenceHeadline="+2.4 M STEEL EXTENSIONS"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={54}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep15/radial_tainter_gate_cutout.png")}
                        style={{ maxWidth: "82%", maxHeight: "82%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch03_b0_crater",
                startFrame: b0Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_glen_canyon_crater.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch03-crater"
                  />
                ),
              },
              {
                id: "ch03_b0_canyon_down",
                startFrame: b0Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/empty_canyon_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch03-canyon"
                  />
                ),
              },
              {
                id: "ch03_b0_spine_aerator",
                startFrame: b0Grid[4],
                cutAccent: "flash",
                render: () => (
                  <SpatialProgressAnchor
                    title="220-METER MEGA-DAM ANATOMY"
                    axis="depth"
                    milestones={EP15_DAM_SPINE_MILESTONES}
                    activeIndex={1}
                    theme="paper"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
              {
                id: "ch03_b0_dam_crest",
                startFrame: b0Grid[5],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/ep15_thumb_hero.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch03-crest"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Why Glass-Smooth Concrete Alone Fails */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b1_chute_fail",
                startFrame: b1Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch03-smooth"
                  />
                ),
              },
              {
                id: "ch03_b1_aerator_cutout",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                    mediaTag="NAIVE FIX"
                    mediaMetric="POLISHED CONCRETE"
                    evidenceTag="REAL SOLUTION"
                    evidenceHeadline="STEPPED AERATION RAMP"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={44}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep15/aerator_ramp_cutout.png")}
                        style={{ maxWidth: "88%", maxHeight: "88%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Fighting Bubbles With Bubbles — AeratorFlipBucketSim (air_cushion) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b2_bubbles",
                startFrame: b2Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep15/broll_05_bubbles_cavitation.mp4"
                      imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep15-ch03-airbub"
                    />
                    <KineticPhraseSlam
                      eyebrow="A.J. PETERKA • 1953 BREAKTHROUGH"
                      phrase="FIGHT BUBBLES WITH BUBBLES"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch03_b2_sim_cushion",
                startFrame: b2Grid[1],
                cutAccent: "punch",
                render: () => <AeratorFlipBucketSim mode="air_cushion" />,
              },
              {
                id: "ch03_b2_cutout_detail",
                startFrame: b2Grid[2],
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep15/empty_canyon_daylight.jpg"
                    fgCutoutSrc="media/ep15/aerator_ramp_cutout.png"
                    giantBackText="8% AIR"
                    giantFontSize={360}
                    giantTopPx={180}
                    topEyebrow="STEPPED AIR-INTAKE SLOT"
                    topHeadline="SHOCK ABSORBER"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    lightingMode="daylight"
                    fgWidthPx={760}
                    fgBottomPx={75}
                  />
                ),
              },
              {
                id: "ch03_b2_sim_cushion2",
                startFrame: b2Grid[3],
                render: () => <AeratorFlipBucketSim mode="air_cushion" />,
              },
              {
                id: "ch03_b2_whitewater",
                startFrame: b2Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep15/broll_06_whitewater_weir.mp4"
                    imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch03-ww"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={directionalMaskSweep()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: CleanSpectrumChart (d3-scale Cavitation Erosion vs Entrained Air %) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b3_spectrum",
                startFrame: b3Grid[0],
                render: () => (
                  <ScientificEvidenceOverlay
                    eyebrow="PETERKA (1953) & USBR HYDRAULIC LAB CURVE"
                    headline="CAVITATION DAMAGE COLLAPSES AT 6%–8% AIR"
                    theme="light"
                    accent={EDITORIAL.blueprintNavy}
                  >
                    <CleanSpectrumChart
                      title=""
                      peakLabel="0% AIR: 100%"
                      axisLabel="0% AIR → 2% → 5% → 8% ENTRAINED AIR (ZERO EROSION)"
                      samples={[1.0, 0.72, 0.44, 0.24, 0.12, 0.06, 0.03, 0.015, 0.008, 0.005]}
                      peakIndex={0}
                      width={1320}
                      height={510}
                      accent={EDITORIAL.signalCrimson}
                      theme="light"
                    />
                  </ScientificEvidenceOverlay>
                ),
              },
              {
                id: "ch03_b3_sim_cushion3",
                startFrame: b3Grid[1],
                cutAccent: "punch",
                render: () => <AeratorFlipBucketSim mode="air_cushion" />,
              },
              {
                id: "ch03_b3_foam_split",
                startFrame: b3Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch03-foam"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: August 1984 Full-Power Test — Zero Damage */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b4_roar_test",
                startFrame: b4Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep15/broll_01_dam_spillway_roar.mp4"
                      imageSrc="media/ep15/ep15_thumb_hero.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep15-ch03-test"
                    />
                    <KineticPhraseSlam
                      eyebrow="AUGUST 12, 1984 • 1,400 M³/S TEST"
                      phrase="ZERO DAMAGE"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch03_b4_ramp_view",
                startFrame: b4Grid[1],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch03-clean"
                  />
                ),
              },
              {
                id: "ch03_b4_canyon_view",
                startFrame: b4Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch03-win"
                  />
                ),
              },
              {
                id: "ch03_b4_skijump_tease",
                startFrame: b4Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch03-next"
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
