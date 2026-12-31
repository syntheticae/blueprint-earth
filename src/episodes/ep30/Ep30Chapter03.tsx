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
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp30Chapter } from "./ep30Data";
import { PorcelainBasePivotCad3D } from "./Ep30Cad3D";
import { PorcelainCompressionRfSim } from "./Ep30Sims";
import { EP30_SPECIMEN_STAGES, renderEp30SpecimenSvg } from "./Ep30Specimen";

const TRANS = 16;

export const Ep30Chapter03: React.FC = () => {
  const ch = getEp30Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 3+4+3+3+2 = 15 shots (6 B-roll: 12,13,14,17 first-use + 01,02 2nd-use staggered; 0 overlap with Ch02!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 2);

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
          { file: "audio/sfx/voltage_hum.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 45, volume: 0.12 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[0], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Warsaw 646 m 420 t + 330 t = 750 t on White Porcelain */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_warsaw_field_plate",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep30/plate_03_warsaw_field.jpg"
                    fieldStamp="KONSTANTYNÓW, POLAND · 646 m WARSAW RADIO MAST"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DEAD CALM LOAD"
                      value="750 t"
                      sublabel="420 t STEEL + 330 t GUY PULL"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_red_tower_cables_broll",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_12_red_tower_cables.mp4"
                    imageSrc="media/ep30/broll_12_red_tower_cables_poster.jpg"
                    fieldStamp="STEEP GUY CABLES ADD +330 t DOWNWARD FORCE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="750 t ON CERAMIC"
                      sublabel="420 t TOWER + 330 t CABLE PULL"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep30/cutout_ceramic_pin.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_compression_sim",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MATERIAL PARADOX"
                    headline="BRITTLE IN TENSION, TITAN IN COMPRESSION"
                    drawingNumber="BPE-30-15"
                  >
                    <PorcelainCompressionRfSim mode="compression_triaxial" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: Tension vs Pure Compression Versus + Live 3D CAD Insulator */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_wire_pulley_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_13_steel_wire_pulley.mp4"
                    imageSrc="media/ep30/broll_13_steel_wire_pulley_poster.jpg"
                    fieldStamp="PRE-TENSIONED STEEL STRANDS · CONSTANT AXIAL CLAMP"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PORCELAIN RATING"
                      value="500 MPa"
                      sublabel="2× A36 STEEL · 12.5× CONCRETE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_versus_ceramic",
                startFrame: g1[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHY CERAMIC DOESN'T SHATTER"
                    headline="40 MPa TENSION vs 500 MPa COMPRESSION"
                    drawingNumber="BPE-30-16"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "DROPPED COFFEE MUG",
                      title: "40 MPa TENSION",
                      statBadge: "SHATTERS FAST",
                      debunked: true,
                      accent: "crimson",
                      body: "Bending or pulling opens microscopic surface cracks instantly across brittle crystal bonds.",
                    }}
                    rightCard={{
                      eyebrow: "GLAZED ALUMINA BASE CONE",
                      title: "500 MPa COMPRESSION",
                      statBadge: "2× STEEL YIELD",
                      accent: "brass",
                      body: "Pin hinge deletes bending so every crystal grain squeezes tightly shut under 750 t load.",
                    }}
                    cutoutSrc="media/ep30/cutout_ceramic_pin.png"
                    cutoutWidth={330}
                    cutoutHeight={300}
                  />
                ),
              },
              {
                id: "ch03_b02_cad_insulator",
                startFrame: g1[2],
                render: () => <PorcelainBasePivotCad3D focus="insulator" />,
              },
              {
                id: "ch03_b02_rf_truss_broll",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_14_rf_truss_field.mp4"
                    imageSrc="media/ep30/broll_14_rf_truss_field_poster.jpg"
                    fieldStamp="LIVE HIGH-POWER RF BROADCAST ANTENNA STRUCTURE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WARSAW AM POWER"
                      value="2 MW"
                      sublabel="225 kHz LONGWAVE · 120 kV LIVE"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 03: Live 120 kV RF Isolation + Austin Ring Transformer */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03_rf_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ELECTROMAGNETIC ISOLATION"
                    headline="THE ENTIRE 646 m TOWER IS LIVE"
                    drawingNumber="BPE-30-17"
                  >
                    <PorcelainCompressionRfSim mode="rf_isolation" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b03_austin_ring_plate",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep30/plate_02_base_pivot_macro.jpg"
                    fieldStamp="RIBBED BASE INSULATOR · AIR-GAP AUSTIN RING TRANSFORMER"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="AIR-GAP POWER"
                      value="AUSTIN RING"
                      sublabel="FEEDS BEACONS ACROSS EMPTY AIR"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03_crane_steel_broll",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_17_lattice_crane_sky.mp4"
                    imageSrc="media/ep30/broll_17_lattice_crane_sky_poster.jpg"
                    fieldStamp="FLOATING STEEL RADIATOR · ISOLATED FROM EARTH"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="INTERLOCKING EGGS"
                      sublabel="CERAMIC STRAIN BALLS IN COMPRESSION"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep30/cutout_johnny_ball.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 04: Interlocking Johnny-Ball Guy Insulator + SpecimenSpine Stage 1 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_johnny_ball_compare",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="FAIL-SAFE GUY ISOLATION"
                    headline="WHY GUY INSULATORS CAN'T DROP CABLES"
                    drawingNumber="BPE-30-17B"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "JOHNNY-BALL CERAMIC",
                      title: "INTERLOCKING LOOPS",
                      statBadge: "FAIL-SAFE",
                      accent: "brass",
                      body: "Steel cable loops thread perpendicularly through ribbed porcelain so tension squeezes the ceramic in compression.",
                    }}
                    rightCard={{
                      eyebrow: "AUSTIN RING TRANSFORMER",
                      title: "AIR-GAP BEACON FEED",
                      statBadge: "0 DIRECT WIRES",
                      accent: "brass",
                      body: "Interlocking magnetic rings jump 60 Hz lighting power across open air without grounding 120 kV RF broadcast energy.",
                    }}
                    cutoutSrc="media/ep30/cutout_johnny_ball.png"
                    cutoutWidth={340}
                    cutoutHeight={230}
                    connectorLabel="+"
                  />
                ),
              },
              {
                id: "ch03_b04_staggered_mast_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_01_red_white_mast.mp4"
                    imageSrc="media/ep30/broll_01_red_white_mast_poster.jpg"
                    fieldStamp="RED AVIATION BEACONS · FED ACROSS AIR GAP"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CORONA PROTECTION"
                      value="BRASS RING"
                      sublabel="STOPS 120 kV RAIN ARC-OVER"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_specimen_s1",
                startFrame: g3[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-30"
                    specimenName="600 m GUYED MAST ANATOMY"
                    stages={EP30_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.52}
                    renderSpecimenSvg={renderEp30SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: SplitFlap Summary + Staggered Lattice B-Roll */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05_splitflaps",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CERAMIC ENGINEERING SUMMARY"
                    headline="STRONGER THAN STEEL, INSULATED AT 120 kV"
                    drawingNumber="BPE-30-18"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 44, padding: "18px 36px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep30/cutout_ceramic_pin.png")} style={{ width: 250, height: 250, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            WARSAW 646 m SERIES-FED AM RADIATOR // BASE SPEC
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05, marginBottom: 8 }}>
                            PURE COMPRESSION + AIR-GAP 120 kV ISOLATION
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: "#E2E8F0", lineHeight: 1.35 }}>
                            Alumina porcelain (Al₂O₃) beats structural steel 2-to-1 in compression while isolating 2 MW broadcast power from earth.
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
                        <BlueprintSplitFlap label="TOTAL LOAD" fromValue="420 t" toValue="750 t" accent="brass" flipFrame={4} width={440} fontSize={58} />
                        <BlueprintSplitFlap label="ALUMINA COMP." fromValue="250 MPa" toValue="500 MPa" accent="brass" flipFrame={8} width={440} fontSize={58} />
                        <BlueprintSplitFlap label="RF VOLTAGE" fromValue="0 kV" toValue="120 kV" accent="crimson" flipFrame={12} width={440} fontSize={58} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_staggered_lattice_broll",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_02_lattice_interior.mp4"
                    imageSrc="media/ep30/broll_02_lattice_interior_poster.jpg"
                    fieldStamp="NEXT: THE 120° STEEL SPIDERWEB HOLDING IT UP"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CHAPTER 04"
                      value="120° WEB"
                      sublabel="15–27 PRE-TENSIONED GUY CABLES"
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
      </TransitionSeries>
    </AbsoluteFill>
  );
};
