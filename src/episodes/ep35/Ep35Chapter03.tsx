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
import { buildShotGrid, getEp35Chapter } from "./ep35Data";
import { LrbBearingCad3D } from "./Ep35Cad3D";
import { LrbShearHysteresisSim } from "./Ep35Sims";
import { EP35_SPECIMEN_STAGES, renderEp35SpecimenSvg } from "./Ep35Specimen";

const TRANS = 16;

export const Ep35Chapter03: React.FC = () => {
  const ch = getEp35Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 4+4+4+3+4+4 = 23 shots (ALL <= 6.2s; SpecimenSpine stage 1; lit-drafting / cyanotype)
  // ODD-group live clips: 1st use broll_09, 10, 11, 12; 2nd staggered use broll_05, 08 (0 overlap with Ch02 or Ch04!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 4);
  const g5 = buildShotGrid(seqDur[5], 4);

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
          { file: "audio/sfx/metal_clank.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Rubber Paradox — 333 t Average / 500 t Peak Column Crushing Plain Rubber */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_concrete_columns_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_09_concrete_columns_structure.mp4"
                    imageSrc="media/ep35/broll_09_concrete_columns_structure_poster.jpg"
                    fieldStamp="CENTRAL HOSPITAL COLUMNS · UP TO 500 TONS PER BEARING PAD"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="COLUMN GRAVITY LOAD"
                      value="500 t / PAD"
                      sublabel="AVERAGE 333 t ACROSS 300 BEARINGS · PEAK 500 t"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_shim_bulge_sim",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ELASTOMER INCOMPRESSIBILITY"
                    headline="WHY PLAIN RUBBER FLATTENS & SPLITS OPEN"
                    drawingNumber="BPE-35-15"
                    tone="lit-drafting"
                  >
                    <LrbShearHysteresisSim mode="shim_bulge" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b01_specimen_s1",
                startFrame: g0[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-35"
                    specimenName="SEISMIC BASE-ISOLATED HOSPITAL"
                    stages={EP35_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.62}
                    renderSpecimenSvg={renderEp35SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch03_b01_demolition_stagger",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_05_concrete_demolition_shake.mp4"
                    imageSrc="media/ep35/broll_05_concrete_demolition_shake_poster.jpg"
                    fieldStamp="UNCONFINED RUBBER · SIDEWAYS BULGE CAUSES INSTANT TEAR"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="POISSON BULGE"
                      value="SPLITS OPEN"
                      sublabel="RUBBER SQUASHES ONLY WHEN ITS SIDES CAN BALLOON"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Steel Shims — 24 Vulcanized 3 mm Steel Plates Inside 1.4 m Cylinder */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_lrb_cutout_hero",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LAMINATED LEAD-RUBBER BEARING (LRB)"
                    headline="24 BONDED 3 mm STEEL SHIMS"
                    drawingNumber="BPE-35-16"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                        style={{ width: 470, height: 340, objectFit: "contain", filter: "drop-shadow(0 18px 32px rgba(4,12,26,0.55))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                        <BlueprintSpecCard
                          eyebrow="VULCANIZED SANDWICH"
                          title="24 STEEL SHIMS × 3 mm"
                          statBadge="10 mm RUBBER SLICES"
                          accent="brass"
                          width={510}
                          revealStartFrame={0}
                        >
                          Bonded tightly in an autoclave so each thin rubber slice is locked top and bottom to solid steel.
                        </BlueprintSpecCard>
                        <BlueprintSpecCard
                          eyebrow="CENTRAL DAMPING CORE"
                          title="99.9% PURE SOLID LEAD"
                          statBadge="1.4 m BEARING WIDTH"
                          accent="crimson"
                          width={510}
                          revealStartFrame={5}
                        >
                          Press-fit through the exact center to lock wind sway and burn earthquake energy into heat.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b02_steel_factory_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_12_heavy_steel_factory.mp4"
                    imageSrc="media/ep35/broll_12_heavy_steel_factory_poster.jpg"
                    fieldStamp="INDUSTRIAL VULCANIZING PRESS · BONDING STEEL SHIMS TO NATURAL RUBBER"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="INTERNAL HANDCUFFS"
                      value="24 PLATES"
                      sublabel="3 mm STEEL SHIMS PREVENT VERTICAL BULGE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_lrb_cad_shims",
                startFrame: g1[2],
                render: () => <LrbBearingCad3D focus="shims_load" />,
              },
              {
                id: "ch03_b02_rebar_workers_broll",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_10_rebar_column_workers.mp4"
                    imageSrc="media/ep35/broll_10_rebar_column_workers_poster.jpg"
                    fieldStamp="REINFORCED TRANSFER BEAMS · BOLTED TO UPPER STEEL FLANGE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="MICROSCOPIC SAG"
                      sublabel="500 t HELD SOLID VERTICALLY"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep35/cutout_lrb_bearing.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Stiffness Ratio — 1,000x Stiffer Vertically Than Horizontally */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03_splitflap_1000x",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ANISOTROPIC STIFFNESS RATIO"
                    headline="ROCK-SOLID DOWN · DECK OF CARDS SIDEWAYS"
                    drawingNumber="BPE-35-17"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                        style={{ width: 410, height: 300, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.5))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="VERTICAL / HORIZONTAL STIFFNESS"
                          fromValue="3×"
                          toValue="1,000×"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={64}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="DIRECTIONAL ENGINEERING"
                          title="CLAMPED BULGE · FREE SHEAR"
                          statBadge="Kv / Kh = 1,000"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Steel shims block Poisson expansion vertically while thin 10 mm rubber layers lean cleanly sideways.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b03_shim_bulge_reprise",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PLAYING-CARD SHEAR KINEMATICS"
                    headline="UNCONFINED CRUSH vs SHIMMED SHEAR"
                    drawingNumber="BPE-35-18"
                    tone="cyanotype"
                  >
                    <LrbShearHysteresisSim mode="shim_bulge" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b03_steel_sparks_broll",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_11_steel_cutting_sparks.mp4"
                    imageSrc="media/ep35/broll_11_steel_cutting_sparks_poster.jpg"
                    fieldStamp="PRECISION LASER-CUT STEEL SHIM PLATES · ZERO DELAMINATION"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DECK-OF-CARDS SHEAR"
                      value="±80 cm"
                      sublabel="ALLOWS SMOOTH LATERAL GLIDE WITHOUT LOSING HEIGHT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03_stiffness_barchart",
                startFrame: g2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DIRECTIONAL STIFFNESS COMPARISON"
                    headline="ONE COMPOSITE · TWO OPPOSITE BEHAVIORS"
                    drawingNumber="BPE-35-19"
                    tone="lit-drafting"
                  >
                    <BlueprintBarChart
                      title="VERTICAL COMPRESSION vs LATERAL SHEAR STIFFNESS (RELATIVE)"
                      subtitle="NORMALIZED TO HORIZONTAL SHEAR STIFFNESS = 1×"
                      maxValue={1100}
                      rows={[
                        { label: "LRB VERTICAL STIFFNESS (24 SHIMS)", value: 1000, displayValue: "1,000×", tone: "cyan" },
                        { label: "PLAIN UNSHIMMED RUBBER BLOCK", value: 3, displayValue: "3× (FAILS)", tone: "crimson" },
                        { label: "LRB HORIZONTAL SHEAR FLEX", value: 1, displayValue: "1× (FLEXIBLE)", tone: "brass" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Wind Dilemma — 150 km/h Typhoon Sway & Trampoline Bounce */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_wind_vs_lead",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE PURE-RUBBER HEADACHE"
                    headline="PURE ELASTOMER vs LEAD-CORE BEARING"
                    drawingNumber="BPE-35-20"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep35/cutout_lrb_bearing.png"
                    leftCard={{
                      eyebrow: "PURE ELASTIC RUBBER",
                      title: "SWAYS IN 150 km/h WIND",
                      statBadge: "TRAMPOLINE BOUNCE",
                      debunked: true,
                      accent: "crimson",
                      body: "Un-damped rubber feels sickening in typhoon gusts and keeps oscillating long after quakes end.",
                    }}
                    rightCard={{
                      eyebrow: "PRESS-FIT PURE LEAD CORE",
                      title: "RIGID IN WIND · YIELDS IN QUAKES",
                      statBadge: "10 MPa THRESHOLD",
                      accent: "brass",
                      body: "Locks the hospital rock-still in storms, then yields plastically during earthquakes to brake sway.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_b04_foundation_stagger",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_08_deep_foundation_excavation.mp4"
                    imageSrc="media/ep35/broll_08_deep_foundation_excavation_poster.jpg"
                    fieldStamp="TYPHOON & AFTERSHOCK CONTROL · DAMPING BUILT INTO EVERY PAD"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="TYPHOON LOCK"
                      value="150 km/h"
                      sublabel="SOLID LEAD PIN PREVENTS WIND-INDUCED FLOOR SWAY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_basement_plate",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep35/plate_seismic_basement.jpg"
                    fieldStamp="300 HYDRAULIC-PRESSED PURE LEAD CORES · ZERO EXTERNAL DAMPERS NEEDED"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="99.9% PURE LEAD"
                      sublabel="PRESS-FIT CENTRAL CYLINDER"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep35/cutout_lrb_bearing.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 05: Lead Plug Yield — 99.9% Pure Lead Yielding Plastically at 10 MPa */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05_lrb_cad_shear",
                startFrame: g4[0],
                render: () => <LrbBearingCad3D focus="lead_shear" />,
              },
              {
                id: "ch03_b05_steel_factory_stagger",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_12_heavy_steel_factory.mp4"
                    imageSrc="media/ep35/broll_12_heavy_steel_factory_poster.jpg"
                    fieldStamp="HYDRAULIC-PRESSED PURE LEAD PLUG · PLASTIC SHEAR AT 10 MPa"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="PLASTIC YIELD"
                      value="10 MPa"
                      sublabel="FLOWS LIKE WARM CLAY ABOVE WIND-LOAD THRESHOLD"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b05_hysteresis_sim",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ENERGY DISSIPATION MECHANICS"
                    headline="HYSTERESIS LOOP TURNS MOTION TO HEAT"
                    drawingNumber="BPE-35-21"
                    tone="obsidian-lab"
                  >
                    <LrbShearHysteresisSim mode="hysteresis_loop" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_sparks_stagger",
                startFrame: g4[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_11_steel_cutting_sparks.mp4"
                    imageSrc="media/ep35/broll_11_steel_cutting_sparks_poster.jpg"
                    fieldStamp="30% KINETIC ENERGY DISSIPATED AS HARMLESS THERMAL HEAT PER CYCLE"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="EQUIVALENT DAMPING"
                      value="30% / CYCLE"
                      sublabel="KILLS BOUNCE BEFORE NEXT SEISMIC WAVE ARRIVES"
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

        {/* BEAT 06: Hysteresis Heal — Dynamic Recrystallization at 20°C Room Temperature */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b06_hysteresis_reprise",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="METALLURGICAL SELF-HEALING"
                    headline="PURE LEAD RECRYSTALLIZES AT 20°C ROOM TEMP"
                    drawingNumber="BPE-35-22"
                    tone="cyanotype"
                  >
                    <LrbShearHysteresisSim mode="hysteresis_loop" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b06_self_heal_cards",
                startFrame: g5[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO FATIGUE MEMORY"
                    headline="READY FOR AFTERSHOCK #1,000 AUTOMATICALLY"
                    drawingNumber="BPE-35-23"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                        style={{ width: 410, height: 300, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.5))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                        <BlueprintSpecCard
                          eyebrow="HOT WORKING AT AMBIENT"
                          title="RECRYSTALLIZES AT 20°C"
                          statBadge="ZERO METAL FATIGUE"
                          accent="brass"
                          width={520}
                          revealStartFrame={0}
                        >
                          Unlike steel dampers that crack after repeated yielding, sheared lead crystal grains reform spontaneously.
                        </BlueprintSpecCard>
                        <BlueprintSpecCard
                          eyebrow="ONE HIDDEN LIMIT"
                          title="MASS-DEPENDENT PERIOD"
                          statBadge="SOLVED IN CH 04"
                          accent="crimson"
                          width={520}
                          revealStartFrame={5}
                        >
                          Rubber stiffness is fixed, so lopsided hospital wings still need a mass-blind alternative.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b06_rebar_stagger",
                startFrame: g5[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_10_rebar_column_workers.mp4"
                    imageSrc="media/ep35/broll_10_rebar_column_workers_poster.jpg"
                    fieldStamp="UNIFORM WEIGHT REQUIRED FOR PURE RUBBER · REAL HOSPITALS ARE LOPSIDED"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE BLIND SPOT"
                      value="500 t vs 200 t"
                      sublabel="HEAVY MRI WING VS LIGHT GLASS OUTPATIENT ATRIUM"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b06_pendulum_tease",
                startFrame: g5[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT MECHANISM · GALILEO'S LAW"
                    headline="THE STAINLESS BOWL THAT IGNORES MASS"
                    drawingNumber="BPE-35-23B"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_friction_pendulum.png")}
                        style={{ width: 450, height: 280, objectFit: "contain", filter: "drop-shadow(0 18px 34px rgba(4,12,26,0.6))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="CHAPTER 04 PREVIEW"
                        title="TRIPLE FRICTION PENDULUM"
                        statBadge="MASS-BLIND 4.0 s"
                        accent="brass"
                        width={500}
                        revealStartFrame={2}
                      >
                        Concave stainless dishes cancel uneven hospital weights so heavy and light wings glide together.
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
