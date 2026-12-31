import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  PrimarySourceProofCard,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp34Chapter } from "./ep34Data";
import { EmalsTrackShuttleCad3D } from "./Ep34Cad3D";
import { LinearMotorTravelWaveSim } from "./Ep34Sims";
import { EP34_SPECIMEN_STAGES, renderEp34SpecimenSvg } from "./Ep34Specimen";

const TRANS = 16;

export const Ep34Chapter04: React.FC = () => {
  const ch = getEp34Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+3+2+5+3 = 17 shots (ALL <= 6.13s; SpecimenSpine stage 2)
  // EVEN-group live clips: broll_08(1), 12(1), 13(1), 16(2:s1.8), 17(2:s1.8), 18(2:s1.8) (0 overlap with Ch03 or Ch05!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 2);
  const g3 = buildShotGrid(seqDur[3], 5);
  const g4 = buildShotGrid(seqDur[4], 3);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Problem — Drifting AC Frequency into Solid-State Cycloconverters */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_substation_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_13_power_substation.mp4"
                    imageSrc="media/ep34/broll_13_power_substation_poster.jpg"
                    fieldStamp="SOLID-STATE POWER CONDITIONING · THOUSANDS OF AMPS IN 3 PHASES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CYCLOCONVERTER"
                      value="3-PHASE AC"
                      sublabel="CONVERTS SLIDING FLYWHEEL OUTPUT INTO CLEAN PULSES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_cyclo_vs",
                startFrame: g0[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="POWER CONDITIONING PROBLEM"
                    headline="RAW FLYWHEEL AC vs CYCLOCONVERTER"
                    drawingNumber="BPE-34-20"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep34/cutout_flywheel.png"
                    leftCard={{
                      eyebrow: "UNREGULATED GENERATOR",
                      title: "SLIDING VOLTAGE & Hz",
                      statBadge: "UNSTABLE WAVE",
                      debunked: true,
                      accent: "crimson",
                      body: "As rotors slow from 6,400 to 4,300 rpm, raw frequency falls too quickly for direct rail drive.",
                    }}
                    rightCard={{
                      eyebrow: "SOLID-STATE POWER CABINETS",
                      title: "SYNTHESIZED 3-PHASE",
                      statBadge: "THOUSANDS OF AMPS",
                      accent: "brass",
                      body: "High-speed switches sculpt crisp variable-frequency waves synced to real-time shuttle velocity.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_b01_engineers_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_12_grid_engineers.mp4"
                    imageSrc="media/ep34/broll_12_grid_engineers_poster.jpg"
                    fieldStamp="POWER ELECTRONICS ENGINEERING · PRECISION HIGH-CURRENT SWITCHING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SWITCHING SPEED"
                      value="SOLID STATE"
                      sublabel="ZERO MECHANICAL CONTACTORS IN THE LAUNCH PATH"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_specimen_s2",
                startFrame: g0[3],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-34"
                    specimenName="CARRIER CATAPULT EVOLUTION"
                    stages={EP34_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.28}
                    renderSpecimenSvg={renderEp34SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: Mechanism — Twin Aluminum Troughs & Active 4 m Segmented Stator Wave */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02_travel_wave_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LINEAR INDUCTION MOTOR · 90 m TROUGH"
                    headline="ONLY AN ACTIVE 4 m WAVE ENERGIZES"
                    drawingNumber="BPE-34-21"
                  >
                    <LinearMotorTravelWaveSim mode="travel_wave" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02_cnc_stagger",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_16_cnc_rotor_machining.mp4"
                    imageSrc="media/ep34/broll_16_cnc_rotor_machining_poster.jpg"
                    fieldStamp="PRECISION ALUMINUM TROUGHS · SEGMENTED COPPER STATOR COILS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="ACTIVE ZONE"
                      value="4 m WAVE"
                      sublabel="UNUSED COILS STAY OFF TO SLASH RESISTANCE HEAT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02_cad_stator_wave",
                startFrame: g1[2],
                render: () => <EmalsTrackShuttleCad3D focus="stator_wave" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 03: Dynamics — Relay Baton Hand-Off Along 90 m Track */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_lathe_stagger",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_17_steel_lathe_wheel.mp4"
                    imageSrc="media/ep34/broll_17_steel_lathe_wheel_poster.jpg"
                    fieldStamp="DOZENS OF STATOR SEGMENTS HAND OFF THE WAVE LIKE SPRINTERS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      label="AL-CU BLADE"
                      sublabel="NO MAGNETS · NO TRAILING CABLES"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep34/cutout_shuttle.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b03_x59_taxi_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_08_nasa_x59_taxi.mp4"
                    imageSrc="media/ep34/broll_08_nasa_x59_taxi_poster.jpg"
                    fieldStamp="NASA SUPERSONIC RESEARCH · SMOOTH DIGITAL FLIGHT-DECK ACCELERATION"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CLEARANCE GAP"
                      value="1 cm GAP"
                      sublabel="ZERO SLIDING ELECTRICAL CONTACTS AT 260 km/h"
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

        {/* BEAT 04: Physics — Cable-Free Armature Blade, Eddy Currents & Lorentz Force */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_cad_shuttle_blade",
                startFrame: g3[0],
                render: () => <EmalsTrackShuttleCad3D focus="shuttle_blade" />,
              },
              {
                id: "ch04_b04_eddy_splitflap",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="INDUCTION MOTOR PHYSICS · F = I × B"
                    headline="SURFING AN ELECTROMAGNETIC WAVE"
                    drawingNumber="BPE-34-22"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep34/cutout_shuttle.png")}
                        style={{ width: 410, height: 310, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.5))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="HALL-EFFECT CLOSED-LOOP SENSOR RATE"
                          fromValue="BLIND"
                          toValue="1 ms LOOP"
                          flipFrame={6}
                          flipDuration={18}
                          width={480}
                          fontSize={60}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="END-SPEED ACCURACY"
                          title="±5 km/h AT THE BOW"
                          statBadge="-30% FATIGUE STRESS"
                          accent="brass"
                          width={480}
                          revealStartFrame={4}
                        >
                          Swirling eddy currents induce an opposing field; Lorentz force shoves the cable-free blade forward.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b04_navair_source_card",
                startFrame: g3[2],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="US NAVY NAVAIR · GENERAL ATOMICS EMALS SPEC"
                    dateLabel="CVN-78 LINEAR MOTOR ARCHITECTURE"
                    headline="CLOSED-LOOP ELECTROMAGNETIC LAUNCH ENVELOPE"
                    quoteLines={[
                      "121 MJ peak launch capacity across a 90 m dual-stator linear induction trough with 1 ms Hall feedback.",
                      "Holds bow exit speed within ±5 km/h (±3 kt), cutting airframe peak g-stress by 30% across 2 t to 45 t aircraft.",
                    ]}
                    highlightPhrase="±5 km/h"
                    citation="NAVAIR EMALS Program Technical Specification (CVN-78 Gerald R. Ford)"
                  />
                ),
              },
              {
                id: "ch04_b04_sparks_stagger",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_18_steel_sparks.mp4"
                    imageSrc="media/ep34/broll_18_steel_sparks_poster.jpg"
                    fieldStamp="ZERO WEAR ON MAGNETIC DRIVE · NO RUBBER STEAM SEALS TO REPLACE"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="STRUCTURAL SAVINGS"
                      value="-30% STRESS"
                      sublabel="EXTENDS FIGHTER & DRONE AIRFRAME SERVICE LIFE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_hall_feedback_cards",
                startFrame: g3[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="REAL-TIME LAUNCH COMPUTERS"
                    headline="1,000 CORRECTIONS EVERY SECOND"
                    drawingNumber="BPE-34-22B"
                  >
                    <div style={{ display: "flex", gap: 40, alignItems: "center", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="EMBEDDED HALL SENSORS"
                        title="1 ms VELOCITY READOUT"
                        statBadge="±5 km/h LOCK"
                        accent="brass"
                        width={510}
                        revealStartFrame={2}
                      >
                        Track exact armature position along the 90 m slot and adjust coil amps instantly.
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="ZERO CONTACT WEAR"
                        title="CABLE-FREE ARMATURE"
                        statBadge="1 cm AIR GAP"
                        accent="brass"
                        width={510}
                        revealStartFrame={6}
                      >
                        No permanent magnets, no sliding brushes, and no rubber steam seal strips to leak.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Precision — 2 t Drone to 30 t Fighter & Bridge to Landing */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b05_precision_vs",
                startFrame: g4[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="DIGITAL SCALABILITY"
                    headline="2 t STEALTH DRONE vs 30 t SUPER HORNET"
                    drawingNumber="BPE-34-23"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep34/cutout_shuttle.png"
                    leftCard={{
                      eyebrow: "LIGHT UNMANNED AIRCRAFT",
                      title: "2 t SCOUT DRONE",
                      statBadge: "1.8 g GENTLE PUSH",
                      accent: "brass",
                      body: "Launch computers dial coil current down so delicate carbon-fiber gear leaves the bow unscathed.",
                    }}
                    rightCard={{
                      eyebrow: "HEAVY STRIKE FIGHTER",
                      title: "30 t SUPER HORNET",
                      statBadge: "3.0 g · 260 km/h",
                      accent: "brass",
                      body: "45 seconds later, the same rail ramps full 100 MW current to launch a loaded twin-engine jet.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_b05_tailhook_preview_plate",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep34/plate_04_tailhook_wire.jpg"
                    fieldStamp="NEXT: CATCHING 23 TONS AT 240 km/h WITH ENGINES AT FULL POWER"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="ARRESTING HOOK"
                      sublabel="51 MJ STOPPED IN 90 m"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={140}
                      stickerSrc="media/ep34/cutout_tailhook.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b05_curve_recap",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CLOSED-LOOP PAYOFF"
                    headline="FLAT 3.0 g LAUNCH · MILLISECOND CONTROL"
                    drawingNumber="BPE-34-24"
                  >
                    <LinearMotorTravelWaveSim mode="steam_vs_emals" />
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
