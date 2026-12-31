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
import { PrimarySourceProofCard } from "../../components/v9/PrimarySourceProofCard";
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
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp30Chapter } from "./ep30Data";
import { PorcelainBasePivotCad3D } from "./Ep30Cad3D";
import { GuyedMastPinPivotSim } from "./Ep30Sims";
import { EP30_SPECIMEN_STAGES, renderEp30SpecimenSvg } from "./Ep30Specimen";

const TRANS = 16;

export const Ep30Chapter02: React.FC = () => {
  const ch = getEp30Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 3+4+3+3+3 = 16 shots (6 first-use B-roll: 07, 08, 09, 10, 11, 16; 0 overlap with Ch01!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        openingSting={null}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        sceneFoleyCues={[
          { file: "audio/sfx/metal_clank.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Yardstick-in-Vise Cantilever Moment Trap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_antenna_grid_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_07_steel_antenna_grid.mp4"
                    imageSrc="media/ep30/broll_07_steel_antenna_grid_poster.jpg"
                    fieldStamp="STEEL ANTENNA LATTICE · CANTILEVER WIND DRAG"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE VISE TRAP"
                      value="CANTILEVER"
                      sublabel="ALL BENDING STACKS AT THE CLAMP"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_bolted_sim",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NAIVE FIX // RIGID ANCHOR BOLTS"
                    headline="180 MN·m OVERBURDENS BOLTED FEET"
                    drawingNumber="BPE-30-09"
                  >
                    <GuyedMastPinPivotSim mode="bolted_cantilever" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b01_storm_front_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_16_prairie_storm_front.mp4"
                    imageSrc="media/ep30/broll_16_prairie_storm_front_poster.jpg"
                    fieldStamp="NORTH DAKOTA PRAIRIE FRONT · 160 km/h GALES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DESIGN WIND"
                      value="160 km/h"
                      sublabel="HALF-KM AERODYNAMIC LEVER ARM"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 02: Why Bigger Anchor Bolts Make Stress Worse */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_moment_chart",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="QUADRATIC WIND LEVERAGE"
                    headline="BASE TORQUE SPIKES WITH WIND²"
                    drawingNumber="BPE-30-10"
                  >
                    <StagedBlueprintChart
                      title="RIGID-BASE OVERTURNING MOMENT (MN·m)"
                      maxValue={200}
                      calloutText="PIN HINGE = 0 MN·m"
                      calloutFrame={28}
                      series={[
                        {
                          name: "BOLTED CANTILEVER",
                          color: "#D91E36",
                          revealStartFrame: 6,
                          points: [
                            { label: "40 km/h", value: 11, displayValue: "11 MN·m" },
                            { label: "80 km/h", value: 45, displayValue: "45 MN·m" },
                            { label: "120 km/h", value: 102, displayValue: "102 MN·m" },
                            { label: "160 km/h", value: 180, displayValue: "180 MN·m" },
                          ],
                        },
                        {
                          name: "PINNED HINGE (M = 0)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 22,
                          points: [
                            { label: "40 km/h", value: 2, displayValue: "0 MN·m" },
                            { label: "80 km/h", value: 2, displayValue: "0 MN·m" },
                            { label: "120 km/h", value: 2, displayValue: "0 MN·m" },
                            { label: "160 km/h", value: 2, displayValue: "0 MN·m" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b02_base_legs_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_09_tower_base_legs.mp4"
                    imageSrc="media/ep30/broll_09_tower_base_legs_poster.jpg"
                    fieldStamp="RIGID STEEL FLANGE FOOTINGS · STRESS CONCENTRATION"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="RIGID FLANGES FAIL"
                      sublabel="PEAK STRESS FOCUSES ON BOLT THREADS"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep30/cutout_ceramic_pin.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_versus_bolts",
                startFrame: g1[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="STRUCTURAL FLIP"
                    headline="FIGHT ROTATION vs ALLOW ROTATION"
                    drawingNumber="BPE-30-11"
                    leftCard={{
                      eyebrow: "RIGID BOLTED FOOT",
                      title: "180 MN·m MOMENT",
                      statBadge: "RIPS CONCRETE",
                      debunked: true,
                      accent: "crimson",
                      body: "Frost heave or gale gusts snap anchor threads and crush narrow 3 m leeward tubes.",
                    }}
                    rightCard={{
                      eyebrow: "TAPERED ROCKER PIN",
                      title: "0 MN·m MOMENT",
                      statBadge: "FREE ROCKING",
                      accent: "brass",
                      body: "Converging all three steel legs to a ball-and-socket hinge drops bending torque straight to zero.",
                    }}
                    cutoutSrc="media/ep30/cutout_ceramic_pin.png"
                  />
                ),
              },
              {
                id: "ch02_b02_pylon_sky_broll",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_08_steel_pylon_sky.mp4"
                    imageSrc="media/ep30/broll_08_steel_pylon_sky_poster.jpg"
                    fieldStamp="STEEL LATTICE TOWERS · AXIAL vs BENDING LOADS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FROST HEAVE RISK"
                      value="TILT LEVER"
                      sublabel="WIDE RIGID SLABS AMPLIFY GROUND SHIFT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Live 3D CAD Base Pivot Dissection */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_cad_pivot",
                startFrame: g2[0],
                render: () => <PorcelainBasePivotCad3D focus="pivot" />,
              },
              {
                id: "ch02_b03_prairie_lines_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_10_prairie_power_lines.mp4"
                    imageSrc="media/ep30/broll_10_prairie_power_lines_poster.jpg"
                    fieldStamp="OPEN PRAIRIE CORRIDOR · ZERO-MOMENT DESIGN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BASE ROTATION"
                      value="< 1.0°"
                      sublabel="ABSORBS METERS OF UPPER MAST SWAY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b03_pinned_sim",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO-MOMENT MECHANICS"
                    headline="LOOSE PIN DROPS TORQUE TO ZERO"
                    drawingNumber="BPE-30-12"
                  >
                    <GuyedMastPinPivotSim mode="pinned_hinge" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: TIA-222 Primary Source Proof + SpecimenSpine Stage 0 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_tia222_proof",
                startFrame: g3[0],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="ANSI / TIA-222-H STRUCTURAL STANDARD"
                    dateLabel="REV H · 1959–2024"
                    headline="HINGED GUYED-MAST BASE SPECIFICATION"
                    quoteLines={[
                      "Pin-connected guyed mast bases transfer 100% axial compression",
                      "and horizontal base shear while eliminating fixed-end bending moment.",
                    ]}
                    highlightPhrase="eliminating fixed-end bending moment"
                    citation="SECTION 4.9 · M_base = 0 MN·m"
                    companionStickerSrc="media/ep30/cutout_ceramic_pin.png"
                  />
                ),
              },
              {
                id: "ch02_b04_stay_cables_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_11_stay_cables_sky.mp4"
                    imageSrc="media/ep30/broll_11_stay_cables_sky_poster.jpg"
                    fieldStamp="DIAGONAL TENSION STAY CABLES · WIND LOAD PATH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FOUNDATION LOAD"
                      value="100% AXIAL"
                      sublabel="ZERO UPLIFT · ZERO PRYING FORCE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b04_specimen_s0",
                startFrame: g3[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-30"
                    specimenName="600 m GUYED MAST ANATOMY"
                    stages={EP30_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.28}
                    renderSpecimenSvg={renderEp30SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: SplitFlap Summary & Bridge to Porcelain Puzzle */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b05_splitflaps",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HINGE PAYOFF"
                    headline="THE TOWER NEVER SNAPS ITS ANKLES"
                    drawingNumber="BPE-30-13"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 44, padding: "18px 36px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep30/cutout_ceramic_pin.png")} style={{ width: 240, height: 240, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            TIA-222 ZERO-MOMENT HINGE RESULT
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05 }}>
                            FREEDOM TO ROCK WIPES OUT 180 MN·m OF BENDING
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
                        <BlueprintSplitFlap label="BOLTED TORQUE" fromValue="0 MN·m" toValue="180 MN·m" accent="crimson" flipFrame={4} width={440} fontSize={58} />
                        <BlueprintSplitFlap label="PINNED TORQUE" fromValue="180 MN·m" toValue="0 MN·m" accent="brass" flipFrame={8} width={440} fontSize={58} />
                        <BlueprintSplitFlap label="ANKLE BOLTS" fromValue="24" toValue="ZERO" accent="brass" flipFrame={12} width={440} fontSize={58} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_cad_pivot_reprise",
                startFrame: g4[1],
                render: () => <PorcelainBasePivotCad3D focus="pivot" />,
              },
              {
                id: "ch02_b05_bridge_sim",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT PUZZLE // LIVE AM MASTS"
                    headline="WHY REST 750 TONS ON PORCELAIN?"
                    drawingNumber="BPE-30-14"
                  >
                    <GuyedMastPinPivotSim mode="pinned_hinge" />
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
