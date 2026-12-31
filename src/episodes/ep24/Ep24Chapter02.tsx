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
import { PrimarySourceProofCard } from "../../components/v9";
import {
  BlueprintBarChart,
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollMarkerHighlight,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, buildWeightedGrid, getEp24Chapter } from "./ep24Data";
import { NandCellStackCad3D } from "./Ep24Cad3D";
import { QuantumTunnelTrapSim } from "./Ep24Sims";
import { EP24_SPECIMEN_STAGES, renderEp24SpecimenSvg } from "./Ep24Specimen";

const TRANS = 16;

export const Ep24Chapter02: React.FC = () => {
  const ch = getEp24Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 16 shots total, 6 live B-roll (broll_06, broll_07, broll_08, broll_13, broll_14, broll_16 — 0 Ch01 overlap!), 1 cleanroom plate, 1 PrimarySourceProofCard!
  const g0 = buildShotGrid(seqDur[0], 3); // ~5.7s (broll_13, sim, compare)
  const g1 = buildShotGrid(seqDur[1], 4); // ~5.7s (bar chart, broll_06, versus, broll_14)
  const g2 = buildWeightedGrid(seqDur[2], [4.3, 4.0]); // PrimarySourceProofCard + broll_16 (< 5.8s!)
  const g3 = buildShotGrid(seqDur[3], 4); // ~5.7s (broll_07, StagedBlueprintChart, SpecimenSpine 1, broll_08)
  const g4 = buildShotGrid(seqDur[4], 5); // ~6.0s (band_bend sim, 3D CAD, plate_02, zero_volt sim, SplitFlap)

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        openingSting={null}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        sceneFoleyCues={[
          { file: "audio/sfx/switch.wav", startFrame: seqDur[0] + g1[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.12 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[1], durationFrames: 32, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Classical Brick Wall & 3.1 eV SiO2 Energy Cliff */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_microscope_lab_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_13.mp4"
                    imageSrc="media/ep24/broll_13_poster.jpg"
                    fieldStamp="SEMICONDUCTOR LAB • SILICON DIOXIDE BARRIER"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SiO2 ENERGY CLIFF"
                      value="3.1 eV"
                      sublabel="CLASSICAL ELECTRONS BOUNCE STRAIGHT BACK"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={6}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_classical_wall_sim",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 24-02A"
                    eyebrow="CLASSICAL BARRIER REFLECTION"
                    headline="THE 3.1 eV SOLID GLASS CLIFF"
                    tone="lit-drafting"
                  >
                    <QuantumTunnelTrapSim mode="zero_volt_vault" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_thermal_vs_barrier_compare",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ROOM TEMPERATURE ENERGY GAP"
                    headline="100× TOO WEAK TO CLIMB THE WALL"
                    drawingNumber="CMP 24-02A"
                    tone="deep-lab"
                  >
                    <BlueprintSpecCard
                      eyebrow="THERMAL ELECTRON (300 K)"
                      title="0.03 eV ENERGY"
                      statBadge="BOUNCES OFF"
                      accent="brass"
                      revealStartFrame={4}
                      width={740}
                      height={430}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 18 }}>
                        <Img src={staticFile("media/ep24/cutout_01_nand_chip.png")} style={{ width: 186, height: 168, objectFit: "contain", flexShrink: 0 }} />
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 25, lineHeight: 1.45, color: V10_COLORS.line }}>
                          Ordinary room-temperature electrons carry less than a tenth of an electron volt inside the channel.
                        </div>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="SOLID SiO2 OXIDE BARRIER"
                      title="3.1 eV CLIFF"
                      statBadge="100× HIGHER"
                      accent="crimson"
                      revealStartFrame={24}
                      width={740}
                      height={430}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 18 }}>
                        <Img src={staticFile("media/ep24/cutout_02_silicon_wafer.png")} style={{ width: 186, height: 168, objectFit: "contain", flexShrink: 0 }} />
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 25, lineHeight: 1.45, color: V10_COLORS.line }}>
                          Thermal energy cannot climb a 3.1 eV barrier — sealing electrons cleanly on whichever side they sit.
                        </div>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "vertical" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Why Brute Breakdown Melts a Permanent Short Circuit */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_energy_gap_bars",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 24-02A"
                    eyebrow="ENERGY BARRIER COMPARISON (eV)"
                    headline="WHY ELECTRONS CAN'T CLIMB OVER"
                    tone="lit-drafting"
                  >
                    <BlueprintBarChart
                      title="ELECTRON VS OXIDE ENERGY"
                      subtitle="ELECTRON VOLTS (eV)"
                      rows={[
                        { label: "ROOM-TEMP ELECTRON", value: 0.03, displayValue: "0.03 eV", tone: "cyan" },
                        { label: "SILICON BANDGAP", value: 1.12, displayValue: "1.12 eV", tone: "brass" },
                        { label: "SiO2 GLASS CLIFF", value: 3.1, displayValue: "3.10 eV", tone: "crimson" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_square_flash_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_06.mp4"
                    imageSrc="media/ep24/broll_06_poster.jpg"
                    fieldStamp="NAND SILICON PACKAGE • DIELECTRIC BREAKDOWN LIMIT"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={640}
                      y={320}
                      width={520}
                      height={360}
                      label="OXIDE BREAKDOWN = INSTANT SHORT"
                      color={V10_COLORS.crimsonPillBg}
                      startFrame={6}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_melt_vs_tunnel_versus",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="DESTRUCTIVE BREAKDOWN VS QUANTUM SLIP"
                    headline="CROSSING GLASS WITHOUT MELTING IT"
                    drawingNumber="CMP 24-02B"
                    tone="deep-lab"
                    cutoutSrc="media/ep24/cutout_01_nand_chip.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "BRUTE HEAT / ARC",
                      title: "PERMANENT SHORT",
                      statBadge: "FRIED IN μs",
                      accent: "crimson",
                      debunked: true,
                      body: "Punching electrons over the wall melts a conductive filament through the glass forever.",
                    }}
                    rightCard={{
                      eyebrow: "FOWLER-NORDHEIM",
                      title: "REVERSIBLE TUNNEL",
                      statBadge: "NO MELT",
                      accent: "brass",
                      body: "Bends the barrier thin so electron waves pass right through intact silica.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_silicon_die_broll",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_14.mp4"
                    imageSrc="media/ep24/broll_14_poster.jpg"
                    fieldStamp="EXPOSED SILICON DIE • SUB-MICRON GATE ARRAY"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep24/cutout_02_silicon_wafer.png"
                      position="top-left"
                      label="REWRITABLE SEALED GLASS"
                      sublabel="QUANTUM PHYSICS HELD THE KEY"
                      accent="brass"
                      startFrame={6}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 1928 Fowler-Nordheim Primary Source Citation */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_fowler_nordheim_source",
                startFrame: g2[0],
                render: () => (
                  <PrimarySourceProofCard
                    sourceName="PROCEEDINGS OF THE ROYAL SOCIETY A"
                    dateLabel="MAY 1928 · VOL. 119"
                    headline="ELECTRON EMISSION IN INTENSE ELECTRIC FIELDS"
                    quoteLines={[
                      "R. H. Fowler & L. Nordheim modeled how an intense electric field bends a flat barrier into a triangle.",
                      "Quantum wavefunctions transmit cleanly through the thinned barrier without thermal breakdown.",
                    ]}
                    highlightPhrase="bends a flat barrier into a triangle"
                    citation="Fowler & Nordheim (1928), Proc. R. Soc. Lond. A 119, 173–181"
                    theme="blueprint"
                    companionStickerSrc="media/ep24/cutout_02_silicon_wafer.png"
                  />
                ),
              },
              {
                id: "ch02_pcb_daylight_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_16.mp4"
                    imageSrc="media/ep24/broll_16_poster.jpg"
                    fieldStamp="SOLID-STATE CIRCUITRY • 1928 QUANTUM PHYSICS IN SILICON"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 20 V Charge Pump & 40 MV/cm Electric Field */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_ic_traces_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_07.mp4"
                    imageSrc="media/ep24/broll_07_poster.jpg"
                    fieldStamp="ON-CHIP CHARGE PUMP • BOOSTS 3.7 V BATTERY TO 20 V"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WRITE GATE PULSE"
                      value="20 V / 5 nm"
                      sublabel="40 MILLION VOLTS PER CENTIMETER"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={105}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_field_strength_chart",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 24-02"
                    eyebrow="ELECTRIC FIELD INTENSITY (MV/cm)"
                    headline="1,000× STRONGER THAN LIGHTNING"
                    tone="deep-lab"
                  >
                    <StagedBlueprintChart
                      title="5 nm OXIDE ELECTRIC FIELD"
                      subtitle="MILLION VOLTS PER CENTIMETER (MV/cm)"
                      maxValue={45}
                      calloutText="40 MV/cm AT 20 V"
                      calloutFrame={36}
                      series={[
                        {
                          name: "5 nm FLASH OXIDE FIELD",
                          color: V10_COLORS.brass,
                          revealStartFrame: 6,
                          points: [
                            { label: "0 V", value: 0, displayValue: "0" },
                            { label: "5 V", value: 10, displayValue: "10" },
                            { label: "10 V", value: 20, displayValue: "20" },
                            { label: "15 V", value: 30, displayValue: "30" },
                            { label: "20 V", value: 40, displayValue: "40 MV/cm" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_specimen_stage1",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-24"
                    specimenName="3D NAND QUANTUM CHARGE-TRAP STACK"
                    stages={EP24_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.52}
                    renderSpecimenSvg={renderEp24SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_pcb_grid_broll",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_08.mp4"
                    imageSrc="media/ep24/broll_08_poster.jpg"
                    fieldStamp="TUNGSTEN CONTROL GATE • HIGH-FIELD PULSE"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Band Bending, Wave Tunneling, and 0 V 10-Year Seal */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_band_bend_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 24-02B"
                    eyebrow="FOWLER-NORDHEIM BAND BENDING"
                    headline="20 V TILTS SOLID GLASS INTO A WEDGE"
                    tone="lit-drafting"
                  >
                    <QuantumTunnelTrapSim mode="band_bend" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_cad3d_tunneling",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <NandCellStackCad3D
                    eyebrow="3D QUANTUM CAPTURE"
                    title="ELECTRONS SLIP INTO NITRIDE SLEEVE"
                    drawingNumber="CAD 24-01B // 20 V WRITE"
                  />
                ),
              },
              {
                id: "ch02_cleanroom_plate",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep24/plate_02_cleanroom_fab.jpg"
                    fieldStamp="PRECISION OXIDE GROWTH • ZERO PINHOLE DEFECTS"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch02_zero_volt_reseal_sim",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 24-02C"
                    eyebrow="POWER DROPS TO 0 V"
                    headline="WALL SNAPS FLAT · CHARGE LOCKED"
                    tone="deep-lab"
                  >
                    <QuantumTunnelTrapSim mode="zero_volt_vault" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_splitflap_10yr",
                startFrame: g4[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="MET 24-02B"
                    eyebrow="JEDEC ROOM-TEMP RETENTION SPEC"
                    headline="SEALED WITHOUT A SINGLE SPARK"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 56, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep24/cutout_01_nand_chip.png")} style={{ width: 290, height: 240, objectFit: "contain" }} />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20 }}>
                        <BlueprintSplitFlap label="0 V HOLD" fromValue="20 V" toValue="10 YR" flipFrame={12} fontSize={84} width={460} />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 22, fontWeight: 700, color: V10_COLORS.brass }}>
                          0 V POWER OFF · ELECTRONS TRAPPED IN NITRIDE
                        </div>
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
