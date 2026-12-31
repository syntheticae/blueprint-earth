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
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, buildWeightedGrid, getEp24Chapter, splitBeatsToFive } from "./ep24Data";
import { OxideWearAndLdpcSim } from "./Ep24Sims";

const TRANS = 16;

export const Ep24Chapter05: React.FC = () => {
  const ch = getEp24Chapter("ch05");
  const fiveBeats = splitBeatsToFive(ch.beats); // 5 sequences -> 4 TransitionSeries.Transition cuts!
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 15 shots total, 6 live B-roll (broll_07, broll_08, broll_13, broll_14, broll_16, broll_04 — all 2nd use staggered, 0 Ch04 overlap!), 1 SEM plate, 1 JEDEC PrimarySourceProofCard!
  const g0 = buildWeightedGrid(seqDur[0], [4.2, 6.8, 4.1]); // broll_13(1.8), scar sim, broll_16(1.3)
  const g1 = buildWeightedGrid(seqDur[1], [4.2, 5.4, 4.0]); // broll_14(1.8), temp chart, broll_07(1.8)
  const g2 = buildShotGrid(seqDur[2], 2); // ~6.6s each (drawer vs car compare, JEDEC PrimarySourceProofCard)
  const g3SimStart = 405;
  const g4 = buildWeightedGrid(seqDur[4], [6.8, 4.4, 6.8]); // endurance bars, broll_04(1.8), SplitFlap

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
          { file: "audio/sfx/switch.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.12 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3SimStart, durationFrames: 32, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 20 V Tunneling Breaks Silicon-Oxygen Bonds Inside 5 nm Glass */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_microscope_wear_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_13.mp4"
                    imageSrc="media/ep24/broll_13_poster.jpg"
                    fieldStamp="HIGH-FIELD WEAR • 20 V ACROSS 5 nm GLASS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="HIDDEN PHYSICAL BILL"
                      value="Si-O BREAK"
                      sublabel="HOT ELECTRONS SNAP ATOMIC GLASS BONDS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_oxide_scar_sim",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 24-05A"
                    eyebrow="TUNNEL OXIDE FATIGUE"
                    headline="EVERY SAVE SCARS THE 5 nm GLASS"
                    tone="lit-drafting"
                  >
                    <OxideWearAndLdpcSim mode="oxide_scars" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_pcb_wear_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_16.mp4"
                    imageSrc="media/ep24/broll_16_poster.jpg"
                    fieldStamp="IRREVERSIBLE LATTICE DAMAGE • SEALED CHIP"
                    loopVideo={false}
                    startFromSec={1.3}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={640}
                      y={320}
                      width={560}
                      height={310}
                      label="BROKEN SILICA CANNOT SELF-HEAL"
                      color={V10_COLORS.crimsonPillBg}
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02A: Trap-Assisted Tunneling & Heat Acceleration */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_silicon_die_heat_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_14.mp4"
                    imageSrc="media/ep24/broll_14_poster.jpg"
                    fieldStamp="THERMAL CHARGE ESCAPE • HIGH AMBIENT HEAT"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep24/cutout_01_nand_chip.png"
                      position="top-left"
                      label="HOT CAR DRAINS CHARGE"
                      sublabel="HEAT ACCELERATES ESCAPE FAST"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_retention_temp_chart",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 24-05"
                    eyebrow="UNPOWERED RETENTION VS TEMPERATURE"
                    headline="HEAT SLASHES DATA RETENTION FAST"
                    tone="lit-drafting"
                  >
                    <StagedBlueprintChart
                      title="WORN TLC DATA RETENTION CURVE"
                      subtitle="UNPOWERED YEARS BY STORAGE TEMP"
                      maxValue={12}
                      calloutText="55°C+ = WEEKS ONLY"
                      calloutFrame={34}
                      series={[
                        {
                          name: "UNPOWERED RETENTION (YR)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 6,
                          points: [
                            { label: "20°C", value: 10, displayValue: "10 yr" },
                            { label: "30°C", value: 5.5, displayValue: "5.5 yr" },
                            { label: "40°C", value: 2.2, displayValue: "2.2 yr" },
                            { label: "55°C", value: 0.6, displayValue: "7 mo" },
                            { label: "70°C", value: 0.1, displayValue: "5 wk" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_ic_traces_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_07.mp4"
                    imageSrc="media/ep24/broll_07_poster.jpg"
                    fieldStamp="UNPOWERED DRIFT • CHARGE LEAKS BACK TO CHANNEL"
                    loopVideo={false}
                    startFromSec={1.8}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02B: Cool Desk Drawer vs Hot Car + JEDEC JESD218 Standard */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_drawer_vs_car_compare",
                startFrame: g2[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ARRHENIUS THERMAL LEAKAGE"
                    headline="COOL DESK DRAWER VS HOT CAR DASH"
                    drawingNumber="CMP 24-05B"
                    tone="deep-lab"
                  >
                    <BlueprintSpecCard
                      eyebrow="25°C COOL DRAWER"
                      title="YEARS OF RETENTION"
                      statBadge="LOW KINETIC KICK"
                      accent="brass"
                      revealStartFrame={4}
                      width={740}
                      height={430}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 18 }}>
                        <Img src={staticFile("media/ep24/cutout_01_nand_chip.png")} style={{ width: 186, height: 168, objectFit: "contain", flexShrink: 0 }} />
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 25, lineHeight: 1.45, color: V10_COLORS.line }}>
                          Cool trapped electrons lack the kinetic punch to hop between oxide defects.
                        </div>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="65°C HOT CAR CABIN"
                      title="WEEKS TO MONTHS"
                      statBadge="FAST LEAK"
                      accent="crimson"
                      debunked
                      revealStartFrame={24}
                      width={740}
                      height={430}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 18 }}>
                        <Img src={staticFile("media/ep24/cutout_02_silicon_wafer.png")} style={{ width: 186, height: 168, objectFit: "contain", flexShrink: 0 }} />
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 25, lineHeight: 1.45, color: V10_COLORS.line }}>
                          Thermal energy launches electrons across stepping-stone scars back into the channel.
                        </div>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_jedec_source_card",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    sourceName="JEDEC SOLID STATE TECHNOLOGY ASSOC."
                    dateLabel="STANDARD JESD218B"
                    headline="SSD ENDURANCE & TEMPERATURE RETENTION SPEC"
                    quoteLines={[
                      "Unpowered flash charge loss doubles roughly every 5°C rise in ambient storage temperature.",
                      "End-of-life cycled blocks must still meet strict retention windows after 1,000–3,000 P/E cycles.",
                    ]}
                    highlightPhrase="doubles roughly every 5°C rise"
                    citation="JEDEC JESD218B · Solid-State Drive Reliability & Endurance Test Method"
                    theme="blueprint"
                    companionStickerSrc="media/ep24/cutout_01_nand_chip.png"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "horizontal" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 16 KB Page Write vs 8 MB (512-Page) Block Erase Asymmetry */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_page_vs_block_versus",
                startFrame: 0,
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="FLASH WIRING ASYMMETRY"
                    headline="WRITE ONE PAGE · ERASE 512 PAGES"
                    drawingNumber="CMP 24-05C"
                    tone="lit-drafting"
                    cutoutSrc="media/ep24/cutout_02_silicon_wafer.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "PROGRAM GRANULARITY",
                      title: "16 KB SINGLE PAGE",
                      statBadge: "1 PAGE WRITE",
                      accent: "brass",
                      body: "Your flash chip writes fresh bytes cleanly onto one 16-kilobyte page at a time.",
                    }}
                    rightCard={{
                      eyebrow: "ERASE GRANULARITY",
                      title: "8 MB ENTIRE BLOCK",
                      statBadge: "512 PAGES",
                      accent: "crimson",
                      debunked: true,
                      body: "Shared substrate erase wells force a 20 V reverse wipe across all 512 pages together.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_asymmetry_sim",
                startFrame: 270,
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 24-05B"
                    eyebrow="COMMON SUBSTRATE ERASE WELL"
                    headline="512 × 16 KB = 8 MB FORCED WIPE"
                    tone="deep-lab"
                  >
                    <OxideWearAndLdpcSim mode="oxide_scars" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_pcb_grid_broll",
                startFrame: 540,
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_08.mp4"
                    imageSrc="media/ep24/broll_08_poster.jpg"
                    fieldStamp="SHARED BLOCK BUS • COMMON SUBSTRATE ERASE WELL"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="BLOCK SIZE RATIO"
                      value="512 : 1"
                      sublabel="ERASE BLOCK IS 512× LARGER THAN WRITE PAGE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 1,000–3,000 TLC Erase Cycle Ceiling */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_endurance_bar_chart",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 24-05"
                    eyebrow="PROGRAM / ERASE (P/E) CYCLE ENDURANCE"
                    headline="DENSE TLC SURVIVES 1,000–3,000 CYCLES"
                    tone="deep-lab"
                  >
                    <BlueprintBarChart
                      title="BLOCK ERASE ENDURANCE BY CELL TYPE"
                      subtitle="TYPICAL PROGRAM / ERASE CYCLES"
                      rows={[
                        { label: "SLC (1 BIT · 2 STATES)", value: 100000, displayValue: "100,000", tone: "cyan" },
                        { label: "MLC (2 BITS · 4 STATES)", value: 10000, displayValue: "10,000", tone: "cyan" },
                        { label: "TLC (3 BITS · 8 STATES)", value: 3000, displayValue: "1,000–3,000", tone: "brass" },
                        { label: "QLC (4 BITS · 16 STATES)", value: 1000, displayValue: "~1,000 MAX", tone: "crimson" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_hdd_contrast_broll",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_04.mp4"
                    imageSrc="media/ep24/broll_04_poster.jpg"
                    fieldStamp="MAGNETIC PLATTER VS FINITE SILICON OXIDE WEAR"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="FINITE SILICON LIFESPAN"
                      value="3,000 MAX"
                      sublabel="ERASE CYCLES PER DENSE TLC BLOCK"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={88}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_splitflap_3000",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="MET 24-05"
                    eyebrow="TRIPLE-LEVEL CELL BLOCK CEILING"
                    headline="WHEN 5 nm GLASS LEAKS TOO FAST"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 56, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep24/cutout_01_nand_chip.png")} style={{ width: 280, height: 240, objectFit: "contain" }} />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20 }}>
                        <BlueprintSplitFlap label="TLC LIMIT" fromValue="100,000" toValue="3,000" flipFrame={12} fontSize={78} width={480} />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 22, fontWeight: 700, color: V10_COLORS.brass }}>
                          FULL P/E CYCLES BEFORE OXIDE RETENTION FAILS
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
