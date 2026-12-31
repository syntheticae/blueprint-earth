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
  BlueprintMapCanvas,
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
import { FlywheelEnergyBankCad3D } from "./Ep34Cad3D";
import { SteamVsDroneEnvelopeSim } from "./Ep34Sims";
import { EP34_SPECIMEN_STAGES, renderEp34SpecimenSvg } from "./Ep34Specimen";

const TRANS = 16;

export const Ep34Chapter06: React.FC = () => {
  const ch = getEp34Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+3+2+5+3 = 17 shots (ALL <= 6.37s; SpecimenSpine stage 3)
  // EVEN-group live clips (2nd use, all staggered 1.8s!): broll_08, 12, 13, 14, 15, 19 (0 overlap with Ch05!)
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
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Reality — Early Shared-Power Architecture & 90-Min Spin-Down Lockout */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_engineers_stagger",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_12_grid_engineers.mp4"
                    imageSrc="media/ep34/broll_12_grid_engineers_poster.jpg"
                    fieldStamp="EARLY SEA TRIALS · SHARED BELOW-DECK POWER ARCHITECTURE FRICTION"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="EARLY LOCKOUT"
                      value="90 min"
                      sublabel="WAIT TIME TO SPIN DOWN FLYWHEELS FOR PANEL REPAIR"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_shared_vs_split",
                startFrame: g0[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="ARCHITECTURE LESSON LEARNED"
                    headline="SHARED BUS vs ISOLATED CATAPULTS"
                    drawingNumber="BPE-34-32"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep34/cutout_flywheel.png"
                    leftCard={{
                      eyebrow: "EARLY CVN-78 BUILD",
                      title: "SHARED POWER ARCHITECTURE",
                      statBadge: "90 min SPIN-DOWN",
                      debunked: true,
                      accent: "crimson",
                      body: "One cabinet fault halted all 4 catapults while technicians waited 90 min for rotors to stop.",
                    }}
                    rightCard={{
                      eyebrow: "REBUILT FLEET FIX",
                      title: "ISOLATED POWER PATHS",
                      statBadge: "3 LANES STAY LIVE",
                      accent: "brass",
                      body: "Crews lock out one bay safely while the remaining three launch rails keep flying uninterrupted.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_b01_substation_stagger",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_13_power_substation.mp4"
                    imageSrc="media/ep34/broll_13_power_substation_poster.jpg"
                    fieldStamp="HIGH-POWER INVERTER CABINETS · SALT SPRAY, HULL SHOCK & EMI"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="NAVY TARGET"
                      value="4,166 CYCLES"
                      sublabel="MEAN CYCLES BETWEEN OPERATIONAL MISSION FAILURES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_specimen_s3",
                startFrame: g0[3],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-34"
                    specimenName="CARRIER CATAPULT EVOLUTION"
                    stages={EP34_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.14}
                    renderSpecimenSvg={renderEp34SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: Friction — 4,166-Cycle Target vs Early Sea-Trial Reality */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02_dote_source_card",
                startFrame: g1[0],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="US NAVY NAVAIR · CVN-78 OPERATIONAL DEPLOYMENT LOG"
                    dateLabel="2017–2024 SEA TRIALS"
                    headline="FROM EARLY RELIABILITY GAPS TO 14,000+ LAUNCHES"
                    quoteLines={[
                      "Early sea trials started near a few hundred shots between faults versus the 4,166-cycle reliability goal.",
                      "Power-path isolation and software updates carried USS Gerald R. Ford past 14,000 real sea launches by 2024.",
                    ]}
                    highlightPhrase="14,000 real sea launches"
                    citation="US Navy CVN-78 EMALS & AAG Fleet Readiness Milestone (2024)"
                  />
                ),
              },
              {
                id: "ch06_b02_x59_stagger",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_08_nasa_x59_taxi.mp4"
                    imageSrc="media/ep34/broll_08_nasa_x59_taxi_poster.jpg"
                    fieldStamp="DEAD-WEIGHT STEEL SLEDS & FULL-SCALE FLIGHT-TEST VALIDATION"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="REAL SEA ENVIRONMENT"
                      value="ZERO SIM FAKE"
                      sublabel="SALT SPRAY, HULL SHOCK & DECK VIBRATION TESTED LIVE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02_cad_flywheel_final",
                startFrame: g1[2],
                render: () => <FlywheelEnergyBankCad3D focus="pulse_dump" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 03: Map — Lakehurst NJ -> Newport News VA -> North Atlantic Sea Trials */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_east_coast_map",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="US EAST COAST NAVAL ENGINEERING CORRIDOR"
                    headline="LAKEHURST -> NEWPORT NEWS -> ATLANTIC"
                    drawingNumber="BPE-34-33"
                    disableCameraDrift
                  >
                    <BlueprintMapCanvas
                      center={[-70.2, 38.2]}
                      scale={3600}
                      eyebrow="CVN-78 PROVING CORRIDOR"
                      pins={[
                        { name: "LAKEHURST, NJ", lon: -74.35, lat: 40.03, tag: "LAND TEST TRACK", labelSide: "top" },
                        { name: "NEWPORT NEWS, VA", lon: -76.43, lat: 36.98, tag: "CVN-78 BUILD YARD", accent: true, labelSide: "left" },
                        { name: "NORTH ATLANTIC", lon: -64.5, lat: 37.8, tag: "14,000+ TRIALS", accent: true, labelSide: "right" },
                      ]}
                      arcs={[
                        { from: [-74.35, 40.03], to: [-76.43, 36.98], accent: false },
                        { from: [-76.43, 36.98], to: [-64.5, 37.8], label: "SEA TRIALS", accent: true },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b03_steam_plume_stagger",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_14_nuclear_steam_plume.mp4"
                    imageSrc="media/ep34/broll_14_nuclear_steam_plume_poster.jpg"
                    fieldStamp="PROVEN UNDER FULL NUCLEAR FLEET DEPLOYMENT CONDITIONS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="FLEET MILESTONE"
                      value="14,000+"
                      sublabel="REAL ELECTROMAGNETIC LAUNCHES & RECOVERIES BY 2024"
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

        {/* BEAT 04: Proof — Mixed Air Wing (2 t Drone -> 30 t Fighter 45 s Later) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_valve_stagger",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_19_steam_valve_pipes.mp4"
                    imageSrc="media/ep34/broll_19_steam_valve_pipes_poster.jpg"
                    fieldStamp="NO HIGH-PRESSURE STEAM LINES · LOWER CREW MAINTENANCE BURDEN"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      label="REBUILT CABINETS"
                      sublabel="ISOLATED BAY SERVICING"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep34/cutout_flywheel.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b04_mixed_wing_sim",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FUTURE ELECTRIC AIR WING"
                    headline="2 t DRONE -> 30 t FIGHTER 45 s LATER"
                    drawingNumber="BPE-34-34"
                  >
                    <SteamVsDroneEnvelopeSim mode="drone_scale" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_splitflap_launches",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="USS GERALD R. FORD (CVN-78)"
                    headline="COMBAT-PROVEN ELECTRIC FLIGHT DECK"
                    drawingNumber="BPE-34-35"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep34/cutout_shuttle.png")}
                        style={{ width: 400, height: 300, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.5))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="SEA LAUNCHES & RECOVERIES (2024)"
                          fromValue="400"
                          toValue="14,000+"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={62}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="SOLID-STATE PAYOFF"
                          title="45-SECOND MIXED SORTIES"
                          statBadge="2 t TO 45 t CLASS"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Launch a featherweight stealth scout on one shot, then a 30 t strike fighter 45 s later.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_steam_billow_stagger",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_15_steam_billow.mp4"
                    imageSrc="media/ep34/broll_15_steam_billow_poster.jpg"
                    fieldStamp="ZERO SCALDING STEAM FOG · CLEAR VISIBILITY ACROSS THE FLIGHT DECK"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="DECK STEAM"
                      value="ZERO FOG"
                      sublabel="NO 600 kg FRESH-WATER BLAST ON LAUNCH"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b04_electric_deck_cards",
                startFrame: g3[4],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="NEXT-GEN NAVAL AVIATION"
                    headline="BUILT FOR MANNED & UNMANNED WINGS"
                    drawingNumber="BPE-34-35B"
                    cutoutSrc="media/ep34/cutout_flywheel.png"
                    rightRevealStartFrame={3}
                    leftCard={{
                      eyebrow: "UNMANNED SCOUT & TANKER",
                      title: "LOW-G DIGITAL PROFILE",
                      statBadge: "1.8 g SAFE LAUNCH",
                      accent: "brass",
                      body: "Unlocks lightweight autonomous MQ-25 tankers and stealth drones steam could never touch.",
                    }}
                    rightCard={{
                      eyebrow: "HEAVY STRIKE LOADOUT",
                      title: "121 MJ PEAK CEILING",
                      statBadge: "45 s RELOAD CYCLE",
                      accent: "brass",
                      body: "Same electromagnetic rail immediately dials back up to full 100 MW for heavy fighters.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Outro — Four Silent Steel Rotors, 100 MW Wave, 90 m Ocean Runway */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b05_flywheel_finale_plate",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep34/plate_03_flywheel_room.jpg"
                    fieldStamp="FOUR BURIED STEEL ROTORS SPINNING DOWN IN SILENCE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BELOW DECK"
                      value="4× FLYWHEELS"
                      sublabel="6,400 -> 4,300 rpm · 121 MJ ON DEMAND"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b05_summary_cards",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE COMPLETE ELECTRIC FLIGHT DECK"
                    headline="90 METERS OF STEEL · 100 MW PRECISION"
                    drawingNumber="BPE-34-36"
                  >
                    <div style={{ display: "flex", gap: 40, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                        <Img
                          src={staticFile("media/ep34/cutout_shuttle.png")}
                          style={{ width: 350, height: 225, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(4,12,26,0.5))" }}
                        />
                        <BlueprintSpecCard
                          eyebrow="LAUNCH SYSTEM (EMALS)"
                          title="0 -> 260 km/h IN 2.5 s"
                          statBadge="FLAT 3.0 g · 100 MW"
                          accent="brass"
                          width={560}
                          revealStartFrame={0}
                          staggerFrames={4}
                        >
                          4 vacuum flywheels + 4 m traveling magnetic wave + 1 ms Hall closed-loop feedback.
                        </BlueprintSpecCard>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                        <Img
                          src={staticFile("media/ep34/cutout_tailhook.png")}
                          style={{ width: 310, height: 225, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(4,12,26,0.5))" }}
                        />
                        <BlueprintSpecCard
                          eyebrow="RECOVERY SYSTEM (AAG)"
                          title="240 -> 0 km/h IN 90 m"
                          statBadge="51 MJ WATER-TWISTER"
                          accent="brass"
                          width={560}
                          revealStartFrame={2}
                          staggerFrames={4}
                        >
                          Full-throttle touchdown onto 36 mm Wire #2 stopped smoothly by turbines + induction trim.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b05_deck_finale_plate",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep34/plate_01_carrier_deck.jpg"
                    fieldStamp="90 METERS OF WET STEEL TURNED INTO A RUNWAY FOR THE OPEN OCEAN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BLUEPRINT EARTH"
                      value="2.5 SECONDS"
                      sublabel="FROM DEAD STOP TO OPEN SKY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
