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
import { buildShotGrid, getEp41Short } from "./ep41Data";
import { BrassRegulatorCutawayCad3D } from "./Ep41Cad3D";
import { DiaphragmForceBalanceSim } from "./Ep41Sims";

const TRANS = 10;

export const Ep41Short1Vertical: React.FC = () => {
  const short = getEp41Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 2+3+3+3+3 = 14 shots (ALL 1.8s-2.9s <= 3.6s!)
  const g0 = buildShotGrid(seqDur[0] ?? 120, 2);
  const g1 = buildShotGrid(seqDur[1] ?? 240, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 240, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 260, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 210, 3);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, (seqDur[0] ?? 120) - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, (seqDur[0] ?? 120) + (seqDur[1] ?? 240) - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 0-2s Anti-Swipe Paradox Hook */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 120}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep41/broll_22_v.mp4"
                    imageSrc="media/ep41/broll_22_v_poster.jpg"
                    eyebrow="SCUBA TANK REGULATOR"
                    headline={"ZERO\u00A0SENSORS."}
                    forceLabel=""
                    targetX={420}
                    targetY={860}
                    counterFrom="200 bar"
                    counterTo="1.0 bar"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "78%", height: "78%", marginRight: "auto", marginLeft: 44 }}>
                        <rect x={36} y={108} width={648} height={74} rx={10} fill="#D91E36" />
                        <text x={360} y={156} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          200 bar BURSTS LUNGS AT 0.14 bar
                        </text>
                        <rect x={36} y={214} width={648} height={240} rx={12} fill="#0A1A32" stroke="#38BDF8" strokeWidth={4.5} />
                        <text x={360} y={295} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#F5C84B">
                          ONE BRASS SPRING
                        </text>
                        <text x={360} y={362} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={26} fontWeight={700} fill="#FFFFFF">
                          ZERO CHIPS · ZERO WIRES
                        </text>
                        <text x={360} y={418} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#7DD3FC">
                          PURE F = P × A BALANCE
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_stage1_cad_v",
                startFrame: g0[1],
                render: () => <BrassRegulatorCutawayCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Naive Pinched Tap Failure */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_orifice_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NAIVE FIX FAILS"
                    headline="PAUSE 1 BREATH -> 200 bar SPIKE"
                    drawingNumber="S1-01"
                    tone="obsidian-lab"
                    vertical
                  >
                    <DiaphragmForceBalanceSim mode="orifice_equalize" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_tap_fail_card_v",
                startFrame: g1[1],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="CRACKED ORDINARY TAP"
                    headline="FRICTION VANISHES AT ZERO FLOW"
                    drawingNumber="S1-02"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "78%", marginRight: "auto", marginLeft: 12 }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/scuba_tank.png")}
                        style={{ width: 220, height: 390, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="STATIC EQUALIZATION"
                        title="SHREDS YOUR BREATHING HOSE"
                        statBadge="200 bar"
                        accent="crimson"
                        debunked
                        width={580}
                        revealStartFrame={2}
                      >
                        The instant air stops moving between breaths, full tank pressure creeps past the pinhole.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b2_gas_flame_v",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_23_v.mp4"
                    imageSrc="media/ep41/broll_23_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="MUST SELF-CLOSE"
                      value="0.02 bar"
                      sublabel="SAME BRAIN GUARDS HOME GAS"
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

        {/* BEAT 03: 100:1 Rubber Diaphragm vs Brass Pin */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_stage1_cutaway_v",
                startFrame: g2[0],
                render: () => <BrassRegulatorCutawayCad3D vertical />,
              },
              {
                id: "s1_b3_ratio_flap_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GEOMETRIC FORCE AMPLIFIER"
                    headline="30 mm SHEET vs 3 mm PIN"
                    drawingNumber="S1-03"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "80%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                        style={{ width: 360, height: 340, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="SURFACE AREA RATIO"
                        fromValue="001:1"
                        toValue="100:1"
                        flipFrame={2}
                        accent="brass"
                        width={540}
                        fontSize={62}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_force_sim_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="707 mm² vs 7.07 mm²"
                    headline="SPRING SHOVES PIN OPEN"
                    drawingNumber="S1-04"
                    tone="obsidian-lab"
                    vertical
                  >
                    <DiaphragmForceBalanceSim mode="force_balance" lockedPhase="open" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 707 N Spring vs 10 bar Chamber Shutoff */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 260}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_balance_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEGATIVE FEEDBACK LOCKUP"
                    headline="10 bar SNAPS THE PIN DEAD SHUT"
                    drawingNumber="S1-05"
                    tone="obsidian-lab"
                    vertical
                  >
                    <DiaphragmForceBalanceSim mode="force_balance" lockedPhase="sealed" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_707n_flap_v",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EXACT FORCE TIE"
                    headline="707 N SPRING = 707 N AIR"
                    drawingNumber="S1-06"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                        style={{ width: 340, height: 340, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="LOCKUP FORCE"
                        fromValue="000 N"
                        toValue="707 N"
                        flipFrame={2}
                        accent="brass"
                        width={540}
                        fontSize={62}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_diver_reuse_v",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_22_v.mp4"
                    imageSrc="media/ep41/broll_22_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="CHAMBER SEALED"
                      value="10.0 bar"
                      sublabel="ZERO LEAKAGE BETWEEN BREATHS"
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

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Sip Trigger & Seamless Loop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 210}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_sip_card_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="INSTANT RE-OPEN"
                    headline="SIP ONCE -> SPRING WINS"
                    drawingNumber="S1-07"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/scuba_stage2.png")}
                        style={{ width: 460, height: 310, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="PURE MECHANICAL PID"
                        title="ZERO WIRES · ZERO LAG"
                        statBadge="F = P × A"
                        accent="brass"
                        width={660}
                        revealStartFrame={2}
                      >
                        Every inhale dips chamber pressure slightly, letting the coil spring crack the brass pin open again.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b5_loop_cad_v",
                startFrame: g4[1],
                render: () => <BrassRegulatorCutawayCad3D vertical />,
              },
              {
                id: "s1_b5_loop_sim_v",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MECHANICAL TUG-OF-WAR"
                    headline="200 bar TAMED BY BRASS"
                    drawingNumber="S1-08"
                    tone="cyanotype"
                    vertical
                  >
                    <DiaphragmForceBalanceSim mode="force_balance" vertical />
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
