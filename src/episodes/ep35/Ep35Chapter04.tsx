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
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp35Chapter } from "./ep35Data";
import { FrictionPendulumCad3D } from "./Ep35Cad3D";
import { FrictionPendulumConcaveSim } from "./Ep35Sims";
import { EP35_SPECIMEN_STAGES, renderEp35SpecimenSvg } from "./Ep35Specimen";

const TRANS = 16;

export const Ep35Chapter04: React.FC = () => {
  const ch = getEp35Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 5+4+4+4+4 = 21 shots (ALL <= 6.2s; SpecimenSpine stage 2; obsidian-lab machined steel theme!)
  // EVEN-group live clips: 1st use broll_13, 14, 19; 2nd staggered use broll_15 (0 overlap with Ch03 or Ch05!)
  const g0 = buildShotGrid(seqDur[0], 5);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 4);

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
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Mass Imbalance — 500 t MRI Vault Wing vs 200 t Glass Outpatient Atrium */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_highrise_stagger",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_15_highrise_concrete_crane.mp4"
                    imageSrc="media/ep35/broll_15_highrise_concrete_crane_poster.jpg"
                    fieldStamp="REAL MEDICAL CENTERS · WILDLY LOPSIDED FLOOR WEIGHTS"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE BLIND SPOT"
                      value="500 t vs 200 t"
                      sublabel="HEAVY RADIATION VAULTS BESIDE LIGHT GLASS ATRIUMS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_torsion_sim",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SPRING MASS DEPENDENCE"
                    headline="WHY RUBBER PADS TWIST UNEVEN WINGS"
                    drawingNumber="BPE-35-24"
                    tone="obsidian-lab"
                  >
                    <FrictionPendulumConcaveSim mode="torsion_vs_sync" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b01_specimen_s2",
                startFrame: g0[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-35"
                    specimenName="SEISMIC BASE-ISOLATED HOSPITAL"
                    stages={EP35_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.44}
                    renderSpecimenSvg={renderEp35SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_b01_california_broll",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_19_california_bay_skyline.mp4"
                    imageSrc="media/ep35/broll_19_california_bay_skyline_poster.jpg"
                    fieldStamp="SAN ANDREAS FAULT CORRIDOR · ZERO TOLERANCE FOR TORSIONAL TWIST"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="MASS-BLIND SOLUTION"
                      sublabel="TRIPLE FRICTION PENDULUM"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep35/cutout_friction_pendulum.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_mass_mismatch_cards",
                startFrame: g0[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ASYMMETRIC FLOOR PLAN LOAD"
                    headline="500 t MRI WING vs 200 t GLASS ATRIUM"
                    drawingNumber="BPE-35-24B"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_friction_pendulum.png")}
                        style={{ width: 430, height: 270, objectFit: "contain", filter: "drop-shadow(0 18px 34px rgba(4,12,26,0.6))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="2.5× WEIGHT RATIO"
                        title="500 t VAULTS vs 200 t GLASS"
                        statBadge="TWISTS RUBBER PADS"
                        debunked
                        accent="crimson"
                        width={520}
                        revealStartFrame={2}
                      >
                        Identical elastomeric pads swing out of sync when one side of the hospital weighs 2.5× more.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Torsion Twist — Frequency Mismatch Wringing Floor Slabs Like a Towel */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02_rubber_vs_pendulum",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="TORSION PHYSICS"
                    headline="SPRING EQUATION vs PENDULUM EQUATION"
                    drawingNumber="BPE-35-25"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep35/cutout_friction_pendulum.png"
                    leftCard={{
                      eyebrow: "ELASTOMERIC RUBBER SPRING",
                      title: "T = 2π · √(m / k)",
                      statBadge: "DEPENDS ON MASS m",
                      debunked: true,
                      accent: "crimson",
                      body: "Heavy 500 t imaging suites drift slower than 200 t glass wings, wringing concrete girders.",
                    }}
                    rightCard={{
                      eyebrow: "CONCAVE FRICTION PENDULUM",
                      title: "T = 2π · √(R / g)",
                      statBadge: "MASS CANCELS OUT",
                      accent: "brass",
                      body: "Period locks purely to dish curvature radius R = 4.0 m so every wing glides in exact unison.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_b02_machined_steel_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_13_machined_steel_mechanism.mp4"
                    imageSrc="media/ep35/broll_13_machined_steel_mechanism_poster.jpg"
                    fieldStamp="CNC-MACHINED STAINLESS STEEL · GALILEO'S PENDULUM LAW IN METAL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO TORSION"
                      value="T = 4.0 s"
                      sublabel="IDENTICAL PERIOD FOR 200 t AND 500 t COLUMNS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02_period_vs_mass_chart",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SWAY PERIOD STABILITY vs COLUMN LOAD"
                    headline="FLAT 4.0 s LINE FROM 200 t TO 500 t"
                    drawingNumber="BPE-35-26"
                    tone="obsidian-lab"
                  >
                    <StagedBlueprintChart
                      title="ISOLATOR SWAY PERIOD (T) ACROSS UNEVEN HOSPITAL COLUMNS"
                      subtitle="PLAIN RUBBER DRIFTS WITH WEIGHT VS FLAT FRICTION PENDULUM CURVE"
                      maxValue={4.8}
                      calloutText="MASS-BLIND 4.0 s!"
                      calloutFrame={20}
                      width={1160}
                      height={500}
                      series={[
                        {
                          name: "TRIPLE FRICTION PENDULUM (R = 4.0 m)",
                          color: "#F5C84B",
                          revealStartFrame: 4,
                          points: [
                            { label: "200 t", value: 4.0, displayValue: "4.0 s" },
                            { label: "300 t", value: 4.0, displayValue: "4.0 s" },
                            { label: "400 t", value: 4.0, displayValue: "4.0 s" },
                            { label: "500 t", value: 4.0, displayValue: "4.0 s" },
                          ],
                        },
                        {
                          name: "IDENTICAL RUBBER BEARINGS",
                          color: "#D91E36",
                          revealStartFrame: 14,
                          points: [
                            { label: "200 t", value: 2.1, displayValue: "2.1 s" },
                            { label: "300 t", value: 2.6, displayValue: "2.6 s" },
                            { label: "400 t", value: 3.0, displayValue: "3.0 s" },
                            { label: "500 t", value: 3.4, displayValue: "3.4 s" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02_zero_twist_cutout",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="UNIFORM STRUCTURAL DRIFT"
                    headline="ZERO WRINGING OF TRANSFER BEAMS"
                    drawingNumber="BPE-35-26B"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_friction_pendulum.png")}
                        style={{ width: 430, height: 270, objectFit: "contain", filter: "drop-shadow(0 18px 34px rgba(4,12,26,0.6))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="CRITICAL GAIN"
                        title="ZERO TORSIONAL TWIST"
                        statBadge="ONE RIGID BODY"
                        accent="brass"
                        width={510}
                        revealStartFrame={2}
                      >
                        Heavy 500 t imaging vaults and 200 t glass atriums glide together without cracking transfer girders.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Pendulum Geometry — Nested Concave Stainless Steel Dishes (R = 4.0 m) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_pendulum_cutout_hero",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TRIPLE FRICTION PENDULUM CUTAWAY"
                    headline="NESTED BOWLS · PTFE ARTICULATED PUCK"
                    drawingNumber="BPE-35-27"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_friction_pendulum.png")}
                        style={{ width: 500, height: 320, objectFit: "contain", filter: "drop-shadow(0 18px 34px rgba(4,12,26,0.6))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                        <BlueprintSpecCard
                          eyebrow="SPHERICAL DISH GEOMETRY"
                          title="4.0 m EFFECTIVE RADIUS"
                          statBadge="4.0 s SWAY PERIOD"
                          accent="brass"
                          width={500}
                          revealStartFrame={0}
                        >
                          Nested upper and lower stainless steel dishes deliver a 4-meter pendulum arc inside one compact housing.
                        </BlueprintSpecCard>
                        <BlueprintSpecCard
                          eyebrow="STAGED COMPOSITE LINER"
                          title="PTFE ARTICULATED PUCK"
                          statBadge="MULTI-LEVEL DAMPING"
                          accent="crimson"
                          width={500}
                          revealStartFrame={5}
                        >
                          Low friction activates in minor tremors; outer higher-friction surfaces kick in during M9.0 shocks.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b03_tfp_cad_dish",
                startFrame: g2[1],
                render: () => <FrictionPendulumCad3D focus="concave_dish" />,
              },
              {
                id: "ch04_b03_oscillator_macro_broll",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_14_precision_oscillator_macro.mp4"
                    imageSrc="media/ep35/broll_14_precision_oscillator_macro_poster.jpg"
                    fieldStamp="SEISMIC ARCHITECTURE · PERIOD GOVERNED BY DISH GEOMETRY ALONE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="GALILEO'S LAW"
                      value="R = 4.0 m"
                      sublabel="T = 2π·√(4.0 / 9.81) = 4.01 SECONDS EXACT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b03_concave_lift_sim",
                startFrame: g2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GRAVITY LIFT & RESTORING PHYSICS"
                    headline="100,000 t HOSPITAL LIFTS ON THE BOWL"
                    drawingNumber="BPE-35-28"
                    tone="obsidian-lab"
                  >
                    <FrictionPendulumConcaveSim mode="concave_lift" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Mass Cancel — 500 t MRI Wing & 200 t Atrium Sync at Exact 4.0 s */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_tfp_cad_glide",
                startFrame: g3[0],
                render: () => <FrictionPendulumCad3D focus="slider_glide" />,
              },
              {
                id: "ch04_b04_splitflap_4s",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MASS-INDEPENDENT NATURAL PERIOD"
                    headline="200 t & 500 t WINGS SYNC AT 4.0 s"
                    drawingNumber="BPE-35-29"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_friction_pendulum.png")}
                        style={{ width: 440, height: 280, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.6))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="SYNCHRONIZED PENDULUM PERIOD"
                          fromValue="0.4 s"
                          toValue="4.0 s"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={64}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="PURE GEOMETRY"
                          title="MASS DROPS OUT OF THE MATH"
                          statBadge="10× SLOWER THAN FIXED"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Whether a wing holds lead-lined vaults or glass waiting rooms, every dish shares one rhythm.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b04_torsion_sync_reprise",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LOCKSTEP MOTION"
                    headline="ZERO TORSIONAL TWIST DURING MAJOR RUPTURE"
                    drawingNumber="BPE-35-30"
                    tone="cyanotype"
                  >
                    <FrictionPendulumConcaveSim mode="torsion_vs_sync" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b04_tfp_dish_reprise",
                startFrame: g3[3],
                render: () => <FrictionPendulumCad3D focus="concave_dish" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Gravity Recenter — PTFE Friction Heat & Automatic Gravity Return to Zero */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b05_concave_recenter_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SELF-CENTERING GRAVITY BOWL"
                    headline="GRAVITY PULLS 100,000 t BACK TO ZERO"
                    drawingNumber="BPE-35-31"
                    tone="obsidian-lab"
                  >
                    <FrictionPendulumConcaveSim mode="concave_lift" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_staged_damping_cards",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MULTI-STAGE TRIPLE PENDULUM"
                    headline="ADAPTS FROM SMALL TREMORS TO M9.0 QUAKES"
                    drawingNumber="BPE-35-32"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_friction_pendulum.png")}
                        style={{ width: 420, height: 270, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.6))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                        <BlueprintSpecCard
                          eyebrow="INNER SLIDER STAGE"
                          title="GENTLE LOW-FRICTION GLIDE"
                          statBadge="SMALL TREMORS"
                          accent="brass"
                          width={520}
                          revealStartFrame={0}
                        >
                          Inner PTFE concave faces slip smoothly to filter nuisance shaking without jolting wards.
                        </BlueprintSpecCard>
                        <BlueprintSpecCard
                          eyebrow="OUTER DISH STAGE"
                          title="HEAVY FRICTION BRAKING"
                          statBadge="M9.0 MEGATHRUST"
                          accent="crimson"
                          width={520}
                          revealStartFrame={5}
                        >
                          Outer high-friction liners burn extreme energy as heat while gravity re-centers the whole hospital.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_moat_tease_plate",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep35/plate_moat_gap.jpg"
                    fieldStamp="NEXT CHALLENGE · WHAT HAPPENS WHEN THE SIDEWALK MOVES 80 cm?"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HALF THE PUZZLE"
                      value="±80 cm GAP"
                      sublabel="FLOATING BUILDINGS NEED A 1-METER PERIMETER MOAT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b05_flex_tease_cutout",
                startFrame: g4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="UTILITY SURVIVAL PROBLEM"
                    headline="OXYGEN, WATER & LIFTS JUMP THE GAP"
                    drawingNumber="BPE-35-33"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_flex_pipe_joint.png")}
                        style={{ width: 450, height: 290, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="CHAPTER 05 PREVIEW"
                        title="ARTICULATED BALL-JOINT LIFELINES"
                        statBadge="±90 cm 3D SWIVEL"
                        accent="brass"
                        width={500}
                        revealStartFrame={2}
                      >
                        Rigid steel pipes shear clean off in 0.5 s. Flexible stainless U-loops keep every ventilator alive.
                      </BlueprintSpecCard>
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
