import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  LiveFootageKineticSlam,
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintBarChart,
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp34Chapter } from "./ep34Data";
import { EmalsTrackShuttleCad3D } from "./Ep34Cad3D";
import { LinearMotorTravelWaveSim } from "./Ep34Sims";

const TRANS = 16;

export const Ep34Chapter01: React.FC = () => {
  const ch = getEp34Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 6+3+2+3+4 = 18 shots (>= 8 rapid cuts in 0-30s, ALL <= 6.2s)
  // ODD-group live clips (1st use): broll_01, 02, 03, 04, 05, 06, 07 (0 overlap with Ch02!)
  const g0 = buildShotGrid(seqDur[0], 6);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 2);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 4);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/blueprint_unfold.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: LiveFootageKineticSlam Daylight Cold Open (Rotated Archetype) — The 90 m Trap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b01_live_slam_open",
                startFrame: g0[0],
                render: () => (
                  <LiveFootageKineticSlam
                    videoSrc="media/ep34/broll_01_carrier_profile.mp4"
                    imageSrc="media/ep34/broll_01_carrier_profile_poster.jpg"
                    lightingMode="daylight"
                    eyebrow="CVN-78 FLIGHT DECK // 90 m LAUNCH PARADOX"
                    lines={["30 TONS TO 260 km/h", "IN 90 METERS OF STEEL"]}
                    subline="WHY FULL AFTERBURNERS STILL DROP YOU INTO THE ATLANTIC"
                  />
                ),
              },
              {
                id: "ch01_b01_carrier_bow_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_02_carrier_bow.mp4"
                    imageSrc="media/ep34/broll_02_carrier_bow_poster.jpg"
                    fieldStamp="FLOATING RUNWAY · SHORTER THAN ONE FOOTBALL FIELD"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DECK STROKE"
                      value="90 m"
                      sublabel="VS 2,400 m CONCRETE RUNWAY ON LAND"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_runway_vs_deck",
                startFrame: g0[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="TAKEOFF DISTANCE PARADOX"
                    headline="AIRBASE CONCRETE vs FLOATING STEEL"
                    drawingNumber="BPE-34-01"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep34/cutout_shuttle.png"
                    leftCard={{
                      eyebrow: "LAND AIRBASE RUNWAY",
                      title: "2,400 m CONCRETE STRIP",
                      statBadge: "26.7× LONGER",
                      accent: "brass",
                      body: "Twin afterburners gradually push a 30 t Super Hornet up to 260 km/h takeoff speed.",
                    }}
                    rightCard={{
                      eyebrow: "AIRCRAFT CARRIER BOW",
                      title: "90 m WET STEEL DECK",
                      statBadge: "ENGINES ALONE FAIL",
                      debunked: true,
                      accent: "crimson",
                      body: "Without a catapult, full afterburners barely cross 100 km/h before plunging off the bow.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_b01_turbine_fan_broll",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_05_jet_turbine_fan.mp4"
                    imageSrc="media/ep34/broll_05_jet_turbine_fan_poster.jpg"
                    fieldStamp="MAX AFTERBURNER · STILL 160 km/h SHORT OF FLYING SPEED"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="FORGED TOW SHUTTLE"
                      sublabel="DOES 80% OF THE LAUNCH WORK"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={140}
                      stickerSrc="media/ep34/cutout_shuttle.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_carrier_deck_plate",
                startFrame: g0[4],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep34/plate_01_carrier_deck.jpg"
                    fieldStamp="WATER-COOLED BLAST DEFLECTOR · CATAPULT 1 READY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BOW SPEED TARGET"
                      value="260 km/h"
                      sublabel="72 m/s REQUIRED BEFORE NOSE WHEELS LEAVE STEEL"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_curve_preview_sim",
                startFrame: g0[5],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CATAPULT FORCE PROFILE"
                    headline="WHY SMOOTH 3.0 g BEATS STEAM SHOCKS"
                    drawingNumber="BPE-34-04"
                  >
                    <LinearMotorTravelWaveSim mode="steam_vs_emals" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: Paradox — 100 km/h Plunge vs 260 km/h Flying Speed */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b02_fighter_sky_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_03_fighter_blue_sky.mp4"
                    imageSrc="media/ep34/broll_03_fighter_blue_sky_poster.jpg"
                    fieldStamp="SWEPT WINGS NEED 72 m/s AIRFLOW TO GENERATE 30 t LIFT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="JET ENGINE ONLY"
                      value="100 km/h"
                      sublabel="STALLS STRAIGHT INTO THE ATLANTIC"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b02_runway_bar_chart",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RUNWAY SCALE COMPARISON"
                    headline="2,400 m ON LAND vs 90 m AT SEA"
                    drawingNumber="BPE-34-02"
                  >
                    <BlueprintBarChart
                      title="REQUIRED LAUNCH DISTANCE & BOW SPEED"
                      subtitle="30,000 kg LOADED STRIKE FIGHTER · SEA-LEVEL AIRFLOW"
                      width={1180}
                      height={470}
                      maxValue={260}
                      rows={[
                        { label: "JET ENGINES ONLY (90 m)", value: 100, displayValue: "100 km/h (FAIL)", tone: "crimson", unitNote: "DROPS OFF BOW" },
                        { label: "MINIMUM FLYING SPEED", value: 260, displayValue: "260 km/h (72 m/s)", tone: "brass", unitNote: "30 t WING LIFT" },
                        { label: "EMALS BOW EXIT SPEED", value: 260, displayValue: "260 ±5 km/h", tone: "cyan", unitNote: "2.5 s STROKE" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b02_runway_roll_broll",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_07_jet_runway_roll.mp4"
                    imageSrc="media/ep34/broll_07_jet_runway_roll_poster.jpg"
                    fieldStamp="LAND AIRPORTS GRANT 26× MORE ROOM TO ACCELERATE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TIME BUDGET"
                      value="2.5 s"
                      sublabel="FROM DEAD STOP TO 72 m/s OVER 90 m"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 03: Tension — 2.5 Seconds Clock & 3 g Kinematics */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b03_splitflap_kinematics",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FLIGHT-DECK KINEMATICS · d = ½ v t"
                    headline="0 -> 72 m/s IN JUST 2.5 SECONDS"
                    drawingNumber="BPE-34-03"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep34/cutout_shuttle.png")}
                        style={{ width: 410, height: 310, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.5))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="LAUNCH STROKE TIME (90 m)"
                          fromValue="0.0 s"
                          toValue="2.5 s"
                          flipFrame={6}
                          flipDuration={18}
                          width={480}
                          fontSize={62}
                          accent="crimson"
                        />
                        <BlueprintSpecCard
                          eyebrow="SUSTAINED ACCELERATION"
                          title="29 m/s² = 3.0 g"
                          statBadge="3× BODY WEIGHT"
                          accent="brass"
                          width={480}
                          revealStartFrame={4}
                        >
                          Pins the pilot deep into the ejection seat from dead stop to bow exit.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b03_cockpit_approach_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_06_cockpit_approach.mp4"
                    imageSrc="media/ep34/broll_06_cockpit_approach_poster.jpg"
                    fieldStamp="COCKPIT VIEW · 3.0 g FORWARD THRUST ACROSS THE BOW"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DECK ACCELERATION"
                      value="29 m/s²"
                      sublabel="EQUAL TO 3.0 g FOR 2.5 SECONDS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Mechanism — Holdback Bar & 350 kN Snap Tension */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b04_holdback_spec",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="NOSE-GEAR LOCK SEQUENCE"
                    headline="HOLDBACK BAR vs LAUNCH BAR"
                    drawingNumber="BPE-34-05"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep34/cutout_shuttle.png"
                    leftCard={{
                      eyebrow: "BEHIND NOSE GEAR",
                      title: "CALIBRATED HOLDBACK BAR",
                      statBadge: "350 kN RELEASE",
                      accent: "crimson",
                      body: "Anchors the fighter at full afterburner until catapult pull spikes past 350 kN, then snaps cleanly free.",
                    }}
                    rightCard={{
                      eyebrow: "AHEAD OF NOSE GEAR",
                      title: "FORGED STEEL SHUTTLE",
                      statBadge: "30,000 kg LOAD",
                      accent: "brass",
                      body: "Recessed steel shuttle grips the launch bar and drives the aircraft down all 90 m of deck track.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_b04_cad_stator_tease",
                startFrame: g3[1],
                render: () => <EmalsTrackShuttleCad3D focus="stator_wave" />,
              },
              {
                id: "ch01_b04_fighter_clouds_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_04_fighter_clouds.mp4"
                    imageSrc="media/ep34/broll_04_fighter_clouds_poster.jpg"
                    fieldStamp="AIRBORNE AT 260 km/h · NOSE GEAR RETRACTS OVER OPEN OCEAN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LAUNCH MASS"
                      value="30,000 kg"
                      sublabel="FLUNG INTO SKY AT 350+ kN PEAK PULL"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Reveal — Bridge to 70 Years of Steam */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b05_steam_bridge_plate",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep34/plate_02_steam_launch.jpg"
                    fieldStamp="70 YEARS OF C-13 STEAM CATAPULTS · UNTIL PHYSICS BROKE THE DESIGN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LEGACY ERA"
                      value="70 YEARS"
                      sublabel="NUCLEAR STEAM CARRIED THE LOAD — AT A BRUTAL COST"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b05_splitflap_energy",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT: THE STEAM WALL"
                    headline="WHY BRUTAL STEAM HIT ITS LIMIT"
                    drawingNumber="BPE-34-06"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep34/cutout_shuttle.png")}
                        style={{ width: 400, height: 300, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(4,12,26,0.5))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="USEFUL STEAM LAUNCH EFFICIENCY"
                          fromValue="100%"
                          toValue="5%"
                          flipFrame={6}
                          flipDuration={18}
                          width={460}
                          fontSize={64}
                          accent="crimson"
                        />
                        <BlueprintSpecCard
                          eyebrow="THE HIDDEN COST"
                          title="95% LOST AS SCALDING FOG"
                          statBadge="600 kg WATER / SHOT"
                          accent="crimson"
                          width={460}
                          revealStartFrame={4}
                        >
                          Blind cylinder explosions slam fighters at 4.5 g and rip apart lightweight drones.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b05_cad_shuttle_close",
                startFrame: g4[2],
                render: () => <EmalsTrackShuttleCad3D focus="shuttle_blade" />,
              },
              {
                id: "ch01_b05_deck_ready_blueprint",
                startFrame: g4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BELOW THE FLIGHT DECK"
                    headline="90 m SLOT · WHERE STEAM HIT ITS WALL"
                    drawingNumber="BPE-34-06B"
                  >
                    <LinearMotorTravelWaveSim mode="travel_wave" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
