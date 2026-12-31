import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  PrimarySourceProofCard,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp33Chapter } from "./ep33Data";
import { DalzielHeartbeatCurveSim, FaultReturnCircuitSim } from "./Ep33Sims";

const TRANS = 16;

export const Ep33Chapter05: React.FC = () => {
  const ch = getEp33Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  // Split Beat 01 (~24.7s) into 2 sequences -> 5 sequences = 4 transitions!
  const b0A = Math.round((seqDur[0] + TRANS) / 2);
  const b0B = seqDur[0] + TRANS - b0A;
  const splitSeqs = [b0A, b0B, seqDur[1], seqDur[2], seqDur[3]];
  const transitionTriggers = computeTransitionTriggerFrames(splitSeqs, TRANS);

  // 5 sequences -> 3+3+4+4+5 = 19 shots (ALL <= 5.2s <= 6.2s)
  // Non-adjacent Ch05 clips: 07(s), 17(s), 18(s), 19(s) (ZERO overlap with Ch04 or Ch06!)
  const g0a = buildShotGrid(splitSeqs[0], 3);
  const g0b = buildShotGrid(splitSeqs[1], 3);
  const g1 = buildShotGrid(splitSeqs[2], 3);
  const g2 = buildShotGrid(splitSeqs[3], 4);
  const g3 = buildShotGrid(splitSeqs[4], 4);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: g0a[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: splitSeqs[0] + splitSeqs[1] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: splitSeqs[0] + splitSeqs[1] + splitSeqs[2] + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* SEQ 01 (Beat 01A): Charles Dalziel 1961 Heartbeat Curve */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01a_switchgear_stagger",
                startFrame: g0a[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_17_breaker_switchgear.mp4"
                    imageSrc="media/ep33/broll_17_breaker_switchgear_poster.jpg"
                    fieldStamp="RACE AGAINST TIME · PROTECTIVE RELAYS VS HEARTBEAT"
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="1961 DALZIEL LAW"
                      value="116 / √t mA"
                      sublabel="SURVIVAL SCALES WITH INVERSE SQUARE ROOT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01a_dalziel_primary_source",
                startFrame: g0a[1],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="CHARLES DALZIEL · UC BERKELEY / IEEE STD 80"
                    dateLabel="1961 FIBRILLATION STUDY"
                    headline="HEART FIBRILLATION CURRENT THRESHOLD"
                    quoteLines={[
                      "For 99.5% of 50 kg workers, non-fibrillating body current obeys I_B = 0.116 / √t:",
                      "500 ms exposure limits survival to 164 mA; clearing in 50 ms raises the ceiling to 519 mA.",
                    ]}
                    highlightPhrase="519 mA"
                    citation="Dalziel & Lee (1961) — Incorporated into IEEE Std 80 §6.1"
                  />
                ),
              },
              {
                id: "ch05_b01a_dalziel_sim",
                startFrame: g0a[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ANALYTICAL HEART THRESHOLD"
                    headline="500 ms EXPOSURE KILLS AT JUST 164 mA"
                    drawingNumber="BPE-33-30"
                  >
                    <DalzielHeartbeatCurveSim />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* SEQ 02 (Beat 01B): 10× Faster Clearing = 3.16× Survival Margin */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01b_dalziel_splitflap",
                startFrame: g0b[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="10× FASTER CLEARING = 3.16× MARGIN"
                    headline="500 ms (164 mA) vs 50 ms (519 mA)"
                    drawingNumber="BPE-33-31"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_insulator.png")}
                        style={{ width: 280, height: 420, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 780 }}>
                        <BlueprintSplitFlap
                          label="SAFE BODY CURRENT CEILING (50 kg)"
                          fromValue="164 mA"
                          toValue="519 mA"
                          accent="brass"
                          flipFrame={10}
                          width={780}
                          fontSize={62}
                        />
                        <BlueprintSpecCard
                          eyebrow="DALZIEL INVERSE √t LAW"
                          title="3 CYCLES @ 60 Hz"
                          statBadge="3.16× SAFER"
                          accent="brass"
                          width={780}
                          staggerFrames={0}
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.44, color: V10_COLORS.line }}>
                            Cutting fault duration 10× from 500 ms down to 50 ms raises a worker's survivable fibrillation current ceiling from 164 mA to 519 mA.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b01b_dalziel_curve_hold",
                startFrame: g0b[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="INVERSE SQUARE-ROOT LAW"
                    headline="TIME IS THE FOURTH DIMENSION OF SAFETY"
                    drawingNumber="BPE-33-31B"
                  >
                    <DalzielHeartbeatCurveSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b01b_conductor_stagger",
                startFrame: g0b[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_07_conductor_spans.mp4"
                    imageSrc="media/ep33/broll_07_conductor_spans_poster.jpg"
                    fieldStamp="60 Hz AC WAVEFORM · 3 CYCLES = 50 MILLISECONDS"
                    loopVideo={false}
                    startFromSec={1.5}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* SEQ 03 (Beat 02): 15 ms Differential Relay + 50 ms SF6 Breaker Clear */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_slow_vs_sf6",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="PROTECTIVE CLEARING SPEED"
                    headline="500 ms SLOW TRIP vs 50 ms SF6 CLEAR"
                    drawingNumber="BPE-33-32"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep33/cutout_insulator.png"
                    leftCard={{
                      eyebrow: "0.5 s SLOW FAULT",
                      title: "164 mA CEILING",
                      statBadge: "30 CYCLES",
                      debunked: true,
                      accent: "crimson",
                      body: "Half a second overlaps the heart's vulnerable T-wave window, triggering fatal fibrillation easily.",
                    }}
                    rightCard={{
                      eyebrow: "DIGITAL RELAY + SF6",
                      title: "519 mA CEILING",
                      statBadge: "3 CYCLES · 50 ms",
                      accent: "brass",
                      body: "Relays trip in 15 ms and blast pressurized SF6 gas across contacts to kill the arc within 50 ms.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_b02_dalziel_sim_focus",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BEATING THE HEARTBEAT"
                    headline="10× FASTER TRIP GIVES 3.16× MARGIN"
                    drawingNumber="BPE-33-33"
                  >
                    <DalzielHeartbeatCurveSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_relay_spec_card",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ARC EXTINCTION HARDWARE"
                    headline="PRESSURIZED SF6 SNUFFS 20 kA PLASMA"
                    drawingNumber="BPE-33-33B"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_insulator.png")}
                        style={{ width: 250, height: 390, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ width: 660 }}>
                        <BlueprintSpecCard
                          eyebrow="HIGH-SPEED GRID PROTECTION"
                          title="15 ms SENSE · 50 ms OPEN"
                          statBadge="3 CYCLES @ 60 Hz"
                          accent="brass"
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, lineHeight: 1.48, color: V10_COLORS.line }}>
                            Differential relays compare incoming and outgoing phase currents thousands of times per second, blasting open SF6 interrupters before a heartbeat completes.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* SEQ 04 (Beat 03): Pacific DC Intertie (Celilo, OR -> Sylmar, CA, 1,362 km) */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03_hydro_dam_stagger",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_18_hydro_dam_tower.mp4"
                    imageSrc="media/ep33/broll_18_hydro_dam_tower_poster.jpg"
                    fieldStamp="COLUMBIA RIVER HYDRO · CELILO, OREGON ±500 kV CONVERTER"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="PACIFIC DC INTERTIE"
                      value="1,362 km"
                      sublabel="±500 kV DIRECT CURRENT · OREGON TO LOS ANGELES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_intertie_map",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CONTINENTAL EARTH-RETURN PROOF"
                    headline="PACIFIC DC INTERTIE: 1,362 km RETURN"
                    drawingNumber="BPE-33-34M"
                  >
                    <BlueprintMapCanvas
                      center={[-119.4, 40.0]}
                      scale={1650}
                      pins={[
                        { name: "CELILO, OR", lon: -121.14, lat: 45.64, tag: "0.2 Ω RING", accent: true, labelSide: "left" },
                        { name: "SYLMAR, CA", lon: -118.49, lat: 34.31, tag: "COASTAL END", accent: true, labelSide: "right" },
                      ]}
                      arcs={[
                        { from: [-121.14, 45.64], to: [-118.49, 34.31], label: "3.1 kA", accent: true },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b03_hvdc_plate",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep33/plate_03_hvdc_converter_yard.jpg"
                    fieldStamp="CELILO HVDC CONVERTER STATION · COLUMBIA RIVER GORGE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="0.2 Ω ELECTRODE"
                      sublabel="INJECTS 3,100 A INTO BEDROCK"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep33/cutout_copper_weld.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_intertie_card",
                startFrame: g2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MONOPOLAR EMERGENCY MODE"
                    headline="BEDROCK BECOMES A 1,362 km RETURN WIRE"
                    drawingNumber="BPE-33-34N"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_copper_weld.png")}
                        style={{ width: 410, height: 340, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ width: 640 }}>
                        <BlueprintSpecCard
                          eyebrow="PACIFIC DC INTERTIE"
                          title="0.2 Ω CARBON RINGS"
                          statBadge="3,100 A THROUGH CRUST"
                          accent="brass"
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, lineHeight: 1.48, color: V10_COLORS.line }}>
                            When one overhead ±500 kV pole trips offline, massive buried ground electrodes return 3,100 A straight through western bedrock back to Los Angeles.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* SEQ 05 (Beat 04): 3,100 A Continental Earth Return Proves Dirt Is a Wire (5 shots -> 4.9s) */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_valley_river_stagger",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_19_grid_valley_river.mp4"
                    imageSrc="media/ep33/broll_19_grid_valley_river_poster.jpg"
                    fieldStamp="DEEP BEDROCK CONDUCTION · 1,362 km PLANETARY LOOP"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="GROUND ELECTRODE"
                      value="0.2 Ω RING"
                      sublabel="BURIED CARBON RING CLOSES THE LOOP"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_return_sim_continental",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE ULTIMATE PROOF"
                    headline="EARTH CARRIES 3,100 A — NEVER ABSORBS"
                    drawingNumber="BPE-33-34C"
                  >
                    <FaultReturnCircuitSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_intertie_splitflap",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CONTINENTAL MONOPOLAR RETURN"
                    headline="3,100 A CLOSES A PLANETARY CIRCUIT"
                    drawingNumber="BPE-33-34D"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_copper_weld.png")}
                        style={{ width: 410, height: 350, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 780 }}>
                        <BlueprintSplitFlap
                          label="EMERGENCY BEDROCK RETURN CURRENT"
                          fromValue="0.2 Ω"
                          toValue="3,100 A"
                          accent="brass"
                          flipFrame={10}
                          width={780}
                          fontSize={62}
                        />
                        <BlueprintSpecCard
                          eyebrow="CELILO, OR ↔ SYLMAR, CA"
                          title="CONTINENTAL BEDROCK LOOP"
                          statBadge="1,362 km RETURN"
                          accent="brass"
                          width={780}
                          staggerFrames={0}
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.44, color: V10_COLORS.line }}>
                            0.2 Ω buried carbon ground electrodes route 3,100 A straight through western bedrock back to Los Angeles — proving earth conducts, never absorbs.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_hvdc_plate_2",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep33/plate_03_hvdc_converter_yard.jpg"
                    fieldStamp="ZERO BLACKOUT · CONTINENTAL CIRCUIT CLOSED VIA EARTH"
                    loopVideo={false}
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
