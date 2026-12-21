import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  AnnotatedCutawayOverlay,
  BlueprintUnfoldStage,
  KineticMatchCutCard,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  NullFluxLevitationSim,
  blueprintFoldReveal,
  matchCutZoom,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp13Teaser } from "./ep13Data";
import { Ep13AudioBed } from "./Ep13AudioBed";

const TRANS = 12;

export const Ep13Teaser1Vertical: React.FC = () => {
  const ts = getEp13Teaser("teaser1");
  const sequenceDurations = computeTransitionDurations(ts.beats, TRANS, ts.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 3);
  const b1Grid = buildShotGrid(sequenceDurations[1], 3);
  const b2Grid = buildShotGrid(sequenceDurations[2], 4);

  return (
    <AbsoluteFill style={{ backgroundColor: "#142B47", overflow: "hidden" }}>
      <Ep13AudioBed
        narrationFile={ts.narrationFile}
        bgmFile={ts.bgmFile}
        sequenceDurations={sequenceDurations}
        transitionFrames={TRANS}
        transitionTriggers={transitionTriggers}
        microIntervalFrames={96}
        openingSting="audio/sfx/chapter_sting.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — 603 km/h, 10 cm gap, ZERO track electricity (3 shots <= 3.9s, zero cream opening!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b0_open",
                startFrame: b0Grid[0],
                render: () => (
                  <BlueprintUnfoldStage
                    videoSrc="media/ep13/broll_09_vertical_futuristic_maglev.mp4"
                    imageSrc="media/ep13/ep13_thumb_hero.jpg"
                    lightingMode="daylight"
                    vertical
                    code="EP13 // L0 SERIES SCMAGLEV"
                    headline="603 KM/H • ZERO WHEELS"
                    subline="10 CM PURE AIR • ZERO TRACK POWER"
                    accent={EDITORIAL.oxidizedBrass}
                    schematicPath="M 90 1240 L 900 1240"
                  />
                ),
              },
              {
                id: "t1_b0_zero_watts",
                startFrame: b0Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    vertical
                    theme="navy"
                    eyebrow="PASSIVE ELECTRODYNAMIC LIFT"
                    headline="0 WATTS"
                    subline="TRACK ELECTRICITY FOR LEVITATION"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "t1_b0_fuji_vert",
                startFrame: b0Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_10_vertical_fuji_shinkansen.mp4"
                      imageSrc="media/ep13/empty_fuji_dawn_horizon.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep13-t1-b0c"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="PURE DAYLIGHT AIR"
                      phrase="10 CM AIR GAP"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: -269°C NbTi Superconducting Loops (3 shots <= 3.7s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b1_bogie",
                startFrame: b1Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/tour_scmaglev_bogie_cryo.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep13-t1-b1a"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="LIQUID HELIUM CRYOSTAT"
                      phrase="-269°C MAGNETS"
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "t1_b1_cryo_hero",
                startFrame: b1Grid[1],
                cutAccent: "flash",
                render: () => (
                  <DepthLayeredHero
                    vertical
                    lightingMode="daylight"
                    bgImageSrc="media/ep13/empty_alpine_daylight_sky.jpg"
                    fgCutoutSrc="media/ep13/liquid_helium_cryostat_cutout.png"
                    giantBackText="4.2K"
                    giantFontSize={290}
                    giantTopPx={430}
                    topEyebrow="NIOBIUM-TITANIUM ALLOY"
                    topHeadline="0.000 Ω CURRENT"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    topHeadlineFontSize={58}
                    topEyebrowFontSize={20}
                    fgWidthPx={400}
                    fgBottomPx={490}
                  />
                ),
              },
              {
                id: "t1_b1_zero_card",
                startFrame: b1Grid[2],
                cutAccent: "punch",
                render: () => (
                  <KineticMatchCutCard
                    vertical
                    theme="navy"
                    eyebrow="PERSISTENT SUPERCONDUCTING LOOP"
                    headline="ZERO LOSS"
                    subline="PERMANENT FIELD WITH NO BATTERY DRAIN"
                    accent="#38BDF8"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 150 km/h Rubber Landing Wheels -> Passive Figure-8 Null-Flux Sim (4 shots <= 3.8s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t1_b2_wheels",
                startFrame: b2Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_06_jet_takeoff_runway.mp4"
                      imageSrc="media/ep13/empty_viaduct_blue_sky.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep13-t1-b2a"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="RETRACTABLE RUBBER GEAR"
                      phrase="LIFTOFF AT 150 KM/H"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "t1_b2_wall",
                startFrame: b2Grid[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/tour_figure8_guideway_wall.jpg"
                      lightingMode="daylight"
                      preset="pan-right"
                      seed="ep13-t1-b2b"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="UNPOWERED SIDEWALL LOOPS"
                      phrase="FIGURE-8 COILS"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "t1_b2_sim",
                startFrame: b2Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AnnotatedCutawayOverlay
                    vertical
                    lightingMode="daylight"
                    diagramBackdrop
                    imageSrc="media/ep13/tour_figure8_guideway_wall.jpg"
                    eyebrow="PASSIVE FARADAY + LENZ"
                    headline="AUTO-CENTERED LIFT"
                    accent={EDITORIAL.oxidizedBrass}
                  >
                    <NullFluxLevitationSim width={820} height={470} mode="restoring" />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "t1_b2_400t",
                startFrame: b2Grid[3],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    vertical
                    theme="paper"
                    eyebrow="SELF-CENTERING IN PURE AIR"
                    headline="400 TONS"
                    subline="ZERO TRACK POWER • ZERO COMPUTERS"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: CTA (4.0s) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <AbsoluteFill>
            <CinemaMediaPlate
              videoSrc="media/ep13/broll_11_vertical_japan_rail_bridge.mp4"
              imageSrc="media/ep13/ep13_thumb_hero.jpg"
              lightingMode="daylight"
              preset="dolly-in"
              seed="ep13-t1-cta"
            />
            <KineticPhraseSlam
              vertical
              eyebrow="FULL EPISODE LIVE"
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
