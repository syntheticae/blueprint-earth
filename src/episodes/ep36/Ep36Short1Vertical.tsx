import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintCompareBeat, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp36Short } from "./ep36Data";
import { MeanderAntennaCad3D } from "./Ep36Cad3D";
import { AdaptiveFreqHoppingSim, ClockSyncHopKernelSim } from "./Ep36Sims";

const TRANS = 10;

export const Ep36Short1Vertical: React.FC = () => {
  const short = getEp36Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 5 transitions natively (3+3+3+4+3+3 = 19 shots, ALL <= 3.1s <= 3.6s!)
  // 100% native 1080x1920 vertical B-roll (broll_v01, v02, v04, v06), staggered 1.6s on 2nd use, 0 adjacent repeats
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 3);
  const g5 = buildShotGrid(seqDur[5], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — 79 Blind Radio Channels Without a Map */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep36/broll_v04_earbuds_park_v.mp4"
                    imageSrc="media/ep36/broll_v04_earbuds_park_v_poster.jpg"
                    eyebrow="BLUETOOTH 2.4 GHz · ZERO MAP"
                    headline={"79\u00A0BLIND CHANNELS."}
                    forceLabel=""
                    targetX={400}
                    targetY={880}
                    counterFrom="0 ch"
                    counterTo="79 BLIND"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "74%", height: "74%", marginRight: "auto", marginLeft: 56 }}>
                        <text x={360} y={142} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
                          1,600 BLIND jumps/s
                        </text>
                        <rect x={110} y={196} width={500} height={240} rx={12} fill="rgba(11,37,78,0.84)" stroke="#38BDF8" strokeWidth={4.5} />
                        {Array.from({ length: 15 }, (_, i) => (
                          <rect
                            key={`s1h_${i}`}
                            x={136 + i * 30}
                            y={i === 9 ? 236 : 338}
                            width={18}
                            height={i === 9 ? 176 : 74}
                            rx={3}
                            fill={i === 9 ? "#F5C84B" : "rgba(186,230,253,0.45)"}
                          />
                        ))}
                        <text x={360} y={505} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill={V10_COLORS.brass}>
                          625 μs PER FREQUENCY
                        </text>
                        <text x={360} y={572} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          ZERO SCHEDULE BROADCAST
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_earbud_cutout_v",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="5 g EARBUD TRANSCEIVER"
                    headline="79 BLIND LANES · ZERO DROPS"
                    drawingNumber="S1-01"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: "90%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                        style={{ width: 520, height: 470, objectFit: "contain", filter: "drop-shadow(0 18px 32px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="BLIND SYNCHRONIZATION"
                        title="PHONE + EARBUD JUMP TOGETHER"
                        statBadge="1,600 hops/s"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Both tiny radios abandon one frequency every 625 μs yet never miss a beat.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b1_train_broll_v",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_v01_train_headphones.mp4"
                    imageSrc="media/ep36/broll_v01_train_headphones_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LIVE COMMUTE"
                      value="625 μs"
                      sublabel="PER LANE BEFORE JUMPING AGAIN"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Paradox — 1,600 Jumps/s Dodging Roaring Wi-Fi */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_afh_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="2.4 GHz SPECTRUM DODGE"
                    headline="SPRINTING PAST ROARING Wi-Fi"
                    drawingNumber="S1-02"
                    tone="obsidian-lab"
                    vertical
                  >
                    <AdaptiveFreqHoppingSim mode="afh_dodge" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_subway_broll_v",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_v02_subway_headphones.mp4"
                    imageSrc="media/ep36/broll_v02_subway_headphones_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PACKED TRANSIT"
                      value="50+ RADIOS"
                      sublabel="ALL SHARING ONE 83.5 MHz STRIP"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b2_splitflap_1600_v",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HOPPING VELOCITY"
                    headline="1,600 FREQUENCY JUMPS EVERY SECOND"
                    drawingNumber="S1-03"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "90%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_wifi_router.png")}
                        style={{ width: 540, height: 390, objectFit: "contain", filter: "drop-shadow(0 18px 32px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSplitFlap
                        label="BLUETOOTH HOPPING RATE"
                        fromValue="0001 /s"
                        toValue="1,600 /s"
                        flipFrame={4}
                        flipDuration={16}
                        width={640}
                        fontSize={58}
                        accent="brass"
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: The Catch — Why Phone Can't Broadcast Next Channel */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_compare_map_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE BLIND CATCH"
                    headline="BROADCAST MAP vs SHARED MATH"
                    drawingNumber="S1-04"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "92%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_wifi_router.png")}
                        style={{ width: 320, height: 210, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(4,12,26,0.5))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="SHOUTING THE MAP"
                        title="NOISE SMASHES WARNING"
                        statBadge="STRANDED LINK"
                        debunked
                        accent="crimson"
                        width={700}
                        revealStartFrame={2}
                      >
                        If café static kills one schedule packet, your earbud is lost forever.
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="DETERMINISTIC KERNEL"
                        title="COMPUTE SAME CHANNEL"
                        statBadge="ZERO SCHEDULE SENT"
                        accent="brass"
                        width={700}
                        revealStartFrame={6}
                      >
                        Both chips calculate the exact next channel independently using shared math.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b3_pcb_broll_v",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_v06_pcb_traces_v.mp4"
                    imageSrc="media/ep36/broll_v06_pcb_traces_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO AIR OVERHEAD"
                      value="NO MAP"
                      sublabel="BOTH SILICON CHIPS KNOW WHERE TO MEET"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_blind_sim_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY BROADCASTING FAILS"
                    headline="Wi-Fi NOISE SWALLOWS SCHEDULE PACKETS"
                    drawingNumber="S1-05"
                    tone="obsidian-lab"
                    vertical
                  >
                    <AdaptiveFreqHoppingSim mode="blind_collisions" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Deterministic Kernel — 48-Bit Address + 28-Bit Clock */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_kernel_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SHARED PAIRING SEED"
                    headline="48-BIT ADDRESS + 28-BIT CLOCK"
                    drawingNumber="S1-06"
                    tone="obsidian-lab"
                    vertical
                  >
                    <ClockSyncHopKernelSim mode="kernel_math" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_cad_quartz_v",
                startFrame: g3[1],
                render: () => <MeanderAntennaCad3D vertical focus="quartz_kernel" />,
              },
              {
                id: "s1_b4_earbuds_stagger_v",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_v04_earbuds_park_v.mp4"
                    imageSrc="media/ep36/broll_v04_earbuds_park_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="PAIRING SECRET"
                      value="48-BIT ID"
                      sublabel="LOCKED TO YOUR PHONE'S 28-BIT MASTER CLOCK"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b4_splitflap_clock_v",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MASTER CLOCK RESOLUTION"
                    headline="TICKING EVERY 312.5 μs"
                    drawingNumber="S1-07"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "90%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                        style={{ width: 490, height: 420, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSplitFlap
                        label="28-BIT MASTER CLOCK TICK"
                        fromValue="0.0 μs"
                        toValue="312.5 μs"
                        flipFrame={4}
                        flipDuration={16}
                        width={640}
                        fontSize={58}
                        accent="brass"
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 05: Simultaneous Compute — Exact Same Channel Every Instant */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_train_stagger_v",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_v01_train_headphones.mp4"
                    imageSrc="media/ep36/broll_v01_train_headphones_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="IDENTICAL LOGIC GATES"
                      value="EXACT MATCH"
                      sublabel="BOTH RADIOS LAND ON THE SAME FREQUENCY"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b5_kernel_reprise_v",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO SCHEDULE PACKET"
                    headline="SAME MATH -> SAME NEXT CHANNEL"
                    drawingNumber="S1-08"
                    tone="obsidian-lab"
                    vertical
                  >
                    <ClockSyncHopKernelSim mode="kernel_math" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b5_pcb_stagger_v",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_v06_pcb_traces_v.mp4"
                    imageSrc="media/ep36/broll_v06_pcb_traces_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="HARDWARE LOCKSTEP"
                      value="1,600 / s"
                      sublabel="COMPUTED FRESH EVERY 625 μs"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 06: Crystal Drift ±10 μs Window -> Seamless Logical Loop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b6_drift_sim_v",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="QUARTZ CRYSTAL DRIFT (±20 ppm)"
                    headline="OPENING 10 μs EARLY CATCHES EVERY BURST"
                    drawingNumber="S1-09"
                    tone="obsidian-lab"
                    vertical
                  >
                    <ClockSyncHopKernelSim mode="crystal_drift" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b6_subway_stagger_v",
                startFrame: g5[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_v02_subway_headphones.mp4"
                    imageSrc="media/ep36/broll_v02_subway_headphones_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="CATCH WINDOW"
                      value="±10 μs"
                      sublabel="RE-ZEROS CLOCK ON EVERY ARRIVING BURST"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b6_loop_cutout_v",
                startFrame: g5[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BLIND SYNCHRONIZATION LOCKED"
                    headline="48-BIT ID + 28-BIT CLOCK + ±10 μs GATE"
                    drawingNumber="S1-10"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: "90%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                        style={{ width: 500, height: 420, objectFit: "contain", filter: "drop-shadow(0 18px 32px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="REWATCH SEAM"
                        title="79 BLIND LANES · ZERO LOST SYNC"
                        statBadge="DETERMINISTIC MATH"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Every arriving burst re-locks the clock so both earbuds keep leaping without a map.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
