import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  AnnotatedCutawayOverlay,
  GuidedCameraTour,
  KineticMatchCutCard,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  SplitScreenEvidence,
  architecturalSplitPush,
  blueprintFoldReveal,
  directionalMaskSweep,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames, findWordFrame } from "../../lib/autoBeatTimeline";
import { buildShotGrid, clampShotStarts, getEp14Chapter, splitBeatAtSubMid, toLocalWordFrame } from "./ep14Data";
import { Ep14AudioBed } from "./Ep14AudioBed";
import { VitrifiedBoreholeGlassSim } from "./Ep14Sims";

const TRANS = 16;

export const Ep14Chapter04: React.FC = () => {
  const ch = getEp14Chapter("ch04");
  const beats = splitBeatAtSubMid(ch.beats, 3, 0.48);
  const sequenceDurations = computeTransitionDurations(beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 4);
  const b1Grid = buildShotGrid(sequenceDurations[1], 3);
  const b2Grid = buildShotGrid(sequenceDurations[2], 3);
  const b3aGrid = buildShotGrid(sequenceDurations[3], 2);
  const b3bGrid = buildShotGrid(sequenceDurations[4], 3);

  const b0StartSec = beats[0].startFrame / 30;
  const b0EndSec = beats[0].endFrame / 30;
  const raw500 = toLocalWordFrame(findWordFrame(ch.words, "five hundred", b0StartSec, 30, b0Grid[1], b0EndSec), 0, sequenceDurations[0], 0.34);
  const rawAsh = toLocalWordFrame(findWordFrame(ch.words, "rock dust", b0StartSec, 30, b0Grid[3], b0EndSec), 0, sequenceDurations[0], 0.76);
  const b0Shots = clampShotStarts([0, raw500, b0Grid[2], rawAsh], sequenceDurations[0], 186, 105);

  return (
    <AbsoluteFill style={{ backgroundColor: "#142B47", overflow: "hidden" }}>
      <Ep14AudioBed
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        sequenceDurations={sequenceDurations}
        transitionFrames={TRANS}
        transitionTriggers={transitionTriggers}
      />

      <TransitionSeries>
        {/* BEAT 01: 500 MPa crushing rock squeeze & rock dust challenge (4 shots <= 6.2s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b0_magma",
                startFrame: b0Shots[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_04_volcano_magma_fissure.mp4"
                      imageSrc="media/ep14/empty_granite_canyon_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch04-b0s0"
                    />
                    <KineticPhraseSlam
                      eyebrow="CHAPTER 04 • SURVIVING 20 KM"
                      phrase="TWO BRUTAL CHALLENGES"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch04_b0_500mpa_card",
                startFrame: b0Shots[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="CRUSTAL OVERBURDEN PRESSURE"
                    headline="500 MPA"
                    subline="5,000× ATMOSPHERIC PRESSURE SQUEEZING INWARD"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch04_b0_squeeze_split",
                startFrame: b0Shots[2],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep14/empty_granite_canyon_daylight.jpg"
                    mediaVideoSrc="media/ep14/broll_03_iceland_basalt_crust.mp4"
                    mediaTag="20 KM GRANITE WEIGHT"
                    mediaMetric="5,000 ATM"
                    evidenceTag="BOREHOLE WALL"
                    evidenceHeadline="CRUSH RISK"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={58}
                    accent={EDITORIAL.signalCrimson}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep14/vitrified_granite_specimen_cutout.png")}
                        style={{ maxWidth: "86%", maxHeight: "86%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch04_b0_ash_question",
                startFrame: b0Shots[3],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/empty_granite_canyon_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-right"
                      seed="ep14-ch04-b0s3"
                    />
                    <KineticPhraseSlam
                      eyebrow="THOUSANDS OF TONS"
                      phrase="WHERE DOES THE ASH GO?"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={architecturalSplitPush()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: VitrifiedBoreholeGlassSim + Obsidian Glass Shell Reveal (3 shots <= 6.0s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b1_sim_glass",
                startFrame: b1Grid[0],
                render: () => (
                  <AnnotatedCutawayOverlay
                    imageSrc="media/ep14/tour_vitrified_granite_core.jpg"
                    eyebrow="RADIANT RIM SIDE-EFFECT"
                    headline="SELF-VITRIFYING OBSIDIAN WALL"
                    lightingMode="daylight"
                    diagramBackdrop
                    accent="#38BDF8"
                  >
                    <VitrifiedBoreholeGlassSim width={1160} height={450} mode="obsidian_wall" />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "ch04_b1_obsidian_card",
                startFrame: b1Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="MELTS & FREEZES INSTANTLY"
                    headline="OBSIDIAN ARMOR"
                    subline="SMOOTH IMPERMEABLE GLASS LINER SEALED IN PLACE"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
              {
                id: "ch04_b1_core_plate",
                startFrame: b1Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_vitrified_granite_core.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch04-b1c"
                    />
                    <KineticPhraseSlam
                      eyebrow="VAPORIZED CENTER • FROZEN RIM"
                      phrase="GLASS-LINED GRANITE"
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Guided 3-stop macro tour over split vitrified granite rock core (~4.2s/stop!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <GuidedCameraTour
            imageSrc="media/ep14/tour_vitrified_granite_core.jpg"
            lightingMode="daylight"
            stops={[
              {
                startFrame: b2Grid[0],
                focusX: 960,
                focusY: 540,
                zoom: 1.06,
                eyebrow: "VITRIFIED GRANITE CORE",
                metric: "ZERO STEEL CASING",
                accent: "#38BDF8",
              },
              {
                startFrame: b2Grid[1],
                focusX: 980,
                focusY: 510,
                zoom: 1.54,
                eyebrow: "GLOSSY BLACK OBSIDIAN CHANNEL",
                metric: "NO WET CEMENT NEEDED",
                accent: EDITORIAL.oxidizedBrass,
              },
              {
                startFrame: b2Grid[2],
                focusX: 1240,
                focusY: 580,
                zoom: 1.38,
                eyebrow: "SURVIVES 500°C HEAT",
                metric: "SEALS AS IT DESCENDS",
                accent: "#38BDF8",
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={directionalMaskSweep()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04A: High-pressure N2/Argon Purge Gas Cooling & Upward Ash Exhaust (2 shots <= 6.2s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b3a_purge_sim",
                startFrame: b3aGrid[0],
                render: () => (
                  <AnnotatedCutawayOverlay
                    imageSrc="media/ep14/plate_waveguide_corrugated_macro.jpg"
                    eyebrow="PRESSURIZED N2 / ARGON LOOP"
                    headline="BLASTING VAPORIZED ASH UPWARD"
                    lightingMode="daylight"
                    diagramBackdrop
                    accent="#38BDF8"
                  >
                    <VitrifiedBoreholeGlassSim width={1160} height={450} mode="purge_loop" />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "ch04_b3a_split_guide",
                startFrame: b3aGrid[1],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep14/plate_waveguide_corrugated_macro.jpg"
                    mediaTag="CENTER WAVEGUIDE"
                    mediaMetric="COOLED BY N2 GAS"
                    evidenceTag="OUTER ANNULUS"
                    evidenceHeadline="ASH TO SURFACE"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={58}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep14/corrugated_waveguide_miter_cutout.png")}
                        style={{ maxWidth: "82%", maxHeight: "82%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04B: Smart Hybrid Strategy — 0-5 km fast rotary -> 20 km gyrotron (3 shots <= 4.3s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b3b_shallow_rig",
                startFrame: b3bGrid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_drilling_rig_floor.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch04-b3ba"
                    />
                    <KineticPhraseSlam
                      eyebrow="FIRST 3–5 KILOMETERS"
                      phrase="FAST CHEAP ROTARY"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch04_b3b_gyrotron_takeover",
                startFrame: b3bGrid[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_gyrotron_cleanroom_lab.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-left"
                      seed="ep14-ch04-b3bb"
                    />
                    <KineticPhraseSlam
                      eyebrow="BASEMENT GRANITE BELOW"
                      phrase="GYROTRON TAKES OVER"
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch04_b3b_hybrid_card",
                startFrame: b3bGrid[2],
                cutAccent: "punch",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="OPTIMAL ENGINEERING"
                    headline="HYBRID RIG"
                    subline="STEEL TOP SECTION • 1 MW BEAM TO 20 KM"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
    </AbsoluteFill>
  );
};
