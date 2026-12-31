import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  Blueprint3DCutawayStage,
  Blueprint3DFieldStage,
  CinemaAudioBedV9,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  SpatialProgressAnchor,
  architecturalSplitPush,
  blueprintFoldReveal,
  directionalMaskSweep,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { EP15_DAM_SPINE_MILESTONES, buildShotGrid, getEp15Chapter } from "./ep15Data";
import { ArchGravityUpliftSim } from "./Ep15Sims";

const TRANS = 16;

export const Ep15Chapter06: React.FC = () => {
  const ch = getEp15Chapter("ch06");
  const sequenceDurations = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 4);
  const b1Grid = buildShotGrid(sequenceDurations[1], 4);
  const b2Grid = buildShotGrid(sequenceDurations[2], 4);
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
        {/* BEAT 01: Inside the 200m Deep Inspection Tunnels + 3D WebGL Stress-Bend Hydrostatic Field */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b0_gallery",
                startFrame: b0Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_drainage_gallery.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch06-gal1"
                  />
                ),
              },
              {
                id: "ch06_b0_3d_stress",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <Blueprint3DFieldStage
                    mode="stress-bend"
                    eyebrow="HYDROSTATIC LOAD DISTRIBUTION"
                    title="40 MILLION TONS OF HYDROSTATIC PUSH"
                    formula="P = ρ · g · h  →  22 bar at 220 m"
                    metricTag="ARCH COMPRESSION INTO CANYON GRANITE"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch06_b0_spine_base",
                startFrame: b0Grid[2],
                render: () => (
                  <SpatialProgressAnchor
                    title="220-METER MEGA-DAM ANATOMY"
                    axis="depth"
                    milestones={EP15_DAM_SPINE_MILESTONES}
                    activeIndex={4}
                    theme="paper"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
              {
                id: "ch06_b0_canyon_nps",
                startFrame: b0Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep15/broll_09_colorado_canyon_nps.mp4"
                    imageSrc="media/ep15/empty_canyon_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch06-nps"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Arch-Gravity Canyon Compression Simulator */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b1_arch_sim",
                startFrame: b1Grid[0],
                render: () => <ArchGravityUpliftSim mode="arch_thrust" />,
              },
              {
                id: "ch06_b1_depth_arch",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep15/empty_canyon_daylight.jpg"
                    fgCutoutSrc="media/ep15/arch_dam_crest_cutout.png"
                    giantBackText="40M TONS"
                    giantFontSize={310}
                    giantTopPx={185}
                    topEyebrow="UPSTREAM ROMAN ARCH GEOMETRY"
                    topHeadline="WEDGED IN GRANITE"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    lightingMode="daylight"
                    fgWidthPx={770}
                    fgBottomPx={75}
                  />
                ),
              },
              {
                id: "ch06_b1_arch_sim2",
                startFrame: b1Grid[2],
                render: () => <ArchGravityUpliftSim mode="arch_thrust" />,
              },
              {
                id: "ch06_b1_sunlit_arch",
                startFrame: b1Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch06-archphoto"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={directionalMaskSweep()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: The Invisible Vertical Enemy — Hydrostatic Uplift Simulator */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b2_uplift_sim",
                startFrame: b2Grid[0],
                render: () => <ArchGravityUpliftSim mode="uplift_drain" />,
              },
              {
                id: "ch06_b2_gallery_slam",
                startFrame: b2Grid[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/plate_drainage_gallery.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep15-ch06-gal2"
                    />
                    <KineticPhraseSlam
                      eyebrow="22 BAR SEEPAGE BENEATH THE BASE"
                      phrase="HYDROSTATIC UPLIFT"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch06_b2_uplift_sim2",
                startFrame: b2Grid[2],
                render: () => <ArchGravityUpliftSim mode="uplift_drain" />,
              },
              {
                id: "ch06_b2_dam_base",
                startFrame: b2Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/ep15_thumb_hero.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch06-base"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={architecturalSplitPush()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Deep Grout Curtain & 3D CAD Drainage Gallery Cutaway */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b3_3d_cutaway",
                startFrame: b3Grid[0],
                render: () => (
                  <Blueprint3DCutawayStage
                    preset="pressure-vessel"
                    eyebrow="DEEP BEDROCK RELIEF WELLS"
                    title="BLEEDING UPLIFT TO ZERO"
                    labels={[
                      "INJECTED BEDROCK GROUT CURTAIN",
                      "VERTICAL FOUNDATION RELIEF DRAINS",
                      "HOLLOW INTERNAL DRAINAGE GALLERY",
                    ]}
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch06_b3_gallery_pipes",
                startFrame: b3Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_drainage_gallery.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch06-gal3"
                  />
                ),
              },
              {
                id: "ch06_b3_uplift_final",
                startFrame: b3Grid[2],
                render: () => <ArchGravityUpliftSim mode="uplift_drain" />,
              },
              {
                id: "ch06_b3_turbine_hall",
                startFrame: b3Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_francis_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch06-hall"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Documentary Finale — Turning Violent Laws of Fluid Physics to Work in Our Favor */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b4_arch_broll",
                startFrame: b4Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep15/broll_08_canyon_arch_dam.mp4"
                    imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch06-end1"
                  />
                ),
              },
              {
                id: "ch06_b4_skijump_recap",
                startFrame: b4Grid[1],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch06-end2"
                  />
                ),
              },
              {
                id: "ch06_b4_canyon_wm",
                startFrame: b4Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep15/broll_10_canyon_aerial_wm.mp4"
                    imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch06-end3"
                  />
                ),
              },
              {
                id: "ch06_b4_outro_finale",
                startFrame: b4Grid[3],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-out"
                      seed="ep15-ch06-finale"
                    />
                    <KineticPhraseSlam
                      eyebrow="BLUEPRINT EARTH // EP15"
                      phrase="REDIRECTING THE RIVER"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
