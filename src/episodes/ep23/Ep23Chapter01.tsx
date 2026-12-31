import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  BlueprintUnfoldStage,
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintBarChart,
  BlueprintCompareBeat,
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollMarkerHighlight,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp23Chapter } from "./ep23Data";
import { VenicePileRaftCad3D } from "./Ep23Cad3D";
import { EP23_SPECIMEN_STAGES, renderEp23SpecimenSvg } from "./Ep23Specimen";

const TRANS = 16;

export const Ep23Chapter01: React.FC = () => {
  const ch = getEp23Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [22.53, 10.73, 11.17, 15.33, 26.33]s -> 17 shots; 7 live B-roll (41.2%), 1 plate, 9 World 1!
  const g0 = buildShotGrid(seqDur[0], 5); // ~4.6s each (broll_01, broll_13, broll_03 all <= 5.5s!)
  const g1 = buildShotGrid(seqDur[1], 3); // ~3.7s each (broll_02 fits cleanly; 7 cuts in 0-30s!)
  const g2 = buildShotGrid(seqDur[2], 2); // ~5.7s each (1 static plate + W1 compare)
  const g3Broll0End = 165; // exact 5.50s (<= 5.8s cap for 6.3s broll_05)
  const g3Broll2Start = Math.max(g3Broll0End + 120, seqDur[3] - 120); // exact 120f = 4.00s for 2nd-use broll_12 (startFromSec={1.8})
  const g4BrollEnd = 174; // exact 5.80s (<= 5.8s cap for 6.3s broll_08)
  const g4Rem = Math.max(240, seqDur[4] - g4BrollEnd);
  const g4Shot2 = g4BrollEnd + Math.round(g4Rem / 3);
  const g4Shot3 = g4BrollEnd + Math.round((g4Rem * 2) / 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/blueprint_unfold.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 32, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3Broll0End, durationFrames: 38, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: BlueprintUnfoldStage Daylight Cold Open + Canal Post vs Buried Palace Paradox */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_blueprint_unfold_open",
                startFrame: g0[0],
                render: () => (
                  <BlueprintUnfoldStage
                    videoSrc="media/ep23/broll_01.mp4"
                    imageSrc="media/ep23/broll_01_poster.jpg"
                    lightingMode="daylight"
                    code="SPECIMEN VEN-0421 // 118 LAGOON ISLANDS"
                    headline="10 MILLION LOGS UNDER VENICE"
                    subline="CANAL POSTS ROT IN 24 MONTHS • PALACES STAND FOR CENTURIES"
                    schematicPath="M 960 220 L 1660 220 L 1660 320 L 960 320 Z"
                    schematicPaths={[
                      "M 960 220 L 1660 220 L 1660 320 L 960 320 Z",
                      "M 1010 320 L 1010 860 M 1130 320 L 1130 860 M 1250 320 L 1250 860 M 1370 320 L 1370 860 M 1490 320 L 1490 860 M 1610 320 L 1610 860",
                    ]}
                  />
                ),
              },
              {
                id: "ch01_mooring_posts_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_13.mp4"
                    imageSrc="media/ep23/broll_13_poster.jpg"
                    fieldStamp="SUNLIT VENETIAN CANAL • EXPOSED OAK BOAT POSTS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="OPEN SALTWATER DECAY"
                      value="18–24 MO"
                      sublabel="MARINE SHIPWORMS CHEW EXPOSED OAK HOLLOW"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_open_vs_buried_versus",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="SAME LAGOON · OPPOSITE FATES"
                    headline="WHY POSTS ROT WHILE PALACES STAND"
                    drawingNumber="CMP 23-01A"
                    tone="lit-drafting"
                    cutoutSrc="media/ep23/cutout_02_shipworm_wood_specimen.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "OPEN CANAL POST",
                      title: "HOLLOW IN 18–24 MO",
                      statBadge: "O2 > 6 mg/L",
                      accent: "crimson",
                      debunked: true,
                      body: "Sunlit oxygenated saltwater lets marine shipworms and fungi destroy fresh timber.",
                    }}
                    rightCard={{
                      eyebrow: "BURIED PALAZZO LOGS",
                      title: "600+ YEARS STANDING",
                      statBadge: "O2 < 0.2 mg/L",
                      accent: "brass",
                      body: "Inches away beneath stone walls, buried timber carries marble churches for centuries.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_palazzo_waterline_broll",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_03.mp4"
                    imageSrc="media/ep23/broll_03_poster.jpg"
                    fieldStamp="PALAZZO WATERLINE • ISTRIAN STONE OVER BURIED WOOD"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={1100}
                      y={530}
                      width={520}
                      height={180}
                      label="ISTRIAN STONE BELT"
                      color={V10_COLORS.brass}
                      startFrame={6}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_specimen_stage0",
                startFrame: g0[4],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-23"
                    specimenName="VENICE LAGOON TIMBER FOUNDATION"
                    stages={EP23_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.22}
                    renderSpecimenSvg={renderEp23SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: 118 Muddy Lagoon Islands & 10,000,000 Wooden Piles Scale Reveal */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_grand_canal_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_02.mp4"
                    imageSrc="media/ep23/broll_02_poster.jpg"
                    fieldStamp="GRAND CANAL • 118 MUDDY LAGOON ISLANDS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NOT A FLOATING CITY"
                      value="118 ISLANDS"
                      sublabel="PINNED STRAIGHT INTO SOFT SWAMP SILT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={82}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_ten_million_splitflap",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 23-01"
                    eyebrow="THE UNDERWATER FOREST"
                    headline="10 MILLION LOGS UNDER ONE CITY"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 46, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="WOOD LOGS HOLDING UP VENICE"
                        fromValue="00,000,000"
                        toValue="10,000,000"
                        flipFrame={12}
                        flipDuration={14}
                        accent="brass"
                        width={600}
                        fontSize={86}
                      />
                      <Img
                        src={staticFile("media/ep23/cutout_01_alder_pile_specimen.png")}
                        style={{ width: 290, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_venice_scale_barchart",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 23-01"
                    eyebrow="VENICE FOUNDATION SCALE"
                    headline="AN EMPIRE PINNED TO SWAMP SILT"
                  >
                    <BlueprintBarChart
                      title="VENICE LAGOON GEOTECHNICAL SCALE"
                      subtitle="HISTORIC ISLAND NETWORK & PACKED TIMBER FOUNDATION DENSITY"
                      rowStaggerFrames={10}
                      barDurationFrames={18}
                      width={1160}
                      height={490}
                      rows={[
                        { label: "LAGOON ISLANDS PINNED", value: 38, displayValue: "118 ISLANDS", tone: "cyan", unitNote: "SHALLOW BASIN" },
                        { label: "TYPICAL PILE PACKING", value: 66, displayValue: "9 LOGS / m²", tone: "brass", unitNote: "OUTSIDE-IN RINGS" },
                        { label: "CITYWIDE TIMBER PILES", value: 100, displayValue: "~10,000,000 LOGS", tone: "crimson", unitNote: "CARRYING STONE" },
                      ]}
                      maxValue={106}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Naive Failure — Direct Brick Palazzo on Soft Coastal Mud */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_waterline_plate",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep23/plate_01_venice_waterline.jpg"
                    fieldStamp="WATERLINE MASONRY • DIRECT WEIGHT ON WET COASTAL MUD"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STACKED STRAIGHT ON SILT"
                      value="< 1 SEASON"
                      sublabel="SOFT CLAY OOZES SIDEWAYS · WALLS SPLIT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={6}
                      durationFrames={115}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_naive_failure_compare",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="DIRECT FOOTING FAILURE"
                    headline="WHY BRICK FAILS IN ONE SEASON"
                    drawingNumber="CMP 23-01B"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard
                        eyebrow="NAIVE DIRECT FOOTING"
                        title="BRICK STRAIGHT ON MUD"
                        statBadge="SPLITS & TILTS"
                        accent="crimson"
                        debunked
                        width={450}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Soft clay oozes sideways under weight, walls crack diagonally, and stairs tilt into the tide.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep23/cutout_01_alder_pile_specimen.png")}
                        style={{ width: 250, height: 240, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="VENETIAN TIMBER MATRIX"
                        title="COMPACTED SILT RAFT"
                        statBadge="600+ YR LOCK"
                        accent="brass"
                        width={450}
                        revealStartFrame={22}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Driven timber confines wet silt laterally so stone walls sit on a stiff composite block.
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
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: 5th-Century Lagoon Defense Geography & Unreachable Bedrock */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_marsh_channels_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_05.mp4"
                    imageSrc="media/ep23/broll_05_poster.jpg"
                    fieldStamp="5TH-CENTURY REFUGE • SHALLOW SALTY MARSH CHANNELS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NATURAL DEFENSE MOAT"
                      value="5TH CENTURY"
                      sublabel="CAVALRY HORSES COULD NOT CROSS THE SWAMP"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_venice_lagoon_map",
                startFrame: 165,
                cutAccent: "punch",
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="VENICE LAGOON DEFENSE GEOGRAPHY"
                    title="REFUGE BETWEEN MAINLAND & ADRIATIC"
                    center={[12.40, 45.38]}
                    scale={24000}
                    pins={[
                      { name: "MESTRE / MAINLAND", lon: 12.14, lat: 45.50, tag: "5TH-C. INVADERS", labelSide: "left", revealFrame: 4 },
                      { name: "HISTORIC ISLANDS", lon: 12.33, lat: 45.45, tag: "118 LAGOON ISLES", accent: true, labelSide: "top", revealFrame: 16 },
                      { name: "3 TIDAL INLETS", lon: 12.38, lat: 45.26, tag: "LIDO · MALAMOCCO · CHIOGGIA", labelSide: "bottom", revealFrame: 28 },
                      { name: "ADRIATIC SEA", lon: 12.66, lat: 45.36, tag: "SHALLOW SALTY BASIN", labelSide: "right", revealFrame: 40 },
                    ]}
                    arcs={[
                      { from: [12.14, 45.50], to: [12.33, 45.45], startFrame: 12, durationFrames: 24 },
                      { from: [12.33, 45.45], to: [12.66, 45.36], label: "TIDAL BUFFER", startFrame: 24, durationFrames: 28, accent: true },
                    ]}
                  />
                ),
              },
              {
                id: "ch01_stone_bridge_bedrock_broll",
                startFrame: g3Broll2Start,
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_12.mp4"
                    imageSrc="media/ep23/broll_12_poster.jpg"
                    startFromSec={1.8}
                    fieldStamp="STONE BRIDGES OVER OOZE • SOLID ROCK 200+ m BELOW"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BEDROCK UNREACHABLE"
                      value="200+ m DEEP"
                      sublabel="NO CONCRETE · NO STEEL · ONLY RAW TIMBER"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: Alpine/Balkan Timber Blueprint Preview & The 600-Year Carpentry Riddle */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_forest_logging_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_08.mp4"
                    imageSrc="media/ep23/broll_08_poster.jpg"
                    fieldStamp="ALPINE & BALKAN FORESTS • ALDER, OAK, ELM & LARCH"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep23/cutout_01_alder_pile_specimen.png"
                      label="DRIVEN ALDER LOG"
                      sublabel="HAMMERED STRAIGHT INTO LAGOON OOZE"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={115}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_pile_raft_cad3d",
                startFrame: 174,
                cutAccent: "punch",
                render: () => (
                  <VenicePileRaftCad3D
                    eyebrow="3D GEOTECHNICAL CUTAWAY"
                    title="PACKED PILES · ZATTERONE · ISTRIAN STONE"
                    drawingNumber="CAD 23-01 // OVERVIEW"
                  />
                ),
              },
              {
                id: "ch01_survival_riddle_chart",
                startFrame: g4Shot2,
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 23-01B"
                    eyebrow="EVERY RULE OF CARPENTRY BREAKS"
                    headline="600 YEARS WET VS 24 MONTHS EXPOSED"
                    tone="deep-lab"
                  >
                    <StagedBlueprintChart
                      title="TIMBER LOAD SURVIVAL: SEALED MUD VS OPEN CANAL (%)"
                      subtitle="EXACT SAME TIMBER SPECIES — TWO COMPLETELY OPPOSITE FATES IN SALTWATER"
                      maxValue={115}
                      width={1140}
                      height={490}
                      calloutText="600+ YR TIMBER PARADOX"
                      calloutFrame={36}
                      series={[
                        {
                          name: "BURIED FOUNDATION LOGS (% LOAD)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 6,
                          revealDurationFrames: 26,
                          points: [
                            { label: "YR 0", value: 100, displayValue: "100%" },
                            { label: "YR 2", value: 98, displayValue: "98%" },
                            { label: "YR 100", value: 95, displayValue: "95%" },
                            { label: "YR 300", value: 92, displayValue: "92%" },
                            { label: "YR 600", value: 90, displayValue: "STABLE" },
                          ],
                        },
                        {
                          name: "OPEN CANAL MOORING POST",
                          color: V10_COLORS.crimsonPillBg,
                          revealStartFrame: 16,
                          revealDurationFrames: 22,
                          points: [
                            { label: "YR 0", value: 100, displayValue: "" },
                            { label: "YR 2", value: 5, displayValue: "FAILS (2 YR)" },
                            { label: "YR 100", value: 0, displayValue: "" },
                            { label: "YR 300", value: 0, displayValue: "" },
                            { label: "YR 600", value: 0, displayValue: "" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_bridge_riddle_compare",
                startFrame: g4Shot3,
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE CENTRAL ENGINEERING RIDDLE"
                    headline="WHY BURIED WOOD BEATS OPEN WATER"
                    drawingNumber="CMP 23-01D"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard
                        eyebrow="OPEN CANAL WATER"
                        title="CHEWED IN 24 MONTHS"
                        statBadge="OXYGEN + SHIPWORMS"
                        accent="crimson"
                        debunked
                        width={450}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Marine borers and aerobic fungi tear open-water oak posts to shreds within two years.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep23/cutout_02_shipworm_wood_specimen.png")}
                        style={{ width: 260, height: 240, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="CHAPTER 02 · LOAD PATH"
                        title="HOW SHORT LOGS HOLD"
                        statBadge="NO BEDROCK NEEDED"
                        accent="brass"
                        width={450}
                        revealStartFrame={24}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          First, see how surprisingly short logs turn loose lagoon silt into a stone-ready raft.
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
