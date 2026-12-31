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
  BlueprintCompareBeat,
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp21Chapter } from "./ep21Data";
import { HyperboloidRuledCad3D } from "./Ep21Cad3D";
import { HyperboloidShellDraftSim, RuledStraightRebarSim } from "./Ep21Sims";
import { EP21_SPECIMEN_STAGES, renderEp21SpecimenSvg } from "./Ep21Specimen";

const TRANS = 16;

export const Ep21Chapter02: React.FC = () => {
  const ch = getEp21Chapter("ch02");
  // Split Beat 1 (24.43s) into 1A + 1B -> 5 Sequences = 4 distinct transitions!
  const b0HalfA = Math.round(ch.beats[0].durationFrames * 0.5);
  const splitBeats = [
    { ...ch.beats[0], id: "b01a_naive", durationFrames: b0HalfA },
    { ...ch.beats[0], id: "b01b_naive", durationFrames: ch.beats[0].durationFrames - b0HalfA },
    ch.beats[1],
    ch.beats[2],
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const g0 = buildShotGrid(seqDur[0], 2); // ~6.1s
  const g1 = buildShotGrid(seqDur[1], 2); // ~6.1s
  const g2 = buildShotGrid(seqDur[2], 3); // ~5.3s
  const g3 = buildShotGrid(seqDur[3], 4); // ~5.5s
  const g4 = buildShotGrid(seqDur[4], 3); // ~7.0s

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
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 38, volume: 0.12 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 34, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Before 1918 — Early Bulky Cylinders & Concrete Bending Failure */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_early_plant_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_14_power_station_aerial.mp4"
                    imageSrc="media/ep21/broll_14_poster.jpg"
                    fieldStamp="EARLY 20TH-CENTURY COOLING • BULKY BOXES & CYLINDERS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PRE-1918 DESIGN LIMIT"
                      value="STRAIGHT CYLINDER"
                      sublabel="BENDS INWARD & CRACKS UNDER WIND"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_cylinder_flaw_compare",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="CONCRETE MATERIAL PARADOX"
                    headline="STRONG IN COMPRESSION · WEAK IN BENDING"
                    drawingNumber="CMP 21-02"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="NAIVE CYLINDER" title="METERS-THICK WALLS" accent="crimson" width={470}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                            Lateral wind flexes straight walls into bending tension where raw concrete cracks fast.
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", top: 52, left: 0, width: 470, height: 168, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" width={470} height={168} startFrame={16} durationFrames={16} />
                        </div>
                      </div>
                      <Img
                        src={staticFile("media/ep21/cutout_03_rebar_rib.png")}
                        style={{ width: 220, height: 320, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="1918 DUTCH PATENT" title="VAN ITERSON & KUYPERS" accent="brass" width={470} revealStartFrame={26}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Pinch the waist inward and flare both ends outward: Staatmijn Emma, 1918.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_concrete_pour_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_04_concrete_pour_crew.mp4"
                    imageSrc="media/ep21/broll_04_poster.jpg"
                    fieldStamp="SLIP-FORM CONCRETE POUR • MASSIVE MATERIAL COST"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch02_double_curvature_sim",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-02A"
                    eyebrow="NEGATIVE GAUSSIAN CURVATURE (K < 0)"
                    headline="SADDLE SHAPE KILLS BENDING STRESS"
                  >
                    <HyperboloidShellDraftSim mode="double_curvature" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Hyperboloid of One Sheet — 3D Sculpted CAD Model with Straight Diagonal Rebar */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_cad3d_ruled_shell",
                startFrame: g2[0],
                render: () => (
                  /* Sculpted CadModel3D turntable of 200m doubly-ruled hyperboloid thin shell */
                  <HyperboloidRuledCad3D
                    drawingNumber="CAD 21-02B // K < 0"
                    eyebrow="3D HYPERBOLOID OF ONE SHEET"
                    title="HORSE SADDLE WRAPPED 360°"
                  />
                ),
              },
              {
                id: "ch02_aerial_silhouette_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_03_aerial_twin_plumes.mp4"
                    imageSrc="media/ep21/broll_03_poster.jpg"
                    fieldStamp="PINCHED WAIST & FLARED BASE • HYPERBOLOID GEOMETRY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SURFACE CURVATURE"
                      value="K < 0 SADDLE"
                      sublabel="OUTWARD RING + INWARD SLOPE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={115}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_specimen_stage1",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-21"
                    specimenName="200 M HYPERBOLOID SHELL"
                    stages={EP21_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.45}
                    renderSpecimenSvg={renderEp21SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Playing-Card Analogy & Membrane Load Transfer */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_rebar_tying_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_05_rebar_grid_tying.mp4"
                    imageSrc="media/ep21/broll_05_poster.jpg"
                    fieldStamp="DIAGONAL STEEL MESH • IN-PLANE MEMBRANE TENSION"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep21/cutout_03_rebar_rib.png"
                      label="CROSSED REBAR GRID"
                      sublabel="TRANSFERS GUSTS INTO SKIN PUSH & PULL"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={115}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_playing_card_sim",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-02C"
                    eyebrow="THE PLAYING-CARD PHYSICS"
                    headline="CANNOT BEND ONE AXIS WITHOUT STRETCHING THE OTHER"
                    tone="cyanotype"
                  >
                    <HyperboloidShellDraftSim mode="double_curvature" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_rebar_plate_climbers",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_02_rebar_formwork.jpg"
                    fieldStamp="JUMP-FORM CLIMBING CREWS • 20 CM EDGE"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch02_vertical_rebar_broll",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_06_vertical_rebar_bars.mp4"
                    imageSrc="media/ep21/broll_06_poster.jpg"
                    fieldStamp="STRAIGHT STEEL REINFORCEMENT BARS • ZERO CURVED JIGS"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Doubly-Ruled Straight Lines Twist (-50% Concrete Volume) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_straight_generators_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-02D"
                    eyebrow="THE CONTRACTOR'S MIRACLE"
                    headline="DOUBLY-RULED STRAIGHT LINE GENERATORS"
                  >
                    <RuledStraightRebarSim mode="straight_generators" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_cad3d_ruled_reprise",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <HyperboloidRuledCad3D
                    drawingNumber="CAD 21-02E // RULED"
                    eyebrow="TWO CROSSING DIAGONAL FAMILIES"
                    title="STRAIGHT REBAR · SMOOTH 3D CURVE"
                  />
                ),
              },
              {
                id: "ch02_concrete_savings_compare",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="MATERIAL EFFICIENCY PAYOFF"
                    headline="CUTS CONCRETE VOLUME NEARLY IN HALF"
                    drawingNumber="CMP 21-02F"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="STRAIGHT FORMWORK PLANKS" title="NARROW LINEAR BOARDS" accent="brass" width={480}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Straight scaffolding and straight diagonal bars climb 200 m without custom curved steel bending.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep21/cutout_03_rebar_rib.png")}
                        style={{ width: 220, height: 320, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="STRUCTURAL DIVIDEND" title="−50% CONCRETE MASS" accent="brass" width={480} revealStartFrame={24}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: "#4ADE80" }}>
                          20 CM SHELL · 200 M HIGH
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
