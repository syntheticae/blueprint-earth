import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  BrollMontageReel,
  KineticMatchCutCard,
  KineticPhraseSlam,
  LiveFootageKineticSlam,
  MultiAngleShotDirector,
  SplitScreenEvidence,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames, findWordFrame } from "../../lib/autoBeatTimeline";
import { buildShotGrid, clampShotStarts, getEp14Chapter, toLocalWordFrame } from "./ep14Data";
import { Ep14AudioBed } from "./Ep14AudioBed";

const TRANS = 16;

export const Ep14Chapter01: React.FC = () => {
  const ch = getEp14Chapter("ch01");
  const sequenceDurations = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0 = ch.beats[0];
  const b0StartSec = b0.startFrame / 30;
  const b0EndSec = b0.endFrame / 30;
  const b0Grid = buildShotGrid(sequenceDurations[0], 5);
  const rawKola = toLocalWordFrame(findWordFrame(ch.words, "deepest hole", b0StartSec, 30, b0Grid[2], b0EndSec), 0, sequenceDurations[0], 0.38);
  const rawTwelve = toLocalWordFrame(findWordFrame(ch.words, "twelve point two", b0StartSec, 30, b0Grid[3], b0EndSec), 0, sequenceDurations[0], 0.62);
  const b0Shots = clampShotStarts([0, b0Grid[1], rawKola, rawTwelve, b0Grid[4]], sequenceDurations[0], 186, 100);

  const b2Grid = buildShotGrid(sequenceDurations[2], 3);
  const b3Grid = buildShotGrid(sequenceDurations[3], 4);
  const b4Grid = buildShotGrid(sequenceDurations[4], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: "#142B47", overflow: "hidden" }}>
      <Ep14AudioBed
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        sequenceDurations={sequenceDurations}
        transitionFrames={TRANS}
        transitionTriggers={transitionTriggers}
        openingSting="audio/sfx/chapter_sting.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: Signature LiveFootageKineticSlam (Daylight) + 4 crisp multi-angle visual cuts (<= 6.2s each!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_open_slam",
                startFrame: b0Shots[0],
                render: () => (
                  <LiveFootageKineticSlam
                    videoSrc="media/ep14/broll_01_geothermal_reykjanes_steam.mp4"
                    imageSrc="media/ep14/ep14_thumb_hero.jpg"
                    lightingMode="daylight"
                    eyebrow="EP14 // DEEP GEOTHERMAL • 1 MW GYROTRON"
                    lines={["VAPORIZING", "20 KM OF ROCK"]}
                    subline="NO DRILL BITS • 500°C PLANETARY HEAT"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch01_space_vs_crust",
                startFrame: b0Shots[1],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep14/empty_iceland_geothermal_sky.jpg"
                    mediaVideoSrc="media/ep14/broll_10_earth_crust_iss_pd.mp4"
                    mediaTag="INTERSTELLAR REACH"
                    mediaMetric="24 BILLION KM"
                    evidenceTag="EARTH'S CRUST BARRIER"
                    evidenceHeadline="12.2 KM MAX"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={58}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep14/kola_wellhead_cap_cutout.png")}
                        style={{ maxWidth: "82%", maxHeight: "82%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch01_kola_hatch",
                startFrame: b0Shots[2],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/plate_kola_hatch_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch01-kola"
                    />
                    <KineticPhraseSlam
                      eyebrow="1970–1989 • ARCTIC RUSSIA"
                      phrase="KOLA SUPERDEEP"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_12km_hero",
                startFrame: b0Shots[3],
                cutAccent: "punch",
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep14/empty_granite_canyon_daylight.jpg"
                    fgCutoutSrc="media/ep14/kola_wellhead_cap_cutout.png"
                    giantBackText="12.2 KM"
                    giantFontSize={360}
                    giantTopPx={185}
                    topEyebrow="19 YEARS OF DRILLING"
                    topHeadline="STOPPED DEAD"
                    topAccentColor={EDITORIAL.signalCrimson}
                    lightingMode="daylight"
                    fgWidthPx={620}
                    fgBottomPx={120}
                  />
                ),
              },
              {
                id: "ch01_point2_card",
                startFrame: b0Shots[4],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="EARTH RADIUS: 6,371 KM"
                    headline="0.2%"
                    subline="BARELY SCRATCHING THE PLANETARY SKIN"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: High-energy daylight B-roll montage (Pixabay 4K + US NPS Yellowstone Public Domain!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <BrollMontageReel
            lightingMode="daylight"
            clips={[
              {
                videoSrc: "media/ep14/broll_02_iceland_fumarole_aerial.mp4",
                imageSrc: "media/ep14/empty_iceland_geothermal_sky.jpg",
                eyebrow: "SMASHING THE RECORD",
                stamp: "20 KM STRAIGHT DOWN",
                preset: "dolly-in",
              },
              {
                videoSrc: "media/ep14/broll_09_yellowstone_geyser_pd.mp4",
                imageSrc: "media/ep14/plate_geothermal_plant_daylight.jpg",
                eyebrow: "BASEMENT GRANITE",
                stamp: "WHY GO SO DEEP?",
                preset: "pan-right",
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 500°C clean baseload beneath every city on Earth (3 shots <= 5.0s each!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b2_plant",
                startFrame: b2Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/plate_geothermal_plant_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch01-b2a"
                    />
                    <KineticPhraseSlam
                      eyebrow="20 KM UNDER EVERY CITY"
                      phrase="500°C GRANITE"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_b2_millions",
                startFrame: b2Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="EARTH'S THERMAL RESERVOIR"
                    headline="MILLIONS OF YEARS"
                    subline="CONSTANT ZERO-CARBON POWER LOCKED IN STONE"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
              {
                id: "ch01_b2_steam",
                startFrame: b2Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_01_geothermal_reykjanes_steam.mp4"
                      imageSrc="media/ep14/empty_iceland_geothermal_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-left"
                      seed="ep14-ch01-b2c"
                    />
                    <KineticPhraseSlam
                      eyebrow="24/7 PLANETARY REACTOR"
                      phrase="ZERO WEATHER RISK"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Stakes — diamond shatters -> throwing away the drill bit for a 1 MW fusion beam (4 shots <= 4.2s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b3_rig",
                startFrame: b3Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_drilling_rig_floor.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch01-b3a"
                    />
                    <KineticPhraseSlam
                      eyebrow="MECHANICAL BARRIER"
                      phrase="DIAMOND SHATTERS"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_b3_split",
                startFrame: b3Grid[1],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep14/empty_granite_canyon_daylight.jpg"
                    mediaVideoSrc="media/ep14/broll_04_volcano_magma_fissure.mp4"
                    mediaTag="DEEP CRUSTAL HEAT"
                    mediaMetric="STEEL TWISTS"
                    evidenceTag="ROTARY HARDWARE"
                    evidenceHeadline="OBSOLETE >12 KM"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={54}
                    accent={EDITORIAL.signalCrimson}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep14/pdc_diamond_drill_bit_cutout.png")}
                        style={{ maxWidth: "82%", maxHeight: "82%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch01_b3_lab",
                startFrame: b3Grid[2],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_gyrotron_cleanroom_lab.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-right"
                      seed="ep14-ch01-b3c"
                    />
                    <KineticPhraseSlam
                      eyebrow="NO DRILL BIT NEEDED"
                      phrase="1 MW FUSION BEAM"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_b3_card",
                startFrame: b3Grid[3],
                cutAccent: "punch",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="MILLIMETER-WAVE SUBLIMATION"
                    headline="GYROTRON"
                    subline="AIMING A FUSION CANNON STRAIGHT INTO GRANITE"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Bridge into the 4 engineering breakthroughs (2 shots <= 5.1s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b4_glass",
                startFrame: b4Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_vitrified_granite_core.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch01-b4a"
                    />
                    <KineticPhraseSlam
                      eyebrow="NO COLLAPSE • NO CONTACT"
                      phrase="GLASS-SEALED SHAFT"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_b4_hero",
                startFrame: b4Grid[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/ep14_thumb_hero.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-out"
                      seed="ep14-ch01-b4b"
                    />
                    <KineticPhraseSlam
                      eyebrow="BLUEPRINT EARTH • EPISODE 14"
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
