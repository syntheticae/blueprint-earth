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
import { PrimarySourceProofCard } from "../../components/v9/PrimarySourceProofCard";
import {
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp30Short } from "./ep30Data";
import { PorcelainBasePivotCad3D } from "./Ep30Cad3D";
import { PorcelainCompressionRfSim } from "./Ep30Sims";

const TRANS = 10;

export const Ep30Short2Vertical: React.FC = () => {
  const short = getEp30Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 2+4+4+4+4 = 18 shots (ALL <= 3.14s <= 3.6s; 100% native 1080x1920 portrait B-roll; 0 adjacent clip repeats!)
  const g0 = buildShotGrid(seqDur[0], 2);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 4);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/voltage_hum.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — What Stops 750 Tons From Breaking Brittle Porcelain? */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep30/broll_v01_broadcast_tower_v.mp4"
                    imageSrc="media/ep30/broll_v01_broadcast_tower_v_poster.jpg"
                    eyebrow="WARSAW MAST · 750 t ON CERAMIC"
                    headline="750 TONS ON PORCELAIN."
                    forceLabel=""
                    targetX={460}
                    targetY={900}
                    counterFrom="40 MPa"
                    counterTo="500 MPa"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={54} y={135} width={300} height={235} rx={12} fill="rgba(217,30,54,0.38)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={204} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill="#FFFFFF">
                          40 MPa PULL
                        </text>
                        <text x={204} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          SHATTERS ON FLOOR
                        </text>
                        <line x1={396} y1={115} x2={396} y2={392} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />
                        <rect x={436} y={135} width={304} height={235} rx={12} fill="rgba(20,86,166,0.86)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={588} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={V10_COLORS.brass}>
                          500 MPa PUSH
                        </text>
                        <text x={588} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          2× STRONGER THAN STEEL
                        </text>
                        <text x={396} y={462} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={38} fontWeight={700} fill={V10_COLORS.brass}>
                          750 t LOAD · 120 kV LIVE MAST
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_pylon_legs_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_v05_pylon_legs_v.mp4"
                    imageSrc="media/ep30/broll_v05_pylon_legs_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="AXIAL COMPRESSION"
                      value="750 t"
                      sublabel="420 t MAST + 330 t GUY CABLES"
                      position="top-left"
                      accent="brass"
                      vertical
                      startFrame={4}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: 420 t + 330 t = 750 t Onto Glazed Ceramic Cone */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_red_mast_v",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_v02_red_white_mast_v.mp4"
                    imageSrc="media/ep30/broll_v02_red_white_mast_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DOWNWARD PULL"
                      value="+330 t"
                      sublabel="GUY CABLES CLAMP THE CERAMIC"
                      position="top-left"
                      accent="brass"
                      vertical
                      startFrame={4}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_compare_v",
                startFrame: g1[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="CERAMIC PHYSICS"
                    headline="TENSION SHATTERS · COMPRESSION WINS"
                    drawingNumber="BPE-30-S2V"
                    vertical
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "DROPPED MUG",
                      title: "40 MPa TENSION",
                      statBadge: "CRACKS",
                      debunked: true,
                      accent: "crimson",
                      body: "Pulling or bending snaps brittle ceramic bonds instantly on kitchen tile.",
                    }}
                    rightCard={{
                      eyebrow: "ALUMINA CONE",
                      title: "500 MPa PUSH",
                      statBadge: "2× STEEL",
                      accent: "brass",
                      body: "Pure vertical squeeze locks every crystal tightly together with zero bending.",
                    }}
                    cutoutSrc="media/ep30/cutout_ceramic_pin.png"
                    cutoutWidth={210}
                    cutoutHeight={210}
                  />
                ),
              },
              {
                id: "s2_b2_cutout_ceramic_v",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="RIBBED INSULATOR" headline="GLAZED ALUMINA PORCELAIN STACK" drawingNumber="BPE-30-S2A" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, height: "100%" }}>
                      <Img src={staticFile("media/ep30/cutout_ceramic_pin.png")} style={{ width: 340, height: 340, objectFit: "contain" }} />
                      <BlueprintSplitFlap label="ALUMINA RATING" fromValue="40 MPa" toValue="500 MPa" accent="brass" flipFrame={4} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_workers_v",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_v06_workers_steel_v.mp4"
                    imageSrc="media/ep30/broll_v06_workers_steel_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PIN + CERAMIC"
                      value="PURE PUSH"
                      sublabel="ROCKER CONE WIPES OUT BENDING"
                      position="top-left"
                      accent="brass"
                      vertical
                      startFrame={4}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 03: Live 3D CAD Porcelain Insulator + Compression Bars */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_cad_insulator_v",
                startFrame: g2[0],
                render: () => <PorcelainBasePivotCad3D vertical focus="insulator" />,
              },
              {
                id: "s2_b3_comp_sim_zoom_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="STRESS COMPARISON" headline="TWICE THE YIELD LIMIT OF STEEL" drawingNumber="BPE-30-S2B" vertical>
                    <PorcelainCompressionRfSim mode="compression_triaxial" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_red_cables_v",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_v04_red_tower_cables_v.mp4"
                    imageSrc="media/ep30/broll_v04_red_tower_cables_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STEEL LIMIT"
                      value="250 MPa"
                      sublabel="PORCELAIN BEATS IT 2 TO 1"
                      position="top-left"
                      accent="brass"
                      vertical
                      startFrame={4}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_johnny_cutout_v",
                startFrame: g2[3],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="GUY STRAIN ISOLATION" headline="INTERLOCKING CERAMIC EGGS" drawingNumber="BPE-30-S2C" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, height: "100%" }}>
                      <Img src={staticFile("media/ep30/cutout_johnny_ball.png")} style={{ width: 390, height: 180, objectFit: "contain" }} />
                      <BlueprintSplitFlap label="GUY LOOPS" fromValue="PULL" toValue="COMPRESS" accent="brass" flipFrame={4} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 04: 120,000 Volts Live AM Radiator + Austin Ring Air Gap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_rf_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="LIVE ANTENNA TOWER" headline="120,000 VOLTS FLOATING ABOVE DIRT" drawingNumber="BPE-30-S2D" vertical>
                    <PorcelainCompressionRfSim mode="rf_isolation" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_lattice_up_v",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_v03_lattice_up_v.mp4"
                    imageSrc="media/ep30/broll_v03_lattice_up_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RF VOLTAGE"
                      value="120 kV"
                      sublabel="PORCELAIN BLOCKS SHORT TO SOIL"
                      position="top-left"
                      accent="crimson"
                      vertical
                      startFrame={4}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_proof_card_v",
                startFrame: g3[2],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    vertical
                    sourceName="WARSAW 225 kHz · SERIES-FED MAST"
                    dateLabel="2 MW LONGWAVE"
                    headline="BEACON POWER ACROSS OPEN AIR"
                    quoteLines={[
                      "Glazed porcelain isolates 120 kV RF energy from damp ground",
                      "while air-gap Austin ring transformers power red aircraft beacons.",
                    ]}
                    highlightPhrase="isolates 120 kV RF energy"
                    citation="120 kV ISOLATED · ZERO DIRECT WIRES"
                    companionStickerSrc="media/ep30/cutout_ceramic_pin.png"
                  />
                ),
              },
              {
                id: "s2_b4_splitflap_v",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="DUAL SUPERPOWER" headline="500 MPa STRENGTH + 120 kV SHIELD" drawingNumber="BPE-30-S2E" vertical>
                    <div style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "center", justifyContent: "center", height: "100%" }}>
                      <BlueprintSplitFlap label="TOTAL LOAD" fromValue="420 t" toValue="750 t" accent="brass" flipFrame={4} />
                      <BlueprintSplitFlap label="RF VOLTAGE" fromValue="0 kV" toValue="120 kV" accent="crimson" flipFrame={10} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Loop Seam Back to "What stops your 750-ton Warsaw radio tower..." */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_broadcast_stagger_v",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_v01_broadcast_tower_v.mp4"
                    imageSrc="media/ep30/broll_v01_broadcast_tower_v_poster.jpg"
                    fieldStamp="PURE COMPRESSION WITHOUT BENDING TORQUE..."
                    startFromSec={1.6}
                    vertical
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "s2_b5_comp_reprise_v",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="MATERIAL FLIP" headline="500 MPa BEATS STEEL & CONCRETE" drawingNumber="BPE-30-S2F" vertical>
                    <PorcelainCompressionRfSim mode="compression_triaxial" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b5_rf_reprise_v",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="PURE COMPRESSION" headline="ZERO BENDING = ZERO SHATTER" drawingNumber="BPE-30-S2G" vertical>
                    <PorcelainCompressionRfSim mode="rf_isolation" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b5_cad_loop_v",
                startFrame: g4[3],
                render: () => <PorcelainBasePivotCad3D vertical focus="insulator" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
