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
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp38Chapter } from "./ep38Data";
import { PleistoceneDeepCreepSim } from "./Ep38Sims";

const TRANS = 16;

export const Ep38Chapter06: React.FC = () => {
  const ch = getEp38Chapter("ch06");
  // 4 native beats -> split beat 1 (rate_drop) using standard Math.round(ch.beats[1].durationFrames * 0.5) for stills parser alignment
  const b1HalfA = Math.round(ch.beats[1].durationFrames * 0.5);
  const splitBeats = [
    ch.beats[0],
    { ...ch.beats[1], id: `${ch.beats[1].id}_a`, durationFrames: b1HalfA },
    { ...ch.beats[1], id: `${ch.beats[1].id}_b`, startFrame: ch.beats[1].startFrame + b1HalfA, durationFrames: ch.beats[1].durationFrames - b1HalfA },
    ch.beats[2],
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Ch06 live B-roll (all <=2x globally, separated from Ch05):
  // broll_04 (2nd w/ startFromSec=1.0), broll_07 (2nd w/ startFromSec=1.0), broll_11 (2nd w/ startFromSec=1.0), broll_02 (2nd w/ startFromSec=1.2)
  const g0 = buildShotGrid(seqDur[0], 2);
  const g1a = buildShotGrid(seqDur[1], 3);
  const g1b = buildShotGrid(seqDur[2], 3);
  const g2 = buildShotGrid(seqDur[3], 3);
  const g3 = buildShotGrid(seqDur[4], 4);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g1b[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g3[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Modern Atlantis? Public Settlement Logs Tell a Calmer Story */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_aerial_plate",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep38/plate_01_kansai_aerial.jpg"
                    fieldStamp="KANSAI PUBLIC SETTLEMENT LOGS · IS THIS HUB DOOMED TO SUBMERGE?"
                  >
                    <BrollKineticStatPill
                      eyebrow="GEOTECHNICAL VERDICT"
                      value="SLOWING DOWN"
                      sublabel="EXPONENTIAL DECAY CURVE BENDS FLATTER EVERY YEAR"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_creep_curve",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EXPONENTIAL CONSOLIDATION DECAY"
                    headline="CLAY PLATELETS PACK TIGHTER & PUSH BACK"
                    drawingNumber="BPE-38-29"
                    tone="obsidian-lab"
                  >
                    <PleistoceneDeepCreepSim />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02A: Rate Drop — 3 shots (~4.88s < 6.10s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02a_flap_rate",
                startFrame: g1a[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ISLAND ONE ANNUAL SETTLEMENT RATE"
                    headline="FROM 50 cm/yr IN 1994 TO 6 cm/yr TODAY"
                    drawingNumber="BPE-38-30"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="ISLAND 1 SINK PACE"
                        fromValue="50 cm/yr"
                        toValue="6 cm/yr"
                        flipFrame={2}
                        accent="brass"
                        width={460}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="88% DECELERATION"
                        title="PORE WATER BLEEDING TOWARD EQUILIBRIUM"
                        statBadge="6 cm / YR"
                        accent="brass"
                        width={680}
                        revealStartFrame={6}
                      >
                        As trapped ocean water escapes deep Pleistocene clay, flat mineral platelets pack tightly together and resist the 360-million-ton mountain load overhead.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b02a_tarmac_stagger",
                startFrame: g1a[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_04.mp4"
                    imageSrc="media/ep38/broll_04_poster.jpg"
                    fieldStamp="ISLAND ONE TODAY · SLOWED TO ROUGHLY 6 cm PER YEAR"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="30 YEARS LATER"
                      value="88% SLOWER"
                      sublabel="APPROACHING LONG-TERM ASYMPTOTIC FLOOR"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02a_platelets_card",
                startFrame: g1a[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EXPONENTIAL CONSOLIDATION PHYSICS"
                    headline="PACKED CLAY PUSHES BACK HARDER"
                    drawingNumber="BPE-38-30B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="ASYMPTOTIC EQUILIBRIUM"
                        title="LESS WATER LEFT = SLOWER DROP"
                        statBadge="-88% PACE"
                        accent="brass"
                        width={660}
                        revealStartFrame={4}
                      >
                        Each centimeter of lost pore water locks mineral platelets tighter together, transferring the rock overburden from fluid pressure onto solid grain contacts.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep38/cutout_sand_drain_rig.png")}
                        style={{ width: 520, height: 420, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.62))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02B: Island 2 Still Drops 21 cm/yr Along Exact Same Exponential Curve */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02b_rate_bars",
                startFrame: g1b[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ANNUAL SINKING PACE COMPARISON"
                    headline="ISLAND 1 (6 cm/yr) vs ISLAND 2 (21 cm/yr)"
                    drawingNumber="BPE-38-31"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "94%", gap: 36 }}>
                      <BlueprintBarChart
                        title="ANNUAL SETTLEMENT SPEED (CENTIMETERS PER YEAR)"
                        subtitle="EXPONENTIAL SLOWDOWN ACROSS BOTH OSAKA BAY ISLANDS"
                        maxValue={55}
                        width={900}
                        height={460}
                        rows={[
                          { label: "ISLAND 1 PEAK (1994 OPENING)", value: 50, displayValue: "50 cm/yr", tone: "crimson" },
                          { label: "ISLAND 2 CURRENT PACE (2026)", value: 21, displayValue: "21 cm/yr", tone: "brass" },
                          { label: "ISLAND 1 CURRENT PACE (2026)", value: 6, displayValue: "6 cm/yr", tone: "cyan" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, width: 460 }}>
                        <Img
                          src={staticFile("media/ep38/cutout_jack_column.png")}
                          style={{ width: 400, height: 340, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.65))" }}
                        />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 18, fontWeight: 700, color: V10_COLORS.brass, textAlign: "center" }}>
                          BOTH CURVES FLATTEN SEASON BY SEASON
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b02b_quarry_stagger",
                startFrame: g1b[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_07.mp4"
                    imageSrc="media/ep38/broll_07_poster.jpg"
                    fieldStamp="ISLAND TWO (2007) · YOUNGER FILL OVER THICKER BAY CLAY"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="ISLAND TWO TODAY"
                      value="21 cm / YR"
                      sublabel="STILL DROPPING — YET FLATTENING ON SAME CURVE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02b_terminal_stagger",
                startFrame: g1b[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_11.mp4"
                    imageSrc="media/ep38/broll_11_poster.jpg"
                    fieldStamp="900 BASEMENT JACKS + 5.40 m SEAWALLS · BUILT TO ENDURE"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollStickerCallout
                      label="NOT VANISHING"
                      sublabel="5.40 m WALLS + 900 JACKS"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep38/cutout_tetrapod_wall.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Global Geotechnical Lesson — Hong Kong Chek Lap Kok & Singapore Changi */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_global_lessons",
                startFrame: g2[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="HOW KANSAI REWROTE COASTAL ENGINEERING"
                    headline="1987 SHALLOW CORES vs DEEP DRILLING"
                    drawingNumber="BPE-38-32"
                    tone="obsidian-lab"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep38/cutout_sand_drain_rig.png"
                    leftCard={{
                      eyebrow: "1987 OSAKA BAY",
                      title: "STOPPED AT TOP 20 m MUD",
                      statBadge: "-11.5 m SURPRISE",
                      accent: "crimson",
                      debunked: true,
                      body: "Assumed deep Pleistocene clay behaved like bedrock until 360M tons of rock crushed it.",
                    }}
                    rightCard={{
                      eyebrow: "HONG KONG & CHANGI",
                      title: "HUNDREDS OF METERS CORED",
                      statBadge: "FULL STACK",
                      accent: "brass",
                      body: "Every modern offshore airport maps deep preconsolidation limits before dumping one barge.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_b03_jet_takeoff_stagger",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_02.mp4"
                    imageSrc="media/ep38/broll_02_poster.jpg"
                    fieldStamp="OFFSHORE GATEWAY LESSON · DRILL HUNDREDS OF METERS BEFORE FILL"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="GLOBAL BLUEPRINT"
                      value="CHEK LAP KOK · CHANGI"
                      sublabel="KANSAI'S DEEP LOGS REWROTE OFFSHORE RUNWAYS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03_summary_card",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ENGINEERING SURVIVAL STACK"
                    headline="THREE LAYERS KEEPING KANSAI DRY"
                    drawingNumber="BPE-38-33"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="ACTIVE INFRASTRUCTURE"
                        title="5.40 m WALLS · TETRAPODS · 900 JACKS"
                        statBadge="OPERATIONAL"
                        accent="brass"
                        width={660}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Instead of abandoning a $20B island, Japanese civil engineers engineered active shims, raised parapets, and tetrapod armor that outpace the slowing curve.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep38/cutout_tetrapod_wall.png")}
                        style={{ width: 540, height: 390, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.62))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (23.0s): 4 shots (~5.75s < 7.5s!) — 10s End-Screen Curiosity Bridge -> EP39 Chernobyl Arch */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_lift_bridge_card",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FROM 900 JACKS TO EXTREME HEAVY MOVING"
                    headline="KEEPING IT LEVEL IS ONLY HALF THE STORY"
                    drawingNumber="BPE-38-34"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="EXTREME CIVIL LIFTING"
                        title="MILLIMETER SHIMS vs 327 m SLIDING ARCH"
                        statBadge="NEXT UP"
                        accent="brass"
                        width={660}
                        revealStartFrame={4}
                      >
                        Lifting Kansai's basement columns millimeter by millimeter is already wild — yet in Ukraine engineers had to slide 36,000 tons of steel straight over a shattered reactor.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep38/cutout_jack_column.png")}
                        style={{ width: 460, height: 420, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.62))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_chernobyl_plate",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep38/plate_03_chernobyl_arch.jpg"
                    fieldStamp="NEXT EPISODE · 36,000-TON STEEL ARCH SLID ON TEFLON OVER CHERNOBYL"
                  >
                    <BrollKineticStatPill
                      eyebrow="EXTREME HEAVY MOVING"
                      value="36,000 TONS"
                      sublabel="BUILT OFF-SITE · SLID OVER A SHATTERED REACTOR"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b04_ep39_flap",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · HEAVIEST SLIDING MOVE ON EARTH"
                    headline="SLIDING 36,000 TONS ON SLICK TEFLON RAILS"
                    drawingNumber="BPE-39-TEASE"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="ARCH MASS MOVED"
                        fromValue="900 JACKS"
                        toValue="36,000 t"
                        flipFrame={2}
                        accent="crimson"
                        width={460}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="WATCH NEXT · CHERNOBYL ARCH"
                        title="TOO RADIOACTIVE TO BUILD ON TOP"
                        statBadge="TEFLON SKIDS"
                        accent="brass"
                        width={680}
                        revealStartFrame={6}
                      >
                        Engineers assembled a 108-meter-tall steel megastructure 327 meters clear of radiation, then skidded all 36,000 tons straight over Unit 4.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_end_screen_plate",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep38/plate_03_chernobyl_arch.jpg"
                    fieldStamp="CLICK ON SCREEN · HOW 36,000 TONS SLID OVER A NUCLEAR REACTOR"
                  >
                    <BrollKineticStatPill
                      eyebrow="WATCH NEXT"
                      value="TEFLON SKIDS"
                      sublabel="CLICK NOW FOR THE CHERNOBYL ARCH BREAKDOWN"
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
      </TransitionSeries>
    </AbsoluteFill>
  );
};
