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
  StagedBlueprintChart,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp36Chapter } from "./ep36Data";
import { AdaptiveFreqHoppingSim } from "./Ep36Sims";
import { EP36_SPECIMEN_STAGES, renderEp36SpecimenSvg } from "./Ep36Specimen";

const TRANS = 16;

export const Ep36Chapter04: React.FC = () => {
  const ch = getEp36Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 5 transitions natively (3+3+3+3+3+3 = 18 shots; SpecimenSpine stage 2)
  // EVEN-group live clips: 1st use broll_13, 14, 15 + 2nd staggered use broll_06, 07, 10 (0 overlap with Ch03/Ch05!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 3);
  const g5 = buildShotGrid(seqDur[5], 5);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Bluetooth 1.0 Blind Flaw — 1999 Lab vs Busy Café Download */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_wifi_white_stagger",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_10_wifi_router_white.mp4"
                    imageSrc="media/ep36/broll_10_wifi_router_white_poster.jpg"
                    fieldStamp="BLUETOOTH 1.0 (1999) · BLIND HOPPING MET HEAVY 22 MHz Wi-Fi TRAFFIC"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE 1999 LIMIT"
                      value="22 MHz WALL"
                      sublabel="ONE HEAVY FILE DOWNLOAD BLOCKED 22 BLUETOOTH LANES"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_blind_sim",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BLUETOOTH 1.0 BLIND HOPPING COLLISIONS"
                    headline="28% OF BLIND JUMPS SLAM INTO Wi-Fi"
                    drawingNumber="BPE-36-22"
                    tone="obsidian-lab"
                  >
                    <AdaptiveFreqHoppingSim mode="blind_collisions" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b01_cafe_plate",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep36/plate_01_cafe_commuter.png"
                    fieldStamp="CROWDED REAL-WORLD CAFÉS · EARLY BLIND HOPPING STUTTERED"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="28% COLLISION RATE"
                      sublabel="22 ÷ 79 CHANNELS JAMMED"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Collision Math — Corrupted Checksums & Battery-Draining Retries */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02_packet_loss_chart",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PACKET ERROR RATE UNDER ACTIVE Wi-Fi LOAD"
                    headline="BLIND HOPPING vs ADAPTIVE HOPPING"
                    drawingNumber="BPE-36-23"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="BLUETOOTH PACKET LOSS vs CONCURRENT Wi-Fi TRAFFIC"
                      subtitle="PERCENTAGE OF SMASHED AUDIO PACKETS REQUIRING RETRANSMISSION"
                      maxValue={50}
                      calloutText="AFH SLASHES PACKET LOSS FROM 28% TO < 2%"
                      calloutFrame={20}
                      series={[
                        {
                          name: "BLIND HOPPING (BT 1.0)",
                          color: "#D91E36",
                          revealStartFrame: 4,
                          revealDurationFrames: 24,
                          points: [
                            { label: "IDLE", value: 2, displayValue: "2%" },
                            { label: "1 ROUTER", value: 28, displayValue: "28%" },
                            { label: "2 ROUTERS", value: 42, displayValue: "42%" },
                            { label: "CAFÉ PEAK", value: 48, displayValue: "48%" },
                          ],
                        },
                        {
                          name: "ADAPTIVE HOPPING (AFH)",
                          color: "#F5C84B",
                          revealStartFrame: 12,
                          revealDurationFrames: 24,
                          points: [
                            { label: "IDLE", value: 0.4, displayValue: "0.4%" },
                            { label: "1 ROUTER", value: 1.2, displayValue: "1.2%" },
                            { label: "2 ROUTERS", value: 1.8, displayValue: "1.8%" },
                            { label: "CAFÉ PEAK", value: 2.1, displayValue: "2.1%" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02_pcb_ic_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_13_pcb_ic_chip.mp4"
                    imageSrc="media/ep36/broll_13_pcb_ic_chip_poster.jpg"
                    fieldStamp="CHECKSUM FAILURES · EARBUD THROWS AWAY CORRUPTED AUDIO FRAMES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BATTERY PENALTY"
                      value="RETRIES"
                      sublabel="RESENDING SMASHED FRAMES DRAINS COIN CELLS FAST"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02_splitflap_28",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ONE SINGLE 22 MHz Wi-Fi DOWNLOAD"
                    headline="22 OF 79 CHANNELS = 28% COLLISION"
                    drawingNumber="BPE-36-24"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_wifi_router.png")}
                        style={{ width: 410, height: 310, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="BLIND HOPS SMASHING ONE ROUTER"
                          fromValue="00%"
                          toValue="28% HIT"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={60}
                          accent="crimson"
                        />
                        <BlueprintSpecCard
                          eyebrow="22 ÷ 79 = 27.8%"
                          title="AUDIBLE CLICKS & RETRIES"
                          statBadge="CHECKSUM FAIL"
                          accent="crimson"
                          width={490}
                          revealStartFrame={4}
                        >
                          Every mangled frame triggers a repeat broadcast, spiking earbud radio power draw.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: 2003 AFH Birth — Giving Bluetooth Eyes */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_network_switch_stagger",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_11_network_switch.mp4"
                    imageSrc="media/ep36/broll_11_network_switch_poster.jpg"
                    fieldStamp="2003 BLUETOOTH 1.2 · ADAPTIVE FREQUENCY HOPPING (AFH)"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="2003 BREAKTHROUGH"
                      value="AFH EYES"
                      sublabel="TAUGHT BLUETOOTH TO MAP ROUTER & NETWORK NOISE LIVE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b03_specimen_s2",
                startFrame: g2[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-36"
                    specimenName="2.4 GHz BLUETOOTH RF ARCHITECTURE"
                    stages={EP36_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.34}
                    renderSpecimenSvg={renderEp36SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_b03_blind_vs_afh",
                startFrame: g2[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE 2003 UPGRADE"
                    headline="BLIND HOPPING vs ADAPTIVE EYES"
                    drawingNumber="BPE-36-25"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep36/cutout_earbud_pcb.png"
                    leftCard={{
                      eyebrow: "1999 BLUETOOTH 1.0",
                      title: "JUMP BLINDLY INTO STATIC",
                      statBadge: "28% PACKET LOSS",
                      debunked: true,
                      accent: "crimson",
                      body: "Never checked whether a lane was clear — slammed into routers over and over.",
                    }}
                    rightCard={{
                      eyebrow: "2003 BLUETOOTH 1.2+",
                      title: "MAP & SKIP RED LANES",
                      statBadge: "< 2% LOSS",
                      accent: "brass",
                      body: "Measures live noise on every channel and routes hops cleanly around Wi-Fi walls.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: RSSI Scan — Live Spectrum Scout Across All 79 Channels (4 shots <= 5.6s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_pcb_copper_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_14_pcb_copper_pads.mp4"
                    imageSrc="media/ep36/broll_14_pcb_copper_pads_poster.jpg"
                    fieldStamp="LIVE RSSI NOISE SCAN + PACKET ERROR RATE TELEMETRY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DUAL SPECTRUM CLUES"
                      value="RSSI + PER"
                      sublabel="PHONE SCOUTS ALL 79 LANES WHILE AUDIO PLAYS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_afh_sim",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="REAL-TIME CHANNEL ASSESSMENT"
                    headline="FLAGGING JAMMED Wi-Fi BLOCKS RED"
                    drawingNumber="BPE-36-26"
                    tone="obsidian-lab"
                  >
                    <AdaptiveFreqHoppingSim mode="afh_dodge" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b04_microwave_stagger",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_07_microwave_close.mp4"
                    imageSrc="media/ep36/broll_07_microwave_close_poster.jpg"
                    fieldStamp="AUTOMATIC INTERFERENCE DETECTION · ROUTERS & OVENS FLAGGED LIVE"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollStickerCallout
                      label="DYNAMIC BLACKLIST"
                      sublabel="UPDATES AS ROOM NOISE SHIFTS"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep36/cutout_magnetron.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_motherboard_stagger",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_20_motherboard_cpu.mp4"
                    imageSrc="media/ep36/broll_20_motherboard_cpu_poster.jpg"
                    fieldStamp="CONTINUOUS BASEBAND METRICS · TALLYING EVERY FAILED CHECKSUM"
                    loopVideo={false}
                    startFromSec={2.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="ADAPTIVE SCAN"
                      value="79 LANES"
                      sublabel="IDLE RSSI + ACTIVE ERROR TALLIES IN REAL TIME"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 05: 79-Bit Channel Map Push */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b05_splitflap_79bit",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COMPACT AFH CHANNEL CLASSIFICATION MAP"
                    headline="79 BITS (10 BYTES) STEERS BOTH RADIOS"
                    drawingNumber="BPE-36-27"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                        style={{ width: 390, height: 320, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="AFH BITMAP PAYLOAD SIZE"
                          fromValue="00 BIT"
                          toValue="79 BITS"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={62}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="1 = OPEN · 0 = BLOCKED"
                          title="TINY 10-BYTE LMP UPDATE"
                          statBadge="ZERO STREAM PAUSE"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          One bit per 1 MHz lane tells your earbuds exactly which frequencies to dodge next.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_pcb_microchip_broll",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_15_pcb_microchip.mp4"
                    imageSrc="media/ep36/broll_15_pcb_microchip_poster.jpg"
                    fieldStamp="AFH CONTROL PACKET · SYNCHRONIZED AT EXACT CLOCK INSTANT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BINARY MASK"
                      value="1 = CLEAR"
                      sublabel="0 = JAMMED LANE — UPDATED LIVE ON THE FLY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b05_afh_live_reprise",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LIVE AFH SPECTRUM CARVING"
                    headline="GREEN LANES BETWEEN RED Wi-Fi WALLS"
                    drawingNumber="BPE-36-27B"
                    tone="obsidian-lab"
                  >
                    <AdaptiveFreqHoppingSim mode="afh_dodge" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 06: Modulo Remap & Strict 20-Channel Floor (5 shots <= 5.5s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b06_modulo_card",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO-RESET MODULO REMAPPER"
                    headline="MODULO BOUNCE WITHOUT STOPPING CLOCK"
                    drawingNumber="BPE-36-27C"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_earbud_pcb.png")}
                        style={{ width: 390, height: 320, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="FCC / SIG MINIMUM ACTIVE FLOOR"
                          fromValue="79 MAX"
                          toValue="20 MIN"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={62}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="FAIRNESS & SPREAD LAW"
                          title="MODULO REDIRECTS ON THE FLY"
                          statBadge=">= 20 MHz SPREAD"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          The 1,600-hop scrambling engine never resets — blocked slots remap deterministically onto open green lanes.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b06_afh_floor_sim",
                startFrame: g5[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ADAPTIVE SURVIVAL PROOF"
                    headline="DANCING CLEANLY AROUND 50 ROUTERS"
                    drawingNumber="BPE-36-27D"
                    tone="obsidian-lab"
                  >
                    <AdaptiveFreqHoppingSim mode="afh_dodge" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b06_fairness_spec",
                startFrame: g5[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FCC SPREAD-SPECTRUM FAIRNESS"
                    headline="HARD FLOOR: AT LEAST 20 ACTIVE LANES"
                    drawingNumber="BPE-36-27F"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_wifi_router.png")}
                        style={{ width: 400, height: 310, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="NO SPECTRUM HOGGING"
                        title="MINIMUM 20 MHz SPREAD"
                        statBadge="79 -> 20 CH FLOOR"
                        accent="brass"
                        width={520}
                        revealStartFrame={2}
                      >
                        Even in extreme congestion, regulators forbid collapsing onto a single lane — Bluetooth always hops across 20+ open frequencies.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b06_loss_drop_reprise",
                startFrame: g5[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MEASURED REAL-WORLD IMPACT"
                    headline="PACKET LOSS COLLAPSES UNDER 2%"
                    drawingNumber="BPE-36-27G"
                    tone="obsidian-lab"
                  >
                    <AdaptiveFreqHoppingSim mode="afh_dodge" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b06_modulo_summary_card",
                startFrame: g5[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT ENGINEERING LAYER"
                    headline="COIN-CELL TAGS & 1,000 W OVENS"
                    drawingNumber="BPE-36-27E"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_magnetron.png")}
                        style={{ width: 340, height: 350, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="BEYOND CLASSIC AFH"
                        title="BLE 3-GAP BEACONS + 8.3 ms SILENCE"
                        statBadge="NEXT CHAPTER"
                        accent="brass"
                        width={520}
                        revealStartFrame={2}
                      >
                        Discover how Bluetooth Low Energy skips scanning 79 lanes — and how a 5 g earbud folds a 31.25 mm antenna inside plastic.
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
