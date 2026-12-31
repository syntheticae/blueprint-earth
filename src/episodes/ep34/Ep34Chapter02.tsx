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
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp34Chapter } from "./ep34Data";
import { LinearMotorTravelWaveSim, SteamVsDroneEnvelopeSim } from "./Ep34Sims";
import { EP34_SPECIMEN_STAGES, renderEp34SpecimenSvg } from "./Ep34Specimen";

const TRANS = 16;

export const Ep34Chapter02: React.FC = () => {
  const ch = getEp34Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+3+1+5+4 = 17 shots (ALL <= 5.8s; SpecimenSpine stage 0)
  // EVEN-group live clips (1st use): broll_14, 15, 19, 16, 17, 18 (0 overlap with Ch01 or Ch03!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 1);
  const g3 = buildShotGrid(seqDur[3], 5);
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
          { file: "audio/sfx/metal_clank.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: History — Below a Nimitz Deck: 90 m Slotted Cylinders, 250°C · 40 bar */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_steam_valve_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_19_steam_valve_pipes.mp4"
                    imageSrc="media/ep34/broll_19_steam_valve_pipes_poster.jpg"
                    fieldStamp="BELOW NIMITZ FLIGHT DECK · HIGH-PRESSURE NUCLEAR STEAM PIPING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="C-13 STEAM TANK"
                      value="250°C · 40 bar"
                      sublabel="TAPPED STRAIGHT FROM NUCLEAR STEAM PLANTS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_specimen_s0",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-34"
                    specimenName="CARRIER CATAPULT EVOLUTION"
                    stages={EP34_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.86}
                    renderSpecimenSvg={renderEp34SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_b01_nuclear_plume_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_14_nuclear_steam_plume.mp4"
                    imageSrc="media/ep34/broll_14_nuclear_steam_plume_poster.jpg"
                    fieldStamp="PRESSURIZED STEAM ACCUMULATORS · 90 m SLOTTED CYLINDERS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DUAL PISTON BORE"
                      value="90 m TUBES"
                      sublabel="SEALED BY CONTINUOUS RUBBER DECK STRIPS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_steam_launch_plate",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep34/plate_02_steam_launch.jpg"
                    fieldStamp="HIGH-PRESSURE STEAM BLASTING BEHIND DUAL PISTONS"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="BLIND EXPANSION"
                      sublabel="VALVE CRACKS -> UNCONTROLLABLE SURGE"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep34/cutout_shuttle.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Mechanism — Unthrottled Early Expansion Spike */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_steam_vs_emals_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CYLINDER PRESSURE PHYSICS"
                    headline="EXPLOSIVE START · FADING TAIL"
                    drawingNumber="BPE-34-07"
                  >
                    <LinearMotorTravelWaveSim mode="steam_vs_emals" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b02_cnc_machining_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_16_cnc_rotor_machining.mp4"
                    imageSrc="media/ep34/broll_16_cnc_rotor_machining_poster.jpg"
                    fieldStamp="WING-ROOT FATIGUE · THOUSANDS OF FLIGHT HOURS SHAVED OFF"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="INITIAL SHOCK"
                      value="4.5 g SPIKE"
                      sublabel="NOBODY CAN THROTTLE STEAM ONCE VALVE OPENS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_staged_g_chart",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STROKE ACCELERATION DECAY"
                    headline="STEAM PEAK SPIKE vs EMALS PLATEAU"
                    drawingNumber="BPE-34-08"
                  >
                    <StagedBlueprintChart
                      title="90 m STROKE ACCELERATION: 4.5 g vs 3.0 g"
                      subtitle="BLIND 40 bar STEAM EXPANSION VS CLOSED-LOOP EMALS CONTROL"
                      maxValue={5.6}
                      calloutText="4.5 g BLIND SHOCK!"
                      calloutFrame={22}
                      width={1160}
                      height={510}
                      series={[
                        {
                          name: "C-13 STEAM (BLIND)",
                          color: "#D91E36",
                          revealStartFrame: 4,
                          points: [
                            { label: "10 m", value: 4.5, displayValue: "4.5 g" },
                            { label: "30 m", value: 3.4, displayValue: "3.4 g" },
                            { label: "50 m", value: 2.6, displayValue: "2.6 g" },
                            { label: "70 m", value: 2.1, displayValue: "2.1 g" },
                            { label: "90 m", value: 1.7, displayValue: "1.7 g" },
                          ],
                        },
                        {
                          name: "EMALS (1 ms LOOP)",
                          color: "#F5C84B",
                          revealStartFrame: 16,
                          points: [
                            { label: "10 m", value: 3.0, displayValue: "3.0 g" },
                            { label: "30 m", value: 3.0, displayValue: "3.0 g" },
                            { label: "50 m", value: 3.0, displayValue: "3.0 g" },
                            { label: "70 m", value: 3.0, displayValue: "3.0 g" },
                            { label: "90 m", value: 3.0, displayValue: "3.0 g" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Failure — Zero Throttle Back & Airframe Wear */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_steel_lathe_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_17_steel_lathe_wheel.mp4"
                    imageSrc="media/ep34/broll_17_steel_lathe_wheel_poster.jpg"
                    fieldStamp="CONSTANT VALVE & SEAL MAINTENANCE · HEAVY CREW BURDEN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO FEEDBACK"
                      value="OPEN LOOP"
                      sublabel="STEAM VALVE CANNOT ADJUST MID-STROKE"
                      position="bottom-left"
                      accent="crimson"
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

        {/* BEAT 04: Stakes — 2 t Stealth Drone Gear Snap & 95% Steam Waste */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_fatigue_vs",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="STRUCTURAL FATIGUE COST"
                    headline="BLIND STEAM vs CLOSED-LOOP ELECTRIC"
                    drawingNumber="BPE-34-09"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep34/cutout_shuttle.png"
                    leftCard={{
                      eyebrow: "STEAM C-13 SHOCK",
                      title: "4.5 g WING-ROOT JOLT",
                      statBadge: "FASTENER FATIGUE",
                      debunked: true,
                      accent: "crimson",
                      body: "Early pressure blast pounds fuselage spars and eats thousands of airframe flight hours.",
                    }}
                    rightCard={{
                      eyebrow: "EMALS DIGITAL THRUST",
                      title: "FLAT 3.0 g PROFILE",
                      statBadge: "-30% AIRFRAME STRESS",
                      accent: "brass",
                      body: "Smooth steady acceleration extends jet service life and protects delicate sensors.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_b04_sparks_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_18_steel_sparks.mp4"
                    imageSrc="media/ep34/broll_18_steel_sparks_poster.jpg"
                    fieldStamp="HIGH-STRESS METAL FATIGUE · LANDING GEAR & SPAR LOADS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LIGHT DRONE LIMIT"
                      value="2 t DRONE"
                      sublabel="STEAM SURGE TEARS OFF NOSE GEAR"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b04_drone_envelope_sim",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MIXED AIR-WING ENVELOPE"
                    headline="WHY STEAM CANNOT LAUNCH 2 t DRONES"
                    drawingNumber="BPE-34-10"
                  >
                    <SteamVsDroneEnvelopeSim mode="drone_scale" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_steam_waste_sim",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THERMODYNAMIC WASTE AUDIT"
                    headline="ONLY 5% OF STEAM ENERGY REACHES THE JET"
                    drawingNumber="BPE-34-11"
                  >
                    <SteamVsDroneEnvelopeSim mode="steam_waste" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_steam_billow_broll",
                startFrame: g3[4],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_15_steam_billow.mp4"
                    imageSrc="media/ep34/broll_15_steam_billow_poster.jpg"
                    fieldStamp="95% WASTED HEAT · SCALDING DECK FOG & BAKED CREW SPACES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FRESH WATER BURNED"
                      value="600 kg / SHOT"
                      sublabel="DESALINATED WATER VENTED OVERBOARD EVERY LAUNCH"
                      position="bottom-left"
                      accent="crimson"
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

        {/* BEAT 05: Payoff — Bridge to the 100 MW Electrical Power Wall */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b05_splitflap_water",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STEAM EFFICIENCY CEILING"
                    headline="600 kg FRESH WATER GONE PER LAUNCH"
                    drawingNumber="BPE-34-12"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep34/cutout_flywheel.png")}
                        style={{ width: 360, height: 360, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.5))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="ELECTRIC LAUNCH PEAK POWER DRAW"
                          fromValue="3 MW"
                          toValue="100 MW"
                          flipFrame={6}
                          flipDuration={18}
                          width={480}
                          fontSize={62}
                          accent="crimson"
                        />
                        <BlueprintSpecCard
                          eyebrow="THE NEXT OBSTACLE"
                          title="SWAPPING STEAM FOR AMPS"
                          statBadge="121 MJ IN 2.5 s"
                          accent="brass"
                          width={480}
                          revealStartFrame={4}
                        >
                          Going electric looked clean until naval engineers saw the sudden 100 MW bill.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_flywheel_room_plate",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep34/plate_03_flywheel_room.jpg"
                    fieldStamp="NEXT: HOW FOUR BURIED FLYWHEELS SOLVED THE 100 MW WALL"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="VACUUM ROTORS"
                      sublabel="MECHANICAL ENERGY STORAGE"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={140}
                      stickerSrc="media/ep34/cutout_flywheel.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b05_steam_deck_plate2",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep34/plate_02_steam_launch.jpg"
                    fieldStamp="RETIRING 70 YEARS OF HIGH-MAINTENANCE STEAM ACCUMULATORS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STEAM EFFICIENCY"
                      value="ONLY 5%"
                      sublabel="95% LOST AS HEAT & FOG"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b05_steam_vs_grid_card",
                startFrame: g4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ENERGY TRANSITION"
                    headline="FROM STEAM BOILERS TO PULSED POWER"
                    drawingNumber="BPE-34-13"
                  >
                    <div style={{ display: "flex", gap: 40, alignItems: "center", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="OLD C-13 STEAM"
                        title="250°C · 40 bar CYLINDER"
                        statBadge="95% THERMAL LOSS"
                        debunked
                        accent="crimson"
                        width={510}
                        revealStartFrame={2}
                      >
                        Burns 600 kg fresh water per shot and batters aircraft with blind 4.5 g jolts.
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="NEW FORD EMALS"
                        title="PULSED ELECTRIC RAIL"
                        statBadge="100 MW SURGE"
                        accent="brass"
                        width={510}
                        revealStartFrame={6}
                      >
                        Clean digital thrust — if you can deliver 121 MJ without crashing the ship's reactors.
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
