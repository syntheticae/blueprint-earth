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
  StagedBlueprintChart,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp40Chapter } from "./ep40Data";
import { MemsTuningForkDieCad3D } from "./Ep40Cad3D";
import { CoriolisTuningForkCapSim } from "./Ep40Sims";
import { EP40_SPECIMEN_STAGES, renderEp40SpecimenSvg } from "./Ep40Specimen";

const TRANS = 16;

export const Ep40Chapter02: React.FC = () => {
  const ch = getEp40Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats (15.63s, 19.73s, 15.43s, 12.13s, 10.93s) -> 4+4+3+3+3 = 17 shots
  // 7/17 live B-roll strictly disjoint from Ch01 (15, 17, 18, 06, 09, 03, 20 — all 1st uses!)
  const g0 = buildShotGrid(seqDur[0] ?? 469, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 592, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 463, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 364, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 328, 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 469) + g1[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 469) + (seqDur[1] ?? 592) + (seqDur[2] ?? 463) + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (15.6s): Housefly Halteres Clue — 4 shots (~3.9s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 469}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_drone_hover_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_15.mp4"
                    imageSrc="media/ep40/broll_15_poster.jpg"
                    fieldStamp="AGILE MIDAIR FLIGHT CONTROL · BIOLOGICAL GYROSCOPE CLUE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HOUSEFLY HALTERES"
                      value="150 Hz BEAT"
                      sublabel="TWIN VIBRATING DRUMSTICKS BEHIND THE WINGS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_specimen_s0",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-40"
                    specimenName="GYROSCOPE EVOLUTION ANATOMY"
                    stages={EP40_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.58}
                    renderSpecimenSvg={renderEp40SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_b01_lab_microscope_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_20.mp4"
                    imageSrc="media/ep40/broll_20_poster.jpg"
                    fieldStamp="BIOMIMETIC MECHANICS · ZERO ROTATING BEARINGS IN NATURE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep40/cutout_mems_die.png"
                      label="NO WHEELS IN BIOLOGY"
                      sublabel="OSCILLATION SENSES TURN RATE"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_haltere_versus",
                startFrame: g0[3],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="EVOLUTIONARY FLIGHT CONTROL"
                    headline="HOUSEFLY HALTERES vs SILICON MEMS"
                    drawingNumber="BPE-40-09"
                    tone="cyanotype"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep40/cutout_mems_die.png"
                    leftCard={{
                      eyebrow: "DIPTERA FLY HALTERES",
                      title: "150 Hz CLUBBED STALKS",
                      statBadge: "150 Hz",
                      accent: "brass",
                      body: "Nerve strain gauges at the stalk base feel sideways bending whenever the fly banks in midair.",
                    }}
                    rightCard={{
                      eyebrow: "DRAPER SILICON FORK",
                      title: "25,000 Hz PROOF MASSES",
                      statBadge: "25 kHz",
                      accent: "brass",
                      body: "Etched silicon frames beat 166x faster than fly stalks, sensing rotation via the exact same physics.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (19.7s): Earth Hurricane Coriolis & Merry-Go-Round — 4 shots (~4.9s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 592}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_earth_orbit_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_17.mp4"
                    imageSrc="media/ep40/broll_17_poster.jpg"
                    fieldStamp="PLANETARY CORIOLIS EFFECT · ROTATING REFERENCE FRAME"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HURRICANE CURL PHYSICS"
                      value="90° PUSH"
                      sublabel="MOVING STRAIGHT ON A TURNING STAGE CURVES SIDEWAYS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_coriolis_fork_sim",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ORTHOGONAL CORIOLIS COUPLING · Fc = -2m(Ω × v)"
                    headline="MOTION + ROTATION = SIDEWAYS PUSH"
                    drawingNumber="BPE-40-10"
                    tone="cyanotype"
                  >
                    <CoriolisTuningForkCapSim mode="drive_coriolis" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b02_clouds_aerial_broll",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_18.mp4"
                    imageSrc="media/ep40/broll_18_poster.jpg"
                    fieldStamp="ROTATING FRAME INERTIA · APPARENT LATERAL DEFLECTION"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="MERRY-GO-ROUND ANALOGY"
                      value="Fc ⊥ VELOCITY"
                      sublabel="PROPORTIONAL TO BOTH SPEED v AND TURN RATE Ω"
                      position="bottom-right"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_coriolis_law_chart",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LINEAR RATE SCALING"
                    headline="FASTER TURN DOUBLES SIDEWAYS PUSH"
                    drawingNumber="BPE-40-11"
                    tone="obsidian-lab"
                  >
                    <StagedBlueprintChart
                      title="CORIOLIS DEFLECTION vs WRIST TURN RATE (pm)"
                      subtitle="AT CONSTANT 25 kHz (±5 μm) SILICON DRIVE OSCILLATION"
                      maxValue={40}
                      width={1060}
                      height={460}
                      calloutText="STRICTLY LINEAR WITH TURN RATE Ω"
                      calloutFrame={36}
                      series={[
                        {
                          name: "LATERAL CORIOLIS SHIFT (PICOMETERS)",
                          color: "#38BDF8",
                          revealStartFrame: 3,
                          revealDurationFrames: 45,
                          points: [
                            { label: "0 °/s", value: 0, displayValue: "0 pm" },
                            { label: "90 °/s", value: 10, displayValue: "10 pm" },
                            { label: "180 °/s", value: 20, displayValue: "20 pm" },
                            { label: "270 °/s", value: 30, displayValue: "30 pm" },
                            { label: "360 °/s", value: 38, displayValue: "38 pm" },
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

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (15.4s): 1990s Draper Tuning Fork — 3 shots (~5.1s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 463}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_chip_mount_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_06.mp4"
                    imageSrc="media/ep40/broll_06_poster.jpg"
                    fieldStamp="DRAPER LABORATORY · 1990s MICROMACHINED TUNING-FORK GYRO"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep40/cutout_mems_die.png"
                      label="DRAPER LAB BREAKTHROUGH"
                      sublabel="ANTI-PHASE TINES TWIST THE STEM"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b03_mems_die_25d",
                startFrame: g2[1],
                render: () => <MemsTuningForkDieCad3D />,
              },
              {
                id: "ch02_b03_fork_drive_sim",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ANTI-PHASE TUNING FORK GEOMETRY"
                    headline="OPPOSITE TINE SPEEDS REVERSE CORIOLIS"
                    drawingNumber="BPE-40-12"
                    tone="cyanotype"
                  >
                    <CoriolisTuningForkCapSim mode="drive_coriolis" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (12.1s): 25 kHz Electrostatic Drive — 3 shots (~4.0s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 364}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_ic_macro_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_09.mp4"
                    imageSrc="media/ep40/broll_09_poster.jpg"
                    fieldStamp="ULTRASONIC SILICON RESONANCE · ABOVE HUMAN HEARING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ELECTROSTATIC DRIVE"
                      value="25 kHz"
                      sublabel="25,000 CYCLES PER SECOND ACROSS A ±5 μm STROKE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b04_25khz_flap",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ULTRASONIC CARRIER PITCH"
                    headline="25,000 BEATS EVERY SECOND"
                    drawingNumber="BPE-40-13"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_mems_die.png")}
                        style={{ width: 320, height: 240, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.7))" }}
                      />
                      <BlueprintSplitFlap
                        label="SILICON FORK PITCH"
                        fromValue="00 kHz"
                        toValue="25 kHz"
                        flipFrame={2}
                        accent="brass"
                        width={410}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="ULTRASONIC IMMUNITY"
                        title="ABOVE 20 kHz AUDIO NOISE"
                        statBadge="±5 μm"
                        accent="brass"
                        width={450}
                        revealStartFrame={3}
                      >
                        Operating above audible sound keeps concert bass and engine rumble from shaking the carrier pitch.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_phone_wrist_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_03.mp4"
                    imageSrc="media/ep40/broll_03_poster.jpg"
                    fieldStamp="WRIST TILT MYSTERY · SUB-ATOMIC DISPLACEMENT PUZZLE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE BRUTAL CATCH"
                      value="0.01 nm"
                      sublabel="10x SMALLER THAN ONE SILICON ATOM"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (10.9s): Sub-Atomic 0.01 nm Open Loop — 3 shots (~3.6s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 328}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b05_atom_scale_chart",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SUB-ATOMIC LENGTH COMPARISON"
                    headline="TEN TIMES SMALLER THAN AN ATOM"
                    drawingNumber="BPE-40-14"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <BlueprintBarChart
                        title="PHYSICAL LENGTH SCALE (LOG COMPARISON)"
                        subtitle="RED BLOOD CELL DOWN TO MEMS CORIOLIS SHIFT"
                        maxValue={100}
                        width={860}
                        height={450}
                        rows={[
                          { label: "HUMAN RED BLOOD CELL", value: 95, displayValue: "7,000 nm", tone: "cyan" },
                          { label: "MEMS COMB TRENCH GAP", value: 76, displayValue: "1,000 nm", tone: "brass" },
                          { label: "SINGLE SILICON ATOM DIAMETER", value: 42, displayValue: "0.22 nm", tone: "cyan" },
                          { label: "CORIOLIS FORK SIDEWAYS SHIFT", value: 16, displayValue: "0.01 nm", tone: "crimson" },
                        ]}
                      />
                      <Img
                        src={staticFile("media/ep40/cutout_mems_die.png")}
                        style={{ width: 390, height: 280, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.7))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_subatomic_flap",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OPEN-LOOP MEASUREMENT PARADOX"
                    headline="READING 10 PICOMETERS IN A $2 CHIP"
                    drawingNumber="BPE-40-15"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="CORIOLIS DEFLECTION"
                        fromValue="0.22 nm"
                        toValue="0.01 nm"
                        flipFrame={2}
                        accent="crimson"
                        width={430}
                        fontSize={62}
                      />
                      <Img
                        src={staticFile("media/ep40/cutout_mems_die.png")}
                        style={{ width: 300, height: 230, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.65))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="1/10TH OF AN ATOM"
                        title="TOO SMALL FOR OPTICS"
                        statBadge="0.01 nm"
                        accent="brass"
                        width={450}
                        revealStartFrame={3}
                      >
                        No ruler or camera fits inside a phone chip — engineers had to turn sub-atomic motion into electric capacitance.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_jet_scale_bridge",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_13.mp4"
                    imageSrc="media/ep40/broll_13_poster.jpg"
                    fieldStamp="CAPACITIVE MULTIPLIER BRIDGE · 200 INTERLOCKING SILICON TEETH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PARALLEL COMB ARRAY"
                      value="200 PAIRS"
                      sublabel="SUMS SUB-ATOMIC MOTION INTO A READABLE CHARGE PULSE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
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
