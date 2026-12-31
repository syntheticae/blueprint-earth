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
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp30Chapter } from "./ep30Data";
import { GuyWireEulerCatenarySim } from "./Ep30Sims";
import { EP30_SPECIMEN_STAGES, renderEp30SpecimenSvg } from "./Ep30Specimen";

const TRANS = 16;

export const Ep30Chapter04: React.FC = () => {
  const ch = getEp30Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 4+2+3+4+3 = 16 shots (6 non-adjacent 2nd-use B-roll: 03,04,07,08,10,11 ALL staggered startFromSec=1.4 + dolly-out!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 2);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 4);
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
          { file: "audio/sfx/caliper_click.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 120-Degree Guy Anchor Lanes + 400 m Radius */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_ridge_mast_stagger",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_03_ridge_broadcast_mast.mp4"
                    imageSrc="media/ep30/broll_03_ridge_broadcast_mast_poster.jpg"
                    fieldStamp="THREE SYMMETRICAL ANCHOR LANES · 120° APART"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ANCHOR SYMMETRY"
                      value="120° × 3"
                      sublabel="DEADMAN BLOCKS UP TO 400 m OUT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_specimen_s2",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-30"
                    specimenName="600 m GUYED MAST ANATOMY"
                    stages={EP30_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.72}
                    renderSpecimenSvg={renderEp30SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_b01_prairie_lines_stagger",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_10_prairie_power_lines.mp4"
                    imageSrc="media/ep30/broll_10_prairie_power_lines_poster.jpg"
                    fieldStamp="BURIED CONCRETE DEADMAN BLOCKS · 400 m RADIUS"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="15–27 GUY STRANDS"
                      sublabel="10% TIA-222 PRE-TENSION CLAMP"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep30/cutout_johnny_ball.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_pretension_compare",
                startFrame: g0[3],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="TIA-222 RIGGING GEOMETRY"
                    headline="WHY GUY PRE-TENSION ADDS 330 TONS"
                    drawingNumber="BPE-30-19A"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "INITIAL TENSION",
                      title: "10% BREAKING LOAD",
                      statBadge: "TURNBUCKLE SET",
                      accent: "brass",
                      body: "High-tensile 1,770 MPa bridge strands clamp the mast firmly onto its pivot pin even in dead calm.",
                    }}
                    rightCard={{
                      eyebrow: "DEADMAN FOOTINGS",
                      title: "400 m ANCHOR RADIUS",
                      statBadge: "SOIL BALLAST",
                      accent: "brass",
                      body: "Concrete blocks buried beneath packed prairie soil resist hundreds of kilonewtons of storm uplift.",
                    }}
                    cutoutSrc="media/ep30/cutout_johnny_ball.png"
                    cutoutWidth={340}
                    cutoutHeight={220}
                    connectorLabel="+"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 02: Pre-Tensioned Guy Strands & Stay Geometry */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02_stay_cables_stagger",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_11_stay_cables_sky.mp4"
                    imageSrc="media/ep30/broll_11_stay_cables_sky_poster.jpg"
                    fieldStamp="DIAGONAL GALVANIZED STEEL BRIDGE STRANDS"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WARSAW BASE CLAMP"
                      value="420 + 330 t"
                      sublabel="750 t LOCKED ONTO CERAMIC PIN"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02_euler_sim",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LEONHARD EULER // 1 / L² LAW"
                    headline="8 BRACED BAYS MULTIPLY STRENGTH 64×"
                    drawingNumber="BPE-30-19"
                  >
                    <GuyWireEulerCatenarySim mode="euler_buckling" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 03: Staged Euler Quadratic Buckling Gain Chart */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_antenna_grid_stagger",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_07_steel_antenna_grid.mp4"
                    imageSrc="media/ep30/broll_07_steel_antenna_grid_poster.jpg"
                    fieldStamp="SLENDER STEEL CHORDS · BRACED EVERY 75 m"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="UNBRACED SPAN"
                      value="75 m BAYS"
                      sublabel="600 m ÷ 8 BAYS -> 8² = 64× GAIN"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b03_euler_chart",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EULER COLUMN SCALING"
                    headline="EVERY GUY LEVEL SQUARES STABILITY"
                    drawingNumber="BPE-30-20"
                  >
                    <StagedBlueprintChart
                      title="CRITICAL BUCKLING LOAD MULTIPLIER vs GUYED BAYS"
                      maxValue={70}
                      calloutText="8² = 64× CAPACITY"
                      calloutFrame={22}
                      width={1320}
                      height={560}
                      series={[
                        {
                          name: "EULER BUCKLING CAPACITY",
                          color: V10_COLORS.brass,
                          revealStartFrame: 4,
                          points: [
                            { label: "1 BAY (600 m)", value: 1, displayValue: "1×" },
                            { label: "2 BAYS (300 m)", value: 4, displayValue: "4×" },
                            { label: "4 BAYS (150 m)", value: 16, displayValue: "16×" },
                            { label: "8 BAYS (75 m)", value: 64, displayValue: "64×" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b03_euler_sim_reprise",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY SLENDER RODS SURVIVE"
                    headline="EACH GUY RING RESETS BUCKLING LENGTH"
                    drawingNumber="BPE-30-21"
                  >
                    <GuyWireEulerCatenarySim mode="euler_buckling" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 04: Catenary Sag Thermal Shock Absorber (-30°C to +40°C) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_tall_tower_stagger",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_04_tall_tower_aerial.mp4"
                    imageSrc="media/ep30/broll_04_tall_tower_aerial_poster.jpg"
                    fieldStamp="MULTI-LEVEL GUY STATIONS · ELASTIC LATERAL SUPPORT"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CRITICAL GAIN"
                      value="64×"
                      sublabel="STOPS SLENDER COLUMN SNAP-THROUGH"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_catenary_sim",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NONLINEAR THERMAL SPRING"
                    headline="WHY GUY CABLES NEVER PULL DEAD STRAIGHT"
                    drawingNumber="BPE-30-22"
                  >
                    <GuyWireEulerCatenarySim mode="catenary_thermal" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b04_pylon_sky_stagger",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_08_steel_pylon_sky.mp4"
                    imageSrc="media/ep30/broll_08_steel_pylon_sky_poster.jpg"
                    fieldStamp="NATURAL CATENARY CURVE · BUILT-IN COIL SPRING"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PRAIRIE CLIMATE"
                      value="−30°C to +40°C"
                      sublabel="CURVED SAG ABSORBS THERMAL SHRINK"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_splitflaps",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SPIDERWEB SPECIFICATIONS"
                    headline="SYMMETRY, EULER GAIN & THERMAL FLEX"
                    drawingNumber="BPE-30-23"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 44, padding: "18px 36px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep30/cutout_johnny_ball.png")} style={{ width: 280, height: 170, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            3-LANE SYMMETRICAL GUY WEB // 800 m FOOTPRINT
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05 }}>
                            CATENARY DRAPE TURNS STEEL WIRES INTO THERMAL SPRINGS
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
                        <BlueprintSplitFlap label="GUY LANES" fromValue="000°" toValue="120°" accent="brass" flipFrame={4} width={440} fontSize={58} />
                        <BlueprintSplitFlap label="EULER GAIN" fromValue="1×" toValue="64×" accent="brass" flipFrame={8} width={440} fontSize={58} />
                        <BlueprintSplitFlap label="TEMP SWING" fromValue="0°C" toValue="70°C" accent="crimson" flipFrame={12} width={440} fontSize={58} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Bridge to Ice Galloping & 1991 Warsaw Twist */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b05_catenary_reprise",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BUILT-IN SPRING"
                    headline="SAG PROTECTS ANCHORS & CERAMIC PIN"
                    drawingNumber="BPE-30-24"
                  >
                    <GuyWireEulerCatenarySim mode="catenary_thermal" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_compare_summary",
                startFrame: g4[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="TENSION BALANCE"
                    headline="TAUT GUITAR STRING vs CATENARY SPRING"
                    drawingNumber="BPE-30-24B"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "ZERO-SAG WIRE",
                      title: "WINTER THERMAL SPIKE",
                      statBadge: "ANCHOR YIELD",
                      debunked: true,
                      accent: "crimson",
                      body: "Dead-straight steel wires have zero slack to give when −30°C blizzards shrink cables by centimeters.",
                    }}
                    rightCard={{
                      eyebrow: "CATENARY PROFILE",
                      title: "SELF-DAMPED CURVE",
                      statBadge: "ELASTIC BUFFER",
                      accent: "brass",
                      body: "Gentle parabolic drape straightens smoothly in winter frost without overloading buried anchors or base pin.",
                    }}
                    cutoutSrc="media/ep30/cutout_stockbridge_damper.png"
                    cutoutWidth={330}
                    cutoutHeight={210}
                  />
                ),
              },
              {
                id: "ch04_b05_bridge_ch05",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT: CHAPTER 05 // HIDDEN KILLERS"
                    headline="ICE AIRFOILS & THE 1991 WARSAW TWIST"
                    drawingNumber="BPE-30-25"
                  >
                    <GuyWireEulerCatenarySim mode="euler_buckling" />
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
