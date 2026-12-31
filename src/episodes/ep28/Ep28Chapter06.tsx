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
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp28Chapter, splitBeatsToFive } from "./ep28Data";
import { ClosedLifeSupportLoopSim } from "./Ep28Sims";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep28Chapter06: React.FC = () => {
  const ch = getEp28Chapter("ch06");
  const fiveBeats = splitBeatsToFive(ch.beats);
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats [12.97, 12.96, 17.0, 18.27, 24.67] -> 2+2+3+3+4 = 14 shots (ALL <= 6.5s!)
  // 4 B-roll (ALL 2nd-use @ startFromSec=1.8, ZERO overlap w/ Ch05): 06, 07, 13, 15!
  const g0 = buildShotGrid(seqDur[0], 2);
  const g1 = buildShotGrid(seqDur[1], 2);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 4);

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
          { file: "audio/sfx/breaker_snap.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/sonar_ping.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[2], durationFrames: 34, volume: 0.11 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01A: April 10, 1963 — USS Thresher Deep Dive Trials Off New England */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_thresher_map",
                startFrame: g0[0],
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="APRIL 10, 1963 · NORTH ATLANTIC DEEP TRIALS"
                    title="USS THRESHER DIVE SITE & ATLANTIC SUB BASES"
                    center={[-68.6, 41.8]}
                    scale={2150}
                    pins={[
                      { name: "USS THRESHER (1963)", lon: -65.0, lat: 41.77, tag: "300 m TEST DIVE LOSS", accent: true, labelSide: "right" },
                      { name: "PORTSMOUTH YARD", lon: -70.74, lat: 43.08, tag: "TRIAL DEPARTURE", accent: false, labelSide: "top" },
                      { name: "GROTON SUB BASE", lon: -72.09, lat: 41.39, tag: "SUBSAFE HQ", accent: false, labelSide: "left" },
                    ]}
                    arcs={[
                      { from: [-70.74, 43.08], to: [-65.0, 41.77], label: "350 km EAST", startFrame: 6, durationFrames: 34, accent: true },
                    ]}
                  />
                ),
              },
              {
                id: "ch06_valve_failure_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_15_pipeline_valve.mp4"
                    imageSrc="media/ep28/broll_15_pipeline_valve_poster.jpg"
                    fieldStamp="ENGINE ROOM SEAWATER PIPE · 3.0 MPa JOINT"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="APRIL 10, 1963"
                      value="3.0 MPa JET"
                      sublabel="SILVER-BRAZED PIPE JOINT RUPTURED"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 01B: Electrical Panel Short -> Reactor SCRAM Shutdown */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_scram_cards",
                startFrame: g1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="CASCADE AT TEST DEPTH"
                    headline="ONE LEAKED JOINT KILLED MAIN PROPULSION"
                    drawingNumber="BPE-28-34"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="STEP 1 · RUPTURE"
                        title="SILVER-BRAZED PIPE"
                        statBadge="3.0 MPa"
                        accent="crimson"
                        debunked
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_03_hull_ring.png")} style={{ width: 132, height: 132, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>High-pressure seawater spray drenched vital engine-room electrical switchboards.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="STEP 2 · SCRAM"
                        title="REACTOR SHUTDOWN"
                        statBadge="0 THRUST"
                        accent="crimson"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_02_pumpjet_rotor.png")} style={{ width: 132, height: 132, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Automatic protection tripped main shaft thrust while the boat was sinking heavy.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_blow_turbulence_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_13_boiling_water.mp4"
                    imageSrc="media/ep28/broll_13_boiling_water_poster.jpg"
                    fieldStamp="EMERGENCY BALLAST BLOW · MOIST AIR EXPANSION"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="JOULE-THOMSON CHILL"
                      value="ICE PLUG"
                      sublabel="MOISTURE FROZE NARROW STRAINERS SHUT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Frozen Strainers & 129 Souls Lost -> SUBSAFE Mandate */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_subsafe_blow_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FAILURE ANALYSIS TO REDESIGN"
                    headline="FROZEN STRAINERS VS WIDE-BORE DRY AIR"
                    drawingNumber="BPE-28-35"
                    tone="deep-lab"
                  >
                    <ClosedLifeSupportLoopSim mode="subsafe_blow" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_subsafe_source_card",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="U.S. NAVAL SEA SYSTEMS COMMAND · NAVSEA"
                    dateLabel="JUNE 3, 1963 · SUBSAFE CERTIFICATION PROGRAM"
                    headline="ZERO UNCERTIFIED SEAWATER BOUNDARIES"
                    quoteLines={[
                      "Every pipe, valve, and weld holding ocean pressure must pass",
                      "full-penetration ultrasonic inspection and mill-to-hull audit.",
                    ]}
                    highlightPhrase="full-penetration ultrasonic inspection"
                    citation="NAVSEA 0924-062-0010 · MANDATED AFTER USS THRESHER"
                    pointerLabel="SUBSAFE LAW"
                    companionStickerSrc="media/ep28/cutout_03_hull_ring.png"
                  />
                ),
              },
              {
                id: "ch06_subsafe_weld_broll",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_06_steel_welding_beam.mp4"
                    imageSrc="media/ep28/broll_06_steel_welding_beam_poster.jpg"
                    fieldStamp="SUBSAFE MANDATE · FULL-PENETRATION WELDS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="HULL BOUNDARY QA"
                      value="100% X-RAY"
                      sublabel="ULTRASONIC SCANS ON EVERY SEAWATER JOINT"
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

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Full-Penetration Welds & Mill-to-Hull Alloy Traceability */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_thresher_vs_subsafe_versus",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="THE 1963 ENGINEERING WATERSHED"
                    headline="1963 BRAZED JOINTS VS SUBSAFE WELDED STEEL"
                    drawingNumber="BPE-28-36"
                    tone="lit-drafting"
                    cutoutSrc="media/ep28/cutout_03_hull_ring.png"
                    connectorLabel="1963"
                    leftCard={{
                      eyebrow: "PRE-1963 PRACTICE",
                      title: "SILVER-BRAZED PIPES",
                      statBadge: "RUPTURED",
                      accent: "crimson",
                      debunked: true,
                      body: "Brazed seams and moist narrow air strainers created a fatal cascade at 300 m.",
                    }}
                    rightCard={{
                      eyebrow: "SUBSAFE STANDARD",
                      title: "FULL-PENETRATION WELDS",
                      statBadge: "100% AUDIT",
                      accent: "brass",
                      body: "Every hull valve carries ultrasonic scans, dry-air blow lines, and mill traceability.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_grinding_qa_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_07_steel_grinding.mp4"
                    imageSrc="media/ep28/broll_07_steel_grinding_poster.jpg"
                    fieldStamp="MATERIAL TRACEABILITY · STEEL MILL TO PRESSURE HULL"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep28/cutout_01_elastomer_mount.png"
                      position="bottom-left"
                      label="MILL TRACEABILITY"
                      sublabel="EVERY BOLT & VALVE LOGGED"
                      accent="brass"
                      startFrame={4}
                      durationFrames={98}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_drydock_audit_plate",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep28/plate_02_hull_drydock.jpg"
                    fieldStamp="SUBSAFE RECERTIFICATION · EVERY SINGLE OVERHAUL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO LOSSES SINCE 1963"
                      value="SUBSAFE"
                      sublabel="GOLD STANDARD OF DEEP-SEA RELIABILITY"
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

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Emergency Blow Recovery & The Only Real Limit: Food in the Galley */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_emergency_blow_flap",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WIDE-BORE DRY-AIR RECOVERY"
                    headline="EJECTING HUNDREDS OF TONS IN SECONDS"
                    drawingNumber="BPE-28-37"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="1963"
                        toValue="SUBSAFE"
                        label="WIDE-BORE DRY AIR SURGES 18,750 t SKYWARD"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={18}
                        width={540}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep28/cutout_02_pumpjet_rotor.png")}
                        style={{ width: 260, height: 260, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_anechoic_close_plate",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep28/plate_03_anechoic_tiles.jpg"
                    fieldStamp="STEEL · RUBBER · PUMP-JET · ELECTROLYSIS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ACOUSTIC STEALTH"
                      value="95 dB"
                      sublabel="QUIETER THAN OCEAN WAVES AT 300 m"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_galley_limit_cards",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE FINAL CONSTRAINT"
                    headline="ONLY FRESH FOOD LIMITS A 90-DAY PATROL"
                    drawingNumber="BPE-28-38"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="SOLVED BY PHYSICS"
                        title="POWER, AIR & SILENCE"
                        statBadge="30 YEARS"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_01_elastomer_mount.png")} style={{ width: 138, height: 118, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>HY-100 steel, rubber rafts, pump-jets, and seawater electrolysis run non-stop.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="HUMAN LIMIT"
                        title="GALLEY PROVISIONING"
                        statBadge="90 DAYS"
                        accent="brass"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_03_hull_ring.png")} style={{ width: 132, height: 132, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>When 18,750 tons vanish 300 m down, only meals for 155 sailors bring them home.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_resolve_sub_plate",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep28/plate_01_sub_surface.jpg"
                    fieldStamp="18,750 TONS · VANISHED 300 m BENEATH THE WAVES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE SILENT HULL"
                      value="300 m DOWN"
                      sublabel="QUIETER THAN THE OCEAN AROUND YOU"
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
