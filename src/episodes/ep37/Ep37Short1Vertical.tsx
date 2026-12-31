import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  splitShutterReveal,
  whipPanSlide,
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
import { buildShotGrid, getEp37Short } from "./ep37Data";
import { F1VenturiFloorCad3D, VenturiCutaway25D } from "./Ep37Cad3D";
import { TunnelRealityFailureSim, VenturiDownforceFlipSim } from "./Ep37Sims";

const TRANS = 10;

export const Ep37Short1Vertical: React.FC = () => {
  const short = getEp37Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 native beats (12.4s, 8.4s, 9.2s, 4.5s) -> 4+3+3+2 = 12 shots, ALL <= 3.1s <= 3.6s!
  // 100% native 1080x1920 vertical B-roll (broll_v01, broll_v03, broll_v04), staggered 2.0s on 2nd use
  const g0 = buildShotGrid(seqDur[0] ?? 360, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 260, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 280, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 140, 2);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, (seqDur[0] ?? 360) - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, (seqDur[0] ?? 360) + (seqDur[1] ?? 260) - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — What Stops an 800 kg Car From Dropping Off a Tunnel Ceiling? (4 shots <= 3.1s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 360}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep37/broll_v01.mp4"
                    imageSrc="media/ep37/broll_v01_poster.jpg"
                    eyebrow="FORMULA ONE · 160 km/h"
                    headline={"GLUED\u00A0BY AIR."}
                    forceLabel=""
                    targetX={400}
                    targetY={880}
                    counterFrom="798 kg"
                    counterTo="820 kg"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "78%", height: "78%", marginRight: "auto", marginLeft: 44 }}>
                        <rect x={36} y={108} width={648} height={74} rx={10} fill="#D91E36" />
                        <text x={360} y={156} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          820 kg SUCTION @ 160 km/h
                        </text>
                        <rect x={36} y={214} width={648} height={240} rx={12} fill="#0A1A32" stroke="#38BDF8" strokeWidth={4.5} />
                        <text x={360} y={295} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#F5C84B">
                          AIR BEATS GRAVITY
                        </text>
                        <text x={360} y={362} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={26} fontWeight={700} fill="#FFFFFF">
                          798 kg MASS vs 820 kg PUSH
                        </text>
                        <text x={360} y={418} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#7DD3FC">
                          ZERO GLUE · ZERO MAGNETS
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_inverted_plate_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep37/plate_01_inverted_tunnel.jpg"
                    fieldStamp=""
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="160 km/h CROSSOVER"
                      value="820 kg UP"
                      sublabel="OUTWEIGHS 798 kg RACE CAR ON CONCRETE"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_f1_cutout_v",
                startFrame: g0[2],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="CEILING SUCTION PARADOX"
                    headline="798 kg MASS vs 820 kg AIR"
                    drawingNumber="S1-01"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "90%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep37/cutout_f1_side.png")}
                        style={{ width: 620, height: 210, objectFit: "contain", transform: "scaleY(-1)", filter: "drop-shadow(0 -16px 28px rgba(4,12,26,0.6))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="INVERTED EQUILIBRIUM"
                        title="820 kg PUSH > 798 kg MASS"
                        statBadge="160 km/h"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Flip a Formula One car onto a tunnel roof at highway speed and moving air holds it aloft.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b1_wake_broll_v",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_v04.mp4"
                    imageSrc="media/ep37/broll_v04_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="GROUND EFFECT"
                      value="60% FLOOR"
                      sublabel="HIDDEN TUNNELS PULL THE CAR DOWN"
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

        {/* BEAT 02: Mechanism — Twin Curved Carbon Venturi Tunnels Under Floor (3 shots <= 2.8s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 260}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_cutaway_25d_v",
                startFrame: g1[0],
                render: () => <VenturiCutaway25D vertical />,
              },
              {
                id: "s1_b2_venturi_cad3d_v",
                startFrame: g1[1],
                render: () => <F1VenturiFloorCad3D focus="venturi_throat" vertical showTelemetry={false} />,
              },
              {
                id: "s1_b2_venturi_sim_v",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BERNOULLI SUCTION THROAT"
                    headline="FASTER AIR -> LOWER PRESSURE"
                    drawingNumber="S1-02"
                    tone="cyanotype"
                    vertical
                  >
                    <VenturiDownforceFlipSim mode="bernoulli_throat" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Twist — 220 km/h -> 1,550 kg Suction vs Below-160 Gravity Cliff (3 shots <= 3.1s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 280}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_speed_flap_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="220 km/h CEILING MARGIN"
                    headline="1,550 kg SUCTION TO STEER"
                    drawingNumber="S1-03"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "90%", marginRight: "auto" }}>
                      <BlueprintSplitFlap
                        label="DOWNFORCE @ 220 km/h"
                        fromValue="820 kg"
                        toValue="1,550 kg"
                        flipFrame={12}
                        accent="brass"
                        width={560}
                        fontSize={72}
                      />
                      <BlueprintSpecCard
                        eyebrow="NET UPWARD TIRE LOAD"
                        title="+752 kg PRESSING INTO CONCRETE"
                        statBadge="220 km/h"
                        accent="brass"
                        width={680}
                        revealStartFrame={4}
                      >
                        At 220 km/h, suction doubles car weight so tires can steer and fight drag upside down.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_ceiling_sim_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LIFT BELOW 160 -> INSTANT DROP"
                    headline="GRAVITY WINS IN A BLINK"
                    drawingNumber="S1-04"
                    tone="deep-lab"
                    vertical
                  >
                    <VenturiDownforceFlipSim mode="ceiling_crossover" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_hypercar_broll_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_v01.mp4"
                    imageSrc="media/ep37/broll_v01_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="FAIL-DEADLY CLIFF"
                      value="< 160 km/h"
                      sublabel="LIFT THROTTLE -> GRAVITY WINS INSTANTLY"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Option 1A Micro-Bridge — 4 Hidden Systems Linked Right Below (2 shots <= 2.3s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 140}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_4_systems_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FOUR HIDDEN FAILURE GATES"
                    headline="WHY NOBODY TRIED IT IN A TUNNEL"
                    drawingNumber="S1-05"
                    tone="obsidian-lab"
                    vertical
                  >
                    <TunnelRealityFailureSim vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_wake_bridge_v",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_v03.mp4"
                    imageSrc="media/ep37/broll_v03_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FULL ENGINEERING AUDIT"
                      value="LINKED BELOW"
                      sublabel="4 HIDDEN SYSTEMS THAT MAKE CEILING DRIVING FATAL"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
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
