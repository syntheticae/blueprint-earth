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
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildWeightedGrid, getEp26Chapter } from "./ep26Data";
import { BlueLedDiePackageCad3D } from "./Ep26Cad3D";
import { InGanQuantumWellSim } from "./Ep26Sims";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep26Chapter05: React.FC = () => {
  const ch = getEp26Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 15 shots (3+4+3+3+2), all <= 6.45s (< 6.8s clip dur); 6 live B-roll (11, 09, 07, 15, 13, 03 — ALL 2nd use @1.8, 0 overlap w/ Ch04 & Ch06!)
  const g0 = buildWeightedGrid(seqDur[0], [6.3, 6.5, 6.4]);
  const g1 = buildWeightedGrid(seqDur[1], [5.4, 5.2, 5.4, 5.1]);
  const g2 = buildWeightedGrid(seqDur[2], [5.8, 5.8, 5.6]);
  const g3 = buildWeightedGrid(seqDur[3], [5.5, 5.4, 5.3]);
  const g4 = buildWeightedGrid(seqDur[4], [4.6, 4.4]);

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
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 36, volume: 0.12 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[0], durationFrames: 32, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Two Remaining Curveballs — 365 nm Invisible UV + 10^8 cm^-2 Cracks */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_optics_ring_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_11.mp4"
                    imageSrc="media/ep26/broll_11_poster.jpg"
                    fieldStamp="PURE GaN EMISSION · 365 nm INVISIBLE ULTRAVIOLET"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="PURE GaN BANDGAP"
                      value="3.40 eV"
                      sublabel="365 nm UV — STILL TOO HIGH FOR VISIBLE BLUE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_two_curveballs_compare",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="TWO FINAL OBSTACLES IN PURE GaN"
                    headline="INVISIBLE UV LIGHT & 10⁸ cm⁻² CRACKS"
                    drawingNumber="BPE-26-34"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard
                      eyebrow="CURVEBALL 1 · SPECTRUM"
                      title="3.40 eV = 365 nm UV"
                      statBadge="INVISIBLE"
                      accent="brass"
                      width={520}
                      revealStartFrame={2}
                    >
                      <p style={cardBodyStyle}>
                        Pure GaN fires ultraviolet photons outside human vision — it must drop 0.65 eV to hit 450 nm.
                      </p>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep26/cutout_02_blue_led_die.png")}
                      style={{ width: 250, height: 240, objectFit: "contain", flexShrink: 0 }}
                    />
                    <BlueprintSpecCard
                      eyebrow="CURVEBALL 2 · DEFECTS"
                      title="100M CRACKS / cm²"
                      statBadge="10⁸ cm⁻² LEFT"
                      accent="crimson"
                      debunked
                      width={520}
                      revealStartFrame={10}
                    >
                      <p style={cardBodyStyle}>
                        Even buffered wafers kept 10⁸ threading cracks — 10,000× denser than red GaAs chips survive.
                      </p>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_cleanroom_chamber_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_09.mp4"
                    imageSrc="media/ep26/broll_09_poster.jpg"
                    fieldStamp="DEFECT TOLERANCE PARADOX · WHY DOES GaN SHINE?"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="SEMICONDUCTOR RULE BROKEN"
                      value="10⁸ cm⁻²"
                      sublabel="WOULD TURN ANY RED GaAs CHIP PITCH BLACK"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Why 10^8 cm^-2 Cracks Kill GaAs Instantly (InGanQuantumWellSim uv_leak) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_uv_leak_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STANDARD SEMICONDUCTOR FAILURE · PURE GaN"
                    headline="WANDERING ELECTRONS DIE AT CRACK POTHOLES"
                    drawingNumber="BPE-26-35"
                    tone="deep-lab"
                  >
                    <InGanQuantumWellSim mode="uv_leak" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_wafer_socket_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_07.mp4"
                    imageSrc="media/ep26/broll_07_poster.jpg"
                    fieldStamp="DISLOCATION LIMIT · 10⁴ cm⁻² KILLS GaAs"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="CONVENTIONAL LIMIT"
                      value="10,000×"
                      sublabel="MORE DEFECTS THAN STANDARD CHIPS SURVIVE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_defect_tolerance_bars",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DEFECT TOLERANCE LOG COMPARISON"
                    headline="InGaN SHINES DESPITE 10,000× MORE CRACKS"
                    drawingNumber="BPE-26-36"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="MAXIMUM TOLERATED DISLOCATION DENSITY (LOG10 cm⁻²)"
                      subtitle="THREADING DISLOCATIONS BEFORE LED EMISSION COLLAPSES"
                      maxValue={9.5}
                      width={1320}
                      height={540}
                      rows={[
                        { label: "RED GaAs LED (DIES FAST)", value: 4.0, displayValue: "10⁴ cm⁻² MAX", tone: "crimson" },
                        { label: "RIVAL ZnSe (DARK VEINS)", value: 4.5, displayValue: "10⁴–10⁵ cm⁻² MAX", tone: "brass" },
                        { label: "BLUE InGaN QUANTUM WELL", value: 8.5, displayValue: "10⁸ cm⁻² STILL BRIGHT", tone: "cyan" },
                      ]}
                      startFrame={2}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_lab_bench_broll",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_15.mp4"
                    imageSrc="media/ep26/broll_15_poster.jpg"
                    fieldStamp="INDIUM ALLOYING · QUANTUM BANDGAP TUNING"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep26/cutout_02_blue_led_die.png"
                      position="bottom-left"
                      label="3 nm ACTIVE SLICE"
                      sublabel="15–20% INDIUM FLIPS THE QUANTUM RULES"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 3 nm InGaN Quantum Well — 3.40 - 0.65 = 2.75 eV (450 nm Royal Blue) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_bandgap_tuning_chart",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="INDIUM ALLOY BANDGAP ENGINEERING"
                    headline="3.40 − 0.65 = 2.75 eV LANDS ON 450 nm BLUE"
                    drawingNumber="BPE-26-37"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="InGaN BANDGAP ENERGY (eV) VS INDIUM FRACTION (%)"
                      subtitle="3 nm QUANTUM WELL BANDGAP STEP-DOWN INTO VISIBLE BLUE"
                      maxValue={3.8}
                      width={1320}
                      height={540}
                      series={[
                        {
                          name: "InGaN BANDGAP (eV)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 4,
                          revealDurationFrames: 34,
                          points: [
                            { label: "0% In (365 nm UV)", value: 3.4, displayValue: "3.40 eV" },
                            { label: "8% In (405 nm VIOLET)", value: 3.05, displayValue: "3.05 eV" },
                            { label: "18% In (450 nm BLUE)", value: 2.75, displayValue: "2.75 eV" },
                            { label: "28% In (525 nm GREEN)", value: 2.35, displayValue: "2.35 eV" },
                          ],
                        },
                      ]}
                      calloutText="18% In = 2.75 eV (450 nm ROYAL BLUE)"
                      calloutFrame={22}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_prism_spectrum_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_13.mp4"
                    imageSrc="media/ep26/broll_13_poster.jpg"
                    fieldStamp="TUNED ROYAL BLUE EMISSION · 450 nm PEAK"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="QUANTUM WELL DROP"
                      value="2.75 eV"
                      sublabel="3.40 eV PURE GaN − 0.65 eV INDIUM SHIFT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_bandgap_splitflap",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="EXACT QUANTUM WELL TUNING"
                    headline="18% INDIUM PULLS UV INTO PURE BLUE"
                    drawingNumber="BPE-26-38"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                        <BlueprintSplitFlap
                          fromValue="3.40 eV"
                          toValue="2.75 eV"
                          label="BANDGAP DROP (−0.65 eV · 3 nm InGaN)"
                          accent="brass"
                          flipFrame={6}
                          flipDuration={18}
                          width={520}
                          fontSize={68}
                        />
                        <BlueprintSplitFlap
                          fromValue="365 nm"
                          toValue="450 nm"
                          label="INVISIBLE UV -> ROYAL BLUE PHOTON"
                          accent="crimson"
                          flipFrame={14}
                          flipDuration={18}
                          width={520}
                          fontSize={68}
                        />
                      </div>
                      <Img
                        src={staticFile("media/ep26/cutout_02_blue_led_die.png")}
                        style={{ width: 340, height: 324, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Indium Tide-Pool Localization Saves Photons From Cracks (InGanQuantumWellSim blue_well_trap) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_blue_well_trap_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CARRIER LOCALIZATION · QUANTUM TIDE POOLS"
                    headline="INDIUM POCKETS TRAP CHARGE BEFORE CRACKS"
                    drawingNumber="BPE-26-39"
                    tone="deep-lab"
                  >
                    <InGanQuantumWellSim mode="blue_well_trap" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_tidepool_versus",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={8}
                    eyebrow="WHY IMPERFECTION BECAME A SUPERPOWER"
                    headline="FLAT WELLS LEAK — INDIUM TRAPS LIGHT"
                    drawingNumber="BPE-26-40"
                    tone="lit-drafting"
                    cutoutSrc="media/ep26/cutout_02_blue_led_die.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "UNIFORM CRYSTAL",
                      title: "FREE DRIFT TO CRACKS",
                      statBadge: "WASTED HEAT",
                      accent: "crimson",
                      debunked: true,
                      body: "Unconfined electrons wander laterally until they hit vertical dislocations and die.",
                    }}
                    rightCard={{
                      eyebrow: "3 nm InGaN POCKETS",
                      title: "NANOMETER TIDE POOLS",
                      statBadge: "450 nm PHOTONS",
                      accent: "brass",
                      body: "Indium clumps pin electrons and holes together so they fire photons safely clear of cracks.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_led_bulb_glow_broll",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_03.mp4"
                    imageSrc="media/ep26/broll_03_poster.jpg"
                    fieldStamp="NOVEMBER 1993 · COMMERCIAL CANDELA-CLASS BLUE LED"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="NICHIA LAUNCH · NOV 1993"
                      value="100× BRIGHTER"
                      sublabel="STUNNED EVERY MAJOR OPTICS LAB ON EARTH"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Sculpted Live 3D CAD Stage — Complete Blue LED + Phosphor Die Package */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_led_die_cad3d",
                startFrame: g4[0],
                render: () => <BlueLedDiePackageCad3D />,
              },
              {
                id: "ch05_nov1993_bridge",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NOVEMBER 1993 · THE 31-YEAR WALL FALLS"
                    headline="450 nm BLUE UNLOCKS DAYLIGHT WHITE"
                    drawingNumber="BPE-26-41"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                        <BlueprintSplitFlap
                          fromValue="0.01 cd"
                          toValue="> 1.0 cd"
                          label="NICHIA InGaN LAUNCH (100× LEAP OVER SiC)"
                          accent="crimson"
                          flipFrame={4}
                          flipDuration={16}
                          width={540}
                          fontSize={66}
                        />
                        <BlueprintSplitFlap
                          fromValue="450 nm"
                          toValue="WHITE"
                          label="YAG:Ce PHOSPHOR COATING READY"
                          accent="brass"
                          flipFrame={12}
                          flipDuration={16}
                          width={540}
                          fontSize={66}
                        />
                      </div>
                      <Img
                        src={staticFile("media/ep26/cutout_03_led_bulb_cutaway.png")}
                        style={{ width: 250, height: 420, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
