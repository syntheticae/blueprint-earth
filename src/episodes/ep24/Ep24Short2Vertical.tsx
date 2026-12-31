import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp24Short } from "./ep24Data";
import { SiliconWaferDieCad3D } from "./Ep24Cad3D";
import { OxideWearAndLdpcSim, QuantumTunnelTrapSim } from "./Ep24Sims";

const TRANS = 10;

export const Ep24Short2Vertical: React.FC = () => {
  const short = getEp24Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beats: [5.83, 15.23, 12.27, 11.03, 5.03]s -> 3+6+5+4+2 = 20 shots (~2.0..2.8s each, strictly <= 3.4s, 0 adjacent B-roll repeats)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 6);
  const g2 = buildShotGrid(seqDur[2], 5);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/switch.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          {
            file: "audio/sfx/caliper_click.wav",
            startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[0]),
            durationFrames: 30,
            volume: 0.12,
          },
          {
            file: "audio/sfx/blueprint_unfold.wav",
            startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[0]),
            durationFrames: 32,
            volume: 0.13,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (hook): 20 V Saves Photos Yet Erodes 5 nm Glass */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep24/broll_v02.mp4"
                    imageSrc="media/ep24/broll_v02_poster.jpg"
                    eyebrow="FLASH OXIDE WEAR PARADOX"
                    headline="20 V SCARS GLASS"
                    forceLabel=""
                    targetX={540}
                    targetY={920}
                    counterFrom="20 V"
                    counterTo="3,000×"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={86} y={135} width={286} height={240} rx={12} fill="rgba(217,30,54,0.30)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={229} y={242} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          20 V PULSE
                        </text>
                        <text x={229} y={294} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          SNAPS Si-O
                        </text>

                        <line x1={410} y1={115} x2={410} y2={395} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />

                        <rect x={448} y={135} width={286} height={240} rx={12} fill="rgba(20,86,166,0.72)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={591} y={242} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill={V10_COLORS.brass}>
                          3,000 CYCLES
                        </text>
                        <text x={591} y={294} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          GLASS LEAKS
                        </text>

                        <text x={410} y={465} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                          WHY YOUR CHIP SURVIVES
                        </text>
                        <text x={410} y={508} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#FFFFFF">
                          5 nm GLASS · FINITE ENDURANCE
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_microscope_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v05.mp4"
                    imageSrc="media/ep24/broll_v05_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="EVERY WRITE PULSE"
                      value="Si-O SCARS"
                      sublabel="HIGH-ENERGY ELECTRONS BREAK BONDS"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={56}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b1_scars_sim_v",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S2-A"
                    eyebrow="5 nm TUNNEL BARRIER"
                    headline="BROKEN BONDS FORM LEAK PATHS"
                    tone="deep-lab"
                    vertical
                  >
                    <OxideWearAndLdpcSim mode="oxide_scars" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (a): Stepping-Stone Traps Inside Silicon Dioxide */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_gold_pins_v",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v04.mp4"
                    imageSrc="media/ep24/broll_v04_poster.jpg"
                    fieldStamp="20 V QUANTUM TUNNEL WRITE"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_b2_stepping_stones_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S2-B"
                    eyebrow="OXIDE TRAP ACCUMULATION"
                    headline="SCARS ACT LIKE STEPPING STONES"
                    tone="lit-drafting"
                    vertical
                  >
                    <OxideWearAndLdpcSim mode="oxide_scars" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_socket_v",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v06.mp4"
                    imageSrc="media/ep24/broll_v06_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="PERMANENT DAMAGE"
                      value="NO REPAIR"
                      sublabel="ELECTRONS START LEAKING BACK OUT"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={66}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_tunnel_sim_v",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S2-C"
                    eyebrow="40 MV/cm ELECTRIC FIELD"
                    headline="WHY HIGH VOLTAGE TIRES SILICA"
                    tone="deep-lab"
                    vertical
                  >
                    <QuantumTunnelTrapSim mode="band_bend" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_ic_stagger_v",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v02.mp4"
                    imageSrc="media/ep24/broll_v02_poster.jpg"
                    fieldStamp="SEALED NAND SILICON DIE"
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
                  />
                ),
              },
              {
                id: "s2_b2_compare_fresh_worn_v",
                startFrame: g1[5],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="OXIDE FATIGUE"
                    headline="FRESH GLASS VS SCARRED GLASS"
                    drawingNumber="S2-01"
                    tone="lit-drafting"
                    cutoutSrc="media/ep24/cutout_01_nand_chip.png"
                    connectorLabel="VS"
                    vertical
                    leftCard={{
                      eyebrow: "FRESH 5 nm CELL",
                      title: "10-YEAR SEAL",
                      statBadge: "INTACT",
                      accent: "brass",
                      body: "Clean Si-O lattice traps electrons cleanly.",
                    }}
                    rightCard={{
                      eyebrow: "WORN 5 nm CELL",
                      title: "FAST CHARGE LEAK",
                      statBadge: "SCARRED",
                      accent: "crimson",
                      debunked: true,
                      body: "Broken bonds let charge hop straight out.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "horizontal" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (b): 16 KB Page Write vs 8 MB Block Erase & 3,000 Cycles */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_page_block_versus_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="BRUTAL WIRING QUIRK"
                    headline="16 KB WRITE · 8 MB ERASE"
                    drawingNumber="S2-02"
                    tone="deep-lab"
                    cutoutSrc="media/ep24/cutout_02_silicon_wafer.png"
                    connectorLabel="VS"
                    vertical
                    leftCard={{
                      eyebrow: "WRITE PAGE",
                      title: "16 KB ONLY",
                      statBadge: "1 PAGE",
                      accent: "brass",
                      body: "Writes fresh bytes cleanly onto one page.",
                    }}
                    rightCard={{
                      eyebrow: "ERASE BLOCK",
                      title: "8 MB WIPE",
                      statBadge: "512 PAGES",
                      accent: "crimson",
                      debunked: true,
                      body: "Wipes all 512 pages at once to clear space.",
                    }}
                  />
                ),
              },
              {
                id: "s2_b3_microscope_stagger_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v05.mp4"
                    imageSrc="media/ep24/broll_v05_poster.jpg"
                    fieldStamp="512 PAGES PER ERASE BLOCK"
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
                  />
                ),
              },
              {
                id: "s2_b3_wear_sim_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S2-D"
                    eyebrow="TLC ENDURANCE CEILING"
                    headline="3,000 ERASE CYCLES MAX"
                    tone="lit-drafting"
                    vertical
                  >
                    <OxideWearAndLdpcSim mode="oxide_scars" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_pins_stagger_v",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v04.mp4"
                    imageSrc="media/ep24/broll_v04_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.4}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="BLOCK LIMIT"
                      value="3,000×"
                      sublabel="BEFORE GLASS LEAKS TOO FAST TO TRUST"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={62}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_splitflap_3000_v",
                startFrame: g2[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="MET S2-A"
                    eyebrow="DENSE TLC BLOCK ENDURANCE"
                    headline="THREE THOUSAND ERASE CYCLES"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, height: "100%" }}>
                      <Img src={staticFile("media/ep24/cutout_01_nand_chip.png")} style={{ width: 260, height: 200, objectFit: "contain" }} />
                      <BlueprintSplitFlap label="TLC LIMIT" fromValue="100,000" toValue="3,000" flipFrame={10} fontSize={72} width={460} />
                      <div style={{ fontFamily: V10_FONTS.mono, fontSize: 20, fontWeight: 700, color: V10_COLORS.brass }}>
                        16 KB WRITE · 8 MB BLOCK ERASE
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (c): Hidden Controller Wear Leveling + LDPC ECC Math */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_cad_package_v",
                startFrame: g3[0],
                render: () => <SiliconWaferDieCad3D vertical />,
              },
              {
                id: "s2_b4_controller_sim_v",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S2-E"
                    eyebrow="SILENT SILICON REFEREE"
                    headline="WEAR LEVELING + LDPC ECC"
                    tone="lit-drafting"
                    vertical
                  >
                    <OxideWearAndLdpcSim mode="controller_rescue" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_socket_stagger_v",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v06.mp4"
                    imageSrc="media/ep24/broll_v06_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="ERROR CORRECTION"
                      value="LDPC MATH"
                      sublabel="REBUILDS FLIPPED BITS BEFORE WAKE"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_compare_rescue_v",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="TWO SILENT RESCUE LOOPS"
                    headline="WHY YOUR CHIP LASTS FOR YEARS"
                    drawingNumber="S2-03"
                    tone="deep-lab"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="LOOP 1 · ROUTING"
                      title="WEAR LEVELING"
                      statBadge="FRESH BLOCKS"
                      accent="brass"
                      revealStartFrame={2}
                      width={700}
                      height={360}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 12 }}>
                        <Img src={staticFile("media/ep24/cutout_02_silicon_wafer.png")} style={{ width: 146, height: 136, objectFit: "contain", flexShrink: 0 }} />
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 25, lineHeight: 1.4, color: V10_COLORS.line }}>
                          Shuffles writes evenly across fresh blocks across the silicon die.
                        </div>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="LOOP 2 · MATH"
                      title="LDPC PARITY ECC"
                      statBadge="100% CLEAN"
                      accent="crimson"
                      revealStartFrame={16}
                      width={700}
                      height={360}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 12 }}>
                        <Img src={staticFile("media/ep24/cutout_01_nand_chip.png")} style={{ width: 150, height: 136, objectFit: "contain", flexShrink: 0 }} />
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 25, lineHeight: 1.4, color: V10_COLORS.line }}>
                          Rebuilds flipped bits cleanly before your screen even wakes up.
                        </div>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (loop): Seamless Loop Back Into 20 V Wear Rule */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_phone_daylight_v",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v01.mp4"
                    imageSrc="media/ep24/broll_v01_poster.jpg"
                    fieldStamp="NIGHT AFTER NIGHT · HIDDEN REFEREE"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_b5_cad_loop_v",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <SiliconWaferDieCad3D
                    vertical
                    eyebrow="WORKS OVERTIME"
                    title="BEHIND EVERY 20 V SAVE"
                    drawingNumber="CAD S2 // LOOP"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
