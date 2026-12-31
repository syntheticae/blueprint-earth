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
import { buildShotGrid, getEp23Short } from "./ep23Data";
import { VenicePileRaftCad3D } from "./Ep23Cad3D";
import { AerobicVsAnaerobicDecaySim, AnaerobicPileBearingSim } from "./Ep23Sims";

const TRANS = 10;

export const Ep23Short1Vertical: React.FC = () => {
  const short = getEp23Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations from ep23_script.json (~19.3s, ~15.2s, ~12.8s, ~3.4s) -> 7+6+6+2 = 21 shots (1.7s..3.0s each, strictly <= 3.4s)
  const g0 = buildShotGrid(seqDur[0], 7);
  const g1 = buildShotGrid(seqDur[1], 6);
  const g2 = buildShotGrid(seqDur[2], 6);
  const g3 = buildShotGrid(seqDur[3], 2);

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
          { file: "audio/sfx/switch.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[3]), durationFrames: 32, volume: 0.13 },
          {
            file: "audio/sfx/caliper_click.wav",
            startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[2]),
            durationFrames: 30,
            volume: 0.12,
          },
          {
            file: "audio/sfx/hud_tick.wav",
            startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[5]),
            durationFrames: 30,
            volume: 0.13,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Paradox Hook — 24-Month Boat Posts vs 800-Year Submerged Palace Piles */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep23/broll_v04.mp4"
                    imageSrc="media/ep23/broll_v04_poster.jpg"
                    eyebrow="VENICE CANAL WOOD PARADOX"
                    headline="24 MO POSTS VS 800 YR PALACES"
                    forceLabel=""
                    targetX={540}
                    targetY={920}
                    counterFrom="24 MO"
                    counterTo="800 YR"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        {/* Left: Open oxygenated canal mooring post bored by shipworms */}
                        <circle cx={245} cy={225} r={116} fill="rgba(217,30,54,0.28)" stroke="#FFFFFF" strokeWidth={4} />
                        <circle cx={215} cy={195} r={20} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2} />
                        <circle cx={275} cy={230} r={24} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2} />
                        <circle cx={230} cy={268} r={18} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2} />
                        <text x={245} y={372} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">
                          OPEN: O2 &gt; 6 mg/L
                        </text>

                        {/* Center anoxic boundary divider */}
                        <line x1={410} y1={105} x2={410} y2={380} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />

                        {/* Right: Sealed anoxic mud foundation pile intact */}
                        <circle cx={575} cy={225} r={116} fill="rgba(20,86,166,0.68)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <circle cx={575} cy={225} r={74} fill="none" stroke="rgba(245,200,75,0.65)" strokeWidth={2.5} />
                        <circle cx={575} cy={225} r={34} fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth={2} />
                        <text x={575} y={372} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.brass}>
                          MUD: O2 &lt; 0.2 mg/L
                        </text>

                        <text x={410} y={442} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                          OXYGEN DECIDES DECAY
                        </text>
                        <text x={410} y={484} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#FFFFFF">
                          SAME LAGOON · OPPOSITE FATE
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_salute_lagoon_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v02.mp4"
                    imageSrc="media/ep23/broll_v02_poster.jpg"
                    fieldStamp="VENICE LAGOON • SANTA MARIA DELLA SALUTE"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_b1_canal_shipworm_v",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v01.mp4"
                    imageSrc="media/ep23/broll_v01_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="SUNLIT CANAL WATERLINE"
                      value="18–24 MONTHS"
                      sublabel="MARINE SHIPWORMS CHEW POSTS HOLLOW"
                      position="top-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_oxygen_wall_sim_v",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-S1A"
                    eyebrow="OPEN CANAL VS BURIED SILT"
                    headline="INCHES APART · TWO WORLDS"
                    tone="deep-lab"
                    vertical
                  >
                    <AerobicVsAnaerobicDecaySim mode="oxygen_wall" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b1_submerged_mud_v",
                startFrame: g0[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v03.mp4"
                    imageSrc="media/ep23/broll_v03_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="UNDER STONE PALACES"
                      value="10 MILLION LOGS"
                      sublabel="ALDER & OAK PACKED IN ANOXIC MUD"
                      position="top-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_piles_plate_v",
                startFrame: g0[5],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep23/plate_02_submerged_piles.jpg"
                    fieldStamp="PACKED ALDER & OAK • CENTURIES OF LOAD"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_b1_pile_raft_cad3d_v",
                startFrame: g0[6],
                cutAccent: "punch",
                render: () => (
                  <VenicePileRaftCad3D
                    drawingNumber="CAD 23-S1A"
                    eyebrow="3D FOUNDATION CUTAWAY"
                    title="SUBMERGED TIMBER PILE RAFT"
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Myth Bust — Tour Guide Petrified Stone Myth vs CNR Lab −90% Dry Strength */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_petrified_myth_versus_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE PETRIFIED WOOD MYTH"
                    headline="LAB CORES BROKE THE LEGEND"
                    drawingNumber="CMP 23-S1A"
                    tone="lit-drafting"
                    vertical
                    cutoutSrc="media/ep23/cutout_02_shipworm_wood_specimen.png"
                    leftCard={{
                      eyebrow: "GUIDEBOOK MYTH",
                      title: "PETRIFIED STONE",
                      statBadge: "DEBUNKED",
                      accent: "crimson",
                      debunked: { startFrame: 6, durationFrames: 12 },
                      body: "Canal guides claim salty minerals turned buried Venetian logs into solid rock.",
                    }}
                    rightCard={{
                      eyebrow: "CNR LAB CORES",
                      title: "−90% DRY STRENGTH",
                      statBadge: "1/3 WOOD DENSITY",
                      accent: "brass",
                      body: "Italy's National Research Council found slow anaerobic bacteria ate the cellulose anyway.",
                    }}
                  />
                ),
              },
              {
                id: "s1_b2_oxygen_wall_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-S1B"
                    eyebrow="ANOXIC DECAY REALITY"
                    headline="NO OXYGEN · STILL BACTERIA"
                    tone="deep-lab"
                    vertical
                  >
                    <AerobicVsAnaerobicDecaySim mode="oxygen_wall" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_submerged_mud_broll_v",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v03.mp4"
                    imageSrc="media/ep23/broll_v03_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="CNR LAB CORE AUDIT"
                      value="−90% STRENGTH"
                      sublabel="CELLULOSE WALLS SLOWLY HOLLOWED"
                      position="top-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={64}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b2_splitflap_90pct_v",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 23-S1A"
                    eyebrow="500 YEARS OF ANOXIC BACTERIA"
                    headline="DRY WOOD STRENGTH COLLAPSES"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 36, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="DRY STRENGTH REMAINING"
                        fromValue="100%"
                        toValue="−90%"
                        flipFrame={10}
                        accent="crimson"
                        width={720}
                        fontSize={84}
                      />
                      <Img
                        src={staticFile("media/ep23/cutout_02_shipworm_wood_specimen.png")}
                        style={{ width: 310, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_piles_plate_v",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep23/plate_02_submerged_piles.jpg"
                    fieldStamp="NOT ROCK • SPONGY CELLULOSE SHELLS"
                    preset="dolly-out"
                    seed="s1-b2-plate"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_b2_pile_raft_cad3d_v",
                startFrame: g1[5],
                cutAccent: "punch",
                render: () => (
                  <VenicePileRaftCad3D
                    drawingNumber="CAD 23-S1B"
                    eyebrow="SEALED BENEATH LARCH RAFT"
                    title="SUBMERGED TIMBER PILE RAFT"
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

        {/* BEAT 03: Mechanism — Mud Locks Out O2 + Incompressible Water Acts as Hydraulic Pillar */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_water_skeleton_sim_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-S1C"
                    eyebrow="INCOMPRESSIBLE WATER CORE"
                    headline="WATER CARRIES THE PALACE LOAD"
                    tone="deep-lab"
                    vertical
                  >
                    <AerobicVsAnaerobicDecaySim mode="water_skeleton" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_canal_o2_broll_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v01.mp4"
                    imageSrc="media/ep23/broll_v01_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="SEALED ANOXIC MUD"
                      value="O2 < 0.2 mg/L"
                      sublabel="MUD LOCKS OXYGEN OUT PERMANENTLY"
                      position="top-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={54}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_h2o_vs_air_compare_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="HYDRAULIC CELL PHYSICS"
                    headline="WET PILLAR VS AIR COLLAPSE"
                    drawingNumber="CMP 23-S1B"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center", width: "100%" }}>
                      <BlueprintSpecCard
                        eyebrow="SEALED IN WET SILT"
                        title="TRAPPED H2O CELL"
                        statBadge="INCOMPRESSIBLE"
                        accent="brass"
                        width={760}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 20, color: V10_COLORS.line, lineHeight: 1.3 }}>
                          Pressurized lagoon water fills every hollowed wood cell and holds full load.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep23/cutout_01_alder_pile_specimen.png")}
                        style={{ width: 205, height: 165, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="IF DRAINED DRY"
                        title="EXPOSED TO AIR"
                        statBadge="CRUMBLES FLAT"
                        accent="crimson"
                        debunked={{ startFrame: 12, durationFrames: 10 }}
                        width={760}
                        revealStartFrame={8}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 20, color: V10_COLORS.line, lineHeight: 1.3 }}>
                          Hollow bacterial shells shrink and crush once trapped water evaporates.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b3_friction_compaction_sim_v",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-S1D"
                    eyebrow="STEADY CONFINED PRESSURE"
                    headline="PACKED SILT LOCKS EVERY LOG"
                    tone="cyanotype"
                    vertical
                  >
                    <AnaerobicPileBearingSim mode="friction_compaction" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_mud_pressure_broll_v",
                startFrame: g2[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v03.mp4"
                    imageSrc="media/ep23/broll_v03_poster.jpg"
                    fieldStamp="STEADY PRESSURE KEEPS LOGS SWOLLEN"
                    loopVideo={false}
                    startFromSec={2.4}
                    vertical
                  />
                ),
              },
              {
                id: "s1_b3_splitflap_hydraulic_v",
                startFrame: g2[5],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 23-S1B"
                    eyebrow="TRAPPED WATER SKELETON"
                    headline="EVERY LOG ACTS AS A PILLAR"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 36, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="WATER-FILLED TIMBER STATE"
                        fromValue="HOLLOW"
                        toValue="HYDRAULIC"
                        flipFrame={10}
                        accent="brass"
                        width={720}
                        fontSize={80}
                      />
                      <Img
                        src={staticFile("media/ep23/cutout_01_alder_pile_specimen.png")}
                        style={{ width: 290, height: 250, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Seamless Loop Turn — Open Canal Water Hands Shipworms Oxygen on a Platter */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_open_canal_o2_v",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v04.mp4"
                    imageSrc="media/ep23/broll_v04_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="OXYGENATED SURFACE WATER"
                      value="OPEN CANAL O2 > 6 mg/L"
                      sublabel="HANDS SHIPWORMS OXYGEN ON A PLATTER"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={44}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b4_loop_lagoon_v",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v02.mp4"
                    imageSrc="media/ep23/broll_v02_poster.jpg"
                    fieldStamp="MUD SAVES WOOD · AIR DESTROYS IT..."
                    loopVideo={false}
                    startFromSec={1.8}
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
