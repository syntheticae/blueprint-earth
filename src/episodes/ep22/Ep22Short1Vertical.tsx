import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintCompareBeat,
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp22Short } from "./ep22Data";
import { GpsBlockIIISatelliteCad3D } from "./Ep22Cad3D";
import { RelativisticClockDriftSim } from "./Ep22Sims";

const TRANS = 10;

export const Ep22Short1Vertical: React.FC = () => {
  const short = getEp22Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [5.97, 16.33, 15.73, 15.50] -> every shot 2.98s..3.27s (strictly <= 3.6s ceiling!)
  const g0 = buildShotGrid(seqDur[0], 2);
  const g1 = buildShotGrid(seqDur[1], 5);
  const g2 = buildShotGrid(seqDur[2], 5);
  const g3 = buildShotGrid(seqDur[3], 5);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/switch.wav", startFrame: seqDur[0] + g1[3], durationFrames: 32, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.12 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Paradox Hook — 1977 Engineers Switched Off Einstein Before Launch */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep22/broll_v03_earth_orbit_v.mp4"
                    imageSrc="media/ep22/broll_v03_earth_orbit_v_poster.jpg"
                    eyebrow="JUNE 23, 1977 · NTS-2 ORBITAL GAMBLE"
                    headline="EINSTEIN SWITCHED OFF"
                    forceLabel=""
                    targetX={540}
                    targetY={920}
                    counterFrom="OFF"
                    counterTo="+38.6 μs"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <circle cx={410} cy={225} r={148} fill="rgba(20,86,166,0.58)" stroke="#FFFFFF" strokeWidth={4} />
                        <line x1={410} y1={225} x2={410} y2={112} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />
                        <line x1={410} y1={225} x2={514} y2={168} stroke={V10_COLORS.crimsonPillBg} strokeWidth={7} strokeLinecap="round" />
                        <text x={410} y={424} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                          RADIO BYPASS SWITCH
                        </text>
                        <text x={410} y={468} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#FFFFFF">
                          20 DAYS WITHOUT RELATIVITY
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_nts2_1977_plate_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep22/plate_01_nts2_1977.jpg"
                    fieldStamp="NAVAL RESEARCH LAB • FIRST SPACE CESIUM CLOCK"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Veteran Builders Refused to Trust Curved Spacetime -> Radio Bypass Switch */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_bypass_compare_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="1977 SYNTHESIZER HARDWARE"
                    headline="WHY BOLT AN OFF-SWITCH?"
                    drawingNumber="CMP 22-S1A"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="SWITCH OFF" title="RAW NEWTONIAN CLOCK" accent="crimson" width={820}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, color: V10_COLORS.line }}>
                          Hardware skeptics left Einstein's frequency offset disabled at liftoff.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep22/rubidium_clock_cutout.png")}
                        style={{ width: 280, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="SWITCH ON" title="RADIO RELATIVITY FIX" accent="brass" width={820} revealStartFrame={8}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: V10_COLORS.brass }}>
                          READY ONLY IF DRIFT APPEARED
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_sat_cad3d_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <GpsBlockIIISatelliteCad3D
                    drawingNumber="CAD 22-S1A"
                    eyebrow="ORBITAL TEST PLATFORM"
                    title="SPACEBORNE ATOMIC CLOCK"
                    vertical
                  />
                ),
              },
              {
                id: "s1_telecom_broll_v1",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_v04_tracking_dish_v.mp4"
                    imageSrc="media/ep22/broll_v04_tracking_dish_v_poster.jpg"
                    fieldStamp="RADIO-COMMANDABLE FREQUENCY SYNTHESIZER"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_nts2_switch_sim_v1",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-S1A"
                    eyebrow="SYNTHESIZER LEFT OFF ON PURPOSE"
                    headline="RAW ORBITAL CLOCK VS EARTH"
                    tone="deep-lab"
                    vertical
                  >
                    <RelativisticClockDriftSim mode="nts2_switch" holdSwitchOff vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_schriever_plate_v",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep22/plate_04_schriever_ops.jpg"
                    fieldStamp="GROUND CONTROL WATCHED EVERY TICK LIVE"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: 20 Days Off — Pulled Ahead +38.6 us/day (Matched Einstein Within 1%) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_orbit_20days_broll_v",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_v03_earth_orbit_v.mp4"
                    imageSrc="media/ep22/broll_v03_earth_orbit_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="20-DAY UNCOMPENSATED RUN"
                      value="+38.6 μs / DAY"
                      sublabel="MATCHED EINSTEIN WITHIN 1%"
                      position="top-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={74}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_dual_clash_sim_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-S1B"
                    eyebrow="SPEED DRAG VS WEAK GRAVITY"
                    headline="GRAVITY PUSHES 6× HARDER"
                    tone="deep-lab"
                    vertical
                  >
                    <RelativisticClockDriftSim mode="dual_clash" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_splitflap_38us_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 22-S1B"
                    eyebrow="DAILY ORBITAL CLOCK GAIN"
                    headline="OVER 38 MICROSECONDS FAST"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 36, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="NET RELATIVITY GAIN"
                        fromValue="−7.2 μs"
                        toValue="+38.6 μs"
                        flipFrame={12}
                        accent="crimson"
                        width={720}
                        fontSize={84}
                      />
                      <Img
                        src={staticFile("media/ep22/gps_satellite_cutout.png")}
                        style={{ width: 320, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_splitflap_1pct_v",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 22-S1C"
                    eyebrow="NRL TELEMETRY VERDICT"
                    headline="CONFIRMED WITHIN 1 PERCENT"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 36, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="MEASURED CLOCK OFFSET"
                        fromValue="0.00E-10"
                        toValue="+4.42E-10"
                        flipFrame={12}
                        accent="brass"
                        width={720}
                        fontSize={82}
                      />
                      <Img
                        src={staticFile("media/ep22/rubidium_clock_cutout.png")}
                        style={{ width: 290, height: 270, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_ground_track_broll_v",
                startFrame: g2[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_v04_tracking_dish_v.mp4"
                    imageSrc="media/ep22/broll_v04_tracking_dish_v_poster.jpg"
                    fieldStamp="ZERO DOUBT LEFT ON THE TELEMETRY STRIP"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: 11 km Off Course -> Switch Flipped ON -> Seamless Loop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_bridge_drift_broll_v",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_v01_bridge_cars_v.mp4"
                    imageSrc="media/ep22/broll_v01_bridge_cars_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="DAILY ERROR WITHOUT FIX"
                      value="11.4 KM / DAY"
                      sublabel="STRAIGHT OFF THE HIGHWAY"
                      position="top-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={74}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_switch_lock_sim_v",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-S1C"
                    eyebrow="DAY 20 · ONE RADIO COMMAND"
                    headline="SIGNAL SNAPPED TO GROUND TIME"
                    tone="deep-lab"
                    vertical
                  >
                    <RelativisticClockDriftSim mode="nts2_switch" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_off_vs_on_compare_v",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE 1977 ORBITAL VERDICT"
                    headline="EINSTEIN LOCKED IN HARDWARE"
                    drawingNumber="CMP 22-S1B"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "center", width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="BYPASS OFF" title="+11.4 KM DAILY ERROR" accent="crimson" width={820}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, color: V10_COLORS.line }}>
                            Raw space cesium raced +38.6 μs/day ahead of Earth labs.
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", top: 10, right: 16, width: 92, height: 74, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" width={92} height={74} startFrame={6} durationFrames={12} />
                        </div>
                      </div>
                      <Img
                        src={staticFile("media/ep22/gps_satellite_cutout.png")}
                        style={{ width: 300, height: 240, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="EVERY GPS SATELLITE TODAY" title="RELATIVITY HARDWIRED" accent="brass" width={820} revealStartFrame={8}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: V10_COLORS.brass }}>
                          PERMANENT −4.57 mHz OFFSET
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_cad3d_finale_v",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <GpsBlockIIISatelliteCad3D
                    drawingNumber="CAD 22-S1F"
                    eyebrow="PERMANENT HARDWARE LOCK"
                    title="GPS BLOCK III BUS"
                    vertical
                  />
                ),
              },
              {
                id: "s1_loop_bridge_broll_v",
                startFrame: g3[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_v02_rocket_launch_v.mp4"
                    imageSrc="media/ep22/broll_v02_rocket_launch_v_poster.jpg"
                    fieldStamp="ONE ORBITAL GAMBLE ANSWERED THE QUESTION"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
