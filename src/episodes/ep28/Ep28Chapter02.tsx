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
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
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
import { buildShotGrid, getEp28Chapter } from "./ep28Data";
import { SubmarinePressureHullCad3D } from "./Ep28Cad3D";
import { HullBucklingPressureSim } from "./Ep28Sims";
import { EP28_SPECIMEN_STAGES, renderEp28SpecimenSvg } from "./Ep28Specimen";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep28Chapter02: React.FC = () => {
  const ch = getEp28Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 4+4+4+3+3 = 18 shots (<= 6.62s each; 6 first-use B-roll: 05, 06, 07, 08, 11, 12; ZERO Ch01 overlap!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 34, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 300 Tons on Every Square Meter (Hydrostatic Depth Curve + 200 Cars Analogy) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_deep_bubbles_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_12_underwater_bubbles.mp4"
                    imageSrc="media/ep28/broll_12_underwater_bubbles_poster.jpg"
                    fieldStamp="HYDROSTATIC COLUMN · +100 kPa EVERY 10 m"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="300 m PATROL LOAD"
                      value="3.0 MPa"
                      sublabel="300 METRIC TONS PER SQUARE METER"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_pressure_depth_chart",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HYDROSTATIC LOAD GRADIENT"
                    headline="EVERY 10 m ADDS 10 TONS PER SQUARE METER"
                    drawingNumber="BPE-28-07"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="EXTERNAL SEAWATER PRESSURE VS DIVING DEPTH (MPa)"
                      subtitle="AT 300 m DEPTH, LOAD REACHES 3.0 MPa (300 t/m² = 200 CARS ON ONE TABLE)"
                      maxValue={3.5}
                      width={1320}
                      height={540}
                      series={[
                        {
                          name: "HYDROSTATIC PRESSURE (MPa)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 4,
                          revealDurationFrames: 32,
                          points: [
                            { label: "0 m", value: 0.1, displayValue: "0.1 MPa" },
                            { label: "100 m", value: 1.1, displayValue: "1.1 MPa" },
                            { label: "200 m", value: 2.1, displayValue: "2.1 MPa" },
                            { label: "300 m", value: 3.1, displayValue: "3.1 MPa" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_cars_table_flap",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="HUMAN-SCALE CRUSH ANALOGY"
                    headline="200 FAMILY CARS ON ONE KITCHEN TABLE"
                    drawingNumber="BPE-28-08"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="10 t/m²"
                        toValue="300 t/m²"
                        label="EXTERNAL WATER SQUEEZE AT 300 m DEPTH"
                        accent="crimson"
                        flipFrame={5}
                        flipDuration={18}
                        width={540}
                        fontSize={72}
                      />
                      <Img
                        src={staticFile("media/ep28/cutout_03_hull_ring.png")}
                        style={{ width: 270, height: 270, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_specimen_stage0",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-28"
                    specimenName="170 m STEALTH SUBMARINE · PRESSURE HULL"
                    stages={EP28_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.42}
                    renderSpecimenSvg={renderEp28SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Elastic Lobar Buckling Trap (~1/3 Yield Failure) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_buckling_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STRUCTURAL INSTABILITY"
                    headline="WHY PLAIN PIPES FOLD AT ONE-THIRD YIELD"
                    drawingNumber="BPE-28-09"
                    tone="deep-lab"
                  >
                    <HullBucklingPressureSim mode="unstiffened_buckle" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_shipyard_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_05_shipyard_harbor.mp4"
                    imageSrc="media/ep28/broll_05_shipyard_harbor_poster.jpg"
                    fieldStamp="NAVAL SHIPYARD CRANES · HEAVY HULL FABRICATION"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ELASTIC BUCKLING"
                      value="~33% LOAD"
                      sublabel="UNSTIFFENED TUBES COLLAPSE BEFORE YIELD"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_yield_vs_buckle_flap",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="GEOMETRIC INSTABILITY LIMIT"
                    headline="LONG CYLINDERS SNAP BEFORE STEEL BENDS"
                    drawingNumber="BPE-28-09B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="100% YIELD"
                        toValue="~33% SNAP"
                        label="UNSTIFFENED TUBE COLLAPSE THRESHOLD UNDER CRUSH"
                        accent="crimson"
                        flipFrame={5}
                        flipDuration={18}
                        width={560}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep28/cutout_03_hull_ring.png")}
                        style={{ width: 270, height: 270, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_plain_vs_ribbed_versus",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="PRESSURE VESSEL GEOMETRY"
                    headline="BRUTE THICKNESS VS RING-STIFFENED BAYS"
                    drawingNumber="BPE-28-10"
                    tone="lit-drafting"
                    cutoutSrc="media/ep28/cutout_03_hull_ring.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "UNSTIFFENED TUBE",
                      title: "SNAPS INTO 3 LOBES",
                      statBadge: "BUCKLES",
                      accent: "crimson",
                      debunked: true,
                      body: "Long unsupported steel walls collapse geometrically long before reaching yield stress.",
                    }}
                    rightCard={{
                      eyebrow: "RING-STIFFENED",
                      title: "SHORT ~1 m BAYS",
                      statBadge: "3.0 MPa",
                      accent: "brass",
                      body: "Welded internal circular T-frames break buckling length so the shell stays round.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Forged HY-80 / HY-100 Metallurgy (550-690 MPa Yield, Ductile in Cold Water) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_steel_welding_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_06_steel_welding_beam.mp4"
                    imageSrc="media/ep28/broll_06_steel_welding_beam_poster.jpg"
                    fieldStamp="QUENCHED & TEMPERED ALLOY · HY-80 / HY-100"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HY-100 YIELD STRENGTH"
                      value="690 MPa"
                      sublabel="Ni-Cr-Mo STEEL STAYS DUCTILE IN ICY SEA"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_alloy_yield_chart",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NAVAL ALLOY YIELD COMPARISON"
                    headline="HY-100 DELIVERS 2.8× MILD STEEL STRENGTH"
                    drawingNumber="BPE-28-10B"
                    tone="deep-lab"
                  >
                    <BlueprintBarChart
                      title="MINIMUM YIELD STRENGTH AT 4°C COLD SEAWATER (MPa)"
                      subtitle="NICKEL-CHROMIUM-MOLYBDENUM ALLOYS RESIST BRITTLE FRACTURE UNDER SHOCK"
                      maxValue={750}
                      width={1320}
                      height={540}
                      rows={[
                        { label: "STANDARD MILD SHIPYARD STEEL", value: 250, displayValue: "250 MPa", tone: "crimson" },
                        { label: "HY-80 SUBMARINE HULL STEEL", value: 550, displayValue: "550 MPa (80 ksi)", tone: "cyan" },
                        { label: "HY-100 DEEP-DIVE HULL STEEL", value: 690, displayValue: "690 MPa (100 ksi)", tone: "brass" },
                      ]}
                      startFrame={3}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_steel_grinding_broll",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_07_steel_grinding.mp4"
                    imageSrc="media/ep28/broll_07_steel_grinding_poster.jpg"
                    fieldStamp="TOUGHNESS TEST · RESISTING BRITTLE FRACTURE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep28/cutout_03_hull_ring.png"
                      position="bottom-right"
                      label="HY-80 TO HY-100"
                      sublabel="550 TO 690 MPa DUCTILE ALLOY"
                      accent="brass"
                      startFrame={4}
                      durationFrames={98}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_metallurgy_cards",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NAVAL PRESSURE HULL METALLURGY"
                    headline="HIGH STRENGTH THAT STAYS DUCTILE IN COLD"
                    drawingNumber="BPE-28-11"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="PROVEN WORKHORSE"
                        title="HY-80 Ni-Cr-Mo STEEL"
                        statBadge="550 MPa"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_03_hull_ring.png")} style={{ width: 132, height: 132, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Quenched-and-tempered alloy built to absorb underwater shock without cracking.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="DEEP-DIVING UPGRADE"
                        title="HY-100 ALLOY PLATE"
                        statBadge="690 MPa"
                        accent="brass"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_01_elastomer_mount.png")} style={{ width: 138, height: 118, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Higher yield ceiling keeps hull wall at 50 mm while holding 300 t/m² safely.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 50 mm Shell + Welded Internal T-Frame Rings (~1 m Spacing) + 3D CAD */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_hull_cad3d",
                startFrame: g3[0],
                render: () => <SubmarinePressureHullCad3D focus="hull" />,
              },
              {
                id: "ch02_cnc_ring_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_08_cnc_steel_ring.mp4"
                    imageSrc="media/ep28/broll_08_cnc_steel_ring_poster.jpg"
                    fieldStamp="CIRCULAR T-FRAME MACHINING · ~1 m SPACING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ROLLED HULL WALL"
                      value="50 mm"
                      sublabel="REINFORCED BY INTERNAL T-FRAME RINGS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_drydock_hull_plate",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep28/plate_02_hull_drydock.jpg"
                    fieldStamp="INTERNAL RING STIFFENERS · SHORT RIGID BAYS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RING SPACING"
                      value="~1.0 m"
                      sublabel="LOCKS CURVED STEEL AGAINST BUCKLING"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Elastic Hull Breathing (-15 mm Shrink Across 13 m Diameter) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_elastic_shrink_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ELASTIC COMPRESSION AT 300 m"
                    headline="THE 13 m STEEL TUBE SHRINKS 15 mm ON DIVES"
                    drawingNumber="BPE-28-12"
                    tone="deep-lab"
                  >
                    <HullBucklingPressureSim mode="elastic_shrink" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_gauge_test_broll",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_11_steel_gauge_test.mp4"
                    imageSrc="media/ep28/broll_11_steel_gauge_test_poster.jpg"
                    fieldStamp="PRECISION METALLURGY · ELASTIC TOLERANCE QA"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DEEP-DIVE DEFLECTION"
                      value="-15 mm"
                      sublabel="SPRINGS BACK CLEANLY ON ASCENT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_ring_stiffened_sim",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ROUND ONE CLEARED"
                    headline="INTACT HULL CREATES AN ACOUSTIC TRAP"
                    drawingNumber="BPE-28-13"
                    tone="cyanotype"
                  >
                    <HullBucklingPressureSim mode="ring_stiffened" />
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
