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
  SpecimenSpine,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp41Chapter } from "./ep41Data";
import { BrassRegulatorCutawayCad3D } from "./Ep41Cad3D";
import { DiaphragmForceBalanceSim, TwoStageBalancedDiveSim } from "./Ep41Sims";
import { EP41_SPECIMEN_STAGES, renderEp41SpecimenSvg } from "./Ep41Specimen";

const TRANS = 16;

export const Ep41Chapter03: React.FC = () => {
  const ch = getEp41Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 7 native beats -> 3+3+3+3+3+3+3 = 21 shots (all holds <= 6.2s)
  // 6 live B-roll shots: 1st uses (13, 14, 08) + 2nd uses from Ch01 (01, 02, 12 with startFromSec=1.2)
  const g0 = buildShotGrid(seqDur[0] ?? 460, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 480, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 440, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 480, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 746, 4);
  const g5 = buildShotGrid(seqDur[5] ?? 460, 3);
  const g6 = buildShotGrid(seqDur[6] ?? 420, 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: (seqDur[0] ?? 460) + (seqDur[1] ?? 480) + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 460) + (seqDur[1] ?? 480) + (seqDur[2] ?? 440) + (seqDur[3] ?? 480) + g4[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Centerline Cutaway Reveal */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 460}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_stage1_cutaway",
                startFrame: g0[0],
                render: () => <BrassRegulatorCutawayCad3D />,
              },
              {
                id: "ch03_b01_brass_macro_broll",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_13.mp4"
                    imageSrc="media/ep41/broll_13_poster.jpg"
                    fieldStamp="THREE RUGGED PARTS · COIL SPRING · DIAPHRAGM · POPPET PIN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="INSIDE THE BRASS BODY"
                      value="3 PARTS"
                      sublabel="ZERO GEARS · ZERO SOLENOIDS · ZERO CIRCUIT BOARDS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_specimen_s1",
                startFrame: g0[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-41"
                    specimenName="PRESSURE REGULATOR ARCHITECTURE"
                    stages={EP41_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.42}
                    renderSpecimenSvg={renderEp41SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Force = Pressure x Area Equation */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 480}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_force_balance_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE FUNDAMENTAL EQUATION · F = P × A"
                    headline="30 mm DIAPHRAGM vs 3 mm POPPET SEAT"
                    drawingNumber="BPE-41-18"
                    tone="obsidian-lab"
                  >
                    <DiaphragmForceBalanceSim mode="force_balance" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b02_area_bar_chart",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AREA MULTIPLIER GEOMETRY"
                    headline="707 mm² STAGE vs 7.07 mm² PINHOLE"
                    drawingNumber="BPE-41-19"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, width: "100%" }}>
                      <BlueprintBarChart
                        title="EFFECTIVE SURFACE AREA COMPARISON (mm²)"
                        subtitle="10x DIAMETER DIFFERENCE = 100x SURFACE AREA LEVERAGE"
                        maxValue={800}
                        width={860}
                        height={440}
                        rows={[
                          { label: "30 mm RUBBER DIAPHRAGM (π × 15²)", value: 707, displayValue: "707 mm²", tone: "cyan" },
                          { label: "3 mm BRASS POPPET SEAT (π × 1.5²)", value: 35, displayValue: "7.07 mm²", tone: "brass" },
                        ]}
                      />
                      <Img
                        src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                        style={{ width: 320, height: 380, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b02_spring_pivot_broll",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_14.mp4"
                    imageSrc="media/ep41/broll_14_poster.jpg"
                    fieldStamp="GEOMETRIC AMPLIFICATION · 100-TO-1 FORCE ADVANTAGE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep41/cutouts/regulator_stage1.png"
                      label="100:1 AREA RATIO"
                      sublabel="707 mm² vs 7.07 mm²"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 100:1 Mechanical Amplifier */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 440}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03_area_versus",
                startFrame: g2[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="MECHANICAL AMPLIFIER BUILT OF EMPTY SPACE"
                    headline="LOW-PRESSURE STAGE vs HIGH-PRESSURE PIN"
                    drawingNumber="BPE-41-20"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep41/cutouts/regulator_stage1.png"
                    leftCard={{
                      eyebrow: "200 bar TANK SUPPLY",
                      title: "TRAPPED BEHIND 3 mm PINHOLE",
                      statBadge: "7.07 mm²",
                      accent: "crimson",
                      body: "Massive pressure acts across an area smaller than a pencil lead, keeping its push strictly bounded.",
                    }}
                    rightCard={{
                      eyebrow: "10 bar CHAMBER AIR",
                      title: "PUSHES ACROSS FULL 30 mm SHEET",
                      statBadge: "707 mm²",
                      accent: "brass",
                      body: "A hundred-times wider flexible elastomer diaphragm turns gentle 10 bar air into 707 N of closing authority.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_b03_brass_reuse_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_12.mp4"
                    imageSrc="media/ep41/broll_12_poster.jpg"
                    fieldStamp="PRECISION BRASS CAVITY · MACHINED TO MICRON SEAT TOLERANCE"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="AREA MULTIPLIER"
                      value="100:1"
                      sublabel="LOW PRESSURE EASILY DEFEATS 200 bar SUPPLY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03_ratio_flap",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PURE GEOMETRIC LEVERAGE"
                    headline="DIAMETER × 10 = AREA × 100"
                    drawingNumber="BPE-41-21"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                        style={{ width: 290, height: 360, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="DIAPHRAGM / PIN RATIO"
                        fromValue="001:1"
                        toValue="100:1"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="WHY 10 bar WINS"
                        title="1.0 N/mm² × 707 mm² = 707 N"
                        statBadge="72 kg FORCE"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        Ten bar acting over a coin-sized rubber disc produces the weight of a full-grown adult pushing upward.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 707 N Steel Spring Balance */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 480}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_spring_cutaway",
                startFrame: g3[0],
                render: () => <BrassRegulatorCutawayCad3D />,
              },
              {
                id: "ch03_b04_spring_flap",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AT REST · SPRING DOMINATES"
                    headline="707 N STEEL COIL SHOVES POPPET OPEN"
                    drawingNumber="BPE-41-22"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                        style={{ width: 290, height: 360, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="CALIBRATED SPRING LOAD"
                        fromValue="000 N"
                        toValue="707 N"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="OPEN-BY-DEFAULT DESIGN"
                        title="ADULT WEIGHT ON A 30 mm COIN"
                        statBadge="72 kg PUSH"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        When chamber pressure is low, the heavy steel coil pushes the brass pin off its polymer seat to flood air in.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b04_diver_reuse_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_01.mp4"
                    imageSrc="media/ep41/broll_01_poster.jpg"
                    fieldStamp="FIRST-STAGE CHAMBER REFILL · 200 bar AIR ENTERS AT SONIC SPEED"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Negative Feedback Tie at 707 N = 707 N */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 480}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05_feedback_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EXACT FORCE TIE · 10 bar × 707 mm²"
                    headline="707 N AIR TIES 707 N SPRING -> SEALS COLD"
                    drawingNumber="BPE-41-23"
                    tone="obsidian-lab"
                  >
                    <DiaphragmForceBalanceSim mode="force_balance" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_tie_bar_chart",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CLOSED-LOOP SHUTOFF EQUILIBRIUM"
                    headline="OPPOSING FORCES CANCEL TO ZERO"
                    drawingNumber="BPE-41-24"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="DIAPHRAGM VERTICAL FORCE BALANCE AT 10.0 bar (N)"
                      subtitle="UPWARD CHAMBER PRESSURE EXACTLY MATCHES CALIBRATED COIL SPRING"
                      maxValue={800}
                      width={1040}
                      height={430}
                      rows={[
                        { label: "STEEL COIL SPRING PUSHING DOWN", value: 707, displayValue: "707 N DOWN", tone: "brass" },
                        { label: "10 bar AIR ACROSS 707 mm² UP", value: 707, displayValue: "707 N UP", tone: "cyan" },
                        { label: "INHALE DIP (-0.02 bar) -> OPENS PIN", value: 705, displayValue: "705 N -> OPEN", tone: "crimson" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_diver_tank_reuse",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_02.mp4"
                    imageSrc="media/ep41/broll_02_poster.jpg"
                    fieldStamp="ZERO-FLOW LOCKUP · POLYMER SEAT SEALS AGAINST 200 bar"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="CHAMBER LOCKUP"
                      value="10.00 bar"
                      sublabel="DIAPHRAGM LIFTS · POPPET SNAPS SHUT COLD"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b05_lockup_card",
                startFrame: g4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="POLYMER SEAT LOCKUP"
                    headline="AIRFLOW HALTS COLD AT 10.00 bar"
                    drawingNumber="BPE-41-24B"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                        style={{ width: 290, height: 360, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="EXACT FORCE EQUILIBRIUM"
                        title="0.2 mm LIFT SEALS 200 bar"
                        statBadge="707 N TIE"
                        accent="brass"
                        width={560}
                        revealStartFrame={2}
                      >
                        The instant upward diaphragm force matches the 707 N spring, the brass poppet kisses its polymer seat and stops every molecule.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: Dynamic Analog PID Controller (-0.02 bar Trigger) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 460}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b06_pid_flap",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO-LAG ANALOG FEEDBACK LOOP"
                    headline="A 0.02 bar DIP RE-OPENS THE PIN"
                    drawingNumber="BPE-41-25"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                        style={{ width: 290, height: 360, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="TRIGGER SENSITIVITY"
                        fromValue="10.00"
                        toValue="09.98"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="PHYSICAL PID COMPUTER"
                        title="AUTO-TRACKS EVERY BREATH"
                        statBadge="-0.02 bar"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        Every sip drops chamber force by 1.4 N, letting the steel spring crack the pin open until 10.00 bar returns.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b06_deep_water_broll",
                startFrame: g5[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_08.mp4"
                    imageSrc="media/ep41/broll_08_poster.jpg"
                    fieldStamp="CONTINUOUS MECHANICAL REGULATION · ZERO CODE, ZERO CLOCK CYCLES"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep41/cutouts/scuba_stage2.png"
                      label="PHYSICAL PID"
                      sublabel="CARVED FROM BRASS"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b06_force_sim_cycle",
                startFrame: g5[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CONTINUOUS TUG-OF-WAR"
                    headline="SPRING OPENS · AIR CLOSES · REPEAT"
                    drawingNumber="BPE-41-26"
                    tone="cyanotype"
                  >
                    <DiaphragmForceBalanceSim mode="force_balance" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 07: Open Loop #2 — Tank Drain (200->20 bar) & 30m Ocean Depth */}
        <TransitionSeries.Sequence durationInFrames={seqDur[6] ?? 420}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b07_open_loop_versus",
                startFrame: g6[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="OPEN LOOP #2 · THE TWO HIDDEN DISTURBANCES"
                    headline="WHY DOESN'T THIS SPRING LOSE CONTROL?"
                    drawingNumber="BPE-41-27"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep41/cutouts/scuba_tank.png"
                    leftCard={{
                      eyebrow: "DISTURBANCE 1 · TANK DRAIN",
                      title: "SUPPLY FALLS 200 -> 20 bar",
                      statBadge: "-90% SUPPLY",
                      accent: "crimson",
                      body: "As your cylinder empties over a 40-minute dive, tank force slamming on the brass poppet collapses by 127 N.",
                    }}
                    rightCard={{
                      eyebrow: "DISTURBANCE 2 · OCEAN DEPTH",
                      title: "SEA PRESSURE JUMPS 1 -> 4 bar",
                      statBadge: "30 m DEEP",
                      accent: "brass",
                      body: "At 30 m underwater, 1 bar air would collapse your chest — your lungs suddenly need exact 4 bar ambient air.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_b07_drift_preview_sim",
                startFrame: g6[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · SOLVING SUPPLY-PRESSURE DRIFT"
                    headline="UNBALANCED POPPET vs HOLLOW BALANCED STEM"
                    drawingNumber="BPE-41-28"
                    tone="obsidian-lab"
                  >
                    <TwoStageBalancedDiveSim mode="unbalanced_drift" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b07_cold_expansion_broll",
                startFrame: g6[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_17.mp4"
                    imageSrc="media/ep41/broll_17_poster.jpg"
                    fieldStamp="REAL-WORLD DISTURBANCES · TANK DRAIN, DEPTH & EXPANSION CHILL"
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
