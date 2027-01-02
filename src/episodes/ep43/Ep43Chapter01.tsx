import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  BlueprintUnfoldStage,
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
import { BlueprintMarkerAnnotate, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import timelineRaw from "../../data/ep43_timeline.json";
import { buildShotGrid, createEp43TimelineHelpers } from "./ep43Data";
import { ClimbingCollarCad3D } from "./Ep43Cad3D";
import { ClimbingCageJackingSim, OverturningMomentBalanceSim } from "./Ep43Sims";

const TRANS = 16;
const { getEp43Chapter } = createEp43TimelineHelpers(timelineRaw);

export const Ep43Chapter01: React.FC = () => {
  const ch = getEp43Chapter("ch01");
  // 4 native beats -> split longest beat (b02_naive_fail, 28.27s) 56/44 for 4 clean transitions + <= 6.4s holds
  const b1HalfA = Math.round(ch.beats[1].durationFrames * 0.56);
  const splitBeats = [
    ch.beats[0],
    { ...ch.beats[1], id: `${ch.beats[1].id}_a`, durationFrames: b1HalfA },
    { ...ch.beats[1], id: `${ch.beats[1].id}_b`, startFrame: ch.beats[1].startFrame + b1HalfA, durationFrames: ch.beats[1].durationFrames - b1HalfA },
    ch.beats[2],
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 sequences -> 4 transitions (6+3+2+1+3 = 15 shots; >= 7 rapid cuts in 0-30s, max hold 6.67s)
  // 6 live B-roll clips (ALL 1st-use, startFromSec=0): b01, b02, b03, b04, b17, b21 (all <= 5.43s << 6.20s)
  const g0 = buildShotGrid(seqDur[0] ?? 760, 6);
  const g1a = buildShotGrid(seqDur[1] ?? 489, 3);
  const g1b = buildShotGrid(seqDur[2] ?? 384, 2);
  const g3 = buildShotGrid(seqDur[4] ?? 413, 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/blueprint_unfold.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 760) + g1a[0], durationFrames: 30, volume: 0.13 },
          {
            file: "audio/sfx/breaker_snap.wav",
            startFrame: (seqDur[0] ?? 760) + (seqDur[1] ?? 489) + (seqDur[2] ?? 384) - TRANS * 2,
            durationFrames: 30,
            volume: 0.13,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: BlueprintUnfoldStage Cold Open — 80-Ton Tower Crane 60 Stories Mid-Air (6 rapid cuts, 4.22s avg) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 760}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b01_unfold_open",
                startFrame: g0[0],
                render: () => (
                  <BlueprintUnfoldStage
                    videoSrc="media/ep43/broll_01.mp4"
                    imageSrc="media/ep43/broll_01_poster.jpg"
                    lightingMode="daylight"
                    code="BPE-43 · STRUCTURAL ELEVATION · 200 m"
                    headline="80-TON CRANE · 200 m UP"
                    subline="60 STORIES MID-AIR · UNBOLTED OFF ITS OWN SPINE"
                    schematicPath="M 1180 960 L 1180 390 L 1236 390 L 1236 960 M 960 440 L 1760 440 L 1760 474 L 960 474 Z"
                    schematicPaths={[
                      "M 1180 960 L 1180 390 L 1236 390 L 1236 960 M 960 440 L 1760 440 L 1760 474 L 960 474 Z",
                      "M 1208 295 L 1180 440 M 1208 295 L 1236 440 M 1208 298 L 972 440 M 1208 298 L 1742 440 M 1152 548 L 1264 548 L 1264 686 L 1152 686 Z",
                    ]}
                  />
                ),
              },
              {
                id: "ch01_b01_skyline_cranes_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_02.mp4"
                    imageSrc="media/ep43/broll_02_poster.jpg"
                    fieldStamp="HIGH-RISE CITY SKYLINE · NO TALLER RIG STANDS BESIDE IT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE SKYSCRAPER PARADOX"
                      value={"80\u00A0TONS"}
                      sublabel="PERCHED 60 STORIES ABOVE STREET LEVEL"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_elevation_flap",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GRAVITY DEFIED ABOVE THE CORE"
                    headline="ZERO HELICOPTERS · ZERO TALLER RIGS"
                    drawingNumber="BPE-43-01"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_mast_section.png")}
                        style={{ width: 350, height: 310, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="WORKING ELEVATION"
                        fromValue={"000\u00A0m"}
                        toValue={"200\u00A0m"}
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="SKYLINE ANOMALY"
                        title="NOTHING TALLER TO SET IT THERE"
                        statBadge={"60 FLOORS"}
                        accent="brass"
                        width={450}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Week after week as fresh concrete floors cure underneath, that 80-ton steel giant somehow climbs higher on its own.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b01_coastal_skyline_broll",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_03.mp4"
                    imageSrc="media/ep43/broll_03_poster.jpg"
                    fieldStamp="RISING CONCRETE CORE · YELLOW STEEL GIANT ABOVE THE CITY"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep43/cutout_hook_block.png"
                      label="SELF-CLIMBING"
                      sublabel="RISES EVERY WEEK"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_twin_cranes_broll",
                startFrame: g0[4],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_04.mp4"
                    imageSrc="media/ep43/broll_04_poster.jpg"
                    fieldStamp="TWIN TOWER CRANES · CLIMBING HIGHER AS FLOORS HARDEN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WEEK AFTER WEEK"
                      value="60 FLOORS"
                      sublabel="CLIMBS INTO THE CLOUDS WITHOUT OUTSIDE HELP"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_unbolt_paradox_sim",
                startFrame: g0[5],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE IMPOSSIBLE QUESTION"
                    headline="HOW DOES IT CLIMB WITHOUT COLLAPSE?"
                    drawingNumber="BPE-43-02"
                    tone="obsidian-lab"
                  >
                    <ClimbingCageJackingSim mode="balance_unbolt" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Naive Lift Solutions Fail — Helicopter 20 t Limit vs 80 t Crane Head */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 489}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b02_heli_vs_crane_versus",
                startFrame: g1a[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="NAIVE LIFT SOLUTIONS FAIL FAST"
                    headline={"HELICOPTER (20\u00A0t) vs CRANE HEAD (80\u00A0t)"}
                    drawingNumber="BPE-43-03"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep43/cutout_hook_block.png"
                    leftCard={{
                      eyebrow: "HEAVIEST CARGO HELICOPTER",
                      title: "TOPS OUT NEAR 20\u00A0TONS MAX",
                      statBadge: "4× TOO WEAK",
                      accent: "crimson",
                      debunked: true,
                      body: "Even Earth's largest heavy-lift rotorcraft handles barely a quarter of an 80-ton upper deck — and rotor wash between glass towers is illegal.",
                    }}
                    rightCard={{
                      eyebrow: "TOWER CRANE UPPER DECK",
                      title: "80\u00A0TONS AT 200\u00A0m ELEVATION",
                      statBadge: "80\u00A0t STEEL",
                      accent: "brass",
                      body: "Counter-jib, slewing drive, cab, and 70-meter lattice boom outweigh every commercial cargo helicopter four to one.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_b02_glass_canyon_broll",
                startFrame: g1a[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_17.mp4"
                    imageSrc="media/ep43/broll_17_poster.jpg"
                    fieldStamp="PACKED GLASS SKYSCRAPERS · FIERCE ROTOR WASH ILLEGAL & UNSAFE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CARGO AIRCRAFT CEILING"
                      value={"20\u00A0t MAX"}
                      sublabel="BARELY A QUARTER OF AN 80-TON CRANE HEAD"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b02_mass_gap_chart",
                startFrame: g1a[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MASS REALITY CHECK · METRIC TONS"
                    headline="FOUR TIMES HEAVIER THAN AIRCRAFT"
                    drawingNumber="BPE-43-04"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, width: "100%" }}>
                      <BlueprintBarChart
                        title={"HEAVY LIFT CEILING vs CRANE UPPER DECK (t)"}
                        subtitle="BOTH HELICOPTERS AND STREET MOBILE CRANES FAIL PAST 200 m"
                        maxValue={90}
                        width={840}
                        height={420}
                        rows={[
                          { label: "HEAVIEST CARGO HELICOPTER", value: 20, displayValue: "20\u00A0t", tone: "crimson" },
                          { label: "TOWER CRANE UPPER DECK", value: 80, displayValue: "80\u00A0t", tone: "cyan" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, width: 380 }}>
                        <Img
                          src={staticFile("media/ep43/cutout_hook_block.png")}
                          style={{ width: 320, height: 260, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                        />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 18, fontWeight: 700, color: V10_COLORS.brass, textAlign: "center" }}>
                          {"4× BEYOND AIRCRAFT LIMIT"}
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* SUB-BEAT 02B: Street Mobile Cranes Hit 100 m Hard Ceiling & Outrigger Footprint Wall */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 384}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b02_street_crane_debunk",
                startFrame: g1b[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STREET MOBILE CRANE LIMIT"
                    headline={"TRUCK BOOMS HIT A 100\u00A0m CEILING"}
                    drawingNumber="BPE-43-05"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_mast_section.png")}
                        style={{ width: 380, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard
                          eyebrow="GROUND RIG FAILURE"
                          title={"CANNOT REACH PAST 100\u00A0m"}
                          statBadge={"100\u00A0m CAP"}
                          accent="crimson"
                          debunked
                          width={580}
                          revealStartFrame={0}
                          staggerFrames={0}
                        >
                          Monster truck cranes stall halfway up a 200-meter skyscraper and demand wide-open city blocks just to plant their outriggers.
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", top: 14, right: 14, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" placement="corner-badge" width={88} height={70} startFrame={4} />
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b02_reach_gap_flap",
                startFrame: g1b[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BOTH NAIVE IDEAS DEAD"
                    headline="NO HELICOPTER · NO STREET CRANE"
                    drawingNumber="BPE-43-06"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_climbing_collar.png")}
                        style={{ width: 340, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="UNREACHABLE HEIGHT"
                        fromValue={"100\u00A0m"}
                        toValue={"200\u00A0m"}
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="SELF-ERECTION MANDATE"
                        title="THE CRANE MUST BUILD ITSELF"
                        statBadge="2× HIGHER"
                        accent="brass"
                        width={440}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Past 100 meters in a dense city core, no outside machine can reach the crane head — so it carries its own climbing engine.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Crisp Reveal — Telescoping Hydraulic Climbing Collar */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 200}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b03_climbing_collar_reveal_cad",
                startFrame: 0,
                render: () => <ClimbingCollarCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Stakes — Unbolted Mid-Air on Hydraulic Oil & Start Underground */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 413}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b04_unbolt_stakes_card",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MID-AIR HYDRAULIC GAMBLE"
                    headline="UNBOLTED · JACKED · RE-PINNED"
                    drawingNumber="BPE-43-07"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_climbing_collar.png")}
                        style={{ width: 340, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="HIGH ABOVE THE STREET"
                        title={"80\u00A0t RIDES PURE HYDRAULIC OIL"}
                        statBadge="UNBOLTED"
                        accent="crimson"
                        width={580}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Crews deliberately unbolt the entire upper crane right off its tower, jack it into open sky on oil pressure, and slide fresh steel underneath.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b04_tip_over_sim",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STAKES · START UNDERGROUND"
                    headline="WHY DOESN'T IT TIP OVER FIRST?"
                    drawingNumber="BPE-43-08"
                    tone="obsidian-lab"
                  >
                    <OverturningMomentBalanceSim mode="naive_zero" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b04_skyline_close_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_21.mp4"
                    imageSrc="media/ep43/broll_21_poster.jpg"
                    fieldStamp="COMPLETED CITY SKYLINE · EVERY TOWER BEGINS DEEP IN BEDROCK"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NEXT · START UNDERGROUND"
                      value={"400\u00A0TONS"}
                      sublabel={"REINFORCED BEDROCK PAD HOLDING 10+\u00A0MN·m TORQUE"}
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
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
