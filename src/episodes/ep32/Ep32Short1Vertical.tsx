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
import { buildShotGrid, getEp32Short } from "./ep32Data";
import { CometFuselageCad3D } from "./Ep32Cad3D";
import { FatigueAndTearStopperSim, HoopStressBalloonSim, StressConcentrationCrackSim } from "./Ep32Sims";

const TRANS = 10;

export const Ep32Short1Vertical: React.FC = () => {
  const short = getEp32Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats [13.7, 8.1, 7.4, 9.3, 9.9] -> 5+4+4+4+4 = 21 shots (ALL <= 2.74s <= 3.6s; 100% native 1080x1920 portrait B-roll; 0 adjacent clip repeats)
  const g0 = buildShotGrid(seqDur[0], 5);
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
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (13.7s -> 5 shots @ 2.74s): Hook — Check Your Oval Airplane Window */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep32/broll_v01_oval_window_v.mp4"
                    imageSrc="media/ep32/broll_v01_oval_window_v_poster.jpg"
                    eyebrow="1954 COMET DISASTER · 0.71 mm SKIN"
                    headline="SQUARE CORNERS RIP."
                    forceLabel=""
                    targetX={460}
                    targetY={900}
                    counterFrom="Kt 2.2×"
                    counterTo="Kt > 7×"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={54} y={135} width={300} height={235} rx={6} fill="rgba(217,30,54,0.44)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={204} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
                          90° SQUARE
                        </text>
                        <text x={204} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          Kt &gt; 7× CORNER SPIKE
                        </text>
                        <line x1={396} y1={115} x2={396} y2={392} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />
                        <rect x={436} y={135} width={304} height={235} rx={80} fill="rgba(20,86,166,0.88)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={588} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          OVAL CURVE
                        </text>
                        <text x={588} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          SMOOTH 2.2× FLOW
                        </text>
                        <text x={396} y={462} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.brass}>
                          0.71 mm SKIN · 5.8 t/m² LOAD
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_jet_clouds_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v02_jet_clouds_v.mp4"
                    imageSrc="media/ep32/broll_v02_jet_clouds_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1954 BRITISH JETS"
                      value="11 km UP"
                      sublabel="CABIN AIR PUSHES HARD AGAINST THIN METAL"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={82}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_pressure_sim_v",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="STRATOSPHERIC BALLOON" headline="5.8 t/m² PUSHING OUTWARD" drawingNumber="BPE-32-S10" vertical>
                    <HoopStressBalloonSim mode="pressure_compare" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b1_wing_climb_v",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v03_wing_horizon_v.mp4"
                    imageSrc="media/ep32/broll_v03_wing_horizon_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ALUMINUM SKIN"
                      value="0.71 mm"
                      sublabel="THINNER THAN A 0.76 mm CREDIT CARD"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={82}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_square_cutout_v",
                startFrame: g0[4],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="RAZOR-THIN SKIN" headline="0.71 mm ALLOY VS CREDIT CARD" drawingNumber="BPE-32-S10B" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep32/cutout_square_window.png")} style={{ width: 280, height: 245, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      <BlueprintSplitFlap label="UPPER SKIN GAUGE" fromValue="0.76 mm" toValue="0.71 mm" accent="crimson" flipFrame={4} width={640} fontSize={54} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Smooth Oval Hoop Stress Flow */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_hoop_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="PRESSURIZED BALLOON" headline="HOOP STRESS FLOWS LIKE HIGHWAY TRAFFIC" drawingNumber="BPE-32-S1A" vertical>
                    <HoopStressBalloonSim mode="hoop_vs_axial" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_wing_horizon_v",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v03_wing_horizon_v.mp4"
                    imageSrc="media/ep32/broll_v03_wing_horizon_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="11 km ALTITUDE"
                      value="57 kPa"
                      sublabel="PUSHING OUTWARD ON EVERY CLIMB"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b2_oval_flow_sim_v",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="ROUNDED WINDOW PHYSICS" headline="OVAL CURVES LET FORCE GLIDE PAST" drawingNumber="BPE-32-S1B" vertical>
                    <StressConcentrationCrackSim mode="oval_flow" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_oval_win_stagger_v",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v01_oval_window_v.mp4"
                    imageSrc="media/ep32/broll_v01_oval_window_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="SMOOTH DEFLECTION"
                      value="Kt ≈ 2.2×"
                      sublabel="EVEN LOAD AROUND WIDE R >= 75 mm RIM"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Sharp 90° Square Corner > 7x Stress Spike */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_square_spike_sim_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="90° GEOMETRIC TRAP" headline="SHARP CORNERS MULTIPLY LOAD PAST 7×" drawingNumber="BPE-32-S1C" vertical>
                    <StressConcentrationCrackSim mode="square_spike" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_cad_square_v",
                startFrame: g2[1],
                render: () => <CometFuselageCad3D focus="square" vertical />,
              },
              {
                id: "s1_b3_versus_corners_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="CORNER GEOMETRY"
                    headline="90° SQUARE vs FORGED OVAL"
                    drawingNumber="BPE-32-S1D"
                    vertical
                    rightRevealStartFrame={5}
                    leftCard={{
                      eyebrow: "1954 COMET WINDOW",
                      title: "Kt > 7× SPIKE",
                      statBadge: "315 MPa PEAK",
                      debunked: true,
                      accent: "crimson",
                      body: "Tight 90° bends jam hoop tension right into punched corner rivets.",
                    }}
                    rightCard={{
                      eyebrow: "MODERN OVAL FRAME",
                      title: "Kt ≈ 2.2× FLOW",
                      statBadge: "R >= 75 mm",
                      accent: "brass",
                      body: "Wide curves spread cabin pressure cleanly across thick forged rings.",
                    }}
                    cutoutSrc="media/ep32/cutout_square_window.png"
                    cutoutWidth={240}
                    cutoutHeight={220}
                  />
                ),
              },
              {
                id: "s1_b3_microscope_v",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v05_microscope_v.mp4"
                    imageSrc="media/ep32/broll_v05_microscope_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PUNCHED RIVET BURR"
                      value="315 MPa"
                      sublabel="70% OF ALLOY BREAKING LIMIT EVERY CLIMB"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Cyclic Fatigue Cracks Rip Two Comet Jets Midair */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_fatigue_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="CYCLIC METAL FATIGUE" headline="INVISIBLE CRACKS GROW EVERY FLIGHT" drawingNumber="BPE-32-S1E" vertical>
                    <FatigueAndTearStopperSim mode="fatigue_unzip" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_jet_clouds_stagger_v",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v02_jet_clouds_v.mp4"
                    imageSrc="media/ep32/broll_v02_jet_clouds_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="1954 MIDAIR UNZIP"
                      value="0.03 s"
                      sublabel="TWO COMET JETS TORN WIDE OPEN OVER ITALY"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b4_splitflap_v",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="FROM CRACK TO UNZIP" headline="30 mm SPLIT TO 1,000 m/s TEAR" drawingNumber="BPE-32-S1F" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep32/cutout_square_window.png")} style={{ width: 270, height: 240, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      <BlueprintSplitFlap label="CRITICAL CRACK" fromValue="01 mm" toValue="30 mm" accent="brass" flipFrame={4} width={640} fontSize={54} />
                      <BlueprintSplitFlap label="UNZIP DURATION" fromValue="0.30 s" toValue="0.03 s" accent="crimson" flipFrame={8} width={640} fontSize={54} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_wing_stagger_v",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v03_wing_horizon_v.mp4"
                    imageSrc="media/ep32/broll_v03_wing_horizon_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="CRITICAL FLIGHT COUNT"
                      value="1,286"
                      sublabel="FLIGHT 781 HID ITS CRACK UNDER RIVET PAINT"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Modern Oval Frames + Tear-Stoppers Seamless Loop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_tear_stopper_sim_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="MODERN FAIL-SAFE" headline="50 cm TEAR-STOPPERS TRAP ANY CRACK" drawingNumber="BPE-32-S1G" vertical>
                    <FatigueAndTearStopperSim mode="tear_stopper" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b5_modern_takeoff_v",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v06_modern_takeoff_v.mp4"
                    imageSrc="media/ep32/broll_v06_modern_takeoff_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FORGED OVAL FRAMES"
                      value="R >= 75 mm"
                      sublabel="PLUS 50 cm TITANIUM CRACK ARRESTORS"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b5_oval_cutout_console_v",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="NEXT TIME YOU FLY" headline="CURVED GLASS + 1 mm BREATHER HOLE" drawingNumber="BPE-32-S1H" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep32/cutout_oval_window.png")} style={{ width: 250, height: 290, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      <BlueprintSplitFlap label="CORNER STRESS Kt" fromValue="7.4×" toValue="2.2×" accent="brass" flipFrame={4} width={640} fontSize={54} />
                      <BlueprintSplitFlap label="CRACK ARREST BAY" fromValue="FULL" toValue="50 cm" accent="brass" flipFrame={8} width={640} fontSize={54} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b5_loop_window_v",
                startFrame: g4[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v01_oval_window_v.mp4"
                    imageSrc="media/ep32/broll_v01_oval_window_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="BESIDE YOUR SEAT"
                      value="ZERO CORNERS"
                      sublabel="REST YOUR ELBOW BESIDE CURVED GLASS"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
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
