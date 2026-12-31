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
import { buildShotGrid, getEp35Short } from "./ep35Data";
import { FrictionPendulumCad3D } from "./Ep35Cad3D";
import { FrictionPendulumConcaveSim, MoatUtilityFlexJointSim } from "./Ep35Sims";

const TRANS = 10;

export const Ep35Short2Vertical: React.FC = () => {
  const short = getEp35Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+5+4+4+3 = 20 shots (ALL <= 2.9s <= 3.6s; 100% native 1080x1920 vertical B-roll; 0 adjacent repeats)
  // Strictly Moat + Triple Friction Pendulum + 90cm Ball-Joint U-Loops (zero cross-Short LRB mix!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 5);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/metal_clank.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/breaker_snap.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — How Floating Hospitals Survive an 80 cm Sideways Bedrock Snap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep35/broll_v03_structural_bridge_pylon_v.mp4"
                    imageSrc="media/ep35/broll_v03_structural_bridge_pylon_v_poster.jpg"
                    eyebrow="FLOATING HOSPITAL · 80 cm SHEAR PARADOX"
                    headline={"80\u00A0cm GROUND SNAP."}
                    forceLabel=""
                    targetX={400}
                    targetY={900}
                    counterFrom="0 cm"
                    counterTo="±80 cm SHIFT"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "74%", height: "74%", marginRight: "auto", marginLeft: 56 }}>
                        <path d="M 110 290 L 245 290 C 275 495, 445 495, 475 290 L 610 290" fill="none" stroke="#E2E8F0" strokeWidth={18} strokeLinecap="round" />
                        <circle cx={245} cy={290} r={24} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={4} />
                        <circle cx={475} cy={290} r={24} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={4} />
                        <text x={360} y={185} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
                          100,000 t FLOATS FREE
                        </text>
                        <text x={360} y={562} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={23} fontWeight={700} fill={V10_COLORS.brass}>
                          1.0 m MOAT + 90 cm BALL JOINTS
                        </text>
                        <text x={360} y={626} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          ZERO SNAPPED OXYGEN PIPES
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_moat_plate_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep35/plate_moat_gap.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PERIMETER TRENCH"
                      value="1.0 m MOAT"
                      sublabel="HINGED STEEL PLATES HIDE AN OPEN CONCRETE GAP"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b1_collapse_broll_v",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_v04_concrete_collapse_v.mp4"
                    imageSrc="media/ep35/broll_v04_concrete_collapse_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WITHOUT A MOAT"
                      value="BATTERING RAM"
                      sublabel="MOVING SIDEWALK SMASHES GROUND COLUMNS"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b1_flex_cutout_v",
                startFrame: g0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ARTICULATED LIFELINE BRIDGE"
                    headline="BALL-JOINT U-LOOPS SURVIVE ±90 cm"
                    drawingNumber="S2-01"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_flex_pipe_joint.png")}
                        style={{ width: 650, height: 390, objectFit: "contain", filter: "drop-shadow(0 18px 32px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="ZERO PRESSURE LOSS"
                        title="OXYGEN, WATER & POWER LIVE"
                        statBadge="360° SPHERICAL SWIVEL"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Rigid steel pipes shear clean off in 0.5 s. Flexible stainless U-loops keep every ventilator online.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Perimeter Moat — 1-Meter Trench & Sacrificial Hinged Cover Plates */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_moat_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PERIMETER SEISMIC SEPARATION"
                    headline="1 m MOAT + POP-UP HINGED PLATES"
                    drawingNumber="S2-02"
                    tone="deep-lab"
                    vertical
                  >
                    <MoatUtilityFlexJointSim mode="moat_plates" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_splitflap_moat_v",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CLEARANCE BUDGET"
                    headline="80 cm QUAKE SHIFT + 20 cm MARGIN"
                    drawingNumber="S2-03"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_moat_cover_plate.png")}
                        style={{ width: 630, height: 375, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSplitFlap
                        label="PERIMETER CONCRETE MOAT WIDTH"
                        fromValue="0 cm"
                        toValue="100 cm"
                        flipFrame={4}
                        flipDuration={16}
                        width={640}
                        fontSize={62}
                        accent="brass"
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_monitor_broll_v",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_v02_medical_monitor_v.mp4"
                    imageSrc="media/ep35/broll_v02_medical_monitor_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SACRIFICIAL STRIP"
                      value="POPS UPWARD"
                      sublabel="HINGED STEEL PLATES CLEAR THE MOVING WALL"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_moat_plate_reprise_v",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep35/plate_moat_gap.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STREET-LEVEL CLUE"
                      value="ALL AROUND"
                      sublabel="CONTINUOUS STEEL BAND RINGS THE ENTIRE FACADE"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_moat_card_v",
                startFrame: g1[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO COLUMN IMPACT"
                    headline="SACRIFICIAL PLATES POP CLEANLY ASIDE"
                    drawingNumber="S2-03B"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_moat_cover_plate.png")}
                        style={{ width: 620, height: 365, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="CLEARANCE MARGIN"
                        title="80 cm SHIFT + 20 cm BUFFER"
                        statBadge="100 cm OPEN TRENCH"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Pedestrians roll gurneys over them daily; in a quake the hinged cover plates slide clear.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Concave Friction Pendulum — 4 m Radius Mass-Blind Lockstep */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_tfp_cad_v",
                startFrame: g2[0],
                render: () => <FrictionPendulumCad3D vertical focus="slider_glide" />,
              },
              {
                id: "s2_b3_torsion_sim_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MASS-BLIND CONCAVE DISH"
                    headline="HEAVY MRI & GLASS WINGS SYNC AT 4.0 s"
                    drawingNumber="S2-04"
                    tone="obsidian-lab"
                    vertical
                  >
                    <FrictionPendulumConcaveSim mode="torsion_vs_sync" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_pendulum_cutout_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TRIPLE FRICTION PENDULUM"
                    headline="4-METER SPHERICAL RADIUS IGNORES MASS"
                    drawingNumber="S2-05"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_friction_pendulum.png")}
                        style={{ width: 650, height: 390, objectFit: "contain", filter: "drop-shadow(0 18px 34px rgba(4,12,26,0.6))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="GALILEO'S PENDULUM LAW"
                        title="T = 2π·√(R / g) = 4.0 s"
                        statBadge="ZERO TORSIONAL TWIST"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Heavy radiation vaults and light glass atriums glide together without wringing concrete slabs.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_surgical_broll_v",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_v01_surgical_tools_v.mp4"
                    imageSrc="media/ep35/broll_v01_surgical_tools_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CONCAVE CURVE"
                      value="R = 4.0 m"
                      sublabel="GRAVITY PULLS ALL 100,000 t BACK TO CENTER"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Braided Stainless U-Loops & Spherical Ball Joints (90 cm Travel) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_flex_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ARTICULATED UTILITY CROSSING"
                    headline="90 cm SWIVEL · ZERO PRESSURE LOSS"
                    drawingNumber="S2-06"
                    tone="deep-lab"
                    vertical
                  >
                    <MoatUtilityFlexJointSim mode="flex_ball_loop" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_rigid_vs_flex_v",
                startFrame: g3[1],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="MOAT LIFELINE SAFETY"
                    headline="RIGID PIPES vs BALL-JOINT U-LOOPS"
                    drawingNumber="S2-07"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_flex_pipe_joint.png")}
                        style={{ width: 520, height: 245, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="STANDARD STEEL MAINS"
                        title="SHEAR CLEAN IN 0.5 s"
                        statBadge="FLOODS BASEMENT"
                        debunked
                        accent="crimson"
                        width={680}
                        revealStartFrame={0}
                      >
                        An 80 cm ground jump snaps rigid fire mains, power conduits, and ICU oxygen lines instantly.
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="BRAIDED STAINLESS LOOP"
                        title="SPHERICAL BALL JOINTS"
                        statBadge="±90 cm FULL FLOW"
                        accent="brass"
                        width={680}
                        revealStartFrame={4}
                      >
                        Twin ball joints articulate in all three axes so water, power, and oxygen stay pressurized.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b4_pylon_stagger_v",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_v03_structural_bridge_pylon_v.mp4"
                    imageSrc="media/ep35/broll_v03_structural_bridge_pylon_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="EXCEEDS PEAK QUAKE"
                      value="90 cm SWIVEL"
                      sublabel="ARTICULATES FREELY ACROSS THE 1 m MOAT"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_concave_sim_v",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GRAVITY SELF-CENTERING"
                    headline="SLIDES UP THE BOWL · RETURNS TO ZERO"
                    drawingNumber="S2-08"
                    tone="obsidian-lab"
                    vertical
                  >
                    <FrictionPendulumConcaveSim mode="concave_lift" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Seamless Logical Loop — Non-Bare Dual-Cutout Visual Finale */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_collapse_stagger_v",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_v04_concrete_collapse_v.mp4"
                    imageSrc="media/ep35/broll_v04_concrete_collapse_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="UNBROKEN LIFELINES"
                      value="ZERO LEAKS"
                      sublabel="1 m MOAT + 90 cm BALL-JOINT U-LOOPS"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b5_loop_cutouts_v",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COMPLETE DECOUPLED PROTECTION"
                    headline="OPEN MOAT + SWIVELING STAINLESS U-LOOPS"
                    drawingNumber="S2-09"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_flex_pipe_joint.png")}
                        style={{ width: 610, height: 340, objectFit: "contain", filter: "drop-shadow(0 18px 32px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="SURVIVAL ARCHITECTURE"
                        title="80 cm BEDROCK SNAP · ZERO BREAK"
                        statBadge="1 m MOAT + 90 cm FLEX"
                        accent="crimson"
                        width={680}
                        revealStartFrame={2}
                      >
                        Sacrificial cover plates, concave steel bowls, and braided ball-joint loops keep hospitals running.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b5_monitor_stagger_v",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_v02_medical_monitor_v.mp4"
                    imageSrc="media/ep35/broll_v02_medical_monitor_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="REWATCH SEAM"
                      value="80 cm SNAP"
                      sublabel="NOT A SINGLE OXYGEN PIPE SHEARS"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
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
