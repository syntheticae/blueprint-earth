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
  BlueprintMapCanvas,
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
import { AnaerobicBioreactorPhaseSim } from "./Ep27Sims";
import { EP27_SPECIMEN_STAGES, renderEp27SpecimenSvg } from "./Ep27Specimen";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep27Chapter04: React.FC = () => {
  const ch = getEp27Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beats: [13.73, 23.8, 8.4, 38.33, 4.37] -> 3+4+2+6+1 = 16 shots
  // 6 B-roll: 13 (1st, <=4.7s), 14 (1st) + 02,04,05,06 (2nd @ startFromSec=1.8, strictly <=4.7s!)
  const g0 = buildWeightedGrid(seqDur[0], [4.6, 4.6, 4.5]);
  const g1 = buildWeightedGrid(seqDur[1], [6.4, 6.4, 4.6, 6.4]);
  const g2 = buildWeightedGrid(seqDur[2], [4.2, 4.2]);
  const g3 = buildWeightedGrid(seqDur[3], [4.5, 7.1, 7.1, 7.1, 4.5, 7.0]);
  const g4 = buildWeightedGrid(seqDur[4], [4.4]);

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
          { file: "audio/sfx/metal_clank.wav", startFrame: g0[0] + 12, durationFrames: 32, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 36, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 50-Ton Compactors & 900 kg/m³ Density */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_compactor_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_02_landfill_wide_dump.mp4"
                    imageSrc="media/ep27/broll_02_landfill_wide_dump_poster.jpg"
                    fieldStamp="50-TON STEEL-WHEELED COMPACTORS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="CRUSHED DENSITY"
                      value="900 kg/m³"
                      sublabel="SQUEEZES TRAPPED O2 OUT FAST"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={96}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_daily_cover_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_06_excavator_foundation.mp4"
                    imageSrc="media/ep27/broll_06_excavator_foundation_poster.jpg"
                    fieldStamp="15 cm DAILY SOIL COVER · EVERY EVENING"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="EVENING SEAL"
                      value="15 cm SOIL"
                      sublabel="BLOCKS ODOR, LITTER & BIRDS"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={96}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_density_splitflap",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="COMPACTION DENSITY"
                    headline="LOOSE TRASH CRUSHED NEAR WATER DENSITY"
                    drawingNumber="BPE-27-26"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="180 kg/m³"
                        toValue="900 kg/m³"
                        label="5× COMPACTION CHOKES OFF OXYGEN"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={18}
                        width={540}
                        fontSize={66}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_wellhead.png")}
                        style={{ width: 210, height: 310, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Oxygen Vanishes -> Acid Phase pH 5.5 -> 55°C Methanogens */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_specimen_stage2",
                startFrame: g1[0],
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-27"
                    specimenName="55°C ANAEROBIC BIOREACTOR CORE"
                    stages={EP27_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.62}
                    renderSpecimenSvg={renderEp27SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_biogas_curves_sim",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MICROBIAL SUCCESSION"
                    headline="O2 DROPS -> pH 5.5 -> 55°C METHANOGENS"
                    drawingNumber="BPE-27-27"
                    tone="deep-lab"
                  >
                    <AnaerobicBioreactorPhaseSim mode="biogas_curves" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_smoldering_heat_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_13_smoldering_waste.mp4"
                    imageSrc="media/ep27/broll_13_smoldering_waste_poster.jpg"
                    fieldStamp="EXOTHERMIC WASTE CORE · THERMAL PLUME"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="INTERNAL CORE HEAT"
                      value="55°C"
                      sublabel="FERMENTS 20 TO 30 YEARS NONSTOP"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={98}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_microbe_cards",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="TWO-STAGE FERMENTATION"
                    headline="ACID BACTERIA FEED METHANOGENS"
                    drawingNumber="BPE-27-28"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="PHASE II · ACIDOGENIC"
                        title="pH DROPS TO 5.5"
                        statBadge="FATTY ACIDS"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep27/cutout_perforated_pipe.png")} style={{ width: 145, height: 115, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Anaerobic bacteria digest paper and food into acidic broth within months.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="PHASE III · METHANOGENIC"
                        title="20–30 YR REACTOR"
                        statBadge="55°C CORE"
                        accent="brass"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep27/cutout_wellhead.png")} style={{ width: 105, height: 145, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Methanogens convert acids into 50% CH4 and 45% CO2 for decades.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Exact 50% CH4 / 45% CO2 / 5% N2 Biogas Math */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_biogas_barchart",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RAW LANDFILL GAS COMPOSITION"
                    headline="50% CH4 + 45% CO2 + 5% N2 = 100%"
                    drawingNumber="BPE-27-30"
                    tone="deep-lab"
                  >
                    <BlueprintBarChart
                      title="PHASE III RAW BIOGAS BREAKDOWN (% VOLUME)"
                      subtitle="HIGH-ENERGY METHANE MIXED WITH CARBON DIOXIDE & TRACE GASES"
                      maxValue={60}
                      width={1320}
                      height={540}
                      rows={[
                        { label: "METHANE FUEL (CH4)", value: 50, displayValue: "50% CH4", tone: "cyan" },
                        { label: "CARBON DIOXIDE (CO2)", value: 45, displayValue: "45% CO2", tone: "brass" },
                        { label: "NITROGEN & TRACE H2S / VOCs", value: 5, displayValue: "5% TRACE", tone: "crimson" },
                      ]}
                      startFrame={3}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_valve_manifold_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_14_pipeline_valve.mp4"
                    imageSrc="media/ep27/broll_14_pipeline_valve_poster.jpg"
                    fieldStamp="PRESSURIZED LANDFILL GAS HEADER"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep27/cutout_wellhead.png"
                      position="bottom-right"
                      label="50% CH4 BIOGAS"
                      sublabel="BUILDS PORE PRESSURE INSIDE SLOPE"
                      accent="brass"
                      startFrame={4}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Landslide Shear Danger (Dona Juana 1997) -> Textured 26° HDPE & 3:1 Benches */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_slope_mound_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_04_plastic_waste_mound.mp4"
                    imageSrc="media/ep27/broll_04_plastic_waste_mound_poster.jpg"
                    fieldStamp="GEOTECHNICAL SLOPE HAZARD · PORE PRESSURE"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="1997 DONA JUANA"
                      value="1,000,000+ t"
                      sublabel="WET SHEAR PLANE LANDSLIDE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_slope_friction_sim",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="INTERFACE FRICTION PHYSICS"
                    headline="SMOOTH 10° SLIP VS TEXTURED 26° GRIP"
                    drawingNumber="BPE-27-31"
                    tone="deep-lab"
                  >
                    <AnaerobicBioreactorPhaseSim mode="slope_friction" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_smooth_vs_textured",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="SURFACE MICRO-SPIKE ENGINEERING"
                    headline="EMBOSSED HDPE STOPS SLOPE SHEAR"
                    drawingNumber="BPE-27-32"
                    tone="lit-drafting"
                    cutoutSrc="media/ep27/cutout_wedge_welder.png"
                    connectorLabel="2.6× GRIP"
                    leftCard={{
                      eyebrow: "SMOOTH HDPE",
                      title: "10° FRICTION ANGLE",
                      statBadge: "SLIPPERY",
                      accent: "crimson",
                      debunked: true,
                      body: "Slick plastic reduces slope friction, allowing wet trash mountains to slide.",
                    }}
                    rightCard={{
                      eyebrow: "TEXTURED HDPE",
                      title: "> 26° MICRO-SPIKES",
                      statBadge: "3:1 BENCH",
                      accent: "brass",
                      body: "Millions of molded spikes lock into soil across terraced 3:1 slopes.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_global_megasites_map",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMapCanvas
                    title="FROM BOGOTA'S LESSON TO MODERN MEGASITES"
                    eyebrow="ENGINEERED LANDFILL CASE STUDIES · 3:1 TERRACED BENCH STANDARD"
                    center={[-15, 22]}
                    scale={260}
                    pins={[
                      { name: "APEX REGIONAL NV", lon: -114.9, lat: 36.3, tag: "890 ha · GAS POWER", accent: true, labelSide: "left" },
                      { name: "DONA JUANA 1997", lon: -74.14, lat: 4.5, tag: "1M t SLIDE LESSON", accent: false, labelSide: "left" },
                      { name: "FRESHKILLS NY", lon: -74.18, lat: 40.58, tag: "3× CENTRAL PARK", accent: true, labelSide: "right" },
                      { name: "SEMAKAU SG", lon: 103.76, lat: 1.2, tag: "OFFSHORE LINED CELL", accent: true, labelSide: "left" },
                    ]}
                    arcs={[
                      { from: [-74.14, 4.5], to: [-114.9, 36.3], label: "3:1 BENCH STANDARD" },
                    ]}
                  />
                ),
              },
              {
                id: "ch04_quarry_terraces_broll",
                startFrame: g3[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_05_clay_quarry_pit.mp4"
                    imageSrc="media/ep27/broll_05_clay_quarry_pit_poster.jpg"
                    fieldStamp="TERRACED 3:1 BENCH GEOMETRY"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="ENGINEERED SLOPE"
                      value="3 : 1 RATIO"
                      sublabel="3 HORIZONTAL TO 1 VERTICAL"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_friction_splitflap",
                startFrame: g3[5],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="GEOTECHNICAL INTERFACE FRICTION"
                    headline="MICRO-SPIKES DOUBLE SLOPE STABILITY"
                    drawingNumber="BPE-27-33"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="10°"
                        toValue="26°+"
                        label="TEXTURED HDPE INTERFACE FRICTION ANGLE"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={18}
                        width={540}
                        fontSize={74}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_wedge_welder.png")}
                        style={{ width: 310, height: 250, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Bridge to Ch05 Methane Vacuum Wells */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_bridge_methane",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NEXT · CHAPTER 05"
                    headline="VACUUMING EXPLOSIVE GAS SAFELY"
                    drawingNumber="BPE-27-35"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="50% CH4"
                        toValue="-5 kPa"
                        label="NEGATIVE-PRESSURE EXTRACTION WELLS"
                        accent="crimson"
                        flipFrame={4}
                        flipDuration={16}
                        width={540}
                        fontSize={72}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_wellhead.png")}
                        style={{ width: 210, height: 310, objectFit: "contain" }}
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
