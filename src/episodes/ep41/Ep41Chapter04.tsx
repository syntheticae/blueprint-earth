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
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp41Chapter } from "./ep41Data";
import { ScubaDemandValveCad3D } from "./Ep41Cad3D";
import { TwoStageBalancedDiveSim } from "./Ep41Sims";
import { EP41_SPECIMEN_STAGES, renderEp41SpecimenSvg } from "./Ep41Specimen";

const TRANS = 16;

export const Ep41Chapter04: React.FC = () => {
  const ch = getEp41Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 4+4+4+3+3+3 = 21 shots (all holds < 6.0s)
  // 6 live B-roll shots: all 2nd uses from Ch01/Ch02 (non-adjacent!) w/ startFromSec=1.2: 04, 16, 05, 06, 07, 11
  const g0 = buildShotGrid(seqDur[0] ?? 520, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 540, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 540, 4);
  const g3 = buildShotGrid(seqDur[3] ?? 420, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 805, 5);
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
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 520) + (seqDur[1] ?? 540) + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 520) + (seqDur[1] ?? 540) + (seqDur[2] ?? 540) + (seqDur[3] ?? 420) + g4[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Supply-Pressure Effect (141 N Tank Shove) + SpecimenSpine Stage 2 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 520}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_diver_descend_reuse",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_04.mp4"
                    imageSrc="media/ep41/broll_04_poster.jpg"
                    fieldStamp="SUPPLY-PRESSURE EFFECT · TANK FALLS FROM 200 bar TO 20 bar"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="UNBALANCED VALVE FLAW"
                      value="141 N PUSH"
                      sublabel="200 bar SLAMS AGAINST THE 7.07 mm² POPPET FACE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_specimen_s2",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-41"
                    specimenName="PRESSURE REGULATOR ARCHITECTURE"
                    stages={EP41_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.28}
                    renderSpecimenSvg={renderEp41SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_b01_drift_sim",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SUPPLY-PRESSURE DRIFT"
                    headline="141 N FALLS TO 14 N AS YOUR TANK DRAINS"
                    drawingNumber="BPE-41-30"
                    tone="obsidian-lab"
                  >
                    <TwoStageBalancedDiveSim mode="unbalanced_drift" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b01_steel_pin_reuse",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_16.mp4"
                    imageSrc="media/ep41/broll_16_poster.jpg"
                    fieldStamp="POPPET SEAT LOAD · 127 N FORCE LOSS OVER A 40-MINUTE DIVE"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 1.8 bar Pressure Drift (141 N -> 14 N = -127 N) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 540}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02_drift_chart",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="40-MINUTE DIVE DRIFT CURVE"
                    headline="UNBALANCED OUTLET SHIFTS BY 1.8 bar"
                    drawingNumber="BPE-41-31"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="STAGE-1 OUTLET DRIFT ABOVE 10.0 bar TARGET (bar)"
                      subtitle="UNBALANCED POPPET (+1.8 bar DRIFT) vs BALANCED STEM (0.0 bar FLAT)"
                      maxValue={2.4}
                      width={1060}
                      height={460}
                      calloutText="BALANCED STEM: 0.0 bar DRIFT"
                      calloutFrame={34}
                      series={[
                        {
                          name: "UNBALANCED POPPET (+1.8 bar DRIFT)",
                          color: "#D91E36",
                          revealStartFrame: 3,
                          revealDurationFrames: 42,
                          points: [
                            { label: "200 bar", value: 0.0, displayValue: "+0.0 bar" },
                            { label: "140 bar", value: 0.6, displayValue: "+0.6 bar" },
                            { label: "80 bar", value: 1.2, displayValue: "+1.2 bar" },
                            { label: "20 bar", value: 1.8, displayValue: "+1.8 bar" },
                          ],
                        },
                        {
                          name: "HOLLOW BALANCED STEM (0.0 bar DRIFT)",
                          color: "#38BDF8",
                          revealStartFrame: 10,
                          revealDurationFrames: 42,
                          points: [
                            { label: "200 bar", value: 0.0, displayValue: "0.0 bar" },
                            { label: "140 bar", value: 0.0, displayValue: "0.0 bar" },
                            { label: "80 bar", value: 0.0, displayValue: "0.0 bar" },
                            { label: "20 bar", value: 0.0, displayValue: "0.0 bar" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02_drift_flap",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EXACT FORCE ARITHMETIC"
                    headline="141 N - 14 N = 127 N MISSING PUSH"
                    drawingNumber="BPE-41-32"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/scuba_tank.png")}
                        style={{ width: 220, height: 420, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="POPPET FORCE DROP"
                        fromValue="141 N"
                        toValue="014 N"
                        flipFrame={2}
                        accent="crimson"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="BREATHING GETS STIFF"
                        title="127 N / 707 mm² = 1.8 bar DRIFT"
                        statBadge="-127 N"
                        accent="crimson"
                        debunked
                        width={460}
                        revealStartFrame={3}
                      >
                        On an unbalanced seat, your breathing effort changes right when your tank approaches reserve.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02_diver_reef_reuse",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_05.mp4"
                    imageSrc="media/ep41/broll_05_poster.jpg"
                    fieldStamp="END-OF-DIVE RESERVE · 20 bar REMAINING IN ALUMINUM TANK"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
              {
                id: "ch04_b02_nozzle_reuse",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_11.mp4"
                    imageSrc="media/ep41/broll_11_poster.jpg"
                    fieldStamp="HOLLOW BALANCE CHANNEL · CANCELING TANK PRESSURE GEOMETRICALLY"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Hollow Balanced Poppet Stem (+141 N - 141 N = 0 N) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 540}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_balanced_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE WICKEDLY SIMPLE MECHANICAL FIX"
                    headline="DRILL ONE HOLE THROUGH THE POPPET STEM"
                    drawingNumber="BPE-41-33"
                    tone="obsidian-lab"
                  >
                    <TwoStageBalancedDiveSim mode="unbalanced_drift" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b03_versus_balanced",
                startFrame: g2[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="SYMMETRIC FORCE CANCELLATION"
                    headline="SOLID POPPET vs HOLLOW BALANCED STEM"
                    drawingNumber="BPE-41-34"
                    tone="cyanotype"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep41/cutouts/regulator_stage1.png"
                    leftCard={{
                      eyebrow: "SOLID UNBALANCED PIN",
                      title: "+141 N ONE-SIDED SHOVE",
                      statBadge: "1.8 bar DRIFT",
                      accent: "crimson",
                      debunked: true,
                      body: "Supply pressure pushes one face only, dragging output up or down every minute your tank drains.",
                    }}
                    rightCard={{
                      eyebrow: "HOLLOW BALANCED STEM",
                      title: "+141 N - 141 N = 0 N NET",
                      statBadge: "0.0 bar DRIFT",
                      accent: "brass",
                      body: "Routing high-pressure gas to both stem ends cancels tank pressure completely at 200 bar or 20 bar.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_b03_zero_net_flap",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EXACT FORCE CANCELLATION"
                    headline="TANK DRAIN BECOMES INVISIBLE"
                    drawingNumber="BPE-41-35"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                        style={{ width: 290, height: 360, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="NET SUPPLY DISTURBANCE"
                        fromValue="141 N"
                        toValue="000 N"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="PRESSURE-BALANCED CHAMBER"
                        title="IDENTICAL EFFORT AT 200 OR 20 bar"
                        statBadge="ZERO DRIFT"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        Opposing forces across identical stem faces cancel out mechanically with zero sensors or trim screws.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b03_ocean_rays_reuse",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_06.mp4"
                    imageSrc="media/ep41/broll_06_poster.jpg"
                    fieldStamp="ZERO-DRIFT FIRST STAGE · READY FOR DEEP OCEAN DESCENT"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Two-Stage Cascade Solving Flow Droop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 420}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_droop_versus",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="CURING HEAVY-SPRING DROOP"
                    headline="SINGLE-STAGE vs TWO-STAGE CASCADE"
                    drawingNumber="BPE-41-36"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep41/cutouts/scuba_stage2.png"
                    leftCard={{
                      eyebrow: "SINGLE HEAVY SPRING",
                      title: "SLUGGISH UNDER HEAVY BREATHING",
                      statBadge: "HIGH DROOP",
                      accent: "crimson",
                      debunked: true,
                      body: "A stiff 707 N spring has to compress sharply to open wide, letting breathing pressure sag during deep inhales.",
                    }}
                    rightCard={{
                      eyebrow: "CASCADED 2-STAGE SYSTEM",
                      title: "200 -> 14 bar -> EXACT 4 bar",
                      statBadge: "EFFORTLESS",
                      accent: "brass",
                      body: "Stage one handles the brutal 200 bar muscle work so a featherweight Stage-2 mouthpiece reacts to a whisper.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_b04_stage2_cad",
                startFrame: g3[1],
                render: () => <ScubaDemandValveCad3D />,
              },
              {
                id: "ch04_b04_turquoise_rays_reuse",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_07.mp4"
                    imageSrc="media/ep41/broll_07_poster.jpg"
                    fieldStamp="AMBIENT HYDROSTATIC TRACKING · +1 bar EVERY 10 METERS"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="OPEN BONNET PORTS"
                      value="4.0 bar"
                      sublabel="AT 30 m DEPTH, SEAWATER FLOODS BEHIND THE SPRING"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Ambient Ocean Depth Tracking (0 m -> 30 m = 1 bar -> 4 bar) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 480}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b05_depth_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AMBIENT PRESSURE REFERENCE PORTS"
                    headline="THE OCEAN ITSELF SETS YOUR AIR PRESSURE"
                    drawingNumber="BPE-41-37"
                    tone="obsidian-lab"
                  >
                    <TwoStageBalancedDiveSim mode="depth_ambient" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_depth_bar_chart",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AUTOMATIC HYDROSTATIC TRACKING"
                    headline="STAGE-1 INTERMEDIATE = AMBIENT + 10 bar"
                    drawingNumber="BPE-41-38"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="AUTOMATIC STAGE-1 INTERMEDIATE HOSE PRESSURE BY DEPTH (bar)"
                      subtitle="OPEN BONNET PORTS ADD EXACT SEA PRESSURE TO THE 10 bar SPRING"
                      maxValue={16}
                      width={1040}
                      height={430}
                      rows={[
                        { label: "0 m SURFACE (1 bar ATM + 10 bar)", value: 11, displayValue: "11.0 bar", tone: "cyan" },
                        { label: "10 m REEF (2 bar SEA + 10 bar)", value: 12, displayValue: "12.0 bar", tone: "cyan" },
                        { label: "20 m WALL (3 bar SEA + 10 bar)", value: 13, displayValue: "13.0 bar", tone: "brass" },
                        { label: "30 m DEEP (4 bar SEA + 10 bar)", value: 14, displayValue: "14.0 bar", tone: "brass" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_depth_flap",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="30 METERS UNDERWATER"
                    headline="11 bar SURFACE -> 14 bar AT DEPTH"
                    drawingNumber="BPE-41-39"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                        style={{ width: 290, height: 360, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="INTERMEDIATE HOSE"
                        fromValue="11 bar"
                        toValue="14 bar"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="ZERO DEPTH COMPUTERS"
                        title="OCEAN WEIGHT HELPS THE SPRING"
                        statBadge="+3 bar AUTO"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        Simple vent holes let 4 bar seawater press straight onto the spring bonnet, boosting output automatically.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_ambient_versus",
                startFrame: g4[3],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="SURFACE vs 30 METERS DEEP"
                    headline="WHY BONNET VENT HOLES ARE GENIUS"
                    drawingNumber="BPE-41-39B"
                    tone="cyanotype"
                    rightRevealStartFrame={4}
                    cutoutSrc="media/ep41/cutouts/regulator_stage1.png"
                    leftCard={{
                      eyebrow: "0 m SEA LEVEL",
                      title: "1 bar ATMOSPHERE + 10 bar SPRING",
                      statBadge: "11.0 bar HOSE",
                      accent: "brass",
                      body: "At the surface, atmospheric air presses lightly on the spring side of the diaphragm.",
                    }}
                    rightCard={{
                      eyebrow: "30 m UNDERWATER",
                      title: "4 bar SEAWATER + 10 bar SPRING",
                      statBadge: "14.0 bar HOSE",
                      accent: "brass",
                      body: "Flooded vent ports transmit exact 4 bar sea pressure directly onto the spring with zero electronics.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_b05_depth_sim_b",
                startFrame: g4[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HYDROSTATIC FORCE ADDITION"
                    headline="HOSE = AMBIENT + 10.0 bar"
                    drawingNumber="BPE-41-39C"
                    tone="obsidian-lab"
                  >
                    <TwoStageBalancedDiveSim mode="depth_ambient" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: Second-Stage Mouthpiece Demand Lever (-0.02 bar Trigger) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 460}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b06_stage2_cad_final",
                startFrame: g5[0],
                render: () => <ScubaDemandValveCad3D />,
              },
              {
                id: "ch04_b06_mouthpiece_card",
                startFrame: g5[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BETWEEN YOUR TEETH · STAGE 2"
                    headline="A -0.02 bar SIP PULLS THE LEVER OPEN"
                    drawingNumber="BPE-41-40"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/scuba_stage2.png")}
                        style={{ width: 420, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="AMBIENT DEMAND VALVE"
                        title="THE OCEAN SHOVES AIR INTO YOUR LUNGS"
                        statBadge="-0.02 bar"
                        accent="brass"
                        width={560}
                        revealStartFrame={2}
                      >
                        Dropping mouth pressure by just 0.02 bar lets surrounding 4 bar water push the outer rubber sheet inward, tipping the stainless lever.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b06_extreme_pressure_broll",
                startFrame: g5[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_21.mp4"
                    imageSrc="media/ep41/broll_21_poster.jpg"
                    fieldStamp="CASCADE PRESSURE CONTROL · FROM DEEP OCEAN TO CRYOGENIC PADS"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
