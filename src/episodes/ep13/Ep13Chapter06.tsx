import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  BrollMontageReel,
  KineticMatchCutCard,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  SplitScreenEvidence,
  architecturalSplitPush,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames, findWordFrame } from "../../lib/autoBeatTimeline";
import { buildShotGrid, clampShotStarts, getEp13Chapter, splitBeatAtSubMid, toLocalWordFrame } from "./ep13Data";
import { Ep13AudioBed } from "./Ep13AudioBed";
import { Ep13WorkbenchDissection } from "./Ep13WorkbenchDissection";

const TRANS = 16;

export const Ep13Chapter06: React.FC = () => {
  const ch = getEp13Chapter("ch06");
  const beats = splitBeatAtSubMid(ch.beats, 2, 0.5);
  const sequenceDurations = computeTransitionDurations(beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b1Grid = buildShotGrid(sequenceDurations[1], 4);
  const b2Grid = buildShotGrid(sequenceDurations[2], 3);
  const b3Grid = buildShotGrid(sequenceDurations[3], 3);
  const b4Grid = buildShotGrid(sequenceDurations[4], 3);

  const b3StartSec = beats[3].startFrame / 30;
  const b3EndSec = beats[3].endFrame / 30;
  const rawSixtyFour = toLocalWordFrame(
    findWordFrame(ch.words, "sixty-four", b3StartSec, 30, b3Grid[1], b3EndSec),
    0,
    sequenceDurations[3],
    0.38,
  );
  const b3Shots = clampShotStarts([0, rawSixtyFour, b3Grid[2]], sequenceDurations[3], 186, 95);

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
        {/* BEAT 01: Daylight Alpine Corridor Montage (3 crisp ~3.9s shots!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <BrollMontageReel
            lightingMode="daylight"
            clips={[
              {
                videoSrc: "media/ep13/broll_08_alps_mountain_aerial.mp4",
                imageSrc: "media/ep13/empty_alpine_daylight_sky.jpg",
                eyebrow: "CHAPTER 06 • THE ALPINE CORRIDOR",
                stamp: "WHY SO RARE?",
                preset: "dolly-in",
              },
              {
                videoSrc: "media/ep13/broll_01_shinkansen_fuji.mp4",
                imageSrc: "media/ep13/ep13_thumb_hero.jpg",
                eyebrow: "CHUO SHINKANSEN",
                stamp: "TOKYO TO NAGOYA",
                preset: "pan-right",
              },
              {
                videoSrc: "media/ep13/broll_07_mountain_rail_daylight.mp4",
                imageSrc: "media/ep13/plate_tunnel_portal_daylight.jpg",
                eyebrow: "BRUTAL GEOMETRY",
                stamp: "500 KM/H PHYSICS",
                preset: "dolly-in",
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={architecturalSplitPush()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 40-Minute Tokyo-Nagoya Trip & 8-Kilometer Minimum Curve Radius (4 crisp <= 4.9s shots!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_40min_card",
                startFrame: b1Grid[0],
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="286 KM TOKYO ↔ NAGOYA"
                    headline="40 MINUTES"
                    subline="SLASHED FROM 95 MINUTES BY BULLET TRAIN"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
              {
                id: "ch06_curve_split",
                startFrame: b1Grid[1],
                cutAccent: "flash",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep13/empty_alpine_daylight_sky.jpg"
                    mediaVideoSrc="media/ep13/broll_08_alps_mountain_aerial.mp4"
                    mediaTag="3,000M SOUTHERN ALPS"
                    mediaMetric="ARROW-STRAIGHT"
                    evidenceTag="CENTRIFUGAL LIMIT"
                    evidenceHeadline="NO WINDING VALLEYS"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={64}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep13/empty_viaduct_blue_sky.jpg")}
                        style={{ width: "100%", height: "100%", objectFit: "cover", border: "2px solid rgba(14,42,77,0.28)" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch06_8km_card",
                startFrame: b1Grid[2],
                cutAccent: "punch",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="MINIMUM TURN RADIUS AT 500 KM/H"
                    headline="8 KILOMETERS"
                    subline="TIGHT CURVES HURL PASSENGERS SIDEWAYS"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch06_portal_shot",
                startFrame: b1Grid[3],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/plate_tunnel_portal_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch06-portal"
                    />
                    <KineticPhraseSlam
                      eyebrow="ARROW-STRAIGHT LINE"
                      phrase="GO STRAIGHT THROUGH"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03A: 86% Underground + Workbench Dissection #2 (Bright Paper Desk, 4.8s!) (3 shots <= 4.9s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_86pct_card",
                startFrame: b2Grid[0],
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="CHUO SHINKANSEN ALIGNMENT"
                    headline="86% TUNNEL"
                    subline="25-KM GRANITE BORES UNDER 1,400 M OF ROCK"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch06_granite_portal",
                startFrame: b2Grid[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/plate_tunnel_portal_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-left"
                      seed="ep13-ch06-granite"
                    />
                    <KineticPhraseSlam
                      eyebrow="1,400 METERS DEEP"
                      phrase="CRUSHING ALPINE ROCK"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch06_workbench_duckbill",
                startFrame: b2Grid[2],
                cutAccent: "punch",
                render: () => (
                  <Ep13WorkbenchDissection
                    eyebrow="SPECIMEN 02 • COMPLETE L0 ARCHITECTURE"
                    title="L0 SERIES LEAD PROFILE"
                    cutoutSrc="media/ep13/l0_duckbill_profile_cutout.png"
                    cutoutWidthPx={860}
                    cutoutCenterX={1060}
                    cutoutCenterY={570}
                    pins={[
                      {
                        x: 1370,
                        y: 585,
                        label: "15M SONIC-PROOF NOSE",
                        sublabel: "DEFEATS 120 dB TUNNEL BOOM",
                        align: "right",
                        startFrame: 10,
                        accent: EDITORIAL.signalCrimson,
                      },
                      {
                        x: 710,
                        y: 615,
                        label: "-269°C BOGIE BAY",
                        sublabel: "ZERO WHEELS ABOVE 150 KM/H",
                        align: "left",
                        startFrame: 36,
                      },
                    ]}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03B: Aquifers, Faults & $64 Billion Civil Engineering Milestone (3 shots <= 4.9s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_alps_faults",
                startFrame: b3Shots[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_08_alps_mountain_aerial.mp4"
                      imageSrc="media/ep13/empty_alpine_daylight_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch06-faults"
                    />
                    <KineticPhraseSlam
                      eyebrow="SUBSURFACE HAZARDS"
                      phrase="AQUIFERS & FAULTS"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch06_64b_card",
                startFrame: b3Shots[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="MONUMENTAL INFRASTRUCTURE COST"
                    headline="$64 BILLION"
                    subline="OPENING TARGETS PUSHED TO 2034 & BEYOND"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch06_hood_daylight",
                startFrame: b3Shots[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/tour_chuo_alps_tunnel_hood.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-out"
                      seed="ep13-ch06-hoodend"
                    />
                    <KineticPhraseSlam
                      eyebrow="GENERATIONAL INVESTMENT"
                      phrase="BUILT FOR A CENTURY"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Finale — The boundary between trains and aircraft vanishes forever (3 crisp <= 4.6s shots!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_fin_fuji",
                startFrame: b4Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_01_shinkansen_fuji.mp4"
                      imageSrc="media/ep13/ep13_thumb_hero.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch06-fin1"
                    />
                    <KineticPhraseSlam
                      eyebrow="TOKYO ↔ NAGOYA"
                      phrase="40 WHISPER MINUTES"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch06_fin_hero",
                startFrame: b4Grid[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/ep13_thumb_hero.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch06-fin2"
                    />
                    <KineticPhraseSlam
                      eyebrow="LOOPS OF FROZEN CURRENT"
                      phrase="10 CM ABOVE CONCRETE"
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch06_fin_paper",
                startFrame: b4Grid[2],
                cutAccent: "punch",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="BLUEPRINT EARTH • EPISODE 13"
                    headline="FLIGHT ON LAND"
                    subline="WHERE TRAINS AND AIRCRAFT MERGE FOREVER"
                    accent={EDITORIAL.blueprintNavy}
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
