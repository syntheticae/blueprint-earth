import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  matchCutZoom,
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
import { F1VenturiFloorCad3D } from "./Ep37Cad3D";
import { OutwashVortexSealSim, PorpoisingFloorStallSim } from "./Ep37Sims";

const TRANS = 10;

export const Ep37Short2Vertical: React.FC = () => {
  const short = getEp37Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 native beats (13.2s, 8.3s, 8.2s, 5.0s) -> 4+3+3+2 = 12 shots, ALL <= 3.3s <= 3.6s!
  // 100% native 1080x1920 vertical B-roll (broll_v02, broll_v03, broll_v04), staggered 2.0s on 2nd use
  const g0 = buildShotGrid(seqDur[0] ?? 380, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 250, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 250, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 150, 2);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, (seqDur[0] ?? 380) - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: Math.max(0, (seqDur[0] ?? 380) + (seqDur[1] ?? 250) - TRANS * 2 + g2[0]), durationFrames: 30, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — Without Bumps, Flat Asphalt Stalls 800 kg Cars Every Second (4 shots <= 3.3s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 380}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep37/broll_v02.mp4"
                    imageSrc="media/ep37/broll_v02_poster.jpg"
                    eyebrow="2022 F1 · 300 km/h STRAIGHTS"
                    headline={"6G\u00A0ON\u00A0FLAT ASPHALT."}
                    forceLabel=""
                    targetX={400}
                    targetY={880}
                    counterFrom="15 mm"
                    counterTo="4 mm"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "78%", height: "78%", marginRight: "auto", marginLeft: 44 }}>
                        <rect x={36} y={108} width={648} height={74} rx={10} fill="#D91E36" />
                        <text x={360} y={156} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          6–8 STALLS EVERY SECOND
                        </text>
                        <rect x={36} y={214} width={648} height={240} rx={12} fill="#0A1A32" stroke="#F5C84B" strokeWidth={4.5} />
                        <text x={360} y={295} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#F5C84B">
                          PORPOISING TRAP
                        </text>
                        <text x={360} y={362} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={26} fontWeight={700} fill="#FFFFFF">
                          ZERO BUMPS · 6G SHOCKS
                        </text>
                        <text x={360} y={418} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#7DD3FC">
                          VENTURI FLOOR CHOKES SHUT
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_wake_straight_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_v03.mp4"
                    imageSrc="media/ep37/broll_v03_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="2022 GROUND EFFECT"
                      value="JACKHAMMER"
                      sublabel="SMOOTH STRAIGHTS HAMMERED DRIVERS"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b1_floor_cutout_v",
                startFrame: g0[2],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="2022 VENTURI RETURN"
                    headline="15 mm GRIP vs 4 mm STALL"
                    drawingNumber="S2-01"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "90%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep37/cutout_venturi_floor.png")}
                        style={{ width: 600, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.65))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="UNDERFLOOR SUCTION"
                        title="MORE SPEED -> TIGHTER GAP"
                        statBadge="300 km/h"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        When Formula One revived Venturi tunnels in 2022, fierce suction pulled floors straight toward asphalt.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b1_wind_tunnel_v",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep37/plate_02_wind_tunnel.jpg"
                    fieldStamp=""
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="CRITICAL GAP"
                      value="15 mm -> 4 mm"
                      sublabel="BOUNDARY LAYER CHOKES THE THROAT"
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

        {/* BEAT 02: Mechanism — 300 km/h Drag Down to 4 mm Choke (3 shots <= 2.8s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 250}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_porpoise_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AERODYNAMIC FEEDBACK LOOP"
                    headline="4 mm CHOKE KILLS SUCTION"
                    drawingNumber="S2-02"
                    tone="obsidian-lab"
                    vertical
                  >
                    <PorpoisingFloorStallSim vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_clearance_flap_v",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RIDE-HEIGHT COLLAPSE"
                    headline="THROAT SEALED SHUT AT 4 mm"
                    drawingNumber="S2-03"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "90%", marginRight: "auto" }}>
                      <BlueprintSplitFlap
                        label="VENTURI CLEARANCE"
                        fromValue="15 mm"
                        toValue="4 mm"
                        flipFrame={12}
                        accent="crimson"
                        width={540}
                        fontSize={74}
                      />
                      <BlueprintSpecCard
                        eyebrow="AIRFLOW STALL"
                        title="VACUUM VANISHES IN A BLINK"
                        statBadge="4 mm CHOKE"
                        debunked
                        accent="crimson"
                        width={680}
                        revealStartFrame={4}
                      >
                        At 4 mm clearance, air can no longer squeeze through the throat and downforce collapses instantly.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_plank_cad3d_v",
                startFrame: g1[2],
                render: () => <F1VenturiFloorCad3D focus="titanium_plank" vertical showTelemetry={false} />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Snap — Titanium Sparks, Stiff Springs Launch Upward, 6G Down Baku's Straight (3 shots <= 2.7s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 250}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_straight_broll_v",
                startFrame: g2[0],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_v02.mp4"
                    imageSrc="media/ep37/broll_v02_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="BAKU MAIN STRAIGHT"
                      value="6G IMPACTS"
                      sublabel="TITANIUM SKID BLOCKS SHOWERING SPARKS"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_porpoise_scope_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SPRING REBOUND CYCLE"
                    headline="6–8 HITS EVERY SECOND"
                    drawingNumber="S2-04"
                    tone="deep-lab"
                    vertical
                  >
                    <PorpoisingFloorStallSim vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_vortex_sim_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EDGE SEAL SENSITIVITY"
                    headline="ONE MILLIMETER CHANGES ALL"
                    drawingNumber="S2-05"
                    tone="cyanotype"
                    vertical
                  >
                    <OutwashVortexSealSim mode="vortex_curtain_2022" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Seamless Loop — Raised Floor Edges & Strict Plank Checks -> Seamless Back to Beat 01 (2 shots <= 2.5s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 150}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_plank_limit_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FIA 2023+ KNIFE-EDGE"
                    headline="+15 mm EDGE · 1 mm PLANK CAP"
                    drawingNumber="S2-06"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "90%", marginRight: "auto" }}>
                      <BlueprintSplitFlap
                        label="PLANK WEAR LIMIT"
                        fromValue="10.0 mm"
                        toValue="9.0 mm"
                        flipFrame={10}
                        accent="brass"
                        width={540}
                        fontSize={72}
                      />
                      <BlueprintSpecCard
                        eyebrow="ONE-MILLIMETER WINDOW"
                        title="DROP 1 mm TOO LOW..."
                        statBadge="STALL LOOP"
                        accent="crimson"
                        width={680}
                        revealStartFrame={2}
                      >
                        Even with raised floor edges and strict plank checks, one millimeter too low triggers the bounce again.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_loop_out_broll_v",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_v04.mp4"
                    imageSrc="media/ep37/broll_v04_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE KNIFE-EDGE"
                      value="-1 mm = STALL"
                      sublabel="EVEN ON GLASS-SMOOTH ASPHALT"
                      position="top-left"
                      accent="crimson"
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
