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
import { LogScaleRuler } from "../../components/v9";
import {
  BlueprintBarChart,
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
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
import { buildShotGrid, buildWeightedGrid, getEp25Chapter, splitBeatsToFive } from "./ep25Data";
import { GCansTempleVaultCad3D } from "./Ep25Cad3D";
import { EP25_SPECIMEN_STAGES, renderEp25SpecimenSvg } from "./Ep25Specimen";

const TRANS = 16;

export const Ep25Chapter06: React.FC = () => {
  const ch = getEp25Chapter("ch06");
  const fiveBeats = splitBeatsToFive(ch.beats); // [20.87, 11.83, 11.83, 20.53, 15.3] -> 5 sequences -> 4 transitions!
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 17 shots total, 5 live B-roll (broll_03, broll_04, broll_10, broll_14, broll_16 — all staggered, opener broll_10 distinct from Ch04 opener broll_14!)
  const g0 = buildWeightedGrid(seqDur[0], [4.4, 6.2, 4.4, 5.9]); // broll_10(2.4), SpecimenSpine 3, broll_14(2.6), Hagibis 68h flap
  const g1 = buildShotGrid(seqDur[1], 4); // 4 shots (raw 23.67/4=5.92s <= 6.13s broll_16): river chess compare, broll_16(1.6), borderless MLIT LogScaleRuler evidence, throttle flap
  const g2 = buildShotGrid(seqDur[2], 3); // 3 pure W1 shots: StagedBlueprintChart, 15 Tokyo Domes flap, flood drop bars
  const g3Safe = buildWeightedGrid(seqDur[3], [4.4, 5.8, 4.4, 5.9]); // broll_04(1.6), GCansTempleVaultCad3D, broll_03(1.6), -90% SplitFlap
  const g4Safe = buildShotGrid(seqDur[4], 3); // legacy BlueprintCompareBeat, cathedral closing plate, finale sentinel flap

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
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[2], durationFrames: 32, volume: 0.12 },
          { file: "audio/sfx/blueprint_unfold.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3Safe[1], durationFrames: 36, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: October 2019 Typhoon Hagibis 68-Hour Continuous Marathon (distinct Edo River opener broll_10!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_hagibis_edo_opener_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_10.mp4"
                    imageSrc="media/ep25/broll_10_poster.jpg"
                    fieldStamp="OCTOBER 2019 TYPHOON HAGIBIS • EDO RIVER TELEMETRY"
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="TYPHOON HAGIBIS (2019)"
                      value="68 HOURS"
                      sublabel="CONTINUOUS JET-TURBINE PUMP MARATHON"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_specimen_stage3",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-25"
                    specimenName="G-CANS SUBTERRANEAN FLOOD DISCHARGE SYSTEM"
                    stages={EP25_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.86}
                    renderSpecimenSvg={renderEp25SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch06_hagibis_surge_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_14.mp4"
                    imageSrc="media/ep25/broll_14_poster.jpg"
                    fieldStamp="SHOWA DISCHARGE SLUICE • 12.2 MILLION m³ CLEARED"
                    loopVideo={false}
                    startFromSec={2.6}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep25/cutout_02_pump_impeller.png"
                      position="bottom-left"
                      label="12.2 MILLION m³ MOVED"
                      sublabel="ZERO DOWNSTREAM DIKES BREACHED"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_hagibis_marathon_flap",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="OPS 25-06"
                    eyebrow="OCTOBER 2019 STRESS TEST"
                    headline="68 HOURS STRAIGHT THROUGH HAGIBIS"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 42, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="PUMP MARATHON" fromValue="0 HR" toValue="68 HR" accent="crimson" fontSize={72} width={410} flipFrame={8} />
                      <Img
                        src={staticFile("media/ep25/cutout_02_pump_impeller.png")}
                        style={{ width: 215, height: 215, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <BlueprintSplitFlap label="STORM WATER MOVED" fromValue="0 m³" toValue="12.2M m³" accent="brass" fontSize={68} width={430} flipFrame={14} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Control Room Hydraulic Chess Match & Borderless Direct-on-Grid MLIT LogScaleRuler Record */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_river_chess_compare",
                startFrame: g1[0],
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="OPS 25-06A"
                    eyebrow="SHOWA CENTRAL CONTROL ROOM DILEMMA"
                    headline="THE REAL-TIME HYDRAULIC CHESS MATCH"
                    tone="cyanotype"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="PUMP TOO SLOWLY" title="SUBURBS DROWN" statBadge="BASIN FLOOD" accent="crimson" width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Kasukabe and Nakagawa neighborhoods overflow if intake silos back up during peak rain.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_02_pump_impeller.png")}
                      style={{ width: 225, height: 225, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="PUMP TOO FAST" title="EDO LEVEE BREACH" statBadge="TOKYO RISK" accent="crimson" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Blasting 200 t/s into a cresting Edo River risks topping dikes guarding central Tokyo.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_tunnel_telemetry_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_16.mp4"
                    imageSrc="media/ep25/broll_16_poster.jpg"
                    fieldStamp="MINUTE-BY-MINUTE PUMP THROTTLING • RADAR & GAUGE SYNC"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={560}
                      y={320}
                      width={540}
                      height={240}
                      label="DYNAMICALLY FEATHERED 4-TURBINE FLOW"
                      color={V10_COLORS.brass}
                      startFrame={4}
                      durationFrames={72}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_mlit_evidence_scale",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="MLIT 25-06"
                    eyebrow="MLIT EDOGAWA RIVER OFFICE • VERIFIED LOGS"
                    headline="TWO DECADES OF PROVEN FLOOD DIVERSION"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 40, width: "100%", height: "100%", padding: "0 20px" }}>
                      <div style={{ flex: 1.15, display: "flex", justifyContent: "center" }}>
                        <LogScaleRuler
                          title="DISCHARGE LOG SCALE (m³)"
                          domainMin={100000}
                          domainMax={30000000}
                          activeValue={19000000}
                          accent={V10_COLORS.brass}
                          theme="dark"
                          markers={[
                            { value: 248500, label: "248,500 m³ · SURGE TANK" },
                            { value: 670000, label: "670,000 m³ · FULL TUNNEL" },
                            { value: 12200000, label: "12.2M m³ · 2019 HAGIBIS (68 HR)" },
                            { value: 19000000, label: "19.0M m³ · 2015 RECORD (15 DOMES)" },
                          ]}
                        />
                      </div>
                      <div style={{ flex: 0.9, display: "flex", flexDirection: "column", gap: 22, alignItems: "flex-start" }}>
                        <BlueprintSpecCard staggerFrames={3} eyebrow="ALL-TIME RECORD (2015)" title="19.0 MILLION m³" statBadge="15 TOKYO DOMES" accent="brass" width={500}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 20, color: V10_COLORS.line, lineHeight: 1.32 }}>
                            Twin September 2015 storm bands cleared continuously without breaching Edo River dikes.
                          </div>
                        </BlueprintSpecCard>
                        <BlueprintSpecCard staggerFrames={3} eyebrow="BASIN OUTCOME (2006–2025)" title="-90% FLOOD DAMAGE" statBadge="150+ RUNS" accent="crimson" width={500} revealStartFrame={6}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 20, color: V10_COLORS.line, lineHeight: 1.32 }}>
                            MLIT Kanto Bureau logs confirm a ~90% drop in flooded Nakagawa-Ayase homes.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_throttle_sync_flap",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CTL 25-06"
                    eyebrow="REAL-TIME RIVER BALANCING"
                    headline="FOUR PUMPS FEATHERED MINUTE BY MINUTE"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 42, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="EDO MARGIN" fromValue="RED" toValue="SAFE CREST" accent="brass" fontSize={64} width={430} flipFrame={8} />
                      <BlueprintSplitFlap label="PUMP UNITS" fromValue="1" toValue="1 TO 4" accent="crimson" fontSize={68} width={390} flipFrame={14} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Record 19 Million m³ (2015) vs 12.2 Million m³ (2019) Chart (3 pure W1 shots) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_storm_discharge_chart",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 25-06"
                    eyebrow="MLIT HISTORIC TYPHOON DISCHARGE VOLUMES"
                    headline="19 MILLION m³ = 15 TOKYO DOMES"
                    tone="lit-drafting"
                  >
                    <StagedBlueprintChart
                      title="MAJOR G-CANS FLOOD DISCHARGE EVENTS"
                      subtitle="MILLION CUBIC METERS PUMPED TO EDO RIVER"
                      maxValue={22}
                      calloutText="2015 RECORD: 19M m³"
                      calloutFrame={24}
                      series={[
                        {
                          name: "DISCHARGE VOLUME (MILLION m³)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 4,
                          points: [
                            { label: "2006", value: 4.5, displayValue: "4.5M" },
                            { label: "2011", value: 7.8, displayValue: "7.8M" },
                            { label: "2015", value: 19.0, displayValue: "19.0M" },
                            { label: "2019", value: 12.2, displayValue: "12.2M" },
                            { label: "2023", value: 9.4, displayValue: "9.4M" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_tokyo_domes_flap",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="REC 25-06"
                    eyebrow="SEPTEMBER 2015 ALL-TIME RECORD"
                    headline="FIFTEEN TOKYO DOMES PUMPED CLEAR"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 42, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="2015 RECORD" fromValue="0 m³" toValue="19M m³" accent="crimson" fontSize={72} width={410} flipFrame={8} />
                      <Img
                        src={staticFile("media/ep25/cutout_01_concrete_pillar.png")}
                        style={{ width: 145, height: 255, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <BlueprintSplitFlap label="EQUIVALENT" fromValue="1 DOME" toValue="15 DOMES" accent="brass" fontSize={70} width={420} flipFrame={14} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_flood_drop_bars",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 25-06B"
                    eyebrow="BEFORE VS AFTER G-CANS PROTECTION"
                    headline="BASIN FLOOD EXPOSURE CUT BY 90%"
                    tone="lit-drafting"
                  >
                    <BlueprintBarChart
                      title="NAKAGAWA-AYASE FLOOD DAMAGE INDEX (%)"
                      subtitle="MLIT POST-COMPLETION BASIN COMPARISON"
                      rows={[
                        { label: "PRE-G-CANS 1991 BASELINE", value: 100, displayValue: "100% RISK", tone: "crimson" },
                        { label: "POST-G-CANS RESIDUAL RISK", value: 10, displayValue: "~10% (-90%)", tone: "brass" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "horizontal" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 90% Flood Damage Reduction & Invisible Infrastructure Legacy */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_tokyo_basin_safe_broll",
                startFrame: g3Safe[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_04.mp4"
                    imageSrc="media/ep25/broll_04_poster.jpg"
                    fieldStamp="7 ACTIVATIONS PER YEAR • PROTECTING KANTO SINCE 2002"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="BASIN FLOOD DROP"
                      value="-90% HOMES"
                      sublabel="SLASHED DAMAGE ACROSS NAKAGAWA-AYASE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_temple_finale_cad3d",
                startFrame: g3Safe[1],
                cutAccent: "punch",
                render: () => (
                  <GCansTempleVaultCad3D
                    eyebrow="BURIED MEGACITY SHIELD"
                    title="WAITING IN DARKNESS FOR THE NEXT STORM"
                    drawingNumber="CAD 25-06 // $2.6B PHYSICS MACHINE"
                  />
                ),
              },
              {
                id: "ch06_sunny_tokyo_broll",
                startFrame: g3Safe[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_03.mp4"
                    imageSrc="media/ep25/broll_03_poster.jpg"
                    fieldStamp="SUNNY KANTO AFTERNOON • ZERO CLUE WHAT HIDES BELOW"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="SILENT SENTINEL"
                      value="~7× / YEAR"
                      sublabel="ACTIVATES AUTOMATICALLY IN STORM SEASON"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_impact_splitflap",
                startFrame: g3Safe[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="IMP 25-06B"
                    eyebrow="TWO DECADES OF PROVEN DEFENSE"
                    headline="FLOODED HOMES SLASHED BY 90 PERCENT"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="2015 RECORD" fromValue="0 m³" toValue="19M m³" accent="brass" fontSize={70} width={380} flipFrame={8} />
                      <BlueprintSplitFlap label="FLOOD DROP" fromValue="0%" toValue="-90%" accent="crimson" fontSize={72} width={380} flipFrame={15} />
                      <BlueprintSplitFlap label="ACTIVATIONS" fromValue="0" toValue="150+" accent="brass" fontSize={72} width={380} flipFrame={22} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Closing Synthesis — Quiet Park Above, $2.6B Physics Machine Below */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_legacy_compare",
                startFrame: g4Safe[0],
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="END 25-06C"
                    eyebrow="THE FULL G-CANS ENGINEERING STACK"
                    headline="FIVE MECHANISMS WORKING AS ONE SHIELD"
                    tone="cyanotype"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="CAPTURE & CONVEY" title="VORTEX + 6.3 km TUBE" statBadge="-50 m DEEP" accent="brass" width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Passive weirs, spiral drop shafts, and slurry-bored concrete rings drain five rivers beneath Route 16.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_01_concrete_pillar.png")}
                      style={{ width: 155, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="ANCHOR & EJECT" title="59 PILLARS + 4 JETS" statBadge="200 t/s LIFT" accent="crimson" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        29,500 tons of pillar ballast stop buoyancy while 56,000 hp of jet turbines clear a pool every second.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_cathedral_closing_plate",
                startFrame: g4Safe[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep25/plate_01_gcans_cathedral.jpg"
                    fieldStamp="KASUKABE UNDERGROUND TEMPLE • TOKYO'S SILENT SENTINEL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BURIED MEGACITY ARMOR"
                      value="$2.6 BILLION"
                      sublabel="INVISIBLE ON SUNNY DAYS · UNSTOPPABLE IN TYPHOONS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_finale_splitflap",
                startFrame: g4Safe[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="BPE 25 // FINALE"
                    eyebrow="50 METERS BENEATH KASUKABE"
                    headline="TOKYO'S HIDDEN $2.6B FLOOD CATHEDRAL"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="DEPTH" fromValue="0 m" toValue="50 m" accent="brass" fontSize={72} width={380} flipFrame={8} />
                      <BlueprintSplitFlap label="PILLARS" fromValue="0" toValue="59" accent="brass" fontSize={72} width={360} flipFrame={15} />
                      <BlueprintSplitFlap label="DISCHARGE" fromValue="0 t/s" toValue="200 t/s" accent="crimson" fontSize={72} width={400} flipFrame={22} />
                    </div>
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
