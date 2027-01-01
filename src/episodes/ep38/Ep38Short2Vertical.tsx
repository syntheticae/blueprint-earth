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
import { KansaiSandDrainCad3D } from "./Ep38Cad3D";
import { NineHundredJacksShimSim } from "./Ep38Sims";

const TRANS = 10;

export const Ep38Short2Vertical: React.FC = () => {
  const short = getEp38Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 3 native beats (~11s, ~11s, ~11s) -> 4+4+4 = 12 shots, ALL <= 3.1s <= 3.6s!
  // 100% 1080x1920 vertical B-roll (broll_v02 native vertical bridge, broll_v01 jet, broll_v03 storm waves)
  const g0 = buildShotGrid(seqDur[0] ?? 330, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 330, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 330, 4);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/seismic_impact.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, (seqDur[0] ?? 330) - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: Math.max(0, (seqDur[0] ?? 330) + (seqDur[1] ?? 330) - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — Kobe's Bridges Broke in 1995 Yet Kansai Sat Without Bedrock */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 330}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep38/broll_v02.mp4"
                    imageSrc="media/ep38/broll_v02_poster.jpg"
                    eyebrow="JANUARY 17, 1995 · KOBE M6.9"
                    headline={"ZERO\u00A0BEDROCK."}
                    forceLabel=""
                    targetX={420}
                    targetY={880}
                    counterFrom="M6.9"
                    counterTo="20 km"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "78%", height: "78%", marginRight: "auto", marginLeft: 44 }}>
                        <rect x={36} y={108} width={648} height={74} rx={10} fill="#D91E36" />
                        <text x={360} y={156} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          1995 KOBE QUAKE · 20 km AWAY
                        </text>
                        <rect x={36} y={214} width={648} height={240} rx={12} fill="#0A1A32" stroke="#F5C84B" strokeWidth={4.5} />
                        <text x={360} y={295} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#F5C84B">
                          BRIDGES SNAPPED ON ROCK
                        </text>
                        <text x={360} y={362} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={26} fontWeight={700} fill="#FFFFFF">
                          KANSAI SAT ON 20 m SOFT MUD
                        </text>
                        <text x={360} y={418} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#7DD3FC">
                          4 STORIES SUNK INTO OSAKA BAY
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_aerial_plate_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat imageSrc="media/ep38/plate_01_kansai_aerial.jpg" fieldStamp="" vertical>
                    <BrollKineticStatPill
                      eyebrow="OSAKA BAY MUD"
                      value="4 STORIES DOWN"
                      sublabel="EVERYONE EXPECTED INSTANT LIQUEFACTION"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b1_sand_rig_cad3d_v",
                startFrame: g0[2],
                render: () => <KansaiSandDrainCad3D vertical />,
              },
              {
                id: "s2_b1_jet_broll_v",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_v01.mp4"
                    imageSrc="media/ep38/broll_v01_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="4 MONTHS AFTER OPENING"
                      value="ULTIMATE TEST"
                      sublabel="MAGNITUDE 6.9 RUPTURE 20 km AWAY"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Mechanism — Magnitude 6.9 Toppled Kobe Highways vs Zero Cracked Glass on Kansai */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 330}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_bridge_stagger_v",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_v02.mp4"
                    imageSrc="media/ep38/broll_v02_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="MAINLAND KOBE"
                      value="M6.9 RUPTURE"
                      sublabel="ELEVATED EXPRESSWAYS TOPPLED SIDEWAYS"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_quake_sim_v",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RIGID ROCK vs SOFT BAY CLAY"
                    headline="WHY ZERO GLASS PANES CRACKED"
                    drawingNumber="S2-01"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ width: 820, height: 760, marginLeft: 0, marginRight: "auto", alignSelf: "flex-start" }}><NineHundredJacksShimSim mode="quake_damper" vertical /></div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_zero_cracks_flap_v",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="KANSAI POST-QUAKE AUDIT"
                    headline="NOT ONE WINDOW OR COLUMN CRACKED"
                    drawingNumber="S2-02"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "90%", marginRight: "auto" }}>
                      <BlueprintSplitFlap
                        label="STRUCTURAL CRACKS"
                        fromValue="M6.9"
                        toValue="ZERO"
                        flipFrame={2}
                        accent="brass"
                        width={620}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="UNEXPECTED RELIEF HUB"
                        title="STAYED 100% OPEN FOR RESCUE FLIGHTS"
                        statBadge="0 BREAKS"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        While mainland piers snapped on rigid ground, Kansai Airport remained Kobe's vital emergency lifeline.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_compare_v",
                startFrame: g1[3],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NATURAL SEISMIC ISOLATION"
                    headline="SOFT CLAY + FLEXIBLE JACK JOINTS"
                    drawingNumber="S2-03"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "90%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep38/cutout_jack_column.png")}
                        style={{ width: 520, height: 420, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.65))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="DOUBLE DAMPING"
                        title="ABSORBED VIOLENT SHOCKWAVES"
                        statBadge="20 m MUD"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Soft bay clay attenuated sharp high-frequency seismic jolts while flexible jacked piers rode the sway.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Payoff — Clay Damper Victory -> 2018 Typhoon Jebi Tease Linked Right Below */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 330}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_damper_sim_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SEISMIC ATTENUATION VERIFIED"
                    headline="THE CURSE BECAME A SHOCK ABSORBER"
                    drawingNumber="S2-04"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ width: 820, height: 760, marginLeft: 0, marginRight: "auto", alignSelf: "flex-start" }}><NineHundredJacksShimSim mode="quake_damper" vertical /></div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_tetrapod_cutout_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE THREAT FROM ABOVE · 2018"
                    headline="QUAKES FAILED — THEN JEBI STRUCK"
                    drawingNumber="S2-05"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "90%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep38/cutout_tetrapod_wall.png")}
                        style={{ width: 620, height: 390, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.65))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="TYPHOON JEBI · SEPT 2018"
                        title="+3.29 m SURGE OVERTOPPED WALL"
                        statBadge="$500M FIX"
                        accent="crimson"
                        width={680}
                        revealStartFrame={2}
                      >
                        Sinking dropped the seawall down to 2.70 m — forcing a 500-million-dollar concrete parapet race.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b3_flood_plate_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat imageSrc="media/ep38/plate_02_typhoon_flood.jpg" fieldStamp="" vertical>
                    <BrollKineticStatPill
                      eyebrow="TYPHOON JEBI 2018"
                      value="RUNWAY FLOODED"
                      sublabel="8,000 STRANDED WHEN THE OCEAN CLIMBED IN"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_bridge_broll_v",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_v03.mp4"
                    imageSrc="media/ep38/broll_v03_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="FULL BREAKDOWN"
                      value="LINKED BELOW"
                      sublabel="HOW ENGINEERS RACED TYPHOON JEBI"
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
