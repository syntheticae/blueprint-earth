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
import { AnaerobicPileBearingSim, RialtoArchThrustSim } from "./Ep23Sims";

const TRANS = 10;

export const Ep23Short2Vertical: React.FC = () => {
  const short = getEp23Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations from ep23_script.json (~16.2s, ~15.2s, ~15.9s, ~4.1s) -> 6+6+6+2 = 20 shots (2.0s..3.0s each, strictly <= 3.4s)
  const g0 = buildShotGrid(seqDur[0], 6);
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
          { file: "audio/sfx/metal_clank.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[2]), durationFrames: 32, volume: 0.13 },
          {
            file: "audio/sfx/caliper_click.wav",
            startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[2]),
            durationFrames: 30,
            volume: 0.12,
          },
          {
            file: "audio/sfx/hud_tick.wav",
            startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[0]),
            durationFrames: 30,
            volume: 0.13,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Paradox Hook — 1591 Rialto Flat Stone Arch Built Over Soft Lagoon Mud */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep23/broll_v01.mp4"
                    imageSrc="media/ep23/broll_v01_poster.jpg"
                    eyebrow="GRAND CANAL · 1591 ARCH GAMBLE"
                    headline="1591 RIALTO MUD GAMBLE"
                    forceLabel=""
                    targetX={540}
                    targetY={920}
                    stickerSrc="media/ep23/cutout_01_alder_pile_specimen.png"
                    metricBadge={{ from: "2 COLLAPSES", to: "435+ YR", label: "SINGLE 28 m STONE ARCH" }}
                    startFromSec={1.8}
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        {/* Single 28 m flat stone arch */}
                        <path
                          d="M 130 296 Q 410 120 690 296 L 690 236 Q 410 64 130 236 Z"
                          fill="rgba(20,86,166,0.68)"
                          stroke="#FFFFFF"
                          strokeWidth={4}
                        />
                        {/* Diagonal outward thrust vectors */}
                        <line x1={325} y1={178} x2={148} y2={288} stroke={V10_COLORS.crimsonPillBg} strokeWidth={7} strokeLinecap="round" />
                        <line x1={495} y1={178} x2={672} y2={288} stroke={V10_COLORS.crimsonPillBg} strokeWidth={7} strokeLinecap="round" />
                        {/* Stepped timber abutment footings on east & west banks */}
                        {[0, 1, 2].map((t) => (
                          <g key={t}>
                            <rect
                              x={82 + t * 38}
                              y={308 + t * 18}
                              width={32}
                              height={76 - t * 14}
                              fill="rgba(245,200,75,0.48)"
                              stroke={V10_COLORS.brass}
                              strokeWidth={2.5}
                            />
                            <rect
                              x={706 - t * 38}
                              y={308 + t * 18}
                              width={32}
                              height={76 - t * 14}
                              fill="rgba(245,200,75,0.48)"
                              stroke={V10_COLORS.brass}
                              strokeWidth={2.5}
                            />
                          </g>
                        ))}
                        <text x={410} y={444} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={V10_COLORS.brass}>
                          12,000 STEPPED ELM LOGS
                        </text>
                        <text x={410} y={486} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#FFFFFF">
                          28 m FLAT ARCH OVER SOFT SILT
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_rialto_daylight_plate_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep23/plate_03_rialto_arch_daylight.jpg"
                    fieldStamp="RIALTO BRIDGE • BUILT 1588–1591 ON TIMBER"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_b1_collapse_versus_v",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="GRAND CANAL BRIDGE HISTORY"
                    headline="TWO WOOD BRIDGES FAILED HERE"
                    drawingNumber="CMP 23-S2A"
                    tone="lit-drafting"
                    vertical
                    cutoutSrc="media/ep23/cutout_01_alder_pile_specimen.png"
                    leftCard={{
                      eyebrow: "PRIOR SPANS",
                      title: "1444 & 1524 WOOD BRIDGES COLLAPSED",
                      statBadge: "FAILED TWICE",
                      accent: "crimson",
                      debunked: { startFrame: 6, durationFrames: 12 },
                      body: "Earlier wooden Rialto spans buckled under crowds and canal scour.",
                    }}
                    rightCard={{
                      eyebrow: "DA PONTE'S BET",
                      title: "1591 SINGLE 28 m STONE ARCH",
                      statBadge: "48 m TOTAL SPAN",
                      accent: "brass",
                      body: "Rival architects swore the bold stone arch would slide straight into lagoon mud.",
                    }}
                  />
                ),
              },
              {
                id: "s2_b1_lagoon_mud_broll_v",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v02.mp4"
                    imageSrc="media/ep23/broll_v02_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="RIVAL ARCHITECT WARNING"
                      value="OPENING-DAY COLLAPSE?"
                      sublabel="SOFT LAGOON MUD · ZERO BEDROCK"
                      position="top-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={66}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b1_mud_banks_broll_v",
                startFrame: g0[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v03.mp4"
                    imageSrc="media/ep23/broll_v03_poster.jpg"
                    fieldStamp="SOFT HOLOCENE SILT ALONG BOTH BANKS"
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
                  />
                ),
              },
              {
                id: "s2_b1_arch_risk_sim_v",
                startFrame: g0[5],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-S2A"
                    eyebrow="THE 1588 ENGINEERING BET"
                    headline="WHY RIVALS FEARED THIS ARCH"
                    tone="deep-lab"
                    vertical
                  >
                    <RialtoArchThrustSim mode="vertical_shear" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Thrust Problem — Flat 28 m Arch Kicks Outward Sideways & Snaps Vertical Posts */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_vertical_shear_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-S2B"
                    eyebrow="HORIZONTAL ARCH MECHANICS"
                    headline="FLAT ARCH KICKS SIDEWAYS"
                    tone="deep-lab"
                    vertical
                  >
                    <RialtoArchThrustSim mode="vertical_shear" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_thrust_broll_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v02.mp4"
                    imageSrc="media/ep23/broll_v02_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={2.4}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="LATERAL BRIDGE LOAD"
                      value="OUTWARD STONE THRUST"
                      sublabel="SHOVES MUDDY CANAL BANKS APART"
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
                id: "s2_b2_splitflap_28m_v",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 23-S2A"
                    eyebrow="SHALLOW STONE GEOMETRY"
                    headline="28 m SINGLE ARCH SPAN"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 36, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="UNSUPPORTED CANAL SPAN"
                        fromValue="0 m"
                        toValue="28 m"
                        flipFrame={10}
                        accent="crimson"
                        width={720}
                        fontSize={84}
                      />
                      <Img
                        src={staticFile("media/ep23/cutout_01_alder_pile_specimen.png")}
                        style={{ width: 290, height: 250, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_mud_ice_broll_v",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v03.mp4"
                    imageSrc="media/ep23/broll_v03_poster.jpg"
                    fieldStamp="BANKS SLIDE LIKE BOOKENDS ON SLICK ICE"
                    loopVideo={false}
                    startFromSec={2.4}
                    vertical
                  />
                ),
              },
              {
                id: "s2_b2_shear_snap_sim_v",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-S2C"
                    eyebrow="NAIVE FLAT FOOTING"
                    headline="SINGLE ROW BENDS & SNAPS"
                    tone="cyanotype"
                    vertical
                  >
                    <RialtoArchThrustSim mode="vertical_shear" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_wood_shear_broll_v",
                startFrame: g1[5],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v04.mp4"
                    imageSrc="media/ep23/broll_v04_poster.jpg"
                    fieldStamp="SIDEWAYS THRUST SNAPS UNSUPPORTED POSTS"
                    loopVideo={false}
                    startFromSec={1.8}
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

        {/* BEAT 03: Angled Fix — 12,000 Stepped Elm Logs + Larch Rafts + Tilted Stone Base */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_stepped_angled_sim_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-S2D"
                    eyebrow="DA PONTE'S 1591 SOLUTION"
                    headline="RISING STEPPED TIMBER TIERS"
                    tone="deep-lab"
                    vertical
                  >
                    <RialtoArchThrustSim mode="stepped_angled" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_elm_logs_broll_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v04.mp4"
                    imageSrc="media/ep23/broll_v04_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={2.4}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="HAMMERED INTO BOTH BANKS"
                      value="12,000 ELM LOGS"
                      sublabel="CAPPED WITH THICK LARCH RAFTS"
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
                id: "s2_b3_raft_cad3d_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <VenicePileRaftCad3D
                    drawingNumber="CAD 23-S2A"
                    eyebrow="3D TIMBER ABUTMENT STACK"
                    title="STEPPED LARCH RAFT & ELM PILES"
                    vertical
                  />
                ),
              },
              {
                id: "s2_b3_stepped_vs_flat_compare_v",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="RIALTO ABUTMENT DESIGN"
                    headline="STEPPED LOCK VS FLAT ROW"
                    drawingNumber="CMP 23-S2B"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center", width: "100%" }}>
                      <BlueprintSpecCard
                        eyebrow="DA PONTE'S 1591 GAMBLE"
                        title="6,000 EAST + 6,000 WEST"
                        statBadge="12,000 ELM PILES"
                        accent="brass"
                        width={760}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 20, color: V10_COLORS.line, lineHeight: 1.3 }}>
                          Rising stepped tiers plus tilted stone courses wedge diagonal thrust into silt.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep23/cutout_01_alder_pile_specimen.png")}
                        style={{ width: 205, height: 165, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="NAIVE FOOTING"
                        title="SINGLE FLAT ROW"
                        statBadge="SHEARS APART"
                        accent="crimson"
                        debunked={{ startFrame: 12, durationFrames: 10 }}
                        width={760}
                        revealStartFrame={8}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 20, color: V10_COLORS.line, lineHeight: 1.3 }}>
                          Horizontal stone kick bends unbraced vertical posts straight into the canal.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b3_compaction_sim_v",
                startFrame: g2[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-S2E"
                    eyebrow="DIAGONAL THRUST WEDGES IN"
                    headline="COMPACTED SILT GRIPS EVERY LOG"
                    tone="cyanotype"
                    vertical
                  >
                    <AnaerobicPileBearingSim mode="friction_compaction" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_submerged_piles_plate_v",
                startFrame: g2[5],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep23/plate_02_submerged_piles.jpg"
                    fieldStamp="THRUST LOCKED INTO COMPACTED SILT"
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

        {/* BEAT 04: Seamless Loop Turn — Buried Timber Staircase Still Holds Both Banks Firm */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_435yr_broll_v",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_v01.mp4"
                    imageSrc="media/ep23/broll_v01_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={2.4}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="ANTONIO DA PONTE · 1591"
                      value="435+ YEARS STANDING"
                      sublabel="BURIED TIMBER STAIRCASE HOLDS FIRM"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={54}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_stepped_loop_sim_v",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-S2F"
                    eyebrow="ZERO COLLAPSE SINCE 1591"
                    headline="STEPPED TIMBER HOLDS BOTH BANKS"
                    tone="deep-lab"
                    vertical
                  >
                    <RialtoArchThrustSim mode="stepped_angled" vertical />
                  </BlueprintMechanismBeat>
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
