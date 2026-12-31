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
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp13Teaser } from "./ep13Data";
import { Ep13AudioBed } from "./Ep13AudioBed";
import { TunnelSonicBoomSim } from "./Ep13Sims";

const TRANS = 12;

export const Ep13Teaser2Vertical: React.FC = () => {
  const ts = getEp13Teaser("teaser2");
  const sequenceDurations = computeTransitionDurations(ts.beats, TRANS, ts.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 3);
  const b1Grid = buildShotGrid(sequenceDurations[1], 4);
  const b2Grid = buildShotGrid(sequenceDurations[2], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: "#142B47", overflow: "hidden" }}>
      <Ep13AudioBed
        narrationFile={ts.narrationFile}
        bgmFile={ts.bgmFile}
        sequenceDurations={sequenceDurations}
        transitionFrames={TRANS}
        transitionTriggers={transitionTriggers}
        microIntervalFrames={92}
        openingSting="audio/sfx/chapter_sting.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — Why does it need a 15-meter duckbill nose? (3 crisp <= 3.9s shots, zero cream opening!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t2_b0_open",
                startFrame: b0Grid[0],
                render: () => (
                  <BlueprintUnfoldStage
                    videoSrc="media/ep13/broll_10_vertical_fuji_shinkansen.mp4"
                    imageSrc="media/ep13/tour_l0_duckbill_nose.jpg"
                    lightingMode="daylight"
                    vertical
                    code="EP13 // TUNNEL AERODYNAMICS"
                    headline="15M DUCKBILL NOSE"
                    subline="STOPPING THE 120 dB SONIC CANNON"
                    accent={EDITORIAL.signalCrimson}
                    schematicPath="M 90 1240 L 900 1240"
                  />
                ),
              },
              {
                id: "t2_b0_duckbill_hero",
                startFrame: b0Grid[1],
                cutAccent: "flash",
                render: () => (
                  <DepthLayeredHero
                    vertical
                    lightingMode="daylight"
                    bgImageSrc="media/ep13/empty_fuji_dawn_horizon.jpg"
                    fgCutoutSrc="media/ep13/l0_duckbill_profile_cutout.png"
                    giantBackText="15M"
                    giantFontSize={320}
                    giantTopPx={845}
                    topEyebrow="HALF THE LEAD CAR"
                    topHeadline="SCULPTED FOR TUNNELS"
                    topAccentColor={EDITORIAL.signalCrimson}
                    topHeadlineFontSize={56}
                    topEyebrowFontSize={20}
                    fgLeftPx={-24}
                    fgWidthPx={890}
                    fgBottomPx={700}
                  />
                ),
              },
              {
                id: "t2_b0_boom_card",
                startFrame: b0Grid[2],
                cutAccent: "punch",
                render: () => (
                  <KineticMatchCutCard
                    vertical
                    theme="navy"
                    eyebrow="WITHOUT THIS NOSE"
                    headline="120 dB BOOM"
                    subline="EVERY MOUNTAIN TUNNEL FIRES LIKE A CANNON"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Syringe Piston Shockwave at 1,225 km/h (4 shots <= 3.5s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t2_b1_portal",
                startFrame: b1Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/plate_tunnel_portal_daylight.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep13-t2-b1a"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="500 KM/H TUNNEL ENTRY"
                      phrase="GIANT SYRINGE PISTON"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "t2_b1_sim",
                startFrame: b1Grid[1],
                cutAccent: "flash",
                render: () => (
                  <AnnotatedCutawayOverlay
                    vertical
                    lightingMode="daylight"
                    diagramBackdrop
                    imageSrc="media/ep13/plate_tunnel_portal_daylight.jpg"
                    eyebrow="MICRO-PRESSURE WAVE"
                    headline="MACH 1.0 SHOCKWAVE"
                    accent={EDITORIAL.signalCrimson}
                  >
                    <TunnelSonicBoomSim width={820} height={460} />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "t2_b1_mach1",
                startFrame: b1Grid[2],
                cutAccent: "punch",
                render: () => (
                  <KineticMatchCutCard
                    vertical
                    theme="navy"
                    eyebrow="RACES KILOMETERS AHEAD"
                    headline="1,225 KM/H"
                    subline="DETONATES AT THE DISTANT PORTAL"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "t2_b1_mrail",
                startFrame: b1Grid[3],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_11_vertical_japan_rail_bridge.mp4"
                      imageSrc="media/ep13/plate_tunnel_portal_daylight.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep13-t2-b1d"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="120 DECIBEL BLAST"
                      phrase="RATTLES VILLAGES"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Duckbill + Perforated Vented Concrete Hood Solution (3 shots <= 3.4s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "t2_b2_nose_real",
                startFrame: b2Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/tour_l0_duckbill_nose.jpg"
                      lightingMode="daylight"
                      preset="pan-right"
                      seed="ep13-t2-b2a"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="GENETIC-ALGORITHM SHAPE"
                      phrase="SMOOTH AIR ENTRY"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "t2_b2_hood_real",
                startFrame: b2Grid[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/tour_chuo_alps_tunnel_hood.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep13-t2-b2b"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="SLOTTED CONCRETE HOODS"
                      phrase="VENTS BLEED PRESSURE"
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "t2_b2_safe_card",
                startFrame: b2Grid[2],
                cutAccent: "punch",
                render: () => (
                  <KineticMatchCutCard
                    vertical
                    theme="paper"
                    eyebrow="SHOCKWAVE DEFEATED"
                    headline="< 70 dB"
                    subline="AIR BLEEDS SIDEWAYS BEFORE BOOMS FORM"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: CTA (3.4s) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <AbsoluteFill>
            <CinemaMediaPlate
              videoSrc="media/ep13/broll_09_vertical_futuristic_maglev.mp4"
              imageSrc="media/ep13/ep13_thumb_hero.jpg"
              lightingMode="daylight"
              preset="dolly-in"
              seed="ep13-t2-cta"
            />
            <KineticPhraseSlam
              vertical
              eyebrow="4 PHYSICS BREAKTHROUGHS"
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
