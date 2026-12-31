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
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp28Chapter, splitBeatsToFive } from "./ep28Data";
import { ClosedLifeSupportLoopSim } from "./Ep28Sims";
import { EP28_SPECIMEN_STAGES, renderEp28SpecimenSvg } from "./Ep28Specimen";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep28Chapter05: React.FC = () => {
  const ch = getEp28Chapter("ch05");
  const fiveBeats = splitBeatsToFive(ch.beats);
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats [15.3, 22.8, 16.43, 12.6, 12.6] -> 3+4+3+2+2 = 14 shots (ALL <= 6.3s!)
  // 6 B-roll: 16/17 first-use + 05/09/10/11 2nd-use @ startFromSec=1.8 (ZERO overlap w/ Ch04!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 2);
  const g4 = buildShotGrid(seqDur[4], 2);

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
          { file: "audio/sfx/switch.wav", startFrame: g0[1], durationFrames: 26, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Diesel Snorkel Trap vs Unlimited Nuclear Endurance */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_harbor_snorkel_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_05_shipyard_harbor.mp4"
                    imageSrc="media/ep28/broll_05_shipyard_harbor_poster.jpg"
                    fieldStamp="SURFACE EXPOSURE · SNORKEL MAST TRAP"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="DIESEL LIMITATION"
                      value="EVERY FEW DAYS"
                      sublabel="SNORKEL MAST EXPOSES RADAR & EXHAUST"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_diesel_vs_nuclear_versus",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="CUTTING THE SURFACE LEASH"
                    headline="DIESEL SNORKEL VS 30-YEAR URANIUM CORE"
                    drawingNumber="BPE-28-28"
                    tone="lit-drafting"
                    cutoutSrc="media/ep28/cutout_01_elastomer_mount.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "DIESEL-ELECTRIC",
                      title: "AIR-HUNGRY ENGINES",
                      statBadge: "EXPOSED",
                      accent: "crimson",
                      debunked: true,
                      body: "Must raise a wet snorkel mast regularly, lighting up radar and pouring exhaust noise.",
                    }}
                    rightCard={{
                      eyebrow: "NUCLEAR CORE",
                      title: "ZERO O2 COMBUSTION",
                      statBadge: "30 YEARS",
                      accent: "brass",
                      body: "Enriched uranium heats pressurized steam continuously without ever surfacing for air.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_sub_surface_plate",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep28/plate_01_sub_surface.jpg"
                    fieldStamp="SEALED STEEL THERMOS · 90-DAY SUBMERGED PATROL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HUMAN ENDURANCE"
                      value="155 CREW"
                      sublabel="90 DAYS SEALED WITH ZERO OUTSIDE AIR"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 30-Year Nuclear Steam Plant + 155 Sailors Sealed 90 Days */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_turbine_gears_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_09_machinery_gears.mp4"
                    imageSrc="media/ep28/broll_09_machinery_gears_poster.jpg"
                    fieldStamp="STEAM TURBINE PLANT · PRESSURIZED WATER LOOP"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="NUCLEAR ENDURANCE"
                      value="30 YEARS"
                      sublabel="ZERO MOLECULES OF OXYGEN BURNED"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_specimen_stage3",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-28"
                    specimenName="170 m STEALTH SUBMARINE · CLOSED LIFE SUPPORT"
                    stages={EP28_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.22}
                    renderSpecimenSvg={renderEp28SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch05_patrol_endurance_bar",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SEALED MISSION BUDGET"
                    headline="MANUFACTURING WATER & OXYGEN FROM THE SEA"
                    drawingNumber="BPE-28-29"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="SUBMARINE SELF-SUFFICIENCY SYSTEMS (SEALED 90-DAY PATROL)"
                      subtitle="NUCLEAR POWER TURNS UNLIMITED SEAWATER INTO FRESH WATER AND BREATHABLE O2"
                      maxValue={100}
                      width={1320}
                      height={540}
                      rows={[
                        { label: "DIESEL-ELECTRIC SNORKEL CYCLE", value: 4, displayValue: "2–4 DAYS", tone: "crimson" },
                        { label: "SEALED GALLEY FOOD STORAGE", value: 90, displayValue: "90 DAYS (LIMIT)", tone: "brass" },
                        { label: "ELECTROLYSIS O2 + RO WATER", value: 98, displayValue: "UNLIMITED AT SEA", tone: "cyan" },
                        { label: "ENRICHED URANIUM REACTOR CORE", value: 100, displayValue: "30+ YEARS", tone: "brass" },
                      ]}
                      startFrame={3}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_robotics_core_broll",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_10_industrial_robotics.mp4"
                    imageSrc="media/ep28/broll_10_industrial_robotics_poster.jpg"
                    fieldStamp="AUTOMATED ATMOSPHERE CONTROL · CONTINUOUS LOOP"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep28/cutout_03_hull_ring.png"
                      position="bottom-right"
                      label="SEALED THERMOS"
                      sublabel="155 SAILORS · 90 DAYS SUBMERGED"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Desalination — 40,000 L/day Reverse Osmosis & Vacuum Evaporators */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_water_stream_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_16_water_pipe_stream.mp4"
                    imageSrc="media/ep28/broll_16_water_pipe_stream_poster.jpg"
                    fieldStamp="RO MEMBRANES & FLASH EVAPORATORS · DESALINATION"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="DAILY FRESH WATER"
                      value="40,000 L/day"
                      sublabel="STRIPPED STRAIGHT FROM SEAWATER"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_desal_flap",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ONBOARD WATER MANUFACTURING"
                    headline="DISTILLING 40,000 L OF FRESH WATER DAILY"
                    drawingNumber="BPE-28-30"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="35 g/L SALT"
                        toValue="40,000 L/day"
                        label="ULTRA-PURE H2O FOR REACTOR, CREW & ELECTROLYSIS"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={18}
                        width={580}
                        fontSize={66}
                      />
                      <Img
                        src={staticFile("media/ep28/cutout_03_hull_ring.png")}
                        style={{ width: 250, height: 250, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_desal_electrolysis_sim",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CLOSED MASS BALANCE"
                    headline="SPLITTING SEAWATER INTO BREATHABLE O2"
                    drawingNumber="BPE-28-31"
                    tone="deep-lab"
                  >
                    <ClosedLifeSupportLoopSim mode="desal_electrolysis" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04A: High-Pressure Electrolysis (2 H2O -> O2 + H2 Vent Overboard) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_lab_chem_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_17_lab_chemistry.mp4"
                    imageSrc="media/ep28/broll_17_lab_chemistry_poster.jpg"
                    fieldStamp="HIGH-PRESSURE ELECTROLYSIS · 2 H2O -> O2 + 2 H2"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="OXYGEN GENERATOR"
                      value="2 H2O -> O2"
                      sublabel="H2 GAS DISSOLVED QUIETLY OVERBOARD"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_electrolysis_cards",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ELECTRICITY INTO BREATHABLE AIR"
                    headline="SPLITTING DISTILLED WATER INTO PURE O2"
                    drawingNumber="BPE-28-32"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="CREW SUPPLY"
                        title="HIGH-PRESSURE O2"
                        statBadge="BREATHABLE"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_01_elastomer_mount.png")} style={{ width: 138, height: 118, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Electric current splits pure water continuously to feed 155 sailors for months.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="BYPRODUCT DISPOSAL"
                        title="DISSOLVED H2 VENT"
                        statBadge="SILENT"
                        accent="brass"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_03_hull_ring.png")} style={{ width: 132, height: 132, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Hydrogen vents overboard in microscopic dissolved streams leaving zero sonar plume.</p>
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

        {/* BEAT 04B: Liquid Amine CO2 Scrubbers + 350°C Catalytic CO/H2 Burners */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_air_scrubbers_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ATMOSPHERE SCRUBBING LOOP"
                    headline="AMINE CO2 SCRUBBERS & 350°C BURNERS"
                    drawingNumber="BPE-28-33"
                    tone="deep-lab"
                  >
                    <ClosedLifeSupportLoopSim mode="air_scrubbers" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_air_qa_broll",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_11_steel_gauge_test.mp4"
                    imageSrc="media/ep28/broll_11_steel_gauge_test_poster.jpg"
                    fieldStamp="CABIN AIR MONITOR · CLEANER THAN CITY STREETS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="CATALYTIC OXIDIZER"
                      value="350°C"
                      sublabel="DESTROYS CO & H2 -> H2O + TRACE CO2"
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
      </TransitionSeries>
    </AbsoluteFill>
  );
};
