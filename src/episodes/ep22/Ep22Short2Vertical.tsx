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
import { GpsBlockIIISatelliteCad3D, RubidiumAtomicClockCad3D } from "./Ep22Cad3D";
import { FactoryDetuneFrequencySim, RelativisticClockDriftSim } from "./Ep22Sims";

const TRANS = 10;

export const Ep22Short2Vertical: React.FC = () => {
  const short = getEp22Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [6.60, 15.87, 15.17, 11.37] -> every shot 2.84s..3.30s (strictly <= 3.6s ceiling!)
  const g0 = buildShotGrid(seqDur[0], 2);
  const g1 = buildShotGrid(seqDur[1], 5);
  const g2 = buildShotGrid(seqDur[2], 5);
  const g3 = buildShotGrid(seqDur[3], 4);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 32, volume: 0.13 },
          { file: "audio/sfx/sonar_ping.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 36, volume: 0.12 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Paradox Hook — Cleanroom Engineers Break GPS Clocks Before Launch */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep22/broll_v01_bridge_cars_v.mp4"
                    imageSrc="media/ep22/broll_v01_bridge_cars_v_poster.jpg"
                    eyebrow="IS-GPS-200 CLEANROOM PARADOX"
                    headline="BROKEN BEFORE LAUNCH"
                    forceLabel=""
                    targetX={540}
                    targetY={920}
                    counterFrom="10.230 MHz"
                    counterTo="−4.57 mHz"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={92} y={180} width={636} height={240} rx={12} fill="rgba(20,86,166,0.58)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={410} y={280} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={35} fontWeight={700} fill={V10_COLORS.brass}>
                          10.22999999543 MHz
                        </text>
                        <text x={410} y={348} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={38} fontWeight={700} fill="#FFFFFF">
                          DELIBERATELY DETUNED SLOW
                        </text>
                        <text x={410} y={488} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill={V10_COLORS.brass}>
                          STOPS 11.4 KM DAILY DRIFT
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_cleanroom_plate_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep22/plate_02_cleanroom_gps.jpg"
                    fieldStamp="AEROSPACE CLEANROOM • $1M RUBIDIUM CALIBRATION"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Deliberate Factory Detune -> Fails Colorado Earth Specs All Afternoon */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_rubidium_cad3d_v",
                startFrame: g1[0],
                render: () => (
                  <RubidiumAtomicClockCad3D
                    drawingNumber="CAD 22-S2A"
                    eyebrow="6.835 GHz ATOMIC STANDARD"
                    title="RUBIDIUM VAPOR CORE"
                    vertical
                  />
                ),
              },
              {
                id: "s2_factory_broken_sim_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-S2A"
                    eyebrow="GROUND TEST BENCH · 0 KM"
                    headline="BUILT TO FAIL EARTH SPECS"
                    tone="deep-lab"
                    vertical
                  >
                    <FactoryDetuneFrequencySim mode="ground_broken" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_rubidium_bench_plate_v",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep22/plate_03_rubidium_bench.jpg"
                    fieldStamp="COLORADO TEST BENCH • DETUNED −4.57 MILLIHERTZ"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_splitflap_detune_v",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 22-S2A"
                    eyebrow="CLEANROOM PRE-LAUNCH CUT"
                    headline="4.46 PARTS IN 10 BILLION SLOW"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 36, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="FACTORY FREQUENCY CUT"
                        fromValue="0.00 mHz"
                        toValue="−4.57 mHz"
                        flipFrame={12}
                        accent="crimson"
                        width={720}
                        fontSize={84}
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
                id: "s2_earth_fail_compare_v",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WHY BREAK A $1M CLOCK?"
                    headline="WRONG HERE · RIGHT IN SPACE"
                    drawingNumber="CMP 22-S2A"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "center", width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="ON COLORADO BENCH" title="FAILS ATOMIC SPEC" accent="crimson" width={820}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, color: V10_COLORS.line }}>
                            Set to 10.22999999543 MHz — deliberately sluggish under Earth gravity.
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
                      <BlueprintSpecCard eyebrow="20,200 KM UP" title="SPACETIME LIFTS IT" accent="brass" width={820} revealStartFrame={8}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: V10_COLORS.brass }}>
                          EXACT 10.23000000000 MHz
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: 20,200 km Up — Velocity Slowdown vs 6x Stronger Gravity Speedup */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_orbit_climb_broll_v",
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
                      eyebrow="ORBITAL RELATIVITY"
                      value="6.4× GRAVITY"
                      sublabel="OVERWHELMS VELOCITY SLOWDOWN"
                      position="top-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={74}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_dual_clash_sim_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-S2B"
                    eyebrow="SPECIAL VS GENERAL RELATIVITY"
                    headline="GRAVITY WINS OVER 6 TO 1"
                    tone="deep-lab"
                    vertical
                  >
                    <RelativisticClockDriftSim mode="dual_clash" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_splitflap_clash_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 22-S2B"
                    eyebrow="DUELING SPACETIME FORCES"
                    headline="GRAVITY BEATS SPEED 6 TO 1"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 36, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="NET DAILY GAIN IN ORBIT"
                        fromValue="−7.2 μs"
                        toValue="+38.6 μs"
                        flipFrame={12}
                        accent="brass"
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
                id: "s2_sat_cad3d_v",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <GpsBlockIIISatelliteCad3D
                    drawingNumber="CAD 22-S2B"
                    eyebrow="MEDIUM EARTH ORBIT · 14,000 KM/H"
                    title="TIME SPEEDS UP IN SPACE"
                    vertical
                  />
                ),
              },
              {
                id: "s2_telecom_broll_v",
                startFrame: g2[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_v04_tracking_dish_v.mp4"
                    imageSrc="media/ep22/broll_v04_tracking_dish_v_poster.jpg"
                    fieldStamp="MILLIONS OF RECEIVERS NEED NANOSECOND LOCK"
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

        {/* BEAT 04: Weak Gravity Lifts Sluggish Clock Onto Ground Time -> Seamless Loop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_bridge_water_broll_v",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_v02_rocket_launch_v.mp4"
                    imageSrc="media/ep22/broll_v02_rocket_launch_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="UNCORRECTED DAILY DRIFT"
                      value="11.4 KM / DAY"
                      sublabel="BLUE DOT DROPPED IN OPEN WATER"
                      position="top-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={72}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_orbit_sync_sim_v",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-S2C"
                    eyebrow="WEAK GRAVITY COMPENSATION"
                    headline="GRAVITY RESTORES 10.23 MHz"
                    tone="deep-lab"
                    vertical
                  >
                    <FactoryDetuneFrequencySim mode="orbit_sync" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_payoff_compare_v",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="CURVED SPACETIME ENGINEERING"
                    headline="BROKEN HERE · EXACT IN ORBIT"
                    drawingNumber="CMP 22-S2B"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="PRE-LAUNCH BENCH" title="−4.57 MILLIHERTZ SLOW" accent="crimson" width={820}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, color: V10_COLORS.line }}>
                          Deliberately broken in the cleanroom so gravity has room to lift it.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep22/rubidium_clock_cutout.png")}
                        style={{ width: 280, height: 250, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="AT 20,200 KM ORBIT" title="PERFECT GROUND LOCK" accent="brass" width={820} revealStartFrame={8}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: V10_COLORS.brass }}>
                          ZERO 11-KM RELATIVISTIC DRIFT
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_loop_cleanroom_plate_v",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep22/plate_02_cleanroom_gps.jpg"
                    fieldStamp="DOWN ON EARTH IT SOUNDS BACKWARDS..."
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
