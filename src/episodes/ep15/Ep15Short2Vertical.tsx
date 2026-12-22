import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  Blueprint3DFieldStage,
  CinemaAudioBedV9,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  StudioLightCanvas,
  VisualMultiplicationStage,
  blueprintFoldReveal,
  matchCutZoom,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp15Short } from "./ep15Data";
import { HydrationCoolingPipeSim } from "./Ep15Sims";

const TRANS = 12;

/**
 * Ep15 v9.1 Standalone Explainer Short 2 (`59.72s` — INDEPENDENT Mechanism B):
 * "Why Hoover Dam Needed 937 km of Frozen Pipes Inside"
 * - Concrete object paradox on Frame 0–4s (Hoover Dam interlocking blocks & concrete pour, ZERO blank cards!)
 * - 4-beat Seamless Loop back to opening line — ZERO dead-stop promo outro!
 */
export const Ep15Short2Vertical: React.FC = () => {
  const sh = getEp15Short("short2");
  const sequenceDurations = computeTransitionDurations(sh.beats, TRANS, sh.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 2);
  const b1Grid = buildShotGrid(sequenceDurations[1], 5);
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
        openingSting="audio/sfx/metal_clank.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: Concrete Object Paradox (0–5s) — Hoover Dam concrete monolith still hot today */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b0_hoover_blocks",
                startFrame: b0Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/plate_hoover_blocks_1934.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep15-s2-b0a"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="HOOVER DAM • 2.48 MILLION M³"
                      phrase="STILL HOT TODAY"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "s2_b0_pour_v",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep15/broll_v03_concrete_pour_v.mp4"
                    imageSrc="media/ep15/plate_hoover_blocks_1934.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-s2-b0b"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Why Naive Single Pour Fails -> Exothermic Hydration >70°C for 125 Years */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_studio_chem",
                startFrame: b1Grid[0],
                render: () => (
                  <StudioLightCanvas
                    vertical
                    eyebrow="EXOTHERMIC HYDRATION"
                    headline="CONCRETE DOESN'T DRY"
                    accent={EDITORIAL.signalCrimson}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 410,
                        left: SAFE_9X16.left,
                        right: SAFE_9X16.right,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 20,
                      }}
                    >
                      <div style={{ fontFamily: FONTS.condensed, fontSize: 120, fontWeight: 700, color: EDITORIAL.signalCrimson, lineHeight: 0.9 }}>
                        &gt;70°C
                      </div>
                      <div style={{ fontFamily: FONTS.mono, fontSize: 19, fontWeight: 700, color: EDITORIAL.blueprintNavy, letterSpacing: 2, textAlign: "center" }}>
                        TRAPPED INSIDE A 200-METER BASE
                      </div>
                    </div>
                  </StudioLightCanvas>
                ),
              },
              {
                id: "s2_b1_sim_crack",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => <HydrationCoolingPipeSim vertical mode="thermal_crack" />,
              },
              {
                id: "s2_b1_scale_125",
                startFrame: b1Grid[2],
                cutAccent: "flash",
                render: () => (
                  <VisualMultiplicationStage
                    vertical
                    mode="silhouette-scale"
                    bgTheme="light"
                    accent={EDITORIAL.blueprintNavy}
                    eyebrow="NATURAL COOLING VS CHILLED PIPES"
                    metricLabel="125 YEARS → 22 MONTHS"
                    punchWord="68× FASTER"
                    leftItem={{ label: "AMMONIA-BRINE PIPES", metric: "1.8 YRS", scaleRatio: 0.14 }}
                    rightItem={{ label: "SINGLE SOLID POUR", metric: "125 YRS", scaleRatio: 1.0 }}
                  />
                ),
              },
              {
                id: "s2_b1_canyon_dam",
                startFrame: b1Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-s2-b1d"
                  />
                ),
              },
              {
                id: "s2_b1_3d_stress",
                startFrame: b1Grid[4],
                render: () => (
                  <Blueprint3DFieldStage
                    vertical
                    mode="stress-bend"
                    eyebrow="THERMAL TENSILE STRESS"
                    title="CORE EXPANDS • SKIN SHRINKS"
                    metricTag="FATAL CRACK RISK"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Real Mechanism Payoff — 215 Columns + 937 km Frozen Brine Pipes + Grout Lock */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_blocks_wide",
                startFrame: b2Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_hoover_blocks_1934.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-s2-b2a"
                  />
                ),
              },
              {
                id: "s2_b2_pipes_hero",
                startFrame: b2Grid[1],
                cutAccent: "punch",
                render: () => (
                  <DepthLayeredHero
                    vertical
                    lightingMode="daylight"
                    bgImageSrc="media/ep15/empty_canyon_daylight.jpg"
                    fgCutoutSrc="media/ep15/cooling_pipe_manifold_cutout.png"
                    giantBackText="937 KM"
                    giantFontSize={230}
                    giantTopPx={560}
                    topEyebrow="BURIED INSIDE 215 COLUMNS"
                    topHeadline="1-INCH STEEL PIPES"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    topHeadlineFontSize={56}
                    topEyebrowFontSize={19}
                    fgWidthPx={560}
                    fgBottomPx={635}
                  />
                ),
              },
              {
                id: "s2_b2_sim_ice",
                startFrame: b2Grid[2],
                cutAccent: "flash",
                render: () => <HydrationCoolingPipeSim vertical mode="ice_grid" />,
              },
              {
                id: "s2_b2_studio_brine",
                startFrame: b2Grid[3],
                render: () => (
                  <StudioLightCanvas
                    vertical
                    eyebrow="TWO-STAGE REFRIGERATION"
                    headline="RIVER WATER → ICE BRINE"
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
                        gap: 24,
                      }}
                    >
                      <Img
                        src={staticFile("media/ep15/cooling_pipe_manifold_cutout.png")}
                        style={{ width: 520, height: 345, objectFit: "contain" }}
                      />
                      <div style={{ fontFamily: FONTS.condensed, fontSize: 64, fontWeight: 700, color: EDITORIAL.blueprintNavy, textAlign: "center" }}>
                        COOLED IN 22 MONTHS
                      </div>
                    </div>
                  </StudioLightCanvas>
                ),
              },
              {
                id: "s2_b2_grout_arch",
                startFrame: b2Grid[4],
                render: () => (
                  <DepthLayeredHero
                    vertical
                    lightingMode="daylight"
                    bgImageSrc="media/ep15/empty_canyon_daylight.jpg"
                    fgCutoutSrc="media/ep15/arch_dam_crest_cutout.png"
                    giantBackText="GROUT"
                    giantFontSize={230}
                    giantTopPx={430}
                    topEyebrow="SEAMS PUMPED SOLID"
                    topHeadline="ONE MONOLITH"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    topHeadlineFontSize={58}
                    topEyebrowFontSize={19}
                    fgWidthPx={560}
                    fgBottomPx={495}
                  />
                ),
              },
              {
                id: "s2_b2_gallery",
                startFrame: b2Grid[5],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_drainage_gallery.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-s2-b2f"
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
                id: "s2_b3_monument",
                startFrame: b3Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep15-s2-b3a"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="582 MILES STILL BURIED INSIDE"
                      phrase="ZERO CRACKS"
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
                    imageSrc="media/ep15/plate_hoover_blocks_1934.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-s2-b3loop"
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
