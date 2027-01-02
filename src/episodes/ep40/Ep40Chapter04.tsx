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
import { PrimarySourceProofCard } from "../../components/v9";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp40Chapter } from "./ep40Data";
import { MemsTuningForkDieCad3D } from "./Ep40Cad3D";
import { BoschDrieVacuumSealSim } from "./Ep40Sims";
import { EP40_SPECIMEN_STAGES, renderEp40SpecimenSvg } from "./Ep40Specimen";

const TRANS = 16;

export const Ep40Chapter04: React.FC = () => {
  const ch = getEp40Chapter("ch04");
  // Split long beat 1 (31.63s bosch_drie_cycles) cleanly via Math.round(dur * 0.5)
  const b1HalfA = Math.round(ch.beats[1].durationFrames * 0.5);
  const splitBeats = [
    ch.beats[0],
    { ...ch.beats[1], id: `${ch.beats[1].id}_a`, durationFrames: b1HalfA },
    { ...ch.beats[1], id: `${ch.beats[1].id}_b`, startFrame: ch.beats[1].startFrame + b1HalfA, durationFrames: ch.beats[1].durationFrames - b1HalfA },
    ch.beats[2],
    ch.beats[3],
    ch.beats[4],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 sequences -> 5 transitions (4+4+4+3+4+5 = 24 shots; ALL <= 4.7s!)
  // 7/24 live B-roll strictly disjoint from Ch03 & Ch05 (1st: 21; 2nd w/ startFromSec=1.4: 05, 06, 09, 20, 10, 15) + plate_01
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1a = buildShotGrid(seqDur[1], 4);
  const g1b = buildShotGrid(seqDur[2], 4);
  const g2 = buildShotGrid(seqDur[3], 3);
  const g3 = buildShotGrid(seqDur[4], 4);
  const g4 = buildShotGrid(seqDur[5], 5);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1a[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/blueprint_unfold.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (19.1s): Wet Acid Undercut Failure — 4 shots (~4.75s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_cleanroom_plate",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep40/plate_01_drie_wafer.jpg"
                    fieldStamp="300 mm SINGLE-CRYSTAL SILICON WAFER · THOUSANDS OF 1 mm MEMS DIES"
                  >
                    <BrollKineticStatPill
                      eyebrow="MASS FABRICATION CHALLENGE"
                      value="30 : 1 DEPTH"
                      sublabel="SHEER VERTICAL 1 μm SILICON COMB CANYONS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_specimen_s2",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-40"
                    specimenName="GYROSCOPE EVOLUTION ANATOMY"
                    stages={EP40_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.28}
                    renderSpecimenSvg={renderEp40SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_b01_wafer_analyzer_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_21.mp4"
                    imageSrc="media/ep40/broll_21_poster.jpg"
                    fieldStamp="ISOTROPIC WET ETCH FAILURE · ACID DISSOLVES SIDEWALLS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WET CHEMICAL ACID"
                      value="UNDERCUT"
                      sublabel="EATS SIDEWAYS & COLLAPSES 1 μm COMB TEETH"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_wet_vs_drie_versus",
                startFrame: g0[3],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="MICROMACHINING BREAKTHROUGH"
                    headline="WET ACID ETCH vs BOSCH PULSED PLASMA"
                    drawingNumber="BPE-40-29"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep40/cutout_mems_die.png"
                    leftCard={{
                      eyebrow: "WET ISOTROPIC ACID",
                      title: "CHEWS SIDEWAYS 1:1",
                      statBadge: "TEETH COLLAPSE",
                      accent: "crimson",
                      debunked: true,
                      body: "Liquid etchant dissolves silicon laterally underneath the mask, ruining narrow comb trenches.",
                    }}
                    rightCard={{
                      eyebrow: "1994 BOSCH DRIE PROCESS",
                      title: "DIG 3 s · TEFLON COAT 2 s",
                      statBadge: "30:1 VERTICAL",
                      accent: "brass",
                      body: "Alternating SF6 plasma and C4F8 fluorocarbon polymer carves vertical silicon walls.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02A (15.8s): 1994 Bosch Patent & SF6 Etch — 4 shots (~3.95s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02a_bosch_proof_card",
                startFrame: g1a[0],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="DE4241045C1 / US5501893A · ROBERT BOSCH GMBH"
                    dateLabel="1994 PATENT ARCHIVE"
                    headline="THE BOSCH DEEP REACTIVE ION ETCHING PATENT"
                    citation="F. Laermer & A. Schilp · Method of Anisotropically Etching Silicon (1994)"
                    quoteLines={[
                      "Alternating SF6 plasma etching pulses with C4F8 polymer",
                      "deposition passivates vertical trench sidewalls while",
                      "directional ions clear the horizontal silicon trench floor.",
                    ]}
                    highlightPhrase="passivates vertical trench sidewalls"
                    companionStickerSrc="media/ep40/cutout_mems_die.png"
                    pointerLabel="30:1 VERTICAL SILICON COMBS"
                  />
                ),
              },
              {
                id: "ch04_b02a_drie_sim_stepA",
                startFrame: g1a[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BOSCH DRIE · 5-SECOND DIG-AND-COAT HEARTBEAT"
                    headline="SF6 DIGS FLOOR · C4F8 COATS THE WALL"
                    drawingNumber="BPE-40-31"
                    tone="cyanotype"
                  >
                    <BoschDrieVacuumSealSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02a_chip_install_reuse",
                startFrame: g1a[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_06.mp4"
                    imageSrc="media/ep40/broll_06_poster.jpg"
                    fieldStamp="SULFUR HEXAFLUORIDE (SF6) · FLUORINE RADICAL ETCH PULSE"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="ETCH PULSE (3 SECONDS)"
                      value="SF6 PLASMA"
                      sublabel="CARVES A 0.3 μm SHALLOW PIT BEFORE STOPPING"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02a_cycle_flap",
                startFrame: g1a[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="VALVE SWITCH TIMING"
                    headline="3 s PLASMA DIG · 2 s TEFLON SKIN"
                    drawingNumber="BPE-40-32"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_mems_die.png")}
                        style={{ width: 310, height: 230, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.7))" }}
                      />
                      <BlueprintSplitFlap
                        label="DRIE PULSE RATIO"
                        fromValue="1 : 1"
                        toValue="30 : 1"
                        flipFrame={2}
                        accent="brass"
                        width={400}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="C4F8 FLUOROCARBON"
                        title="TEFLON-LIKE WALL SHIELD"
                        statBadge="5 s CYCLE"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        Vertical ion bombardment blasts polymer off the horizontal floor while leaving vertical sidewalls coated.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02B (15.8s): C4F8 Teflon Wall Passivation — 4 shots (~3.95s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02b_drie_sim_stepB",
                startFrame: g1b[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DIRECTIONAL ION SPUTTERING"
                    headline="FLOOR OPENS · SIDEWALLS STAY PROTECTED"
                    drawingNumber="BPE-40-33"
                    tone="cyanotype"
                  >
                    <BoschDrieVacuumSealSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02b_lab_spec_reuse",
                startFrame: g1b[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_20.mp4"
                    imageSrc="media/ep40/broll_20_poster.jpg"
                    fieldStamp="INDUCTIVELY COUPLED PLASMA REACTOR · WAFER BATCH ETCH"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep40/cutout_mems_die.png"
                      label="100 PLASMA CYCLES"
                      sublabel="CHISELS 30 μm DEEP CANYONS"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02b_mems_die_25d",
                startFrame: g1b[2],
                render: () => <MemsTuningForkDieCad3D />,
              },
              {
                id: "ch04_b02b_aspect_chart",
                startFrame: g1b[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TRENCH DEPTH PROGRESSION"
                    headline="100 CYCLES CARVE VERTICAL CANYONS"
                    drawingNumber="BPE-40-34"
                    tone="obsidian-lab"
                  >
                    <StagedBlueprintChart
                      title="SILICON TRENCH DEPTH vs BOSCH DRIE CYCLES (μm)"
                      subtitle="AT CONSTANT 1.0 μm TRENCH WIDTH (ZERO LATERAL UNDERCUT)"
                      maxValue={35}
                      width={1060}
                      height={460}
                      calloutText="30:1 VERTICAL CANYON IN 8 MINUTES"
                      calloutFrame={36}
                      series={[
                        {
                          name: "VERTICAL TRENCH DEPTH (μm)",
                          color: "#34D399",
                          revealStartFrame: 3,
                          revealDurationFrames: 45,
                          points: [
                            { label: "0 CYC", value: 0, displayValue: "0 μm" },
                            { label: "25 CYC", value: 7.5, displayValue: "7.5 μm" },
                            { label: "50 CYC", value: 15, displayValue: "15 μm" },
                            { label: "75 CYC", value: 22.5, displayValue: "22.5 μm" },
                            { label: "100 CYC", value: 30, displayValue: "30 μm" },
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

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (15.4s): Scalloped Canyons & Blood-Cell Flexures — 3 shots (~5.1s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_pcb_die_reuse",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_05.mp4"
                    imageSrc="media/ep40/broll_05_poster.jpg"
                    fieldStamp="SEM SIDEWALL SCALLOPS · SUSPENDED FLEXURE SPRINGS"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="FLEXURE SPRING WIDTH"
                      value="3.0 μm"
                      sublabel="THINNER THAN A HUMAN RED BLOOD CELL"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b03_single_crystal_card",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MONOLITHIC SINGLE-CRYSTAL SILICON"
                    headline="STRONGER THAN STEEL · ZERO METAL FATIGUE"
                    drawingNumber="BPE-40-35"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_mems_die.png")}
                        style={{ width: 350, height: 250, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.72))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="ZERO GRAIN BOUNDARIES"
                        title="FLEXES TRILLIONS OF CYCLES"
                        statBadge="7 GPa YIELD"
                        accent="brass"
                        width={620}
                        revealStartFrame={3}
                      >
                        Pure single-crystal silicon has zero grain boundaries to creep, bending at 25 kHz for years without fatiguing.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b03_drie_sim_recap",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RELEASED PROOF MASS"
                    headline="FREE-FLOATING SILICON TUNING FORK"
                    drawingNumber="BPE-40-36"
                    tone="cyanotype"
                  >
                    <BoschDrieVacuumSealSim />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (16.9s): Squeeze-Film Air Damping ("Cold Honey") — 4 shots (~4.2s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_ic_macro_reuse",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_09.mp4"
                    imageSrc="media/ep40/broll_09_poster.jpg"
                    fieldStamp="SQUEEZE-FILM GAS DAMPING · 1 ATMOSPHERE VISCOUS TRAP"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="ROOM AIR AT 1 μm"
                      value="COLD HONEY"
                      sublabel="GAS MOLECULES SMOTHER 25 kHz VIBRATION INSTANTLY"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_qfactor_chart",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RESONANCE QUALITY FACTOR (Q)"
                    headline="VACUUM BOOSTS RINGING 20,000-FOLD"
                    drawingNumber="BPE-40-37"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <BlueprintBarChart
                        title="RESONATOR QUALITY FACTOR Q (LOG COMPARISON)"
                        subtitle="1 ATMOSPHERE ROOM AIR vs 1 mbar SEALED MEMS CAVITY"
                        maxValue={100}
                        width={860}
                        height={450}
                        rows={[
                          { label: "1,013 mbar ROOM AIR (CHOKED)", value: 12, displayValue: "Q = 15", tone: "crimson" },
                          { label: "100 mbar PARTIAL VACUUM", value: 44, displayValue: "Q = 800", tone: "brass" },
                          { label: "1.0 mbar MEMS GYRO CAVITY", value: 86, displayValue: "Q = 30,000", tone: "cyan" },
                          { label: "0.001 mbar SPACE QUARTZ HRG", value: 98, displayValue: "Q = 10,000,000", tone: "cyan" },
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
                id: "ch04_b04_drone_hover_reuse",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_15.mp4"
                    imageSrc="media/ep40/broll_15_poster.jpg"
                    fieldStamp="MICRO-WATT BATTERY BUDGET · HIGH-Q VACUUM EFFICIENCY"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep40/cutout_mems_die.png"
                      label="MILLIWATT POWER"
                      sublabel="VACUUM LETS FORK RING EFFORTLESSLY"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_air_vs_vac_versus",
                startFrame: g3[3],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="CAVITY ATMOSPHERE CONTROL"
                    headline="OPEN ROOM AIR vs 1 mbar SEALED LID"
                    drawingNumber="BPE-40-38"
                    tone="cyanotype"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep40/cutout_mems_die.png"
                    leftCard={{
                      eyebrow: "1,013 mbar ROOM AIR",
                      title: "SQUEEZE-FILM CHOKES FORK",
                      statBadge: "STALLS DEAD",
                      accent: "crimson",
                      debunked: true,
                      body: "Trapped nitrogen between 1 μm comb teeth acts like viscous syrup against microgram silicon.",
                    }}
                    rightCard={{
                      eyebrow: "1 mbar WAFER CAP",
                      title: "NEAR-SPACE POCKET IN PHONE",
                      statBadge: "1/1,000 ATM",
                      accent: "brass",
                      body: "Glass-frit wafer bonding traps a 1-millibar vacuum cavity before the wafer is ever diced.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (22.4s): 1 mbar Vacuum Cap & Titanium Getter Sponge — 5 shots (~4.48s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b05_vac_seal_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WAFER-LEVEL VACUUM PACKAGING + Ti GETTER"
                    headline="TITANIUM GETTER TRAPS GAS FOR 10 YEARS"
                    drawingNumber="BPE-40-39"
                    tone="cyanotype"
                  >
                    <BoschDrieVacuumSealSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_getter_flap",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HERMETIC CAVITY PRESSURE"
                    headline="OUTER SPACE SEALED INSIDE YOUR POCKET"
                    drawingNumber="BPE-40-40"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_mems_die.png")}
                        style={{ width: 310, height: 230, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.7))" }}
                      />
                      <BlueprintSplitFlap
                        label="SEALED CAVITY PRESSURE"
                        fromValue="1 ATM"
                        toValue="1 mbar"
                        flipFrame={2}
                        accent="brass"
                        width={430}
                        fontSize={60}
                      />
                      <BlueprintSpecCard
                        eyebrow="REACTIVE TITANIUM GETTER"
                        title="CHEMICALLY TRAPS STRAY GAS"
                        statBadge="10-YR VACUUM"
                        accent="brass"
                        width={450}
                        revealStartFrame={3}
                      >
                        Thin-film titanium sputtered on the lid ceiling bonds stray hydrogen and oxygen permanently as solid oxide.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_cockpit_bridge_reuse",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_10.mp4"
                    imageSrc="media/ep40/broll_10_poster.jpg"
                    fieldStamp="NEXT CHALLENGE · WHY AIRLINERS STILL REFUSE PHONE GYROS"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE HIDDEN WEAKNESS"
                      value="10 °/h DRIFT"
                      sublabel="THERMAL SPRING SHIFT MISSES LONDON BY 2,500 km"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b05_mems_die_25d",
                startFrame: g4[3],
                render: () => <MemsTuningForkDieCad3D />,
              },
              {
                id: "ch04_b05_specimen_s2_close",
                startFrame: g4[4],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-40"
                    specimenName="GYROSCOPE EVOLUTION ANATOMY"
                    stages={EP40_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.22}
                    renderSpecimenSvg={renderEp40SpecimenSvg}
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
