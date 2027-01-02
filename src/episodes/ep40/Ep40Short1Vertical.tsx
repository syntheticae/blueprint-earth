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
import { buildShotGrid, getEp40Short } from "./ep40Data";
import { MemsTuningForkDieCad3D } from "./Ep40Cad3D";
import { CoriolisTuningForkCapSim, SpinningGimbalFailureSim } from "./Ep40Sims";

const TRANS = 10;

export const Ep40Short1Vertical: React.FC = () => {
  const short = getEp40Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats (3.8s, 6.3s, 10.13s, 8.77s, 6.77s) -> 2+3+4+3+3 = 15 shots (ALL 1.9s-2.9s <= 3.6s!)
  const g0 = buildShotGrid(seqDur[0] ?? 114, 2);
  const g1 = buildShotGrid(seqDur[1] ?? 189, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 304, 4);
  const g3 = buildShotGrid(seqDur[3] ?? 263, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 203, 3);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, (seqDur[0] ?? 114) - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, (seqDur[0] ?? 114) + (seqDur[1] ?? 189) - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (3.8s): 0-2s Anti-Swipe Paradox Hook — 2 shots (~1.9s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 114}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep40/broll_v03.mp4"
                    imageSrc="media/ep40/broll_v03_poster.jpg"
                    eyebrow="INSIDE EVERY SMARTPHONE"
                    headline={"ZERO\u00A0SPINNING WHEELS."}
                    forceLabel=""
                    targetX={420}
                    targetY={860}
                    counterFrom="20,000 rpm"
                    counterTo="25 kHz"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "78%", height: "78%", marginRight: "auto", marginLeft: 44 }}>
                        <rect x={36} y={108} width={648} height={74} rx={10} fill="#D91E36" />
                        <text x={360} y={156} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          SPINNING BEARINGS SHATTER
                        </text>
                        <rect x={36} y={214} width={648} height={240} rx={12} fill="#0A1A32" stroke="#38BDF8" strokeWidth={4.5} />
                        <text x={360} y={295} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#F5C84B">
                          1 mm SILICON FORK
                        </text>
                        <text x={360} y={362} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={26} fontWeight={700} fill="#FFFFFF">
                          ZERO WHEELS · ZERO AXLES
                        </text>
                        <text x={360} y={418} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#7DD3FC">
                          SURVIVES 1,000 g DROPS
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_mems_cad_v",
                startFrame: g0[1],
                render: () => <MemsTuningForkDieCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (6.3s): Naive Brass Gimbal Failure — 3 shots (~2.1s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 189}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_brass_fail_card_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="OLD AIRCRAFT GYROSCOPES"
                    headline="BRASS WHEELS JAM UNDER SHOCK"
                    drawingNumber="S1-01"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_brass_gyro.png")}
                        style={{ width: 420, height: 360, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="STEEL BALL BEARINGS"
                        title="GRIND DOWN & BEND ON IMPACT"
                        statBadge="20,000 rpm"
                        accent="crimson"
                        debunked
                        width={660}
                        revealStartFrame={2}
                      >
                        Delicate mechanical gimbal bearings wear out and jam the instant a pocket device drops.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b2_gimbal_sim_v",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SPINNING GIMBAL vs MEMS"
                    headline="SOLID SILICON REPLACES BEARINGS"
                    drawingNumber="S1-02"
                    tone="obsidian-lab"
                    vertical
                  >
                    <SpinningGimbalFailureSim vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_drone_rotor_v",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_v01.mp4"
                    imageSrc="media/ep40/broll_v01_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SOLID-STATE IMU"
                      value="1.0 mm CHIP"
                      sublabel="NOTHING SPINS INSIDE"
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

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (10.1s): 25 kHz Vibrating Silicon Fork — 4 shots (~2.5s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 304}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_mems_cutaway_v",
                startFrame: g2[0],
                render: () => <MemsTuningForkDieCad3D vertical />,
              },
              {
                id: "s1_b3_25khz_flap_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ULTRASONIC ELECTROSTATIC DRIVE"
                    headline="25,000 CYCLES A SECOND"
                    drawingNumber="S1-03"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_mems_die.png")}
                        style={{ width: 460, height: 300, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="FORK RESONANCE"
                        fromValue="00 kHz"
                        toValue="25 kHz"
                        flipFrame={2}
                        accent="brass"
                        width={540}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="TWIN SILICON MASSES"
                        title="BEAT IN STRICT ANTI-PHASE"
                        statBadge="±5 μm"
                        accent="brass"
                        width={660}
                        revealStartFrame={2}
                      >
                        Electrostatic teeth pull two silicon frames in and out like a microscopic tuning fork.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_coriolis_sim_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="25 kHz CORIOLIS FORK"
                    headline="TWISTING SHOVES FORKS SIDEWAYS"
                    drawingNumber="S1-04"
                    tone="cyanotype"
                    vertical
                  >
                    <CoriolisTuningForkCapSim vertical mode="drive_coriolis" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_phone_hand_v_reuse",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_v03.mp4"
                    imageSrc="media/ep40/broll_v03_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="CORIOLIS DEFLECTION"
                      value="0.01 nm"
                      sublabel="NARROWER THAN ONE SILICON ATOM"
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

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (8.8s): 200 Comb Fingers & 0.01 nm Shift — 3 shots (~2.9s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 263}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_subatomic_flap_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="200 INTERDIGITATED COMB FINGERS"
                    headline="READS SMALLER THAN AN ATOM"
                    drawingNumber="S1-05"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_mems_die.png")}
                        style={{ width: 450, height: 290, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="CORIOLIS NUDGE"
                        fromValue="0.22 nm"
                        toValue="0.01 nm"
                        flipFrame={2}
                        accent="crimson"
                        width={540}
                        fontSize={62}
                      />
                      <BlueprintSpecCard
                        eyebrow="200 PARALLEL CAPACITORS"
                        title="100 aF CHARGE PULSE AT 25 kHz"
                        statBadge="1 μm GAP"
                        accent="brass"
                        width={660}
                        revealStartFrame={2}
                      >
                        Two hundred interlocking silicon fingers multiply a sub-atomic shift into a clean electrical wave.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_comb_sim_v",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CAPACITIVE COMB ARRAY"
                    headline="200 TEETH MULTIPLY CHARGE"
                    drawingNumber="S1-06"
                    tone="cyanotype"
                    vertical
                  >
                    <CoriolisTuningForkCapSim vertical mode="drive_coriolis" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_mems_cad_v2",
                startFrame: g3[2],
                render: () => <MemsTuningForkDieCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (6.8s): Anti-Phase Shock Cancellation Loop — 3 shots (~2.25s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 203}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_diff_sim_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ANTI-PHASE SUBTRACTION"
                    headline="CANCELS LINEAR DROPS 50,000:1"
                    drawingNumber="S1-07"
                    tone="cyanotype"
                    vertical
                  >
                    <CoriolisTuningForkCapSim vertical mode="differential_comb" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b5_drone_reuse_v",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_v01.mp4"
                    imageSrc="media/ep40/broll_v01_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="DIFFERENTIAL BRIDGE"
                      value="C1 - C2 = 0"
                      sublabel="SHOCK CANCELS · ROTATION DOUBLES"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b5_loop_card_v",
                startFrame: g4[2],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="POCKET SOLID-STATE SURVIVAL"
                    headline="BUILT TO SURVIVE EVERY DROP"
                    drawingNumber="S1-08"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_mems_die.png")}
                        style={{ width: 460, height: 310, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="1 mm SINGLE-CRYSTAL SILICON"
                        title="50,000:1 SHOCK CANCELLATION"
                        statBadge="ZERO WHEELS"
                        accent="brass"
                        width={660}
                        revealStartFrame={2}
                      >
                        Subtracting anti-phase combs cancels impacts out to zero while locking onto every wrist twist.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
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
