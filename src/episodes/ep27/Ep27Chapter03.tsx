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
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildWeightedGrid, getEp27Chapter } from "./ep27Data";
import { CompositeLinerCellCad3D } from "./Ep27Cad3D";
import { LeachateHydraulicHeadSim } from "./Ep27Sims";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep27Chapter03: React.FC = () => {
  const ch = getEp27Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beats: [18.37, 23.3, 13.17, 28.3, 5.4] -> 4+4+2+5+1 = 16 shots
  // 6 B-roll: 08,09,10,11 (1st use) + 01,03 (2nd use @ startFromSec=1.8, strictly <=4.7s!)
  const g0 = buildWeightedGrid(seqDur[0], [4.6, 4.6, 4.6, 4.6]);
  const g1 = buildWeightedGrid(seqDur[1], [5.8, 5.8, 5.9, 5.8]);
  const g2 = buildWeightedGrid(seqDur[2], [6.5, 6.6]);
  const g3 = buildWeightedGrid(seqDur[3], [4.6, 6.4, 6.3, 4.6, 6.4]);
  const g4 = buildWeightedGrid(seqDur[4], [5.4]);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[2], durationFrames: 32, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Storm Rain Brewing Corrosive Leachate */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_heavy_rain_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_08_heavy_rain_puddle.mp4"
                    imageSrc="media/ep27/broll_08_heavy_rain_puddle_poster.jpg"
                    fieldStamp="STORM RAINFALL · 50 HECTARE OPEN CELL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SINGLE DOWNPOUR"
                      value="MILLIONS L"
                      sublabel="SOAKS STRAIGHT THROUGH WASTE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={96}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_truck_waste_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_03_garbage_truck.mp4"
                    imageSrc="media/ep27/broll_03_garbage_truck_poster.jpg"
                    fieldStamp="BATTERIES · FOOD · CONSTRUCTION DUST"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="CHEMICAL BREW"
                      value="pH 5.5"
                      sublabel="ACIDIC DARK LEACHATE SOUP"
                      position="bottom-right"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={96}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_pipe_runoff_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_09_drainage_pipe_runoff.mp4"
                    imageSrc="media/ep27/broll_09_drainage_pipe_runoff_poster.jpg"
                    fieldStamp="LEACHATE RUNOFF · CORROSIVE LIQUID"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep27/cutout_perforated_pipe.png"
                      position="bottom-left"
                      label="PERFORATED COLLECTOR"
                      sublabel="DRAINS ACIDIC RUNOFF FAST"
                      accent="brass"
                      startFrame={4}
                      durationFrames={96}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_rain_vs_leachate",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="PERCOLATION CHEMISTRY"
                    headline="CLEAN RAIN BECOMES CORROSIVE LEACHATE"
                    drawingNumber="BPE-27-17"
                    tone="lit-drafting"
                    cutoutSrc="media/ep27/cutout_perforated_pipe.png"
                    connectorLabel="BREW"
                    leftCard={{
                      eyebrow: "AT THE SURFACE",
                      title: "STORM RAINWATER",
                      statBadge: "pH 6.8",
                      accent: "brass",
                      body: "Falls across 50 hectares of open cells and enters uncompacted layers.",
                    }}
                    rightCard={{
                      eyebrow: "AT THE LINER FLOOR",
                      title: "TOXIC LEACHATE",
                      statBadge: "pH 5.5",
                      accent: "crimson",
                      body: "Dissolves heavy metals, ammonia, and fatty acids into dark acidic brine.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Geotextile Cushion + 30 cm Gravel + Herringbone Drains */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_cushion_cards",
                startFrame: g1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="MECHANICAL PUNCTURE SHIELD"
                    headline="GEOTEXTILE FELT + 30 cm RIVER GRAVEL"
                    drawingNumber="BPE-27-18"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="LAYER A · CUSHION"
                        title="NEEDLE-PUNCHED FELT"
                        statBadge="ANTI-NAIL"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep27/cutout_wedge_welder.png")} style={{ width: 150, height: 120, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Heavy nonwoven geotextile armor guards black HDPE against rebar and stones.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="LAYER B · DRAINAGE"
                        title="30 cm WASHED GRAVEL"
                        statBadge="HERRINGBONE"
                        accent="brass"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep27/cutout_perforated_pipe.png")} style={{ width: 150, height: 120, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Rounded pebbles wrap perforated HDPE pipes so toxic flow drains freely.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_herringbone_sim",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ACTIVE DRAINAGE NETWORK"
                    headline="2% FLOOR SLOPE + SIDE-SLOPE RISER"
                    drawingNumber="BPE-27-19"
                    tone="deep-lab"
                  >
                    <LeachateHydraulicHeadSim mode="herringbone_drain" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_culvert_flow_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_10_culvert_discharge.mp4"
                    imageSrc="media/ep27/broll_10_culvert_discharge_poster.jpg"
                    fieldStamp="CONTINUOUS DRAINAGE · ZERO PONDING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PERFORATED PIPING"
                      value="2% GRADE"
                      sublabel="GRAVITY FEEDS CORNER SUMPS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_bathtub_sim",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY NOT A SEALED BATHTUB?"
                    headline="POOLED DEPTH AMPLIFIES LEAK PRESSURE"
                    drawingNumber="BPE-27-20"
                    tone="deep-lab"
                  >
                    <LeachateHydraulicHeadSim mode="bathtub_trap" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Federal 30 cm Hydraulic Head Limit */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_head_curve_chart",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DARCY'S LAW HYDRAULIC HEAD"
                    headline="DOUBLE LIQUID DEPTH -> HIGHER SEEPAGE"
                    drawingNumber="BPE-27-21"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="RELATIVE SEEPAGE FLUX VS STANDING LEACHATE DEPTH"
                      subtitle="EPA 40 CFR 258 CAPS FLOOR HEAD STRICTLY AT <= 30 cm"
                      maxValue={6.0}
                      width={1320}
                      height={540}
                      series={[
                        {
                          name: "RELATIVE LEAK FLUX (× BASELINE)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 4,
                          revealDurationFrames: 36,
                          points: [
                            { label: "10 cm (DRY)", value: 0.4, displayValue: "0.4×" },
                            { label: "30 cm (EPA CAP)", value: 1.0, displayValue: "1.0× LIMIT" },
                            { label: "1.0 m POOL", value: 2.6, displayValue: "2.6×" },
                            { label: "3.0 m BATHTUB", value: 5.5, displayValue: "5.5× HAZARD" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_epa_source_card",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="U.S. CODE OF FEDERAL REGULATIONS · TITLE 40"
                    dateLabel="EPA 40 CFR § 258.40 · SUBTITLE D (1991)"
                    headline="30-CENTIMETER LEACHATE HEAD LIMIT"
                    quoteLines={[
                      "A leachate collection system must be designed and constructed",
                      "to maintain less than a 30-cm depth of leachate over the liner.",
                    ]}
                    highlightPhrase="less than a 30-cm depth"
                    citation="RCRA SUBTITLE D · MUNICIPAL SOLID WASTE LANDFILLS"
                    pointerLabel="<= 30 cm LAW"
                    companionStickerSrc="media/ep27/cutout_perforated_pipe.png"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Zero Bottom Penetrations — Side-Slope Risers & Reverse Osmosis */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_compactor_slope_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_01_landfill_compactor.mp4"
                    imageSrc="media/ep27/broll_01_landfill_compactor_poster.jpg"
                    fieldStamp="LASER-GRADED BASIN · 2% FLOOR SLOPE"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="SUMP COLLECTION"
                      value="ZERO HOLES"
                      sublabel="NO PIPE EVER PIERCES BOTTOM HDPE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={98}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_riser_versus",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="PENETRATION AVOIDANCE"
                    headline="NEVER PUNCH A DRAIN THROUGH THE FLOOR"
                    drawingNumber="BPE-27-22"
                    tone="lit-drafting"
                    cutoutSrc="media/ep27/cutout_perforated_pipe.png"
                    connectorLabel="UP & OVER"
                    leftCard={{
                      eyebrow: "FORBIDDEN",
                      title: "BOTTOM FLOOR PIPE",
                      statBadge: "LEAK POINT",
                      accent: "crimson",
                      debunked: true,
                      body: "A pipe punched through bottom HDPE creates an unrepairable gasket failure.",
                    }}
                    rightCard={{
                      eyebrow: "STANDARD PRACTICE",
                      title: "SIDE-SLOPE RISER",
                      statBadge: "UNBROKEN",
                      accent: "brass",
                      body: "Submersible pumps lift leachate up angled rim risers over the intact basin.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_riser_cad3d",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => <CompositeLinerCellCad3D />,
              },
              {
                id: "ch03_wastewater_broll",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_11_wastewater_plant.mp4"
                    imageSrc="media/ep27/broll_11_wastewater_plant_poster.jpg"
                    fieldStamp="ON-SITE REVERSE-OSMOSIS TREATMENT PLANT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="MULTI-STAGE RO"
                      value="CLEAN EFFLUENT"
                      sublabel="BRINE SOLIDIFIED · WATER TO SEWER"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={98}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_ro_splitflap",
                startFrame: g3[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="CLOSED-LOOP LIQUID SAFETY"
                    headline="SIDE-SLOPE PUMP -> REVERSE OSMOSIS"
                    drawingNumber="BPE-27-23"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="LEACHATE"
                        toValue="<= 30 cm"
                        label="SUBMERSIBLE RISERS KEEP BASIN FLOOR DRY"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={18}
                        width={540}
                        fontSize={68}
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

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Bridge to Ch04 Bioreactor */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_bridge_bioreactor",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NEXT · CHAPTER 04"
                    headline="A 55°C CHEMICAL ENGINE WAKES UP"
                    drawingNumber="BPE-27-25"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="20°C"
                        toValue="55°C"
                        label="ANAEROBIC BIOREACTOR CORE TEMPERATURE"
                        accent="crimson"
                        flipFrame={4}
                        flipDuration={16}
                        width={540}
                        fontSize={74}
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
      </TransitionSeries>
    </AbsoluteFill>
  );
};
