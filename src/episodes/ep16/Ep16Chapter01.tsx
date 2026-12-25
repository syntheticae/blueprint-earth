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
  MultiAngleShotDirector,
  PrimarySourceProofCard,
  SpatialProgressAnchor,
  SplitScreenEvidence,
  TelemetryCountdownHook,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames, findWordFrame } from "../../lib/autoBeatTimeline";
import {
  EP16_GRID_SPINE_MILESTONES,
  buildShotGrid,
  clampShotStarts,
  getEp16Chapter,
  toLocalWordFrame,
} from "./ep16Data";
import { GridInertiaFrequencySim } from "./Ep16Sims";

const TRANS = 16;

export const Ep16Chapter01: React.FC = () => {
  const ch = getEp16Chapter("ch01");
  const sequenceDurations = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0 = ch.beats[0];
  const b0StartSec = b0.startFrame / 30;
  const b0EndSec = b0.endFrame / 30;
  const b0Grid = buildShotGrid(sequenceDurations[0], 7);
  const rawFiftyNine = toLocalWordFrame(findWordFrame(ch.words, "fifty-nine", b0StartSec, 30, b0Grid[1], b0EndSec), 0, sequenceDurations[0], 0.18);
  const rawClock = toLocalWordFrame(findWordFrame(ch.words, "nine-minute", b0StartSec, 30, b0Grid[4], b0EndSec), 0, sequenceDurations[0], 0.56);
  const b0Shots = clampShotStarts([0, rawFiftyNine, b0Grid[2], b0Grid[3], rawClock, b0Grid[5], b0Grid[6]], sequenceDurations[0], 165, 64);

  const b1Grid = buildShotGrid(sequenceDurations[1], 5);
  const b2Grid = buildShotGrid(sequenceDurations[2], 5);
  const b3Grid = buildShotGrid(sequenceDurations[3], 5);
  const b4Grid = buildShotGrid(sequenceDurations[4], 4);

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
        {/* BEAT 01: Signature TelemetryCountdownHook (Cycle-3 Step 3!) + 7 rapid visual cuts in opening 25s */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_telemetry_open",
                startFrame: b0Shots[0],
                render: () => (
                  <TelemetryCountdownHook
                    videoSrc="media/ep16/broll_01_powerlines_pylon_4k.mp4"
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    startValue={60.0}
                    targetValue={59.3}
                    decimals={1}
                    unit="HZ"
                    label="EP16 // FEB 15, 2021 • TEXAS GRID HEARTBEAT"
                    thresholdBadge="59.4 HZ RELAY TRIP THRESHOLD"
                    subline="17,000 MW ON A 9-MINUTE SELF-DESTRUCT CLOCK"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch01_scada_wall",
                startFrame: b0Shots[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch01-scada"
                  />
                ),
              },
              {
                id: "ch01_substation_loupe",
                startFrame: b0Shots[2],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep16-ch01-loupe"
                    />
                    <CircularMagnifierLoupe
                      imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                      targetX={0.68}
                      targetY={0.64}
                      loupeX={0.28}
                      loupeY={0.36}
                      loupeRadius={164}
                      zoom={2.6}
                      label="500 KV SF6 TRIP BREAKER"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_freq_cliff_sim",
                startFrame: b0Shots[3],
                cutAccent: "punch",
                render: () => <GridInertiaFrequencySim mode="frequency_cliff" />,
              },
              {
                id: "ch01_substation_yard",
                startFrame: b0Shots[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch01-subyard"
                  />
                ),
              },
              {
                id: "ch01_turbine_hall",
                startFrame: b0Shots[5],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch01-turbine"
                  />
                ),
              },
              {
                id: "ch01_stage0_spine",
                startFrame: b0Shots[6],
                render: () => (
                  <SpatialProgressAnchor
                    title="CONTINENTAL BLACK START BLUEPRINT"
                    axis="stages"
                    milestones={EP16_GRID_SPINE_MILESTONES}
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

        {/* BEAT 02: Deliberate Load Shedding Paradox -> Why Plants Can't Turn Back On */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b1_scada_dispatch",
                startFrame: b1Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch01-ercot1"
                  />
                ),
              },
              {
                id: "ch01_b1_texas_shed",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-out"
                      seed="ep16-ch01-ercot2"
                    />
                    <KineticPhraseSlam
                      eyebrow="FEB 15, 2021 • 4M 37S LEFT"
                      phrase="FOUR MILLION CUT"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_b1_substation_broll",
                startFrame: b1Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_02_substation_pylon_4k.mp4"
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch01-subbroll"
                  />
                ),
              },
              {
                id: "ch01_b1_split_transformer",
                startFrame: b1Grid[3],
                cutAccent: "flash",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    mediaTag="1,000 MW PLANT"
                    mediaMetric="0 VOLTS"
                    evidenceTag="DEAD BUS PARADOX"
                    evidenceHeadline="CANNOT SELF-START"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={50}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep16/transformer_giant_cutout.png")}
                        style={{ maxWidth: "82%", maxHeight: "82%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch01_b1_breaker_yard",
                startFrame: b1Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch01-ercot5"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: August 14, 2003 Northeast Blackout — 3-Clip High-Velocity Montage + Official Proof */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b2_montage",
                startFrame: b2Grid[0],
                render: () => (
                  <BrollMontageReel
                    lightingMode="daylight"
                    clips={[
                      {
                        videoSrc: "media/ep16/broll_03_nyc_manhattan_bridge_4k.mp4",
                        imageSrc: "media/ep16/plate_nyc_daylight_aerial.jpg",
                        eyebrow: "AUGUST 14, 2003 • 16:10 EDT",
                        stamp: "NEW YORK CITY",
                      },
                      {
                        videoSrc: "media/ep16/broll_04_nyc_skyline_golden_4k.mp4",
                        imageSrc: "media/ep16/ep16_thumb_lit_aligned.jpg",
                        eyebrow: "345 KV OHIO LINES SAG",
                        stamp: "3,500 MW SWING",
                      },
                    ]}
                  />
                ),
              },
              {
                id: "ch01_b2_nyiso_proof",
                startFrame: b2Grid[2],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    sourceName="NYISO & U.S.-CANADA BLACKOUT TASK FORCE"
                    dateLabel="AUGUST 14, 2003 FINAL REPORT"
                    headline="Six-Second Eastern Interconnection Separation"
                    quoteLines={[
                      "At 16:10:38, a 3,500 MW power swing slammed from PJM across New York.",
                      "Within 6 seconds, regional ties snapped open and eastern NY plunged to 57.5 Hz.",
                      "50 million people across eight states and Ontario lost power ($6B loss).",
                    ]}
                    highlightPhrase="Within 6 seconds, regional ties snapped open"
                    citation="NYISO Final Blackout Report, Section II (2005)"
                    pointerLabel="7,115 MW SHED IN SECONDS"
                    theme="paper"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch01_b2_scada_alarm",
                startFrame: b2Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch01-alarm"
                  />
                ),
              },
              {
                id: "ch01_b2_substation_wide",
                startFrame: b2Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch01-subwide"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Continental Scale — 50 Million Dark (NASA Orbital Lights + 57.5 Hz Shock) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b3_nyc_aerial_broll",
                startFrame: b3Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_10_nyc_grid_aerial_4k.mp4"
                    imageSrc="media/ep16/plate_nyc_daylight_aerial.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch01-nygrid"
                  />
                ),
              },
              {
                id: "ch01_b3_slam_50m",
                startFrame: b3Grid[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/ep16_thumb_dark_blackout.jpg"
                      lightingMode="balanced"
                      leftScrim
                      preset="dolly-in"
                      seed="ep16-ch01-50m"
                    />
                    <KineticPhraseSlam
                      eyebrow="8 STATES + ONTARIO • 6 SECONDS"
                      phrase="50 MILLION DARK"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch01_b3_breaker_snap",
                startFrame: b3Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch01-brk"
                  />
                ),
              },
              {
                id: "ch01_b3_cliff_recap",
                startFrame: b3Grid[3],
                render: () => <GridInertiaFrequencySim mode="frequency_cliff" />,
              },
              {
                id: "ch01_b3_nyc_wide",
                startFrame: b3Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_nyc_daylight_aerial.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-ch01-nywide2"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Depth-Layered Blueprint Bridge into Chapter 02 */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b4_hero_bridge",
                startFrame: b4Grid[0],
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep16/empty_substation_sky_daylight.jpg"
                    fgCutoutSrc="media/ep16/steam_rotor_cutout.png"
                    giantBackText="60 HZ"
                    giantFontSize={360}
                    giantTopPx={180}
                    topEyebrow="INSIDE THE CONTINENTAL MACHINE"
                    topHeadline="OPEN THE BLUEPRINT"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    lightingMode="daylight"
                    fgWidthPx={980}
                    fgBottomPx={125}
                  />
                ),
              },
              {
                id: "ch01_b4_substation",
                startFrame: b4Grid[1],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch01-end1"
                  />
                ),
              },
              {
                id: "ch01_b4_turbine",
                startFrame: b4Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch01-end2"
                  />
                ),
              },
              {
                id: "ch01_b4_scada",
                startFrame: b4Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_control_room_scada.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-ch01-end3"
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
