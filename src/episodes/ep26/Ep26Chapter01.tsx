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
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildWeightedGrid, getEp26Chapter } from "./ep26Data";
import { EP26_SPECIMEN_STAGES, renderEp26SpecimenSvg } from "./Ep26Specimen";

const TRANS = 16;

export const Ep26Chapter01: React.FC = () => {
  const ch = getEp26Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beats: [19.6, 24.83, 14.93, 15.37, 16.17] -> 5+4+3+3+3 = 18 shots (all <= 6.2s < 6.8s, >=7 cuts in 0-30s, 6 first-use B-roll!)
  const g0 = buildWeightedGrid(seqDur[0], [3.6, 3.8, 3.8, 4.2, 4.2]);
  const g1 = buildWeightedGrid(seqDur[1], [5.4, 6.2, 6.6, 6.6]);
  const g2 = buildWeightedGrid(seqDur[2], [5.0, 5.2, 4.8]);
  const g3 = buildWeightedGrid(seqDur[3], [5.0, 5.4, 5.0]);
  const g4 = buildWeightedGrid(seqDur[4], [5.2, 5.6, 5.4]);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 32, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 36, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: TelemetryCountdownHook Daylight Lab Cold Open (Cycle-5 Step 3) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_telemetry_open",
                startFrame: g0[0],
                render: () => (
                  <TelemetryCountdownHook
                    videoSrc="media/ep26/broll_01.mp4"
                    imageSrc="media/ep26/broll_01_poster.jpg"
                    startValue={0}
                    targetValue={1050}
                    unit="°C"
                    label="GaN CRYSTAL FURNACE · 30-YEAR WALL"
                    thresholdBadge="16% LATTICE GAP · ZERO BLUE LEDs (1962–1993)"
                    subline="NO BLUE DIODE = NO SOLID-STATE WHITE LIGHT"
                    accent={V10_COLORS.brass}
                  />
                ),
              },
              {
                id: "ch01_white_bulb_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_03.mp4"
                    imageSrc="media/ep26/broll_03_poster.jpg"
                    fieldStamp="HOUSEHOLD WHITE LED · HIDDEN BLUE CHIP CORE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE MISSING COLOR"
                      value="31 YEARS"
                      sublabel="1962 RED DIODE -> 1993 BLUE LED"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={84}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_rgb_leds_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_02.mp4"
                    imageSrc="media/ep26/broll_02_poster.jpg"
                    fieldStamp="SOLID-STATE DIODES · RED & GREEN FIRST"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep26/cutout_02_blue_led_die.png"
                      position="bottom-right"
                      label="450 nm BLUE DIE"
                      sublabel="FINAL PRIMARY NEEDED FOR WHITE"
                      accent="brass"
                      startFrame={5}
                      durationFrames={84}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_31yr_gap_splitflap",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE 30-YEAR SOLID-STATE BOTTLENECK"
                    headline="RED & GREEN IN 1962 — ZERO BLUE UNTIL 1993"
                    drawingNumber="BPE-26-01"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="1962"
                        toValue="1993"
                        label="31 YEARS WITHOUT A BRIGHT BLUE LED"
                        accent="crimson"
                        flipFrame={5}
                        flipDuration={18}
                        width={540}
                        fontSize={74}
                      />
                      <Img
                        src={staticFile("media/ep26/cutout_02_blue_led_die.png")}
                        style={{ width: 320, height: 304, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_specimen_stage0",
                startFrame: g0[4],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-26"
                    specimenName="GaN BLUE LED EPITAXIAL CRYSTAL STACK"
                    stages={EP26_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.22}
                    renderSpecimenSvg={renderEp26SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 1962 Red + 1968 Green vs 30-Year Missing Blue & Hot Filaments */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_edison_filaments_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_04.mp4"
                    imageSrc="media/ep26/broll_04_poster.jpg"
                    fieldStamp="INCANDESCENT TUNGSTEN ERA · >90% HEAT WASTE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PRE-1993 LIGHTING"
                      value="16 lm/W"
                      sublabel="BURNING METAL WIRES WASTED ELECTRICITY"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_rgb_timeline_versus",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="OPTICAL TIMELINE PARADOX"
                    headline="RED & GREEN WORKED — BLUE BROKE LABS"
                    drawingNumber="BPE-26-01"
                    tone="lit-drafting"
                    cutoutSrc="media/ep26/cutout_03_led_bulb_cutaway.png"
                    connectorLabel="31 YRS"
                    leftCard={{
                      eyebrow: "1962–1968",
                      title: "RED & GREEN LEDs",
                      statBadge: "1.9–2.2 eV",
                      accent: "brass",
                      body: "Nick Holonyak's 1962 GaAsP red diode and green GaP lamps quickly filled calculators and panels.",
                    }}
                    rightCard={{
                      eyebrow: "STALLED UNTIL 1993",
                      title: "NO BLUE -> NO WHITE",
                      statBadge: "2.75 eV WALL",
                      accent: "crimson",
                      debunked: true,
                      body: "Without high-energy blue photons, white solid-state bulbs remained physically impossible.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_phone_screen_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_17.mp4"
                    imageSrc="media/ep26/broll_17_poster.jpg"
                    fieldStamp="MODERN RGB DISPLAYS · DEPEND ON BLUE GaN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="EVERY SCREEN TODAY"
                      value="R + G + B"
                      sublabel="BLUE UNLOCKED BACKLIGHTS & WHITE BULBS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_wait_gap_splitflap",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="SOLID-STATE LIGHTING GAP"
                    headline="HOMES REMAINED CHAINED TO HOT WIRES"
                    drawingNumber="BPE-26-01B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 44, width: "100%", justifyContent: "center" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap fromValue="1962" toValue="1993" label="31-YEAR BLUE LED WAIT" accent="crimson" flipFrame={6} flipDuration={18} width={440} />
                        <BlueprintSplitFlap fromValue="RED + GRN" toValue="NO WHITE" label="MISSING THIRD PRIMARY" accent="brass" flipFrame={14} flipDuration={18} width={440} />
                      </div>
                      <Img src={staticFile("media/ep26/cutout_03_led_bulb_cutaway.png")} style={{ width: 240, height: 410, objectFit: "contain" }} />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Bandgap Energy Cliff Chart (Red 1.9 eV -> Green 2.2 eV -> Blue 2.75 eV -> GaN UV 3.40 eV) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_bandgap_bars",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SEMICONDUCTOR BANDGAP PHYSICS"
                    headline="HIGHER ENERGY CLIFF = SHORTER WAVELENGTH"
                    drawingNumber="BPE-26-02"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="PHOTON ENERGY CLIFF BY COLOR (eV)"
                      subtitle="ELECTRON DROP ACROSS SEMICONDUCTOR BANDGAP"
                      maxValue={3.8}
                      rows={[
                        { label: "RED GaAsP (650 nm)", value: 1.9, displayValue: "1.90 eV", tone: "crimson" },
                        { label: "GREEN GaP (555 nm)", value: 2.2, displayValue: "2.20 eV", tone: "brass" },
                        { label: "BLUE InGaN (450 nm)", value: 2.75, displayValue: "2.75 eV", tone: "cyan" },
                        { label: "PURE GaN UV (365 nm)", value: 3.4, displayValue: "3.40 eV", tone: "cyan" },
                      ]}
                      startFrame={4}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_photon_curve",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PLANCK PHOTON RELATION · E = hc / λ"
                    headline="BLUE DEMANDS A 2.75 eV ATOMIC DROP"
                    drawingNumber="BPE-26-03"
                    tone="lit-drafting"
                  >
                    <StagedBlueprintChart
                      title="WAVELENGTH (nm) VS REQUIRED BANDGAP (eV)"
                      subtitle="SHORTER WAVELENGTH REQUIRES STEEPER ATOMIC ENERGY CLIFF"
                      maxValue={3.8}
                      calloutText="450 nm BLUE = 2.75 eV CLIFF"
                      calloutFrame={22}
                      series={[
                        {
                          name: "PHOTON BANDGAP (eV)",
                          color: "#38BDF8",
                          revealStartFrame: 4,
                          revealDurationFrames: 24,
                          points: [
                            { label: "700 nm", value: 1.77, displayValue: "1.77 eV" },
                            { label: "650 nm", value: 1.91, displayValue: "1.91 eV" },
                            { label: "555 nm", value: 2.23, displayValue: "2.23 eV" },
                            { label: "450 nm", value: 2.75, displayValue: "2.75 eV" },
                            { label: "365 nm", value: 3.40, displayValue: "3.40 eV" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_splitflap_threshold",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WIDE-BANDGAP REQUIREMENT"
                    headline="450 nm BLUE REQUIRES EXTREME BOND STRENGTH"
                    drawingNumber="BPE-26-04"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 44, width: "100%", justifyContent: "center" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap fromValue="1.90 eV" toValue="2.75 eV" label="ELECTRON ENERGY DROP (45% STEEPER)" accent="brass" flipFrame={6} flipDuration={18} width={480} />
                        <BlueprintSplitFlap fromValue="650 nm" toValue="450 nm" label="TARGET ROYAL BLUE WAVELENGTH" accent="crimson" flipFrame={14} flipDuration={18} width={480} />
                      </div>
                      <Img
                        src={staticFile("media/ep26/cutout_02_blue_led_die.png")}
                        style={{ width: 340, height: 324, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Why Wide-Bandgap Crystals Cracked or Refused Current */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_furnace_heat_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_05.mp4"
                    imageSrc="media/ep26/broll_05_poster.jpg"
                    fieldStamp="EXTREME SYNTHESIS HEAT · >1,000°C REACTORS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CRYSTAL GROWTH WALL"
                      value="1,050°C"
                      sublabel="TIGHT GaN BONDS DEMAND BRUTAL HEAT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_two_walls_compare",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE TWO FATAL ENGINEERING WALLS"
                    headline="WIDE-BANDGAP CRYSTALS HIT TWO WALLS"
                    drawingNumber="BPE-26-05"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard
                      eyebrow="WALL 1 · STRUCTURAL"
                      title="LATTICE SHATTER"
                      statBadge="10¹⁰ cm⁻²"
                      accent="crimson"
                      revealStartFrame={2}
                      width={460}
                    >
                      No native GaN wafers existed. Growing on sapphire tore films into cloudy, cracked polycrystalline rubble.
                    </BlueprintSpecCard>
                    <Img src={staticFile("media/ep26/cutout_01_gan_wafer.png")} style={{ width: 250, height: 185, objectFit: "contain", alignSelf: "center" }} />
                    <BlueprintSpecCard
                      eyebrow="WALL 2 · ELECTRICAL"
                      title="DEAD p-TYPE INSULATOR"
                      statBadge="10⁸ Ω·cm"
                      accent="brass"
                      revealStartFrame={8}
                      width={460}
                    >
                      Adding magnesium to make positive holes mysteriously turned clear GaN crystals into dry glass.
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_industry_exodus",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LATE 1980s SEMICONDUCTOR CONSENSUS"
                    headline="GIANT LABS ABANDONED GaN FOR ZnSe"
                    drawingNumber="BPE-26-06"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="1988 BLUE LED RESEARCH BETS (%)"
                      subtitle="MAJOR US & EU LABS WROTE OFF GALLIUM NITRIDE"
                      maxValue={100}
                      rows={[
                        { label: "ZnSe (ZINC SELENIDE)", value: 68, displayValue: "68% · EASY MATCH", tone: "brass" },
                        { label: "SiC (SILICON CARBIDE)", value: 24, displayValue: "24% · DIM INDIRECT", tone: "cyan" },
                        { label: "GaN (GALLIUM NITRIDE)", value: 8, displayValue: "8% · WRITTEN OFF", tone: "crimson" },
                      ]}
                      startFrame={4}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Bridge to Japan's Stubborn Furnace Rebels */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_labs_vs_rebels",
                startFrame: g4[0],
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="1988 SCIENTIFIC GAMBLE"
                    headline="BILLION-DOLLAR CONSENSUS VS JAPAN'S REBELS"
                    drawingNumber="BPE-26-07"
                    tone="lit-drafting"
                    cutoutSrc="media/ep26/cutout_01_gan_wafer.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "RCA · BELL LABS · IBM",
                      title: "DROPPED GaN",
                      statBadge: "DEEMED HOPELESS",
                      accent: "crimson",
                      debunked: true,
                      body: "Corporate giants declared GaN ungrowable and poured budgets into neat ZnSe crystals.",
                    }}
                    rightCard={{
                      eyebrow: "NAGOYA & TOKUSHIMA",
                      title: "KEPT FIRING GaN",
                      statBadge: "3.40 eV DIRECT",
                      accent: "brass",
                      body: "Three stubborn engineers refused to quit on the ugliest crystal in solid-state physics.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_bridge_specs",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NEXT CHAPTER · ATOMIC DECOMPOSITION"
                    headline="WHY YOU CAN'T EVEN MELT GALLIUM NITRIDE"
                    drawingNumber="BPE-26-08"
                    tone="cyanotype"
                  >
                    <BlueprintSpecCard
                      eyebrow="SILICON FACTORY"
                      title="MELT & PULL INGOT"
                      statBadge="1,414°C LIQUID"
                      accent="brass"
                      revealStartFrame={2}
                      width={460}
                    >
                      Silicon melts cleanly at ambient pressure, allowing flawless meter-long crystals.
                    </BlueprintSpecCard>
                    <Img src={staticFile("media/ep26/cutout_01_gan_wafer.png")} style={{ width: 250, height: 185, objectFit: "contain", alignSelf: "center" }} />
                    <BlueprintSpecCard
                      eyebrow="GALLIUM NITRIDE"
                      title="DECOMPOSES AT 1,000°C"
                      statBadge="NO LIQUID POOL"
                      accent="crimson"
                      debunked
                      revealStartFrame={8}
                      width={460}
                    >
                      Heat GaN past 1,000°C and it falls apart into liquid gallium drops and escaping N2 gas.
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_bridge_closer",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EPISODE ROADMAP · THREE BREAKTHROUGHS"
                    headline="THREE ATOMIC LOCKS GUARDED BLUE LIGHT"
                    drawingNumber="BPE-26-09"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 28, width: "100%", justifyContent: "center", alignItems: "stretch", padding: "12px 36px" }}>
                      {[
                        { num: "01", title: "16% GAP", desc: "20 nm 510°C buffer cushions sapphire strain", col: V10_COLORS.brass },
                        { num: "02", title: "Mg-H TRAP", desc: "400°C N2 anneal boils hydrogen out", col: V10_COLORS.crimsonPillBg },
                        { num: "03", title: "3 nm WELL", desc: "InGaN tide pools dodge 10⁸ cm⁻² cracks", col: "#38BDF8" },
                      ].map((item) => (
                        <div
                          key={item.num}
                          style={{
                            flex: 1,
                            border: `2px solid ${item.col}`,
                            backgroundColor: "rgba(10, 31, 58, 0.74)",
                            padding: "28px 26px",
                            borderRadius: 6,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            gap: 12,
                          }}
                        >
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 18, fontWeight: 700, color: item.col, letterSpacing: 2 }}>
                            LOCK {item.num}
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: "#FFFFFF" }}>
                            {item.title}
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 20, color: "rgba(248,250,253,0.92)", lineHeight: 1.35 }}>
                            {item.desc}
                          </div>
                        </div>
                      ))}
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
