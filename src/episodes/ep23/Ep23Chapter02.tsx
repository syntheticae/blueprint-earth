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
  BrollFloatingChart,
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
import { getEp23Chapter } from "./ep23Data";
import { VenicePileRaftCad3D } from "./Ep23Cad3D";
import { AnaerobicPileBearingSim } from "./Ep23Sims";
import { EP23_SPECIMEN_STAGES, renderEp23SpecimenSvg } from "./Ep23Specimen";

const TRANS = 16;

export const Ep23Chapter02: React.FC = () => {
  const ch = getEp23Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [17.30, 23.60, 10.53, 23.63, 23.17]s -> 17 shots; 5 live videos (1st-use <= 5.60s, 2nd-use 4.00s), 1 plate, 11 World 1!
  const g0BrollEnd = 165; // exact 5.50s (<= 5.8s cap for 6.3s broll_07)
  const g0Shot2 = g0BrollEnd + Math.round(Math.max(120, seqDur[0] - g0BrollEnd) / 2);

  const g1BrollEnd = 168; // exact 5.60s (<= 5.8s cap for 6.3s broll_06)
  const g1Rem = Math.max(240, seqDur[1] - g1BrollEnd);
  const g1Shot2 = g1BrollEnd + Math.round(g1Rem / 3);
  const g1Shot3 = g1BrollEnd + Math.round((g1Rem * 2) / 3);

  const g3BrollEnd = 168; // exact 5.60s (<= 5.8s cap for 6.3s broll_10)
  const g3Rem = Math.max(240, seqDur[3] - g3BrollEnd);
  const g3Shot2 = g3BrollEnd + Math.round(g3Rem / 3);
  const g3Shot3 = g3BrollEnd + Math.round((g3Rem * 2) / 3);

  const g4W1Span = Math.max(360, seqDur[4] - 120); // leaves exact 120f = 4.00s for 2nd-use broll_15 (startFromSec={1.8})
  const g4Shot1 = Math.round(g4W1Span / 3);
  const g4Shot2 = Math.round((g4W1Span * 2) / 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: g0BrollEnd, durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + g1BrollEnd, durationFrames: 36, volume: 0.12 },
          { file: "audio/sfx/paper_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3BrollEnd, durationFrames: 32, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Busting the Telephone-Pole-to-Bedrock Myth (1.5–3.5 m Short Piles) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_stacked_logs_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_07.mp4"
                    imageSrc="media/ep23/broll_07_poster.jpg"
                    fieldStamp="EXCAVATED PALAZZO CORES • 10–30 cm DIAMETER TRUNKS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ACTUAL CORE LENGTH"
                      value="1.5–3.5 m"
                      sublabel="SURPRISINGLY SHORT · 10–30 cm WIDE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={112}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_length_myth_versus",
                startFrame: 165,
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="COMMON ENGINEERING MYTH"
                    headline="SHORT LOGS, NOT TELEPHONE POLES"
                    drawingNumber="CMP 23-02A"
                    tone="lit-drafting"
                    cutoutSrc="media/ep23/cutout_01_alder_pile_specimen.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "POPULAR ASSUMPTION",
                      title: "TELEPHONE POLES TO BEDROCK",
                      statBadge: "200+ m TOO DEEP",
                      accent: "crimson",
                      debunked: true,
                      body: "Most picture giant poles driven straight down to solid rock beneath the lagoon.",
                    }}
                    rightCard={{
                      eyebrow: "EXCAVATED REALITY",
                      title: "1.5–3.5 m SHORT FRICTION PILES",
                      statBadge: "10–30 cm WIDE",
                      accent: "brass",
                      body: "Historic Venetian palazzo foundations rely on short, closely packed alder trunks.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_depth_comparison_barchart",
                startFrame: g0Shot2,
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 23-02A"
                    eyebrow="SUBSURFACE DEPTH REALITY"
                    headline="HOW DEEP DO VENICE PILES ACTUALLY GO?"
                  >
                    <BlueprintBarChart
                      title="FOUNDATION PILE DEPTH VS LAGOON GEOLOGY (METERS)"
                      subtitle="SHORT FRICTION PILES NEVER COME CLOSE TO DEEP ADRIATIC BEDROCK"
                      rowStaggerFrames={10}
                      barDurationFrames={18}
                      width={1160}
                      height={490}
                      rows={[
                        { label: "PALAZZO FRICTION PILES", value: 12, displayValue: "1.5–3.5 m", tone: "brass", unitNote: "SHORT ALDER LOGS" },
                        { label: "ST. MARK'S CAMPANILE", value: 24, displayValue: "~5 m TO CARANTO", tone: "brass", unitNote: "FOOTING TRENCH" },
                        { label: "SOFT HOLOCENE SILT", value: 48, displayValue: "5–15 m MUD", tone: "cyan", unitNote: "SAND & PEAT BED" },
                        { label: "SOLID ADRIATIC BEDROCK", value: 100, displayValue: "200+ m DEEP", tone: "crimson", unitNote: "NEVER REACHED" },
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
          presentation={whipPanSlide({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Two Subsurface Worlds — Holocene Silt Over Pleistocene Caranto Clay */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_marsh_reeds_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_06.mp4"
                    imageSrc="media/ep23/broll_06_poster.jpg"
                    fieldStamp="UPPER HOLOCENE STRATA • 5–15 m OF SOUPY LAGOON MUD"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HOLOCENE LAGOON SILT"
                      value="5–15 m"
                      sublabel="SOFT MUD, SAND & PEAT DEPOSITED OVER MILLENNIA"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={115}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_strata_cutaway_sim",
                startFrame: 168,
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-02A"
                    eyebrow="TWO TOTALLY DIFFERENT WORLDS"
                    headline="HOLOCENE SILT OVER ICE-AGE CLAY"
                    tone="deep-lab"
                  >
                    <AnaerobicPileBearingSim mode="strata_cutaway" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_submerged_piles_plate",
                startFrame: g1Shot2,
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep23/plate_02_submerged_piles.jpg"
                    fieldStamp="LAGOON SUBSOIL • TIMBER PILES ENTERING SILT & CLAY"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="VENICE SUBSURFACE LAYERS"
                      unitLabel="THICKNESS"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={125}
                      bars={[
                        { label: "PLEISTOCENE CARANTO", value: 2, displayValue: "1–2 m HARD CLAY" },
                        { label: "ST. MARK'S PILES", value: 5, displayValue: "~5 m TO CLAY" },
                        { label: "HOLOCENE LAGOON MUD", value: 15, displayValue: "5–15 m SILT", accent: true },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_caranto_origin_compare",
                startFrame: g1Shot3,
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="LAST ICE AGE GEOLOGY"
                    headline="HOW CARANTO HARDENED LIKE ROCK"
                    drawingNumber="CMP 23-02B"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard
                        eyebrow="TOP LAYER · RECENT"
                        title="SOUPY HOLOCENE SILT"
                        statBadge="5–15 m SOFT MUD"
                        accent="crimson"
                        width={450}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Loose river silt, sand, and marsh peat laid down after post-Ice-Age seas flooded the basin.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep23/cutout_01_alder_pile_specimen.png")}
                        style={{ width: 250, height: 240, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="PLEISTOCENE CRUST"
                        title="OVERCONSOLIDATED CARANTO"
                        statBadge="1–2 m BAKED CLAY"
                        accent="brass"
                        width={450}
                        revealStartFrame={24}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Low Ice-Age seas exposed this ancient river plain to sun and wind until it baked hard.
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
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: The Patchwork Caranto Layer (St. Mark's 5 m vs Frari Zero Caranto) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_san_marco_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_04.mp4"
                    imageSrc="media/ep23/broll_04_poster.jpg"
                    fieldStamp="ST. MARK'S CAMPANILE • 5 m TRENCH TO CARANTO CLAY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PATCHWORK GEOLOGY"
                      value="5 m VS 0 m"
                      sublabel="ST. MARK'S HIT CARANTO · FRARI FOUND NONE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={112}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_specimen_stage1",
                startFrame: 168,
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-23"
                    specimenName="VENICE LAGOON TIMBER FOUNDATION"
                    stages={EP23_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.44}
                    renderSpecimenSvg={renderEp23SpecimenSvg}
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

        {/* BEAT 04: Concentric Outside-In Friction Compaction (9 Logs/m² Pencils-in-Rice Effect) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_wood_rings_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_10.mp4"
                    imageSrc="media/ep23/broll_10_poster.jpg"
                    fieldStamp="CONCENTRIC TIMBER RINGS • DRIVEN OUTSIDE EDGE INWARD"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep23/cutout_01_alder_pile_specimen.png"
                      label="9 LOGS PER m²"
                      sublabel="CONCENTRIC RINGS COMPACT WET SILT"
                      position="bottom-right"
                      startFrame={5}
                      durationFrames={112}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_friction_compaction_sim",
                startFrame: 168,
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-02B"
                    eyebrow="THE PENCILS-IN-A-RICE-JAR EFFECT"
                    headline="OUTSIDE-IN SILT COMPACTION"
                    tone="deep-lab"
                  >
                    <AnaerobicPileBearingSim mode="friction_compaction" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_packing_density_splitflap",
                startFrame: g3Shot2,
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 23-02"
                    eyebrow="LATERAL SOIL LOCKUP"
                    headline="9 LOGS LOCK LOOSE MUD SOLID"
                  >
                    <div style={{ display: "flex", gap: 46, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="VENETIAN PILE PACKING DENSITY"
                        fromValue="1 LOG / m²"
                        toValue="9 LOGS / m²"
                        flipFrame={14}
                        accent="brass"
                        width={580}
                        fontSize={84}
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
                id: "ch02_skin_friction_compare",
                startFrame: g3Shot3,
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="COMPOSITE SOIL MECHANICS"
                    headline="NO BEDROCK NEEDED TO HOLD STONE"
                    drawingNumber="CMP 23-02C"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard
                        eyebrow="SINGLE DRIVEN POST"
                        title="SINKS THROUGH SOFT MUD"
                        statBadge="ZERO CONFINEMENT"
                        accent="crimson"
                        debunked
                        width={450}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          One isolated log slides smoothly through loose waterlogged silt under heavy masonry.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep23/cutout_01_alder_pile_specimen.png")}
                        style={{ width: 250, height: 240, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="OUTSIDE-IN RING MATRIX"
                        title="LOCKED FRICTION BLOCK"
                        statBadge="DAMP-CONCRETE GRIP"
                        accent="brass"
                        width={450}
                        revealStartFrame={24}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Each hammered log squeezes wet silt sideways until skin friction binds the entire soil block.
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
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: The Zatterone Larch Raft & White Istrian Limestone Damp-Proof Course */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_zatterone_cad3d",
                startFrame: 0,
                render: () => (
                  <VenicePileRaftCad3D
                    eyebrow="3D FOUNDATION SANDWICH"
                    title="ZATTERONE RAFT · ISTRIAN STONE · PILES"
                    drawingNumber="CAD 23-02"
                  />
                ),
              },
              {
                id: "ch02_load_spread_chart",
                startFrame: g4Shot1,
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 23-02B"
                    eyebrow="DOUBLE CROSS-LAYERED LARCH PLANKS"
                    headline="4 LAYERS SPREAD STONE MASS EVENLY"
                    tone="deep-lab"
                  >
                    <StagedBlueprintChart
                      title="UNIT PRESSURE DROP THROUGH THE VENETIAN FOUNDATION (%)"
                      subtitle="20–60 cm ZATTERONE RAFT SPREADS NARROW WALL WEIGHT ACROSS COMPACTED SILT"
                      maxValue={115}
                      width={1140}
                      height={490}
                      calloutText="20–60 cm LARCH RAFT"
                      calloutFrame={34}
                      series={[
                        {
                          name: "VENETIAN 4-LAYER SANDWICH (% STRESS)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 6,
                          revealDurationFrames: 26,
                          points: [
                            { label: "BRICK WALL", value: 100, displayValue: "100%" },
                            { label: "ISTRIAN STONE", value: 82, displayValue: "82%" },
                            { label: "ZATTERONE", value: 54, displayValue: "54%" },
                            { label: "PILE BLOCK", value: 28, displayValue: "28% SAFE" },
                          ],
                        },
                        {
                          name: "UNREINFORCED WALL ON MUD",
                          color: V10_COLORS.crimsonPillBg,
                          revealStartFrame: 16,
                          revealDurationFrames: 22,
                          points: [
                            { label: "BRICK WALL", value: 100, displayValue: "" },
                            { label: "ISTRIAN STONE", value: 100, displayValue: "100%" },
                            { label: "ZATTERONE", value: 100, displayValue: "100%" },
                            { label: "PILE BLOCK", value: 100, displayValue: "SHEARS" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_istrian_shield_compare",
                startFrame: g4Shot2,
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WATERLINE SALT BARRIER"
                    headline="ISTRIAN STONE BLOCKS RISING BRINE"
                    drawingNumber="CMP 23-02D"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard
                        eyebrow="POROUS TERRACOTTA BRICK"
                        title="WICKS SALTWATER UPWARD"
                        statBadge="SALT BURSTS WALLS"
                        accent="crimson"
                        debunked
                        width={450}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Without a seal at canal level, capillary tidewater climbs into soft clay bricks and crumbles them.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep23/cutout_01_alder_pile_specimen.png")}
                        style={{ width: 250, height: 240, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="WHITE ISTRIAN LIMESTONE"
                        title="NON-POROUS DAMP COURSE"
                        statBadge="WATERLINE ARMOR"
                        accent="brass"
                        width={450}
                        revealStartFrame={24}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Dense limestone bolted atop the larch raft seals out saltwater so upper brick walls stay dry.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_hydraulic_contrast_broll",
                startFrame: g4W1Span,
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_15.mp4"
                    imageSrc="media/ep23/broll_15_poster.jpg"
                    startFromSec={1.8}
                    fieldStamp="LOAD PATH SOLVED • YET ONE BIGGEST RIDDLE REMAINS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CHAPTER 03 · THE RIDDLE"
                      value="WHY NO ROT?"
                      sublabel="HOW BURIED WOOD OUTLASTS MODERN CONCRETE"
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
      </TransitionSeries>
    </AbsoluteFill>
  );
};
