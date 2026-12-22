import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  Blueprint3DCutawayStage,
  CinemaAudioBedV9,
  CircularMagnifierLoupe,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  PeriodicElementTile,
  StudioLightCanvas,
  blueprintFoldReveal,
  matchCutZoom,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp15Short } from "./ep15Data";
import { AeratorFlipBucketSim, CavitationImplosionSim } from "./Ep15Sims";

const TRANS = 12;

/**
 * Ep15 v9.1 Standalone Explainer Short 1 (`63.88s` — INDEPENDENT Mechanism A):
 * "Why Cold River Water Explodes Concrete Like Dynamite"
 * - Concrete physical paradox on Frame 0–4s (roaring spillway -> 10m crater, ZERO blank cards!)
 * - 4-beat Seamless Loop back to opening line — ZERO dead-stop promo outro!
 */
export const Ep15Short1Vertical: React.FC = () => {
  const sh = getEp15Short("short1");
  const sequenceDurations = computeTransitionDurations(sh.beats, TRANS, sh.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 2);
  const b1Grid = buildShotGrid(sequenceDurations[1], 6);
  const b2Grid = buildShotGrid(sequenceDurations[2], 6);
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
        {/* BEAT 01: Concrete Object Paradox (0–5s) — Roaring spillway torrent + 10m Glen Canyon cavern */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b0_spillway",
                startFrame: b0Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep15/broll_v01_dam_spillway_v.mp4"
                      imageSrc="media/ep15/ep15_thumb_hero.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep15-s1-b0a"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="72 HOURS • PLAIN RIVER WATER"
                      phrase="IT EATS CONCRETE"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "s1_b0_crater",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_glen_canyon_crater.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-s1-b0b"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Why Naive Sand-Abrasion Fails -> Bernoulli 0.023 Bar Boiling (6 shots < 4.5s each) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_clear_lake",
                startFrame: b1Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-s1-b1a"
                  />
                ),
              },
              {
                id: "s1_b1_loupe",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep15-s1-b1b"
                    />
                    <CircularMagnifierLoupe
                      imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                      targetX={0.58}
                      targetY={0.74}
                      loupeX={0.46}
                      loupeY={0.34}
                      loupeRadius={148}
                      zoom={2.6}
                      label="6.5 MM FLOOR BUMP"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "s1_b1_studio_h2o",
                startFrame: b1Grid[2],
                cutAccent: "flash",
                render: () => (
                  <StudioLightCanvas
                    vertical
                    eyebrow="BERNOULLI PRESSURE DROP"
                    headline="COLD WATER BOILS"
                    accent={EDITORIAL.blueprintNavy}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 390,
                        left: SAFE_9X16.left,
                        right: SAFE_9X16.right,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 28,
                      }}
                    >
                      <div style={{ display: "flex", gap: 24 }}>
                        <PeriodicElementTile atomicNumber={1} symbol="H" name="Hydrogen" compounds={["160 KM/H FLOW"]} theme="light" accent={EDITORIAL.blueprintNavy} />
                        <PeriodicElementTile atomicNumber={8} symbol="O" name="Oxygen" compounds={["0.023 BAR BOIL"]} theme="light" accent={EDITORIAL.signalCrimson} />
                      </div>
                      <div style={{ fontFamily: FONTS.condensed, fontSize: 64, fontWeight: 700, color: EDITORIAL.signalCrimson, textAlign: "center", lineHeight: 0.94 }}>
                        ZERO HEAT REQUIRED
                      </div>
                    </div>
                  </StudioLightCanvas>
                ),
              },
              {
                id: "s1_b1_sim_drop",
                startFrame: b1Grid[3],
                render: () => <CavitationImplosionSim vertical mode="bernoulli_drop" />,
              },
              {
                id: "s1_b1_whitewater",
                startFrame: b1Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep15/broll_v04_whitewater_v.mp4"
                    imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-s1-b1e"
                  />
                ),
              },
              {
                id: "s1_b1_chute_speed",
                startFrame: b1Grid[5],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/ep15_thumb_hero.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-s1-b1f"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Real Mechanism Payoff (10,000-Bar Microjet + 3D CAD + 8% Air-Cushion Shield) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_microjet",
                startFrame: b2Grid[0],
                render: () => <CavitationImplosionSim vertical mode="microjet_blast" />,
              },
              {
                id: "s1_b2_pitted_blade",
                startFrame: b2Grid[1],
                cutAccent: "punch",
                render: () => (
                  <DepthLayeredHero
                    vertical
                    lightingMode="daylight"
                    bgImageSrc="media/ep15/empty_canyon_daylight.jpg"
                    fgCutoutSrc="media/ep15/pitted_turbine_blade_cutout.png"
                    giantBackText="10K BAR"
                    giantFontSize={210}
                    giantTopPx={430}
                    topEyebrow="500 M/S SUPERSONIC NEEDLE"
                    topHeadline="SHREDS SOLID STEEL"
                    topAccentColor={EDITORIAL.signalCrimson}
                    topHeadlineFontSize={56}
                    topEyebrowFontSize={19}
                    fgWidthPx={490}
                    fgBottomPx={490}
                  />
                ),
              },
              {
                id: "s1_b2_3d_cad",
                startFrame: b2Grid[2],
                cutAccent: "flash",
                render: () => (
                  <Blueprint3DCutawayStage
                    vertical
                    preset="turbine-ring"
                    eyebrow="CAVITATION ZONE CUTAWAY"
                    title="STEEL & CONCRETE ERODED"
                    labels={["1983 GLEN CANYON TUNNEL", "10 M DEEP CRATER"]}
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "s1_b2_aerator_hero",
                startFrame: b2Grid[3],
                render: () => (
                  <DepthLayeredHero
                    vertical
                    lightingMode="daylight"
                    bgImageSrc="media/ep15/empty_canyon_daylight.jpg"
                    fgCutoutSrc="media/ep15/aerator_ramp_cutout.png"
                    giantBackText="8% AIR"
                    giantFontSize={250}
                    giantTopPx={430}
                    topEyebrow="STEPPED AERATION RAMP"
                    topHeadline="FIGHT BUBBLES WITH AIR"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    topHeadlineFontSize={54}
                    topEyebrowFontSize={19}
                    fgWidthPx={560}
                    fgBottomPx={495}
                  />
                ),
              },
              {
                id: "s1_b2_aerator_sim",
                startFrame: b2Grid[4],
                cutAccent: "punch",
                render: () => <AeratorFlipBucketSim vertical mode="air_cushion" />,
              },
              {
                id: "s1_b2_skijump_v",
                startFrame: b2Grid[5],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep15/broll_v02_ski_jump_v.mp4"
                    imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-s1-b2f"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Seamless Loop Resolution back to Beat 01 (ZERO promo outro!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_cushion_win",
                startFrame: b3Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep15-s1-b3a"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="AIR-WATER SHOCK CUSHION"
                      phrase="95% LESS EROSION"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "s1_b3_loop_return",
                startFrame: b3Grid[1],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep15/broll_v01_dam_spillway_v.mp4"
                    imageSrc="media/ep15/ep15_thumb_hero.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-s1-b3loop"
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
