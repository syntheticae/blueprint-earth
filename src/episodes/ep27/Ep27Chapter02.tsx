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
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildWeightedGrid, getEp27Chapter } from "./ep27Data";
import { CompositeLinerCellCad3D } from "./Ep27Cad3D";
import { CompositeLinerBarrierSim } from "./Ep27Sims";
import { EP27_SPECIMEN_STAGES, renderEp27SpecimenSvg } from "./Ep27Specimen";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep27Chapter02: React.FC = () => {
  const ch = getEp27Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beats: [6.97, 12.6, 25.93, 19.43, 31.8, 4.3] -> 2+2+4+3+5+1 = 17 shots (6 first-use B-roll: 04,05,06,07,16,17!)
  const g0 = buildWeightedGrid(seqDur[0], [3.5, 3.5]);
  const g1 = buildWeightedGrid(seqDur[1], [6.2, 6.4]);
  const g2 = buildWeightedGrid(seqDur[2], [6.4, 6.5, 6.5, 6.5]);
  const g3 = buildWeightedGrid(seqDur[3], [6.4, 6.5, 6.5]);
  const g4 = buildWeightedGrid(seqDur[4], [6.3, 6.4, 6.4, 6.3, 6.4]);
  const g5 = buildWeightedGrid(seqDur[5], [4.3]);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 32, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Naive Idea — Why Engineers Rejected Concrete Slabs */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_excavator_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_06_excavator_foundation.mp4"
                    imageSrc="media/ep27/broll_06_excavator_foundation_poster.jpg"
                    fieldStamp="BASIN EXCAVATION · WHY NOT CONCRETE?"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE NAIVE FIX"
                      value="CONCRETE?"
                      sublabel="CRACKS UNDER UNEVEN SETTLEMENT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={78}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_concrete_versus",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="DIFFERENTIAL SETTLEMENT"
                    headline="WHY RIGID CONCRETE FAILS BELOW TRASH"
                    drawingNumber="BPE-27-09"
                    tone="lit-drafting"
                    cutoutSrc="media/ep27/cutout_wedge_welder.png"
                    connectorLabel="FLEX"
                    leftCard={{
                      eyebrow: "RIGID SLAB",
                      title: "REINFORCED CONCRETE",
                      statBadge: "CRACKS",
                      accent: "crimson",
                      debunked: true,
                      body: "Ground flexes unevenly under 100 m of waste, opening hairline leachate highways.",
                    }}
                    rightCard={{
                      eyebrow: "SUBTITLE D HYBRID",
                      title: "HDPE + CLAY LINER",
                      statBadge: "DUCTILE",
                      accent: "brass",
                      body: "Plastic elongates and clay self-heals as basin soil compresses over decades.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Physics of Settling Soil & Hairline Cracks */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_waste_mound_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_04_plastic_waste_mound.mp4"
                    imageSrc="media/ep27/broll_04_plastic_waste_mound_poster.jpg"
                    fieldStamp="UNEVEN OVERBURDEN · BASIN FLEXURE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DIFFERENTIAL LOAD"
                      value="100 m FLEX"
                      sublabel="HAIRLINE SPLITS BECOME EXPRESSWAYS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_quarry_clay_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_05_clay_quarry_pit.mp4"
                    imageSrc="media/ep27/broll_05_clay_quarry_pit_poster.jpg"
                    fieldStamp="BORROW CLAY QUARRY · LOW PERMEABILITY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="COMPACTED CLAY LIFT"
                      value="10⁻⁷ cm/s"
                      sublabel="1 BILLIONTH OF A METER PER SECOND"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={125}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Mechanism — 60 cm Clay + 2 mm HDPE + 3D CAD Cutaway */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_specimen_stage1",
                startFrame: g2[0],
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-27"
                    specimenName="COMPOSITE HDPE + CLAY FLOOR ASSEMBLY"
                    stages={EP27_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.34}
                    renderSpecimenSvg={renderEp27SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_clay_crawl_splitflap",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="DARCY PERMEABILITY VELOCITY"
                    headline="20 YEARS FOR ONE DROP TO CROSS CLAY"
                    drawingNumber="BPE-27-10"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="10⁻³ cm/s"
                        toValue="10⁻⁷ cm/s"
                        label="SHEEPSFOOT-KNEADED 60 cm CLAY BED"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={18}
                        width={540}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_perforated_pipe.png")}
                        style={{ width: 320, height: 220, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_liner_cell_cad3d",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => <CompositeLinerCellCad3D />,
              },
              {
                id: "ch02_site_crew_broll",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_07_industrial_welding.mp4"
                    imageSrc="media/ep27/broll_07_industrial_welding_poster.jpg"
                    fieldStamp="LINER INSTALLATION CREW · TEXTURED HDPE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep27/cutout_wedge_welder.png"
                      position="bottom-right"
                      label="2 mm POLYETHYLENE"
                      sublabel="ROLLED TIGHT OVER CLAY FLOOR"
                      accent="brass"
                      startFrame={5}
                      durationFrames={130}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Hot-Wedge Double Weld & Air-Channel Pressure Test */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_seam_weld_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NON-DESTRUCTIVE SEAM QA"
                    headline="DUAL FUSION TRACKS + AIR TEST CHANNEL"
                    drawingNumber="BPE-27-11"
                    tone="deep-lab"
                  >
                    <CompositeLinerBarrierSim mode="seam_weld_test" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_qa_engineers_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_16_power_substation.mp4"
                    imageSrc="media/ep27/broll_16_power_substation_poster.jpg"
                    fieldStamp="QUALITY ASSURANCE · 5-MIN PRESSURE HOLD"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="COMPRESSED AIR TEST"
                      value="200 kPa"
                      sublabel="ANY PRESSURE DROP PATCHED BEFORE USE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={130}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_welder_spec_cards",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="FIELD WELD PROTOCOL"
                    headline="EVERY SEAM PRESSURE-TESTED FOR 5 MIN"
                    drawingNumber="BPE-27-12"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="STEP 1 · FUSION"
                        title="HOT-WEDGE TRACKS"
                        statBadge="2 SEAMS"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep27/cutout_wedge_welder.png")} style={{ width: 150, height: 120, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Self-propelled rollers fuse overlapping HDPE sheets with a hollow center duct.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="STEP 2 · VERIFICATION"
                        title="AIR-CHANNEL GAUGE"
                        statBadge="5 MIN HOLD"
                        accent="brass"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep27/cutout_wellhead.png")} style={{ width: 105, height: 145, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Needle injection pressurizes the tunnel; zero drop certifies watertight weld.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Proof — Giroud & Bonaparte (1989) 10,000x Puncture Seepage Collapse */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_composite_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GIROUD & BONAPARTE (1989)"
                    headline="5 mm PUNCTURE: BARE VS COMPOSITE"
                    drawingNumber="BPE-27-13"
                    tone="deep-lab"
                  >
                    <CompositeLinerBarrierSim mode="composite_seal" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_lab_test_broll",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_17_lab_water_test.mp4"
                    imageSrc="media/ep27/broll_17_lab_water_test_poster.jpg"
                    fieldStamp="GEOTECHNICAL PERMEABILITY LAB"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="COMPOSITE CONTACT"
                      value="10,000× CUT"
                      sublabel="3,000 L/day -> 0.3 L/day (1 CUP)"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={130}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_giroud_source",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="GEOTEXTILES & GEOMEMBRANES · VOL. 8(2)"
                    dateLabel="J. P. GIROUD & R. BONAPARTE · 1989"
                    headline="COMPOSITE LINER LEAKAGE EQUATION"
                    quoteLines={[
                      "Intimate contact between a geomembrane and low-permeability clay",
                      "suppresses lateral transmissivity by four orders of magnitude.",
                    ]}
                    highlightPhrase="four orders of magnitude"
                    citation="GIROUD & BONAPARTE (1989) · EPA SUBTITLE D BASIS"
                    pointerLabel="10,000× LEAK CUT"
                    companionStickerSrc="media/ep27/cutout_wedge_welder.png"
                  />
                ),
              },
              {
                id: "ch02_leakage_barchart",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="5 mm PUNCTURE UNDER 30 cm HEAD"
                    headline="DAILY SEEPAGE RATE (LOG10 L/day)"
                    drawingNumber="BPE-27-14"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="LEAKAGE THROUGH ONE 5 mm HOLE (LOG10 LITERS / DAY)"
                      subtitle="PAIRED HDPE + CLAY OUTPERFORMS EITHER LAYER BY ORDERS OF MAGNITUDE"
                      maxValue={4.0}
                      width={1320}
                      height={540}
                      rows={[
                        { label: "BARE 2 mm HDPE OVER GRAVEL", value: 3.48, displayValue: "~3,000 L/day", tone: "crimson" },
                        { label: "BARE 60 cm CLAY (1 ha AREA)", value: 2.0, displayValue: "~100 L/day", tone: "brass" },
                        { label: "COMPOSITE HDPE + CLAY BOND", value: 0.25, displayValue: "~0.3 L/day (10,000×)", tone: "cyan" },
                      ]}
                      startFrame={3}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_witness_splitflap",
                startFrame: g4[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="DOUBLE-LINER REDUNDANCY"
                    headline="WITNESS LAYER CATCHES STRAY DROPS"
                    drawingNumber="BPE-27-15"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="3,000 L/d"
                        toValue="0.3 L/d"
                        label="BARELY ONE COFFEE CUP PER DAY"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={18}
                        width={540}
                        fontSize={72}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_perforated_pipe.png")}
                        style={{ width: 320, height: 220, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: Bridge to Ch03 Leachate Head */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_bridge_head",
                startFrame: g5[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NEXT · CHAPTER 03"
                    headline="WHY STANDING LIQUID BREAKS LINERS"
                    drawingNumber="BPE-27-16"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="3.0 m"
                        toValue="30 cm"
                        label="FEDERAL MAXIMUM LEACHATE HEAD DEPTH"
                        accent="crimson"
                        flipFrame={4}
                        flipDuration={16}
                        width={540}
                        fontSize={74}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_perforated_pipe.png")}
                        style={{ width: 320, height: 220, objectFit: "contain" }}
                      />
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
