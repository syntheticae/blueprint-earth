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
  BlueprintVersusBeat,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp30Short } from "./ep30Data";
import { PorcelainBasePivotCad3D } from "./Ep30Cad3D";
import { GuyedMastPinPivotSim, GuyWireEulerCatenarySim } from "./Ep30Sims";

const TRANS = 10;

export const Ep30Short1Vertical: React.FC = () => {
  const short = getEp30Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 2+4+4+4+4 = 18 shots (ALL <= 3.17s <= 3.6s; 100% native 1080x1920 portrait B-roll; 0 adjacent clip repeats!)
  const g0 = buildShotGrid(seqDur[0], 2);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 4);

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
        {/* BEAT 01: Hook — Bolting Your 600m Mast Risks Failure */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep30/broll_v02_red_white_mast_v.mp4"
                    imageSrc="media/ep30/broll_v02_red_white_mast_v_poster.jpg"
                    eyebrow="ZERO BASE BOLTS · 600 m MAST"
                    headline="BOLTING IT SNAPS IT."
                    forceLabel=""
                    targetX={460}
                    targetY={900}
                    counterFrom="180 MN·m"
                    counterTo="0 MN·m"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={54} y={135} width={300} height={235} rx={12} fill="rgba(217,30,54,0.38)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={204} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill="#FFFFFF">
                          BOLTED BASE
                        </text>
                        <text x={204} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          180 MN·m WIND SNAP
                        </text>
                        <line x1={396} y1={115} x2={396} y2={392} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />
                        <rect x={436} y={135} width={304} height={235} rx={12} fill="rgba(20,86,166,0.86)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={588} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={V10_COLORS.brass}>
                          1 LOOSE PIN
                        </text>
                        <text x={588} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          M = 0 MN·m HINGE
                        </text>
                        <text x={396} y={462} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={38} fontWeight={700} fill={V10_COLORS.brass}>
                          ZERO ANCHOR BOLTS BY DESIGN
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_lattice_up_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_v03_lattice_up_v.mp4"
                    imageSrc="media/ep30/broll_v03_lattice_up_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SLENDER COLUMN"
                      value="3.0 m FACE"
                      sublabel=">200:1 ASPECT RATIO"
                      position="top-left"
                      accent="brass"
                      vertical
                      startFrame={4}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 02: Yardstick Cantilever Leverage Cracks Concrete */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_bolted_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="RIGID CLAMP TRAP" headline="BENDING PILES AT THE BASE" drawingNumber="BPE-30-S1A" vertical>
                    <GuyedMastPinPivotSim mode="bolted_cantilever" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_pylon_legs_v",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_v05_pylon_legs_v.mp4"
                    imageSrc="media/ep30/broll_v05_pylon_legs_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CANTILEVER TRAP"
                      value="BOLTS RIP"
                      sublabel="CONCRETE CRACKS IN GALES"
                      position="top-left"
                      accent="crimson"
                      vertical
                      startFrame={4}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b2_compare_v",
                startFrame: g1[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="BASE PHYSICS"
                    headline="BOLTED vs BALL-AND-SOCKET"
                    drawingNumber="BPE-30-S1V"
                    vertical
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "RIGID FLANGE",
                      title: "180 MN·m TORQUE",
                      statBadge: "BUCKLES",
                      debunked: true,
                      accent: "crimson",
                      body: "Traps half a kilometer of wind leverage straight onto bottom steel tubes.",
                    }}
                    rightCard={{
                      eyebrow: "LOOSE PIN",
                      title: "0 MN·m MOMENT",
                      statBadge: "FREE ROCKING",
                      accent: "brass",
                      body: "Rocks freely under gusts so zero bending stress enters the pier.",
                    }}
                    cutoutSrc="media/ep30/cutout_ceramic_pin.png"
                    cutoutWidth={210}
                    cutoutHeight={210}
                  />
                ),
              },
              {
                id: "s1_b2_workers_v",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_v06_workers_steel_v.mp4"
                    imageSrc="media/ep30/broll_v06_workers_steel_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE FLIP"
                      value="1 CONE"
                      sublabel="ALL 3 LEGS CONVERGE TO A PIN"
                      position="top-left"
                      accent="brass"
                      vertical
                      startFrame={4}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 03: Live 3D CAD Pivot Cone + Zero-Moment Hinge */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_cad_pivot_v",
                startFrame: g2[0],
                render: () => <PorcelainBasePivotCad3D vertical focus="pivot" />,
              },
              {
                id: "s1_b3_pinned_sim_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="BALL-AND-SOCKET" headline="BASE TORQUE DROPS TO ZERO" drawingNumber="BPE-30-S1B" vertical>
                    <GuyedMastPinPivotSim mode="pinned_hinge" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_broadcast_tower_v",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_v01_broadcast_tower_v.mp4"
                    imageSrc="media/ep30/broll_v01_broadcast_tower_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HINGE PAYOFF"
                      value="0 MN·m"
                      sublabel="PURE AXIAL COMPRESSION ONLY"
                      position="top-left"
                      accent="brass"
                      vertical
                      startFrame={4}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_cutout_pin_v",
                startFrame: g2[3],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="TAPERED ROCKER" headline="CONVERGED STEEL CONE PIVOT" drawingNumber="BPE-30-S1C" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22, height: "100%" }}>
                      <Img src={staticFile("media/ep30/cutout_ceramic_pin.png")} style={{ width: 340, height: 340, objectFit: "contain" }} />
                      <BlueprintSplitFlap label="BASE MOMENT" fromValue="180 MN·m" toValue="0 MN·m" accent="brass" flipFrame={4} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 04: Taut Guy Wires -> 64× Euler Buckling Strength */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_red_cables_v",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_v04_red_tower_cables_v.mp4"
                    imageSrc="media/ep30/broll_v04_red_tower_cables_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="GUY BRACING"
                      value="8 BAYS"
                      sublabel="SLICES 600 m INTO 75 m SPANS"
                      position="top-left"
                      accent="brass"
                      vertical
                      startFrame={4}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b4_euler_sim_v",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="EULER 1/L² LAW" headline="BUCKLING STRENGTH JUMPS 64×" drawingNumber="BPE-30-S1D" vertical>
                    <GuyWireEulerCatenarySim mode="euler_buckling" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_red_white_stagger_v",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_v02_red_white_mast_v.mp4"
                    imageSrc="media/ep30/broll_v02_red_white_mast_v_poster.jpg"
                    fieldStamp=""
                    startFromSec={1.6}
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BUCKLING GAIN"
                      value="64×"
                      sublabel="WHY TALL MASTS SKIP BASE BOLTS"
                      position="top-left"
                      accent="brass"
                      vertical
                      startFrame={4}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b4_splitflap_v",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="STRUCTURAL RULE" headline="HINGE + GUY CABLES BEAT BOLTS" drawingNumber="BPE-30-S1E" vertical>
                    <div style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "center", justifyContent: "center", height: "100%" }}>
                      <BlueprintSplitFlap label="BASE BOLTS" fromValue="24" toValue="ZERO" accent="crimson" flipFrame={4} />
                      <BlueprintSplitFlap label="EULER GAIN" fromValue="1×" toValue="64×" accent="brass" flipFrame={10} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Loop Seam Closing Beat Back to Opener */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_lattice_stagger_v",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_v03_lattice_up_v.mp4"
                    imageSrc="media/ep30/broll_v03_lattice_up_v_poster.jpg"
                    fieldStamp="EVERY ENGINEER LEARNS THE HARD WAY..."
                    startFromSec={1.8}
                    vertical
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "s1_b5_euler_reprise_v",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="ZERO BASE BOLTS" headline="64× STRONGER ON ONE PIN" drawingNumber="BPE-30-S1F" vertical>
                    <GuyWireEulerCatenarySim mode="euler_buckling" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b5_bolted_reprise_v",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="GALE OVERTURNING" headline="WINDWARD PULL · LEEWARD CRUSH" drawingNumber="BPE-30-S1G" vertical>
                    <GuyedMastPinPivotSim mode="bolted_cantilever" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b5_cad_loop_v",
                startFrame: g4[3],
                render: () => <PorcelainBasePivotCad3D vertical focus="pivot" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
