import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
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
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp34Chapter } from "./ep34Data";
import { FlywheelEnergyBankCad3D } from "./Ep34Cad3D";
import { FlywheelEnergyStorageSim } from "./Ep34Sims";
import { EP34_SPECIMEN_STAGES, renderEp34SpecimenSvg } from "./Ep34Specimen";

const TRANS = 16;

export const Ep34Chapter03: React.FC = () => {
  const ch = getEp34Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+3+2+4+4 = 17 shots (ALL <= 5.8s; SpecimenSpine stage 1)
  // ODD-group live clips: broll_11(1), 09(1), 10(1), 01(2:s0.85), 02(2:s1.8), 05(2:s1.8) (0 overlap with Ch02 or Ch04!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 2);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 4);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting={null}
        sceneFoleyCues={[
          { file: "audio/sfx/breaker_snap.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Paradox — 78 MJ Fighter KE / 121 MJ Shot Rating / 100 MW Peak */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_carrier_profile_stagger",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_01_carrier_profile.mp4"
                    imageSrc="media/ep34/broll_01_carrier_profile_poster.jpg"
                    fieldStamp="USS GERALD R. FORD · TWIN A1B NUCLEAR REACTORS (300 MW)"
                    loopVideo={false}
                    startFromSec={0.85}
                  >
                    <BrollKineticStatPill
                      eyebrow="EMALS RATED PULSE"
                      value="121 MJ"
                      sublabel="78 MJ INTO 30 t JET + SHUTTLE & 45 t MARGIN"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_power_bar_chart",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="INSTANTANEOUS POWER WALL"
                    headline="121 MJ IN 2.5 s DEMANDS 100 MW PEAK"
                    drawingNumber="BPE-34-14"
                  >
                    <BlueprintBarChart
                      title="SHIPBOARD ELECTRICAL POWER BUDGET (MW)"
                      subtitle="DIRECT CATAPULT SLAM VS FLYWHEEL TRICKLE-CHARGE ISOLATION"
                      width={1180}
                      height={470}
                      maxValue={300}
                      rows={[
                        { label: "TWIN A1B NUCLEAR GRID TOTAL", value: 300, displayValue: "300 MW", tone: "cyan", unitNote: "WHOLE SHIP" },
                        { label: "DIRECT EMALS LAUNCH SURGE", value: 100, displayValue: "100 MW (DANGER)", tone: "crimson", unitNote: "VOLTAGE SAG" },
                        { label: "FLYWHEEL 45 s TRICKLE DRAW", value: 3, displayValue: "< 3 MW (SAFE)", tone: "brass", unitNote: "0% GRID SAG" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b01_circuit_board_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_11_circuit_power_board.mp4"
                    imageSrc="media/ep34/broll_11_circuit_power_board_poster.jpg"
                    fieldStamp="PHASED-ARRAY RADARS & FLIGHT COMPUTERS · SENSITIVE TO VOLTAGE SAG"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PEAK DRAW"
                      value="100 MW"
                      sublabel="SMALL CITY POWER COMPRESSED INTO 2.5 SECONDS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_power_wall_sim",
                startFrame: g0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GRID ISOLATION ARCHITECTURE"
                    headline="WHY YOU CAN'T PLUG INTO THE REACTOR"
                    drawingNumber="BPE-34-15"
                  >
                    <FlywheelEnergyStorageSim mode="power_wall" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: Failure — Direct Busbar Slam Trips Combat Radars Dark */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_carrier_bow_stagger",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_02_carrier_bow.mp4"
                    imageSrc="media/ep34/broll_02_carrier_bow_poster.jpg"
                    fieldStamp="300 MW NUCLEAR PLANT · DIRECT 100 MW HIT SAGS SHIP BUSBARS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="BUSBAR RISK"
                      value="RADAR TRIP"
                      sublabel="SUDDEN 33% GRID HIT COLLAPSES SHIP VOLTAGE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_grid_vs_flywheel",
                startFrame: g1[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="ENERGY STORAGE TRADEOFF"
                    headline="LITHIUM BATTERIES vs STEEL FLYWHEELS"
                    drawingNumber="BPE-34-16"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep34/cutout_flywheel.png"
                    leftCard={{
                      eyebrow: "NAIVE CHEMICAL OPTION",
                      title: "LITHIUM-ION BATTERY WALLS",
                      statBadge: "THERMAL RUNAWAY",
                      debunked: true,
                      accent: "crimson",
                      body: "Catastrophic fire hazard right beneath an aviation fuel hangar deck with limited pulse life.",
                    }}
                    rightCard={{
                      eyebrow: "CVN-78 PRODUCTION FIX",
                      title: "4× VACUUM STEEL ROTORS",
                      statBadge: "6,400 rpm SAFE",
                      accent: "brass",
                      body: "Zero flammable electrolyte, infinite pulse cycles, and complete reactor bus isolation.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_b02_specimen_s1",
                startFrame: g1[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-34"
                    specimenName="CARRIER CATAPULT EVOLUTION"
                    stages={EP34_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.48}
                    renderSpecimenSvg={renderEp34SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 03: Naive — Rejecting Lithium-Ion Fire Hazard Below Fuel Deck */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03_cad_flywheel_charge",
                startFrame: g2[0],
                render: () => <FlywheelEnergyBankCad3D focus="rotor_charge" />,
              },
              {
                id: "ch03_b03_winch_drum_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_09_steel_winch_cable.mp4"
                    imageSrc="media/ep34/broll_09_steel_winch_cable_poster.jpg"
                    fieldStamp="HEAVY NAVAL ROTATING MACHINERY · ZERO CHEMICAL FIRE RISK"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RECHARGE WINDOW"
                      value="45 s"
                      sublabel="GENTLE < 3 MW TRICKLE BETWEEN LAUNCHES"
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

        {/* BEAT 04: Mechanism — 45 s Trickle Charge to 6,400 rpm */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_turbine_stagger",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_05_jet_turbine_fan.mp4"
                    imageSrc="media/ep34/broll_05_jet_turbine_fan_poster.jpg"
                    fieldStamp="HIGH-SPEED ROTATIONAL INERTIA · E = ½ · I · ω²"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="PEAK ROTOR SPEED"
                      value="6,400 rpm"
                      sublabel="SEALED INSIDE VACUUM HOUSING ON MAGNETIC BEARINGS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_flywheel_dump_sim",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ROTATIONAL KINETIC STORAGE · E = ½ I ω²"
                    headline="6,400 -> 4,300 rpm DUMPS 55% ENERGY"
                    drawingNumber="BPE-34-17"
                  >
                    <FlywheelEnergyStorageSim mode="flywheel_dump" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b04_pulley_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_10_overhead_pulley.mp4"
                    imageSrc="media/ep34/broll_10_overhead_pulley_poster.jpg"
                    fieldStamp="MOTOR -> GENERATOR REVERSAL IN MILLISECONDS AT LAUNCH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SQUARED VELOCITY LAW"
                      value="ω² SCALING"
                      sublabel="33% SPEED DROP RELEASES 55% STORED ENERGY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_vacuum_housing_spec",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO AIR DRAG · ZERO FIRE RISK"
                    headline="FOUR SEALED VACUUM STEEL CHAMBERS"
                    drawingNumber="BPE-34-17B"
                  >
                    <div style={{ display: "flex", gap: 40, alignItems: "center", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="45-SECOND CHARGE"
                        title="MOTOR MODE (< 3 MW)"
                        statBadge="6,400 rpm PEAK"
                        accent="brass"
                        width={510}
                        revealStartFrame={2}
                      >
                        Magnetic bearings suspend the heavy carbon-steel rotor inside hard vacuum between launches.
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="2.5-SECOND LAUNCH"
                        title="GENERATOR MODE (100 MW)"
                        statBadge="121 MJ RATED PULSE"
                        accent="crimson"
                        width={510}
                        revealStartFrame={6}
                      >
                        Instant mode flip harvests rotational inertia without letting the reactor grid flinch.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Reveal — 6,400 -> 4,300 rpm Pulse Dump & Zero Grid Flinch */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05_splitflap_rpm",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="2.5-SECOND DISCHARGE PULSE"
                    headline="FOUR ROTORS DUMP 121 MJ ON COMMAND"
                    drawingNumber="BPE-34-18"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep34/cutout_flywheel.png")}
                        style={{ width: 360, height: 360, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.5))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="FLYWHEEL SPIN DROOP (2.5 s SHOT)"
                          fromValue="6,400 rpm"
                          toValue="4,300 rpm"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={58}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="ENERGY RELEASED"
                          title="55% KINETIC ENERGY DUMP"
                          statBadge="0% NUCLEAR GRID SAG"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Because E scales with ω², dropping from 6,400 to 4,300 rpm releases 55% of stored charge cleanly.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_cad_flywheel_dump",
                startFrame: g4[1],
                render: () => <FlywheelEnergyBankCad3D focus="pulse_dump" />,
              },
              {
                id: "ch03_b05_grid_isolation_sim",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ISOLATED SHIPBOARD REACTORS"
                    headline="ZERO VOLTAGE SAG ACROSS COMBAT RADARS"
                    drawingNumber="BPE-34-18B"
                  >
                    <FlywheelEnergyStorageSim mode="power_wall" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_bridge_cyclo",
                startFrame: g4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT: TAMING DRIFTING AC"
                    headline="HOW RAW ROTOR POWER FEEDS A MAGNETIC RAIL"
                    drawingNumber="BPE-34-19"
                  >
                    <div style={{ display: "flex", gap: 40, alignItems: "center", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="SLOWING GENERATOR OUTPUT"
                        title="SLIDING VOLTAGE & Hz"
                        statBadge="6,400 -> 4,300 rpm"
                        accent="crimson"
                        width={510}
                        revealStartFrame={2}
                      >
                        As rotors decelerate, raw AC frequency drops rapidly — unusable without power electronics.
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="SOLID-STATE BRIDGE"
                        title="CYCLOCONVERTER CABINETS"
                        statBadge="3-PHASE PULSE"
                        accent="brass"
                        width={510}
                        revealStartFrame={6}
                      >
                        High-current switches slice drifting AC into a razor-clean traveling electromagnetic wave.
                      </BlueprintSpecCard>
                    </div>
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
