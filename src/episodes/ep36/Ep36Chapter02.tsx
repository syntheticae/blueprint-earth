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
  BlueprintBarChart,
  BlueprintMechanismBeat,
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
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp36Chapter } from "./ep36Data";
import { AdaptiveFreqHoppingSim, MicrowaveInterferenceSim } from "./Ep36Sims";
import { EP36_SPECIMEN_STAGES, renderEp36SpecimenSvg } from "./Ep36Specimen";

const TRANS = 16;

export const Ep36Chapter02: React.FC = () => {
  const ch = getEp36Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions natively (4+3+3+3+3 = 16 shots; SpecimenSpine stage 0)
  // EVEN-group live clips (1st use): broll_06, 07, 08, 10, 11, 18 (0 overlap with Ch01 or Ch03!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 4);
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
        openingSting={null}
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 1985 FCC Unlicensed Loophole */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_commuter_corridor_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_06_commuter_corridor.mp4"
                    imageSrc="media/ep36/broll_06_commuter_corridor_poster.jpg"
                    fieldStamp="UNLICENSED PUBLIC AIRWAVES · ZERO GOVERNMENT SPECTRUM FEES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1985 FCC RULING"
                      value="FREE AIR"
                      sublabel="CONSUMER GADGETS NEEDED SPECTRUM WITHOUT $M LICENSES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_specimen_s0",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-36"
                    specimenName="2.4 GHz BLUETOOTH RF ARCHITECTURE"
                    stages={EP36_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.85}
                    renderSpecimenSvg={renderEp36SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_b01_fcc_proof_card",
                startFrame: g0[2],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="US FCC PART 15.247 · UNLICENSED ISM SPREAD-SPECTRUM RULE"
                    dateLabel="MAY 1985"
                    headline="OPENING THE 2,400–2,483.5 MHz JUNK BAND TO CONSUMER RADIOS"
                    quoteLines={[
                      "Authorized unlicensed low-power transmitters inside the 2.4 GHz ISM band provided they spread energy across frequencies.",
                      "Required no spectrum auction fees — turning an industrial oven band into the global home of Wi-Fi and Bluetooth.",
                    ]}
                    highlightPhrase="spread energy across frequencies"
                    citation="47 CFR § 15.247 / Bluetooth SIG Core Specification Vol. 2"
                    companionStickerSrc="media/ep36/cutout_wifi_router.png"
                    pointerLabel="83.5 MHz SHARED"
                  />
                ),
              },
              {
                id: "ch02_b01_network_switch_broll",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_11_network_switch.mp4"
                    imageSrc="media/ep36/broll_11_network_switch_poster.jpg"
                    fieldStamp="LICENSED TELECOM BACKBONE vs FREE UNLICENSED ISM EDGE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE SPECTRUM TRADE-OFF"
                      value="$0 LICENSE"
                      sublabel="FREE ENTRY IN EXCHANGE FOR SHARING NOISY AIR"
                      position="bottom-left"
                      accent="crimson"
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

        {/* BEAT 02: Junk Band — 2,400 to 2,483.5 MHz & 2,450 MHz Water Absorption */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_splitflap_ism",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="INDUSTRIAL, SCIENTIFIC & MEDICAL (ISM) BAND"
                    headline="ONLY 83.5 MHz WIDE — CENTERED ON WATER"
                    drawingNumber="BPE-36-09"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_magnetron.png")}
                        style={{ width: 350, height: 360, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="UNLICENSED 2.4 GHz BAND WIDTH"
                          fromValue="2,400"
                          toValue="83.5 MHz"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={62}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="2,450 MHz RESONANCE"
                          title="BUILT FOR HEATING WATER"
                          statBadge="OVEN GARBAGE ZONE"
                          accent="crimson"
                          width={490}
                          revealStartFrame={4}
                        >
                          Water molecules absorb 2,450 MHz energy efficiently, so regulators wrote off the band for ovens.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b02_microwave_close_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_07_microwave_close.mp4"
                    imageSrc="media/ep36/broll_07_microwave_close_poster.jpg"
                    fieldStamp="KITCHEN MICROWAVE OVEN · 2,450 MHz CAVITY MAGNETRON"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="COPPER MAGNETRON"
                      sublabel="1,000 W INSIDE STEEL BOX"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep36/cutout_magnetron.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_spectrum_noise_sim",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE NOISIEST RADIO STREET ON EARTH"
                    headline="OVENS, Wi-Fi & EARBUDS IN 83.5 MHz"
                    drawingNumber="BPE-36-10"
                    tone="obsidian-lab"
                  >
                    <AdaptiveFreqHoppingSim mode="blind_collisions" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b02_motherboard_broll",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_20_motherboard_cpu.mp4"
                    imageSrc="media/ep36/broll_20_motherboard_cpu_poster.jpg"
                    fieldStamp="CONSUMER SILICON BUILT DIRECTLY INSIDE THE UNLICENSED 2.4 GHz STRIP"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FREE SPECTRUM BOOM"
                      value="2,450 MHz"
                      sublabel="WATER HEATING BAND BECAME GLOBAL WIRELESS HOME"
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

        {/* BEAT 03: Microwave Leak — 1,000 W Cavity, 5 mW/cm² Leak vs 0.1 nW Signal */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_microwave_use_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_08_microwave_use.mp4"
                    imageSrc="media/ep36/broll_08_microwave_use_poster.jpg"
                    fieldStamp="DOOR MESH GASKET · LEGAL LIMIT 5 mW/cm² AT 5 cm"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CAVITY vs LEAKAGE"
                      value="1,000 W"
                      sublabel="EVEN A TINY GASKET SPILL DWARFS BLUETOOTH"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b03_power_cliff_sim",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MILLION-TO-ONE MISMATCH"
                    headline="5 mW/cm² OVEN LEAK vs 0.1 nW AT YOUR EAR"
                    drawingNumber="BPE-36-11"
                    tone="obsidian-lab"
                  >
                    <MicrowaveInterferenceSim mode="power_cliff" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b03_magnetron_cutout_card",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MICROWAVE CAVITY MAGNETRON ANATOMY"
                    headline="1,000 W BROADBAND NOISE GENERATOR"
                    drawingNumber="BPE-36-12"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep36/cutout_magnetron.png")}
                        style={{ width: 370, height: 390, objectFit: "contain", filter: "drop-shadow(0 18px 34px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="UNREGULATED SIDEBANDS"
                        title="2,450 MHz THERMAL DRIFT"
                        statBadge="UP TO 5 mW/cm² LEAK"
                        accent="crimson"
                        width={520}
                        revealStartFrame={2}
                      >
                        A kitchen magnetron isn't precision-tuned like a phone chip — as it heats, broadband RF energy spills right across the middle of the 2.4 GHz band.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Wi-Fi Walls — 3 × 22 MHz = 66 MHz of 83.5 MHz */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_wifi_white_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_10_wifi_router_white.mp4"
                    imageSrc="media/ep36/broll_10_wifi_router_white_poster.jpg"
                    fieldStamp="IEEE 802.11 WLAN · CHANNELS 1, 6 & 11 (22 MHz EACH)"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THREE Wi-Fi HIGHWAYS"
                      value="66 MHz"
                      sublabel="SWALLOWS 79% OF THE ENTIRE 83.5 MHz BAND"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b04_bandwidth_barchart",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SPECTRUM FOOTPRINT COMPARISON"
                    headline="3 Wi-Fi CHANNELS CLAIM 66 OF 83.5 MHz"
                    drawingNumber="BPE-36-13"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", maxWidth: 1620 }}>
                      <BlueprintBarChart
                        title="BANDWIDTH INSIDE THE 2.4 GHz ISM BAND"
                        subtitle="MEGAHERTZ CLAIMED BY EACH WIRELESS PROTOCOL"
                        maxValue={90}
                        width={1020}
                        height={540}
                        rows={[
                          { label: "TOTAL UNLICENSED 2.4 GHz ISM STRIP", value: 83.5, displayValue: "83.5 MHz", tone: "cyan" },
                          { label: "3 NON-OVERLAPPING Wi-Fi LANES (1, 6, 11)", value: 66, displayValue: "66.0 MHz (79%)", tone: "crimson" },
                          { label: "1 SINGLE Wi-Fi CHANNEL (DSSS / OFDM)", value: 22, displayValue: "22.0 MHz", tone: "brass" },
                          { label: "1 CLASSIC BLUETOOTH HOPPING LANE", value: 6, displayValue: "1.0 MHz", tone: "cyan" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: 420 }}>
                        <Img
                          src={staticFile("media/ep36/cutout_wifi_router.png")}
                          style={{ width: 390, height: 290, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(4,12,26,0.55))" }}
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
                          79% OF BAND SWALLOWED
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_anechoic_plate",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep36/plate_02_anechoic_chamber.png"
                    fieldStamp="SPECTRUM CONGESTION TESTING · ZERO PERMANENT EMPTY LANES"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="22 MHz Wi-Fi WALL"
                      sublabel="COVERS 22 BLUETOOTH LANES AT ONCE"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Fixed-Channel Death */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b05_fixed_vs_spread",
                startFrame: g4[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHY EARLY HEADSETS FAILED"
                    headline="FIXED FREQUENCY vs SPREAD SPECTRUM"
                    drawingNumber="BPE-36-14"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep36/cutout_wifi_router.png"
                    leftCard={{
                      eyebrow: "EARLY WIRELESS AUDIO",
                      title: "PARK ON ONE FREQUENCY",
                      statBadge: "DEAD STATIC",
                      debunked: true,
                      accent: "crimson",
                      body: "One neighbor downloading video or reheating soup wipes out the single lane completely.",
                    }}
                    rightCard={{
                      eyebrow: "BLUETOOTH DESIGN",
                      title: "HOP ACROSS 79 LANES",
                      statBadge: "1,600 hops/s",
                      accent: "brass",
                      body: "Turning a narrow whisper into a moving frequency target breaks interference lock-in.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_b05_commuter_headphones_broll",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep36/broll_18_commuter_headphones.mp4"
                    imageSrc="media/ep36/broll_18_commuter_headphones_poster.jpg"
                    fieldStamp="MODERN COMMUTER TRANSIT · UNBROKEN AUDIO THROUGH PEAK CONGESTION"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE ONLY WAY OUT"
                      value="KEEP MOVING"
                      sublabel="HOP FASTER THAN ANY BURST CAN BLOCK YOU"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b05_collision_bridge_sim",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SETTING UP THE 1942 SOLUTION"
                    headline="HOW DO TWO TINY CHIPS JUMP TOGETHER?"
                    drawingNumber="BPE-36-15"
                    tone="obsidian-lab"
                  >
                    <AdaptiveFreqHoppingSim mode="blind_collisions" />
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
