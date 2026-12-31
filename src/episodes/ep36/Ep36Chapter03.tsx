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
import { buildShotGrid, getEp36Chapter } from "./ep36Data";
import { MeanderAntennaCad3D } from "./Ep36Cad3D";
import { AdaptiveFreqHoppingSim, ClockSyncHopKernelSim } from "./Ep36Sims";
import { EP36_SPECIMEN_STAGES, renderEp36SpecimenSvg } from "./Ep36Specimen";

const TRANS = 16;

export const Ep36Chapter03: React.FC = () => {
  const ch = getEp36Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions natively (4+3+3+3+4 = 17 shots; SpecimenSpine stage 1)
  // ODD-group live clips: 1st use broll_12, 16, 17 + 2nd staggered use broll_01, 02, 03 (0 overlap with Ch02/Ch04!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 6);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 1942 Hedy Lamarr & George Antheil Piano-Roll Patent */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_piano_roll_plate",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep36/plate_03_piano_roll_sync.png"
                    fieldStamp="1942 SYNCHRONIZED PLAYER-PIANO ROLL MECHANISM · 88 FREQUENCY SLOTS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1942 TORPEDO PATENT"
                      value="88 TONES"
                      sublabel="LAMARR & ANTHEIL'S ANTI-JAMMING FREQUENCY HOP"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_patent_proof_card",
                startFrame: g0[1],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="UNITED STATES PATENT OFFICE · SECRET COMMUNICATION SYSTEM"
                    dateLabel="AUGUST 11, 1942"
                    headline="US PATENT 2,292,387 — HEDY LAMARR & GEORGE ANTHEIL"
                    quoteLines={[
                      "Synchronized slotted paper rolls step transmitter and receiver together across 88 carrier frequencies.",
                      "Prevents enemy jamming because no single frequency holds the guidance command long enough to drown out.",
                    ]}
                    highlightPhrase="step transmitter and receiver together"
                    citation="US Patent 2,292,387 (1942) · National Inventors Hall of Fame"
                    companionStickerSrc="media/ep36/cutout_earbud_pcb.png"
                    pointerLabel="SCALED TO SILICON"
                  />
                ),
              },
              {
                id: "ch03_b01_telecom_tower_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_16_telecom_tower.mp4"
                    imageSrc="media/ep36/broll_16_telecom_tower_poster.jpg"
                    fieldStamp="SPREAD-SPECTRUM TELECOM · FROM NAVAL ANTI-JAMMING TO POCKET AUDIO"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HALF A CENTURY LATER"
                      value="ERICSSON 1994"
                      sublabel="SHRANK FREQUENCY HOPPING INTO ONE TINY CHIP"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_splitflap_88_to_79",
                startFrame: g0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PIANO ROLL TO POCKET SILICON"
                    headline="88 MECHANICAL NOTES -> 79 DIGITAL LANES"
                    drawingNumber="BPE-36-16"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                        style={{ width: 390, height: 320, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="CLASSIC BLUETOOTH 1 MHz SLOTS"
                          fromValue="88 NOTES"
                          toValue="79 LANES"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={60}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="2,402 TO 2,480 MHz"
                          title="625 μs MICRO-PACKETS"
                          statBadge="1,600 JUMPS / SEC"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Each audio packet finishes and jumps away before a Wi-Fi burst can corrupt the sentence.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: 79 Narrow Lanes & 625 μs Hops */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_specimen_s1",
                startFrame: g1[0],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-36"
                    specimenName="2.4 GHz BLUETOOTH RF ARCHITECTURE"
                    stages={EP36_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.62}
                    renderSpecimenSvg={renderEp36SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch03_b02_pcb_green_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_12_pcb_green_traces.mp4"
                    imageSrc="media/ep36/broll_12_pcb_green_traces_poster.jpg"
                    fieldStamp="RF INTEGRATED CIRCUIT · 1,600 FREQUENCY RETUNES EVERY SECOND"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SILICON AGILITY"
                      value="625 μs"
                      sublabel="ONE BRIEF AUDIO BURST — THEN INSTANT JUMP"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_hopping_sim",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FREQUENCY-HOPPING SPREAD SPECTRUM (FHSS)"
                    headline="79 RAZOR-THIN 1 MHz LANES"
                    drawingNumber="BPE-36-17"
                    tone="obsidian-lab"
                  >
                    <AdaptiveFreqHoppingSim mode="afh_dodge" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b02_smartphone_desk_broll",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_19_smartphone_desk.mp4"
                    imageSrc="media/ep36/broll_19_smartphone_desk_poster.jpg"
                    fieldStamp="MODERN SMARTPHONE MASTER · SLICING 2,402–2,480 MHz INTO 79 LANES"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="1 MHz CHANNELS"
                      sublabel="2,402 TO 2,480 MHz"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep36/cutout_earbud_pcb.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: The Sync Paradox — How Does the Earbud Know Where to Jump? */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03_earbuds_park_stagger",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_01_earbuds_park.mp4"
                    imageSrc="media/ep36/broll_01_earbuds_park_poster.jpg"
                    fieldStamp="PHONE TO EARBUD LINK · 1,600 BLIND jumps/s IN PERFECT LOCKSTEP"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE SYNC PUZZLE"
                      value="NO MAP SENT"
                      sublabel="HOW DOES THE EARBUD KNOW THE NEXT CHANNEL?"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03_broadcast_vs_math",
                startFrame: g2[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="SOLVING BLIND SYNCHRONIZATION"
                    headline="SHOUTING THE MAP vs SHARED MATH"
                    drawingNumber="BPE-36-18"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep36/cutout_earbud_pcb.png"
                    leftCard={{
                      eyebrow: "BROADCASTING NEXT LANE",
                      title: "SEND A SCHEDULE PACKET",
                      statBadge: "STRANDED IN NOISE",
                      debunked: true,
                      accent: "crimson",
                      body: "One Wi-Fi burst corrupting the schedule leaves phone and earbud lost on separate frequencies.",
                    }}
                    rightCard={{
                      eyebrow: "DETERMINISTIC KERNEL",
                      title: "COMPUTE IT INDEPENDENTLY",
                      statBadge: "ZERO AIR TRAFFIC",
                      accent: "brass",
                      body: "Identical 48-bit address + 28-bit clock inputs yield the exact same next lane on both chips.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_b03_bus_earbuds_broll",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_17_bus_earbuds.mp4"
                    imageSrc="media/ep36/broll_17_bus_earbuds_poster.jpg"
                    fieldStamp="CITY BUS COMMUTER · TWO CHIPS JUMPING TOGETHER WITH ZERO SCHEDULE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="DETERMINISTIC MATH"
                      sublabel="SAME INPUTS -> SAME CHANNEL"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep36/cutout_earbud_pcb.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Zero Map — 48-Bit BD_ADDR + 28-Bit CLKN Clock Kernel */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_cafe_barista_stagger",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_03_cafe_barista.mp4"
                    imageSrc="media/ep36/broll_03_cafe_barista_poster.jpg"
                    fieldStamp="NOISY CAFÉ INTERFERENCE · ZERO SCHEDULE PACKETS TO CORRUPT"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="SHARED PAIRING SEED"
                      value="48-BIT ID"
                      sublabel="STORED PERMANENTLY INSIDE BOTH CHIPS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_kernel_sim",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BLUETOOTH HOPPING SELECTION KERNEL"
                    headline="48-BIT ID + 28-BIT CLOCK -> SAME LANE"
                    drawingNumber="BPE-36-19"
                    tone="obsidian-lab"
                  >
                    <ClockSyncHopKernelSim mode="kernel_math" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b04_piano_roll_reprise",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep36/plate_03_piano_roll_sync.png"
                    fieldStamp="DIGITAL EQUIVALENT OF TWO IDENTICAL PIANO ROLLS SPINNING IN SYNC"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="MASTER CLOCK TICK"
                      value="312.5 μs"
                      sublabel="28-BIT COUNTER STEPS BOTH RADIOS SIMULTANEOUSLY"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Deterministic Kernel + Quartz Crystal Drift & ±10 μs Catch Window (6 shots <= 6.0s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05_kernel_seed_card",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PAIRING HARDWARE SEED"
                    headline="48-BIT DEVICE ID + 28-BIT CLOCK SEED"
                    drawingNumber="BPE-36-19B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                        style={{ width: 390, height: 320, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="DETERMINISTIC LOGIC GATES"
                        title="312.5 μs HALF-SLOT TICK"
                        statBadge="ZERO SCHEDULE PACKET"
                        accent="brass"
                        width={510}
                        revealStartFrame={2}
                      >
                        Both chips feed the exact same phone address and master clock tick into identical scrambling gates.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_kernel_live_sim",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SIMULTANEOUS BLIND COMPUTATION"
                    headline="EXACT SAME NEXT CHANNEL ON BOTH SIDES"
                    drawingNumber="BPE-36-19C"
                    tone="obsidian-lab"
                  >
                    <ClockSyncHopKernelSim mode="kernel_math" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_quartz_cad_3d",
                startFrame: g4[2],
                render: () => <MeanderAntennaCad3D focus="quartz_kernel" />,
              },
              {
                id: "ch03_b05_earbuds_woman_stagger",
                startFrame: g4[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_02_earbuds_woman.mp4"
                    imageSrc="media/ep36/broll_02_earbuds_woman_poster.jpg"
                    fieldStamp="WARM EAR CANAL TEMPERATURE · ±20 ppm QUARTZ CRYSTAL DRIFT"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="THERMAL CLOCK WOBBLE"
                      value="±20 ppm"
                      sublabel="TINY QUARTZ CRYSTALS DRIFT AS EARBUDS WARM UP"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b05_drift_window_sim",
                startFrame: g4[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TIMING UNCERTAINTY CORRIDOR"
                    headline="±10 μs WINDOW CATCHES EVERY BURST"
                    drawingNumber="BPE-36-20"
                    tone="obsidian-lab"
                  >
                    <ClockSyncHopKernelSim mode="crystal_drift" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_splitflap_window",
                startFrame: g4[5],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RECEIVER CORRELATION GATE"
                    headline="20 μs GATE RE-ZEROS THE CLOCK"
                    drawingNumber="BPE-36-21"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                        style={{ width: 390, height: 320, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="RECEIVER TIMING TOLERANCE"
                          fromValue="0.0 μs"
                          toValue="±10 μs"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={62}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="SELF-CORRECTING SYNC"
                          title="RE-ZEROS ON EVERY PACKET"
                          statBadge="ZERO DRIFT RUNAWAY"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Each arriving access code snaps the earbud's 28-bit clock back onto the phone's exact microsecond.
                        </BlueprintSpecCard>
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
