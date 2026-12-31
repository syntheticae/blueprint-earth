import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintBarChart,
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
import { buildShotGrid, getEp36Chapter } from "./ep36Data";
import { EarbudCutaway25D } from "./Ep36Cad3D";
import { GfskAndChannelSoundingSim } from "./Ep36Sims";

const TRANS = 16;

export const Ep36Chapter06: React.FC = () => {
  const ch = getEp36Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 native beats -> split beat 3 into 2 sequences for 4 transitions (3+3+3+2+4 = 15 shots)
  // EVEN-group live clips (2nd staggered use): broll_08, 11, 13, 14, 15, 18 (0 overlap with Ch05!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 3);
  const s2a = Math.floor((seqDur[2] + TRANS) * 0.6);
  const s2b = seqDur[2] + TRANS - s2a;
  const g2a = buildShotGrid(s2a, 3);
  const g2b = buildShotGrid(s2b, 2);
  const g3 = buildShotGrid(seqDur[3], 4);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + g2a[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Global Scale — 5+ Billion Bluetooth Devices Shipped Every Year */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_commuter_stagger",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_18_commuter_headphones.mp4"
                    imageSrc="media/ep36/broll_18_commuter_headphones_poster.jpg"
                    fieldStamp="BLUETOOTH SIG GLOBAL SHIPMENT SCALE · 5+ BILLION DEVICES PER YEAR"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="PLANETARY MESH"
                      value="5B+ / YEAR"
                      sublabel="HEARING AIDS, CAR FOBS, MONITORS & EARBUDS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_global_origins_map",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FROM 1942 PATENT TO GLOBAL STANDARD"
                    headline="HOLLYWOOD · LUND SWEDEN · GLOBAL SILICON"
                    drawingNumber="BPE-36-34"
                    tone="cyanotype"
                    disableCameraDrift
                  >
                    <BlueprintMapCanvas
                      center={[20, 38]}
                      scale={310}
                      eyebrow="BLUETOOTH ENGINEERING MILESTONES"
                      pins={[
                        { name: "HOLLYWOOD (1942)", lon: -118.24, lat: 34.05, tag: "88-TONE PATENT", accent: false, labelSide: "bottom" },
                        { name: "LUND, SWEDEN (1994)", lon: 13.19, lat: 55.7, tag: "ERICSSON RADIO", accent: true, labelSide: "top" },
                        { name: "TOKYO / SHENZHEN", lon: 139.69, lat: 35.68, tag: "5B+ CHIPS/YR", accent: true, labelSide: "bottom" },
                      ]}
                      arcs={[
                        { from: [-118.24, 34.05], to: [13.19, 55.7], label: "FHSS LEGACY", accent: true },
                        { from: [13.19, 55.7], to: [139.69, 35.68], label: "GLOBAL SCALE", accent: false },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b01_pcb_ic_stagger",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_13_pcb_ic_chip.mp4"
                    imageSrc="media/ep36/broll_13_pcb_ic_chip_poster.jpg"
                    fieldStamp="ZERO CENTRAL TOWER · BILLIONS OF SELF-COORDINATING 1 mW RADIOS"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollStickerCallout
                      label="ONE SHARED 83.5 MHz SKY"
                      sublabel="ZERO CENTRAL TRAFFIC CONTROLLER"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep36/cutout_earbud_pcb.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Bluetooth 6.0 Channel Sounding & LE Audio Auracast */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02_phase_ruler_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BLUETOOTH 6.0 CHANNEL SOUNDING"
                    headline="79 HOPPING LANES AS A cm RADAR RULER"
                    drawingNumber="BPE-36-35"
                    tone="obsidian-lab"
                  >
                    <GfskAndChannelSoundingSim mode="phase_ruler" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b02_pcb_copper_stagger",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_14_pcb_copper_pads.mp4"
                    imageSrc="media/ep36/broll_14_pcb_copper_pads_poster.jpg"
                    fieldStamp="MULTI-CHANNEL PHASE RANGING · PINPOINTING LOST KEYS TO CENTIMETERS"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="BLUETOOTH 6.0 + LE AUDIO"
                      value="±10 cm"
                      sublabel="PHASE SHIFTS ACROSS CHANNELS MEASURE TRUE DISTANCE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02_commuter_crowd_stagger",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_06_commuter_corridor.mp4"
                    imageSrc="media/ep36/broll_06_commuter_corridor_poster.jpg"
                    fieldStamp="AURACAST BROADCAST AUDIO · ONE AIRPORT GATE -> HUNDREDS OF LISTENERS"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="AURACAST BROADCAST"
                      value="1 -> 100s"
                      sublabel="SHARED SPEECH STRAIGHT TO HEARING AIDS & EARBUDS"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03A: Engineering Moral — Agility Beats Brute Wattage */}
        <TransitionSeries.Sequence durationInFrames={s2a}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_wattage_vs_agility",
                startFrame: g2a[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE SHARED-CHANNEL LESSON"
                    headline="SHOUTING LOUDER vs MOVING SMARTER"
                    drawingNumber="BPE-36-36"
                    tone="deep-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep36/cutout_earbud_pcb.png"
                    cutoutWidth={380}
                    cutoutHeight={340}
                    leftCard={{
                      eyebrow: "BRUTE POWER ARMS RACE",
                      title: "CRANK UP TRANSMIT WATTS",
                      statBadge: "WORSE COLLISIONS",
                      debunked: true,
                      accent: "crimson",
                      body: "Shouting louder inside an 83.5 MHz shared room ruins reception for every neighbor around you.",
                    }}
                    rightCard={{
                      eyebrow: "BLUETOOTH AGILITY",
                      title: "1 mW + 1,600 hops/s",
                      statBadge: "5B+ LINKS/YEAR",
                      accent: "brass",
                      body: "Deterministic math, live AFH maps, and 625 μs bursts turn a whisper into rock-solid audio.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_b03_pcb_microchip_stagger",
                startFrame: g2a[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_15_pcb_microchip.mp4"
                    imageSrc="media/ep36/broll_15_pcb_microchip_poster.jpg"
                    fieldStamp="MATHEMATICAL COORDINATION BEATS RAW TRANSMIT POWER"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE REAL VICTORY"
                      value="1 mW WINS"
                      sublabel="TINY, AGILE & SYNCHRONIZED DOWN TO MICROSECONDS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03_evolution_barchart",
                startFrame: g2a[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BLUETOOTH ENGINEERING EVOLUTION"
                    headline="1999 BLIND HOPS TO 2025 PHASE RANGING"
                    drawingNumber="BPE-36-37"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", maxWidth: 1620 }}>
                      <BlueprintBarChart
                        title="KEY RELIABILITY & SCALE MILESTONES"
                        subtitle="ACTIVE HOP CHANNELS & SURVIVAL ARCHITECTURE"
                        maxValue={85}
                        width={1020}
                        height={540}
                        rows={[
                          { label: "CLASSIC FHSS (79 × 1 MHz LANES)", value: 79, displayValue: "79 CHANNELS", tone: "cyan" },
                          { label: "BLUETOOTH 6.0 CHANNEL SOUNDING", value: 72, displayValue: "72 PHASE LANES", tone: "brass" },
                          { label: "BLE 40 × 2 MHz (37 DATA + 3 GAPS)", value: 40, displayValue: "40 CHANNELS", tone: "cyan" },
                          { label: "AFH MINIMUM SPREAD FLOOR", value: 20, displayValue: "20 CH MIN", tone: "crimson" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: 420 }}>
                        <Img
                          src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                          style={{ width: 370, height: 310, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(4,12,26,0.55))" }}
                        />
                        <div
                          style={{
                            backgroundColor: "rgba(10, 31, 58, 0.94)",
                            color: V10_COLORS.brass,
                            fontFamily: V10_FONTS.mono,
                            fontSize: 18,
                            fontWeight: 700,
                            padding: "8px 18px",
                            borderRadius: 6,
                            border: `2px solid ${V10_COLORS.brass}`,
                            letterSpacing: "0.06em",
                          }}
                        >
                          5+ BILLION CHIPS / YEAR
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 03B: Complete Hardware Recap */}
        <TransitionSeries.Sequence durationInFrames={s2b}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_earbud_finale_25d",
                startFrame: g2b[0],
                render: () => <EarbudCutaway25D focus="rf_front_end" />,
              },
              {
                id: "ch06_b03_microwave_stagger",
                startFrame: g2b[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_08_microwave_use.mp4"
                    imageSrc="media/ep36/broll_08_microwave_use_poster.jpg"
                    fieldStamp="SURVIVING 50 Wi-Fi ROUTERS AND A 1,000 W OVEN IN THE SAME ROOM"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollStickerCallout
                      label="4-LAYER DEFENSE"
                      sublabel="FHSS · AFH · BLE GAPS · 8.3 ms"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep36/cutout_magnetron.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 04: 10s End-Screen Curiosity Bridge -> Next Blueprint (F1 Upside-Down Suction) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_cafe_plate_finale",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep36/plate_01_cafe_commuter.png"
                    fieldStamp="1,600 INVISIBLE hops/s · ZERO WIRES · ZERO DROPPED NOTES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BLUETOOTH VICTORY"
                      value="1,600 / s"
                      sublabel="FOUR LAYERS OF PHYSICS PROTECTING ONE 1 mW WHISPER"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b04_summary_cards",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COMPLETE 2.4 GHz SURVIVAL STACK"
                    headline="SHARED MATH · LIVE MAPS · QUIET WINDOWS"
                    drawingNumber="BPE-36-38"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", gap: 38, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                        <Img
                          src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                          style={{ width: 320, height: 240, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(4,12,26,0.55))" }}
                        />
                        <BlueprintSpecCard
                          eyebrow="FREQUENCY DODGE"
                          title="79 LANES · 625 μs"
                          statBadge="48-BIT + 28-BIT LOCK"
                          accent="brass"
                          width={460}
                          revealStartFrame={2}
                        >
                          Deterministic hopping + 79-bit AFH blacklists route around 66 MHz of Wi-Fi walls automatically.
                        </BlueprintSpecCard>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                        <Img
                          src={staticFile("media/ep36/cutout_magnetron.png")}
                          style={{ width: 250, height: 240, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(4,12,26,0.55))" }}
                        />
                        <BlueprintSpecCard
                          eyebrow="TIME + GAP DODGE"
                          title="8.3 ms SILENT WINDOW"
                          statBadge="BLE Ch 37 · 38 · 39"
                          accent="brass"
                          width={460}
                          revealStartFrame={4}
                        >
                          13 back-to-back packets slip through every 60 Hz microwave half-cycle pause cleanly.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_next_blueprint_bridge",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT ENGINEERING PARADOX · WATCH NEXT"
                    headline="160 km/h F1 CAR DRIVING UPSIDE DOWN"
                    drawingNumber="BPE-37-NEXT"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="INVERSION THRESHOLD SPEED"
                        fromValue="0 km/h"
                        toValue="160 km/h"
                        flipFrame={6}
                        flipDuration={18}
                        width={460}
                        fontSize={62}
                        accent="brass"
                      />
                      <BlueprintSpecCard
                        eyebrow="INVISIBLE PRESSURE WAVE"
                        title="UNDERFLOOR VENTURI SUCTION"
                        statBadge="5G DOWNFORCE"
                        accent="crimson"
                        width={520}
                        revealStartFrame={4}
                      >
                        Bluetooth dodges invisible radio waves — next, see how shaped underfloor air pressure flips gravity itself on a tunnel ceiling.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_endscreen_clean_frame",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BLUEPRINT EARTH · CONTINUE WATCHING"
                    headline="HOW VENTURI SUCTION FLIPS GRAVITY"
                    drawingNumber="BPE-36 -> 37"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                        style={{ width: 320, height: 280, objectFit: "contain", filter: "drop-shadow(0 16px 32px rgba(4,12,26,0.6))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="CLICK THE NEXT BLUEPRINT"
                        title="FROM 2.4 GHz WAVES TO 5G SUCTION"
                        statBadge="160 km/h CEILING RUN"
                        accent="brass"
                        width={560}
                        revealStartFrame={2}
                      >
                        How sculpted underfloor tunnels turn ordinary air into enough downward force to pin a race car to a tunnel roof.
                      </BlueprintSpecCard>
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
