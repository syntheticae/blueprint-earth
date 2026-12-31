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
import { EarbudCutaway25D } from "./Ep36Cad3D";
import { AdaptiveFreqHoppingSim, MicrowaveInterferenceSim } from "./Ep36Sims";

const TRANS = 10;

export const Ep36Short2Vertical: React.FC = () => {
  const short = getEp36Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 5 transitions natively (3+3+3+4+3+3 = 19 shots, ALL <= 3.1s <= 3.6s!)
  // 100% native 1080x1920 vertical B-roll (broll_v05, v03, v01, v06), staggered 1.6s on 2nd use, 0 adjacent repeats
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
          { file: "audio/sfx/metal_clank.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — 1,000 W Microwave vs 1 mW Earbuds */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep36/broll_v05_microwave_v.mp4"
                    imageSrc="media/ep36/broll_v05_microwave_v_poster.jpg"
                    eyebrow="SAME 2.4 GHz AIR · 1,000,000× GAP"
                    headline={"1,000\u00A0W vs 1\u00A0mW."}
                    forceLabel=""
                    targetX={400}
                    targetY={880}
                    counterFrom="1 mW"
                    counterTo="1,000 W"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "78%", height: "78%", marginRight: "auto", marginLeft: 44 }}>
                        <text x={360} y={136} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={46} fontWeight={700} fill="#FFFFFF">
                          1,000,000× POWER FIGHT
                        </text>
                        <rect x={80} y={194} width={560} height={114} rx={12} fill="#D91E36" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={360} y={264} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={30} fontWeight={700} fill="#FFFFFF">
                          OVEN: 1,000 W @ 2.45 GHz
                        </text>
                        <rect x={80} y={348} width={380} height={104} rx={12} fill="#0A1A32" stroke="#F5C84B" strokeWidth={4} />
                        <text x={270} y={412} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={30} fontWeight={700} fill="#FFFFFF">
                          EARBUDS: 1 mW
                        </text>
                        <rect x={110} y={492} width={500} height={74} rx={10} fill="rgba(10, 26, 50, 0.92)" stroke="#34D399" strokeWidth={3} />
                        <text x={360} y={542} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={38} fontWeight={700} fill="#6EE7B7">
                          YET YOUR SONG PLAYS ON
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_magnetron_cutout_v",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="2,450 MHz CAVITY MAGNETRON"
                    headline="1,000 W RIGHT BESIDE YOUR EARS"
                    drawingNumber="S2-01"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: "90%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_magnetron.png")}
                        style={{ width: 450, height: 470, objectFit: "contain", filter: "drop-shadow(0 18px 32px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="SAME FREQUENCY BAND"
                        title="1,000 W vs 1 mW WHISPER"
                        statBadge="1,000,000× STRONGER"
                        accent="crimson"
                        width={680}
                        revealStartFrame={2}
                      >
                        Your kitchen microwave boils water on the exact same 2.4 GHz radio street Bluetooth uses.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b1_cafe_pour_broll_v",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_v03_cafe_pour.mp4"
                    imageSrc="media/ep36/broll_v03_cafe_pour_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="EVERYDAY KITCHEN"
                      value="2.4 GHz"
                      sublabel="OVENS & EARBUDS SHARE ONE STRIP"
                      position="top-left"
                      accent="crimson"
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

        {/* BEAT 02: Mismatch — 1,000,000x Power Gap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_power_cliff_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE POWER RATIO"
                    headline="1,000 W CAVITY vs 1 mW EARBUD"
                    drawingNumber="S2-02"
                    tone="obsidian-lab"
                    vertical
                  >
                    <MicrowaveInterferenceSim mode="power_cliff" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_train_broll_v",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_v01_train_headphones.mp4"
                    imageSrc="media/ep36/broll_v01_train_headphones_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CLASS 2 RADIO"
                      value="1 mW"
                      sublabel="ONE MILLION TIMES WEAKER THAN THE OVEN"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_earbud_25d_v",
                startFrame: g1[2],
                render: () => <EarbudCutaway25D vertical focus="rf_front_end" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Leak — Gasket Spill Destroys Fixed-Channel Headsets */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_compare_fixed_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="GASKET LEAKAGE TEST"
                    headline="FIXED HEADSET vs BLUETOOTH"
                    drawingNumber="S2-03"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, width: "88%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_magnetron.png")}
                        style={{ width: 320, height: 310, objectFit: "contain", filter: "drop-shadow(0 18px 32px rgba(4,12,26,0.62))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="OLD FIXED-CHANNEL AUDIO"
                        title="5 mW/cm² LEAKAGE WINS"
                        statBadge="HARSH STATIC"
                        debunked
                        accent="crimson"
                        width={660}
                        revealStartFrame={2}
                      >
                        Even tiny door-mesh leakage completely drowns a stationary wireless channel.
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="MODERN BLUETOOTH"
                        title="DODGE IN FREQUENCY + TIME"
                        statBadge="ZERO DROPS"
                        accent="brass"
                        width={660}
                        revealStartFrame={6}
                      >
                        AFH blacklists noisy lanes while 625 μs bursts exploit AC power silence.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b3_pcb_broll_v",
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
                      eyebrow="LEGAL DOOR LEAK"
                      value="5 mW/cm²"
                      sublabel="STILL 5× STRONGER THAN YOUR EARBUD"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_blind_hit_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BROADBAND OVEN NOISE"
                    headline="MAGNETRON SPILLS RIGHT ACROSS 2.45 GHz"
                    drawingNumber="S2-04"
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

        {/* BEAT 04: Trick 1 — Adaptive Frequency Hopping Blacklists Noisy Lanes */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_afh_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TRICK #1 · ADAPTIVE HOPPING"
                    headline="BLACKLIST RED LANES · JUMP TO OPEN AIR"
                    drawingNumber="S2-05"
                    tone="obsidian-lab"
                    vertical
                  >
                    <AdaptiveFreqHoppingSim mode="afh_dodge" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_microwave_stagger_v",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_v05_microwave_v.mp4"
                    imageSrc="media/ep36/broll_v05_microwave_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="LIVE SPECTRUM SCOUT"
                      value="79-BIT MAP"
                      sublabel="MARKS JAMMED OVEN FREQUENCIES RED"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_splitflap_afh_v",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FREQUENCY DODGING FLOOR"
                    headline="AT LEAST 20 CLEAN CHANNELS ACTIVE"
                    drawingNumber="S2-06"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "90%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                        style={{ width: 490, height: 420, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSplitFlap
                        label="SURVIVING OPEN LANES"
                        fromValue="79 ALL"
                        toValue="20+ CLEAN"
                        flipFrame={4}
                        flipDuration={16}
                        width={640}
                        fontSize={56}
                        accent="brass"
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_cafe_stagger_v",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_v03_cafe_pour.mp4"
                    imageSrc="media/ep36/broll_v03_cafe_pour_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="INSTANT REDIRECT"
                      value="MODULO HOP"
                      sublabel="BOUNCES OFF RED LANES AUTOMATICALLY"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 05: Trick 2 — 60 Hz Half-Wave Supply Shuts Magnetron Off */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_mains_sim_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TRICK #2 · 60 Hz AC HALF-WAVE"
                    headline="THE MAGNETRON SHUTS OFF EVERY HALF-CYCLE"
                    drawingNumber="S2-07"
                    tone="obsidian-lab"
                    vertical
                  >
                    <MicrowaveInterferenceSim mode="mains_window" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b5_pcb_stagger_v",
                startFrame: g4[1],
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
                      eyebrow="60 Hz WALL POWER"
                      value="8.3 ms OFF"
                      sublabel="HALF-WAVE RECTIFIER KILLS NOISE HALF THE TIME"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b5_magnetron_spec_v",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HALF-WAVE RECTIFIER GAP"
                    headline="50% DUTY CYCLE = SILENT BREATHING ROOM"
                    drawingNumber="S2-08"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: "90%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_magnetron.png")}
                        style={{ width: 420, height: 430, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSplitFlap
                        label="PURE RADIO SILENCE WINDOW"
                        fromValue="0.0 ms"
                        toValue="8.3 ms"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 06: 8.3 ms Silence -> Clean Audio Packets Slip Through -> Seamless Loop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b6_packets_sim_v",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="13 × 625 μs = 8.125 ms"
                    headline="CLEAN PACKETS SLIP RIGHT THROUGH SILENCE"
                    drawingNumber="S2-09"
                    tone="obsidian-lab"
                    vertical
                  >
                    <MicrowaveInterferenceSim mode="mains_window" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b6_train_stagger_v",
                startFrame: g5[1],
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
                      eyebrow="ZERO STUTTER"
                      value="13 PACKETS"
                      sublabel="FIRE CLEANLY INSIDE EVERY 8.3 ms PAUSE"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b6_loop_cutout_v",
                startFrame: g5[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FREQUENCY + TIME SURVIVAL"
                    headline="AFH BLACKLIST + 8.3 ms SILENT GAPS"
                    drawingNumber="S2-10"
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
                        title="1 mW BEATS 1,000 W"
                        statBadge="ZERO DROPPED MUSIC"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Clean audio packets slip straight through every half-cycle pause so your song never drops.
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
