import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintBarChart,
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp41Chapter } from "./ep41Data";
import { DiaphragmForceBalanceSim } from "./Ep41Sims";
import { EP41_SPECIMEN_STAGES, renderEp41SpecimenSvg } from "./Ep41Specimen";

const TRANS = 16;

export const Ep41Chapter02: React.FC = () => {
  const ch = getEp41Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 3+3+3+3+3+3 = 18 shots (all holds < 6.0s)
  // 7 live B-roll shots (all 1st uses, ZERO overlap with Ch01: 04, 11, 10, 05, 15, 16, 06)
  const g0 = buildShotGrid(seqDur[0] ?? 400, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 440, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 460, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 460, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 460, 3);
  const g5 = buildShotGrid(seqDur[5] ?? 460, 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting={null}
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 400) + (seqDur[1] ?? 440) + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 400) + (seqDur[1] ?? 440) + (seqDur[2] ?? 460) + (seqDur[3] ?? 460) + g4[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Naive Needle-Valve Idea + SpecimenSpine Stage 0 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 400}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_diver_descend_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_04.mp4"
                    imageSrc="media/ep41/broll_04_poster.jpg"
                    fieldStamp="NAIVE FIX TEST · CAN A CRACKED NEEDLE VALVE REPLACE A REGULATOR?"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE OBVIOUS GUESS"
                      value="1 PINHOLE"
                      sublabel="CRACK A SIMPLE TAP TO CHOKE 200 bar FLOW"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_specimen_s0",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-41"
                    specimenName="PRESSURE REGULATOR ARCHITECTURE"
                    stages={EP41_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.85}
                    renderSpecimenSvg={renderEp41SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_b01_nozzle_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_11.mp4"
                    imageSrc="media/ep41/broll_11_poster.jpg"
                    fieldStamp="FIXED ORIFICE THROAT · PRESSURE DROP DEPENDS ON VELOCITY"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep41/cutouts/scuba_tank.png"
                      label="FIXED ORIFICE"
                      sublabel="FAILS AT ZERO FLOW"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Orifice Friction Physics */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 440}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_orifice_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FLUID FRICTION LAW · ΔP ∝ Q²"
                    headline="ORIFICES ONLY DROP PRESSURE DURING FLOW"
                    drawingNumber="BPE-41-09"
                    tone="obsidian-lab"
                  >
                    <DiaphragmForceBalanceSim mode="orifice_equalize" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b02_stove_pot_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_10.mp4"
                    imageSrc="media/ep41/broll_10_poster.jpg"
                    fieldStamp="EVERYDAY TEST · TURN OFF THE BURNER AND FLOW HITS ZERO"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STEADY LAB BENCH"
                      value="Q > 0 ONLY"
                      sublabel="FRICTION VANISHES THE INSTANT GAS STOPS MOVING"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_flow_curve_chart",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STATIC EQUALIZATION CURVE"
                    headline="PAUSE 2 SECONDS -> SPIKE TO 200 bar"
                    drawingNumber="BPE-41-10"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="DOWNSTREAM HOSE PRESSURE WHEN BREATH PAUSES (bar)"
                      subtitle="FIXED PINHOLE ORIFICE vs SELF-CLOSING REGULATOR"
                      maxValue={220}
                      width={1060}
                      height={460}
                      calloutText="AT Q = 0 L/min, FIXED VALVE EQUALIZES TO FULL 200 bar"
                      calloutFrame={34}
                      series={[
                        {
                          name: "FIXED PINHOLE VALVE (EQUALIZES)",
                          color: "#D91E36",
                          revealStartFrame: 3,
                          revealDurationFrames: 42,
                          points: [
                            { label: "0.0 s", value: 10, displayValue: "10 bar" },
                            { label: "0.6 s", value: 78, displayValue: "78 bar" },
                            { label: "1.2 s", value: 155, displayValue: "155 bar" },
                            { label: "2.0 s", value: 200, displayValue: "200 bar" },
                          ],
                        },
                        {
                          name: "DIAPHRAGM REGULATOR (SEALS SHUT)",
                          color: "#38BDF8",
                          revealStartFrame: 10,
                          revealDurationFrames: 42,
                          points: [
                            { label: "0.0 s", value: 10, displayValue: "10 bar" },
                            { label: "0.6 s", value: 10, displayValue: "10 bar" },
                            { label: "1.2 s", value: 10, displayValue: "10 bar" },
                            { label: "2.0 s", value: 10, displayValue: "10 bar" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Static Equalization Between Breaths */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 460}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_diver_bubbles_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_05.mp4"
                    imageSrc="media/ep41/broll_05_poster.jpg"
                    fieldStamp="INTERMITTENT BREATHING · 2-SECOND PAUSE BETWEEN EVERY INHALE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DEAD EQUILIBRIUM"
                      value="200 bar SPIKE"
                      sublabel="MOLECULES CREEP THROUGH UNTIL BOTH SIDES MATCH"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b03_equalize_flap",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO-FLOW FAILURE MODE"
                    headline="FRICTION DROPS TO ZERO IN MILLISECONDS"
                    drawingNumber="BPE-41-11"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/scuba_tank.png")}
                        style={{ width: 220, height: 420, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="HOSE PRESSURE AT PAUSE"
                        fromValue="010 bar"
                        toValue="200 bar"
                        flipFrame={2}
                        accent="crimson"
                        width={430}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="PASCAL'S LAW TRAP"
                        title="FIXED TAP CANNOT BLOCK PRESSURE"
                        statBadge="EQUALIZES"
                        accent="crimson"
                        debunked
                        width={450}
                        revealStartFrame={3}
                      >
                        Any static opening transmits full 200 bar supply pressure downstream the moment airflow pauses.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b03_cnc_steel_broll",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_15.mp4"
                    imageSrc="media/ep41/broll_15_poster.jpg"
                    fieldStamp="HIGH-PRESSURE HOSE RATING · RUBBER FAILS FAR BELOW 200 bar"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Hose Rupture & Kitchen Blowtorch */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 460}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_versus_hose_rupture",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHAT EQUALIZATION DESTROYS"
                    headline="LOW-PRESSURE HOSES vs 200 bar SPIKE"
                    drawingNumber="BPE-41-12"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep41/cutouts/scuba_stage2.png"
                    leftCard={{
                      eyebrow: "LOW-PRESSURE SCUBA HOSE",
                      title: "BUILT FOR 10-14 bar AIR",
                      statBadge: "10 bar RATED",
                      accent: "brass",
                      body: "Flexible braided breathing hoses keep your neck mobile by staying far below cylinder wall thickness.",
                    }}
                    rightCard={{
                      eyebrow: "UNREGULATED STATIC SPIKE",
                      title: "RIPS LIKE WET CARDBOARD",
                      statBadge: "200 bar BURST",
                      accent: "crimson",
                      debunked: true,
                      body: "20x rated hose pressure shreds fittings instantly and turns residential burners into blowtorches.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_b04_steel_pin_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_16.mp4"
                    imageSrc="media/ep41/broll_16_poster.jpg"
                    fieldStamp="DYNAMIC DEMAND · VALVE MUST METER CONTINUOUSLY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DYNAMIC THROTTLING"
                      value="4x SWING"
                      sublabel="CALM DIVER 15 L/min -> PANIC SWIM >60 L/min"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b04_pinhole_sim_fail",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STATIC EQUILIBRIUM FAILURE"
                    headline="WHY YOU NEED A SELF-CLOSING VALVE"
                    drawingNumber="BPE-41-13"
                    tone="cyanotype"
                  >
                    <DiaphragmForceBalanceSim mode="orifice_equalize" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Flow Demand Swings (15 L/min vs 60 L/min) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 460}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b05_demand_bar_chart",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BREATHING DEMAND VOLATILITY"
                    headline="FROM 0 L/min PAUSE TO 60 L/min GASP"
                    drawingNumber="BPE-41-14"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, width: "100%" }}>
                      <BlueprintBarChart
                        title="DIVER AIR DEMAND SWINGS (L/min)"
                        subtitle="FIXED ORIFICE STARVES PEAK FLOW AND BURSTS AT ZERO FLOW"
                        maxValue={75}
                        width={860}
                        height={440}
                        rows={[
                          { label: "HEAVY CURRENT / PANIC SWIM", value: 65, displayValue: ">60 L/min", tone: "crimson" },
                          { label: "MODERATE SWIMMING WORKLOAD", value: 35, displayValue: "35 L/min", tone: "brass" },
                          { label: "RELAXED REEF HOVER", value: 15, displayValue: "15 L/min", tone: "cyan" },
                          { label: "BETWEEN BREATHS (MUST SEAL)", value: 2, displayValue: "0 L/min", tone: "crimson" },
                        ]}
                      />
                      <Img
                        src={staticFile("media/ep41/cutouts/scuba_stage2.png")}
                        style={{ width: 340, height: 280, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_ocean_rays_broll",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_06.mp4"
                    imageSrc="media/ep41/broll_06_poster.jpg"
                    fieldStamp="VARIABLE DEMAND ENVELOPE · MILLISECOND RESPONSE REQUIRED"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep41/cutouts/regulator_stage1.png"
                      label="AUTO-SEALING SEAT"
                      sublabel="SLAMS SHUT AT Q = 0"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b05_two_jobs_card",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TWO CONTRADICTORY DEMANDS"
                    headline="DEAD-TIGHT SEAL + INSTANT FLOOD FLOW"
                    drawingNumber="BPE-41-15"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                        style={{ width: 300, height: 360, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="FIXED ORIFICE LIMIT"
                        title="STARVES AT 60 L/min · BURSTS AT 0"
                        statBadge="NEEDS FEEDBACK"
                        accent="crimson"
                        debunked
                        width={620}
                        revealStartFrame={2}
                      >
                        A passive restriction is blind to downstream pressure. Surviving requires a valve that measures pressure itself and self-closes.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: Open Loop #1 — How Solid Brass Measures Pressure */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 460}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b06_plate_gauge_openloop",
                startFrame: g5[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_18.mp4"
                    imageSrc="media/ep41/broll_18_poster.jpg"
                    fieldStamp="THE MECHANICAL RIDDLE · SENSING PRESSURE WITHOUT ELECTRICITY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="OPEN LOOP #1"
                      value="< 5 ms REACT"
                      sublabel="HOW DOES SOLID BRASS SENSE DOWNSTREAM PRESSURE?"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b06_force_preview",
                startFrame: g5[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · INSIDE THE BRASS BODY"
                    headline="THE F = P × A ANALOG COMPUTER"
                    drawingNumber="BPE-41-16"
                    tone="obsidian-lab"
                  >
                    <DiaphragmForceBalanceSim mode="force_balance" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b06_flap_ms",
                startFrame: g5[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CLOSED-LOOP MECHANICAL SHUTOFF"
                    headline="SLAMS DEAD SHUT BETWEEN BREATHS"
                    drawingNumber="BPE-41-17"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                        style={{ width: 290, height: 360, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="SHUTOFF RESPONSE"
                        fromValue="OPEN"
                        toValue="SEALED"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="ZERO-WIRE CONTROL LOOP"
                        title="FORCE EQUALS PRESSURE × AREA"
                        statBadge="100:1 LEVER"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        By pitting a wide rubber diaphragm against a tiny poppet seat, brass becomes a physical PID controller.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
