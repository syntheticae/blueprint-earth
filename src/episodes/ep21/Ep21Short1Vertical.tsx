import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintCompareBeat,
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp21Short } from "./ep21Data";
import { HyperboloidRuledCad3D } from "./Ep21Cad3D";
import { HyperboloidShellDraftSim, RuledStraightRebarSim } from "./Ep21Sims";

const TRANS = 10;

export const Ep21Short1Vertical: React.FC = () => {
  const short = getEp21Short("short1");
  // Beats: [23.07s, 11.97s, 18.23s] -> split into 5 Sequences for crisp 4 transitions, EVERY shot <= 3.4s <= 3.6s!
  const b0Half = Math.round(short.beats[0].durationFrames * 0.5);
  const b2Half = Math.round(short.beats[2].durationFrames * 0.5);
  const splitBeats = [
    { ...short.beats[0], id: "b01a_hook", durationFrames: b0Half },
    { ...short.beats[0], id: "b01b_hook", durationFrames: short.beats[0].durationFrames - b0Half },
    short.beats[1],
    { ...short.beats[2], id: "b03a_twist", durationFrames: b2Half },
    { ...short.beats[2], id: "b03b_twist", durationFrames: short.beats[2].durationFrames - b2Half },
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Every sequence ~9.1s-12.0s -> 4 shots = 2.3-3.0s (strictly <= 3.6s ceiling!)
  const g0 = buildShotGrid(seqDur[0], 4); // ~2.9s
  const g1 = buildShotGrid(seqDur[1], 4); // ~2.9s
  const g2 = buildShotGrid(seqDur[2], 4); // ~3.0s
  const g3 = buildShotGrid(seqDur[3], 3); // ~3.0s
  const g4 = buildShotGrid(seqDur[4], 3); // ~3.0s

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
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + g1[1], durationFrames: 32, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[0], durationFrames: 34, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Paradox Hook — 65-Story, 20cm Shell Thinner Than an Eggshell */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep21/broll_v01_twin_towers_v.mp4"
                    imageSrc="media/ep21/broll_v01_poster.jpg"
                    eyebrow="200 M SHELL PARADOX"
                    headline="20 CM WALL • 65 STORIES"
                    forceLabel=""
                    targetX={540}
                    targetY={920}
                    counterFrom="1:157 EGG"
                    counterTo="1:1000 SHELL"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <path d="M 270 110 Q 315 260 218 468 L 602 468 Q 505 260 550 110 Z" fill="rgba(20,86,166,0.58)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={410} y={295} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={46} fontWeight={700} fill={V10_COLORS.brass}>
                          6.4× THINNER THAN EGG
                        </text>
                        <text x={410} y={352} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#FFFFFF">
                          ZERO INTERIOR PILLARS
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_eggshell_sim_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-S1A"
                    eyebrow="SHRINK 200 M TO PALM SIZE"
                    headline="6.4× THINNER THAN EGGSHELL"
                    vertical
                  >
                    <HyperboloidShellDraftSim mode="eggshell_ratio" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_inside_hollow_plate_v",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_01_tower_inside.jpg"
                    fieldStamp="ZERO PILLARS • ZERO FLOOR SLABS INSIDE"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_splitflap_ratio_v",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 21-S1B"
                    eyebrow="WALL THICKNESS CALIPER"
                    headline="40,000 TONS BALANCED ON V-LEGS"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 36, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="WALL-TO-HEIGHT RATIO"
                        fromValue="1 : 157"
                        toValue="1 : 1,000"
                        flipFrame={14}
                        accent="crimson"
                        width={720}
                        fontSize={84}
                      />
                      <Img
                        src={staticFile("media/ep21/cutout_01_eggshell.png")}
                        style={{ width: 290, height: 340, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_hollow_compare_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WHY NO CENTRAL PILLAR?"
                    headline="HOLLOW SHELL ON DIAGONAL STILTS"
                    drawingNumber="CMP 21-S1"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "center", width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="ORDINARY SKYSCRAPER" title="HEAVY COLUMNS & BEAMS" accent="crimson" width={820}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, color: V10_COLORS.line }}>
                            Flat towers require thick internal cores and floor slabs to resist storm gusts.
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", top: 52, left: 0, width: 820, height: 148, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" width={820} height={148} startFrame={6} durationFrames={12} />
                        </div>
                      </div>
                      <Img
                        src={staticFile("media/ep21/cutout_03_rebar_rib.png")}
                        style={{ width: 280, height: 310, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="HYPERBOLIC SHELL" title="20 CM SELF-BRACING SKIN" accent="brass" width={820} revealStartFrame={8}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: V10_COLORS.brass }}>
                          ZERO INTERIOR BRACING REQUIRED
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_tower_sky_broll_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_v01_twin_towers_v.mp4"
                    imageSrc="media/ep21/broll_v01_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="CONCRETE MASS"
                      value="40,000 TONS"
                      sublabel="COMPLETELY HOLLOW CENTER"
                      position="top-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={74}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_rebar_broll_v1",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_v03_rebar_grid_v.mp4"
                    imageSrc="media/ep21/broll_v03_poster.jpg"
                    fieldStamp="STEEL MESH LOCKS STORM WIND LOADS"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_inside_reprise_v",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_01_tower_inside.jpg"
                    fieldStamp="LOOK STRAIGHT UP • 200 M OPEN SKY"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Hyperboloid Double Opposite Curvature */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_double_curve_sim_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-S1C"
                    eyebrow="NEGATIVE GAUSSIAN CURVATURE"
                    headline="TWO OPPOSITE CURVES LOCK RIGID"
                    vertical
                  >
                    <HyperboloidShellDraftSim mode="double_curvature" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_cad3d_hyperboloid_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <HyperboloidRuledCad3D
                    drawingNumber="CAD 21-S1D // K < 0"
                    eyebrow="3D SADDLE GEOMETRY"
                    title="SADDLE RING + SLOPE"
                    vertical
                  />
                ),
              },
              {
                id: "s1_plume_broll_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_v02_vapor_plume_v.mp4"
                    imageSrc="media/ep21/broll_v02_poster.jpg"
                    fieldStamp="CANNOT FOLD ONE AXIS WITHOUT STRETCHING THE OTHER"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_rebar_climbers_plate_v",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_02_rebar_formwork.jpg"
                    fieldStamp="EVERY POINT = TWO STRAIGHT LINES CROSSING"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Doubly-Ruled Straight Lines Twist -> Seamless Loop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_ruled_lines_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-S1E"
                    eyebrow="THE WILDEST GEOMETRY TWIST"
                    headline="CURVED TOWER · 100% STRAIGHT LINES"
                    vertical
                  >
                    <RuledStraightRebarSim mode="straight_generators" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_rebar_grid_broll_v2",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_v03_rebar_grid_v.mp4"
                    imageSrc="media/ep21/broll_v03_poster.jpg"
                    fieldStamp="STRAIGHT STEEL REBAR • STRAIGHT FORMWORK PLANKS"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_cad3d_ruled_reprise_v",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <HyperboloidRuledCad3D
                    drawingNumber="CAD 21-S1F // RULED"
                    eyebrow="DOUBLY-RULED SURFACE"
                    title="STRAIGHT STEEL LINES"
                    vertical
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

        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_half_concrete_compare_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="MATERIAL SAVINGS PAYOFF"
                    headline="CUTS CONCRETE NEARLY IN HALF"
                    drawingNumber="CMP 21-S1G"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 26, alignItems: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="CONCRETE VOLUME" title="−50% VS CYLINDER" accent="brass" width={820}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: "#4ADE80" }}>
                          PURE IN-PLANE SKIN STRENGTH
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep21/cutout_03_rebar_rib.png")}
                        style={{ width: 320, height: 340, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="CONTRACTOR PAYOFF" title="100% STRAIGHT REBAR & FORMS" accent="crimson" width={820} revealStartFrame={8}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, color: V10_COLORS.line }}>
                          Zero custom curved steel bending across all 200 meters of concrete climb.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_loop_rebar_plate_v",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_02_rebar_formwork.jpg"
                    fieldStamp="STRAIGHT STEEL → CURVED CONCRETE FORTRESS"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_loop_towers_broll_v",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_v01_twin_towers_v.mp4"
                    imageSrc="media/ep21/broll_v01_poster.jpg"
                    fieldStamp="IF YOU STILL DOUBT THIN GEOMETRY..."
                    loopVideo={false}
                    vertical
                  />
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
