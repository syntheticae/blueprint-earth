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
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp36Chapter } from "./ep36Data";
import { EarbudCutaway25D, MeanderAntennaCad3D } from "./Ep36Cad3D";
import {
  AdaptiveFreqHoppingSim,
  GfskAndChannelSoundingSim,
  MicrowaveInterferenceSim,
} from "./Ep36Sims";
import { EP36_SPECIMEN_STAGES, renderEp36SpecimenSvg } from "./Ep36Specimen";

const TRANS = 16;

export const Ep36Chapter05: React.FC = () => {
  const ch = getEp36Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions natively (3+3+4+3+4 = 17 shots; SpecimenSpine stage 3)
  // ODD-group live clips (2nd staggered use): broll_04, 05, 09, 12, 16, 17 (0 overlap with Ch04/Ch06!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 5);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 4);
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
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Bluetooth Low Energy — 40 × 2 MHz Grid (4 shots <= 4.2s so 4.98s broll_04 fits cleanly!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01_airport_stagger",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_05_airport_terminal.mp4"
                    imageSrc="media/ep36/broll_05_airport_terminal_poster.jpg"
                    fieldStamp="BLUETOOTH LOW ENERGY · COIN-CELL LUGGAGE TAGS & SENSORS"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="FAST DISCOVERY"
                      value="40 × 2 MHz"
                      sublabel="BLE REWROTE THE BAND FOR MILLISECOND WAKEUPS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_classic_vs_ble",
                startFrame: g0[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="DISCOVERY ENERGY COST"
                    headline="SCANNING 79 LANES vs 3 QUIET GAPS"
                    drawingNumber="BPE-36-28"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep36/cutout_earbud_pcb.png"
                    leftCard={{
                      eyebrow: "CLASSIC 79-LANE SCAN",
                      title: "SWEEP EVERY 1 MHz SLOT",
                      statBadge: "DRAINS COIN CELL",
                      debunked: true,
                      accent: "crimson",
                      body: "Waking a tiny key tracker to search 79 noisy channels burns through battery in days.",
                    }}
                    rightCard={{
                      eyebrow: "BLE 3-GAP BEACONS",
                      title: "Ch 37 · Ch 38 · Ch 39",
                      statBadge: "1 ms WAKEUP",
                      accent: "brass",
                      body: "Three advertising channels hide strictly between Wi-Fi 1, 6, and 11 so coin cells last months.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_b01_cafe_laptop_stagger",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_04_cafe_laptop.mp4"
                    imageSrc="media/ep36/broll_04_cafe_laptop_poster.jpg"
                    fieldStamp="1 ms ADVERTISING BURST · INSTANT PAIRING INSIDE BUSY CAFÉS"
                    loopVideo={false}
                    startFromSec={0.98}
                  >
                    <BrollStickerCallout
                      label="BLE COIN-CELL MAGIC"
                      sublabel="WAKES 1 ms · SLEEPS MONTHS"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep36/cutout_earbud_pcb.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_specimen_s3",
                startFrame: g0[3],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-36"
                    specimenName="2.4 GHz BLUETOOTH RF ARCHITECTURE"
                    stages={EP36_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.18}
                    renderSpecimenSvg={renderEp36SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Three Quiet Guard Gaps — 2,402 / 2,426 / 2,480 MHz (5 shots <= 6.02s <= 6.20s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_ble_gaps_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BLUETOOTH LOW ENERGY SPECTRUM STRATEGY"
                    headline="BLE 37, 38 & 39 HIDE BETWEEN Wi-Fi"
                    drawingNumber="BPE-36-29"
                    tone="obsidian-lab"
                  >
                    <AdaptiveFreqHoppingSim mode="ble_gaps" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_wifi_black_stagger",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_09_wifi_router_black.mp4"
                    imageSrc="media/ep36/broll_09_wifi_router_black_poster.jpg"
                    fieldStamp="Wi-Fi CHANNELS 1, 6 & 11 · QUIET GUARD SHOULDERS LEFT OPEN"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="3 CALM ALLEYS"
                      value="2,402 · 2,426 · 2,480"
                      sublabel="BLE BEACONS AVOID ALL THREE MAJOR Wi-Fi BANDS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_ble_splitflap",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ULTRA-LOW-POWER DISCOVERY"
                    headline="37 DATA LANES + 3 QUIET BEACONS"
                    drawingNumber="BPE-36-29B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                        style={{ width: 390, height: 320, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="BLE ADVERTISING CHANNELS"
                          fromValue="79 SCAN"
                          toValue="03 GAPS"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={60}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="MONTHS ON ONE COIN CELL"
                          title="1 ms WAKE -> SLEEP"
                          statBadge="Ch 37 · 38 · 39"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Key trackers whisper their ID across three quiet shoulders without fighting heavy Wi-Fi routers.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_smartphone_stagger",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_19_smartphone_desk.mp4"
                    imageSrc="media/ep36/broll_19_smartphone_desk_poster.jpg"
                    fieldStamp="INSTANT PHONE DISCOVERY · TRACKERS & SENSORS PAIR IN MILLISECONDS"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO SCAN DRAG"
                      value="1 ms WAKE"
                      sublabel="COIN CELL LASTS MONTHS INSTEAD OF DAYS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_ble_gaps_reprise",
                startFrame: g1[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GUARD-BAND PRECISION"
                    headline="SILENT ALLEYS BETWEEN Wi-Fi 1, 6 & 11"
                    drawingNumber="BPE-36-29C"
                    tone="obsidian-lab"
                  >
                    <AdaptiveFreqHoppingSim mode="ble_gaps" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Antenna Fold — 12.5 cm Wave & 31.25 mm Folded Copper Inside 5 g Earbud */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03_earbud_25d_cutaway",
                startFrame: g2[0],
                render: () => <EarbudCutaway25D focus="quarter_wave" />,
              },
              {
                id: "ch05_b03_pcb_green_stagger",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_12_pcb_green_traces.mp4"
                    imageSrc="media/ep36/broll_12_pcb_green_traces_poster.jpg"
                    fieldStamp="FR-4 FIBERGLASS PCB · ETCHED 31.25 mm INVERTED-F COPPER TRACE"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="QUARTER-WAVE GEOMETRY"
                      value="31.25 mm"
                      sublabel="12.5 cm WAVE ÷ 4 — FOLDED INTO A ZIGZAG STRIP"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_meander_cad_3d",
                startFrame: g2[2],
                render: () => <MeanderAntennaCad3D focus="meander_trace" />,
              },
              {
                id: "ch05_b03_anechoic_plate",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep36/plate_02_anechoic_chamber.png"
                    fieldStamp="2.4 GHz ANTENNA CHAMBER · TUNING INVERTED-F RESONANCE TO 50 OHMS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="5-GRAM SHELL"
                      value="λ / 4"
                      sublabel="RESONANT COPPER FIT INSIDE A BEAN-SIZED HOUSING"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: GFSK ±160 kHz Clean Spectral Containment (4 shots <= 5.1s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_gfsk_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GAUSSIAN FREQUENCY-SHIFT KEYING (GFSK)"
                    headline="±160 kHz SHIFTS KEEP LANES CLEAN"
                    drawingNumber="BPE-36-30"
                    tone="obsidian-lab"
                  >
                    <GfskAndChannelSoundingSim mode="gfsk_shift" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_telecom_stagger",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_16_telecom_tower.mp4"
                    imageSrc="media/ep36/broll_16_telecom_tower_poster.jpg"
                    fieldStamp="CLEAN SPECTRAL SHAPING · ZERO SIDEBAND SPLATTER ACROSS LANES"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="FREQUENCY DEVIATION"
                      value="±160 kHz"
                      sublabel="GENTLE GAUSSIAN CURVES PREVENT ADJACENT BLEED"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_splitflap_gfsk",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SPECTRAL DISCIPLINE"
                    headline="1 Mbps DATA INSIDE 1 MHz LANE"
                    drawingNumber="BPE-36-31"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                        style={{ width: 390, height: 320, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="GFSK CARRIER SHIFT (BIT 1 / BIT 0)"
                          fromValue="0 kHz"
                          toValue="±160 kHz"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={60}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="GAUSSIAN PRE-FILTER"
                          title="ROUNDED BIT TRANSITIONS"
                          statBadge="ZERO SIDEBAND SPLATTER"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Smoothing sharp digital edges keeps Bluetooth from leaking interference into adjacent 1 MHz channels.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_meander_reprise_cad",
                startFrame: g3[3],
                render: () => <MeanderAntennaCad3D focus="meander_trace" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Microwave 60 Hz AC Quiet Window — 8.3 ms Silence Fits 13 × 625 μs Packets */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b05_mains_window_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HALF-WAVE 60 Hz RECTIFIER PHYSICS"
                    headline="MAGNETRON SHUTS OFF 8.3 ms PER CYCLE"
                    drawingNumber="BPE-36-32"
                    tone="obsidian-lab"
                  >
                    <MicrowaveInterferenceSim mode="mains_window" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b05_magnetron_cutout",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="60 Hz HALF-WAVE DUTY CYCLE"
                    headline="13 PACKETS SLIP THROUGH 8.3 ms SILENCE"
                    drawingNumber="BPE-36-33"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_magnetron.png")}
                        style={{ width: 350, height: 370, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="CLEAN PACKETS PER SILENT WINDOW"
                          fromValue="00 PKT"
                          toValue="13 PKT"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={62}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="EXACT TIMING ARITHMETIC"
                          title="13 × 625 μs = 8.125 ms"
                          statBadge="FITS INSIDE 8.33 ms"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Every time AC wall voltage flips negative, the microwave tube goes dead silent for 8.3 ms.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b05_bus_stagger",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_17_bus_earbuds.mp4"
                    imageSrc="media/ep36/broll_17_bus_earbuds_poster.jpg"
                    fieldStamp="TIME + FREQUENCY DODGING · UNBROKEN AUDIO BESIDE A 1,000 W OVEN"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="DOUBLE DEFENSE"
                      value="8.3 ms GAP"
                      sublabel="AFH DODGES FREQUENCY · 625 μs SLOTS DODGE TIME"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b05_earbud_cutout_reprise",
                startFrame: g4[3],
                render: () => <EarbudCutaway25D focus="rf_front_end" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
