import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  BlueprintUnfoldStage,
  BrollMontageReel,
  KineticMatchCutCard,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  SplitScreenEvidence,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames, findWordFrame } from "../../lib/autoBeatTimeline";
import { buildShotGrid, clampShotStarts, getEp13Chapter, toLocalWordFrame } from "./ep13Data";
import { Ep13AudioBed } from "./Ep13AudioBed";

const TRANS = 16;

export const Ep13Chapter01: React.FC = () => {
  const ch = getEp13Chapter("ch01");
  const sequenceDurations = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);
  const b0 = ch.beats[0];
  const b0StartSec = b0.startFrame / 30;
  const b0EndSec = b0.endFrame / 30;

  // Acoustic word-locked shot cuts inside b0 mathematically clamped to 3.0s..6.2s (ZERO >7.5s holds, ZERO 1.1s blinks!)
  const b0Grid = buildShotGrid(sequenceDurations[0], 6);
  const rawS1 = toLocalWordFrame(findWordFrame(ch.words, "six hundred", b0StartSec, 30, b0Grid[1], b0EndSec), 0, sequenceDurations[0], 0.18);
  const rawS2 = toLocalWordFrame(findWordFrame(ch.words, "underneath", b0StartSec, 30, b0Grid[2], b0EndSec), 0, sequenceDurations[0], 0.35);
  const rawS3 = toLocalWordFrame(findWordFrame(ch.words, "ten", b0StartSec, 30, b0Grid[3], b0EndSec), 0, sequenceDurations[0], 0.52);
  const rawS4 = toLocalWordFrame(findWordFrame(ch.words, "four hundred", b0StartSec, 30, b0Grid[4], b0EndSec), 0, sequenceDurations[0], 0.69);
  const b0Shots = clampShotStarts([0, rawS1, rawS2, rawS3, rawS4, b0Grid[5]], sequenceDurations[0], 186, 105);

  const b2Grid = buildShotGrid(sequenceDurations[2], 4);
  const b3Grid = buildShotGrid(sequenceDurations[3], 3);
  const b4Grid = buildShotGrid(sequenceDurations[4], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: "#142B47", overflow: "hidden" }}>
      <Ep13AudioBed
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        sequenceDurations={sequenceDurations}
        transitionFrames={TRANS}
        transitionTriggers={transitionTriggers}
        openingSting="audio/sfx/chapter_sting.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: Signature BlueprintUnfoldStage (Daylight) + 5 rapid multi-angle visual cuts */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_open_unfold",
                startFrame: b0Shots[0],
                render: () => (
                  <BlueprintUnfoldStage
                    videoSrc="media/ep13/broll_01_shinkansen_fuji.mp4"
                    imageSrc="media/ep13/ep13_thumb_hero.jpg"
                    lightingMode="daylight"
                    code="EP13 // L0 SERIES SCMAGLEV • YAMANASHI"
                    headline="603 KM/H • ZERO WHEELS"
                    subline="FLOATING 10 CM ABOVE CONCRETE AT TURBOPROP SPEED"
                    accent={EDITORIAL.oxidizedBrass}
                    schematicPath="M 180 710 L 1740 710"
                    schematicPaths={[
                      "M 320 620 L 1460 620 C 1560 620 1640 658 1700 688 L 320 688 Z",
                      "M 520 692 L 520 710 M 960 692 L 960 710 M 1400 692 L 1400 710",
                    ]}
                  />
                ),
              },
              {
                id: "ch01_record_card",
                startFrame: b0Shots[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="APRIL 21, 2015 • GUINNESS WORLD RECORD"
                    headline="603 KM/H"
                    subline="FASTER THAN A COMMERCIAL TURBOPROP AIRLINER"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch01_belly_broll",
                startFrame: b0Shots[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_02_bullet_snow_alps.mp4"
                      imageSrc="media/ep13/empty_viaduct_blue_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch01-b0s2"
                    />
                    <KineticPhraseSlam
                      eyebrow="ZERO PHYSICAL CONTACT"
                      phrase="NO WHEELS. NO AXLES."
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_10cm_hero",
                startFrame: b0Shots[3],
                cutAccent: "flash",
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep13/empty_fuji_dawn_horizon.jpg"
                    fgCutoutSrc="media/ep13/maglev_nose_cutout.png"
                    giantBackText="10 CM"
                    giantFontSize={410}
                    giantTopPx={160}
                    topEyebrow="FRICTIONLESS AIR GAP"
                    topHeadline="PURE DAYLIGHT AIR"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    lightingMode="daylight"
                    fgLeftPx={-40}
                    fgWidthPx={1580}
                    fgBottomPx={145}
                  />
                ),
              },
              {
                id: "ch01_400tons_split",
                startFrame: b0Shots[4],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep13/ep13_thumb_hero.jpg"
                    mediaVideoSrc="media/ep13/broll_01_shinkansen_fuji.mp4"
                    mediaTag="YAMANASHI TEST TRACK"
                    mediaMetric="603 KM/H"
                    evidenceTag="HOVERING MASS"
                    evidenceHeadline="400 TONS IN AIR"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={72}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep13/ep13_thumb_hero.jpg")}
                        style={{ width: "100%", height: "100%", objectFit: "cover", border: "2px solid rgba(244,241,234,0.28)" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch01_duckbill_close",
                startFrame: b0Shots[5],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/tour_l0_duckbill_nose.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch01-b0s5"
                    />
                    <KineticPhraseSlam
                      eyebrow="L0 SERIES LEAD CAR"
                      phrase="REINVENTING RAIL"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: High-velocity daylight B-roll montage */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <BrollMontageReel
            lightingMode="daylight"
            clips={[
              {
                videoSrc: "media/ep13/broll_02_bullet_snow_alps.mp4",
                imageSrc: "media/ep13/plate_shinkansen_rail_sunlit.jpg",
                eyebrow: "CONVENTIONAL SHINKANSEN",
                stamp: "320 KM/H ON STEEL",
                preset: "dolly-in",
              },
              {
                videoSrc: "media/ep13/broll_07_mountain_rail_daylight.mp4",
                imageSrc: "media/ep13/empty_viaduct_blue_sky.jpg",
                eyebrow: "THE CORE QUESTION",
                stamp: "WHY ABANDON RAILS?",
                preset: "pan-right",
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Why steel wheels hit an unforgiving 350 km/h physical wall (4 crisp <= 4.7s shots!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_steel_rail",
                startFrame: b2Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/plate_shinkansen_rail_sunlit.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch01-rail"
                    />
                    <KineticPhraseSlam
                      eyebrow="WHEEL-ON-RAIL LIMIT"
                      phrase="350 KM/H WALL"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_wall_card",
                startFrame: b2Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="ABOVE 350 KM/H"
                    headline="ARCING & WEAR"
                    subline="OVERHEAD PANTOGRAPHS SPARK • TRACK VIBRATIONS SPIKE"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch01_arc_split",
                startFrame: b2Grid[2],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep13/plate_shinkansen_rail_sunlit.jpg"
                    mediaVideoSrc="media/ep13/broll_02_bullet_snow_alps.mp4"
                    mediaTag="HIGH-SPEED CATENARY"
                    mediaMetric="ELECTRICAL ARC"
                    evidenceTag="MECHANICAL FATIGUE"
                    evidenceHeadline="EXPONENTIAL WEAR"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={64}
                    accent={EDITORIAL.signalCrimson}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep13/plate_shinkansen_rail_sunlit.jpg")}
                        style={{ width: "100%", height: "100%", objectFit: "cover", border: "2px solid rgba(14,42,77,0.28)" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch01_viaduct_clean",
                startFrame: b2Grid[3],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/empty_viaduct_blue_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-right"
                      seed="ep13-ch01-viaduct"
                    />
                    <KineticPhraseSlam
                      eyebrow="THE ONLY ESCAPE"
                      phrase="DELETE CONTACT"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Stakes — turning the whole railway into a floating magnetic machine (3 shots <= 4.5s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_stakes_fuji",
                startFrame: b3Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_01_shinkansen_fuji.mp4"
                      imageSrc="media/ep13/ep13_thumb_hero.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch01-s4a"
                    />
                    <KineticPhraseSlam
                      eyebrow="DAILY SERVICE TARGET"
                      phrase="505 KM/H CRUISE"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_stakes_paper",
                startFrame: b3Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="SUPERCONDUCTING RAIL"
                    headline="ZERO CONTACT"
                    subline="THE ENTIRE GUIDEWAY BECOMES THE MACHINE"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
              {
                id: "ch01_stakes_coils",
                startFrame: b3Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/tour_figure8_guideway_wall.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-left"
                      seed="ep13-ch01-s4c"
                    />
                    <KineticPhraseSlam
                      eyebrow="GUIDEWAY SIDEWALL COILS"
                      phrase="FLOATING ON PHYSICS"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Bridge into the 4 engineering pillars (2 shots <= 5.5s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_bridge_alps",
                startFrame: b4Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/plate_tunnel_portal_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch01-b5a"
                    />
                    <KineticPhraseSlam
                      eyebrow="EARTHQUAKES & GRANITE"
                      phrase="NO SONIC BOOM"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_bridge_hero",
                startFrame: b4Grid[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/ep13_thumb_hero.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-out"
                      seed="ep13-ch01-b5b"
                    />
                    <KineticPhraseSlam
                      eyebrow="BLUEPRINT EARTH • EPISODE 13"
                      phrase="OPEN THE BLUEPRINT"
                      accent={EDITORIAL.oxidizedBrass}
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
