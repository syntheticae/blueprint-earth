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
  StagedBlueprintChart,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp34Chapter } from "./ep34Data";
import { ArrestingGearImpulseSim } from "./Ep34Sims";

const TRANS = 16;

export const Ep34Chapter05: React.FC = () => {
  const ch = getEp34Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+4+2+4+3 = 17 shots (ALL <= 6.2s)
  // ODD-group live clips (2nd use, all staggered!): broll_06(1.8), 07(1.8), 09(1.5), 10(1.8), 03(1.8), 04(1.8), 11(1.8) (0 overlap with Ch04 or Ch06!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 2);
  const g3 = buildShotGrid(seqDur[3], 4);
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
          { file: "audio/sfx/metal_clank.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Paradox — 23 t Returning Jet Slams Deck at 240 km/h (67 m/s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01_cockpit_stagger",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_06_cockpit_approach.mp4"
                    imageSrc="media/ep34/broll_06_cockpit_approach_poster.jpg"
                    fieldStamp="FINAL APPROACH · 23 t RETURNING FIGHTER AT 240 km/h (67 m/s)"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="TOUCHDOWN SPEED"
                      value="240 km/h"
                      sublabel="67 m/s ONTO A PITCHING 90 m ANGLED DECK"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_tailhook_plate",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep34/plate_04_tailhook_wire.jpg"
                    fieldStamp="TAILHOOK STRIKE · WIRE #2 SNAPS TAUT UNDER 23,000 kg"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="FORGED TAILHOOK"
                      sublabel="36 mm BRAIDED STEEL WIRE #2"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep34/cutout_tailhook.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_runway_roll_stagger",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_07_jet_runway_roll.mp4"
                    imageSrc="media/ep34/broll_07_jet_runway_roll_poster.jpg"
                    fieldStamp="NORMAL RUNWAY BRAKING FLIPPED COMPLETELY BACKWARDS AT SEA"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="RETURNING MASS"
                      value="23 TONS"
                      sublabel="FUEL BURNED DOWN FROM 30 t LAUNCH WEIGHT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_bolter_vs",
                startFrame: g0[3],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="TOUCHDOWN PARADOX"
                    headline="CUTTING THROTTLE vs FULL POWER"
                    drawingNumber="BPE-34-25"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep34/cutout_tailhook.png"
                    leftCard={{
                      eyebrow: "INSTINCTIVE LAND BRAKING",
                      title: "IDLE ENGINES ON TOUCHDOWN",
                      statBadge: "OVERBOARD CRASH",
                      debunked: true,
                      accent: "crimson",
                      body: "If the hook skips all 3 wires, zero thrust leaves you plunging off the angled bow into the sea.",
                    }}
                    rightCard={{
                      eyebrow: "NAVAL CARRIER DOCTRINE",
                      title: "FULL MILITARY POWER",
                      statBadge: "BOLTER ESCAPE",
                      accent: "brass",
                      body: "Engines scream at max thrust on touchdown so a missed wire immediately climbs back skyward.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Stakes — Full Military Power & 3-Wire Missed Bolter Margin */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_bolter_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ANGLED DECK RECOVERY · 3 WIRES"
                    headline="FULL THROTTLE TOUCHDOWN · WIRE #2 TARGET"
                    drawingNumber="BPE-34-26"
                  >
                    <ArrestingGearImpulseSim mode="bolter_throttle" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_fighter_sky_stagger",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_03_fighter_blue_sky.mp4"
                    imageSrc="media/ep34/broll_03_fighter_blue_sky_poster.jpg"
                    fieldStamp="BOLTER CLIMB-OUT · FULL THRUST SAVES THE JET ON A MISSED WIRE"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="DECK MARGIN"
                      value="3 WIRES"
                      sublabel="ONLY 90 m BEFORE ANGLED STEEL DROPS TO SEA"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_fighter_clouds_stagger",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_04_fighter_clouds.mp4"
                    imageSrc="media/ep34/broll_04_fighter_clouds_poster.jpg"
                    fieldStamp="GO-AROUND PATTERN · REJOINING THE CARRIER LANDING STACK"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="TARGET WIRE"
                      value="WIRE #2"
                      sublabel="CENTER OF CVN-78'S 3-WIRE ARRESTING DECK"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_bolter_margin_cards",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ANGLED FLIGHT-DECK SAFETY"
                    headline="90 METERS BEFORE DARK OCEAN"
                    drawingNumber="BPE-34-26B"
                  >
                    <div style={{ display: "flex", gap: 40, alignItems: "center", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="IF HOOK SKIPS ALL 3"
                        title="INSTANT BOLTER CLIMB"
                        statBadge="MAX THRUST LIVE"
                        accent="crimson"
                        width={510}
                        revealStartFrame={2}
                      >
                        Because engines are already spooled to full military power, the fighter lifts cleanly off the bow.
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="IF HOOK CATCHES WIRE #2"
                        title="36 mm CABLE SNAPS TAUT"
                        statBadge="51 MJ TO ABSORB"
                        accent="brass"
                        width={510}
                        revealStartFrame={6}
                      >
                        Below-deck purchase drums spin up in milliseconds to overpower both roaring jet engines.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Hardware — 36 mm Braided Steel Cable & Below-Deck Purchase Drums */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03_winch_stagger",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_09_steel_winch_cable.mp4"
                    imageSrc="media/ep34/broll_09_steel_winch_cable_poster.jpg"
                    fieldStamp="BELOW-DECK PURCHASE DRUM · 36 mm BRAIDED HIGH-TENSILE STEEL"
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="ARRESTING CABLE"
                      value="36 mm STEEL"
                      sublabel="SPOOLS OFF GIANT DRUMS IN UNDER 3 SECONDS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_pulley_stagger",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_10_overhead_pulley.mp4"
                    imageSrc="media/ep34/broll_10_overhead_pulley_poster.jpg"
                    fieldStamp="SHEAVE BLOCKS ROUTE CABLE TENSION STRAIGHT TO WATER TURBINES"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      label="CABLE TENSION"
                      sublabel="HELD CLEANLY BELOW STEEL YIELD"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep34/cutout_tailhook.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Mechanism — Fixed Hydraulic Orifices vs Twin Water-Twister AAG */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_splitflap_arrest",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="KINETIC ABSORPTION · E = ½ m v²"
                    headline="51 MJ STOPPED INSIDE 90 METERS"
                    drawingNumber="BPE-34-27"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep34/cutout_tailhook.png")}
                        style={{ width: 350, height: 360, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.5))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="RETURNING FIGHTER SPEED (90 m RUNOUT)"
                          fromValue="240 km/h"
                          toValue="0 km/h"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={60}
                          accent="crimson"
                        />
                        <BlueprintSpecCard
                          eyebrow="STOPPING ENERGY"
                          title="51 MJ IN UNDER 3 SECONDS"
                          statBadge="36 mm WIRE #2"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Halts 23,000 kg from 67 m/s while both engines roar at full military power.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_water_twister_sim",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ADVANCED ARRESTING GEAR (AAG)"
                    headline="WATER-TWISTER TURBINES + INDUCTION TRIM"
                    drawingNumber="BPE-34-28"
                  >
                    <ArrestingGearImpulseSim mode="water_twister" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_circuit_stagger",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_11_circuit_power_board.mp4"
                    imageSrc="media/ep34/broll_11_circuit_power_board_poster.jpg"
                    fieldStamp="DIGITAL INDUCTION MOTOR TRIMS CABLE RESISTANCE MILLISECOND BY MILLISECOND"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="AAG TRIM LOOP"
                      value="1 ms DRAG"
                      sublabel="ADAPTS LIVE FOR LIGHT DRONES & HEAVY FIGHTERS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_tension_chart",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ARRESTING CABLE LOAD CURVE"
                    headline="HYDRAULIC JERK vs DIGITAL AAG SMOOTH STOP"
                    drawingNumber="BPE-34-29"
                  >
                    <StagedBlueprintChart
                      title="DECELERATION OVER 90 m RUNOUT"
                      subtitle="23 t SUPER HORNET · 51 MJ ABSORBED BY TWIN WATER-TWISTER TURBINES"
                      maxValue={310}
                      calloutText="0 km/h IN < 3 s!"
                      calloutFrame={22}
                      width={1160}
                      height={510}
                      series={[
                        {
                          name: "JET SPEED (km/h)",
                          color: "#F5C84B",
                          revealStartFrame: 4,
                          points: [
                            { label: "0 m", value: 240, displayValue: "240 km/h" },
                            { label: "25 m", value: 196, displayValue: "196 km/h" },
                            { label: "50 m", value: 138, displayValue: "138 km/h" },
                            { label: "75 m", value: 72, displayValue: "72 km/h" },
                            { label: "90 m", value: 0, displayValue: "0 km/h" },
                          ],
                        },
                        {
                          name: "ENERGY ABSORBED (×4 MJ)",
                          color: "#D91E36",
                          revealStartFrame: 16,
                          points: [
                            { label: "0 m", value: 0, displayValue: "0 MJ" },
                            { label: "25 m", value: 68, displayValue: "17 MJ" },
                            { label: "50 m", value: 136, displayValue: "34 MJ" },
                            { label: "75 m", value: 184, displayValue: "46 MJ" },
                            { label: "90 m", value: 204, displayValue: "51 MJ" },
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Control — Old Hydraulic Orifices vs AAG & Bridge to Sea Trials */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b05_aag_vs_mk7",
                startFrame: g4[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="ARRESTING HARDWARE EVOLUTION"
                    headline="FIXED HYDRAULICS vs TURBO-ELECTRIC AAG"
                    drawingNumber="BPE-34-30"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep34/cutout_tailhook.png"
                    leftCard={{
                      eyebrow: "LEGACY MK 7 HYDRAULICS",
                      title: "FIXED OIL ORIFICE PISTON",
                      statBadge: "RIGID STOP JERK",
                      debunked: true,
                      accent: "crimson",
                      body: "Preset mechanical valve profile hits light drones far too harshly and demands heavy hydraulic servicing.",
                    }}
                    rightCard={{
                      eyebrow: "CVN-78 WATER-TWISTER AAG",
                      title: "TURBINE + INDUCTION MOTOR",
                      statBadge: "51 MJ DIGITAL TRIM",
                      accent: "brass",
                      body: "Paddle rotors dump bulk heat into water while an induction motor tunes exact cable load every millisecond.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_b05_water_heat_recap",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TURBO-ELECTRIC CABLE CONTROL"
                    headline="STOPPED YARDS SHORT OF THE SEA"
                    drawingNumber="BPE-34-30B"
                  >
                    <ArrestingGearImpulseSim mode="water_twister" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b05_reality_bridge_card",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT: REAL-WORLD SEA TRIALS"
                    headline="WHY BLUEPRINTS MET BRUTAL FRICTION AT SEA"
                    drawingNumber="BPE-34-31"
                  >
                    <div style={{ display: "flex", gap: 40, alignItems: "center", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="EARLY SHARED-GRID FLAW"
                        title="90-MINUTE SPIN-DOWN"
                        statBadge="4 CATAPULTS TIED"
                        accent="crimson"
                        width={510}
                        revealStartFrame={2}
                      >
                        One cabinet fault forced crews to spin down flywheels for 90 minutes before safe panel entry.
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="2024 FLEET PROOF"
                        title="14,000+ REAL LAUNCHES"
                        statBadge="SPLIT POWER PATHS"
                        accent="brass"
                        width={510}
                        revealStartFrame={6}
                      >
                        Hardware isolation and software updates turned CVN-78 into a combat-proven electric flight deck.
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
