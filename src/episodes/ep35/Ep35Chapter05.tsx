import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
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
import { buildShotGrid, getEp35Chapter } from "./ep35Data";
import { MoatUtilityFlexJointSim } from "./Ep35Sims";
import { EP35_SPECIMEN_STAGES, renderEp35SpecimenSvg } from "./Ep35Specimen";

const TRANS = 16;

export const Ep35Chapter05: React.FC = () => {
  const ch = getEp35Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 native beats -> split beat 2 (27.6s) into 2 sequences for 4 transitions (4+3+2+4+5 = 18 shots; ALL <= 5.9s < 6.40s!)
  // ODD-group live clips: 1st use broll_16, 17 (plus staggered 2nd); 2nd staggered use broll_01, 03, 04, 09 (0 overlap with Ch04 or Ch06!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const s1a = Math.floor((seqDur[1] + TRANS) * 0.58);
  const s1b = seqDur[1] + TRANS - s1a;
  const g1a = buildShotGrid(s1a, 3);
  const g1b = buildShotGrid(s1b, 2);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 5);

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
          { file: "audio/sfx/breaker_snap.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + g1a[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Moat Gap — Sidewalk Turning Into an 80 cm Battering Ram */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01_hospital_aerial_stagger",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_01_hospital_campus_aerial.mp4"
                    imageSrc="media/ep35/broll_01_hospital_campus_aerial_poster.jpg"
                    fieldStamp="STREET-LEVEL PERIMETER · SURROUNDING SIDEWALKS SHIFT ±80 cm"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="SIDEWALK IMPACT RISK"
                      value="80 cm SHIFT"
                      sublabel="ANY RIGID CONTACT SMASHES GROUND-FLOOR COLUMNS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_moat_plates_sim",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PERIMETER SEISMIC SEPARATION"
                    headline="100 cm MOAT STOPS THE BATTERING RAM"
                    drawingNumber="BPE-35-34"
                    tone="deep-lab"
                  >
                    <MoatUtilityFlexJointSim mode="moat_plates" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b01_specimen_s3",
                startFrame: g0[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-35"
                    specimenName="SEISMIC BASE-ISOLATED HOSPITAL"
                    stages={EP35_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.22}
                    renderSpecimenSvg={renderEp35SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch05_b01_columns_stagger",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_09_concrete_columns_structure.mp4"
                    imageSrc="media/ep35/broll_09_concrete_columns_structure_poster.jpg"
                    fieldStamp="PERIMETER COLUMN CLEARANCE · ZERO CONTACT WITH RETAINING WALL"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="CLEARANCE BUDGET"
                      value="80 + 20 cm"
                      sublabel="PEAK QUAKE TRAVEL PLUS 20 cm SAFETY MARGIN"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02A: Sacrificial Plates — Brushed Stainless Hinged Perimeter Cover Strip */}
        <TransitionSeries.Sequence durationInFrames={s1a}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_moat_gap_plate",
                startFrame: g1a[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep35/plate_moat_gap.jpg"
                    fieldStamp="BRUSHED STAINLESS HINGED COVER PLATES · HIDING A 1-METER CONCRETE TRENCH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SACRIFICIAL BRIDGE"
                      value="100 cm MOAT"
                      sublabel="HINGED PLATES POP UPWARD INSTEAD OF CRUSHING COLUMNS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_splitflap_moat",
                startFrame: g1a[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PERIMETER MOAT CLEARANCE"
                    headline="80 cm QUAKE TRAVEL + 20 cm MARGIN"
                    drawingNumber="BPE-35-35"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_moat_cover_plate.png")}
                        style={{ width: 470, height: 300, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="FULL-PERIMETER CONCRETE TRENCH"
                          fromValue="0 cm"
                          toValue="100 cm"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={64}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="STREET-LEVEL CLUE"
                          title="SACRIFICIAL STEEL PLATES"
                          statBadge="ZERO IMPACT TRANSFER"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Pedestrians roll gurneys over them daily; in a quake they pop cleanly upward out of the way.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_moat_sim_reprise",
                startFrame: g1a[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HINGED COVER MECHANICS"
                    headline="SLIDING CLEAR OF EVERY COLUMN"
                    drawingNumber="BPE-35-36"
                    tone="deep-lab"
                  >
                    <MoatUtilityFlexJointSim mode="moat_plates" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 02B: Lifelines Jumping the Open Trench */}
        <TransitionSeries.Sequence durationInFrames={s1b}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_ultrasound_stagger",
                startFrame: g1b[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_03_hospital_ultrasound_room.mp4"
                    imageSrc="media/ep35/broll_03_hospital_ultrasound_room_poster.jpg"
                    fieldStamp="HOSPITALS CANNOT RUN OFF-GRID · LIFELINES MUST CROSS THE MOAT"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollStickerCallout
                      label="LIFELINE BRIDGE"
                      sublabel="OXYGEN, WATER & HIGH VOLTAGE"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep35/cutout_flex_pipe_joint.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_trench_clearance_card",
                startFrame: g1b[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO RIGID BRIDGES"
                    headline="EVERY UTILITY MUST FLEX ACROSS 1 m"
                    drawingNumber="BPE-35-36B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_flex_pipe_joint.png")}
                        style={{ width: 440, height: 280, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="FOUR CRITICAL LINES"
                        title="FIRE · SEWAGE · OXYGEN · POWER"
                        statBadge="ZERO PRESSURE DROP"
                        accent="crimson"
                        width={510}
                        revealStartFrame={2}
                      >
                        Every pressurized hospital utility jumps the shifting moat through articulated ball-joint loops.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Pipe Shear — Rigid Mains Snap in 0.5 s & Starve ICU Ventilators */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03_water_pipe_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_17_pressurized_water_pipe.mp4"
                    imageSrc="media/ep35/broll_17_pressurized_water_pipe_poster.jpg"
                    fieldStamp="HIGH-PRESSURE FIRE MAINS & SEWAGE TRUNKS · RUPTURE FLOODING RISK"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RIGID PIPE FAILURE"
                      value="0.5 s SHEAR"
                      sublabel="FLOODS ISOLATION GALLERY & CUTS OXYGEN SUPPLY"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_rigid_vs_flex_pipes",
                startFrame: g2[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="MOAT LIFELINE ENGINEERING"
                    headline="RIGID STEEL PIPES vs BALL-JOINT U-LOOPS"
                    drawingNumber="BPE-35-37"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep35/cutout_flex_pipe_joint.png"
                    leftCard={{
                      eyebrow: "ORDINARY WELDED MAINS",
                      title: "SHEAR CLEAN OFF IN 0.5 s",
                      statBadge: "ICU LIFE-SUPPORT LOSS",
                      debunked: true,
                      accent: "crimson",
                      body: "An 80 cm jump snaps rigid water, sewage, and liquid oxygen pipes straight across the concrete wall.",
                    }}
                    rightCard={{
                      eyebrow: "BRAIDED STAINLESS U-LOOPS",
                      title: "SPHERICAL BALL-JOINT FLEX",
                      statBadge: "±90 cm ZERO LEAK",
                      accent: "brass",
                      body: "Dual ball joints swivel 360° in three dimensions, maintaining full pressure through peak shaking.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_b03_ecg_stagger",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_04_hospital_ecg_monitor.mp4"
                    imageSrc="media/ep35/broll_04_hospital_ecg_monitor_poster.jpg"
                    fieldStamp="INTENSIVE CARE VENTILATORS · CONTINUOUS LIQUID OXYGEN & POWER"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO INTERRUPTIONS"
                      value="FULL PRESSURE"
                      sublabel="LIQUID OXYGEN & FIRE SUPPRESSION STAY ONLINE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_flex_loop_sim",
                startFrame: g2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ARTICULATED SEISMIC EXPANSION LOOP"
                    headline="SWIVELING 90 cm IN ANY 3D DIRECTION"
                    drawingNumber="BPE-35-38"
                    tone="deep-lab"
                  >
                    <MoatUtilityFlexJointSim mode="flex_ball_loop" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 04: Flex Loops & Hung Elevator Pits — Zero Bedrock Contact */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_flex_cutout_hero",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BRAIDED STAINLESS BALL-JOINT ASSEMBLY"
                    headline="360° ARTICULATION ACROSS A MOVING TRENCH"
                    drawingNumber="BPE-35-39"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_flex_pipe_joint.png")}
                        style={{ width: 490, height: 310, objectFit: "contain", filter: "drop-shadow(0 18px 34px rgba(4,12,26,0.55))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                        <BlueprintSpecCard
                          eyebrow="MULTI-AXIS SWIVEL"
                          title="±90 cm TRAVEL ENVELOPE"
                          statBadge="360° BALL JOINTS"
                          accent="brass"
                          width={500}
                          revealStartFrame={0}
                        >
                          Twin spherical ball-joint couplings plus braided stainless flex hoses absorb 3D displacement effortlessly.
                        </BlueprintSpecCard>
                        <BlueprintSpecCard
                          eyebrow="SUSPENDED SHAFTS"
                          title="HUNG STEEL ELEVATOR PITS"
                          statBadge="ZERO FLOOR CONTACT"
                          accent="crimson"
                          width={500}
                          revealStartFrame={5}
                        >
                          Elevator cores hang straight from the floating hospital frame so guide rails never bend or jam.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_elevator_shaft_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_16_vertical_elevator_shaft.mp4"
                    imageSrc="media/ep35/broll_16_vertical_elevator_shaft_poster.jpg"
                    fieldStamp="SUSPENDED ELEVATOR SHAFTS · LASER-STRAIGHT GUIDE RAILS DURING QUAKES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HUNG PIT DESIGN"
                      value="HOVERS FREE"
                      sublabel="NEVER TOUCHES THE SHAKING BEDROCK SLAB BELOW"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_flex_sim_reprise",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CONTINUOUS UTILITY FLOW"
                    headline="WATER, OXYGEN & POWER NEVER MISS A BEAT"
                    drawingNumber="BPE-35-40"
                    tone="deep-lab"
                  >
                    <MoatUtilityFlexJointSim mode="flex_ball_loop" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_water_pipe_stagger",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_17_pressurized_water_pipe.mp4"
                    imageSrc="media/ep35/broll_17_pressurized_water_pipe_poster.jpg"
                    fieldStamp="ZERO LEAKS · ZERO PRESSURE DROP ACROSS ±80 cm SOIL SHIFT"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollStickerCallout
                      label="90 cm SWIVEL"
                      sublabel="EXCEEDS PEAK MOAT TRAVEL"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep35/cutout_flex_pipe_joint.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_elevator_stagger",
                startFrame: g3[4],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_16_vertical_elevator_shaft.mp4"
                    imageSrc="media/ep35/broll_16_vertical_elevator_shaft_poster.jpg"
                    fieldStamp="READY FOR THE ULTIMATE TEST · MARCH 11, 2011 MAGNITUDE 9.0 TOHOKU"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="REAL-WORLD PROOF"
                      value="M9.0 · 2011"
                      sublabel="SIX STRAIGHT MINUTES OF MEGATHRUST SHAKING"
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
      </TransitionSeries>
    </AbsoluteFill>
  );
};
