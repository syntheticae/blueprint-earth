import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import {
  CinemaAudioBedV9,
  GroundedCutout,
  KineticMatchCutCard,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  SpatialProgressAnchor,
  SplitScreenEvidence,
  StudioLightCanvas,
  VisualMultiplicationStage,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { EP15_DAM_SPINE_MILESTONES, buildShotGrid, getEp15Chapter } from "./ep15Data";
import { HydrationCoolingPipeSim } from "./Ep15Sims";

const TRANS = 16;

export const Ep15Chapter05: React.FC = () => {
  const ch = getEp15Chapter("ch05");
  const sequenceDurations = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 4);
  const b1Grid = buildShotGrid(sequenceDurations[1], 4);
  const b2Grid = buildShotGrid(sequenceDurations[2], 5);
  const b3Grid = buildShotGrid(sequenceDurations[3], 3);
  const b4Grid = buildShotGrid(sequenceDurations[4], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E2440", overflow: "hidden" }}>
      <CinemaAudioBedV9
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        ambienceFile={ch.ambienceFile ?? undefined}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        openingSting="audio/sfx/sub_drop.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: Concrete Does Not Dry — Exothermic Hydration Paradox */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b0_pour_broll",
                startFrame: b0Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep15/broll_07_concrete_rebar_pour.mp4"
                      imageSrc="media/ep15/plate_hoover_blocks_1934.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep15-ch05-pour"
                    />
                    <KineticPhraseSlam
                      eyebrow="THE CHEMICAL BOMB INSIDE"
                      phrase="CONCRETE DOESN'T DRY"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch05_b0_hoover_blocks",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_hoover_blocks_1934.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch05-blocks"
                  />
                ),
              },
              {
                id: "ch05_b0_spine_core",
                startFrame: b0Grid[2],
                render: () => (
                  <SpatialProgressAnchor
                    title="220-METER MEGA-DAM ANATOMY"
                    axis="depth"
                    milestones={EP15_DAM_SPINE_MILESTONES}
                    activeIndex={2}
                    theme="paper"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch05_b0_match_125yr",
                startFrame: b0Grid[3],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="IF POURED AS ONE MONOLITH"
                    headline="125 YEARS"
                    subline="TO COOL HOOVER DAM'S 200-METER BASE"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: StudioLightCanvas — Exothermic Cement Chemistry (>70°C Core) (4 shots < 6.0s each) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b1_studio_chem",
                startFrame: b1Grid[0],
                render: () => (
                  <StudioLightCanvas
                    eyebrow="EXOTHERMIC HYDRATION // 2.48 MILLION M³ CONCRETE"
                    headline="HEAT TRAPPED INSIDE A 200-METER BASE"
                    accent={EDITORIAL.signalCrimson}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 295,
                        left: 96,
                        right: 96,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 54,
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: FONTS.condensed, fontSize: 112, fontWeight: 700, color: EDITORIAL.signalCrimson, lineHeight: 0.9 }}>
                          &gt; 70°C CORE
                        </div>
                        <div style={{ marginTop: 18, fontFamily: FONTS.mono, fontSize: 20, fontWeight: 700, color: EDITORIAL.blueprintNavy, letterSpacing: 2 }}>
                          3.25 MILLION CUBIC YARDS • HOOVER DAM (1933)
                        </div>
                        <div style={{ marginTop: 14, fontFamily: FONTS.body, fontSize: 26, color: "#334155", lineHeight: 1.35 }}>
                          Cement crystal bonding liberates massive chemical heat. In a 200-meter base, core heat cannot escape for over a century.
                        </div>
                      </div>
                      <Img
                        src={staticFile("media/ep15/cooling_pipe_manifold_cutout.png")}
                        style={{ width: 520, height: 390, objectFit: "contain" }}
                      />
                    </div>
                  </StudioLightCanvas>
                ),
              },
              {
                id: "ch05_b1_sim_crack",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => <HydrationCoolingPipeSim mode="thermal_crack" />,
              },
              {
                id: "ch05_b1_blocks_zoom",
                startFrame: b1Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_hoover_blocks_1934.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch05-b1zoom"
                  />
                ),
              },
              {
                id: "ch05_b1_canyon_scale",
                startFrame: b1Grid[3],
                cutAccent: "flash",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch05-b1canyon"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 215 Interlocking Columns + 937 km of 1-Inch Steel Cooling Pipe */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b2_sim_ice",
                startFrame: b2Grid[0],
                render: () => <HydrationCoolingPipeSim mode="ice_grid" />,
              },
              {
                id: "ch05_b2_split_pipes",
                startFrame: b2Grid[1],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep15/plate_hoover_blocks_1934.jpg"
                    mediaTag="1933–1935 BUILD"
                    mediaMetric="215 COLUMNS"
                    evidenceTag="BURIED RADIATOR"
                    evidenceHeadline="937 KM STEEL PIPE"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={52}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep15/cooling_pipe_manifold_cutout.png")}
                        style={{ maxWidth: "88%", maxHeight: "88%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch05_b2_grounded_pipes",
                startFrame: b2Grid[2],
                render: () => (
                  <AbsoluteFill style={{ backgroundColor: "#F2EDE4" }}>
                    <GroundedCutout
                      baseSrc="media/ep15/cooling_pipe_manifold_cutout.png"
                      widthPx={760}
                      leftPx={580}
                      bottomPx={180}
                      contactShadowOpacity={0.34}
                    />
                    <KineticPhraseSlam
                      eyebrow="582 MILES OF 1-INCH STEEL LOOP"
                      phrase="INTERNAL REFRIGERATOR"
                      accent={EDITORIAL.blueprintNavy}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch05_b2_sim_ice2",
                startFrame: b2Grid[3],
                render: () => <HydrationCoolingPipeSim mode="ice_grid" />,
              },
              {
                id: "ch05_b2_pour_return",
                startFrame: b2Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep15/broll_07_concrete_rebar_pour.mp4"
                    imageSrc="media/ep15/plate_hoover_blocks_1934.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch05-pour2"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 22 Months Active Brine Cooling vs 125 Years Natural (68x Faster!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b3_scale_time",
                startFrame: b3Grid[0],
                render: () => (
                  <VisualMultiplicationStage
                    mode="silhouette-scale"
                    bgTheme="light"
                    accent={EDITORIAL.blueprintNavy}
                    eyebrow="ACTIVE AMMONIA-BRINE REFRIGERATION"
                    metricLabel="COOLING TIME COLLAPSED BY 68×"
                    punchWord="22 MONTHS"
                    leftItem={{ label: "ACTIVE PIPE REFRIGERATION (1933–1935)", metric: "1.8 YRS", scaleRatio: 0.14 }}
                    rightItem={{ label: "NATURAL MONOLITHIC COOLING", metric: "125 YRS", scaleRatio: 1.0 }}
                  />
                ),
              },
              {
                id: "ch05_b3_hoover_blocks2",
                startFrame: b3Grid[1],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_hoover_blocks_1934.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch05-b3"
                  />
                ),
              },
              {
                id: "ch05_b3_arch_broll",
                startFrame: b3Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep15/broll_08_canyon_arch_dam.mp4"
                    imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch05-b3arch"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Pressurized Cement Grout Lock -> Crack-Free Monolith */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b4_grout_lock",
                startFrame: b4Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep15-ch05-grout"
                    />
                    <KineticPhraseSlam
                      eyebrow="PRESSURIZED GROUT INJECTION"
                      phrase="215 PIECES → 1 MONOLITH"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch05_b4_gallery_tease",
                startFrame: b4Grid[1],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_drainage_gallery.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch05-gal"
                  />
                ),
              },
              {
                id: "ch05_b4_sunlit_dam",
                startFrame: b4Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/ep15_thumb_hero.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch05-end"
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
