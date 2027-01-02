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
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp41Chapter } from "./ep41Data";
import { BrassRegulatorCutawayCad3D, CityGasRegulatorCad3D } from "./Ep41Cad3D";
import { DiaphragmForceBalanceSim } from "./Ep41Sims";

const TRANS = 16;

export const Ep41Chapter06: React.FC = () => {
  const ch = getEp41Chapter("ch06");
  const b1HalfA = Math.round(ch.beats[1].durationFrames * 0.5);
  const splitBeats = [
    ch.beats[0],
    { ...ch.beats[1], id: `${ch.beats[1].id}_a`, durationFrames: b1HalfA },
    { ...ch.beats[1], id: `${ch.beats[1].id}_b`, startFrame: ch.beats[1].startFrame + b1HalfA, durationFrames: ch.beats[1].durationFrames - b1HalfA },
    ch.beats[2],
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 sequences -> 4 transitions (4+2+2+3+3 = 14 shots, ALL < 6.0s)
  // 5 live B-roll shots: 2nd uses from Ch01/Ch02/Ch04 (non-adjacent! 09, 10, 21, 15, 03 w/ startFromSec=1.2)
  const g0 = buildShotGrid(seqDur[0] ?? 460, 4);
  const g1a = buildShotGrid(seqDur[1] ?? 278, 2);
  const g1b = buildShotGrid(seqDur[2] ?? 278, 2);
  const g2 = buildShotGrid(seqDur[3] ?? 400, 3);
  const g3 = buildShotGrid(seqDur[4] ?? 420, 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 460) + g1a[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 460) + (seqDur[1] ?? 278) + (seqDur[2] ?? 278) + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 3,000-to-1 Home Natural Gas Grid Cascade */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 460}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_gas_flame_reuse",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_09.mp4"
                    imageSrc="media/ep41/broll_09_poster.jpg"
                    fieldStamp="NEIGHBORHOOD GAS CASCADE · 60 bar -> 4 bar -> 0.02 bar"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO CIRCUIT BOARDS"
                      value="3,000:1"
                      sublabel="FROM 60 bar STEEL TRUNK TO 0.02 bar KITCHEN FLAME"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_gas_cascade_chart",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CIVILIZATION'S HIDDEN PRESSURE CASCADE"
                    headline="THREE MECHANICAL STEPS TO YOUR STOVE"
                    drawingNumber="BPE-41-52"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, width: "100%" }}>
                      <BlueprintBarChart
                        title="MUNICIPAL NATURAL GAS STEP-DOWN (LOG SCALE)"
                        subtitle="EVERY STAGE RUNS ON PURE DIAPHRAGM + SPRING FORCE BALANCE"
                        maxValue={100}
                        width={860}
                        height={440}
                        rows={[
                          { label: "INTERSTATE STEEL TRANSMISSION MAIN", value: 95, displayValue: "60 bar", tone: "crimson" },
                          { label: "CITY-GATE DISTRICT REGULATOR", value: 52, displayValue: "4.0 bar", tone: "brass" },
                          { label: "HOME METER SERVICE REGULATOR", value: 12, displayValue: "0.02 bar", tone: "cyan" },
                        ]}
                      />
                      <Img
                        src={staticFile("media/ep41/cutouts/city_gas_reg.png")}
                        style={{ width: 320, height: 340, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b01_stove_pot_reuse",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_10.mp4"
                    imageSrc="media/ep41/broll_10_poster.jpg"
                    fieldStamp="EVERYDAY SAFETY · 7 INCHES WATER COLUMN AT YOUR BURNER"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
              {
                id: "ch06_b01_gas_cad",
                startFrame: g0[3],
                render: () => <CityGasRegulatorCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02A: 300 bar Cryogenic Rocket Dome-Loaded Regulators */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 278}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02_rocket_pad_broll",
                startFrame: g1a[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_21.mp4"
                    imageSrc="media/ep41/broll_21_poster.jpg"
                    fieldStamp="ORBITAL PROPELLANT PRESSURIZATION · 300 bar DOME-LOADED REGULATORS"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="NO STEEL COIL FATIGUE"
                      value="300 bar"
                      sublabel="TRAPPED HELIUM DOME REPLACES MECHANICAL SPRING"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02_rocket_vs_hospital",
                startFrame: g1a[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHERE DUMB METAL GUARDS HUMAN LIVES"
                    headline="ORBITAL ROCKETS TO HOSPITAL ICU WALLS"
                    drawingNumber="BPE-41-53"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep41/cutouts/regulator_stage1.png"
                    leftCard={{
                      eyebrow: "ORBITAL LAUNCH VEHICLES",
                      title: "HELIUM DOME-LOADED REGULATOR",
                      statBadge: "300 bar",
                      accent: "brass",
                      body: "Swaps metal coils for a trapped helium gas cushion so cryogenic tanks hold rock-steady launch pressure.",
                    }}
                    rightCard={{
                      eyebrow: "HOSPITAL ICU OXYGEN WALLS",
                      title: "BLACKOUT-PROOF VENTILATOR FEED",
                      statBadge: "4.0 bar O2",
                      accent: "brass",
                      body: "Pure rubber-and-brass diaphragms keep breathing oxygen flowing smoothly even during total city grid failure.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02B: Hospital ICU Oxygen & 300 bar Scale */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 278}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02_cnc_reuse",
                startFrame: g1b[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_15.mp4"
                    imageSrc="media/ep41/broll_15_poster.jpg"
                    fieldStamp="AEROSPACE & MEDICAL GRADE · ZERO ELECTRONIC SINGLE POINT OF FAILURE"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
              {
                id: "ch06_b02_300bar_flap",
                startFrame: g1b[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EXTREME PRESSURE RANGE"
                    headline="ONE EQUATION SCALES FROM 0.02 TO 300 bar"
                    drawingNumber="BPE-41-54"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                        style={{ width: 290, height: 360, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="ROCKET DOME PRESSURE"
                        fromValue="000 bar"
                        toValue="300 bar"
                        flipFrame={2}
                        accent="brass"
                        width={430}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="UNIVERSAL CONTROL LOOP"
                        title="BLACKOUT-PROOF BY PHYSICS"
                        statBadge="ZERO POWER"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        From 15,000:1 pressure spans in aerospace to ICU ventilators, passive force balance never loses power.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Why Physics Beats Software */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 400}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_force_final_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="F = P × A NEVER REBOOTS"
                    headline="THE MOST STUBBORN FEEDBACK LOOP EVER BUILT"
                    drawingNumber="BPE-41-55"
                    tone="obsidian-lab"
                  >
                    <DiaphragmForceBalanceSim mode="force_balance" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b03_divers_reuse",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_03.mp4"
                    imageSrc="media/ep41/broll_03_poster.jpg"
                    fieldStamp="ZERO FIRMWARE PATCHES · ZERO BATTERY DRAIN · PURE MECHANICS"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep41/cutouts/regulator_stage1.png"
                      label="F = P × A"
                      sublabel="NEVER CRASHES"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03_brass_cad_encore",
                startFrame: g2[2],
                render: () => <BrassRegulatorCutawayCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 10s End-Screen Curiosity Bridge to Ep40 MEMS Gyroscopes */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 420}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_bridge_card",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="NEXT · PURE GEOMETRY INSIDE YOUR POCKET"
                    headline="REPLACING MOVING PARTS WITH PHYSICS"
                    drawingNumber="BPE-41-56"
                    tone="obsidian-lab"
                    rightRevealStartFrame={4}
                    cutoutSrc="media/ep41/cutouts/regulator_stage1.png"
                    leftCard={{
                      eyebrow: "PRESSURE REGULATORS",
                      title: "BRASS SPRING + RUBBER SHEET",
                      statBadge: "200 -> 1 bar",
                      accent: "brass",
                      body: "Replaced fragile electronics with a 100:1 area lever balancing 707 N directly inside the gas stream.",
                    }}
                    rightCard={{
                      eyebrow: "WATCH NEXT · MEMS GYROS",
                      title: "1 mm ETCHED SILICON FORK",
                      statBadge: "25 kHz · 1,000 g",
                      accent: "brass",
                      body: "Traded spinning 20,000 rpm brass wheels for vibrating Coriolis forks that survive 1,000 drops.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_b04_end_screen_stage",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CONTINUE THE ENGINEERING SERIES"
                    headline="HOW A 1 mm CHIP REPLACED SPINNING GYROS"
                    drawingNumber="BPE-41-57"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/scuba_stage2.png")}
                        style={{ width: 360, height: 280, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="UP NEXT ON BLUEPRINT EARTH"
                        title="VIBRATING CORIOLIS SILICON FORKS"
                        statBadge="WATCH NEXT"
                        accent="brass"
                        width={560}
                        revealStartFrame={2}
                      >
                        See how a one-millimeter vacuum-sealed silicon tuning fork replaced heavy brass gyroscopes inside your phone.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_plate_outro",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep41/plates/plate_01.jpg"
                    fieldStamp="BLUEPRINT EARTH · EP41 MECHANICAL PRESSURE REGULATORS"
                    loopVideo={false}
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
