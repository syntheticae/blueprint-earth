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
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp28Chapter, splitBeatsToFive } from "./ep28Data";
import { PumpJetPropulsorCad3D } from "./Ep28Cad3D";
import { PumpJetCavitationSim } from "./Ep28Sims";
import { EP28_SPECIMEN_STAGES, renderEp28SpecimenSvg } from "./Ep28Specimen";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep28Chapter04: React.FC = () => {
  const ch = getEp28Chapter("ch04");
  const fiveBeats = splitBeatsToFive(ch.beats);
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats [21.8, 11.18, 11.19, 19.33, 21.33] -> 4+2+2+4+4 = 16 shots (ALL <= 5.6s!)
  // 6 B-roll: 13/15 first-use + 03/08/12/14 2nd-use @ startFromSec=1.8 (ZERO overlap w/ Ch03!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 2);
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
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/sonar_ping.wav", startFrame: seqDur[0] + g1[1], durationFrames: 34, volume: 0.11 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Why Cold 4°C Seawater Boils Below 0.8 kPa Without Heat */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_boiling_water_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_13_boiling_water.mp4"
                    imageSrc="media/ep28/broll_13_boiling_water_poster.jpg"
                    fieldStamp="COLD CAVITATION · BOILING WITH ZERO HEAT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="4°C VAPOR THRESHOLD"
                      value="0.8 kPa"
                      sublabel="FAST BLADES DRAG PRESSURE TO VACUUM"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_open_cavitation_sim",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HYDRODYNAMIC PRESSURE DROP"
                    headline="FAST BLADE TIPS BOIL ICY 4°C SEAWATER"
                    drawingNumber="BPE-28-21"
                    tone="deep-lab"
                  >
                    <PumpJetCavitationSim mode="open_cavitation" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_bubbles_cav_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_12_underwater_bubbles.mp4"
                    imageSrc="media/ep28/broll_12_underwater_bubbles_poster.jpg"
                    fieldStamp="VAPOR POCKETS · TEARING OFF FAST TIPS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep28/cutout_02_pumpjet_rotor.png"
                      position="bottom-right"
                      label="SUCTION FACE DROP"
                      sublabel="PRESSURE FALLS BELOW 0.8 kPa"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_vapor_flap",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="PHASE CHANGE WITHOUT HEAT"
                    headline="PRESSURE SETS WATER'S BOILING POINT"
                    drawingNumber="BPE-28-22"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="100°C"
                        toValue="4°C"
                        label="COLD SEA BOILS ONCE LOCAL PRESSURE < 0.8 kPa"
                        accent="crimson"
                        flipFrame={5}
                        flipDuration={18}
                        width={540}
                        fontSize={74}
                      />
                      <Img
                        src={staticFile("media/ep28/cutout_02_pumpjet_rotor.png")}
                        style={{ width: 270, height: 270, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02A: Imploding Cavitation Bubbles Pit Solid Ni-Al-Cu Bronze Blades */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_pitting_cards",
                startFrame: g1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="VIOLENT BUBBLE IMPLOSION"
                    headline="MICRO-SHOCKWAVES PIT SOLID BRONZE BLADES"
                    drawingNumber="BPE-28-23"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="METALLURGICAL DAMAGE"
                        title="Ni-Al-Cu BLADE PITTING"
                        statBadge="EROSION"
                        accent="crimson"
                        debunked
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_02_pumpjet_rotor.png")} style={{ width: 135, height: 135, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Collapsing vapor pockets hammer solid bronze alloy with supersonic water microjets.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="ACOUSTIC SIGNATURE"
                        title="50 km PASSIVE SONAR"
                        statBadge="GRAVEL ROAR"
                        accent="crimson"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_03_hull_ring.png")} style={{ width: 132, height: 132, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Crackling broadband noise ruins every decibel of engine-room isolation instantly.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch04_cargo_wake_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_14_cargo_ship_wake.mp4"
                    imageSrc="media/ep28/broll_14_cargo_ship_wake_poster.jpg"
                    fieldStamp="CAVITATING WAKE · BROADBAND CRACKLE"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="SONAR DETECTION"
                      value="50 km"
                      sublabel="CRACKLES LIKE GRAVEL IN A STEEL PIPE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02B: Open Screw vs Shrouded Pump-Jet Strategy */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_valve_pressure_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_15_pipeline_valve.mp4"
                    imageSrc="media/ep28/broll_15_pipeline_valve_poster.jpg"
                    fieldStamp="PRESSURE CONTROL · TWO PHYSICS LEVERS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TWO STEALTH LEVERS"
                      value="DEPTH + DUCT"
                      sublabel="CRUSH BUBBLES BEFORE THEY FORM"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_specimen_stage2",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-28"
                    specimenName="170 m STEALTH SUBMARINE · PUMP-JET STERN"
                    stages={EP28_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.30}
                    renderSpecimenSvg={renderEp28SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Lever 1 — Dive Deeper (100 kPa Surface -> 3,100 kPa at 300 m) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_depth_squeeze_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LEVER 1: HYDROSTATIC SUPPRESSION"
                    headline="3,100 kPa AT 300 m CRUSHES BUBBLES FLAT"
                    drawingNumber="BPE-28-24"
                    tone="cyanotype"
                  >
                    <PumpJetCavitationSim mode="depth_squeeze" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_depth_curve_chart",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AMBIENT PRESSURE MARGIN"
                    headline="31× HIGHER PRESSURE DELAYS COLD BOILING"
                    drawingNumber="BPE-28-25"
                    tone="deep-lab"
                  >
                    <StagedBlueprintChart
                      title="TOTAL AMBIENT WATER PRESSURE VS DEPTH (kPa)"
                      subtitle="100 kPa AIR + 3,000 kPa SEAWATER = 3,100 kPa AT 300 m PATROL DEPTH"
                      maxValue={3400}
                      width={1320}
                      height={540}
                      series={[
                        {
                          name: "AMBIENT PRESSURE (kPa)",
                          color: "#38BDF8",
                          revealStartFrame: 4,
                          revealDurationFrames: 30,
                          points: [
                            { label: "0 m", value: 100, displayValue: "100 kPa" },
                            { label: "100 m", value: 1100, displayValue: "1,100 kPa" },
                            { label: "200 m", value: 2100, displayValue: "2,100 kPa" },
                            { label: "300 m", value: 3100, displayValue: "3,100 kPa" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_deep_light_broll",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_03_underwater_light.mp4"
                    imageSrc="media/ep28/broll_03_underwater_light_poster.jpg"
                    fieldStamp="300 m DEEP COLUMN · HIGH STATIC PRESSURE"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="AMBIENT SQUEEZE"
                      value="3,100 kPa"
                      sublabel="BLADES SPIN FASTER WITHOUT BOILING"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_pumpjet_duct_cad3d",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => <PumpJetPropulsorCad3D focus="duct" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Lever 2 — Shrouded Pump-Jet Propulsor (Stators + Skewed Blades + Ring Duct) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_pumpjet_blades_cad3d",
                startFrame: g4[0],
                render: () => <PumpJetPropulsorCad3D focus="blades" />,
              },
              {
                id: "ch04_cnc_shroud_broll",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_08_cnc_steel_ring.mp4"
                    imageSrc="media/ep28/broll_08_cnc_steel_ring_poster.jpg"
                    fieldStamp="SHROUDED DUCT RING · PRECISION CNC HYDROFOIL"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep28/cutout_02_pumpjet_rotor.png"
                      position="bottom-left"
                      label="SHROUDED PUMP-JET"
                      sublabel="BOOSTS INTERNAL DUCT PRESSURE"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_shrouded_sim",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LEVER 2: SHROUDED PROPULSOR"
                    headline="OUTER RING TRAPS SWIRLING TIP VORTICES"
                    drawingNumber="BPE-28-26"
                    tone="deep-lab"
                  >
                    <PumpJetCavitationSim mode="shrouded_pumpjet" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_open_vs_pumpjet_versus",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="PROPULSION STEALTH UPGRADE"
                    headline="OPEN SCREW VS SHROUDED PUMP-JET"
                    drawingNumber="BPE-28-27"
                    tone="lit-drafting"
                    cutoutSrc="media/ep28/cutout_02_pumpjet_rotor.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "EXPOSED OPEN SCREW",
                      title: "TIP VORTEX CAVITATION",
                      statBadge: "50 km SONAR",
                      accent: "crimson",
                      debunked: true,
                      body: "Unconfined blade tips spill low-pressure vortices that boil into crackling trails.",
                    }}
                    rightCard={{
                      eyebrow: "SHROUDED PUMP-JET",
                      title: "STATORS + DUCT RING",
                      statBadge: "0 BUBBLES",
                      accent: "brass",
                      body: "Outer duct slows tip flow, boosts static pressure, and unlocks silent speed.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
