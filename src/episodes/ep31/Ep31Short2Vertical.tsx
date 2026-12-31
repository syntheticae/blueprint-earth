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
import { AzimuthThrusterCad3D } from "./Ep31Cad3D";
import { DpThrusterAcousticSim, TendonResonanceWallSim } from "./Ep31Sims";

const TRANS = 10;

export const Ep31Short2Vertical: React.FC = () => {
  const short = getEp31Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 2+4+4+5+4 = 19 shots (ALL <= 3.3s <= 3.6s; 100% native 1080x1920 portrait B-roll; 0 adjacent clip repeats)
  const g0 = buildShotGrid(seqDur[0], 2);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 5);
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
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — Never Drop Your Anchor in 3 km of Gulf Water */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep31/broll_v05_vessel_hull_v.mp4"
                    imageSrc="media/ep31/broll_v05_vessel_hull_v_poster.jpg"
                    eyebrow="3,000 m DEEP · ZERO ANCHORS"
                    headline="CHAINS SNAP AT 3 km."
                    forceLabel=""
                    targetX={460}
                    targetY={900}
                    counterFrom="3,000 m"
                    counterTo="0 CHAINS"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={54} y={135} width={300} height={235} rx={12} fill="rgba(217,30,54,0.42)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={204} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
                          STEEL CHAINS
                        </text>
                        <text x={204} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          DRAG + SNAP CLEAN
                        </text>
                        <line x1={396} y1={115} x2={396} y2={392} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />
                        <rect x={436} y={135} width={304} height={235} rx={12} fill="rgba(20,86,166,0.88)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={588} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          8× THRUSTERS
                        </text>
                        <text x={588} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          40 MW · ±1.5 m HOLD
                        </text>
                        <text x={396} y={462} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.brass}>
                          4.0 s ACOUSTIC SEABED LOCK
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_ocean_v",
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
                      eyebrow="ULTRA-DEEPWATER"
                      value="3,000 m"
                      sublabel="7× EMPIRE STATE BUILDINGS DEEP"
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

        {/* BEAT 02: Why Miles-Long Steel Anchor Chains Drag & Snap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_resonance_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="3 km MOORING WALL" headline="PHYSICAL TETHERS HIT HARD LIMITS" drawingNumber="BPE-31-S2A" vertical>
                    <TendonResonanceWallSim vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_cranes_v",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_v06_shipyard_cranes_v.mp4"
                    imageSrc="media/ep31/broll_v06_shipyard_cranes_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="MILES OF IRON"
                      value="CHAIN DRAG"
                      sublabel="PULLS HULL BUOYANCY DOWN UNDER LOAD"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_versus_v",
                startFrame: g1[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="DEEPWATER SWITCH"
                    headline="STEEL CHAINS vs ACTIVE DP3 THRUST"
                    drawingNumber="BPE-31-S2B"
                    vertical
                    rightRevealStartFrame={5}
                    leftCard={{
                      eyebrow: "MOORING CHAINS",
                      title: "MILES OF WEIGHT",
                      statBadge: "SNAPS IN STORMS",
                      debunked: true,
                      accent: "crimson",
                      body: "Dead iron weight drags vessel buoyancy down until dynamic storm loads snap links.",
                    }}
                    rightCard={{
                      eyebrow: "DP3 HOVERING",
                      title: "ZERO ANCHORS",
                      statBadge: "±1.5 m LOCK",
                      accent: "brass",
                      body: "Seabed acoustic beacons + eight 360° thrusters hold 60,000 t steady over open abyss.",
                    }}
                    cutoutSrc="media/ep31/cutout_azimuth_thruster.png"
                    cutoutWidth={260}
                    cutoutHeight={240}
                  />
                ),
              },
              {
                id: "s2_b2_weld_v",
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
                      eyebrow="3,000 m RULE"
                      value="0 ANCHORS"
                      sublabel="DITCH PHYSICAL MOORING COMPLETELY"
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

        {/* BEAT 03: Subsea Acoustic Beacons (4-Second Sound Round Trip!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_seabed_v",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_v03_deep_seabed_v.mp4"
                    imageSrc="media/ep31/broll_v03_deep_seabed_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SEABED TRANSPONDERS"
                      value="1,500 m/s"
                      sublabel="SOUND PULSES THROUGH BLACK WATER"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_dp_sim_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="SUBSEA ACOUSTIC LOOP" headline="6 km SOUND TRIP = 4.0 SECONDS" drawingNumber="BPE-31-S2C" vertical>
                    <DpThrusterAcousticSim vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_rig_v",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_v01_offshore_rig_v.mp4"
                    imageSrc="media/ep31/broll_v01_offshore_rig_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BRIDGE COMPUTERS"
                      value="4.0 s PING"
                      sublabel="SPOTS TINY DRIFT BEFORE CREWS FEEL IT"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_splitflap_ping_v",
                startFrame: g2[3],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="ACOUSTIC TIMING MATH" headline="PINNING A 0.5 m SEABED WELLHEAD" drawingNumber="BPE-31-S2D" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep31/cutout_azimuth_thruster.png")} style={{ width: 280, height: 280, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      <BlueprintSplitFlap label="ROUND TRIP (6 km)" fromValue="0.0 s" toValue="4.0 s" accent="brass" flipFrame={4} width={640} fontSize={54} />
                      <BlueprintSplitFlap label="WATER DEPTH" fromValue="0,000 m" toValue="3,000 m" accent="crimson" flipFrame={8} width={640} fontSize={54} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: 8x Shrouded 360° Underwater Azimuth Thrusters (40 MW) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_cad_thruster_v",
                startFrame: g3[0],
                render: () => <AzimuthThrusterCad3D vertical />,
              },
              {
                id: "s2_b4_hull_reprise_v",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_v05_vessel_hull_v.mp4"
                    imageSrc="media/ep31/broll_v05_vessel_hull_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="AZIMUTH PODS"
                      value="8× 360°"
                      sublabel="SHROUDED NOZZLES VECTOR IN ANY ANGLE"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_splitflap_mw_v",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="FLIGHT-GRADE CONTROL" headline="40 MW FIGHTS GALES &amp; LOOP CURRENTS" drawingNumber="BPE-31-S2E" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep31/cutout_azimuth_thruster.png")} style={{ width: 280, height: 280, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      <BlueprintSplitFlap label="GENERATOR POWER" fromValue="00 MW" toValue="40 MW" accent="brass" flipFrame={4} width={640} fontSize={54} />
                      <BlueprintSplitFlap label="FLOATING MASS" fromValue="00,000 t" toValue="60,000 t" accent="crimson" flipFrame={8} width={640} fontSize={54} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_ocean_reprise_v",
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
                      eyebrow="STATION HOLD"
                      value="±1.5 m"
                      sublabel="DEAD STEADY OVER 3,000 m OF WATER"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_dp_sim_hold_v",
                startFrame: g3[4],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="VECTORED PROPULSION" headline="8 PODS COUNTER 3-KNOT CURRENTS" drawingNumber="BPE-31-S2E2" vertical>
                    <DpThrusterAcousticSim vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Pure Computer-Guided Thrust & Seamless Loop Bridge */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_dp_sim_loop_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="ZERO ANCHORS · ZERO STILTS" headline="ACTIVE THRUST REPLACES STEEL CHAINS" drawingNumber="BPE-31-S2F" vertical>
                    <DpThrusterAcousticSim vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b5_cranes_reprise_v",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_v06_shipyard_cranes_v.mp4"
                    imageSrc="media/ep31/broll_v06_shipyard_cranes_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="DP3 REDUNDANCY"
                      value="FIREPROOF"
                      sublabel="SPLIT ENGINE ROOMS SURVIVE BLACKOUTS"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b5_cad_loop_v",
                startFrame: g4[2],
                render: () => <AzimuthThrusterCad3D vertical focus="shaft" />,
              },
              {
                id: "s2_b5_seabed_loop_v",
                startFrame: g4[3],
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
                      eyebrow="DEEPWATER RULE"
                      value="DP3 HOVER"
                      sublabel="THRUST BEATS ANCHOR CHAINS AT 3 km"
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
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
