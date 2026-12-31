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
import { buildShotGrid, getEp31Short } from "./ep31Data";
import { TensionLegPlatformCad3D } from "./Ep31Cad3D";
import { TensionLegBuoyancySim } from "./Ep31Sims";

const TRANS = 10;

export const Ep31Short1Vertical: React.FC = () => {
  const short = getEp31Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 2+4+4+4+4 = 18 shots (ALL <= 3.3s <= 3.6s; 100% native 1080x1920 portrait B-roll; 0 adjacent clip repeats)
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
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — Floating 60,000 t Rig Barely Bobs 3 cm */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep31/broll_v01_offshore_rig_v.mp4"
                    imageSrc="media/ep31/broll_v01_offshore_rig_v_poster.jpg"
                    eyebrow="NO RIGID STILTS · 60,000 t RIG"
                    headline="FLOATS. NEVER BOBS."
                    forceLabel=""
                    targetX={460}
                    targetY={900}
                    counterFrom="10.0 m"
                    counterTo="< 3 cm"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={54} y={135} width={300} height={235} rx={12} fill="rgba(217,30,54,0.42)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={204} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
                          SLACK CHAINS
                        </text>
                        <text x={204} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          ±10 m WAVE HEAVE
                        </text>
                        <line x1={396} y1={115} x2={396} y2={392} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />
                        <rect x={436} y={135} width={304} height={235} rx={12} fill="rgba(20,86,166,0.88)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={588} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          16 TENDONS
                        </text>
                        <text x={588} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          HEAVE &lt; 3 cm
                        </text>
                        <text x={396} y={462} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.brass}>
                          +18,000 t EXCESS BUOYANCY LOCK
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_ocean_ship_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_v02_open_ocean_ship_v.mp4"
                    imageSrc="media/ep31/broll_v02_open_ocean_ship_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DEEPWATER PARADOX"
                      value="< 3 cm"
                      sublabel="DECK HEAVE IN HURRICANE SWELLS"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Why Slack Anchor Chains Snap Live Oil Pipes */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_slack_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="NAIVE ANCHOR TRAP" headline="SLACK CHAINS LET HULLS BOB 10 m" drawingNumber="BPE-31-S1A" vertical>
                    <TensionLegBuoyancySim mode="slack_chain" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_hull_v",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_v05_vessel_hull_v.mp4"
                    imageSrc="media/ep31/broll_v05_vessel_hull_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SLACK MOORING"
                      value="0% GRIP"
                      sublabel="ONLY TIGHTENS ON SIDEWAYS DRIFT"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b2_versus_v",
                startFrame: g1[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="STORM PIPE FATIGUE"
                    headline="SLACK CHAIN vs TAUT TENDON"
                    drawingNumber="BPE-31-S1B"
                    vertical
                    rightRevealStartFrame={5}
                    leftCard={{
                      eyebrow: "LOOSE CHAINS",
                      title: "±10 m BOBBING",
                      statBadge: "SNAPS PIPES",
                      debunked: true,
                      accent: "crimson",
                      body: "Storm swells flex rigid oil pipes back and forth like a bent paperclip.",
                    }}
                    rightCard={{
                      eyebrow: "TENSION LEGS",
                      title: "< 3 cm LOCK",
                      statBadge: "+18,000 t PULL",
                      accent: "brass",
                      body: "Excess buoyancy pulls 16 steel tendons guitar-string tight.",
                    }}
                    cutoutSrc="media/ep31/cutout_tlp_hull.png"
                    cutoutWidth={260}
                    cutoutHeight={240}
                  />
                ),
              },
              {
                id: "s1_b2_weld_v",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_v04_steel_weld_v.mp4"
                    imageSrc="media/ep31/broll_v04_steel_weld_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STEEL WELL RISER"
                      value="FATIGUE RISK"
                      sublabel="BENT EVERY 12 SECONDS BY SWELLS"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Flipping Buoyancy Upside Down (+18,000 t Beach Ball!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_cad_tlp_v",
                startFrame: g2[0],
                render: () => <TensionLegPlatformCad3D vertical focus="hull" />,
              },
              {
                id: "s1_b3_seabed_v",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_v03_deep_seabed_v.mp4"
                    imageSrc="media/ep31/broll_v03_deep_seabed_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BEACH-BALL TRICK"
                      value="+18,000 t"
                      sublabel="BUILT INTENTIONALLY TOO BUOYANT"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_tlp_sim_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="EXCESS BUOYANCY ENGINE" headline="78,000 t LIFT − 60,000 t MASS" drawingNumber="BPE-31-S1C" vertical>
                    <TensionLegBuoyancySim mode="tension_legs" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_cranes_v",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_v06_shipyard_cranes_v.mp4"
                    imageSrc="media/ep31/broll_v06_shipyard_cranes_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HOLLOW COLUMNS"
                      value="4 PONTOONS"
                      sublabel="DISPLACE 78,000 t OF SEAWATER"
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

        {/* BEAT 04: Flood Ballast -> Latch 16 Pipes -> Pump Dry */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_splitflap_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="DE-BALLAST PRELOAD" headline="16 PIPES PULLED GUITAR-STRING TIGHT" drawingNumber="BPE-31-S1D" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep31/cutout_tlp_hull.png")} style={{ width: 290, height: 290, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      <BlueprintSplitFlap label="NET UPWARD PULL" fromValue="00,000 t" toValue="18,000 t" accent="brass" flipFrame={4} width={640} fontSize={54} />
                      <BlueprintSplitFlap label="PER TENDON (÷16)" fromValue="0,000 t" toValue="1,125 t" accent="crimson" flipFrame={8} width={640} fontSize={54} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_weld_reprise_v",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_v04_steel_weld_v.mp4"
                    imageSrc="media/ep31/broll_v04_steel_weld_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="STEP 2 · LATCH"
                      value="16× PIPES"
                      sublabel="LOCKED INTO SEABED SUCTION SOCKETS"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b4_cad_tendons_v",
                startFrame: g3[2],
                render: () => <TensionLegPlatformCad3D vertical focus="tendons" />,
              },
              {
                id: "s1_b4_ocean_reprise_v",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_v02_open_ocean_ship_v.mp4"
                    imageSrc="media/ep31/broll_v02_open_ocean_ship_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="STEP 3 · PUMP DRY"
                      value="1,125 t/PIPE"
                      sublabel="NEVER GOES SLACK IN STORM TROUGHS"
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

        {/* BEAT 05: Sideways Flex-Joint Glide & Seamless Loop Bridge */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_flex_console_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="RUBBER + STEEL FLEX-JOINTS" headline="STIFF VERTICALLY, GLIDES SIDEWAYS" drawingNumber="BPE-31-S1E" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep31/cutout_flex_joint.png")} style={{ width: 290, height: 290, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      <BlueprintSplitFlap label="VERTICAL HEAVE" fromValue="10.0 m" toValue="< 3 cm" accent="brass" flipFrame={4} width={640} fontSize={54} />
                      <BlueprintSplitFlap label="SIDEWAYS SURGE" fromValue="0 m" toValue="±25 m" accent="brass" flipFrame={8} width={640} fontSize={54} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b5_seabed_reprise_v",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_v03_deep_seabed_v.mp4"
                    imageSrc="media/ep31/broll_v03_deep_seabed_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="FLEX-JOINT TILT"
                      value="±10° SWING"
                      sublabel="ABSORBS SIDEWAYS STORM SURGE"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b5_tlp_sim_loop_v",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="TRAPPED BUOYANCY" headline="INVERTED PENDULUM STABILITY" drawingNumber="BPE-31-S1F" vertical>
                    <TensionLegBuoyancySim mode="tension_legs" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b5_rig_loop_v",
                startFrame: g4[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_v01_offshore_rig_v.mp4"
                    imageSrc="media/ep31/broll_v01_offshore_rig_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="TENSION LEGS"
                      value="18,000 t"
                      sublabel="UPWARD BUOYANCY LOCKS STEEL RIGID"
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
