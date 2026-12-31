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
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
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
import { buildShotGrid, getEp28Short } from "./ep28Data";
import { SubmarinePressureHullCad3D } from "./Ep28Cad3D";
import { DoubleRaftAcousticSim } from "./Ep28Sims";

const TRANS = 10;

const vBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.35,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep28Short2Vertical: React.FC = () => {
  const short = getEp28Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats [5.00, 9.90, 8.83, 13.80, 11.17] -> 2+3+3+5+4 = 17 shots (ALL <= 3.30s <= 3.6s; 0 adjacent repeats; 100% portrait B-roll!)
  const g0 = buildShotGrid(seqDur[0], 2);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 3);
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
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/metal_clank.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/sonar_ping.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] - TRANS * 4 + g4[1]), durationFrames: 32, volume: 0.11 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (hook): 100-Ton Navy Turbine Floats Detached Inside the Hull */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep28/broll_v03_sub_patrol_v.mp4"
                    imageSrc="media/ep28/broll_v03_sub_patrol_v_poster.jpg"
                    eyebrow="100-TON NAVY TURBINE"
                    headline="ENGINES FLOAT OFF HULL"
                    forceLabel=""
                    targetX={480}
                    targetY={900}
                    counterFrom="130 dB"
                    counterTo="95 dB"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={64} y={135} width={300} height={235} rx={12} fill="rgba(217,30,54,0.36)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={214} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
                          130 dB
                        </text>
                        <text x={214} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          BOLTED STEEL DRUM
                        </text>

                        <line x1={404} y1={115} x2={404} y2={392} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />

                        <rect x={442} y={135} width={304} height={235} rx={12} fill="rgba(20,86,166,0.84)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={594} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                          95 dB
                        </text>
                        <text x={594} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          FLOATING RUBBER RAFT
                        </text>

                        <text x={404} y={462} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          −35 dB ACOUSTIC DECOUPLING
                        </text>
                        <text x={404} y={506} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">
                          QUIETER THAN 100 dB OCEAN WAVES
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_cnc_ring_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_v04_cnc_ring_v.mp4"
                    imageSrc="media/ep28/broll_v04_cnc_ring_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="FLOATING ENGINE ROOM"
                      value="100 TONS"
                      sublabel="DETACHED FROM OUTER STEEL SHELL"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={62}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (drum_effect): Bolted Turbine Rings Hull Like Underwater Bell */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_rigid_drum_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RIGID BOLT TRAP"
                    headline="THE HULL RINGS LIKE AN UNDERWATER BELL"
                    drawingNumber="S2-01"
                    tone="deep-lab"
                    vertical
                  >
                    <DoubleRaftAcousticSim mode="rigid_drum" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_valve_steel_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_v06_valve_steel_v.mp4"
                    imageSrc="media/ep28/broll_v06_valve_steel_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="DIRECT METAL CONTACT"
                      value="130 dB"
                      sublabel="TURBINE HUM BROADCASTS INTO SEA"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={74}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_bell_flap_v",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="CURVED STEEL RADIATOR"
                    headline="60 Hz TURBINES SHAKE THE ENTIRE SHELL"
                    drawingNumber="S2-02"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="60 Hz HUM"
                        toValue="130 dB"
                        label="UNISOLATED NOISE ABOVE 100 dB SEA FLOOR"
                        accent="crimson"
                        flipFrame={4}
                        flipDuration={16}
                        width={560}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep28/cutout_03_hull_ring.png")}
                        style={{ width: 250, height: 250, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (naive_fail): Cranking Bolts Tighter Makes Acoustic Leak Worse */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_bolts_vs_raft_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHY TIGHTER BOLTS BACKFIRE"
                    headline="STIFF BRACKETS LEAK SOUND FASTER"
                    drawingNumber="S2-03"
                    tone="lit-drafting"
                    cutoutSrc="media/ep28/cutout_01_elastomer_mount.png"
                    connectorLabel="VS"
                    vertical
                    leftCard={{
                      eyebrow: "TIGHTER BOLTS",
                      title: "VIBRATION HIGHWAY",
                      statBadge: "130 dB",
                      accent: "crimson",
                      debunked: true,
                      body: "Rigid mounts broadcast turbine rumble to enemy hydrophones.",
                    }}
                    rightCard={{
                      eyebrow: "RUBBER SPRINGS",
                      title: "FLOATING CRADLE",
                      statBadge: "95 dB",
                      accent: "brass",
                      body: "Elastomer pads absorb vibration before it hits hull steel.",
                    }}
                  />
                ),
              },
              {
                id: "s2_b3_ocean_waves_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_v01_ocean_waves_v.mp4"
                    imageSrc="media/ep28/broll_v01_ocean_waves_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="OPEN-OCEAN HYDROPHONES"
                      value="1,500 m/s"
                      sublabel="SOUND RACES ACROSS ENTIRE BASINS"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={72}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_shortcircuit_cards_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ACOUSTIC SHORT-CIRCUIT"
                    headline="ZERO RIGID BRIDGES ALLOWED"
                    drawingNumber="S2-04"
                    tone="deep-lab"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="RIGID BRACKET"
                      title="STEEL-TO-STEEL PATH"
                      statBadge="FAILS"
                      accent="crimson"
                      debunked
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep28/cutout_03_hull_ring.png")} style={{ width: 114, height: 114, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Cranking anchor bolts tighter couples rumble straight into water.</p>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="AIR & RUBBER GAP"
                      title="DECOUPLED ENGINE ROOM"
                      statBadge="-35 dB"
                      accent="brass"
                      revealStartFrame={5}
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep28/cutout_01_elastomer_mount.png")} style={{ width: 120, height: 100, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Heavy machinery rests detached inside a floating steel cradle.</p>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (double_raft): 3D CAD + Elastomer Springs + Flexible Metal Bellows */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_raft_cad3d_v",
                startFrame: g3[0],
                render: () => <SubmarinePressureHullCad3D vertical focus="raft" />,
              },
              {
                id: "s2_b4_cnc_ring_v2",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_v04_cnc_ring_v.mp4"
                    imageSrc="media/ep28/broll_v04_cnc_ring_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.5}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="DOUBLE-RAFT CRADLE"
                      value="SUSPENDED"
                      sublabel="TURBINES, GEARS & PUMPS FLOAT FREE"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_floating_sim_v",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="VULCANIZED RUBBER MOUNTS"
                    headline="VIBRATION DIES BEFORE OUTER STEEL"
                    drawingNumber="S2-05"
                    tone="cyanotype"
                    vertical
                  >
                    <DoubleRaftAcousticSim mode="floating_raft" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_valve_bellows_v2",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_v06_valve_steel_v.mp4"
                    imageSrc="media/ep28/broll_v06_valve_steel_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.5}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="FLEXIBLE PIPE BRIDGE"
                      value="BELLOWS"
                      sublabel="CARRY STEAM ACROSS FLOATING GAP"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_raft_parts_v",
                startFrame: g3[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="TWO-PART ACOUSTIC BREAK"
                    headline="ELASTOMER SPRINGS + METAL BELLOWS"
                    drawingNumber="S2-06"
                    tone="lit-drafting"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="LOAD BEARING"
                      title="VULCANIZED RUBBER"
                      statBadge="-35 dB"
                      accent="brass"
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep28/cutout_01_elastomer_mount.png")} style={{ width: 120, height: 100, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Heavy rubber springs cradle 100-ton turbines off the hull.</p>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="FLUID PIPING"
                      title="CORRUGATED BELLOWS"
                      statBadge="FLEXIBLE"
                      accent="brass"
                      revealStartFrame={5}
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep28/cutout_03_hull_ring.png")} style={{ width: 114, height: 114, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Flexible steel hoses preserve silence across every connection.</p>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (tiles_close): -35 dB Raft + -15 dB Anechoic Tiles -> Seamless Loop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_db_drop_flap_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="COMBINED ACOUSTIC DROP"
                    headline="DROPPING BELOW THE 100 dB SEA FLOOR"
                    drawingNumber="S2-07"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="130 dB"
                        toValue="95 dB"
                        label="−35 dB RAFT ISOLATION BEFORE SEAWATER"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={16}
                        width={560}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep28/cutout_01_elastomer_mount.png")}
                        style={{ width: 270, height: 220, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b5_tiles_plate_v",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep28/plate_03_anechoic_tiles.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="OUTER RUBBER CLADDING"
                      value="-15 dB"
                      sublabel="PERFORATED TILES ABSORB SONAR PINGS"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b5_source_card_v",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="SUBMARINE ACOUSTIC ARCHITECTURE"
                    dateLabel="DOUBLE-RAFT + ANECHOIC TILES"
                    headline="SUB-AMBIENT STEALTH BUDGET"
                    quoteLines={[
                      "Double-raft rubber springs drop hull rumble by 35 dB,",
                      "while perforated outer tiles cut active sonar echoes by 15 dB.",
                    ]}
                    highlightPhrase="drop hull rumble by 35 dB"
                    citation="95 dB SIGNATURE < 100 dB OCEAN FLOOR"
                    pointerLabel="−35 dB + −15 dB"
                    companionStickerSrc="media/ep28/cutout_01_elastomer_mount.png"
                    vertical
                  />
                ),
              },
              {
                id: "s2_b5_loop_sub_v",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep28/plate_01_sub_surface.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="QUIETER THAN WAVES"
                      value="95 dB"
                      sublabel="FLOATING ENGINE · ZERO RIGID BOLTS"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={68}
                      vertical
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
