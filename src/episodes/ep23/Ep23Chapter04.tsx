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
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { getEp23Chapter } from "./ep23Data";
import { RialtoArchThrustSim } from "./Ep23Sims";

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

export const Ep23Chapter04: React.FC = () => {
  const ch = getEp23Chapter("ch04");
  // Split Beat 3 (stepped_thrust_fix, 23.67s) into 3A + 3B -> 5 Sequences = 4 zero-blur transitions
  const b2HalfA = Math.round(ch.beats[2].durationFrames * 0.5);
  const splitBeats = [
    ch.beats[0],
    ch.beats[1],
    { ...ch.beats[2], id: "b03a_stepped_piles", durationFrames: b2HalfA },
    { ...ch.beats[2], id: "b03b_tilted_base", durationFrames: ch.beats[2].durationFrames - b2HalfA },
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 14 shots total (3+4+4+3): 5 live B-roll (broll_11 1st-use, broll_12@1.8s, broll_08@1.8s, broll_07@1.8s, broll_10@1.8s), 1 plate (plate_03), 8 W1/editorial
  const g1 = buildCappedGrid(seqDur[1], 4, { 1: 120, 3: 120 }); // scamozzi_bet (22.63s -> 2×4.0s B-roll + 2×W1)
  const g2 = buildCappedGrid(seqDur[2], 2, { 0: 120 }); // stepped_thrust_fix A (4.0s broll_07 + SplitFlap)
  const g3 = buildCappedGrid(seqDur[3], 2, { 0: 120 }); // stepped_thrust_fix B (4.0s broll_10 + SteppedSim)
  const g4 = buildCappedGrid(seqDur[4], 3, {}); // salute_myth_check (3×W1, zero B-roll)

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
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + g1[2], durationFrames: 38, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 36, volume: 0.14 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[1], durationFrames: 34, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 1444 & 1524 Wooden Bridge Collapses & 1588 Grand Canal Stone Bridge Contest */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_rialto_daylight_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_11.mp4"
                    imageSrc="media/ep23/broll_11_poster.jpg"
                    fieldStamp="GRAND CANAL, VENICE • RIALTO STONE ARCH CROSSING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BEFORE 1588 · TWO FAILURES"
                      value="1444 & 1524"
                      sublabel="TWO WOODEN RIALTO BRIDGES COLLAPSED"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_rialto_arch_plate",
                startFrame: 180,
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep23/plate_03_rialto_arch_daylight.jpg"
                    fieldStamp="RIALTO BRIDGE • 28 m SINGLE ARCH INSIDE A 48 m SPAN"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch04_senate_primary_source",
                startFrame: 414,
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    sourceName="VENETIAN SENATE ARCHIVE · 1588"
                    dateLabel="RIALTO BRIDGE COMPETITION"
                    headline="SENATE BACKS DA PONTE'S 28 m ARCH"
                    quoteLines={[
                      "After wooden Grand Canal crossings collapsed in 1444 and 1524,",
                      "the Senate bypassed Palladio's multi-arch design and approved",
                      "Antonio da Ponte's single 28-meter stone arch over soft silt.",
                    ]}
                    highlightPhrase="single 28-meter stone arch"
                    citation="Venetian Senate Deliberations · Rialto Stone Bridge Commission (1588–1591)"
                    pointerLabel="APPROVED 1588"
                    theme="blueprint"
                    companionStickerSrc="media/ep23/cutout_01_alder_pile_specimen.png"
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

        {/* BEAT 02: Scamozzi's Opening-Day Collapse Bet & Flat Arch Horizontal Thrust */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_scamozzi_versus",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="1588 VENETIAN ENGINEERING WAGER"
                    headline="SCAMOZZI'S WARNING VS DA PONTE'S FIX"
                    drawingNumber="VS 23-04A"
                    tone="lit-drafting"
                    cutoutSrc="media/ep23/cutout_01_alder_pile_specimen.png"
                    leftCard={{
                      eyebrow: "RIVAL ARCHITECT · 1588",
                      title: "SCAMOZZI'S 1588 WARNING",
                      statBadge: "FLAT ARCH COLLAPSE",
                      accent: "crimson",
                      debunked: true,
                      body: "Publicly swore a shallow 28 m stone arch would shove soft canal banks apart on opening day.",
                    }}
                    rightCard={{
                      eyebrow: "ANTONIO DA PONTE · AGE 75",
                      title: "DA PONTE'S FIX",
                      statBadge: "12,000 STEPPED ELM PILES",
                      accent: "brass",
                      body: "Stepped timber tiers + larch rafts + tilted stone courses lock sideways thrust deep into mud.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_stone_bridge_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_12.mp4"
                    imageSrc="media/ep23/broll_12_poster.jpg"
                    fieldStamp="1588 DESIGN CONTEST • MICHELANGELO & PALLADIO SUBMITTED PLANS"
                    loopVideo={false}
                    startFromSec={1.8}
                  />
                ),
              },
              {
                id: "ch04_vertical_shear_sim",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-04A"
                    eyebrow="ARCH THRUST MECHANICS · SOFT SILT"
                    headline="FLAT ARCHES KICK CANAL BANKS APART"
                    tone="deep-lab"
                  >
                    <RialtoArchThrustSim mode="vertical_shear" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_forest_timber_broll",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_08.mp4"
                    imageSrc="media/ep23/broll_08_poster.jpg"
                    fieldStamp="ALPINE ELM & LARCH SUPPLY • HAULED FOR RIALTO FOUNDATIONS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="SHALLOW 28 m ARCH"
                      value="LATERAL THRUST"
                      sublabel="PUSHES CANAL BANKS LIKE BOOKENDS ON ICE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={102}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Cofferdams, 12,000 Stepped Elm Piles, Larch Rafts & Tilted Stone Base */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_timber_logs_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_07.mp4"
                    imageSrc="media/ep23/broll_07_poster.jpg"
                    fieldStamp="DEEP TIMBER COFFERDAMS • 6,000 ELM PILES PER BANK"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep23/cutout_01_alder_pile_specimen.png"
                      label="12,000 ELM PILES"
                      sublabel="6,000 WEST + 6,000 EAST BANK"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={102}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_splitflap_12000_piles",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ANTONIO DA PONTE · 1588–1591"
                    headline="12,000 ELM PILES IN STEPPED TIERS"
                    drawingNumber="LOG 23-04"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="RIALTO ELM PILE COUNT"
                        fromValue="6,000"
                        toValue="12,000"
                        flipFrame={18}
                        accent="brass"
                        width={460}
                        fontSize={86}
                      />
                      <Img
                        src={staticFile("media/ep23/cutout_01_alder_pile_specimen.png")}
                        style={{
                          width: 280,
                          height: 265,
                          objectFit: "contain",
                          filter: "drop-shadow(0 18px 26px rgba(6,11,21,0.48))",
                        }}
                      />
                      <BlueprintSpecCard
                        eyebrow="BOTH GRAND CANAL BANKS"
                        title="RISING STEPPED TIERS"
                        statBadge="6,000 WEST + 6,000 EAST"
                        accent="brass"
                        width={460}
                        revealStartFrame={22}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Driven straight down inside cofferdams and capped with larch rafts to catch diagonal thrust.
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

        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_carpentry_grain_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_10.mp4"
                    imageSrc="media/ep23/broll_10_poster.jpg"
                    fieldStamp="LARCH PLANK RAFTS • CUT & JOINTED ACROSS STEPPED ELM TIERS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="PERPENDICULAR STONE BASE"
                      value="ZERO SHEAR"
                      sublabel="DIAGONAL KICK WEDGES INTO COMPACTED MUD"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={102}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_stepped_thrust_sim",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-04B"
                    eyebrow="PERPENDICULAR STONE BASE COURSES"
                    headline="STEPPED PILES LOCK DIAGONAL THRUST"
                  >
                    <RialtoArchThrustSim mode="stepped_angled" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Santa Maria della Salute 1898 Guidebook Myth vs Modern ~100,000 Estimate */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_salute_myth_versus",
                startFrame: g4[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="SANTA MARIA DELLA SALUTE · FACT-CHECK"
                    headline="THE 1.1 MILLION LOG GUIDEBOOK MYTH"
                    drawingNumber="VS 23-04B"
                    tone="lit-drafting"
                    cutoutSrc="media/ep23/cutout_01_alder_pile_specimen.png"
                    leftCard={{
                      eyebrow: "UNSOURCED TRAVEL BOOK",
                      title: "1898 GUIDEBOOK MYTH",
                      statBadge: "1,106,657 LOGS",
                      accent: "crimson",
                      debunked: true,
                      body: "Repeated in postcards for over a century yet traced to a single unsourced 1898 travel book.",
                    }}
                    rightCard={{
                      eyebrow: "MODERN GEOTECHNICAL AUDIT",
                      title: "MODERN ESTIMATE",
                      statBadge: "~100,000 DENSE LOGS",
                      accent: "brass",
                      body: "Tightly packed timber drum beneath the Basilica's stone dome — still standing proud centuries later.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_monument_piles_barchart",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 23-04"
                    eyebrow="VENETIAN MONUMENT PILE COUNTS"
                    headline="HOW MANY LOGS CARRY EACH LANDMARK"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="ESTIMATED SUBMERGED TIMBER PILES PER LANDMARK"
                      subtitle="RIALTO: 6,000 WEST + 6,000 EAST = 12,000 · MODERN SURVEY SCALE"
                      width={1160}
                      height={520}
                      rows={[
                        {
                          label: "ST. MARK'S CAMPANILE",
                          value: 10000,
                          displayValue: "~10,000",
                          tone: "cyan",
                          unitNote: "SHORT PILES TO CARANTO CLAY",
                        },
                        {
                          label: "RIALTO BRIDGE (1591)",
                          value: 12000,
                          displayValue: "12,000",
                          tone: "brass",
                          unitNote: "6,000 WEST + 6,000 EAST ELM",
                        },
                        {
                          label: "SANTA MARIA DELLA SALUTE",
                          value: 100000,
                          displayValue: "~100,000",
                          tone: "brass",
                          unitNote: "MODERN ENGINEER ESTIMATE",
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_rialto_435yrs_compare",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ANTONIO DA PONTE'S VERDICT"
                    headline="435 YEARS OVER THE GRAND CANAL"
                    drawingNumber="CMP 23-04"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard
                        eyebrow="RIALTO BRIDGE · 1591"
                        title="ZERO ARCH COLLAPSE"
                        statBadge="12,000 STEPPED ELM"
                        accent="brass"
                        width={450}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Tilted stone courses and rising stepped timber tiers outlived every rival prediction on the Grand Canal.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep23/cutout_01_alder_pile_specimen.png")}
                        style={{
                          width: 245,
                          height: 225,
                          objectFit: "contain",
                          filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.48))",
                        }}
                      />
                      <BlueprintSpecCard
                        eyebrow="SANTA MARIA DELLA SALUTE"
                        title="STONE DOME ON MUD"
                        statBadge="~100,000 DENSE PILES"
                        accent="brass"
                        width={450}
                        revealStartFrame={22}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Five centuries of disciplined timber engineering held strong — until twentieth-century pumping struck underneath.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
