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
  MultiAngleShotDirector,
  SupercriticalEnthalpySim,
  blueprintFoldReveal,
  matchCutZoom,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp14Teaser } from "./ep14Data";
import { Ep14AudioBed } from "./Ep14AudioBed";

const TRANS = 12;

export const Ep14Teaser2Vertical: React.FC = () => {
  const ts = getEp14Teaser("teaser2");
  const sequenceDurations = computeTransitionDurations(ts.beats, TRANS, ts.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 2);
  const b1Grid = buildShotGrid(sequenceDurations[1], 4);
  const b2Grid = buildShotGrid(sequenceDurations[2], 3);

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
        {/* BEAT 01: Hook — Why drill 20 km to 500°C when water boils at 100°C? (2 shots <= 3.6s, 100% native 9:16 B-roll!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t2_b0_open",
                startFrame: b0Grid[0],
                render: () => (
                  <LiveFootageKineticSlam
                    videoSrc="media/ep14/broll_12_vertical_cooling_towers.mp4"
                    imageSrc="media/ep14/plate_cooling_towers_daylight.jpg"
                    lightingMode="daylight"
                    vertical
                    eyebrow="SUPERCRITICAL GEOTHERMAL"
                    lines={["WHY DRILL", "TO 500°C?"]}
                    subline="WHEN WATER BOILS AT JUST 100°C"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "t2_b0_card",
                startFrame: b0Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    vertical
                    theme="paper"
                    eyebrow="20 KILOMETERS STRAIGHT DOWN"
                    headline="10× POWER"
                    subline="FROM ONE SINGLE PHASE TRANSITION"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 374°C / 221 bar Critical Point + v8.3 Stacked Mobile SupercriticalEnthalpySim (4 shots <= 3.5s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t2_b1_374c",
                startFrame: b1Grid[0],
                render: () => (
                  <KineticMatchCutCard
                    vertical
                    theme="navy"
                    eyebrow="THERMODYNAMIC THRESHOLD"
                    headline="374°C • 221 BAR"
                    subline="LIQUID AND GAS MERGE INTO ONE"
                    accent="#38BDF8"
                  />
                ),
              },
              {
                id: "t2_b1_stacked_sim",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => (
                  <AnnotatedCutawayOverlay
                    vertical
                    tallDiagram
                    lightingMode="daylight"
                    diagramBackdrop
                    imageSrc="media/ep14/plate_geothermal_plant_daylight.jpg"
                    eyebrow="4TH STATE OF WATER"
                    headline="SUPERCRITICAL FLUID"
                    accent={EDITORIAL.oxidizedBrass}
                  >
                    <SupercriticalEnthalpySim vertical width={820} height={580} />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "t2_b1_plume_vert",
                startFrame: b1Grid[2],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_11_vertical_geothermal_steam.mp4"
                      imageSrc="media/ep14/plate_geothermal_plant_daylight.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep14-t2-b1c"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="ENTHALPY PER KILOGRAM"
                      phrase="3,200 KJ/KG"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "t2_b1_10x_card",
                startFrame: b1Grid[3],
                cutAccent: "punch",
                render: () => (
                  <KineticMatchCutCard
                    vertical
                    theme="paper"
                    eyebrow="ENERGY PER WELL"
                    headline="10× ENERGY"
                    subline="4 MW SHALLOW → 40 MW SUPERCRITICAL"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 40 MW Constant Clean Power Plugged Straight Into Retired Coal Turbines (3 shots <= 3.5s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t2_b2_rotor_hero",
                startFrame: b2Grid[0],
                render: () => (
                  <DepthLayeredHero
                    vertical
                    lightingMode="daylight"
                    bgImageSrc="media/ep14/empty_iceland_geothermal_sky.jpg"
                    fgCutoutSrc="media/ep14/supercritical_turbine_rotor_cutout.png"
                    giantBackText="40 MW"
                    giantFontSize={270}
                    giantTopPx={430}
                    topEyebrow="ONE SINGLE BOREHOLE"
                    topHeadline="CONSTANT POWER"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    topHeadlineFontSize={56}
                    topEyebrowFontSize={20}
                    fgWidthPx={760}
                    fgBottomPx={490}
                  />
                ),
              },
              {
                id: "t2_b2_turbine_hall",
                startFrame: b2Grid[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_coal_turbine_hall.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep14-t2-b2b"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="REPOWERING FOSSIL STATIONS"
                      phrase="REUSE COAL TURBINES"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "t2_b2_towers_vert",
                startFrame: b2Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_12_vertical_cooling_towers.mp4"
                      imageSrc="media/ep14/plate_cooling_towers_daylight.jpg"
                      lightingMode="daylight"
                      preset="dolly-out"
                      seed="ep14-t2-b2c"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="EXISTING SUBSTATIONS"
                      phrase="ZERO NEW GRIDS"
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: CTA (4.4s) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <AbsoluteFill>
            <CinemaMediaPlate
              videoSrc="media/ep14/broll_13_vertical_volcano_magma.mp4"
              imageSrc="media/ep14/ep14_thumb_hero.jpg"
              lightingMode="daylight"
              preset="dolly-in"
              seed="ep14-t2-cta"
            />
            <KineticPhraseSlam
              vertical
              eyebrow="4 BREAKTHROUGHS • FULL EPISODE"
              phrase="BLUEPRINT EARTH"
              accent={EDITORIAL.oxidizedBrass}
            />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ts.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
