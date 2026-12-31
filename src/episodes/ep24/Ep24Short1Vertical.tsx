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
import { NandCellStackCad3D } from "./Ep24Cad3D";
import { QuantumTunnelTrapSim, TlcVoltageLadderSim } from "./Ep24Sims";

const TRANS = 10;

export const Ep24Short1Vertical: React.FC = () => {
  const short = getEp24Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beats: [6.13, 15.43, 19.17, 6.10, 4.97]s -> 3+6+7+3+2 = 21 shots (~2.1..2.8s each, strictly <= 3.4s, 0 adjacent B-roll repeats)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 6);
  const g2 = buildShotGrid(seqDur[2], 7);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          {
            file: "audio/sfx/switch.wav",
            startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]),
            durationFrames: 30,
            volume: 0.13,
          },
          {
            file: "audio/sfx/caliper_click.wav",
            startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[0]),
            durationFrames: 30,
            volume: 0.12,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (hook): 10,000 Photos Survive 2 Years Inside Dead Phone */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep24/broll_v01.mp4"
                    imageSrc="media/ep24/broll_v01_poster.jpg"
                    eyebrow="ZERO-POWER PHONE PARADOX"
                    headline="ZERO-POWER PHOTOS"
                    forceLabel=""
                    targetX={540}
                    targetY={920}
                    counterFrom="0 V"
                    counterTo="10 YR"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={86} y={135} width={286} height={240} rx={12} fill="rgba(217,30,54,0.28)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={229} y={245} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          0 V DEAD
                        </text>
                        <text x={229} y={295} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          2 YEARS OFF
                        </text>

                        <line x1={410} y1={115} x2={410} y2={395} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />

                        <rect x={448} y={135} width={286} height={240} rx={12} fill="rgba(20,86,166,0.72)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={591} y={245} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.brass}>
                          5 nm GLASS
                        </text>
                        <text x={591} y={295} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          100% INTACT
                        </text>

                        <text x={410} y={465} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={46} fontWeight={700} fill={V10_COLORS.brass}>
                          QUANTUM CHARGE TRAPS
                        </text>
                        <text x={410} y={508} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#FFFFFF">
                          NO BATTERY · NO MAGNETS
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_hdd_contrast_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v03.mp4"
                    imageSrc="media/ep24/broll_v03_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="INSIDE YOUR PHONE"
                      value="ZERO PLATTERS"
                      sublabel="NO SPINNING DISKS OR MAGNETS"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={58}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_hdd_vs_nand_v",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="ZERO MOVING PARTS"
                    headline="SILICON VAULTS REPLACE DISKS"
                    drawingNumber="S1-01"
                    tone="lit-drafting"
                    cutoutSrc="media/ep24/cutout_01_nand_chip.png"
                    connectorLabel="VS"
                    vertical
                    leftCard={{
                      eyebrow: "HARD DRIVE",
                      title: "7,200 RPM",
                      statBadge: "FRAGILE",
                      accent: "crimson",
                      debunked: true,
                      body: "Spinning magnetic platters shatter on pocket drops.",
                    }}
                    rightCard={{
                      eyebrow: "3D NAND FLASH",
                      title: "5 nm GLASS",
                      statBadge: "SOLID STATE",
                      accent: "brass",
                      body: "Traps raw electrons inside sealed silica walls.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (a): Crack Open Chip — 5 nm Solid Glass Vaults */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_black_ic_v",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v02.mp4"
                    imageSrc="media/ep24/broll_v02_poster.jpg"
                    fieldStamp="THUMBNAIL-SIZED FLASH CHIP"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_b2_sealed_vault_sim_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S1-A"
                    eyebrow="5 nm SiO2 GLASS WALL"
                    headline="SEALED BEHIND 20 ATOMS"
                    tone="deep-lab"
                    vertical
                  >
                    <QuantumTunnelTrapSim mode="zero_volt_vault" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_glass_slide_v",
                startFrame: g1[2],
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
                      eyebrow="SOLID INSULATOR"
                      value="5 nm SiO2"
                      sublabel="BLOCKS ORDINARY ELECTRIC CURRENT"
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
                id: "s1_b2_compare_vault_v",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="BILLIONS OF CHARGE CELLS"
                    headline="RAW ELECTRONS BEHIND GLASS"
                    drawingNumber="S1-02"
                    tone="lit-drafting"
                    cutoutSrc="media/ep24/cutout_02_silicon_wafer.png"
                    connectorLabel="+"
                    vertical
                    leftCard={{
                      eyebrow: "BARRIER WIDTH",
                      title: "5 nm GLASS WALL",
                      statBadge: "20 ATOMS",
                      accent: "brass",
                      body: "15,000× thinner than one human hair.",
                    }}
                    rightCard={{
                      eyebrow: "ENERGY CLIFF",
                      title: "3.1 eV INSULATOR",
                      statBadge: "SEALED",
                      accent: "crimson",
                      body: "Ordinary electric current bounces straight off.",
                    }}
                  />
                ),
              },
              {
                id: "s1_b2_gold_pins_v",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v04.mp4"
                    imageSrc="media/ep24/broll_v04_poster.jpg"
                    fieldStamp="SILICON ARRAY • BILLIONS OF VAULTS"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_b2_splitflap_5nm_v",
                startFrame: g1[5],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="MET S1-A"
                    eyebrow="SOLID SILICA INSULATOR"
                    headline="ONLY FIVE NANOMETERS THICK"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, height: "100%" }}>
                      <Img src={staticFile("media/ep24/cutout_01_nand_chip.png")} style={{ width: 260, height: 200, objectFit: "contain" }} />
                      <BlueprintSplitFlap label="OXIDE WALL" fromValue="75 μm" toValue="5 nm" flipFrame={10} fontSize={78} width={440} />
                      <div style={{ fontFamily: V10_FONTS.mono, fontSize: 20, fontWeight: 700, color: V10_COLORS.brass }}>
                        20 ATOMS OF SOLID GLASS
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "horizontal" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (b): 20 V Field Tilts Solid Glass — Quantum Wave Tunneling */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_socket_pins_v",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v06.mp4"
                    imageSrc="media/ep24/broll_v06_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="TAP CAPTURE"
                      value="20 V BLAST"
                      sublabel="SLAMS TUNGSTEN GATE ABOVE VAULT"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_band_bend_sim_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S1-B"
                    eyebrow="FOWLER-NORDHEIM TUNNELING"
                    headline="20 V TILTS WALL INTO A WEDGE"
                    tone="lit-drafting"
                    vertical
                  >
                    <QuantumTunnelTrapSim mode="band_bend" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_cad3d_pillar_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => <NandCellStackCad3D vertical />,
              },
              {
                id: "s1_b3_black_ic_stagger_v",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v02.mp4"
                    imageSrc="media/ep24/broll_v02_poster.jpg"
                    fieldStamp="40 MILLION VOLTS / cm FIELD"
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
                  />
                ),
              },
              {
                id: "s1_b3_wave_tunnel_sim_v",
                startFrame: g2[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S1-C"
                    eyebrow="ELECTRON PROBABILITY WAVE"
                    headline="TUNNELS STRAIGHT THROUGH GLASS"
                    tone="deep-lab"
                    vertical
                  >
                    <QuantumTunnelTrapSim mode="band_bend" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_microscope_stagger_v",
                startFrame: g2[5],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v05.mp4"
                    imageSrc="media/ep24/broll_v05_poster.jpg"
                    fieldStamp="ZERO MELTING · ZERO HOLE DRILLED"
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
                  />
                ),
              },
              {
                id: "s1_b3_compare_pulse_v",
                startFrame: g2[6],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="QUANTUM SHORTCUT"
                    headline="NO MELT · NO PHYSICAL GAP"
                    drawingNumber="S1-03"
                    tone="lit-drafting"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="20 V WRITE PULSE"
                      title="40 MV/cm WEDGE"
                      statBadge="WAVE SLIP"
                      accent="crimson"
                      revealStartFrame={2}
                      width={700}
                      height={360}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 12 }}>
                        <Img src={staticFile("media/ep24/cutout_01_nand_chip.png")} style={{ width: 150, height: 136, objectFit: "contain", flexShrink: 0 }} />
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 25, lineHeight: 1.4, color: V10_COLORS.line }}>
                          Electrons cross intact 5 nm glass as quantum probability waves.
                        </div>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="0 V POWER OFF"
                      title="FLAT 3.1 eV WALL"
                      statBadge="10 YR SEAL"
                      accent="brass"
                      revealStartFrame={16}
                      width={700}
                      height={360}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 12 }}>
                        <Img src={staticFile("media/ep24/cutout_02_silicon_wafer.png")} style={{ width: 146, height: 136, objectFit: "contain", flexShrink: 0 }} />
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 25, lineHeight: 1.4, color: V10_COLORS.line }}>
                          The solid barrier snaps flat the instant battery voltage drops.
                        </div>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (c): Switch Voltage Off — Locked for 10 Years */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_reseal_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S1-D"
                    eyebrow="0 V POWER OFF"
                    headline="LOCKED INSIDE FOR 10 YEARS"
                    tone="deep-lab"
                    vertical
                  >
                    <QuantumTunnelTrapSim mode="zero_volt_vault" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_phone_stagger_v",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v01.mp4"
                    imageSrc="media/ep24/broll_v01_poster.jpg"
                    fieldStamp="10-YEAR UNPOWERED MEMORY"
                    loopVideo={false}
                    startFromSec={1.6}
                    vertical
                  />
                ),
              },
              {
                id: "s1_b4_tlc_sim_v",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S1-E"
                    eyebrow="3-BIT TLC CHARGE VAULTS"
                    headline="8 LEVELS · ZERO BATTERY"
                    tone="lit-drafting"
                    vertical
                  >
                    <TlcVoltageLadderSim mode="electron_budget" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (loop): Seamless Loop Back Into 10,000 Photos Paradox */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_cad_loop_v",
                startFrame: g4[0],
                render: () => (
                  <NandCellStackCad3D
                    vertical
                    eyebrow="SILENT GLASS BARRIER"
                    title="KEEPS WORKING AT 0 V"
                    drawingNumber="CAD S1 // LOOP"
                  />
                ),
              },
              {
                id: "s1_b5_socket_stagger_v",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_v06.mp4"
                    imageSrc="media/ep24/broll_v06_poster.jpg"
                    fieldStamp="5 nm QUANTUM VAULTS"
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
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
