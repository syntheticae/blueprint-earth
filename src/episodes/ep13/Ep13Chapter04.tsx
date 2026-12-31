import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  AnnotatedCutawayOverlay,
  BrollMontageReel,
  KineticMatchCutCard,
  KineticPhraseSlam,
  LinearSyncMotorSim,
  MultiAngleShotDirector,
  SplitScreenEvidence,
  VisualMetaphorStage,
  architecturalSplitPush,
  directionalMaskSweep,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames, findWordFrame } from "../../lib/autoBeatTimeline";
import { buildShotGrid, clampShotStarts, getEp13Chapter, splitBeatAtSubMid, toLocalWordFrame } from "./ep13Data";
import { Ep13AudioBed } from "./Ep13AudioBed";

const TRANS = 16;

export const Ep13Chapter04: React.FC = () => {
  const ch = getEp13Chapter("ch04");
  const beats = splitBeatAtSubMid(ch.beats, 2, 0.5);
  const sequenceDurations = computeTransitionDurations(beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b1Grid = buildShotGrid(sequenceDurations[1], 4);
  const b2Grid = buildShotGrid(sequenceDurations[2], 2);
  const b3Grid = buildShotGrid(sequenceDurations[3], 3);
  const b4Grid = buildShotGrid(sequenceDurations[4], 4);

  const b1StartSec = beats[1].startFrame / 30;
  const b1EndSec = beats[1].endFrame / 30;
  const rawWave = toLocalWordFrame(findWordFrame(ch.words, "traveling", b1StartSec, 30, b1Grid[2], b1EndSec), 0, sequenceDurations[1], 0.50);
  const b1Shots = clampShotStarts([0, b1Grid[1], rawWave, b1Grid[3]], sequenceDurations[1], 170, 95);

  const b4StartSec = beats[4].startFrame / 30;
  const b4EndSec = beats[4].endFrame / 30;
  const rawTen = toLocalWordFrame(findWordFrame(ch.words, "ten full times", b4StartSec, 30, b4Grid[1], b4EndSec), 0, sequenceDurations[4], 0.34);
  const b4Shots = clampShotStarts([0, rawTen, b4Grid[2], b4Grid[3]], sequenceDurations[4], 170, 95);

  return (
    <AbsoluteFill style={{ backgroundColor: "#142B47", overflow: "hidden" }}>
      <Ep13AudioBed
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        sequenceDurations={sequenceDurations}
        transitionFrames={TRANS}
        transitionTriggers={transitionTriggers}
      />

      <TransitionSeries>
        {/* BEAT 01: High-velocity daylight montage — how do you accelerate without wheels? (4 clips ~4.4s each!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <BrollMontageReel
            lightingMode="daylight"
            clips={[
              {
                videoSrc: "media/ep13/broll_01_shinkansen_fuji.mp4",
                imageSrc: "media/ep13/ep13_thumb_hero.jpg",
                eyebrow: "CHAPTER 04 • LINEAR PROPULSION",
                stamp: "NO SPINNING WHEELS",
                preset: "dolly-in",
              },
              {
                videoSrc: "media/ep13/broll_04_power_grid_daylight.mp4",
                imageSrc: "media/ep13/empty_viaduct_blue_sky.jpg",
                eyebrow: "TRACKSIDE POWER GRID",
                stamp: "UNROLL THE MOTOR",
                preset: "pan-right",
              },
              {
                videoSrc: "media/ep13/broll_02_bullet_snow_alps.mp4",
                imageSrc: "media/ep13/tour_figure8_guideway_wall.jpg",
                eyebrow: "400 TONS TO 600 KM/H",
                stamp: "ZERO MECHANICAL GRIP",
                preset: "dolly-in",
              },
              {
                videoSrc: "media/ep13/broll_05_grid_pylon_blue.mp4",
                imageSrc: "media/ep13/empty_viaduct_blue_sky.jpg",
                eyebrow: "PRECISION INVERTERS",
                stamp: "TRACK IS THE MOTOR",
                preset: "pan-left",
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={architecturalSplitPush()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: LinearSyncMotorSim + Traveling Wave Breakdown (4 crisp <= 5.5s angles!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_sim_main",
                startFrame: b1Shots[0],
                render: () => (
                  <AnnotatedCutawayOverlay
                    imageSrc="media/ep13/empty_viaduct_blue_sky.jpg"
                    eyebrow="LINEAR SYNCHRONOUS MOTOR"
                    headline="POWERED PROPULSION STATOR"
                    lightingMode="daylight"
                    diagramBackdrop
                    accent={EDITORIAL.oxidizedBrass}
                  >
                    <LinearSyncMotorSim width={1160} height={450} showTakeoff />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "ch04_wave_card",
                startFrame: b1Shots[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="TRACKSIDE INVERTER SUBSTATIONS"
                    headline="N ⇄ S WAVE"
                    subline="WALL COILS RAPIDLY FLIP POLARITY AT 600 KM/H"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
              {
                id: "ch04_split_stator",
                startFrame: b1Shots[2],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep13/empty_viaduct_blue_sky.jpg"
                    mediaVideoSrc="media/ep13/broll_04_power_grid_daylight.mp4"
                    mediaTag="HIGH-VOLTAGE FEEDER"
                    mediaMetric="INVERTER SYNC"
                    evidenceTag="TRAVELING STATOR"
                    evidenceHeadline="603 KM/H CREST"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={64}
                    evidenceContent={<LinearSyncMotorSim width={780} height={360} showTakeoff={false} />}
                  />
                ),
              },
              {
                id: "ch04_wall_coils",
                startFrame: b1Shots[3],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/tour_figure8_guideway_wall.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch04-wall"
                    />
                    <KineticPhraseSlam
                      eyebrow="DUAL-LAYER GUIDEWAY"
                      phrase="PROPULSION BEHIND LIFT"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03A: Pull Ahead + Push Behind — Magnetic Surfer (2 crisp <= 5.9s shots!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_surfer_split",
                startFrame: b2Grid[0],
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep13/ep13_thumb_hero.jpg"
                    mediaVideoSrc="media/ep13/broll_01_shinkansen_fuji.mp4"
                    mediaTag="L0 SUPERCONDUCTING TRAIN"
                    mediaMetric="400 TONS"
                    evidenceTag="SYNCHRONOUS THRUST"
                    evidenceHeadline="PULL & PUSH"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={78}
                    evidenceContent={<LinearSyncMotorSim width={780} height={360} showTakeoff={false} />}
                  />
                ),
              },
              {
                id: "ch04_surfer_card",
                startFrame: b2Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="CONTINUOUS THRUST"
                    headline="MAGNETIC SURFER"
                    subline="RIDING AN INVISIBLE ELECTROMAGNETIC WAVE"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03B: Active Block Switching — zero wasted track electricity across 286 km (3 crisp <= 4.8s shots!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_block_power",
                startFrame: b3Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_05_grid_pylon_blue.mp4"
                      imageSrc="media/ep13/empty_viaduct_blue_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch04-block"
                    />
                    <KineticPhraseSlam
                      eyebrow="SMART SECTION SWITCHING"
                      phrase="ACTIVE BLOCK ONLY"
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch04_286km_card",
                startFrame: b3Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="CHUO SHINKANSEN EFFICIENCY"
                    headline="286 KM"
                    subline="ONLY THE SHORT TRAIN SECTION DRAWS PROPULSION POWER"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
              {
                id: "ch04_corridor_glide",
                startFrame: b3Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/empty_viaduct_blue_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-right"
                      seed="ep13-ch04-block-c"
                    />
                    <KineticPhraseSlam
                      eyebrow="ZERO IDLE LINE LOSS"
                      phrase="SECTION BY SECTION"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={directionalMaskSweep()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Shanghai German EMS (10 mm) vs Japan SCMaglev (100 mm = 10x Seismic Clearance!) (4 shots <= 5.5s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_gap_metaphor",
                startFrame: b4Shots[0],
                render: () => (
                  <VisualMetaphorStage
                    bgImageSrc="media/ep13/empty_viaduct_blue_sky.jpg"
                    lightingMode="daylight"
                    eyebrow="ELECTROMAGNETIC VS SUPERCONDUCTING"
                    headline="AIR GAP CLEARANCE"
                    relationBadge="10× WIDER GAP"
                    mode="scale-tower"
                    phase2Frame={62}
                    leftObject={{
                      label: "SHANGHAI GERMAN EMS",
                      metric: "10 MM",
                      scaleRatio: 0.14,
                    }}
                    rightObject={{
                      label: "JAPAN L0 SCMAGLEV",
                      metric: "100 MM",
                      scaleRatio: 1.0,
                    }}
                  />
                ),
              },
              {
                id: "ch04_10x_card",
                startFrame: b4Shots[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="RING OF FIRE REQUIREMENT"
                    headline="10× CLEARANCE"
                    subline="100 MM GAP SURVIVES SEISMIC GUIDEWAY FLEX"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch04_seismic_split",
                startFrame: b4Shots[2],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep13/ep13_thumb_hero.jpg"
                    mediaVideoSrc="media/ep13/broll_07_mountain_rail_daylight.mp4"
                    mediaTag="MOUNTAIN VIADUCT"
                    mediaMetric="SEISMIC RATED"
                    evidenceTag="EARTHQUAKE-ACTIVE JAPAN"
                    evidenceHeadline="10.0 CM SAFETY GAP"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={60}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep13/ep13_thumb_hero.jpg")}
                        style={{ width: "100%", height: "100%", objectFit: "cover", border: "2px solid rgba(14,42,77,0.28)" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch04_fuji_outro",
                startFrame: b4Shots[3],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/empty_fuji_dawn_horizon.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch04-end"
                    />
                    <KineticPhraseSlam
                      eyebrow="FRICTION DEFEATED"
                      phrase="ONE ENEMY REMAINS"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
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
