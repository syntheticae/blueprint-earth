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

export const Ep40Chapter03: React.FC = () => {
  const ch = getEp40Chapter("ch03");
  // Split climax beat 4 (33.2s antiphase_subtraction) cleanly via Math.round(dur * 0.5)
  const b4HalfA = Math.round(ch.beats[4].durationFrames * 0.5);
  const splitBeats = [
    ch.beats[0],
    ch.beats[1],
    ch.beats[2],
    ch.beats[3],
    { ...ch.beats[4], id: `${ch.beats[4].id}_a`, durationFrames: b4HalfA },
    { ...ch.beats[4], id: `${ch.beats[4].id}_b`, startFrame: ch.beats[4].startFrame + b4HalfA, durationFrames: ch.beats[4].durationFrames - b4HalfA },
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 sequences -> 5 transitions (4+3+4+4+4+4 = 23 shots; ALL <= 4.8s!)
  // 7/23 live B-roll strictly disjoint from Ch02 (1st: 07, 08, 19, 12; 2nd from Ch01 w/ startFromSec=1.4: 01, 04, 16)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4a = buildShotGrid(seqDur[4], 4);
  const g4b = buildShotGrid(seqDur[5], 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (15.6s): Sub-Atomic Paradox — 4 shots (~3.9s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_smd_board_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_07.mp4"
                    imageSrc="media/ep40/broll_07_poster.jpg"
                    fieldStamp="CONSUMER IMU PACKAGE · $2 SILICON SENSOR"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SUB-ATOMIC SIGNAL"
                      value="0.01 nm"
                      sublabel="2 FLAT PLATES DROWN IN THERMAL STATIC"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_specimen_s1",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-40"
                    specimenName="GYROSCOPE EVOLUTION ANATOMY"
                    stages={EP40_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.48}
                    renderSpecimenSvg={renderEp40SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch03_b01_flat_plate_versus",
                startFrame: g0[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="CAPACITIVE AREA MULTIPLICATION"
                    headline="SINGLE PLATE vs 200 INTERLOCKING TEETH"
                    drawingNumber="BPE-40-17"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep40/cutout_mems_die.png"
                    leftCard={{
                      eyebrow: "2 FLAT CAPACITOR PLATES",
                      title: "DROWNED BY THERMAL NOISE",
                      statBadge: "0.5 aF LOST",
                      accent: "crimson",
                      debunked: true,
                      body: "A single edge capacitor produces less charge than stray wire capacitance on the circuit board.",
                    }}
                    rightCard={{
                      eyebrow: "200 INTERDIGITATED COMBS",
                      title: "200x PARALLEL AREA BOOST",
                      statBadge: "100 aF PULSE",
                      accent: "brass",
                      body: "Interlocking silicon teeth sum 200 parallel micro-capacitors inside a 1 mm square.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_b01_microscope_broll",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_19.mp4"
                    imageSrc="media/ep40/broll_19_poster.jpg"
                    fieldStamp="INTERDIGITATED COMB GEOMETRY · 1 μm TRENCH SEPARATION"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep40/cutout_mems_die.png"
                      label="200 SILICON FINGERS"
                      sublabel="SLID TOGETHER WITHOUT TOUCHING"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (12.8s): Interdigitated Comb Fingers — 3 shots (~4.25s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_comb_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CAPACITIVE COMB ARRAY · C = ε₀ · A / d"
                    headline="1 μm GAP AMPLIFIES SUB-ATOMIC SHIFT"
                    drawingNumber="BPE-40-18"
                    tone="cyanotype"
                  >
                    <CoriolisTuningForkCapSim mode="drive_coriolis" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b02_pcb_ic_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_08.mp4"
                    imageSrc="media/ep40/broll_08_poster.jpg"
                    fieldStamp="CO-PACKAGED CMOS ASIC · WIRE-BONDED 0.5 mm BESIDE MEMS DIE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TRENCH WIDTH"
                      value="1.0 μm"
                      sublabel="70x NARROWER THAN A HUMAN HAIR"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_mems_die_25d",
                startFrame: g1[2],
                render: () => <MemsTuningForkDieCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (19.4s): 100 Attofarad Lock-In Amplifier — 4 shots (~4.85s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03_attofarad_flap",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ATTOFARAD CHARGE DETECTION"
                    headline="100 ATTOFARADS LOCKED AT 25 kHz"
                    drawingNumber="BPE-40-19"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_mems_die.png")}
                        style={{ width: 310, height: 230, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.7))" }}
                      />
                      <BlueprintSplitFlap
                        label="CAPACITANCE SHIFT"
                        fromValue="000 aF"
                        toValue="100 aF"
                        flipFrame={2}
                        accent="brass"
                        width={410}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="SYNCHRONOUS DEMODULATION"
                        title="LOCKS ONTO 25 kHz PITCH"
                        statBadge="0.1 fF"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        Like a radio tuned to one station, the amplifier ignores every frequency except 25 kHz.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b03_chip_socket_reuse",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_04.mp4"
                    imageSrc="media/ep40/broll_04_poster.jpg"
                    fieldStamp="CHARGE-INTEGRATING AMPLIFIER · SUB-FEMTOFARAD RESOLUTION"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="ELECTRON COUNT EQUIVALENT"
                      value="~600 e⁻"
                      sublabel="TINY CHARGE PACKET PULSING 25,000 TIMES A SECOND"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03_comb_count_chart",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PARALLEL COMB SCALING"
                    headline="MORE FINGERS LIFT SIGNAL OUT OF NOISE"
                    drawingNumber="BPE-40-20"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="SENSE CAPACITANCE ΔC vs COMB FINGER PAIRS (aF)"
                      subtitle="AT 0.01 nm CORIOLIS DEFLECTION ACROSS 1 μm GAP"
                      maxValue={120}
                      width={1060}
                      height={460}
                      calloutText="200 FINGERS CLEAR ASIC NOISE FLOOR 20x"
                      calloutFrame={36}
                      series={[
                        {
                          name: "CAPACITANCE PULSE (ATTOFARADS)",
                          color: "#F5C84B",
                          revealStartFrame: 3,
                          revealDurationFrames: 45,
                          points: [
                            { label: "1 PAIR", value: 1, displayValue: "0.5 aF" },
                            { label: "50 PAIRS", value: 25, displayValue: "25 aF" },
                            { label: "100 PAIRS", value: 50, displayValue: "50 aF" },
                            { label: "150 PAIRS", value: 75, displayValue: "75 aF" },
                            { label: "200 PAIRS", value: 100, displayValue: "100 aF" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b03_runway_lockin_broll",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_14.mp4"
                    imageSrc="media/ep40/broll_14_poster.jpg"
                    fieldStamp="SYNCHRONOUS LOCK-IN AMPLIFIER · 25 kHz CARRIER EXTRACTION"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LOCK-IN TUNING"
                      value="25 kHz"
                      sublabel="IGNORES EVERY FREQUENCY EXCEPT THE CARRIER PITCH"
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

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (19.1s): 1,000 g Table Drop Shock Reversal — 4 shots (~4.75s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_phone_hand_reuse",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_01.mp4"
                    imageSrc="media/ep40/broll_01_poster.jpg"
                    fieldStamp="EVERYDAY IMPACT HAZARD · DESK TAP & FOOTSTEP JOLTS"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="TABLE DROP ACCELERATION"
                      value="1,000 g"
                      sublabel="100,000x STRONGER THAN THE CORIOLIS WHISPER"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_shock_ratio_chart",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FORCE ASYMMETRY PROBLEM"
                    headline="SHOCK DWARFS CORIOLIS 100,000 TO 1"
                    drawingNumber="BPE-40-22"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <BlueprintBarChart
                        title="ACCELERATION FORCE ON PROOF MASS (LOG SCALE)"
                        subtitle="WHY A SINGLE VIBRATING MASS WOULD BLIND INSTANTLY"
                        maxValue={100}
                        width={860}
                        height={450}
                        rows={[
                          { label: "TABLE DROP / TAP IMPACT", value: 98, displayValue: "1,000 g", tone: "crimson" },
                          { label: "RUNNING / STAIR FOOTSTEP", value: 58, displayValue: "8.0 g", tone: "brass" },
                          { label: "EARTH GRAVITY TILT", value: 40, displayValue: "1.0 g", tone: "cyan" },
                          { label: "WRIST CORIOLIS ACCELERATION", value: 12, displayValue: "0.01 g", tone: "cyan" },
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
                id: "ch03_b04_turbulence_wing_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_12.mp4"
                    imageSrc="media/ep40/broll_12_poster.jpg"
                    fieldStamp="VIBRATION & SHOCK REJECTION · FLIGHT & MOBILE ENVIRONMENTS"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep40/cutout_mems_die.png"
                      label="SINGLE MASS FAILS"
                      sublabel="CAN'T SEPARATE DROP FROM TURN"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_diff_sim_intro",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COMMON-MODE vs DIFFERENTIAL"
                    headline="WHY EVERY GYRO USES TWO MASSES"
                    drawingNumber="BPE-40-23"
                    tone="cyanotype"
                  >
                    <CoriolisTuningForkCapSim mode="differential_comb" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05A (16.6s): Anti-Phase Drive Geometry — 4 shots (~4.15s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05a_diff_sim_main",
                startFrame: g4a[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ANTI-PHASE SUBTRACTION BRIDGE · C1 - C2"
                    headline="SHOCK MOVES IN LOCKSTEP · TURN SPLITS"
                    drawingNumber="BPE-40-24"
                    tone="cyanotype"
                  >
                    <CoriolisTuningForkCapSim mode="differential_comb" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05a_mems_die_25d",
                startFrame: g4a[1],
                render: () => <MemsTuningForkDieCad3D />,
              },
              {
                id: "ch03_b05a_drone_coast_reuse",
                startFrame: g4a[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_16.mp4"
                    imageSrc="media/ep40/broll_16_poster.jpg"
                    fieldStamp="HIGH-VIBRATION DRONE FRAME · PROPELLER BUZZ CANCELED"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="SHOCK CANCELLATION"
                      value="50,000 : 1"
                      sublabel="COMMON-MODE REJECTION RATIO (94 dB)"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b05a_versus_shock_turn",
                startFrame: g4a[3],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="DIFFERENTIAL CAPACITOR BRIDGE"
                    headline="LINEAR BUMP vs WRIST ROTATION"
                    drawingNumber="BPE-40-25"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep40/cutout_mems_die.png"
                    leftCard={{
                      eyebrow: "DESK IMPACT (LINEAR)",
                      title: "BOTH MASSES SHIFT DOWN",
                      statBadge: "C1 - C2 = 0",
                      accent: "crimson",
                      debunked: true,
                      body: "Identical downward shift adds equal capacitance to both combs and subtracts out to zero.",
                    }}
                    rightCard={{
                      eyebrow: "WRIST TWIST (ROTATION)",
                      title: "LEFT UP · RIGHT DOWN",
                      statBadge: "C1 - C2 = 2x",
                      accent: "brass",
                      body: "Opposite drive speeds flip the Coriolis vector, doubling the true turn signal cleanly.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05B (16.6s): 50,000:1 Cancellation Payoff — 3 shots (~5.53s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05b_50000x_flap",
                startFrame: g4b[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DIFFERENTIAL BRIDGE GAIN"
                    headline="50,000-TO-1 SHOCK REJECTION"
                    drawingNumber="BPE-40-26"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_mems_die.png")}
                        style={{ width: 310, height: 230, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.7))" }}
                      />
                      <BlueprintSplitFlap
                        label="SHOCK REJECTION"
                        fromValue="00,001:1"
                        toValue="50,000:1"
                        flipFrame={2}
                        accent="brass"
                        width={430}
                        fontSize={60}
                      />
                      <BlueprintSpecCard
                        eyebrow="ANTI-PHASE SYMMETRY"
                        title="CANCELS WALKING & TAPS"
                        statBadge="2x SIGNAL"
                        accent="brass"
                        width={450}
                        revealStartFrame={3}
                      >
                        Mechanical coupling keeps both silicon frames locked 180 degrees out of phase across millions of cycles.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05b_diff_sim_close",
                startFrame: g4b[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SYMMETRIC SILICON BRIDGE"
                    headline="TRUE ROTATION DOUBLES ON SUBTRACTION"
                    drawingNumber="BPE-40-27"
                    tone="cyanotype"
                  >
                    <CoriolisTuningForkCapSim mode="differential_comb" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05b_fab_bridge_card",
                startFrame: g4b[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT HURDLE: WAFER FABRICATION"
                    headline="HOW DO YOU CARVE 1 μm SILICON CANYONS?"
                    drawingNumber="BPE-40-28"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_mems_die.png")}
                        style={{ width: 360, height: 260, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.72))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="MANUFACTURING CRISIS"
                        title="WET CHEMICAL ACID EATS SIDEWAYS"
                        statBadge="30:1 NEEDED"
                        accent="crimson"
                        width={620}
                        revealStartFrame={3}
                      >
                        Carving billions of vertical 1-micrometer comb teeth required inventing a pulsed plasma skin inside vacuum chambers.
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
