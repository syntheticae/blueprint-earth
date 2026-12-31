import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  TelemetryCountdownHook,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintBarChart,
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
import { buildShotGrid, getEp36Chapter } from "./ep36Data";
import { MeanderAntennaCad3D } from "./Ep36Cad3D";
import { AdaptiveFreqHoppingSim, MicrowaveInterferenceSim } from "./Ep36Sims";

const TRANS = 16;

export const Ep36Chapter01: React.FC = () => {
  const ch = getEp36Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions natively (5+3+3+3+3 = 17 shots, >= 7 rapid cuts in 0-30s)
  // ODD-group live clips (1st use): broll_01, 02, 03, 04, 05, 09 (0 overlap with Ch02!)
  const g0 = buildShotGrid(seqDur[0], 5);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 3);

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
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: TelemetryCountdownHook Daylight Cold Open (Rotated Archetype) — 1,600 hops/s */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b01_telemetry_open",
                startFrame: g0[0],
                render: () => (
                  <TelemetryCountdownHook
                    videoSrc="media/ep36/broll_01_earbuds_park.mp4"
                    imageSrc="media/ep36/broll_01_earbuds_park_poster.jpg"
                    startValue={0}
                    targetValue={1600}
                    unit="hops/s"
                    label="BLUETOOTH FREQUENCY HOPPING IN 2.4 GHz AIR"
                    subline="1 mW WHISPER DODGING 50 ROARING Wi-Fi ROUTERS"
                    thresholdBadge="625 μs SLOT · 79 LANES"
                    accent={V10_COLORS.brass}
                  />
                ),
              },
              {
                id: "ch01_b01_cafe_barista_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_03_cafe_barista.mp4"
                    imageSrc="media/ep36/broll_03_cafe_barista_poster.jpg"
                    fieldStamp="PACKED URBAN COFFEE SHOP · 50+ COMPETING 2.4 GHz RADIOS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CROWDED PUBLIC AIR"
                      value="50+ SIGNALS"
                      sublabel="LAPTOPS, PHONES, ROUTERS & OVENS IN ONE STRIP"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_wifi_vs_bluetooth",
                startFrame: g0[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE RADIO POWER PARADOX"
                    headline="100 mW Wi-Fi vs 1 mW BLUETOOTH"
                    drawingNumber="BPE-36-01"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep36/cutout_earbud_pcb.png"
                    leftCard={{
                      eyebrow: "ROARING ROUTERS",
                      title: "100 mW Wi-Fi BLAST",
                      statBadge: "100× LOUDER",
                      debunked: true,
                      accent: "crimson",
                      body: "Home and café routers shout across wide 22 MHz lanes, burying fixed weak signals.",
                    }}
                    rightCard={{
                      eyebrow: "CLASS 2 EARBUDS",
                      title: "1 mW AGILE WHISPER",
                      statBadge: "1,600 hops/s",
                      accent: "brass",
                      body: "Instead of yelling louder, your earbuds jump away every 625 μs before noise can stick.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_b01_airport_terminal_broll",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_05_airport_terminal.mp4"
                    imageSrc="media/ep36/broll_05_airport_terminal_poster.jpg"
                    fieldStamp="AIRPORT CONCOURSE · HUNDREDS OF TRANSMITTERS SHARING 83.5 MHz"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="5 g WIRELESS EARBUD"
                      sublabel="SURVIVES 100× STRONGER NOISE"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep36/cutout_earbud_pcb.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_cafe_plate",
                startFrame: g0[4],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep36/plate_01_cafe_commuter.png"
                    fieldStamp="EVERYDAY RF TRAFFIC JAM · ZERO WIRES · ZERO DROPPED NOTES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="UNLICENSED SPECTRUM"
                      value="83.5 MHz"
                      sublabel="ONE NARROW SLICE OF AIR SHARED BY EVERY DEVICE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Crowd Chaos — Dozens of Gadgets Jammed Into One Narrow Strip */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b02_cafe_laptop_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_04_cafe_laptop.mp4"
                    imageSrc="media/ep36/broll_04_cafe_laptop_poster.jpg"
                    fieldStamp="LAPTOP Wi-Fi STREAMS · CONTINUOUS 22 MHz SPECTRUM WALLS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NO SEPARATE HIGHWAYS"
                      value="2.4 GHz"
                      sublabel="Wi-Fi, MICROWAVES & BLUETOOTH SHARE ONE STREET"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b02_waterfall_chaos_sim",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="2.4 GHz LIVE SPECTRUM SNAPSHOT"
                    headline="50 SIGNALS PACKED INTO ONE 83.5 MHz BAND"
                    drawingNumber="BPE-36-02"
                    tone="obsidian-lab"
                  >
                    <AdaptiveFreqHoppingSim mode="blind_collisions" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b02_wifi_router_broll",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_09_wifi_router_black.mp4"
                    imageSrc="media/ep36/broll_09_wifi_router_black_poster.jpg"
                    fieldStamp="COMMERCIAL Wi-Fi ACCESS POINT · 100 mW TRANSMITTER"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="100 mW Wi-Fi ROUTER"
                      sublabel="100× STRONGER THAN EARBUDS"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep36/cutout_wifi_router.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Power Mismatch — 100 mW Router vs 1 mW Earbud */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b03_power_barchart",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TRANSMIT POWER COMPARISON (2.4 GHz ISM)"
                    headline="WHISPERING AT 1% OF A ROUTER'S VOLUME"
                    drawingNumber="BPE-36-03"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 52, width: "100%", maxWidth: 1620 }}>
                      <BlueprintBarChart
                        title="2.4 GHz TRANSMIT POWER (LOG SCALE)"
                        subtitle="RF OUTPUT POWER COMPETING INSIDE THE SAME ROOM"
                        maxValue={100}
                        width={1020}
                        height={540}
                        rows={[
                          { label: "HOME / CAFÉ Wi-Fi ROUTER (22 MHz WIDE)", value: 92, displayValue: "100 mW (+20 dBm)", tone: "crimson" },
                          { label: "MICROWAVE DOOR LEGAL LEAK (AT 5 cm)", value: 56, displayValue: "5 mW/cm² (+7 dBm)", tone: "brass" },
                          { label: "BLUETOOTH CLASS 2 EARBUDS (1 MHz LANE)", value: 28, displayValue: "1 mW (0 dBm)", tone: "cyan" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: 420 }}>
                        <Img
                          src={staticFile("media/ep36/cutout_wifi_router.png")}
                          style={{ width: 360, height: 220, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.58))" }}
                        />
                        <div
                          style={{
                            backgroundColor: V10_COLORS.crimsonPillBg,
                            color: "#FFFFFF",
                            fontFamily: V10_FONTS.mono,
                            fontSize: 18,
                            fontWeight: 700,
                            padding: "8px 18px",
                            borderRadius: 6,
                            border: "2px solid #FFFFFF",
                            letterSpacing: "0.06em",
                          }}
                        >
                          100× ROUTER POWER ADVANTAGE
                        </div>
                        <Img
                          src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                          style={{ width: 280, height: 200, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.58))" }}
                        />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b03_earbuds_woman_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_02_earbuds_woman.mp4"
                    imageSrc="media/ep36/broll_02_earbuds_woman_poster.jpg"
                    fieldStamp="CLASS 2 BLUETOOTH LINK · 1 mW POWER · 10 m NOMINAL RANGE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="EARBUD TRANSMIT POWER"
                      value="1 mW"
                      sublabel="ONE HUNDRED TIMES WEAKER THAN NEARBY Wi-Fi"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b03_power_cliff_sim",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LOGARITHMIC POWER CLIFF"
                    headline="1,000 W OVEN vs 0.1 nW SIGNAL AT YOUR EAR"
                    drawingNumber="BPE-36-04"
                    tone="obsidian-lab"
                  >
                    <MicrowaveInterferenceSim mode="power_cliff" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Naive Fail — Why Fixed-Channel Radios Die Instantly */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b04_naive_vs_sprint",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE FAILED NAIVE IDEA"
                    headline="HOLDING ONE CHANNEL vs SPRINTING"
                    drawingNumber="BPE-36-05"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep36/cutout_wifi_router.png"
                    leftCard={{
                      eyebrow: "FIXED-CHANNEL RADIO",
                      title: "WAIT FOR QUIET AIR",
                      statBadge: "INSTANT STATIC",
                      debunked: true,
                      accent: "crimson",
                      body: "Whispering in one lane at 1% volume collapses the moment a neighbor opens a stream.",
                    }}
                    rightCard={{
                      eyebrow: "FREQUENCY HOPPING",
                      title: "NEVER SIT STILL",
                      statBadge: "625 μs DWELL",
                      accent: "brass",
                      body: "Jumping across 79 thin 1 MHz lanes means no burst of interference can stall your song.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_b04_splitflap_79",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CLASSIC BLUETOOTH SPECTRUM SLICING"
                    headline="ONE JAMMED LANE -> 79 AGILE ESCAPE LANES"
                    drawingNumber="BPE-36-06"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                        style={{ width: 390, height: 320, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="AVAILABLE 1 MHz HOP CHANNELS"
                          fromValue="01 ch"
                          toValue="79 ch"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={64}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="2,402–2,480 MHz"
                          title="VANISH BEFORE NOISE ARRIVES"
                          statBadge="1,600 JUMPS / SEC"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Instead of fighting routers head-on, Bluetooth turns the entire band into a moving target.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b04_anechoic_plate",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep36/plate_02_anechoic_chamber.png"
                    fieldStamp="RF ANECHOIC TEST CHAMBER · CALIBRATING 2.4 GHz ANTENNA PATTERNS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RF ENGINEERING LAB"
                      value="1 MHz WIDE"
                      sublabel="EACH BLUETOOTH LANE IS 22× NARROWER THAN Wi-Fi"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Hop Thesis — 1,600 Times Every Second, 625 μs Per Lane */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b05_afh_preview_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BLUETOOTH SIG CORE SPEC"
                    headline="1,600 jumps/s · JUST 625 μs PER CHANNEL"
                    drawingNumber="BPE-36-07"
                    tone="obsidian-lab"
                  >
                    <AdaptiveFreqHoppingSim mode="afh_dodge" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b05_pcb_cad_3d",
                startFrame: g4[1],
                render: () => <MeanderAntennaCad3D focus="meander_trace" />,
              },
              {
                id: "ch01_b05_splitflap_625us",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TIME-DIVISION HOPPING SLOT"
                    headline="STAYING PUT FOR 625 μs AT A TIME"
                    drawingNumber="BPE-36-08"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                        style={{ width: 390, height: 320, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="SINGLE-FREQUENCY DWELL TIME"
                          fromValue="1.000 s"
                          toValue="625 μs"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={62}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="RECIPROCAL TIMING"
                          title="1 s ÷ 1,600 HOPS = 625 μs"
                          statBadge="ZERO FIXED TARGET"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Every packet fires in a fraction of a millisecond before leaping across the 2.4 GHz band.
                        </BlueprintSpecCard>
                      </div>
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
