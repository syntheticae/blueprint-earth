import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintCompareBeat, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp34Short } from "./ep34Data";
import { FlywheelEnergyBankCad3D } from "./Ep34Cad3D";
import { FlywheelEnergyStorageSim, LinearMotorTravelWaveSim } from "./Ep34Sims";

const TRANS = 10;

export const Ep34Short1Vertical: React.FC = () => {
  const short = getEp34Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+4+5+3+3 = 19 shots (ALL <= 3.28s <= 3.6s; 100% native 1080x1920 portrait B-roll; 0 adjacent clip repeats)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 5);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 3);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — Why Can't Your Carrier Fire 100 MW in 2.5 s Straight from Reactors? */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep34/broll_v01_carrier_bow_v.mp4"
                    imageSrc="media/ep34/broll_v01_carrier_bow_v_poster.jpg"
                    eyebrow="NUCLEAR CARRIER · EMALS POWER WALL"
                    headline={"100\u00A0MW IN 2.5\u00A0s."}
                    forceLabel=""
                    targetX={400}
                    targetY={900}
                    counterFrom="300 MW"
                    counterTo="100 MW HIT"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "74%", height: "74%", marginRight: "auto", marginLeft: 56 }}>
                        <circle cx={360} cy={305} r={215} fill="none" stroke="#38BDF8" strokeWidth={4.5} strokeDasharray="12 8" />
                        <circle cx={360} cy={305} r={140} fill="none" stroke={V10_COLORS.brass} strokeWidth={5.5} />
                        <circle cx={360} cy={305} r={74} fill="rgba(217,30,54,0.52)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={360} y={318} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
                          100 MW
                        </text>
                        <text x={360} y={582} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={23} fontWeight={700} fill={V10_COLORS.brass}>
                          121 MJ SHOT IN 2.5 s
                        </text>
                        <text x={360} y={642} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          DIRECT DRAW TRIPS RADARS
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_carrier_sunset_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v02_carrier_sunset_v.mp4"
                    imageSrc="media/ep34/broll_v02_carrier_sunset_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TWIN A1B REACTORS"
                      value="300 MW"
                      sublabel="STILL CANNOT ABSORB ONE 100 MW PULSE"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_cad_charge_v",
                startFrame: g0[2],
                render: () => <FlywheelEnergyBankCad3D vertical focus="rotor_charge" />,
              },
              {
                id: "s1_b1_fighter_blue_v",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v03_fighter_blue_v.mp4"
                    imageSrc="media/ep34/broll_v03_fighter_blue_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CATAPULT DEMAND"
                      value="100 MW"
                      sublabel="CITY-SCALE POWER IN TWO HEARTBEATS"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Paradox — Main Busbar Voltage Sag Trips Combat Radars Dark */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_grid_compare_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="SHIPBOARD VOLTAGE RISK"
                    headline={"DIRECT GRID vs FLYWHEEL"}
                    drawingNumber="S1-02"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="DIRECT BUSBAR DRAW"
                      title="100 MW REACTOR SLAM"
                      statBadge="RADARS TRIP DARK"
                      debunked
                      accent="crimson"
                      width={730}
                      revealStartFrame={0}
                    >
                      Yanking a third of ship power in 2.5 s crashes voltage across combat computers.
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="ISOLATED BUFFER"
                      title="4× STEEL FLYWHEELS"
                      statBadge="< 3 MW TRICKLE"
                      accent="brass"
                      width={730}
                      revealStartFrame={4}
                    >
                      Recharges quietly over 45 s so nuclear busbars never feel the launch shock.
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b2_fighter_ocean_v",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v04_fighter_ocean_v.mp4"
                    imageSrc="media/ep34/broll_v04_fighter_ocean_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="VOLTAGE COLLAPSE"
                      value="BUSBAR SAG"
                      sublabel="KNOCKS PHASED-ARRAY RADARS OFFLINE"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b2_power_wall_sim_v",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FLYWHEEL ENERGY BANK"
                    headline={"4× 6,400\u00A0rpm STEEL DISCS"}
                    drawingNumber="S1-03"
                    vertical
                  >
                    <FlywheelEnergyStorageSim mode="power_wall" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_steel_sparks_v",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v06_steel_sparks_v.mp4"
                    imageSrc="media/ep34/broll_v06_steel_sparks_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO LITHIUM FIRE"
                      value="STEEL ONLY"
                      sublabel="SAFE BELOW AN AVIATION FUEL DECK"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Mechanism — 45 s Trickle Charge to 6,400 rpm */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_lithium_vs_rotor_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WHY MECHANICAL BATTERIES WIN"
                    headline={"BATTERIES vs VACUUM DISCS"}
                    drawingNumber="S1-04"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="LITHIUM CELLS"
                      title="THERMAL FIRE HAZARD"
                      statBadge="BANNED BELOW FUEL"
                      debunked
                      accent="crimson"
                      width={730}
                      revealStartFrame={0}
                    >
                      Flammable electrolyte cells cannot sit safely beneath a jet-fuel hangar deck.
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="VACUUM CONTAINMENT"
                      title="4× DISC ALTERNATORS"
                      statBadge="6,400 rpm SPIN"
                      accent="brass"
                      width={730}
                      revealStartFrame={4}
                    >
                      45 s low-power trickle charges rotors on magnetic bearings with zero fire risk.
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b3_fighter_clouds_v",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v05_fighter_clouds_v.mp4"
                    imageSrc="media/ep34/broll_v05_fighter_clouds_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RECHARGE CYCLE"
                      value="45 s"
                      sublabel="GENTLE TRICKLE UP TO 6,400 rpm"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_splitflap_rpm_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MECHANICAL ENERGY STORAGE"
                    headline={"45\u00A0s CHARGE -> 6,400\u00A0rpm"}
                    drawingNumber="S1-05"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep34/cutout_flywheel.png")}
                        style={{ width: 320, height: 320, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(4,12,26,0.5))" }}
                      />
                      <BlueprintSplitFlap
                        label="VACUUM DISC ROTOR SPEED"
                        fromValue="4,300 rpm"
                        toValue="6,400 rpm"
                        flipFrame={4}
                        flipDuration={14}
                        width={680}
                        fontSize={56}
                        accent="brass"
                      />
                      <BlueprintSpecCard
                        eyebrow="SQUARED ENERGY LAW"
                        title="121 MJ READY TO FIRE"
                        statBadge="4× ROTORS BANKED"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Rotational energy scales with ω², banking a full launch charge safely below deck.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_carrier_bow_stagger_v",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v01_carrier_bow_v.mp4"
                    imageSrc="media/ep34/broll_v01_carrier_bow_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="DECK STATUS"
                      value="ARMED"
                      sublabel="4 ROTORS READY FOR 2.5 s DUMP"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_cad_vacuum_v",
                startFrame: g2[4],
                render: () => <FlywheelEnergyBankCad3D vertical focus="rotor_charge" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Reveal — All Four Discs Flip to Generators & Dump 121 MJ */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_flywheel_dump_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="2.5-SECOND GENERATOR DUMP"
                    headline={"121\u00A0MJ INTO THE RAIL"}
                    drawingNumber="S1-06"
                    vertical
                  >
                    <FlywheelEnergyStorageSim mode="flywheel_dump" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_cad_dump_v",
                startFrame: g3[1],
                render: () => <FlywheelEnergyBankCad3D vertical focus="pulse_dump" />,
              },
              {
                id: "s1_b4_fighter_blue_stagger_v",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v03_fighter_blue_v.mp4"
                    imageSrc="media/ep34/broll_v03_fighter_blue_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="INSTANT LAUNCH"
                      value="121 MJ"
                      sublabel="DUMPED INTO THE MAGNETIC TRACK IN 2.5 s"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Loop — Nuclear Grid Never Flinches -> Seamless Loop Back to Hook */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_travel_wave_sim_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ELECTROMAGNETIC LAUNCH RAIL"
                    headline={"ZERO NUCLEAR GRID SAG"}
                    drawingNumber="S1-07"
                    vertical
                  >
                    <LinearMotorTravelWaveSim mode="travel_wave" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b5_splitflap_zero_sag_v",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ISOLATED REACTOR BUS"
                    headline={"THE SHIP NEVER FLINCHES"}
                    drawingNumber="S1-08"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep34/cutout_shuttle.png")}
                        style={{ width: 340, height: 260, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(4,12,26,0.5))" }}
                      />
                      <BlueprintSplitFlap
                        label="NUCLEAR GRID VOLTAGE DROP"
                        fromValue="100 MW"
                        toValue="0% SAG"
                        flipFrame={4}
                        flipDuration={14}
                        width={680}
                        fontSize={58}
                        accent="brass"
                      />
                      <BlueprintSpecCard
                        eyebrow="MECHANICAL BUFFER"
                        title="4× SPINNING STEEL DISCS"
                        statBadge="SOLVES THE POWER WALL"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Tricks a 300 MW nuclear warship into firing 100 MW pulses cleanly every 45 s.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b5_carrier_sunset_stagger_v",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v02_carrier_sunset_v.mp4"
                    imageSrc="media/ep34/broll_v02_carrier_sunset_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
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
