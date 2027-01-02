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
import { PrimarySourceProofCard } from "../../components/v9";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import timelineRaw from "../../data/ep44_timeline.json";
import {
  EP44_CWR_STRESS_SERIES,
  EP44_PROOF_FRA_CWR,
  EP44_SFX,
  buildShotGrid,
  createEp44TimelineHelpers,
} from "./ep44Data";
import { PandrolClipRailFootCad3D } from "./Ep44Cad3D";
import { ContinuousWeldedRailSim } from "./Ep44Sims";
import { EP44_SPECIMEN_STAGES, renderEp44SpecimenSvg } from "./Ep44Specimen";

const TRANS = 16;
const { getEp44Chapter } = createEp44TimelineHelpers(timelineRaw);

export const Ep44Chapter05: React.FC = () => {
  const ch = getEp44Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 5 transitions, 18 shots (3+3+3+3+3+3), every shot <= 6.4s!
  // 6 B-roll clips (3x 1st-use b06, b15, b21 + 3x 2nd-use from Ch01/Ch03 w/ startFromSec=1.2: b13, b07, b11)
  // ZERO overlap with Ch04!
  const g0 = buildShotGrid(seqDur[0] ?? 453, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 489, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 576, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 429, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 405, 3);
  const g5 = buildShotGrid(seqDur[5] ?? 574, 3);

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
          { file: EP44_SFX.clank, startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: EP44_SFX.tick, startFrame: (seqDur[0] ?? 453) + (seqDur[1] ?? 489) + g2[1] - TRANS * 2, durationFrames: 30, volume: 0.13 },
          {
            file: EP44_SFX.impact,
            startFrame: (seqDur[0] ?? 453) + (seqDur[1] ?? 489) + (seqDur[2] ?? 576) + (seqDur[3] ?? 429) + (seqDur[4] ?? 405) - TRANS * 5 + g5[1],
            durationFrames: 30,
            volume: 0.13,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: The Vanishing Clickety-Clack Gaps */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 453}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01_cwr_ballast_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_06.mp4"
                    imageSrc={"media/ep44/broll_06_poster.jpg"}
                    fieldStamp="CONTINUOUS WELDED RAIL · ZERO BOLTED EXPANSION GAPS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LEGACY BOLTED JOINTS"
                      value={"EVERY 12\u00A0m"}
                      sublabel="OLD EXPANSION GAPS MADE THE CLICKETY-CLACK"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_joint_vs_cwr_versus",
                startFrame: g0[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="TRACK EVOLUTION"
                    headline="BOLTED EXPANSION GAPS VS WELDED RIBBONS"
                    drawingNumber="BPE-44-35"
                    tone="obsidian-lab"
                    leftCard={{
                      eyebrow: "12 m BOLTED JOINTS",
                      title: "SLEDGEHAMMER SHOCKS",
                      statBadge: "CRACKS RAIL ENDS",
                      accent: "crimson",
                      debunked: true,
                      body: "At 320 km/h, tiny bolted expansion gaps hammer wheels flat and fracture steel rail ends.",
                    }}
                    rightCard={{
                      eyebrow: "FLASH-BUTT & THERMITE",
                      title: "KILOMETER RIBBONS",
                      statBadge: "ZERO JOINTS",
                      accent: "brass",
                      body: "Modern mainlines fuse steel rails into seamless ribbons stretching for uninterrupted kilometers.",
                    }}
                    cutoutSrc="media/ep44/pandrol_rail_cutout.png"
                  />
                ),
              },
              {
                id: "ch05_b01_wheels_reuse_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_13.mp4"
                    imageSrc={"media/ep44/broll_13_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="SMOOTH WELDED RUNNING SURFACE · ZERO JOINT IMPACT"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/pandrol_rail_cutout.png"
                      label="NO CLICKETY-CLACK AT 320 km/h"
                      position="bottom-right"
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

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Flash-Butt & Field Thermite Welding */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 489}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_long_straight_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_15.mp4"
                    imageSrc={"media/ep44/broll_15_poster.jpg"}
                    fieldStamp="UNBROKEN KILOMETER RIBBON · FLASH-BUTT + THERMITE FUSED"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CONTINUOUS WELDED RAIL"
                      value="1+ km RIBBONS"
                      sublabel="FACTORY FLASH-BUTT + FIELD THERMITE WELDS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_expansion_flap",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THERMAL EXPANSION PARADOX"
                    headline="50°C SWING PUSHES 1 km TO GROW 58 cm"
                    drawingNumber="BPE-44-36"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="UNCONSTRAINED GROWTH / km"
                        fromValue={"00\u00A0cm"}
                        toValue={"58\u00A0cm"}
                        flipFrame={2}
                        accent="crimson"
                        width={440}
                        fontSize={62}
                      />
                      <BlueprintSpecCard
                        eyebrow="STEEL EXPANSION LAW"
                        title="α = 11.5 ppm / °C"
                        statBadge="ΔT = 50°C"
                        accent="crimson"
                        width={500}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        From freezing winter night to blazing summer afternoon, every kilometer of welded rail wants to lengthen 57.5 cm (~58 cm).
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_railyard_reuse_broll",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_11.mp4"
                    imageSrc={"media/ep44/broll_11_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="MAINLINE CORRIDOR · ZERO ROOM TO GROW 58 cm/km"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/pandrol_rail_cutout.png"
                      label="WHERE DOES 58 cm GO?"
                      position="bottom-right"
                      accent="brass"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Why Doesn't It Explode Sideways? — Axial Stress Chart + FRA Proof */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 576}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03_cwr_stress_chart",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LOCKED THERMAL STRESS CURVE"
                    headline="NEUTRAL TEMP LOCKS ZERO STRESS AT 37°C"
                    drawingNumber="BPE-44-37"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <StagedBlueprintChart
                      title="LOCKED RAIL COMPRESSIVE FORCE (t) ABOVE 35°C RNT"
                      subtitle="INTERNAL AXIAL STRESS TRAPPED BY 20 kN PANDROL CLIPS"
                      series={EP44_CWR_STRESS_SERIES}
                      maxValue={125}
                      calloutText="SUN KINK RISK > 55°C"
                      calloutFrame={36}
                      width={1180}
                      height={470}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b03_fra_proof_card",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FEDERAL TRACK SAFETY CODE"
                    headline="FRA 49 CFR §213.119 · NEUTRAL TEMP LOCK"
                    drawingNumber="BPE-44-38"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <PrimarySourceProofCard {...EP44_PROOF_FRA_CWR} />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b03_cwr_tracks_plate",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep44/plate_cwr_tracks.jpg"
                    fieldStamp="SUNLIT CWR TRACK BED · PRE-STRETCHED TO 35–40°C NEUTRAL TEMP"
                  >
                    <BrollKineticStatPill
                      eyebrow="STRESS-FREE SETPOINT"
                      value="35–40°C RNT"
                      sublabel="HYDRAULICALLY STRETCHED BEFORE BOLTING DOWN"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Pre-Stretched Neutral Lock Simulation */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 429}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_neutral_lock_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO MOVEMENT ALLOWED"
                    headline="TRAPPING 58 cm/km AS INTERNAL STRESS"
                    drawingNumber="BPE-44-39"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <ContinuousWeldedRailSim mode="neutral_lock" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_ties_aerial_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_21.mp4"
                    imageSrc={"media/ep44/broll_21_poster.jpg"}
                    fieldStamp="300 kg CONCRETE SLEEPERS · INTERLOCKING ANGULAR GRANITE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LATERAL ANCHOR"
                      value={"300\u00A0kg TIES"}
                      sublabel="BURIED IN SHARP CRUSHED GRANITE BALLAST"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_rnt_flap",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WINTER TENSION · SUMMER COMPRESSION"
                    headline="LOCKED HIGH SO SUMMER PEAKS STAY SAFE"
                    drawingNumber="BPE-44-40"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="NEUTRAL TEMP LOCK"
                        fromValue="15°C"
                        toValue="38°C"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="STEEL STRENGTH ASYMMETRY"
                        title="TENSION SAFE · BUCKLE DEADLY"
                        statBadge={"20\u00A0kN CLIPS"}
                        accent="brass"
                        width={520}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Steel handles winter tension like a giant guitar string far better than summer compression, so crews bias RNT warm.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Hardware Detail — PandrolClipRailFootCad3D */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 405}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b05_pandrol_cad3d",
                startFrame: g4[0],
                render: () => <PandrolClipRailFootCad3D />,
              },
              {
                id: "ch05_b05_autumn_reuse_broll",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_07.mp4"
                    imageSrc={"media/ep44/broll_07_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="WEATHERED TRACK BED · CLIPS + SLEEPERS + ANGULAR BALLAST"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/pandrol_rail_cutout.png"
                      label="20 kN PER PANDROL SPRING CLIP"
                      position="bottom-right"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b05_specimen_stage3",
                startFrame: g4[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-44"
                    specimenName="STEEL-ON-STEEL SELF-STEERING ARCHITECTURE"
                    stages={EP44_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.82}
                    renderSpecimenSvg={renderEp44SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: Deadly 100-Ton Sun Kink past 55°C */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 574}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b06_sunkink_sim",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THERMAL BUCKLE FAILURE"
                    headline="PAST 55°C, 100 t SNAPS TRACK SIDEWAYS"
                    drawingNumber="BPE-44-41"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <ContinuousWeldedRailSim mode="sun_kink" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b06_winter_vs_summer_versus",
                startFrame: g5[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="EXTREME SEASONAL STRESS"
                    headline="FREEZING GUITAR STRING VS 100-TON SUN KINK"
                    drawingNumber="BPE-44-42"
                    tone="cyanotype"
                    leftCard={{
                      eyebrow: "FREEZING WINTER NIGHT",
                      title: "TAUT AXIAL TENSION",
                      statBadge: "PULLS STRAIGHT",
                      accent: "brass",
                      body: "Cold contracts the locked ribbon cleanly in tension; straight steel stays aligned even under heavy pull.",
                    }}
                    rightCard={{
                      eyebrow: "HEATWAVE > 55°C",
                      title: "100 t COMPRESSION",
                      statBadge: "SUN KINK",
                      accent: "crimson",
                      debunked: true,
                      body: "If rain washes away ballast shoulders past 55°C, compressive energy violently snaps the track into an S-bend.",
                    }}
                    cutoutSrc="media/ep44/pandrol_rail_cutout.png"
                  />
                ),
              },
              {
                id: "ch05_b06_sunkink_card",
                startFrame: g5[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BALLAST SHOULDER INTEGRITY"
                    headline="ANGULAR GRANITE HOLDS BACK 100 TONS"
                    drawingNumber="BPE-44-43"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep44/pandrol_rail_cutout.png")}
                        style={{ width: 390, height: 390, objectFit: "contain", filter: "drop-shadow(0 22px 34px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="FINAL QUESTION"
                        title="WHERE DOES STEEL FINALLY QUIT?"
                        statBadge="3 HARD WALLS"
                        accent="crimson"
                        width={520}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Smooth steel wheels conquer curves and continents — until steep grades, tight subways, and 400 km/h air drag draw the line.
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
