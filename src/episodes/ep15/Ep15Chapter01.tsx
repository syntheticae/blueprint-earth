import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  BrollMontageReel,
  CinemaAudioBedV9,
  CircularMagnifierLoupe,
  KineticPhraseSlam,
  MacroPortalZoom,
  MultiAngleShotDirector,
  PrimarySourceProofCard,
  SpatialProgressAnchor,
  SplitScreenEvidence,
  VisualMultiplicationStage,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames, findWordFrame } from "../../lib/autoBeatTimeline";
import {
  EP15_DAM_SPINE_MILESTONES,
  buildShotGrid,
  clampShotStarts,
  getEp15Chapter,
  toLocalWordFrame,
} from "./ep15Data";

const TRANS = 16;

export const Ep15Chapter01: React.FC = () => {
  const ch = getEp15Chapter("ch01");
  const sequenceDurations = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0 = ch.beats[0];
  const b0StartSec = b0.startFrame / 30;
  const b0EndSec = b0.endFrame / 30;
  const b0Grid = buildShotGrid(sequenceDurations[0], 7);
  const rawJune = toLocalWordFrame(findWordFrame(ch.words, "June 1983", b0StartSec, 30, b0Grid[1], b0EndSec), 0, sequenceDurations[0], 0.16);
  const rawPowell = toLocalWordFrame(findWordFrame(ch.words, "Lake Powell", b0StartSec, 30, b0Grid[4], b0EndSec), 0, sequenceDurations[0], 0.58);
  const b0Shots = clampShotStarts([0, rawJune, b0Grid[2], b0Grid[3], rawPowell, b0Grid[5], b0Grid[6]], sequenceDurations[0], 175, 72);

  const b2Grid = buildShotGrid(sequenceDurations[2], 6);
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
        openingSting="audio/sfx/chapter_sting.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: Signature MacroPortalZoom (Cycle-3 Step 2!) + 7 rapid visual cuts in opening 30s */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_macro_open",
                startFrame: b0Shots[0],
                render: () => (
                  <MacroPortalZoom
                    videoSrc="media/ep15/broll_03_hydro_megadam_aerial.mp4"
                    imageSrc="media/ep15/ep15_thumb_hero.jpg"
                    metricBadge="EP15 // GLEN CANYON • 216 M CONCRETE ARCH"
                    headline="THE 6-MILLIMETER CRATER"
                    subline="40 MILLION TONS HELD BACK — NEARLY BROKEN BY A COIN-THICK FLAW"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch01_calcite_loupe",
                startFrame: b0Shots[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep15-ch01-loupe"
                    />
                    <CircularMagnifierLoupe
                      imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                      targetX={0.61}
                      targetY={0.81}
                      loupeX={0.73}
                      loupeY={0.36}
                      loupeRadius={168}
                      zoom={2.7}
                      label="6.5 MM CALCITE DEPOSIT"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_colorado_nps",
                startFrame: b0Shots[2],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep15/broll_09_colorado_canyon_nps.mp4"
                      imageSrc="media/ep15/empty_canyon_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep15-ch01-nps"
                    />
                    <KineticPhraseSlam
                      eyebrow="JUNE 1983 • COLORADO RIVER"
                      phrase="RECORD SNOWMELT"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_spillway_plunge",
                startFrame: b0Shots[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_plunge_pool_skijump.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch01-plunge"
                  />
                ),
              },
              {
                id: "ch01_glen_dam_plate",
                startFrame: b0Shots[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch01-dam"
                  />
                ),
              },
              {
                id: "ch01_crater_tease",
                startFrame: b0Shots[5],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_glen_canyon_crater.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch01-cratertease"
                  />
                ),
              },
              {
                id: "ch01_crest_spine",
                startFrame: b0Shots[6],
                cutAccent: "flash",
                render: () => (
                  <SpatialProgressAnchor
                    title="220-METER MEGA-DAM ANATOMY"
                    axis="depth"
                    milestones={EP15_DAM_SPINE_MILESTONES}
                    activeIndex={0}
                    theme="paper"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: High-velocity 3-clip daylight mega-dam spillway B-roll montage */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <BrollMontageReel
            lightingMode="daylight"
            clips={[
              {
                videoSrc: "media/ep15/broll_02_flips_ski_jump.mp4",
                imageSrc: "media/ep15/ep15_thumb_hero.jpg",
                eyebrow: "INFLOW SURGE",
                stamp: "3,000 M³/S",
              },
              {
                videoSrc: "media/ep15/broll_04_buttress_flood.mp4",
                imageSrc: "media/ep15/plate_plunge_pool_skijump.jpg",
                eyebrow: "SPILLWAY TUNNELS OPEN",
                stamp: "12.5 M BORE",
              },
              {
                videoSrc: "media/ep15/broll_01_dam_spillway_roar.mp4",
                imageSrc: "media/ep15/plate_plunge_pool_skijump.jpg",
                eyebrow: "JUNE 2–6, 1983",
                stamp: "72 HOURS LATER",
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Primary Source Forensic Proof + Glen Canyon 10-Meter Cavern Inspection (6 shots < 6.6s each) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b2_crater_wide",
                startFrame: b2Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_glen_canyon_crater.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch01-crater1"
                  />
                ),
              },
              {
                id: "ch01_b2_usbr_proof",
                startFrame: b2Grid[1],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    sourceName="U.S. BUREAU OF RECLAMATION // DAM SAFETY CH. F-3"
                    dateLabel="JUNE 1983 ARCHIVE"
                    headline="Left Spillway Tunnel Cavitation Failure"
                    quoteLines={[
                      "After 72 hours of flood release, concrete and sandstone ejected from portal.",
                      "Final excavated cavern measured 10.7 m deep, 15 m wide, and 41 m long.",
                      "Initiated by a single 6.5 mm calcite deposit along the concrete floor.",
                    ]}
                    highlightPhrase="10.7 m deep, 15 m wide, and 41 m long"
                    citation="USBR Technical Report PAP-0714 & Falvey (1990)"
                    pointerLabel="1 M REINFORCED CONCRETE GONE"
                    theme="paper"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch01_b2_rebar_split",
                startFrame: b2Grid[2],
                cutAccent: "flash",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep15/plate_glen_canyon_crater.jpg"
                    mediaTag="DEWATERED TUNNEL"
                    mediaMetric="10 M DEEP"
                    evidenceTag="RADIAL FLOODGATES"
                    evidenceHeadline="SHUT FOR INSPECTION"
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
                id: "ch01_b2_crater_slam",
                startFrame: b2Grid[3],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/plate_glen_canyon_crater.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-out"
                      seed="ep15-ch01-crater2"
                    />
                    <KineticPhraseSlam
                      eyebrow="REBAR TWISTED LIKE SPAGHETTI"
                      phrase="41 METERS LONG"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_b2_dam_hero_wide",
                startFrame: b2Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/ep15_thumb_hero.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch01-hero-wide"
                  />
                ),
              },
              {
                id: "ch01_b2_chute_back",
                startFrame: b2Grid[5],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch01-chute2"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Visual Multiplication Scale Amplification (6.5mm bump -> 10.7m cavern) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b3_scale_comp",
                startFrame: b3Grid[0],
                render: () => (
                  <VisualMultiplicationStage
                    mode="silhouette-scale"
                    bgTheme="light"
                    accent={EDITORIAL.signalCrimson}
                    eyebrow="CAVITATION RUNAWAY AMPLIFICATION"
                    metricLabel="TINY MINERAL BUMP VS FINAL CAVERN"
                    punchWord="1,600× DEEPER"
                    leftItem={{ label: "CALCITE DEPOSIT HEIGHT", metric: "6.5 MM", scaleRatio: 0.14 }}
                    rightItem={{ label: "EXCAVATED SANDSTONE CRATER", metric: "10,700 MM", scaleRatio: 1.0 }}
                  />
                ),
              },
              {
                id: "ch01_b3_loupe_detail",
                startFrame: b3Grid[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep15-ch01-bump"
                    />
                    <CircularMagnifierLoupe
                      imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                      targetX={0.61}
                      targetY={0.81}
                      loupeX={0.30}
                      loupeY={0.38}
                      loupeRadius={160}
                      zoom={3.0}
                      label="ELBOW BEND INITIATOR"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_b3_crater_return",
                startFrame: b3Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_glen_canyon_crater.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch01-crater3"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Depth-Layered Blueprint Bridge */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b4_hero_bridge",
                startFrame: b4Grid[0],
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep15/empty_canyon_daylight.jpg"
                    fgCutoutSrc="media/ep15/arch_dam_crest_cutout.png"
                    giantBackText="216 M"
                    giantFontSize={360}
                    giantTopPx={180}
                    topEyebrow="COLD WATER VS SOLID CONCRETE"
                    topHeadline="OPEN THE BLUEPRINT"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    lightingMode="daylight"
                    fgWidthPx={760}
                    fgBottomPx={80}
                  />
                ),
              },
              {
                id: "ch01_b4_thumb_plate",
                startFrame: b4Grid[1],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/ep15_thumb_hero.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch01-end"
                  />
                ),
              },
              {
                id: "ch01_b4_outro_dam",
                startFrame: b4Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch01-end2"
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
