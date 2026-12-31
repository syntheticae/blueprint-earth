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
  BrollKineticStatPill,
  BrollMarkerHighlight,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, buildWeightedGrid, getEp24Chapter, splitBeatsToFive } from "./ep24Data";
import { NandCellStackCad3D, SiliconWaferDieCad3D } from "./Ep24Cad3D";
import { OxideWearAndLdpcSim } from "./Ep24Sims";
import { EP24_SPECIMEN_STAGES, renderEp24SpecimenSvg } from "./Ep24Specimen";

const TRANS = 16;

export const Ep24Chapter06: React.FC = () => {
  const ch = getEp24Chapter("ch06");
  const fiveBeats = splitBeatsToFive(ch.beats); // 5 sequences -> 4 TransitionSeries.Transition cuts!
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 15 shots total, 5 live B-roll (broll_09, broll_10, broll_12, broll_17, broll_11 — all 2nd use staggered, 0 Ch05 overlap!), 1 cleanroom plate
  const g0 = buildWeightedGrid(seqDur[0], [4.3, 4.3, 6.4]); // broll_09(1.8), broll_10(1.8), SpecimenSpine 3
  const g1 = buildWeightedGrid(seqDur[1], [6.8, 4.4, 6.8]); // wear sim, broll_12(1.8), bars
  const g2 = buildWeightedGrid(seqDur[2], [4.1, 6.8]); // broll_17(1.4), LDPC sim
  const g3w = buildWeightedGrid(seqDur[3], [3.0, 5.6, 5.6]); // broll_11(1.4 -> 4.4<4.91!), cleanroom plate, SiliconWaferDieCad3D
  const g4 = buildShotGrid(seqDur[4], 2); // ~7.3s each (NandCellStackCad3D, SplitFlap 232L)

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        openingSting={null}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[2], durationFrames: 32, volume: 0.12 },
          { file: "audio/sfx/blueprint_unfold.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[0], durationFrames: 36, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Dedicated Flash Controller IC Inside the UFS Package */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_motherboard_ctrl_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_09.mp4"
                    imageSrc="media/ep24/broll_09_poster.jpg"
                    fieldStamp="UFS FLASH PACKAGE • DEDICATED CONTROLLER PROCESSOR"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="HIDDEN CO-PROCESSOR"
                      value="3 RESCUE LOOPS"
                      sublabel="WEAR LEVELING · GARBAGE COLLECT · LDPC ECC"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_socket_ctrl_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_10.mp4"
                    imageSrc="media/ep24/broll_10_poster.jpg"
                    fieldStamp="SILICON REFEREE • RUNS NONSTOP BEHIND YOUR BACK"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep24/cutout_01_nand_chip.png"
                      position="top-left"
                      label="FLASH TRANSLATION LAYER"
                      sublabel="HIDES OXIDE WEAR FROM YOUR OS"
                      accent="brass"
                      startFrame={5}
                      durationFrames={88}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_specimen_stage3",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-24"
                    specimenName="3D NAND QUANTUM CHARGE-TRAP STACK"
                    stages={EP24_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.32}
                    renderSpecimenSvg={renderEp24SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Dynamic & Static Wear Leveling Across Cold & Hot Blocks */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_wear_leveling_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 24-06A"
                    eyebrow="DYNAMIC & STATIC WEAR LEVELING"
                    headline="SPREADING WRITES EVENLY ACROSS EVERY DIE"
                    tone="lit-drafting"
                  >
                    <OxideWearAndLdpcSim mode="controller_rescue" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_die_wear_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_12.mp4"
                    imageSrc="media/ep24/broll_12_poster.jpg"
                    fieldStamp="LOGICAL-TO-PHYSICAL MAP • REROUTES HOT APP CACHE"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={640}
                      y={340}
                      width={520}
                      height={300}
                      label="RELOCATES COLD PHOTOS TOO"
                      color={V10_COLORS.brass}
                      startFrame={6}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_lifetime_bars",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 24-06"
                    eyebrow="REAL-WORLD LIFESPAN MULTIPLIER"
                    headline="WEAR LEVELING EXTENDS CHIP LIFE 10×"
                    tone="lit-drafting"
                  >
                    <BlueprintBarChart
                      title="DAILY PHONE STORAGE SURVIVAL"
                      subtitle="EXPECTED OPERATIONAL LIFESPAN (YEARS)"
                      rows={[
                        { label: "UNMANAGED HOT BLOCK", value: 0.5, displayValue: "~6 MONTHS", tone: "crimson" },
                        { label: "DYNAMIC LEVELING ONLY", value: 3.5, displayValue: "3.5 YEARS", tone: "cyan" },
                        { label: "FULL STATIC + LDPC ECC", value: 10.0, displayValue: "10+ YEARS", tone: "brass" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03A: Background Garbage Collection & LDPC Math */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_socket_pins_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_17.mp4"
                    imageSrc="media/ep24/broll_17_poster.jpg"
                    fieldStamp="IDLE ON CHARGER • BACKGROUND GARBAGE COLLECTION"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="IDLE HOUSEKEEPING"
                      value="PRE-ERASED"
                      sublabel="SWEEPS VALID PAGES WHILE YOU SLEEP"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_ldpc_ecc_sim",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 24-06B"
                    eyebrow="LOW-DENSITY PARITY-CHECK (LDPC) MATH"
                    headline="REBUILDING FLIPPED BITS IN REAL TIME"
                    tone="deep-lab"
                  >
                    <OxideWearAndLdpcSim mode="controller_rescue" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "vertical" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03B: Real-Time Bit Recovery & 8-Die Bus */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_gold_pins_stagger_broll",
                startFrame: g3w[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_11.mp4"
                    imageSrc="media/ep24/broll_11_poster.jpg"
                    fieldStamp="SEAMLESS RECOVERY • BIT-PERFECT PHOTO PLAYBACK"
                    loopVideo={false}
                    startFromSec={1.4}
                  />
                ),
              },
              {
                id: "ch06_cleanroom_precision_plate",
                startFrame: g3w[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep24/plate_02_cleanroom_fab.jpg"
                    fieldStamp="ONE MILLIMETER OF SILICON • QUANTUM CHOREOGRAPHY"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch06_cad3d_package_detail",
                startFrame: g3w[2],
                cutAccent: "punch",
                render: () => (
                  <SiliconWaferDieCad3D
                    eyebrow="8-DIE PARALLEL BUS"
                    title="CONTROLLER BALANCES ALL 8 SILICON DIES"
                    drawingNumber="CAD 24-02B // LDPC BUS"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Grand Finale — 1 mm Silicon, 200-Story Skyscraper, Zero Power */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_finale_cad_pillar",
                startFrame: g4[0],
                render: () => (
                  <NandCellStackCad3D
                    eyebrow="200-STORY SILICON SKYSCRAPER"
                    title="20 ATOMS OF GLASS · ZERO POWER"
                    drawingNumber="CAD 24-01E // FINALE"
                  />
                ),
              },
              {
                id: "ch06_splitflap_232",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="MET 24-06"
                    eyebrow="INSIDE ONE MILLIMETER OF SILICON"
                    headline="232 FLOORS LOCKED WITH ZERO POWER"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 56, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep24/cutout_02_silicon_wafer.png")} style={{ width: 280, height: 240, objectFit: "contain" }} />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20 }}>
                        <BlueprintSplitFlap label="QUANTUM STACK" fromValue="20 V" toValue="0 V LOCK" flipFrame={12} fontSize={78} width={480} />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 22, fontWeight: 700, color: V10_COLORS.brass }}>
                          20 V TUNNELING · 5 nm SILICA · 232 LAYERS
                        </div>
                      </div>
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
