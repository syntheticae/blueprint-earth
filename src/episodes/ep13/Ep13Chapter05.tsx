import React from "react";
import { AbsoluteFill } from "remotion";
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
  VisualMetaphorStage,
  blueprintFoldReveal,
  matchCutZoom,
  shutterIrisWipe,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames, findWordFrame } from "../../lib/autoBeatTimeline";
import { buildShotGrid, clampShotStarts, getEp13Chapter, splitBeatAtSubMid, toLocalWordFrame } from "./ep13Data";
import { Ep13AudioBed } from "./Ep13AudioBed";
import { TunnelSonicBoomSim } from "./Ep13Sims";

const TRANS = 16;

export const Ep13Chapter05: React.FC = () => {
  const ch = getEp13Chapter("ch05");
  const beats = splitBeatAtSubMid(ch.beats, 3, 0.5);
  const sequenceDurations = computeTransitionDurations(beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 4);
  const b1Grid = buildShotGrid(sequenceDurations[1], 3);
  const b2Grid = buildShotGrid(sequenceDurations[2], 4);
  const b3Grid = buildShotGrid(sequenceDurations[3], 3);
  const b4Grid = buildShotGrid(sequenceDurations[4], 3);

  const b0StartSec = beats[0].startFrame / 30;
  const b0EndSec = beats[0].endFrame / 30;
  const rawDrag = toLocalWordFrame(
    findWordFrame(ch.words, "eighty percent", b0StartSec, 30, b0Grid[1], b0EndSec),
    0,
    sequenceDurations[0],
    0.28,
  );
  const b0Shots = clampShotStarts([0, rawDrag, b0Grid[2], b0Grid[3]], sequenceDurations[0], 186, 95);

  const b2StartSec = beats[2].startFrame / 30;
  const b2EndSec = beats[2].endFrame / 30;
  const rawBoom = toLocalWordFrame(
    findWordFrame(ch.words, "cannon", b2StartSec, 30, b2Grid[1], b2EndSec),
    0,
    sequenceDurations[2],
    0.34,
  );
  const b2Shots = clampShotStarts([0, rawBoom, b2Grid[2], b2Grid[3]], sequenceDurations[2], 186, 95);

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
        {/* BEAT 01: Ordinary Air & 80% Aerodynamic Drag (4 crisp <= 4.4s angles!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b0_speed",
                startFrame: b0Shots[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_02_bullet_snow_alps.mp4"
                      imageSrc="media/ep13/tour_l0_duckbill_nose.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch05-b0s0"
                    />
                    <KineticPhraseSlam
                      eyebrow="CHAPTER 05 • TUNNEL AERODYNAMICS"
                      phrase="AIR IS THE ENEMY"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch05_b0_80pct",
                startFrame: b0Shots[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="AT 500 KM/H CRUISE"
                    headline="80% DRAG"
                    subline="AERODYNAMIC RESISTANCE SWALLOWS FOUR-FIFTHS OF ENERGY"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch05_b0_portal",
                startFrame: b0Shots[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/plate_tunnel_portal_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch05-portal"
                    />
                    <KineticPhraseSlam
                      eyebrow="ALPINE MOUNTAIN BORE"
                      phrase="LOADED CANNON BARREL"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch05_b0_rail_mount",
                startFrame: b0Shots[3],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_07_mountain_rail_daylight.mp4"
                      imageSrc="media/ep13/plate_tunnel_portal_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-right"
                      seed="ep13-ch05-mrail"
                    />
                    <KineticPhraseSlam
                      eyebrow="TRAPPED TUNNEL AIR"
                      phrase="NOWHERE TO ESCAPE"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: TunnelSonicBoomSim — Syringe Piston Micro-Pressure Wave at 1,225 km/h (3 shots <= 5.9s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_sim_piston",
                startFrame: b1Grid[0],
                render: () => (
                  <AnnotatedCutawayOverlay
                    imageSrc="media/ep13/plate_tunnel_portal_daylight.jpg"
                    eyebrow="PISTON-IN-SYRINGE PHYSICS"
                    headline="MICRO-PRESSURE SHOCKWAVE"
                    lightingMode="daylight"
                    diagramBackdrop
                    accent={EDITORIAL.signalCrimson}
                  >
                    <TunnelSonicBoomSim width={1160} height={460} />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "ch05_mach1_card",
                startFrame: b1Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="COMPRESSED AIR WAVE SPEED"
                    headline="1,225 KM/H"
                    subline="RACES KILOMETERS AHEAD AT THE SPEED OF SOUND"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch05_split_wave",
                startFrame: b1Grid[2],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep13/plate_tunnel_portal_daylight.jpg"
                    mediaTag="GRANITE TUNNEL BORE"
                    mediaMetric="500 KM/H ENTRY"
                    evidenceTag="COMPRESSION WAVE"
                    evidenceHeadline="MACH 1.0 FRONT"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={72}
                    accent={EDITORIAL.signalCrimson}
                    evidenceContent={<TunnelSonicBoomSim width={780} height={360} />}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 120 dB Artillery Cannon Detonation vs 15m Sculpted Duckbill (4 shots <= 4.7s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_120db_card",
                startFrame: b2Shots[0],
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="DISTANT TUNNEL EXIT DETONATION"
                    headline="120 dB BOOM"
                    subline="LOUD AS MILITARY ARTILLERY HALF A KILOMETER AWAY"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch05_hood_preview",
                startFrame: b2Shots[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/tour_chuo_alps_tunnel_hood.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch05-hoodpre"
                    />
                    <KineticPhraseSlam
                      eyebrow="VILLAGE WINDOW SHATTER"
                      phrase="SILENCING THE CANNON"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch05_duckbill_metaphor",
                startFrame: b2Shots[2],
                cutAccent: "punch",
                render: () => (
                  <VisualMetaphorStage
                    bgImageSrc="media/ep13/empty_alpine_daylight_sky.jpg"
                    lightingMode="daylight"
                    eyebrow="GENETIC-ALGORITHM AERODYNAMICS"
                    headline="BLUNT NOSE VS 15M DUCKBILL"
                    relationBadge="-50 dB REDUCTION"
                    mode="scale-tower"
                    phase2Frame={62}
                    leftObject={{
                      label: "BLUNT TUNNEL ENTRY",
                      metric: "120 dB",
                      scaleRatio: 1.0,
                    }}
                    rightObject={{
                      label: "15M L0 DUCKBILL NOSE",
                      metric: "< 70 dB",
                      scaleRatio: 0.34,
                    }}
                  />
                ),
              },
              {
                id: "ch05_alps_valley",
                startFrame: b2Shots[3],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_08_alps_mountain_aerial.mp4"
                      imageSrc="media/ep13/empty_alpine_daylight_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-right"
                      seed="ep13-ch05-alps"
                    />
                    <KineticPhraseSlam
                      eyebrow="SUPERCOMPUTER OPTIMIZED"
                      phrase="HALF THE LEAD CAR"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04A: Guided Daylight Camera Tour across the 15-Meter L0 Duckbill Nose (3 crisp <= 4.3s stops!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <GuidedCameraTour
            imageSrc="media/ep13/tour_l0_duckbill_nose.jpg"
            lightingMode="daylight"
            stops={[
              {
                startFrame: b3Grid[0],
                focusX: 960,
                focusY: 540,
                zoom: 1.06,
                eyebrow: "L0 SERIES AERODYNAMIC PROFILE",
                metric: "15-METER DUCKBILL NOSE",
                accent: EDITORIAL.oxidizedBrass,
              },
              {
                startFrame: b3Grid[1],
                focusX: 740,
                focusY: 400,
                zoom: 1.48,
                eyebrow: "GENETIC ALGORITHM CONTOUR",
                metric: "GRADUAL AREA TAPER",
                accent: EDITORIAL.oxidizedBrass,
              },
              {
                startFrame: b3Grid[2],
                focusX: 1460,
                focusY: 660,
                zoom: 1.54,
                eyebrow: "LOW-PRESSURE TIP GEOMETRY",
                metric: "SILENT 500 KM/H ENTRY",
                accent: "#38BDF8",
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04B: Guided Daylight Camera Tour across Perforated Concrete Tunnel Hood (3 crisp <= 4.3s stops!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <GuidedCameraTour
            imageSrc="media/ep13/tour_chuo_alps_tunnel_hood.jpg"
            lightingMode="daylight"
            stops={[
              {
                startFrame: b4Grid[0],
                focusX: 960,
                focusY: 540,
                zoom: 1.06,
                eyebrow: "MOUNTAIN PORTAL ARCHITECTURE",
                metric: "PERFORATED TUNNEL HOOD",
                accent: "#38BDF8",
              },
              {
                startFrame: b4Grid[1],
                focusX: 1180,
                focusY: 560,
                zoom: 1.52,
                eyebrow: "SLOTTED SIDE PRESSURE VENTS",
                metric: "AIR BLEEDS SIDEWAYS",
                accent: "#38BDF8",
              },
              {
                startFrame: b4Grid[2],
                focusX: 620,
                focusY: 520,
                zoom: 1.38,
                eyebrow: "DUAL-DEFENSE ENGINEERING",
                metric: "< 70 dB SILENT EXIT",
                accent: EDITORIAL.oxidizedBrass,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
    </AbsoluteFill>
  );
};
