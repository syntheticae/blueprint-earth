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
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollFloatingChart,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { getEp23Chapter } from "./ep23Data";
import { MoseBarrierGateCad3D } from "./Ep23Cad3D";
import { GroundwaterSubsidenceMoseSim } from "./Ep23Sims";
import { EP23_SPECIMEN_STAGES, renderEp23SpecimenSvg } from "./Ep23Specimen";

const TRANS = 16;

function buildCappedGrid(totalFrames: number, count: number, caps: Record<number, number>): number[] {
  if (count <= 1) return [0];
  const durs = Array.from({ length: count }, () => totalFrames / count);
  let surplus = 0;
  let uncappedCount = 0;
  for (let i = 0; i < count; i++) {
    const cap = caps[i];
    if (cap !== undefined && durs[i] > cap) {
      surplus += durs[i] - cap;
      durs[i] = cap;
    } else if (cap === undefined) {
      uncappedCount++;
    }
  }
  if (surplus > 0 && uncappedCount > 0) {
    const add = surplus / uncappedCount;
    for (let i = 0; i < count; i++) {
      if (caps[i] === undefined) durs[i] += add;
    }
  }
  const starts: number[] = [0];
  let acc = 0;
  for (let i = 0; i < count - 1; i++) {
    acc += durs[i];
    starts.push(Math.round(acc));
  }
  return starts;
}

export const Ep23Chapter06: React.FC = () => {
  const ch = getEp23Chapter("ch06");
  // Split Beat 2 (mose_mechanism, 28.13s) into 2A (41%) + 2B (59%) -> 5 Sequences = 4 zero-blur transitions
  const b1HalfA = Math.round(ch.beats[1].durationFrames * 0.41);
  const splitBeats = [
    ch.beats[0],
    { ...ch.beats[1], id: "b02a_inlets_map", durationFrames: b1HalfA },
    { ...ch.beats[1], id: "b02b_mose_cad", durationFrames: ch.beats[1].durationFrames - b1HalfA },
    ch.beats[2],
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 14 shots total (3+4+3+4): 4 live B-roll (all 2nd-use @1.8s <=120f: broll_09, broll_15, broll_04, broll_11), 1 plate (plate_04), 9 W1/editorial
  const g0 = buildCappedGrid(seqDur[0], 3, { 0: 120 }); // wall_paradox (4.0s broll_09 + 6.83s × 2)
  const g2 = buildCappedGrid(seqDur[2], 2, {}); // mose_mechanism B (CAD3D + Trigger SplitFlap)
  const g3 = buildCappedGrid(seqDur[3], 3, {}); // mose_buoyancy_proof (Sim + BarChart + PrimarySource)
  const g4 = buildCappedGrid(seqDur[4], 4, { 0: 120, 3: 120 }); // future_irony (4.0s broll_04 + Margin + Specimen[3] + 4.0s broll_11)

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
          { file: "audio/sfx/blueprint_unfold.wav", startFrame: seqDur[0] + 120, durationFrames: 40, volume: 0.13 },
          { file: "audio/sfx/switch.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[2], durationFrames: 34, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: The Permanent-Dam Paradox — Why Draining Venice's Mud Would Destroy the City */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_pilings_oxygen_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_09.mp4"
                    imageSrc="media/ep23/broll_09_poster.jpg"
                    fieldStamp="WATERLOGGED TIMBER PARADOX • EXPOSING MUD TO AIR IS FATAL"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="WHY NEVER DRAIN VENICE"
                      value="AIR = COLLAPSE"
                      sublabel="SOAKED WOOD LOSES ITS HYDRAULIC SKELETON"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={102}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_dam_paradox_versus",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="MODERN LAGOON DEFENSE DILEMMA"
                    headline="PERMANENT DAM VS RETRACTABLE GATES"
                    drawingNumber="VS 23-06"
                    tone="lit-drafting"
                    cutoutSrc="media/ep23/cutout_03_mose_gate_module.png"
                    leftCard={{
                      eyebrow: "FATAL NAIVE WALL",
                      title: "PERMANENT DAM & DRAIN MUD",
                      statBadge: "AIR CRUSHES SOAKED TIMBER",
                      accent: "crimson",
                      debunked: true,
                      body: "Pumping the lagoon dry exposes hollowed logs to oxygen, shrinking and cracking every pile.",
                    }}
                    rightCard={{
                      eyebrow: "HYDRAULIC COMPROMISE",
                      title: "MOSE 78 RETRACTABLE GATES",
                      statBadge: "KEEPS TIDES + MUD WET",
                      accent: "brass",
                      body: "Rests flooded on the seabed for daily tidal flushing and rises only when storm surges strike.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_mose_inlet_plate",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep23/plate_04_mose_lagoon_inlet.jpg"
                    fieldStamp="VENICE LAGOON INLETS • DAILY ADRIATIC TIDES FLUSH THE BASIN"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: MOSE Across 3 Inlets (Lido, Malamocco, Chioggia) & 78 Hollow Buoyant Steel Gates */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_floodgate_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_15.mp4"
                    imageSrc="media/ep23/broll_15_poster.jpg"
                    fieldStamp="SEABED CAISSON BARRIER • 20 m WIDE · UP TO 29.5 m LONG"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep23/cutout_03_mose_gate_module.png"
                      label="78 BUOYANT GATES"
                      sublabel="42-TON HINGES · 19 m CONCRETE PILES"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={102}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_venice_lagoon_map",
                startFrame: 120,
                cutAccent: "punch",
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="MOSE BARRIER NETWORK · VENICE LAGOON"
                    title="78 GATES ACROSS THREE OCEAN INLETS"
                    center={[12.33, 45.36]}
                    scale={72000}
                    pins={[
                      {
                        name: "PORTO MARGHERA",
                        lon: 12.15,
                        lat: 45.47,
                        tag: "−12 cm PUMPING",
                        labelSide: "left",
                        revealFrame: 4,
                      },
                      {
                        name: "SAN MARCO",
                        lon: 12.33,
                        lat: 45.46,
                        tag: "FLOODS AT 80 cm",
                        accent: true,
                        labelSide: "top",
                        revealFrame: 12,
                      },
                      {
                        name: "LIDO (2 ROWS)",
                        lon: 12.48,
                        lat: 45.42,
                        tag: "41 MOSE GATES",
                        accent: true,
                        labelSide: "right",
                        revealFrame: 20,
                      },
                      {
                        name: "MALAMOCCO",
                        lon: 12.39,
                        lat: 45.32,
                        tag: "19 MOSE GATES",
                        accent: true,
                        labelSide: "right",
                        revealFrame: 28,
                      },
                      {
                        name: "CHIOGGIA",
                        lon: 12.31,
                        lat: 45.22,
                        tag: "18 MOSE GATES",
                        accent: true,
                        labelSide: "bottom",
                        revealFrame: 36,
                      },
                    ]}
                    arcs={[
                      { from: [12.49, 45.43], to: [12.39, 45.32], startFrame: 24, durationFrames: 26, accent: true },
                      { from: [12.39, 45.32], to: [12.31, 45.21], startFrame: 34, durationFrames: 26, accent: true },
                    ]}
                  >
                    <div
                      style={{
                        position: "absolute",
                        left: 76,
                        bottom: 64,
                        background: "rgba(10, 31, 58, 0.92)",
                        border: `2px solid ${V10_COLORS.lineMuted}`,
                        borderLeft: `6px solid ${V10_COLORS.brass}`,
                        padding: "14px 20px",
                        pointerEvents: "none",
                        zIndex: 20,
                      }}
                    >
                      <div style={{ fontFamily: V10_FONTS.mono, fontSize: 13, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.10em" }}>
                        TOTAL BARRIER ARRAY
                      </div>
                      <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 34, fontWeight: 700, color: V10_COLORS.line, marginTop: 2 }}>
                        41 + 19 + 18 = 78 STEEL GATES
                      </div>
                    </div>
                  </BlueprintMapCanvas>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_mose_cad3d",
                startFrame: g2[0],
                render: () => (
                  <MoseBarrierGateCad3D
                    eyebrow="3D HYDRAULIC BARRIER CUTAWAY"
                    title="MOSE BUOYANT STEEL FLAP GATE"
                    drawingNumber="CAD 23-03"
                  />
                ),
              },
              {
                id: "ch06_trigger_splitflap",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="FORECAST ACTIVATION THRESHOLD"
                    headline="HIDDEN FLUSH UNTIL 110 cm TRIGGER"
                    drawingNumber="LOG 23-06"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="COMPRESSOR ACTIVATION"
                        fromValue="80 cm"
                        toValue="110 cm"
                        flipFrame={18}
                        accent="crimson"
                        width={450}
                        fontSize={86}
                      />
                      <Img
                        src={staticFile("media/ep23/cutout_03_mose_gate_module.png")}
                        style={{
                          width: 280,
                          height: 265,
                          objectFit: "contain",
                          filter: "drop-shadow(0 18px 26px rgba(6,11,21,0.48))",
                        }}
                      />
                      <BlueprintSpecCard
                        eyebrow="CALM SEA DEFAULT"
                        title="FLOODED IN SEABED TRENCH"
                        statBadge="42-TON HINGES · 19 m PILES"
                        accent="brass"
                        width={460}
                        revealStartFrame={22}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Ships sail cleanly overhead until a 110 cm forecast triggers compressors to pump air inside.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Pure Buoyancy Proof (30 min Raise, 15 min Lower, Oct 2020 130 cm vs 70 cm = 60 cm Wall) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_mose_buoyancy_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-06"
                    eyebrow="COMPRESSED-AIR BUOYANCY · OCT 2020 LIVE PROOF"
                    headline="30 MINUTES UP · 15 MINUTES DOWN"
                    tone="deep-lab"
                  >
                    <GroundwaterSubsidenceMoseSim mode="mose_buoyancy" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_mose_performance_barchart",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 23-06"
                    eyebrow="LIVE TELEMETRY & DESIGN CEILING"
                    headline="HOLDING BACK UP TO A 3.0 m SURGE"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="OCT 2020 LIVE CLOSURE VS MAXIMUM RATED BARRIER HEAD (cm)"
                      subtitle="30 MIN AIR-LIFT RAISE · 15 MIN GRAVITY SINK · 60 cm OCEAN WALL HELD"
                      width={1160}
                      height={520}
                      maxValue={320}
                      rows={[
                        {
                          label: "SAN MARCO HELD (OCT 2020)",
                          value: 70,
                          displayValue: "70 cm",
                          tone: "cyan",
                          unitNote: "DRY PAVEMENT INSIDE LAGOON",
                        },
                        {
                          label: "MOSE ACTIVATION TRIGGER",
                          value: 110,
                          displayValue: "110 cm",
                          tone: "brass",
                          unitNote: "COMPRESSORS BLOW SEAWATER OUT",
                        },
                        {
                          label: "ADRIATIC SURGE (OCT 2020)",
                          value: 130,
                          displayValue: "130 cm",
                          tone: "crimson",
                          unitNote: "60 cm DIFFERENTIAL HELD BACK",
                        },
                        {
                          label: "MAX DESIGN SURGE RATING",
                          value: 300,
                          displayValue: "300 cm",
                          tone: "brass",
                          unitNote: "3.0 m EXTREME ADRIATIC STORM",
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_mose_2020_source",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    sourceName="MOSE OPERATIONS TELEMETRY · OCT 2020"
                    dateLabel="FIRST LIVE STORM CLOSURE"
                    headline="78 GATES HELD BACK A 60 cm OCEAN WALL"
                    quoteLines={[
                      "Compressed air expelled seawater in 30 minutes across all three inlets.",
                      "While the Adriatic surged to 130 centimeters outside the barrier,",
                      "Piazza San Marco stayed calm at 70 centimeters — a 60-centimeter wall held.",
                    ]}
                    highlightPhrase="60-centimeter wall held"
                    citation="Centro Previsioni e Segnalazioni Maree · MOSE First Operational Closure (Oct 3, 2020)"
                    pointerLabel="60 cm WALL HELD"
                    theme="blueprint"
                    companionStickerSrc="media/ep23/cutout_03_mose_gate_module.png"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: 150+ Closures, 60 cm Sea-Level Margin, SpecimenSpine Stage 3 & 1,000-Year Oxygen Truce */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_san_marco_lagoon_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_04.mp4"
                    imageSrc="media/ep23/broll_04_poster.jpg"
                    fieldStamp="150+ LIVE CLOSURES • ~146 HOURS SEALED PER YEAR"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollFloatingChart
                      title="OCT 2020 FIRST CLOSURE"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={102}
                      bars={[
                        { label: "ADRIATIC OUTSIDE", value: 130, displayValue: "130 cm", accent: true },
                        { label: "SAN MARCO INSIDE", value: 70, displayValue: "70 cm" },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_future_margin_compare",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="150+ CLOSURES · ~146 HOURS PER YEAR"
                    headline="THE RISING-SEA TIGHTROPE AHEAD"
                    drawingNumber="CMP 23-06"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard
                        eyebrow="OPERATIONAL TRADEOFF"
                        title="146 HOURS / YR SEALED"
                        statBadge="TRAPS URBAN RUNOFF"
                        accent="crimson"
                        width={450}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Closing the inlets over 150 times has protected stone walls, yet slows natural tidal flushing.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep23/cutout_03_mose_gate_module.png")}
                        style={{
                          width: 245,
                          height: 225,
                          objectFit: "contain",
                          filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.48))",
                        }}
                      />
                      <BlueprintSpecCard
                        eyebrow="SEA-LEVEL MARGIN"
                        title="60 cm BUFFER SHRINKING"
                        statBadge="RISING ADRIATIC SEAS"
                        accent="brass"
                        width={450}
                        revealStartFrame={22}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Rising seas push steadily closer to MOSE's 60 cm sea-level design margin every decade.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_specimen_stage3",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-23"
                    specimenName="VENICE TIMBER FOUNDATION STACK"
                    stages={EP23_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.94}
                    renderSpecimenSvg={renderEp23SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch06_finale_rialto_broll",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_11.mp4"
                    imageSrc="media/ep23/broll_11_poster.jpg"
                    fieldStamp="BLUEPRINT EARTH • HELD ALIVE SOLELY WITHOUT AIR"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="1,000-YEAR EQUILIBRIUM"
                      value="ZERO OXYGEN"
                      sublabel="WOOD · MUD · WATER STILL HOLDING VENICE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={102}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
