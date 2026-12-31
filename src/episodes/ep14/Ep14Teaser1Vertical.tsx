import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  AnnotatedCutawayOverlay,
  KineticMatchCutCard,
  KineticPhraseSlam,
  LiveFootageKineticSlam,
  MillimeterWaveWaveguideSim,
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp14Teaser } from "./ep14Data";
import { Ep14AudioBed } from "./Ep14AudioBed";

const TRANS = 12;

export const Ep14Teaser1Vertical: React.FC = () => {
  const ts = getEp14Teaser("teaser1");
  const sequenceDurations = computeTransitionDurations(ts.beats, TRANS, ts.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 3);
  const b1Grid = buildShotGrid(sequenceDurations[1], 3);
  const b2Grid = buildShotGrid(sequenceDurations[2], 4);
  const b3Grid = buildShotGrid(sequenceDurations[3], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: "#142B47", overflow: "hidden" }}>
      <Ep14AudioBed
        narrationFile={ts.narrationFile}
        bgmFile={ts.bgmFile}
        sequenceDurations={sequenceDurations}
        transitionFrames={TRANS}
        transitionTriggers={transitionTriggers}
        microIntervalFrames={96}
        openingSting="audio/sfx/chapter_sting.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — 12.2 km Kola Wall melted steel & shattered diamond bits (3 shots <= 3.1s, 100% native 9:16 B-roll!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b0_open",
                startFrame: b0Grid[0],
                render: () => (
                  <LiveFootageKineticSlam
                    videoSrc="media/ep14/broll_11_vertical_geothermal_steam.mp4"
                    imageSrc="media/ep14/ep14_thumb_hero.jpg"
                    lightingMode="daylight"
                    vertical
                    eyebrow="EP14 // DEEP GEOTHERMAL"
                    lines={["STOPPED DEAD", "AT 12 KM"]}
                    subline="STEEL MELTED • DIAMOND SHATTERED"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "t1_b0_kola_card",
                startFrame: b0Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    vertical
                    theme="navy"
                    eyebrow="DEEPEST HOLE IN HISTORY"
                    headline="12.2 KM"
                    subline="19 YEARS • THEN GRANITE WON"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "t1_b0_bit_hero",
                startFrame: b0Grid[2],
                cutAccent: "punch",
                render: () => (
                  <DepthLayeredHero
                    vertical
                    lightingMode="daylight"
                    bgImageSrc="media/ep14/empty_granite_canyon_daylight.jpg"
                    fgCutoutSrc="media/ep14/pdc_diamond_drill_bit_cutout.png"
                    giantBackText="200°C"
                    giantFontSize={270}
                    giantTopPx={430}
                    topEyebrow="SPINNING METAL LIMIT"
                    topHeadline="BITS SHATTER"
                    topAccentColor={EDITORIAL.signalCrimson}
                    topHeadlineFontSize={58}
                    topEyebrowFontSize={20}
                    fgWidthPx={460}
                    fgBottomPx={490}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Throwing away the drill bit for a 1 MW Fusion Gyrotron Beam (3 shots <= 3.1s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b1_lab",
                startFrame: b1Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_gyrotron_cleanroom_lab.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep14-t1-b1a"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="BORROWED FROM FUSION"
                      phrase="1 MW GYROTRON"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "t1_b1_tube_hero",
                startFrame: b1Grid[1],
                cutAccent: "flash",
                render: () => (
                  <DepthLayeredHero
                    vertical
                    lightingMode="daylight"
                    bgImageSrc="media/ep14/empty_iceland_geothermal_sky.jpg"
                    fgCutoutSrc="media/ep14/gyrotron_vacuum_tube_cutout.png"
                    giantBackText="1 MW"
                    giantFontSize={300}
                    giantTopPx={430}
                    topEyebrow="NON-CONTACT DRILLING"
                    topHeadline="NO DRILL BIT"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    topHeadlineFontSize={58}
                    topEyebrowFontSize={20}
                    fgWidthPx={245}
                    fgBottomPx={455}
                  />
                ),
              },
              {
                id: "t1_b1_volcano_vert",
                startFrame: b1Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_13_vertical_volcano_magma.mp4"
                      imageSrc="media/ep14/empty_granite_canyon_daylight.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep14-t1-b1c"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="AIMED STRAIGHT DOWN"
                      phrase="FUSION BEAM"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: v8.3 Stacked Mobile MillimeterWaveWaveguideSim + 2,500°C + Self-Vitrifying Glass Wall (4 shots <= 3.4s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b2_stacked_sim",
                startFrame: b2Grid[0],
                render: () => (
                  <AnnotatedCutawayOverlay
                    vertical
                    tallDiagram
                    lightingMode="daylight"
                    diagramBackdrop
                    imageSrc="media/ep14/plate_waveguide_corrugated_macro.jpg"
                    eyebrow="170 GHZ • 1.8 MM WAVE"
                    headline="BEATS OPTICAL LASERS"
                    accent={EDITORIAL.oxidizedBrass}
                  >
                    <MillimeterWaveWaveguideSim vertical width={820} height={580} />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "t1_b2_2500c",
                startFrame: b2Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    vertical
                    theme="navy"
                    eyebrow="SUBLIMATES SOLID GRANITE"
                    headline="2,500°C"
                    subline="PUNCHES STRAIGHT THROUGH ROCK DUST"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "t1_b2_glass_core",
                startFrame: b2Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_vitrified_granite_core.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep14-t1-b2c"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="MELTS & FREEZES INSTANTLY"
                      phrase="GLASS-LINED SHAFT"
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "t1_b2_zero_casing",
                startFrame: b2Grid[3],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    vertical
                    theme="paper"
                    eyebrow="SELF-VITRIFYING OBSIDIAN WALL"
                    headline="ZERO STEEL"
                    subline="NO BIT SWAPS • NO PIPE COLLAPSE"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: CTA (2 crisp 2.5s shots — 100% native vertical B-roll!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b3_rig",
                startFrame: b3Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_11_vertical_geothermal_steam.mp4"
                      imageSrc="media/ep14/ep14_thumb_hero.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep14-t1-cta1"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="20 KM DEEP GEOTHERMAL"
                      phrase="VAPORIZING GRANITE"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "t1_b3_brand",
                startFrame: b3Grid[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/ep14_thumb_hero.jpg"
                      lightingMode="daylight"
                      preset="dolly-out"
                      seed="ep14-t1-cta2"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="FULL EPISODE LIVE"
                      phrase="BLUEPRINT EARTH"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ts.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
