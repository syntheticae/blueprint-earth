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
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildWeightedGrid, getEp27Chapter } from "./ep27Data";
import { LandfillGasWellTurbineCad3D } from "./Ep27Cad3D";
import { MethaneWellAndCapClosureSim } from "./Ep27Sims";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep27Chapter05: React.FC = () => {
  const ch = getEp27Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beats: [18.9, 16.37, 27.63, 20.6, 4.8] -> 4+3+5+4+1 = 17 shots
  // 6 B-roll (ALL 2nd use @ startFromSec=1.8, strictly <=4.7s, ZERO overlap w/ Ch04): 15,16,17,09,11,08!
  const g0 = buildWeightedGrid(seqDur[0], [4.7, 4.7, 4.7, 4.8]);
  const g1 = buildWeightedGrid(seqDur[1], [6.0, 4.4, 5.9]);
  const g2 = buildWeightedGrid(seqDur[2], [6.0, 5.8, 5.8, 4.4, 5.6]);
  const g3 = buildWeightedGrid(seqDur[3], [4.4, 6.2, 4.4, 5.6]);
  const g4 = buildWeightedGrid(seqDur[4], [4.8]);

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
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + g1[0], durationFrames: 32, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 32, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Methane Hazard — 28× Greenhouse Heat & 5-15% Explosive Band */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_methane_plant_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_15_methane_blue_flame.mp4"
                    imageSrc="media/ep27/broll_15_methane_blue_flame_poster.jpg"
                    fieldStamp="UNTAMED LANDFILL METHANE · DUAL HAZARD"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="100-YEAR HEAT TRAP"
                      value="28× CO2"
                      sublabel="PLUS 5–15% EXPLOSIVE IN AIR"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={98}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_gwp_barchart",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ATMOSPHERIC HEAT TRAPPING"
                    headline="METHANE TRAPS 28× MORE HEAT THAN CO2"
                    drawingNumber="BPE-27-36"
                    tone="deep-lab"
                  >
                    <BlueprintBarChart
                      title="100-YEAR GLOBAL WARMING POTENTIAL (GWP-100)"
                      subtitle="CAPTURING & BURNING CH4 SLASHES CLIMATE IMPACT DRAMATICALLY"
                      maxValue={32}
                      width={1320}
                      height={540}
                      rows={[
                        { label: "CARBON DIOXIDE (CO2 BASELINE)", value: 1.0, displayValue: "1× BASELINE", tone: "cyan" },
                        { label: "VENTED LANDFILL METHANE (CH4)", value: 28.0, displayValue: "28× HEAT TRAP", tone: "crimson" },
                      ]}
                      startFrame={3}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_soil_migration_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_08_heavy_rain_puddle.mp4"
                    imageSrc="media/ep27/broll_08_heavy_rain_puddle_poster.jpg"
                    fieldStamp="LATERAL GAS MIGRATION · SOIL SEAMS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="FLAMMABLE BAND"
                      value="5–15% CH4"
                      sublabel="ONE PILOT LIGHT IGNITES BASEMENTS"
                      position="bottom-right"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={98}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_explosive_splitflap",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="EXPLOSIVE CONCENTRATION WINDOW"
                    headline="5% TO 15% METHANE IN AIR IGNITES"
                    drawingNumber="BPE-27-37"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="0% CH4"
                        toValue="5–15%"
                        label="SUBSURFACE MIGRATION EXPLOSION BAND"
                        accent="crimson"
                        flipFrame={4}
                        flipDuration={18}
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

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Auger Drilling 30–60 m Vertical Extraction Wells + 3D CAD #2 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_gas_well_cad3d",
                startFrame: g1[0],
                render: () => <LandfillGasWellTurbineCad3D focus="wellhead" />,
              },
              {
                id: "ch05_well_pipes_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_09_drainage_pipe_runoff.mp4"
                    imageSrc="media/ep27/broll_09_drainage_pipe_runoff_poster.jpg"
                    fieldStamp="PERFORATED EXTRACTION CASINGS · 30–60 m"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep27/cutout_wellhead.png"
                      position="bottom-left"
                      label="WELLHEAD MANIFOLD"
                      sublabel="LINKS HUNDREDS OF VERTICAL SHAFTS"
                      accent="brass"
                      startFrame={4}
                      durationFrames={88}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_well_spec_cards",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="VERTICAL EXTRACTION ARCHITECTURE"
                    headline="HUNDREDS OF 30–60 m GRAVEL-PACKED WELLS"
                    drawingNumber="BPE-27-38"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="SUBSURFACE SHAFT"
                        title="30–60 m AUGER BORE"
                        statBadge="PERFORATED"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep27/cutout_perforated_pipe.png")} style={{ width: 145, height: 115, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Slotted HDPE casings packed in coarse gravel pull gas from deep waste lifts.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="SURFACE CONTROL"
                        title="HEADER MANIFOLD"
                        statBadge="-5 kPa"
                        accent="brass"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep27/cutout_wellhead.png")} style={{ width: 105, height: 145, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Individual throttle valves and pressure ports balance vacuum site-wide.</p>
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

        {/* BEAT 03: The Vacuum Tightrope (-5 kPa Safe vs >65°C Oxygen Fire) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_vacuum_tightrope_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEGATIVE-PRESSURE CONTROL"
                    headline="PULL TOO WEAK -> LEAKS · TOO HARD -> FIRE"
                    drawingNumber="BPE-27-40"
                    tone="deep-lab"
                  >
                    <MethaneWellAndCapClosureSim mode="vacuum_tightrope" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_runaway_chart",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OXYGEN INTRUSION THRESHOLD"
                    headline="EXCESS VACUUM DRIVES CORE PAST 65°C"
                    drawingNumber="BPE-27-41"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="WASTE CORE TEMPERATURE (°C) VS INGESTED OXYGEN (%)"
                      subtitle="AEROBIC RUNAWAY IGNITES SMOLDERING FIRES THAT CHEW THROUGH LINERS"
                      maxValue={100}
                      width={1320}
                      height={540}
                      series={[
                        {
                          name: "CORE TEMPERATURE (°C)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 4,
                          revealDurationFrames: 34,
                          points: [
                            { label: "0.2% O2 (-5 kPa)", value: 52, displayValue: "52°C SAFE" },
                            { label: "1.0% O2", value: 55, displayValue: "55°C PEAK" },
                            { label: "3.0% O2", value: 68, displayValue: "68°C ALERT" },
                            { label: "6.0% O2 (-15 kPa)", value: 92, displayValue: ">90°C FIRE" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_vacuum_versus",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="WEEKLY WELLHEAD TUNING"
                    headline="-5 kPa HARVEST VS OVER-VACUUM FIRE"
                    drawingNumber="BPE-27-42"
                    tone="lit-drafting"
                    cutoutSrc="media/ep27/cutout_wellhead.png"
                    connectorLabel="O2 GUARD"
                    leftCard={{
                      eyebrow: "OVER-SUCTION",
                      title: "-15 kPa AIR INTAKE",
                      statBadge: "> 65°C FIRE",
                      accent: "crimson",
                      debunked: true,
                      body: "Sucks outside oxygen into hot waste, triggering years-long subterranean fires.",
                    }}
                    rightCard={{
                      eyebrow: "TUNED MANIFOLD",
                      title: "-5 kPa BALANCED",
                      statBadge: "O2 < 1%",
                      accent: "brass",
                      body: "Captures 50% CH4 cleanly while weekly O2 and CO meters verify anaerobic safety.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_lab_o2_broll",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_17_lab_water_test.mp4"
                    imageSrc="media/ep27/broll_17_lab_water_test_poster.jpg"
                    fieldStamp="WEEKLY O2 & CO WELLHEAD TELEMETRY"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="SAFE VACUUM TARGET"
                      value="-5 kPa"
                      sublabel="O2 & CO METERS CHECKED WEEKLY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={98}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_neg5_splitflap",
                startFrame: g2[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="PRECISION WELLHEAD SUCTION"
                    headline="GENTLE NEGATIVE PRESSURE KEEPS AIR OUT"
                    drawingNumber="BPE-27-43"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="55°C"
                        toValue="-5 kPa"
                        label="SAFE VACUUM BELOW 65°C RUNAWAY LIMIT"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={18}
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

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Siloxane Scrubbers -> Reciprocating Engines / Turbines -> 20,000+ Homes */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_scrubber_plant_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_11_wastewater_plant.mp4"
                    imageSrc="media/ep27/broll_11_wastewater_plant_poster.jpg"
                    fieldStamp="CHILLER SKIDS & CARBON SILOXANE BEDS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="GAS PRE-CLEANING"
                      value="SILOXANES OUT"
                      sublabel="STOPS GLASS SAND INSIDE CYLINDERS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_turbine_cad3d",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => <LandfillGasWellTurbineCad3D focus="turbine" />,
              },
              {
                id: "ch05_power_grid_broll",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_16_power_substation.mp4"
                    imageSrc="media/ep27/broll_16_power_substation_poster.jpg"
                    fieldStamp="LANDFILL GAS-TO-ENERGY · GRID SUBSTATION"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="PUENTE HILLS & APEX"
                      value="20,000+ HOMES"
                      sublabel="POWERED FROM YESTERDAY'S TRASH"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_homes_splitflap",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WASTE-TO-MEGAWATTS OUTPUT"
                    headline="SCRUBBED METHANE POWERS ENTIRE TOWNS"
                    drawingNumber="BPE-27-45"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="0 MW"
                        toValue="20,000+"
                        label="HOMES POWERED PER MAJOR LANDFILL COMPLEX"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={18}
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

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Bridge to Ch06 Final Cap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_bridge_cap",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep27/plate_freshkills_park.jpg"
                    fieldStamp="NEXT · CHAPTER 06 · SEALING THE 100 m LID"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FINAL CLOSURE"
                      value="1 mm LLDPE"
                      sublabel="STRETCHY UMBRELLA CAP + PARKLAND"
                      position="bottom-left"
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
