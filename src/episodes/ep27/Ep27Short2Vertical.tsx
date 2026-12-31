import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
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
import { buildShotGrid, getEp27Short } from "./ep27Data";
import { LandfillGasWellTurbineCad3D } from "./Ep27Cad3D";
import { AnaerobicBioreactorPhaseSim, MethaneWellAndCapClosureSim } from "./Ep27Sims";

const TRANS = 10;

const vBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.35,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep27Short2Vertical: React.FC = () => {
  const short = getEp27Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 3 beats [21.27, 23.87, 5.63] -> 7+8+2 = 17 shots (~2.8-3.05s each, strictly <= 3.6s, 0 adjacent repeats!)
  const g0 = buildShotGrid(seqDur[0], 7);
  const g1 = buildShotGrid(seqDur[1], 8);
  const g2 = buildShotGrid(seqDur[2], 2);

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
          { file: "audio/sfx/sub_drop.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[4]), durationFrames: 32, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (hook): 15-Story Well Vacuum Fire Risk + 55°C 50% CH4 Bioreactor */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep27/broll_v04_smoldering_fire_v.mp4"
                    imageSrc="media/ep27/broll_v04_smoldering_fire_v_poster.jpg"
                    eyebrow="15-STORY METHANE WELL"
                    headline="THE VACUUM FIRE TRAP"
                    forceLabel=""
                    targetX={480}
                    targetY={900}
                    counterFrom="-5 kPa"
                    counterTo="> 65°C"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={68} y={135} width={296} height={235} rx={12} fill="rgba(20,86,166,0.82)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={216} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          -5 kPa
                        </text>
                        <text x={216} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          SAFE CH4 HARVEST
                        </text>

                        <line x1={404} y1={115} x2={404} y2={392} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />

                        <rect x={442} y={135} width={296} height={235} rx={12} fill="rgba(217,30,54,0.38)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={590} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
                          -15 kPa
                        </text>
                        <text x={590} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          {"SUCKS IN O2 -> FIRE"}
                        </text>

                        <text x={404} y={462} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={V10_COLORS.brass}>
                          PULL TOO HARD = 5-YEAR BURN
                        </text>
                        <text x={404} y={506} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">
                          55°C ANAEROBIC CORE IGNITES FAST
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_compactor_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_v01_landfill_compactor_v.mp4"
                    imageSrc="media/ep27/broll_v01_landfill_compactor_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="COMPACTED UNDER SOIL"
                      value="ZERO O2"
                      sublabel="BECOMES ANAEROBIC BIOREACTOR"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={74}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b1_temp_splitflap_v",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="MICROBIAL FERMENTATION"
                    headline="BURIED CORE HEATS TO 55°C"
                    drawingNumber="S2-01"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="20°C"
                        toValue="55°C"
                        label="ANAEROBIC CORE GENERATING 50% CH4"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={16}
                        width={560}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_wellhead.png")}
                        style={{ width: 200, height: 290, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b1_biogas_sim_v",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BIOCHEMICAL PHASES"
                    headline="50% EXPLOSIVE METHANE OUTPUT"
                    drawingNumber="S2-02"
                    tone="deep-lab"
                    vertical
                  >
                    <AnaerobicBioreactorPhaseSim mode="biogas_curves" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b1_power_grid_v",
                startFrame: g0[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_v05_power_grid_v.mp4"
                    imageSrc="media/ep27/broll_v05_power_grid_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="LANDFILL FUEL"
                      value="50% CH4"
                      sublabel="HARVESTED FOR GRID ELECTRICITY"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={74}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b1_gas_cards_v",
                startFrame: g0[5],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="INSIDE THE MOUND"
                    headline="WARM CORE + EXPLOSIVE METHANE"
                    drawingNumber="S2-03"
                    tone="lit-drafting"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="THERMAL STATE"
                      title="55°C FERMENTATION"
                      statBadge="ANAEROBIC"
                      accent="brass"
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep27/cutout_wellhead.png")} style={{ width: 92, height: 132, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Trapped microbes warm compacted waste for decades.</p>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="EXPLOSIVE HAZARD"
                      title="50% RAW METHANE"
                      statBadge="MIGRATES"
                      accent="crimson"
                      revealStartFrame={5}
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep27/cutout_perforated_pipe.png")} style={{ width: 120, height: 92, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Uncontrolled gas pushes laterally into basements.</p>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b1_pipe_v",
                startFrame: g0[6],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_v03_drainage_pipe_v.mp4"
                    imageSrc="media/ep27/broll_v03_drainage_pipe_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="GAS CONTAINMENT"
                      value="DEEP WELLS"
                      sublabel="PERFORATED SHAFTS + VACUUM HEADERS"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={74}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (mechanism): Deep Perforated Wells + Vacuum Tightrope + O2 Runaway Fire */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_cad3d_v",
                startFrame: g1[0],
                render: () => <LandfillGasWellTurbineCad3D vertical />,
              },
              {
                id: "s2_b2_tightrope_sim_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="VACUUM BALANCING ACT"
                    headline="THE -5 kPa SWEET SPOT"
                    drawingNumber="S2-04"
                    tone="deep-lab"
                    vertical
                  >
                    <MethaneWellAndCapClosureSim mode="vacuum_tightrope" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_versus_v",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="SUCTION TIGHTROPE"
                    headline="TOO WEAK VS TOO HARD"
                    drawingNumber="S2-05"
                    tone="lit-drafting"
                    cutoutSrc="media/ep27/cutout_wellhead.png"
                    connectorLabel="O2 RISK"
                    vertical
                    leftCard={{
                      eyebrow: "0 kPa · TOO GENTLE",
                      title: "METHANE ESCAPES",
                      statBadge: "LEAKS",
                      accent: "brass",
                      body: "Pressurized gas forces out through hillside cover cracks.",
                    }}
                    rightCard={{
                      eyebrow: "-15 kPa · TOO HARD",
                      title: "SUCKS OUTSIDE AIR",
                      statBadge: "FIRE",
                      accent: "crimson",
                      debunked: true,
                      body: "Fresh O2 triggers aerobic runaway fires inside hot waste.",
                    }}
                  />
                ),
              },
              {
                id: "s2_b2_fire_broll_v2",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_v04_smoldering_fire_v.mp4"
                    imageSrc="media/ep27/broll_v04_smoldering_fire_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.2}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="OXYGEN RUNAWAY"
                      value="> 65°C"
                      sublabel="SUBTERRANEAN SMOLDERING FIRE"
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
                id: "s2_b2_runaway_splitflap_v",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="AEROBIC RUNAWAY IGNITION"
                    headline="CHEWS LINERS & BURNS FOR YEARS"
                    drawingNumber="S2-06"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="55°C"
                        toValue="> 65°C"
                        label="SUBSURFACE FIRE THRESHOLD WITH O2"
                        accent="crimson"
                        flipFrame={4}
                        flipDuration={16}
                        width={560}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_wellhead.png")}
                        style={{ width: 200, height: 290, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b2_source_card_v",
                startFrame: g1[5],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="U.S. EPA LANDFILL GAS CONTROL STANDARD"
                    dateLabel="40 CFR PART 60 · NSPS WELLHEAD RULES"
                    headline="TEMPERATURE & OXYGEN CEILINGS"
                    quoteLines={[
                      "Each gas wellhead must maintain negative pressure while keeping",
                      "core temperature below 55–65°C and oxygen intrusion minimal.",
                    ]}
                    highlightPhrase="oxygen intrusion minimal"
                    citation="EPA SUBTITLE D & NSPS GAS MONITORING"
                    pointerLabel="-5 kPa TARGET"
                    companionStickerSrc="media/ep27/cutout_wellhead.png"
                    vertical
                  />
                ),
              },
              {
                id: "s2_b2_grid_broll_v2",
                startFrame: g1[6],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_v05_power_grid_v.mp4"
                    imageSrc="media/ep27/broll_v05_power_grid_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.5}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="SAFE CAPTURE"
                      value="CLEAN POWER"
                      sublabel="TURBINES RUN ON TUNED GAS WELLS"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={74}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_tightrope_recap_v",
                startFrame: g1[7],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PRECISION VALVE CONTROL"
                    headline="GENTLE -5 kPa HOLDS O2 AT ZERO"
                    drawingNumber="S2-07"
                    tone="deep-lab"
                    vertical
                  >
                    <MethaneWellAndCapClosureSim mode="vacuum_tightrope" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (loop): Weekly -5 kPa & O2 Tuning -> Seamless Loop Back to Opener */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_neg5_splitflap_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WEEKLY WELLHEAD TUNING"
                    headline="BALANCED AT -5 kPa NEGATIVE PRESSURE"
                    drawingNumber="S2-08"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="0 kPa"
                        toValue="-5 kPa"
                        label="WEEKLY O2 METER CHECKS ACROSS HILLSIDE"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={16}
                        width={560}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_wellhead.png")}
                        style={{ width: 200, height: 290, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b3_loop_park_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep27/plate_freshkills_park.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="WEEKLY O2 CHECKS"
                      value="-5 kPa LOCK"
                      sublabel="KEEPS QUIET GREEN HILLSIDE SAFE"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={74}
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
