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
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp21Chapter } from "./ep21Data";
import { RuledStraightRebarSim, WindVortexBucklingSim } from "./Ep21Sims";
import { EP21_SPECIMEN_STAGES, renderEp21SpecimenSvg } from "./Ep21Specimen";

const TRANS = 16;

export const Ep21Chapter05: React.FC = () => {
  const ch = getEp21Chapter("ch05");
  // Split Beat 1 (28.2s) into 1A + 1B -> 5 Sequences = 4 distinct transitions!
  const b0HalfA = Math.round(ch.beats[0].durationFrames * 0.5);
  const splitBeats = [
    { ...ch.beats[0], id: "b01a_codes", durationFrames: b0HalfA },
    { ...ch.beats[0], id: "b01b_codes", durationFrames: ch.beats[0].durationFrames - b0HalfA },
    ch.beats[1],
    ch.beats[2],
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const g0 = buildShotGrid(seqDur[0], 2); // ~7.0s
  const g1 = buildShotGrid(seqDur[1], 2); // ~7.0s
  const g2 = buildShotGrid(seqDur[2], 4); // ~5.6s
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
          { file: "audio/sfx/caliper_click.wav", startFrame: g0[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 40, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: ACI 334.2R Twin Rebar Cages & Buried Ring Foundations */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_rebar_double_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_05_rebar_grid_tying.mp4"
                    imageSrc="media/ep21/broll_05_poster.jpg"
                    fieldStamp="ACI 334.2R STANDARD • INNER & OUTER STEEL MATS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="POST-1965 STANDARD"
                      value="2× STEEL CAGES"
                      sublabel="VERTICAL REINFORCEMENT MORE THAN DOUBLED"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_concrete_pour_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_04_concrete_pour_crew.mp4"
                    imageSrc="media/ep21/broll_04_poster.jpg"
                    fieldStamp="REINFORCED CONCRETE SHELL • HIGH-RISE CRANE CONSTRUCTION"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep21/cutout_03_rebar_rib.png"
                      label="DOUBLE REBAR + RIBS"
                      sublabel="INNER & OUTER MATS + 3 CM EXTERIOR RIBS"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={105}
                    />
                  </RealWorldProofBeat>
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
                id: "ch05_double_cage_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-05A"
                    eyebrow="ACI 334.2R REINFORCEMENT"
                    headline="TWO INDEPENDENT STEEL CAGES GRIP THE SHELL"
                  >
                    <RuledStraightRebarSim mode="uplift_vs_double_mat" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_vertical_rebar_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_06_vertical_rebar_bars.mp4"
                    imageSrc="media/ep21/broll_06_poster.jpg"
                    fieldStamp="CONTINUOUS MERIDIONAL TENSION ANCHORAGE"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Ovalization — +1.0 Nose Push & -1.55 Flank Suction */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_ovalization_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-05B"
                    eyebrow="THE SNEAKIER STORM KILLER"
                    headline="OVALIZATION SQUASHES A ROUND RIM FLAT"
                    tone="deep-lab"
                  >
                    <WindVortexBucklingSim mode="ovalization_ring" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_cluster_wind_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_10_cluster_staggered_rows.mp4"
                    imageSrc="media/ep21/broll_10_poster.jpg"
                    fieldStamp="FAST AIR RACING AROUND CURVED FLANKS CREATES SUCTION"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PRESSURE DIFFERENTIAL"
                      value="+1.0 / −1.55 CP"
                      sublabel="NOSE PUSHES IN · BOTH FLANKS PULL OUT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={6}
                      durationFrames={115}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_double_steel_compare",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="HURRICANE UPLIFT DEFENSE"
                    headline="ANCHORED INTO DIAGONAL V-STRUTS & RING FOOTINGS"
                    drawingNumber="CMP 21-05"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="INNER + OUTER MATS" title=">= 0.35% VERTICAL STEEL" accent="brass" width={470}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Dual cages resist both uplift tension and shell-bending moments simultaneously.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep21/cutout_03_rebar_rib.png")}
                        style={{ width: 220, height: 320, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="CRACK SAFETY" title="REDUNDANT LOAD PATH" accent="brass" width={470} revealStartFrame={22}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Even if storm gusts hairline-crack concrete, continuous steel bars keep the shell locked.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_specimen_stage3",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-21"
                    specimenName="200 M HYPERBOLOID SHELL"
                    stages={EP21_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.88}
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

        {/* BEAT 03: Dozens of 3cm Vertical Exterior Concrete Ribs */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_golden_plume_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_16_golden_plume_sky.mp4"
                    imageSrc="media/ep21/broll_16_poster.jpg"
                    fieldStamp="200 M UPPER RIM • CORNICE RING + EXTERIOR RIBS"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep21/cutout_03_rebar_rib.png"
                      label="3 CM VERTICAL RIBS"
                      sublabel="ARCHITECTURAL PINSTRIPES CUT FLANK SUCTION"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={115}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_ribs_cutout_compare",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="HIDDEN IN PLAIN SIGHT"
                    headline="DOZENS OF 3 CM VERTICAL CONCRETE RIBS"
                    drawingNumber="CMP 21-05D"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="NIEDERAUSSEM SHELL" title="52 VERTICAL MERIDIAN RIBS" accent="brass" width={470}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Invisible from the highway, slender 3 cm concrete ridges run straight down the curved shell.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep21/cutout_03_rebar_rib.png")}
                        style={{ width: 240, height: 340, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="AERODYNAMIC PURPOSE" title="REVERSE GOLF-BALL FLOW" accent="brass" width={470} revealStartFrame={24}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          At supercritical Reynolds numbers (~10⁸), ribs thicken the boundary layer for safer separation.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_reverse_golf_sim",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-05E"
                    eyebrow="SUPERCRITICAL RE ~ 10⁸ AERODYNAMICS"
                    headline="GOLF-BALL DIMPLES IN REVERSE"
                  >
                    <WindVortexBucklingSim mode="reverse_golf_ribs" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_suction_staged_chart",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 21-05F"
                    eyebrow="PEAK OUTWARD FLANK SUCTION (|CP|)"
                    headline="3 CM RIBS SLASH SIDEWAYS SUCTION BY 30%"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="FLANK SUCTION MAGNITUDE AROUND CIRCUMFERENCE (0° TO 180°)"
                      subtitle="SMOOTH CONCRETE (SUPERCRITICAL ATTACHED) VS 3 CM VERTICAL RIBS (VGB-R 610UE)"
                      width={1160}
                      height={540}
                      maxValue={2.15}
                      calloutText="−30% PEAK FLANK SUCTION"
                      calloutFrame={54}
                      series={[
                        {
                          name: "SMOOTH CONCRETE (PEAK −1.55)",
                          color: V10_COLORS.crimsonText,
                          revealStartFrame: 8,
                          revealDurationFrames: 26,
                          points: [
                            { label: "0° NOSE", value: 0.0, displayValue: "+1.0" },
                            { label: "45°", value: 0.72, displayValue: "−0.72" },
                            { label: "75° FLANK", value: 1.55, displayValue: "−1.55" },
                            { label: "110°", value: 0.65, displayValue: "−0.65" },
                            { label: "180° WAKE", value: 0.45, displayValue: "−0.45" },
                          ],
                        },
                        {
                          name: "3 CM RIBS (PEAK −1.08)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 28,
                          revealDurationFrames: 26,
                          points: [
                            { label: "0° NOSE", value: 0.0, displayValue: "" },
                            { label: "45°", value: 0.56, displayValue: "−0.56" },
                            { label: "75° FLANK", value: 1.08, displayValue: "−1.08" },
                            { label: "110°", value: 0.52, displayValue: "−0.52" },
                            { label: "180° WAKE", value: 0.48, displayValue: "−0.48" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Reverse Golf-Ball Boundary-Layer Physics Payoff */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_aero_reverse_reprise",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-05G"
                    eyebrow="BOUNDARY LAYER CONTROL"
                    headline="EARLIER SEPARATION CALMS THE FLANKS"
                    tone="deep-lab"
                  >
                    <WindVortexBucklingSim mode="reverse_golf_ribs" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_aero_oval_recap",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-05H"
                    eyebrow="HURRICANE SURVIVAL STACK"
                    headline="DOUBLE STEEL + CORNICE RING + 3 CM RIBS"
                  >
                    <WindVortexBucklingSim mode="ovalization_ring" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_aero_exit_plate",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_01_tower_inside.jpg"
                    fieldStamp="BUILT TO STAND FOR HALF A CENTURY OR LONGER"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
