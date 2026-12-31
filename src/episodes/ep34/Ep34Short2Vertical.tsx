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
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintCompareBeat, BlueprintSpecCard, BlueprintVersusBeat, StagedBlueprintChart } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp34Short } from "./ep34Data";
import { ArrestingGearImpulseSim } from "./Ep34Sims";

const TRANS = 10;

export const Ep34Short2Vertical: React.FC = () => {
  const short = getEp34Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+4+4+3+4 = 19 shots (ALL <= 2.8s <= 3.6s; 100% native 1080x1920 portrait B-roll; 0 adjacent clip repeats)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 4);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/metal_clank.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/breaker_snap.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — Cutting Throttle on Landing Is What Loses Your 23-Ton Super Hornet */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep34/broll_v04_fighter_ocean_v.mp4"
                    imageSrc="media/ep34/broll_v04_fighter_ocean_v_poster.jpg"
                    eyebrow="CARRIER LANDING · BOLTER PARADOX"
                    headline={"FULL POWER AT TOUCHDOWN."}
                    forceLabel=""
                    targetX={400}
                    targetY={900}
                    counterFrom="240 km/h"
                    counterTo="0 km/h"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "74%", height: "74%", marginRight: "auto", marginLeft: 56 }}>
                        <line x1={120} y1={240} x2={600} y2={240} stroke="#94A3B8" strokeWidth={5} />
                        <path d="M 120 310 L 360 440 L 600 310" fill="none" stroke={V10_COLORS.brass} strokeWidth={7} />
                        <circle cx={360} cy={440} r={22} fill="#D91E36" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={360} y={182} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
                          23 t AT 240 km/h
                        </text>
                        <text x={360} y={562} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={23} fontWeight={700} fill={V10_COLORS.brass}>
                          WIRE #2 · 36 mm STEEL CABLE
                        </text>
                        <text x={360} y={626} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          NEVER CUT THROTTLE EARLY
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_fighter_clouds_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v05_fighter_clouds_v.mp4"
                    imageSrc="media/ep34/broll_v05_fighter_clouds_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="APPROACH SPEED"
                      value="240 km/h"
                      sublabel="23-TON FIGHTER HITTING WET ANGLED STEEL"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b1_brake_vs_throttle_v",
                startFrame: g0[2],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="LAND vs CARRIER INSTINCT"
                    headline={"BRAKES vs FULL THROTTLE"}
                    drawingNumber="S2-02"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="CUTTING POWER"
                      title="MISS WIRE -> OVERBOARD"
                      statBadge="NO CLIMB THRUST"
                      debunked
                      accent="crimson"
                      width={730}
                      revealStartFrame={0}
                    >
                      Idle engines on a 90 m angled deck dump your jet straight into dark ocean.
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="NAVAL RULE"
                      title="SLAM FULL POWER"
                      statBadge="BOLTER ESCAPE"
                      accent="brass"
                      width={730}
                      revealStartFrame={4}
                    >
                      Instant max thrust launches you cleanly back into the sky if all 3 wires miss.
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b1_carrier_bow_v",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v01_carrier_bow_v.mp4"
                    imageSrc="media/ep34/broll_v01_carrier_bow_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LANDING ZONE"
                      value="90 m"
                      sublabel="ANGLED STEEL DECK ABOVE OPEN SEA"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Paradox — Shoving Both Throttles Straight to Full Power at 240 km/h */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_bolter_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TOUCHDOWN GEOMETRY"
                    headline={"240\u00A0km/h AT FULL POWER"}
                    drawingNumber="S2-03"
                    vertical
                  >
                    <ArrestingGearImpulseSim mode="bolter_throttle" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_fighter_blue_v",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v03_fighter_blue_v.mp4"
                    imageSrc="media/ep34/broll_v03_fighter_blue_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BOLTER CLIMB-OUT"
                      value="MAX THRUST"
                      sublabel="TWIN ENGINES SPOOLING ON TOUCHDOWN"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_splitflap_speed_v",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ARRESTING STOP PROFILE"
                    headline={"240\u00A0km/h -> 0 IN 90\u00A0m"}
                    drawingNumber="S2-04"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep34/cutout_tailhook.png")}
                        style={{ width: 310, height: 320, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(4,12,26,0.5))" }}
                      />
                      <BlueprintSplitFlap
                        label="23 t SUPER HORNET DECK SPEED"
                        fromValue="240 km/h"
                        toValue="0 km/h"
                        flipFrame={4}
                        flipDuration={14}
                        width={680}
                        fontSize={58}
                        accent="crimson"
                      />
                      <BlueprintSpecCard
                        eyebrow="WIRE #2 TARGET"
                        title="36 mm BRAIDED STEEL"
                        statBadge="UNDER 3 SECONDS"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Halts a full-throttle fighter smoothly without snapping the cable.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_carrier_sunset_v",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v02_carrier_sunset_v.mp4"
                    imageSrc="media/ep34/broll_v02_carrier_sunset_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PITCHING DECK"
                      value="3 WIRES"
                      sublabel="CVN-78 ANGLED ARRESTING ZONE"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Stakes — Only 90 m Before Dark Ocean; 3 Deck Wires */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_steel_sparks_v",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v06_steel_sparks_v.mp4"
                    imageSrc="media/ep34/broll_v06_steel_sparks_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TAILHOOK STRIKE"
                      value="WIRE #2"
                      sublabel="FORGED STEEL CLAW CATCHES AT 67 m/s"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_deck_margin_compare_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ZERO MARGIN FOR ERROR"
                    headline={"3 WIRES vs OPEN OCEAN"}
                    drawingNumber="S2-05"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="MISSED ALL 3 WIRES"
                      title="90 m TO CLIFF EDGE"
                      statBadge="CLIMB OUT LIVE"
                      accent="crimson"
                      width={730}
                      revealStartFrame={0}
                    >
                      Only full military power carries your 23 t fighter back into flying airspeed.
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="WIRE #2 CAUGHT"
                      title="PURCHASE DRUM SPOOLS"
                      statBadge="51 MJ ABSORBED"
                      accent="brass"
                      width={730}
                      revealStartFrame={4}
                    >
                      Below-deck water turbines take over instantly while pilot holds full thrust.
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b3_fighter_ocean_stagger_v",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v04_fighter_ocean_v.mp4"
                    imageSrc="media/ep34/broll_v04_fighter_ocean_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="GO-AROUND MARGIN"
                      value="FULL POWER"
                      sublabel="NO SECOND CHANCE IF ENGINES IDLE"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_cad_track_v",
                startFrame: g2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CVN-78 ARRESTING HARDWARE"
                    headline={"FORGED STEEL CLAW · WIRE #2"}
                    drawingNumber="S2-05B"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep34/cutout_tailhook.png")}
                        style={{ width: 420, height: 420, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="CENTER WIRE OF THREE"
                        title="36 mm BRAIDED STEEL"
                        statBadge="67 m/s CATCH"
                        accent="crimson"
                        width={730}
                        revealStartFrame={0}
                        staggerFrames={4}
                      >
                        Tailhook engages Wire #2 at 240 km/h and transfers 51 MJ directly to below-deck drums.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Mechanism — Wire #2 Spools Off Massive Below-Deck Drums */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_water_twister_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ADVANCED ARRESTING GEAR"
                    headline={"WATER-TWISTER 51\u00A0MJ STOP"}
                    drawingNumber="S2-06"
                    vertical
                  >
                    <ArrestingGearImpulseSim mode="water_twister" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_carrier_bow_stagger_v",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v01_carrier_bow_v.mp4"
                    imageSrc="media/ep34/broll_v01_carrier_bow_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="BELOW-DECK DRUMS"
                      value="36 mm CABLE"
                      sublabel="DRIVES TWIN PRESSURIZED WATER TURBINES"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_splitflap_energy_v",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TURBULENT HEAT DUMP"
                    headline={"51\u00A0MJ CHURNED TO HEAT"}
                    drawingNumber="S2-07"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep34/cutout_tailhook.png")}
                        style={{ width: 310, height: 320, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(4,12,26,0.5))" }}
                      />
                      <BlueprintSplitFlap
                        label="KINETIC ENERGY ABSORBED"
                        fromValue="0 MJ"
                        toValue="51 MJ"
                        flipFrame={4}
                        flipDuration={14}
                        width={680}
                        fontSize={62}
                        accent="brass"
                      />
                      <BlueprintSpecCard
                        eyebrow="DIGITAL TRIM MOTOR"
                        title="SMOOTH 90 m STOP"
                        statBadge="ZERO CABLE SNAP"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Water-twisters absorb bulk shock while an induction motor tunes cable drag live.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Loop — Leave All Braking to the Ship Below -> Seamless Loop Back to Hook */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_curve_recap_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CLOSED-LOOP AAG BRAKING"
                    headline={"SHIP HANDLES ALL BRAKING"}
                    drawingNumber="S2-08"
                    vertical
                  >
                    <div style={{ width: "100%", display: "flex", justifyContent: "flex-start", paddingLeft: 12 }}>
                      <StagedBlueprintChart
                        title="23 t STOP IN 90 m (< 3 s)"
                        subtitle="SPEED DECAY VS TURBINE ENERGY ABSORPTION"
                        maxValue={310}
                        calloutText="51 MJ ABSORBED!"
                        calloutFrame={14}
                        width={810}
                        height={540}
                        series={[
                          {
                            name: "SPEED (km/h)",
                            color: "#F5C84B",
                            revealStartFrame: 2,
                            revealDurationFrames: 26,
                            points: [
                              { label: "0 m", value: 240, displayValue: "240" },
                              { label: "30 m", value: 180, displayValue: "180" },
                              { label: "60 m", value: 105, displayValue: "105" },
                              { label: "90 m", value: 0, displayValue: "0 km/h" },
                            ],
                          },
                          {
                            name: "HEAT (×4 MJ)",
                            color: "#D91E36",
                            revealStartFrame: 8,
                            revealDurationFrames: 26,
                            points: [
                              { label: "0 m", value: 0, displayValue: "0" },
                              { label: "30 m", value: 84, displayValue: "21 MJ" },
                              { label: "60 m", value: 156, displayValue: "39 MJ" },
                              { label: "90 m", value: 204, displayValue: "51 MJ" },
                            ],
                          },
                        ]}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b5_fighter_clouds_stagger_v",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v05_fighter_clouds_v.mp4"
                    imageSrc="media/ep34/broll_v05_fighter_clouds_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="DECK DOCTRINE"
                      value="SHIP BRAKES"
                      sublabel="PILOT HOLDS THRUST UNTIL ZERO SPEED"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b5_loop_doctrine_v",
                startFrame: g4[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHY FULL POWER WORKS"
                    headline={"SHIP BRAKES · PILOT CLIMBS"}
                    drawingNumber="S2-09"
                    cutoutSrc="media/ep34/cutout_tailhook.png"
                    rightRevealStartFrame={3}
                    vertical
                    leftCard={{
                      eyebrow: "HOOK CATCHES WIRE #2",
                      title: "TURBINES STOP 23 t",
                      statBadge: "51 MJ ABSORBED",
                      accent: "brass",
                      body: "Water-twister turbines overcome full jet thrust and bring you cleanly to zero.",
                    }}
                    rightCard={{
                      eyebrow: "HOOK SKIPS ALL 3",
                      title: "INSTANT GO-AROUND",
                      statBadge: "ZERO OVERBOARD",
                      accent: "crimson",
                      body: "Because you never cut throttle, you climb safely back skyward for pass two.",
                    }}
                  />
                ),
              },
              {
                id: "s2_b5_fighter_blue_stagger_v",
                startFrame: g4[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep34/broll_v03_fighter_blue_v.mp4"
                    imageSrc="media/ep34/broll_v03_fighter_blue_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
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
