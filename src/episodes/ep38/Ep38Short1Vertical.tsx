import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  splitShutterReveal,
} from "../../components/v6";
import {
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintCompareBeat, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp38Short } from "./ep38Data";
import { KansaiJackColumnCad3D } from "./Ep38Cad3D";
import { NineHundredJacksShimSim } from "./Ep38Sims";

const TRANS = 10;

export const Ep38Short1Vertical: React.FC = () => {
  const short = getEp38Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 3 native beats (14.6s, 12.7s, 9.1s) -> 5+4+4 = 13 shots, ALL <= 3.18s <= 3.6s!
  // 100% 1080x1920 vertical B-roll (broll_v01, broll_v03) + staggered 2nd use
  const g0 = buildShotGrid(seqDur[0] ?? 438, 5);
  const g1 = buildShotGrid(seqDur[1] ?? 381, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 272, 4);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, (seqDur[0] ?? 438) - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, (seqDur[0] ?? 438) + (seqDur[1] ?? 381) - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — Why Do 900 Jacks Prop Up Kansai's Sinking Ocean Terminal? */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 438}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep38/broll_v01.mp4"
                    imageSrc="media/ep38/broll_v01_poster.jpg"
                    eyebrow="KANSAI AIRPORT · OSAKA BAY"
                    headline={"900\u00A0GIANT JACKS."}
                    forceLabel=""
                    targetX={420}
                    targetY={880}
                    counterFrom="0.0 m"
                    counterTo="-11.5 m"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "78%", height: "78%", marginRight: "auto", marginLeft: 44 }}>
                        <rect x={36} y={108} width={648} height={74} rx={10} fill="#D91E36" />
                        <text x={360} y={156} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          SUNK OVER 11.5 METERS
                        </text>
                        <rect x={36} y={214} width={648} height={240} rx={12} fill="#0A1A32" stroke="#38BDF8" strokeWidth={4.5} />
                        <text x={360} y={295} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#F5C84B">
                          BUILT ON WET BAY CLAY
                        </text>
                        <text x={360} y={362} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={26} fontWeight={700} fill="#FFFFFF">
                          5 km OFFSHORE · 18 m WATER
                        </text>
                        <text x={360} y={418} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#7DD3FC">
                          900 ADJUSTABLE BASEMENT PIERS
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_aerial_plate_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat imageSrc="media/ep38/plate_01_kansai_aerial.jpg" fieldStamp="" vertical>
                    <BrollKineticStatPill
                      eyebrow="OSAKA BAY · 5 km OUT"
                      value="-11.5 METERS"
                      sublabel="ALMOST FOUR STORIES SWALLOWED BY MUD"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_jack_cutout_v",
                startFrame: g0[2],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE HIDDEN BASEMENT SECRET"
                    headline="DROPPING STRAIGHT ISN'T THE KILLER"
                    drawingNumber="S1-01"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "90%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep38/cutout_jack_column.png")}
                        style={{ width: 520, height: 420, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.65))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="UNEVEN SETTLEMENT"
                        title="DIFFERENTIAL CENTER SAG"
                        statBadge="900 PIERS"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        The island's thick middle sinks faster than its outer seawalls, warping a rigid building.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b1_runway_broll_v",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_v01.mp4"
                    imageSrc="media/ep38/broll_v01_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE REAL HAZARD"
                      value="BANANA TILT"
                      sublabel="UNEVEN SAG BENDS THE 1.7 km TERMINAL"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_drop_flap_v",
                startFrame: g0[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STRAIGHT DROP vs UNEVEN TILT"
                    headline="WHY RIGID CONCRETE WOULD SNAP"
                    drawingNumber="S1-01B"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: "90%", marginRight: "auto" }}>
                      <BlueprintSplitFlap
                        label="TOTAL ISLAND 1 DROP"
                        fromValue="0.0 m"
                        toValue="-11.5 m"
                        flipFrame={2}
                        accent="crimson"
                        width={620}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="CENTER SINKS FASTER"
                        title="ROOF TRUSSES BEND UNDER SAG"
                        statBadge="1.7 km ROOF"
                        accent="crimson"
                        width={680}
                        revealStartFrame={2}
                      >
                        Even a few centimeters of uneven sinkage across 1.7 kilometers snaps rigid steel joints apart.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Mechanism — Differential Banana Tilt vs 900 Hydraulic Jacking Collars */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 360}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_jacks_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DIFFERENTIAL CLAY SAG"
                    headline="1.7 km ROOF BENDS LIKE A BANANA"
                    drawingNumber="S1-02"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ width: 820, height: 760, marginLeft: 0, marginRight: "auto", alignSelf: "flex-start" }}><NineHundredJacksShimSim mode="jacks" vertical /></div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_jack_cad3d_v",
                startFrame: g1[1],
                render: () => <KansaiJackColumnCad3D focus="jacks" vertical />,
              },
              {
                id: "s1_b2_flap_900_v",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BASEMENT JACKING SYSTEM"
                    headline="EVERY PIER CARRIES HYDRAULIC COLLARS"
                    drawingNumber="S1-03"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "90%", marginRight: "auto" }}>
                      <BlueprintSplitFlap
                        label="ADJUSTABLE COLUMNS"
                        fromValue="0"
                        toValue="900 PIERS"
                        flipFrame={2}
                        accent="brass"
                        width={620}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="LASER TILT MONITORS"
                        title="CATCHES MILLIMETER SAG EARLY"
                        statBadge="±2 mm LOCK"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Automated basement lasers flag any sagging column before roof steel feels excess stress.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_shims_cad3d_v",
                startFrame: g1[3],
                render: () => <KansaiJackColumnCad3D focus="shims" vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Payoff — Lift Hundreds of Tons + Slide Steel Shims + Option 1A Typhoon Pointer */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 330}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_lift_sim_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ACTIVE SHIM LEVELING"
                    headline="LIFT HUNDREDS OF TONS · SLIDE SHIMS"
                    drawingNumber="S1-04"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ width: 820, height: 760, marginLeft: 0, marginRight: "auto", alignSelf: "flex-start" }}><NineHundredJacksShimSim mode="jacks" vertical /></div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_cost_card_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="30 YEARS OF BASEMENT SERVICE"
                    headline="HUNDREDS OF MACHINED STEEL PLATES"
                    drawingNumber="S1-05"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "90%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep38/cutout_jack_column.png")}
                        style={{ width: 520, height: 420, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.65))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="FLOOR HELD DEAD FLAT"
                        title="$150M+ LEVELING PROGRAM"
                        statBadge="±2 mm FLAT"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Crews pump four yellow hydraulic jacks, lift the steel pier millimeters, and lock thick iron shims beneath.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b3_typhoon_plate_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat imageSrc="media/ep38/plate_02_typhoon_flood.jpg" fieldStamp="" vertical>
                    <BrollKineticStatPill
                      eyebrow="2018 TYPHOON JEBI"
                      value="+3.29 m SURGE"
                      sublabel="WHEN THE OCEAN CLIMBED THE SUNKEN SEAWALL"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_bridge_broll_v",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_v03.mp4"
                    imageSrc="media/ep38/broll_v03_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FULL BREAKDOWN"
                      value="LINKED BELOW"
                      sublabel="THE TYPHOON THAT NEARLY DROWNED KANSAI"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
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
