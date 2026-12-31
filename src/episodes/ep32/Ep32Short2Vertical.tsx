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
import { WaterTankRigCad3D } from "./Ep32Cad3D";
import { StressConcentrationCrackSim, WaterTankFatigueRigSim } from "./Ep32Sims";

const TRANS = 10;

export const Ep32Short2Vertical: React.FC = () => {
  const short = getEp32Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats [15.2, 7.7, 9.4, 9.8, 7.6] -> 5+4+4+4+4 = 21 shots (ALL <= 3.04s <= 3.6s; 100% native 1080x1920 portrait B-roll; 0 adjacent clip repeats)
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
        openingSting="audio/sfx/hud_tick.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/breaker_snap.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (15.2s -> 5 shots @ 3.04s): Hook — Why Engineers Drowned a 1954 Jetliner */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep32/broll_v04_submerged_water_v.mp4"
                    imageSrc="media/ep32/broll_v04_submerged_water_v_poster.jpg"
                    eyebrow="1954 FARNBOROUGH · 1.1M L TANK"
                    headline="DROWNED TO SOLVE IT."
                    forceLabel=""
                    targetX={460}
                    targetY={900}
                    counterFrom="57 kPa"
                    counterTo="0 kPa"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={54} y={135} width={300} height={235} rx={12} fill="rgba(217,30,54,0.44)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={204} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
                          AIR TEST
                        </text>
                        <text x={204} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          SHREDS EVIDENCE
                        </text>
                        <line x1={396} y1={115} x2={396} y2={392} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />
                        <rect x={436} y={135} width={304} height={235} rx={12} fill="rgba(20,86,166,0.88)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={588} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          WATER TANK
                        </text>
                        <text x={588} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          FREEZES 2.4 m TEAR
                        </text>
                        <text x={396} y={462} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.brass}>
                          3,057 TOTAL FLIGHTS · 0 BLAST
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_jet_clouds_v",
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
                      eyebrow="CLEAR-SKY MYSTERY"
                      value="2 JETS LOST"
                      sublabel="VANISHED 20 min AFTER LEAVING ROME"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b1_tank_preview_v",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="FORENSIC GAMBLE" headline="PRESSURIZE AN INTACT COMET TO FAILURE" drawingNumber="BPE-32-S20" vertical>
                    <WaterTankFatigueRigSim mode="tank_cycles" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b1_wing_climb_v",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v01_oval_window_v.mp4"
                    imageSrc="media/ep32/broll_v01_oval_window_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WHY NOT AIR?"
                      value="WATER WON"
                      sublabel="LIQUID PRESSURE FREEZES THE FIRST CRACK"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b1_cutout_rig_v",
                startFrame: g0[4],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="1954 TEST RIG" headline="1.1 MILLION LITERS OF WATER" drawingNumber="BPE-32-S20B" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep32/cutout_water_tank_rig.png")} style={{ width: 320, height: 260, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      <BlueprintSplitFlap label="STORED BLAST" fromValue="AIR BOMB" toValue="0 BLAST" accent="brass" flipFrame={4} width={640} fontSize={54} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Why Compressed Air Explodes Like a Bomb */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_air_vs_water_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="FORENSIC NIGHTMARE" headline="COMPRESSED AIR SHREDS THE CRACK" drawingNumber="BPE-32-S2A" vertical>
                    <WaterTankFatigueRigSim mode="air_vs_water" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_wing_horizon_v",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v03_wing_horizon_v.mp4"
                    imageSrc="media/ep32/broll_v03_wing_horizon_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STORED GAS ENERGY"
                      value="DYNAMITE"
                      sublabel="EXPANDING AIR OBLITERATES ORIGIN CLUE"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_versus_medium_v",
                startFrame: g1[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="TEST MEDIUM CHOICE"
                    headline="AIR BLAST vs WATER FREEZE"
                    drawingNumber="BPE-32-S2B"
                    vertical
                    rightRevealStartFrame={5}
                    leftCard={{
                      eyebrow: "COMPRESSED AIR",
                      title: "HIGH ELASTIC ENERGY",
                      statBadge: "SHREDS HULL",
                      debunked: true,
                      accent: "crimson",
                      body: "Gas expands violently the instant aluminum tears, blowing away the exact origin crack.",
                    }}
                    rightCard={{
                      eyebrow: "LIQUID WATER",
                      title: "INCOMPRESSIBLE",
                      statBadge: "57 → 0 kPa",
                      accent: "brass",
                      body: "One tiny squirt drops pressure straight to zero and freezes the split intact.",
                    }}
                    cutoutSrc="media/ep32/cutout_water_tank_rig.png"
                    cutoutWidth={260}
                    cutoutHeight={220}
                  />
                ),
              },
              {
                id: "s2_b2_microscope_v",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v05_microscope_v.mp4"
                    imageSrc="media/ep32/broll_v05_microscope_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PRESERVING EVIDENCE"
                      value="1ST MILLIMETER"
                      sublabel="ENGINEERS NEEDED THE VERY FIRST SPLIT"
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

        {/* BEAT 03: Sir Arnold Hall's 34 m Steel Water Tank & Wing Gaskets */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_cad_tank_v",
                startFrame: g2[0],
                render: () => <WaterTankRigCad3D vertical />,
              },
              {
                id: "s2_b3_water_stagger_v",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v04_submerged_water_v.mp4"
                    imageSrc="media/ep32/broll_v04_submerged_water_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="RAE FARNBOROUGH 1954"
                      value="1.1M LITERS"
                      sublabel="FULL COMET FUSELAGE SEALED UNDERWATER"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_tank_rig_cutout_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="SIR ARNOLD HALL'S GAMBLE" headline="34 m STEEL POOL + WING GASKETS" drawingNumber="BPE-32-S2C" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep32/cutout_water_tank_rig.png")} style={{ width: 320, height: 260, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      <BlueprintSplitFlap label="TANK LENGTH" fromValue="00 m" toValue="34 m" accent="brass" flipFrame={4} width={640} fontSize={54} />
                      <BlueprintSplitFlap label="CYCLE SPEED" fromValue="4 hr" toValue="5 min" accent="brass" flipFrame={8} width={640} fontSize={54} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_oval_win_v",
                startFrame: g2[3],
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
                      eyebrow="24/7 WING FLEXING"
                      value="HYDRAULICS"
                      sublabel="SIMULATED CLIMB, GUSTS & LANDING NONSTOP"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Flight 3,057 Rupture — Instant Zero Pressure & Frozen Corner Rip */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_tank_cycles_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="PRESSURE PLUNGES TO ZERO" headline="3,057 TOTAL FLIGHTS FREEZE A 2.4 m TEAR" drawingNumber="BPE-32-S2D" vertical>
                    <WaterTankFatigueRigSim mode="tank_cycles" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_microscope_stagger_v",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v05_microscope_v.mp4"
                    imageSrc="media/ep32/broll_v05_microscope_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="CAUGHT RED-HANDED"
                      value="2.4 m TEAR"
                      sublabel="ORIGINATED DEAD ON ONE 90° SQUARE CORNER"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_square_spike_v",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="THE SMOKING GUN" headline="90° CORNER MULTIPLIED CABIN TENSION" drawingNumber="BPE-32-S2E" vertical>
                    <StressConcentrationCrackSim mode="square_spike" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_jet_clouds_stagger_v",
                startFrame: g3[3],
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
                      eyebrow="INSTANT RELIEF"
                      value="57 → 0 kPa"
                      sublabel="INCOMPRESSIBLE WATER STOPPED THE BLAST"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Reshaped Aircraft Safety Forever — Seamless Loop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_modern_takeoff_v",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v06_modern_takeoff_v.mp4"
                    imageSrc="media/ep32/broll_v06_modern_takeoff_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="AVIATION REBORN"
                      value="OVAL WINDOWS"
                      sublabel="EVERY JETLINER STILL FOLLOWS FARNBOROUGH"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b5_oval_cutout_v",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="DEFYING INSTINCT" headline="LIQUID PHYSICS SOLVED THE SKY" drawingNumber="BPE-32-S2F" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep32/cutout_oval_window.png")} style={{ width: 250, height: 290, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      <BlueprintSplitFlap label="TOTAL TEST FLIGHTS" fromValue="1,231" toValue="3,057" accent="brass" flipFrame={4} width={640} fontSize={54} />
                      <BlueprintSplitFlap label="FROZEN CRACK" fromValue="0.0 m" toValue="2.4 m" accent="crimson" flipFrame={8} width={640} fontSize={54} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b5_tank_sim_loop_v",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="WATER TANK LEGACY" headline="INCOMPRESSIBLE FLUID WINS" drawingNumber="BPE-32-S2G" vertical>
                    <WaterTankFatigueRigSim mode="air_vs_water" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b5_water_loop_v",
                startFrame: g4[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_v04_submerged_water_v.mp4"
                    imageSrc="media/ep32/broll_v04_submerged_water_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="BECAUSE NORMALLY..."
                      value="WATER WON"
                      sublabel="SUBMERGED POOL CAUGHT THE SQUARE CORNER"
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
