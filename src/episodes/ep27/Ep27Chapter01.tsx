import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  SplitCompareReveal,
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
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildWeightedGrid, getEp27Chapter } from "./ep27Data";
import { EP27_SPECIMEN_STAGES, renderEp27SpecimenSvg } from "./Ep27Specimen";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep27Chapter01: React.FC = () => {
  const ch = getEp27Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beats: [14.6, 14.8, 9.7, 22.97, 12.73, 6.37] -> 4+4+2+4+2+1 = 17 shots (8 cuts in 0-30s, 6 first-use B-roll!)
  const g0 = buildWeightedGrid(seqDur[0], [3.6, 3.6, 3.7, 3.7]);
  const g1 = buildWeightedGrid(seqDur[1], [3.7, 3.7, 3.7, 3.7]);
  const g2 = buildWeightedGrid(seqDur[2], [4.8, 4.9]);
  const g3 = buildWeightedGrid(seqDur[3], [5.8, 5.7, 5.8, 5.7]);
  const g4 = buildWeightedGrid(seqDur[4], [6.3, 6.4]);
  const g5 = buildWeightedGrid(seqDur[5], [6.4]);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 34, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: SplitCompareReveal Daylight Cold Open (Cycle-5 Step 4) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_split_open",
                startFrame: g0[0],
                render: () => (
                  <SplitCompareReveal
                    leftVideoSrc="media/ep27/broll_01_landfill_compactor.mp4"
                    leftImageSrc="media/ep27/broll_01_landfill_compactor_poster.jpg"
                    rightImageSrc="media/ep27/plate_liner_cell.jpg"
                    leftTag="100 m WASTE MOUNTAIN"
                    rightTag="2 mm HDPE SEALED VAULT"
                    headline="WHAT LIES UNDER A MODERN LANDFILL"
                  />
                ),
              },
              {
                id: "ch01_garbage_truck_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_03_garbage_truck.mp4"
                    imageSrc="media/ep27/broll_03_garbage_truck_poster.jpg"
                    fieldStamp="MUNICIPAL COLLECTION · EVERY WEEK"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE HIDDEN BARRIER"
                      value="2 mm HDPE"
                      sublabel="STOPS 30 STORIES OF WET WASTE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={78}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_clean_river_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_12_clean_gravel_river.mp4"
                    imageSrc="media/ep27/broll_12_clean_gravel_river_poster.jpg"
                    fieldStamp="DRINKING AQUIFER · DIRECTLY BELOW"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep27/cutout_wedge_welder.png"
                      position="bottom-right"
                      label="FUSION-WELDED FLOOR"
                      sublabel="GUARDS MUNICIPAL TAP WATER"
                      accent="brass"
                      startFrame={4}
                      durationFrames={82}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_specimen_stage0",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-27"
                    specimenName="100 m SANITARY LANDFILL CONTAINMENT STACK"
                    stages={EP27_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.22}
                    renderSpecimenSvg={renderEp27SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 1960s Unlined Dumps vs Engineered Federal Containment */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_wide_dump_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_02_landfill_wide_dump.mp4"
                    imageSrc="media/ep27/broll_02_landfill_wide_dump_poster.jpg"
                    fieldStamp="PRE-1991 OPEN DUMPS · RAW SOIL PITS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="UNLINED GRAVEL PITS"
                      value="ZERO SEAL"
                      sublabel="RAIN WASHED TOXINS INTO WELLS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={82}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_emissions_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_15_methane_blue_flame.mp4"
                    imageSrc="media/ep27/broll_15_methane_blue_flame_poster.jpg"
                    fieldStamp="LEGACY POLLUTION · UNTREATED PLUMES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="GROUNDWATER RISK"
                      value="1991 LAW"
                      sublabel="EPA SUBTITLE D MANDATED VAULTS"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={82}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_era_versus",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="REGULATORY WATERSHED"
                    headline="1960s DIRT PITS VS MODERN VAULTS"
                    drawingNumber="BPE-27-01"
                    tone="lit-drafting"
                    cutoutSrc="media/ep27/cutout_perforated_pipe.png"
                    connectorLabel="1991"
                    leftCard={{
                      eyebrow: "UNLINED DUMP",
                      title: "OPEN GRAVEL PIT",
                      statBadge: "LEAKING",
                      accent: "crimson",
                      debunked: true,
                      body: "Rain seeped through raw waste directly into neighborhood drinking wells.",
                    }}
                    rightCard={{
                      eyebrow: "EPA 40 CFR 258",
                      title: "ENGINEERED VESSEL",
                      statBadge: "SEALED",
                      accent: "brass",
                      body: "Multi-layer clay, welded HDPE, gravel drains, and gas wells isolate waste.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_green_park_broll",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_18_green_park_aerial.mp4"
                    imageSrc="media/ep27/broll_18_green_park_aerial_poster.jpg"
                    fieldStamp="MODERN SANITARY LANDFILL · CAPPED TERRAIN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BENEATH THE TURF"
                      value="40 CFR 258"
                      sublabel="STRICT FEDERAL CONTAINMENT VESSEL"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={82}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Modern Containment Vessel Paradox */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_plate_cell_overview",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep27/plate_liner_cell.jpg"
                    fieldStamp="ENGINEERED CELL BASIN · PRE-LOADING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="EXCAVATED FOOTPRINT"
                      value="40 FIELDS"
                      sublabel="SCULPTED EARTHEN AMPHITHEATER"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={105}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_splitflap_1991",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="EPA SUBTITLE D STANDARD"
                    headline="BUILT LIKE A CHEMICAL CONTAINMENT TANK"
                    drawingNumber="BPE-27-02"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="0.0 mm"
                        toValue="2.0 mm"
                        label="MINIMUM COMPOSITE HDPE ARMOR SHEET"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={18}
                        width={540}
                        fontSize={74}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_wedge_welder.png")}
                        style={{ width: 320, height: 260, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Scale — 40 Football Fields & 2 mm Plastic vs 100 m Waste */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_scale_bar",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="IMPOSSIBLE ASPECT RATIO"
                    headline="2 mm PLASTIC UNDER A 100 m MOUNTAIN"
                    drawingNumber="BPE-27-03"
                    tone="deep-lab"
                  >
                    <BlueprintBarChart
                      title="VERTICAL CONTAINMENT STACK RATIO (mm LOG SCALE)"
                      subtitle="50,000 : 1 HEIGHT-TO-MEMBRANE THICKNESS RATIO"
                      maxValue={5.2}
                      width={1320}
                      height={540}
                      rows={[
                        { label: "HDPE GEOMEMBRANE (80 mil)", value: 0.3, displayValue: "2 mm (2 CARDS)", tone: "brass" },
                        { label: "GRAVEL LEACHATE BLANKET", value: 2.48, displayValue: "300 mm (30 cm)", tone: "cyan" },
                        { label: "COMPACTED CLAY FLOOR", value: 2.78, displayValue: "600 mm (60 cm)", tone: "cyan" },
                        { label: "BURIED MUNICIPAL WASTE", value: 5.0, displayValue: "100,000 mm (100 m)", tone: "crimson" },
                      ]}
                      startFrame={3}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_credit_card_compare",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="TACTILE THICKNESS SCALE"
                    headline="THINNER THAN TWO STACKED CREDIT CARDS"
                    drawingNumber="BPE-27-04"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="THE MEMBRANE"
                        title="2 mm TEXTURED HDPE"
                        statBadge="80 mil"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep27/cutout_wedge_welder.png")} style={{ width: 150, height: 120, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Continuous black polymer armor hot-wedge welded across 40 football fields.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="THE OVERBURDEN"
                        title="100 m WET GARBAGE"
                        statBadge="900 kg/m³"
                        accent="crimson"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep27/cutout_perforated_pipe.png")} style={{ width: 150, height: 120, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Crushing steel, glass, and soaked waste weighing ~900 kPa at the base.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_overburden_splitflap",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="BASE CRUSHING PRESSURE"
                    headline="GENERATIONS OF OVERBURDEN LOAD"
                    drawingNumber="BPE-27-05"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="0 m"
                        toValue="100 m"
                        label="COMPACTED WASTE HEIGHT ABOVE ONE 2 mm SHEET"
                        accent="crimson"
                        flipFrame={5}
                        flipDuration={18}
                        width={540}
                        fontSize={74}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_perforated_pipe.png")}
                        style={{ width: 320, height: 240, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_liner_plate_zoom",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep27/plate_liner_cell.jpg"
                    fieldStamp="TEXTURED HDPE LINER · PARALLEL WELD SEAMS"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep27/cutout_wedge_welder.png"
                      position="bottom-left"
                      label="HOT-WEDGE WELDER"
                      sublabel="SEALS EVERY OVERLAP AIRTIGHT"
                      accent="brass"
                      startFrame={5}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Stakes — Impossible Bet Against Gravity & Sharp Stones */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_stakes_versus",
                startFrame: g4[0],
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="THE ENGINEERING CONTRADICTION"
                    headline="FLEXIBLE FILM VS JAGGED DEBRIS"
                    drawingNumber="BPE-27-06"
                    tone="lit-drafting"
                    cutoutSrc="media/ep27/cutout_wedge_welder.png"
                    connectorLabel="50,000:1"
                    leftCard={{
                      eyebrow: "THE THREAT",
                      title: "SHARP STEEL & GLASS",
                      statBadge: "PUNCTURE",
                      accent: "crimson",
                      body: "Crushing loads capable of flattening a truck press debris straight downward.",
                    }}
                    rightCard={{
                      eyebrow: "THE MANDATE",
                      title: "DECADES WATERTIGHT",
                      statBadge: "0.3 L/day",
                      accent: "brass",
                      body: "Must keep toxic runoff isolated above clean drinking aquifers for generations.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_stakes_specimen_preview",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="KEY QUESTION"
                    headline="WHY DOESN'T ONE ROCK RUIN THE FLOOR?"
                    drawingNumber="BPE-27-07"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="3,000 L"
                        toValue="0.3 L"
                        label="DAILY SEEPAGE COLLAPSE WITH COMPOSITE CLAY"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={20}
                        width={540}
                        fontSize={72}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_wellhead.png")}
                        style={{ width: 220, height: 320, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: Bridge to Ch02 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_bridge_cards",
                startFrame: g5[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NEXT · CHAPTER 02"
                    headline="HOW PLASTIC + CLAY REFUSES TO LEAK"
                    drawingNumber="BPE-27-08"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="LAYER 1"
                        title="60 cm COMPACTED CLAY"
                        statBadge="10⁻⁷ cm/s"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep27/cutout_perforated_pipe.png")} style={{ width: 145, height: 115, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Kneaded dense until water takes nearly 20 years to cross one bed.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="LAYER 2"
                        title="2 mm WELDED HDPE"
                        statBadge="10,000× CUT"
                        accent="brass"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep27/cutout_wedge_welder.png")} style={{ width: 145, height: 115, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Pressed tight against clay so punctures cannot spread laterally.</p>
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
