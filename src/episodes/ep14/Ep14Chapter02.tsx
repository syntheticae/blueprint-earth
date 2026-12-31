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
  directionalMaskSweep,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames, findWordFrame } from "../../lib/autoBeatTimeline";
import { buildShotGrid, clampShotStarts, getEp14Chapter, splitBeatAtSubMid, toLocalWordFrame } from "./ep14Data";
import { Ep14AudioBed } from "./Ep14AudioBed";
import { DrillBitMeltVsGyrotronSim } from "./Ep14Sims";
import { Ep14WorkbenchDissection } from "./Ep14WorkbenchDissection";

const TRANS = 16;

export const Ep14Chapter02: React.FC = () => {
  const ch = getEp14Chapter("ch02");
  const beats = splitBeatAtSubMid(ch.beats, 2, 0.48);
  const sequenceDurations = computeTransitionDurations(beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 5);
  const b1Grid = buildShotGrid(sequenceDurations[1], 4);
  const b2aGrid = buildShotGrid(sequenceDurations[2], 3);
  const b2bGrid = buildShotGrid(sequenceDurations[3], 3);
  const b3Grid = buildShotGrid(sequenceDurations[4], 2);

  const b0StartSec = beats[0].startFrame / 30;
  const b0EndSec = beats[0].endFrame / 30;
  const rawNinetyNine = toLocalWordFrame(
    findWordFrame(ch.words, "ninety-nine", b0StartSec, 30, b0Grid[2], b0EndSec),
    0,
    sequenceDurations[0],
    0.46,
  );
  const b0Shots = clampShotStarts([0, b0Grid[1], rawNinetyNine, b0Grid[3], b0Grid[4]], sequenceDurations[0], 186, 100);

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
        {/* BEAT 01: Why Iceland is an anomaly vs 99% thick crystalline granite (5 shots <= 5.5s each!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b0_iceland",
                startFrame: b0Shots[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_02_iceland_fumarole_aerial.mp4"
                      imageSrc="media/ep14/empty_iceland_geothermal_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch02-b0s0"
                    />
                    <KineticPhraseSlam
                      eyebrow="CHAPTER 02 • THE GRANITE BARRIER"
                      phrase="ICELAND'S CHEAT CODE"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch02_b0_rift_split",
                startFrame: b0Shots[1],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep14/empty_iceland_geothermal_sky.jpg"
                    mediaVideoSrc="media/ep14/broll_04_volcano_magma_fissure.mp4"
                    mediaTag="VOLCANIC RIFT ZONES"
                    mediaMetric="2 KM MAGMA"
                    evidenceTag="CONTINENTAL CRUST"
                    evidenceHeadline="10–20 KM GRANITE"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={58}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep14/empty_granite_canyon_daylight.jpg")}
                        style={{ width: "100%", height: "100%", objectFit: "cover", border: "2px solid rgba(14,42,77,0.28)" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch02_b0_99pct_card",
                startFrame: b0Shots[2],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="EARTH'S LAND SURFACE"
                    headline="99% GRANITE"
                    subline="NO SHALLOW VOLCANIC RIFTS UNDER MOST CITIES"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch02_b0_basalt_aerial",
                startFrame: b0Shots[3],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_03_iceland_basalt_crust.mp4"
                      imageSrc="media/ep14/empty_granite_canyon_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-right"
                      seed="ep14-ch02-b0s3"
                    />
                    <KineticPhraseSlam
                      eyebrow="CRYSTALLINE BASEMENT ROCK"
                      phrase="HARDER THAN STEEL"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch02_b0_target_depth",
                startFrame: b0Shots[4],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/plate_geothermal_plant_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch02-b0s4"
                    />
                    <KineticPhraseSlam
                      eyebrow="TARGET BASELOAD DEPTH"
                      phrase="20 KM • 500°C"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={architecturalSplitPush()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Guided 4-stop daylight camera tour across sunlit drilling rig floor (~5.4s/stop!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <GuidedCameraTour
            imageSrc="media/ep14/tour_drilling_rig_floor.jpg"
            lightingMode="daylight"
            stops={[
              {
                startFrame: b1Grid[0],
                focusX: 960,
                focusY: 540,
                zoom: 1.06,
                eyebrow: "ROTARY DRILLING FLOOR",
                metric: "MECHANICAL WALL",
                accent: EDITORIAL.signalCrimson,
              },
              {
                startFrame: b1Grid[1],
                focusX: 620,
                focusY: 420,
                zoom: 1.48,
                eyebrow: "STACKED STEEL DRILL STRING",
                metric: "10,000 M OF PIPE",
                accent: EDITORIAL.oxidizedBrass,
              },
              {
                startFrame: b1Grid[2],
                focusX: 960,
                focusY: 660,
                zoom: 1.54,
                eyebrow: "ROTARY TABLE & SWIVEL",
                metric: "$100K DIAMOND BIT",
                accent: EDITORIAL.signalCrimson,
              },
              {
                startFrame: b1Grid[3],
                focusX: 1180,
                focusY: 480,
                zoom: 1.32,
                eyebrow: "EVERY WORN BIT SWAP",
                metric: "48-HOUR PIPE TRIP",
                accent: EDITORIAL.signalCrimson,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03A: DrillBitMeltVsGyrotronSim + 200°C Card + Workbench #1 (PDC Diamond Bit Dissection!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b2a_sim",
                startFrame: b2aGrid[0],
                render: () => (
                  <AnnotatedCutawayOverlay
                    imageSrc="media/ep14/tour_drilling_rig_floor.jpg"
                    eyebrow="DOWNHOLE FAILURE PHYSICS"
                    headline="WHY SPINNING METAL MELTS"
                    lightingMode="daylight"
                    diagramBackdrop
                    accent={EDITORIAL.signalCrimson}
                  >
                    <DrillBitMeltVsGyrotronSim width={1160} height={450} mode="rotary_fail" />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "ch02_b2a_200c_card",
                startFrame: b2aGrid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="DOWNHOLE THERMAL WALL"
                    headline="200°C"
                    subline="RUBBER SEALS MELT • MUD-MOTOR SENSORS FRY"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch02_b2a_workbench_bit",
                startFrame: b2aGrid[2],
                cutAccent: "punch",
                render: () => (
                  <Ep14WorkbenchDissection
                    eyebrow="SPECIMEN 01 • ROTARY FAILURE"
                    title="PDC DIAMOND BIT"
                    cutoutSrc="media/ep14/pdc_diamond_drill_bit_cutout.png"
                    cutoutWidthPx={620}
                    cutoutCenterX={960}
                    cutoutCenterY={570}
                    pins={[
                      {
                        x: 735,
                        y: 445,
                        label: "SYNTHETIC DIAMOND",
                        sublabel: "$100K CUTTERS CHIP ON GRANITE",
                        align: "left",
                        startFrame: 10,
                        accent: EDITORIAL.signalCrimson,
                      },
                      {
                        x: 745,
                        y: 660,
                        label: "TUNGSTEN MATRIX",
                        sublabel: "SEIZES IN PLASTIC ROCK >200°C",
                        align: "left",
                        startFrame: 34,
                        accent: EDITORIAL.blueprintNavy,
                      },
                      {
                        x: 1185,
                        y: 500,
                        label: "THREADED DRILL COLLAR",
                        sublabel: "10 KM PIPE HAUL = 48H LOST",
                        align: "right",
                        startFrame: 56,
                        accent: EDITORIAL.oxidizedBrass,
                      },
                    ]}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={directionalMaskSweep()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03B: Kola 1989 180°C defeat -> Full Side-by-Side Rotary vs Gyrotron Sim (3 shots <= 5.2s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b2b_kola1989",
                startFrame: b2bGrid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/plate_kola_hatch_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch02-kola89"
                    />
                    <KineticPhraseSlam
                      eyebrow="KOLA SUPERDEEP • 1989"
                      phrase="DEFEATED AT 180°C"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch02_b2b_sim_compare",
                startFrame: b2bGrid[1],
                cutAccent: "punch",
                render: () => (
                  <AnnotatedCutawayOverlay
                    imageSrc="media/ep14/empty_granite_canyon_daylight.jpg"
                    eyebrow="ROTARY VS NON-CONTACT BEAM"
                    headline="BREAKING THE 12.2 KM WALL"
                    lightingMode="daylight"
                    diagramBackdrop
                    accent={EDITORIAL.oxidizedBrass}
                  >
                    <DrillBitMeltVsGyrotronSim width={1160} height={450} mode="side_by_side" />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "ch02_b2b_plastic_split",
                startFrame: b2bGrid[2],
                cutAccent: "flash",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep14/plate_kola_hatch_daylight.jpg"
                    mediaVideoSrc="media/ep14/broll_04_volcano_magma_fissure.mp4"
                    mediaTag="500°C CRUST"
                    mediaMetric="PLASTIC GRANITE"
                    evidenceTag="SPINNING METAL"
                    evidenceHeadline="HOPELESS"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={54}
                    accent={EDITORIAL.signalCrimson}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep14/kola_wellhead_cap_cutout.png")}
                        style={{ maxWidth: "78%", maxHeight: "78%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Hardware bridge — evaporate rock from a safe distance (2 shots <= 4.1s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b3_lab",
                startFrame: b3Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_gyrotron_cleanroom_lab.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch02-b3a"
                    />
                    <KineticPhraseSlam
                      eyebrow="SAFE DISTANCE DRILLING"
                      phrase="EVAPORATE THE ROCK"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch02_b3_card",
                startFrame: b3Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="NEXT CHAPTER • FUSION BEAM"
                    headline="ZERO CONTACT"
                    subline="DELETE THE DRILL BIT COMPLETELY"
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
