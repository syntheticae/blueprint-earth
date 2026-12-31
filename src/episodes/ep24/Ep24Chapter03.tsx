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
import { NandCellStackCad3D } from "./Ep24Cad3D";
import { TlcVoltageLadderSim } from "./Ep24Sims";

const TRANS = 16;

export const Ep24Chapter03: React.FC = () => {
  const ch = getEp24Chapter("ch03");
  const fiveBeats = splitBeatsToFive(ch.beats); // 5 sequences -> 4 TransitionSeries.Transition cuts!
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 16 shots total, 6 live B-roll (broll_11, broll_17 1st-use + broll_01, broll_02, broll_03, broll_15 2nd-use staggered — 0 Ch02 overlap!)
  const g0Foley = 120;
  const g1Foley = 456;
  const g2 = buildWeightedGrid(seqDur[2], [6.2, 4.2, 6.4]); // versus, broll_15(1.4s -> 5.6<5.8), sim
  const g3 = buildWeightedGrid(seqDur[3], [6.0, 4.2, 6.0]); // electron_budget sim, broll_03(1.8s), bars
  const g4 = buildShotGrid(seqDur[4], 3); // ~5.6s each (StagedBlueprintChart, SplitFlap, 3D CAD)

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
          { file: "audio/sfx/hud_tick.wav", startFrame: g0Foley, durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1Foley, durationFrames: 30, volume: 0.12 },
          { file: "audio/sfx/switch.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Reading a Sealed Vault Without Opening It */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_gold_socket_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_17.mp4"
                    imageSrc="media/ep24/broll_17_poster.jpg"
                    fieldStamp="NAND READ BUS • NON-DESTRUCTIVE VOLTAGE SENSING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NON-DESTRUCTIVE READ"
                      value="1–5 V SENSE"
                      sublabel="CHECKS CHANNEL FLOW WITHOUT OPENING VAULT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_sense_compare",
                startFrame: 120,
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="HOW YOUR PHONE READS SEALED CHARGE"
                    headline="NEVER OPEN THE GLASS CAGE"
                    drawingNumber="CMP 24-03A"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard
                      eyebrow="STEP 1 · GENTLE GATE PROBE"
                      title="LOW TEST VOLTAGE"
                      statBadge="NO TUNNEL"
                      accent="brass"
                      revealStartFrame={4}
                      width={740}
                      height={430}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 18 }}>
                        <Img src={staticFile("media/ep24/cutout_01_nand_chip.png")} style={{ width: 186, height: 168, objectFit: "contain", flexShrink: 0 }} />
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 25, lineHeight: 1.45, color: V10_COLORS.line }}>
                          Applies a gentle sensing voltage far below 20 V so trapped electrons never budge across the glass.
                        </div>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="STEP 2 · CHANNEL CURRENT"
                      title="DETECTS THRESHOLD"
                      statBadge="~50 μs READ"
                      accent="crimson"
                      revealStartFrame={24}
                      width={740}
                      height={430}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 18 }}>
                        <Img src={staticFile("media/ep24/cutout_02_silicon_wafer.png")} style={{ width: 186, height: 168, objectFit: "contain", flexShrink: 0 }} />
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 25, lineHeight: 1.45, color: V10_COLORS.line }}>
                          Senses the exact voltage where current switches on through the silicon channel underneath.
                        </div>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_phone_photo_stagger_broll",
                startFrame: 466,
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_01.mp4"
                    imageSrc="media/ep24/broll_01_poster.jpg"
                    fieldStamp="GALLERY READOUT • MILLIONS OF CHANNEL CHECKS"
                    loopVideo={false}
                    startFromSec={1.6}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Empty Vault (1) vs Packed Vault (0) Threshold Shift */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_empty_vs_full_versus",
                startFrame: 0,
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="NEGATIVE CHARGE REPELS GATE FIELD"
                    headline="LOW THRESHOLD = 1 · HIGH THRESHOLD = 0"
                    drawingNumber="CMP 24-03B"
                    tone="lit-drafting"
                    cutoutSrc="media/ep24/cutout_02_silicon_wafer.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "EMPTY TRAP (BIT 1)",
                      title: "LOW GATE VOLTAGE",
                      statBadge: "CHANNEL ON",
                      accent: "brass",
                      body: "Zero negative shielding lets the silicon channel conduct immediately at a low read voltage.",
                    }}
                    rightCard={{
                      eyebrow: "PACKED TRAP (BIT 0)",
                      title: "HIGH GATE VOLTAGE",
                      statBadge: "BLOCKED",
                      accent: "crimson",
                      body: "Trapped electrons fight back against the gate field, forcing a higher voltage to switch on.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_gold_pins_broll",
                startFrame: 210,
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_11.mp4"
                    imageSrc="media/ep24/broll_11_poster.jpg"
                    fieldStamp="HIGH-SPEED CONTACT PINS • MICROSECOND READ"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep24/cutout_01_nand_chip.png"
                      position="top-left"
                      label="MILLIONTHS OF A SECOND"
                      sublabel="ZERO ELECTRONS DISTURBED"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_phone_hands_stagger_broll",
                startFrame: 330,
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_02.mp4"
                    imageSrc="media/ep24/broll_02_poster.jpg"
                    fieldStamp="PARALLEL PAGE READ • 16 KB AT ONCE"
                    loopVideo={false}
                    startFromSec={1.8}
                  />
                ),
              },
              {
                id: "ch03_vth_bar_chart",
                startFrame: 456,
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 24-03A"
                    eyebrow="GATE VOLTAGE REQUIRED TO CONDUCT (V)"
                    headline="MORE ELECTRONS = HIGHER THRESHOLD"
                    tone="lit-drafting"
                  >
                    <BlueprintBarChart
                      title="CHANNEL TURN-ON VOLTAGE"
                      subtitle="GATE THRESHOLD (Vth)"
                      rows={[
                        { label: "EMPTY CELL (BIT 1)", value: 0.8, displayValue: "0.8 V", tone: "cyan" },
                        { label: "HALF-PACKED TLC", value: 2.6, displayValue: "2.6 V", tone: "brass" },
                        { label: "FULLY PACKED (BIT 0)", value: 4.8, displayValue: "4.8 V", tone: "crimson" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: From 1-Bit SLC to Multi-Level 512 GB Smartphones */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_slc_vs_tlc_versus",
                startFrame: g2[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="DENSITY BREAKTHROUGH"
                    headline="EMPTY OR FULL VS EXACT CHARGE LEVEL"
                    drawingNumber="CMP 24-03C"
                    tone="deep-lab"
                    cutoutSrc="media/ep24/cutout_01_nand_chip.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "1-BIT SLC (2 LEVELS)",
                      title: "FAST BUT BULKY",
                      statBadge: "1 BIT/CELL",
                      accent: "brass",
                      body: "Huge safety margin between empty and full, yet far too costly for 512 GB phones.",
                    }}
                    rightCard={{
                      eyebrow: "3-BIT TLC (8 LEVELS)",
                      title: "3× POCKET DENSITY",
                      statBadge: "8 FLOORS",
                      accent: "crimson",
                      body: "Splits the exact same glass vault into 8 precision charge tiers to triple capacity.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_ic_alt_stagger_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_15.mp4"
                    imageSrc="media/ep24/broll_15_poster.jpg"
                    fieldStamp="HIGH-DENSITY MEMORY ARRAY • 3 BITS PER VAULT"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={640}
                      y={320}
                      width={520}
                      height={300}
                      label="512 GB ON ONE THUMBNAIL"
                      color={V10_COLORS.brass}
                      startFrame={5}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_slc_tlc_sim",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 24-03C"
                    eyebrow="SLC (2 LEVELS) VS TLC (8 LEVELS)"
                    headline="SQUEEZING EIGHT FLOORS INTO ONE CELL"
                    tone="lit-drafting"
                  >
                    <TlcVoltageLadderSim mode="slc_vs_tlc" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "horizontal" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04A: Triple-Level vs Quad-Level Voltage Floors */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_electron_budget_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 24-03D"
                    eyebrow="MODERN 3D TLC CHARGE BUDGET"
                    headline="160 ELECTRONS DIVIDED BY 8 FLOORS"
                    tone="lit-drafting"
                  >
                    <TlcVoltageLadderSim mode="electron_budget" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_phone_scroll_stagger_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_03.mp4"
                    imageSrc="media/ep24/broll_03_poster.jpg"
                    fieldStamp="PHOTO LIBRARY • BALANCED ON STATIC ELECTRICITY"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="STEP SEPARATION"
                      value="~20 e⁻"
                      sublabel="BARELY 20 ELECTRONS BETWEEN BIT STATES"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_levels_bar_chart",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 24-03B"
                    eyebrow="VOLTAGE STATES PER SINGLE CELL"
                    headline="EXPONENTIAL LEVEL MULTIPLICATION"
                    tone="deep-lab"
                  >
                    <BlueprintBarChart
                      title="CHARGE TIERS PER CELL"
                      subtitle="DISTINCT THRESHOLD LEVELS"
                      rows={[
                        { label: "SLC (1 BIT)", value: 2, displayValue: "2 STATES", tone: "cyan" },
                        { label: "MLC (2 BITS)", value: 4, displayValue: "4 STATES", tone: "cyan" },
                        { label: "TLC (3 BITS)", value: 8, displayValue: "8 STATES", tone: "brass" },
                        { label: "QLC (4 BITS)", value: 16, displayValue: "16 STATES", tone: "crimson" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04B: Shrinking Electron Budget & Vertical Sense Caliper */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_margin_collapse_chart",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 24-03"
                    eyebrow="ELECTRONS PER VOLTAGE STEP"
                    headline="SHRINKING MARGIN FOR ERROR"
                    tone="lit-drafting"
                  >
                    <StagedBlueprintChart
                      title="ELECTRONS SEPARATING ADJACENT STATES"
                      subtitle="APPROXIMATE ELECTRONS PER STEP"
                      maxValue={550}
                      calloutText="TLC: ONLY ~20 e⁻ / STEP"
                      calloutFrame={34}
                      series={[
                        {
                          name: "CHARGE MARGIN PER LEVEL",
                          color: V10_COLORS.brass,
                          revealStartFrame: 6,
                          points: [
                            { label: "SLC (2)", value: 500, displayValue: "500" },
                            { label: "MLC (4)", value: 120, displayValue: "120" },
                            { label: "TLC (8)", value: 20, displayValue: "20" },
                            { label: "QLC (16)", value: 10, displayValue: "10" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_splitflap_20e",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="MET 24-03"
                    eyebrow="TLC STATE-TO-STATE MARGIN"
                    headline="SORTING RAINDROPS IN THE DARK"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 56, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep24/cutout_02_silicon_wafer.png")} style={{ width: 280, height: 240, objectFit: "contain" }} />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20 }}>
                        <BlueprintSplitFlap label="STEP GAP" fromValue="160 e⁻" toValue="20 e⁻" flipFrame={12} fontSize={84} width={460} />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 22, fontWeight: 700, color: V10_COLORS.brass }}>
                          160 TOTAL ELECTRONS ÷ 8 VOLTAGE FLOORS
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_cad_pillar_sense",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <NandCellStackCad3D
                    eyebrow="3D CHANNEL SENSING"
                    title="VERTICAL BIT LINE READS EVERY FLOOR"
                    drawingNumber="CAD 24-01C // Vth READ"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
