import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { PrimarySourceProofCard } from "../../components/v9/PrimarySourceProofCard";
import {
  BlueprintMechanismBeat,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp32Chapter } from "./ep32Data";
import { WaterTankRigCad3D } from "./Ep32Cad3D";
import { StressConcentrationCrackSim, WaterTankFatigueRigSim } from "./Ep32Sims";
import { EP32_SPECIMEN_STAGES, renderEp32SpecimenSvg } from "./Ep32Specimen";

const TRANS = 16;

export const Ep32Chapter03: React.FC = () => {
  const ch = getEp32Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats [17.1, 18.0, 11.4, 14.9, 27.9] -> 3+3+3+3+5 = 17 shots (ALL <= 5.58s < 6.2s; 0 overlap with Ch02; 1st use: 09,10,12; staggered 2nd use: 08,07,01 @ 1.6s)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 5);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        openingSting={null}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Royal Navy Salvage of 70% of G-ALYP from 150 m */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_salvage_ship_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_10_salvage_ship_bow.mp4"
                    imageSrc="media/ep32/broll_10_salvage_ship_bow_poster.jpg"
                    fieldStamp="ROYAL NAVY SALVAGE FLEET · TYRRHENIAN SEA DREDGING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ELBA SEABED RECOVERY"
                      value="70% RECOVERED"
                      sublabel="HAULED UP FROM 150 m DEPTH VIA UNDERWATER TV"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={160}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_med_sea_broll",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_09_mediterranean_sea.mp4"
                    imageSrc="media/ep32/broll_09_mediterranean_sea_poster.jpg"
                    fieldStamp="150 m BELOW WAVES · THOUSANDS OF ALUMINUM FRAGMENTS"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="FARNBOROUGH JIGSAW"
                      sublabel="BOLTED ONTO WOODEN SKELETON"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={160}
                      stickerSrc="media/ep32/cutout_square_window.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_salvage_boat_stagger",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_08_ocean_salvage_boat.mp4"
                    imageSrc="media/ep32/broll_08_ocean_salvage_boat_poster.jpg"
                    fieldStamp="FORENSIC BREAKTHROUGH · SOOT ONLY ON ALREADY-TORN EDGES"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="CRUCIAL CLUE"
                      value="HULL BURST 1ST"
                      sublabel="FIRE IGNITED ONLY AFTER CABIN EXPLODED"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={160}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: Sir Arnold Hall's Compressed Air Problem */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_air_vs_water_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FORENSIC PHYSICS TRAP"
                    headline="COMPRESSED AIR SHREDS THE ORIGIN CRACK"
                    drawingNumber="BPE-32-13"
                  >
                    <WaterTankFatigueRigSim mode="air_vs_water" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b02_primary_source_card",
                startFrame: g1[1],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="RAE FARNBOROUGH COURT OF INQUIRY"
                    dateLabel="FEBRUARY 1955 REPORT"
                    headline="SIR ARNOLD HALL'S FULL-SCALE WATER TANK"
                    quoteLines={[
                      "Because air is compressible, explosive rupture in air destroys the fracture origin;",
                      "incompressible water drops immediately to zero pressure the instant tearing begins.",
                    ]}
                    highlightPhrase="incompressible water drops immediately to zero pressure"
                    citation="1955 RAE Farnborough Inquiry · G-ALYU 1.1M L Steel Pool"
                    pointerLabel="ZERO BLAST SHRED"
                    companionStickerSrc="media/ep32/cutout_water_tank_rig.png"
                  />
                ),
              },
              {
                id: "ch03_b02_versus_air_water",
                startFrame: g1[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="PRESSURE TEST MEDIUM"
                    headline="COMPRESSED GAS vs INCOMPRESSIBLE WATER"
                    drawingNumber="BPE-32-14"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "COMPRESSED AIR RIG",
                      title: "BLASTS LIKE DYNAMITE",
                      statBadge: "SHREDS CLUES",
                      debunked: true,
                      accent: "crimson",
                      body: "Stored elastic energy in compressed cabin gas rips the whole hull into confetti the instant a tiny crack opens.",
                    }}
                    rightCard={{
                      eyebrow: "WATER-FILLED POOL",
                      title: "57 → 0 kPa INSTANTLY",
                      statBadge: "FREEZES CRACK",
                      accent: "brass",
                      body: "Incompressible liquid releases one tiny squirt through the split, halting tearing and freezing the exact origin point.",
                    }}
                    cutoutSrc="media/ep32/cutout_water_tank_rig.png"
                    cutoutWidth={320}
                    cutoutHeight={260}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 03: The 34 m Steel Swimming Pool & 1.1 Million Liters */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03_hangar_plate",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep32/plate_02_water_tank_hangar.jpg"
                    fieldStamp="MAY 1954 · RAE FARNBOROUGH 34 m STEEL TEST TANK"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WELDED IN 6 WEEKS"
                      value="1.1M LITERS"
                      sublabel="INTACT COMET G-ALYU SUBMERGED INSIDE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03_water_tank_cad3d",
                startFrame: g2[1],
                render: () => <WaterTankRigCad3D />,
              },
              {
                id: "ch03_b03_water_bubbles_broll",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_12_water_bubbles_press.mp4"
                    imageSrc="media/ep32/broll_12_water_bubbles_press_poster.jpg"
                    fieldStamp="INCOMPRESSIBLE HYDRAULIC FLUID · ZERO STORED BLAST ENERGY"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="SUBMERGED FUSELAGE"
                      sublabel="WATER INSIDE & OUTSIDE HULL"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep32/cutout_water_tank_rig.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: 24/7 Hydraulic Wing Flexing & 5-Minute Simulated Flights */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_tank_cycles_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ACCELERATED FATIGUE RIG"
                    headline="1 FULL FLIGHT CYCLE EVERY 5 MINUTES"
                    drawingNumber="BPE-32-15"
                  >
                    <WaterTankFatigueRigSim mode="tank_cycles" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b04_wing_high_stagger",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_07_wing_high_altitude.mp4"
                    imageSrc="media/ep32/broll_07_wing_high_altitude_poster.jpg"
                    fieldStamp="RUBBER GASKETS + HYDRAULIC RAMS MIMIC TURBULENT GUSTS"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="CYCLE COMPRESSION"
                      value="5 min / FLIGHT"
                      sublabel="RUNNING DAY AND NIGHT UNTIL METAL CRACKED"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_specimen_s1",
                startFrame: g3[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-32"
                    specimenName="COMET PRESSURIZED BARREL"
                    stages={EP32_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.55}
                    renderSpecimenSvg={renderEp32SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05 (27.9s -> 5 shots @ 5.58s <= 6.2s): Flight 3,057 Rupture & 2.4 m Corner Tear */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05_tank_fail_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE SMOKING GUN · JUNE 24, 1954"
                    headline="3,057 TOTAL FLIGHTS FREEZE A 2.4 m TEAR"
                    drawingNumber="BPE-32-16"
                  >
                    <WaterTankFatigueRigSim mode="tank_cycles" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_hangar_plate_close",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep32/plate_02_water_tank_hangar.jpg"
                    fieldStamp="POOL DRAINED // 2.4 m RIP FROZEN AT SHARP SQUARE HATCH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CAUGHT RED-HANDED"
                      value="2.4 m TEAR"
                      sublabel="ORIGINATED DEAD ON A 90° SQUARE CORNER"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b05_jet_clouds_stagger",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_01_jet_climb_clouds.mp4"
                    imageSrc="media/ep32/broll_01_jet_climb_clouds_poster.jpg"
                    fieldStamp="3,057 SIMULATED STRATOSPHERIC CLIMBS · EXACT MATCH TO ELBA"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="SOLVED IN WATER"
                      value="3,057 CYCLES"
                      sublabel="1,231 REAL + 1,826 TANK FLIGHTS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b05_air_water_reprise",
                startFrame: g4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO BLAST EVIDENCE"
                    headline="PRESSURE DROPPED INSTANTLY TO ZERO"
                    drawingNumber="BPE-32-16B"
                  >
                    <WaterTankFatigueRigSim mode="air_vs_water" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_bridge_sim",
                startFrame: g4[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CHAPTER 04 // THE PHYSICS"
                    headline="WHY 90° CORNERS MULTIPLY CABIN FORCE"
                    drawingNumber="BPE-32-17"
                  >
                    <StressConcentrationCrackSim mode="square_spike" />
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
