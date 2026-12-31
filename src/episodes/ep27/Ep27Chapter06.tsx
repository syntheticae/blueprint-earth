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
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildWeightedGrid, getEp27Chapter } from "./ep27Data";
import { MethaneWellAndCapClosureSim } from "./Ep27Sims";
import { EP27_SPECIMEN_STAGES, renderEp27SpecimenSvg } from "./Ep27Specimen";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep27Chapter06: React.FC = () => {
  const ch = getEp27Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beats: [7.37, 28.57, 11.77, 30.27, 9.37] -> 2+5+3+5+2 = 17 shots
  // 5 B-roll (ALL 2nd use @ startFromSec=1.8, strictly <=4.7s, ZERO overlap w/ Ch05): 18,12,07,10,14!
  const g0 = buildWeightedGrid(seqDur[0], [3.7, 3.7]);
  const g1 = buildWeightedGrid(seqDur[1], [6.5, 6.5, 4.5, 6.5, 4.5]);
  const g2 = buildWeightedGrid(seqDur[2], [3.9, 3.9, 4.0]);
  const g3 = buildWeightedGrid(seqDur[3], [6.1, 6.1, 6.0, 6.0, 6.0]);
  const g4 = buildWeightedGrid(seqDur[4], [4.7, 4.7]);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + g1[1], durationFrames: 34, volume: 0.12 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[2], durationFrames: 30, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Why Crews Don't Reuse Rigid Bottom HDPE on the Summit */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_site_closure_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_07_industrial_welding.mp4"
                    imageSrc="media/ep27/broll_07_industrial_welding_poster.jpg"
                    fieldStamp="FINAL SUMMIT CLOSURE · DIFFERENT PLASTIC"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE TOP CAP SWITCH"
                      value="1 mm LLDPE"
                      sublabel="STRETCHY INSTEAD OF STIFF HDPE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={82}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_hdpe_vs_lldpe",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="TOP CAP MATERIAL SELECTION"
                    headline="WHY SUMMITS SWITCH TO FLEXIBLE LLDPE"
                    drawingNumber="BPE-27-47"
                    tone="lit-drafting"
                    cutoutSrc="media/ep27/cutout_wedge_welder.png"
                    connectorLabel="STRETCH"
                    leftCard={{
                      eyebrow: "BOTTOM ARMOR",
                      title: "RIGID 2 mm HDPE",
                      statBadge: "CAN TEAR",
                      accent: "crimson",
                      debunked: true,
                      body: "Stiff polyethylene cracks across uneven sinkholes as buried organic trash slumps.",
                    }}
                    rightCard={{
                      eyebrow: "UMBRELLA CAP",
                      title: "1 mm STRETCHY LLDPE",
                      statBadge: "FLEXES",
                      accent: "brass",
                      body: "Linear low-density plastic bends across 15–25% vertical settlement cleanly.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 15-25% Differential Settlement & Flexible LLDPE Umbrella Cap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_cap_closure_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MIRROR-IMAGE TOP SEAL"
                    headline="FLEXIBLE UMBRELLA CAP SHEDS RAINWATER"
                    drawingNumber="BPE-27-48"
                    tone="deep-lab"
                  >
                    <MethaneWellAndCapClosureSim mode="lldpe_parkland_cap" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_settlement_chart",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LONG-TERM SUBSIDENCE CURVE"
                    headline="BURIED WASTE SHRINKS 15–25% OVER DECADES"
                    drawingNumber="BPE-27-49"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="VERTICAL CROWN SETTLEMENT (% OF INITIAL 100 m HEIGHT)"
                      subtitle="BIODEGRADATION & CREEP REQUIRE HIGH-ELONGATION LLDPE CAPS"
                      maxValue={28}
                      width={1320}
                      height={540}
                      series={[
                        {
                          name: "CUMULATIVE SETTLEMENT (%)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 4,
                          revealDurationFrames: 34,
                          points: [
                            { label: "YEAR 1", value: 4, displayValue: "4%" },
                            { label: "YEAR 5", value: 11, displayValue: "11%" },
                            { label: "YEAR 15", value: 18, displayValue: "18%" },
                            { label: "YEAR 30", value: 24, displayValue: "24%" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_shed_runoff_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_10_culvert_discharge.mp4"
                    imageSrc="media/ep27/broll_10_culvert_discharge_poster.jpg"
                    fieldStamp="GEOCOMPOSITE DRAIN MAT · CLEAN STORM RUNOFF"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="DRY TOMB DESIGN"
                      value="ZERO NEW RAIN"
                      sublabel="SHED SIDEWAYS BEFORE BREWING LEACHATE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_specimen_stage3",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-27"
                    specimenName="SEALED GREEN PARKLAND CLOSURE CAP"
                    stages={EP27_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.18}
                    renderSpecimenSvg={renderEp27SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch06_clean_water_broll",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_12_clean_gravel_river.mp4"
                    imageSrc="media/ep27/broll_12_clean_gravel_river_poster.jpg"
                    fieldStamp="DOWNSTREAM WATERSHED · CLEAN RUNOFF"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep27/cutout_perforated_pipe.png"
                      position="bottom-right"
                      label="DRAINAGE NET"
                      sublabel="ROUTES CLEAN STORM WATER AWAY"
                      accent="brass"
                      startFrame={4}
                      durationFrames={98}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 60 cm Topsoil + Shallow-Root Native Grass (Zero Deep-Taproot Trees) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_park_meadow_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_18_green_park_aerial.mp4"
                    imageSrc="media/ep27/broll_18_green_park_aerial_poster.jpg"
                    fieldStamp="60 cm PROTECTIVE TOPSOIL · NATIVE MEADOW"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="ROOT PROTECTION"
                      value="SHALLOW GRASS"
                      sublabel="DEEP OAK & WILLOW TREES BANNED"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_grass_vs_trees",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="BIOLOGICAL CAP INTEGRITY"
                    headline="WHY PARK ENGINEERS BAN DEEP-ROOT TREES"
                    drawingNumber="BPE-27-51"
                    tone="lit-drafting"
                    cutoutSrc="media/ep27/cutout_wellhead.png"
                    connectorLabel="ROOTS"
                    leftCard={{
                      eyebrow: "PROHIBITED ON CROWN",
                      title: "OAK & WILLOW TREES",
                      statBadge: "SPEARS CAP",
                      accent: "crimson",
                      debunked: true,
                      body: "Deep woody taproots puncture the 1 mm LLDPE plastic skin underneath.",
                    }}
                    rightCard={{
                      eyebrow: "ENGINEERED COVER",
                      title: "SHALLOW NATIVE GRASS",
                      statBadge: "60 cm SOIL",
                      accent: "brass",
                      body: "Fibrous meadow roots bind topsoil against rain erosion without piercing plastic.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_valve_postclosure_broll",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_14_pipeline_valve.mp4"
                    imageSrc="media/ep27/broll_14_pipeline_valve_poster.jpg"
                    fieldStamp="ACTIVE GAS HEADERS · MONTHLY BALANCING"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="30-YEAR MANDATE"
                      value="MONTHLY QA"
                      sublabel="WELLS · RISERS · METHANE HEADERS"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 30-Year Federal Post-Closure Care & Freshkills Park (890 ha = 3× Central Park) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_postclosure_source",
                startFrame: g3[0],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="U.S. CODE OF FEDERAL REGULATIONS · TITLE 40"
                    dateLabel="EPA 40 CFR § 258.61 · POST-CLOSURE CARE"
                    headline="30-YEAR MANDATORY POST-CLOSURE BOND"
                    quoteLines={[
                      "Operators must maintain cap integrity, operate leachate risers,",
                      "monitor groundwater wells, and manage gas for at least 30 years.",
                    ]}
                    highlightPhrase="for at least 30 years"
                    citation="RCRA SUBTITLE D · FINANCIAL ASSURANCE REQUIREMENT"
                    pointerLabel="30-YEAR LAW"
                    companionStickerSrc="media/ep27/cutout_wellhead.png"
                  />
                ),
              },
              {
                id: "ch06_monitoring_cards",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="INSTRUMENTED POST-CLOSURE VAULT"
                    headline="CLOSING THE GATE NEVER ENDS MONITORING"
                    drawingNumber="BPE-27-52"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="PERIMETER NETWORK"
                        title="GROUNDWATER WELLS"
                        statBadge="30 YEARS"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep27/cutout_perforated_pipe.png")} style={{ width: 145, height: 115, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Upgradient and downgradient sentinel wells verify zero plume migration.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="ACTIVE EXTRACTION"
                        title="METHANE & LEACHATE"
                        statBadge="BOND FUNDED"
                        accent="brass"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep27/cutout_wellhead.png")} style={{ width: 105, height: 145, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Financial assurance bonds pay crews to run risers and gas turbines for decades.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_freshkills_plate",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep27/plate_freshkills_park.jpg"
                    fieldStamp="FRESHKILLS PARK · STATEN ISLAND, NEW YORK"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RECLAIMED LANDFILL"
                      value="890 ha"
                      sublabel="3× THE SIZE OF CENTRAL PARK"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={115}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_freshkills_splitflap",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NEW YORK CITY RECLAMATION"
                    headline="50 YEARS OF TRASH BENEATH BIKE TRAILS"
                    drawingNumber="BPE-27-53"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="1948–2001"
                        toValue="890 ha"
                        label="FRESHKILLS PARK · 3× CENTRAL PARK SCALE"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={18}
                        width={540}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_wellhead.png")}
                        style={{ width: 210, height: 310, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_freshkills_cap_sim",
                startFrame: g3[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ENGINEERED PARKLAND"
                    headline="GAS WELLS STILL HARVEST FUEL UNDERNEATH"
                    drawingNumber="BPE-27-54"
                    tone="deep-lab"
                  >
                    <MethaneWellAndCapClosureSim mode="lldpe_parkland_cap" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Resolve — Grassy Ridge Above an Instrumented Geotechnical Vault */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_resolve_park_plate",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep27/plate_freshkills_park.jpg"
                    fieldStamp="THE SEALED VAULT BENEATH THE GRASS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="GUARDING YOUR TAP"
                      value="24 / 7 VAULT"
                      sublabel="DRY · MONITORED · HARVESTING POWER"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_resolve_specimen_final",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-27"
                    specimenName="MODERN SANITARY LANDFILL · FULL LIFECYCLE"
                    stages={EP27_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.12}
                    renderSpecimenSvg={renderEp27SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
