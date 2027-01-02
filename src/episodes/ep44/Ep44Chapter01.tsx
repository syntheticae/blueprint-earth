import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  LiveFootageKineticSlam,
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
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import timelineRaw from "../../data/ep44_timeline.json";
import { EP44_SFX, buildShotGrid, createEp44TimelineHelpers } from "./ep44Data";
import { SpecimenSpine } from "../../components/v10";
import { EP44_SPECIMEN_STAGES, renderEp44SpecimenSvg } from "./Ep44Specimen";

const TRANS = 16;
const { getEp44Chapter } = createEp44TimelineHelpers(timelineRaw);

export const Ep44Chapter01: React.FC = () => {
  const ch = getEp44Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions, 16 shots (4+3+3+3+3): >= 7 rapid cuts in Ch01 0-30s!
  // 6 1st-use landscape B-roll clips (startFromSec=0): b01, b02, b09, b16, b20, b13
  const g0 = buildShotGrid(seqDur[0] ?? 331, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 453, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 330, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 469, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 555, 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting={EP44_SFX.snap}
        sceneFoleyCues={[
          { file: EP44_SFX.tick, startFrame: g0[2], durationFrames: 30, volume: 0.13 },
          { file: EP44_SFX.click, startFrame: (seqDur[0] ?? 331) + g1[1], durationFrames: 30, volume: 0.13 },
          {
            file: EP44_SFX.clank,
            startFrame: (seqDur[0] ?? 331) + (seqDur[1] ?? 453) + (seqDur[2] ?? 330) - TRANS * 2,
            durationFrames: 30,
            volume: 0.12,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: LiveFootageKineticSlam Cold Open — 10,000-Ton Freight Curve Paradox */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 331}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b01_kinetic_slam_open",
                startFrame: g0[0],
                render: () => (
                  <LiveFootageKineticSlam
                    videoSrc="media/ep44/broll_01.mp4"
                    imageSrc={"media/ep44/broll_01_poster.jpg"}
                    lightingMode="daylight"
                    eyebrow={"10,000\u00A0t FREIGHT · ZERO GEARS"}
                    lines={["WELDED", "SOLID"]}
                    subline="NO STEERING WHEEL · NO DIFFERENTIAL · NO FLANGE TOUCH"
                  />
                ),
              },
              {
                id: "ch01_b01_alpine_curve_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_02.mp4"
                    imageSrc={"media/ep44/broll_02_poster.jpg"}
                    fieldStamp="ALPINE CURVE CORRIDOR · SELF-STEERING SOLID AXLES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="MOVING MASS"
                      value={"10,000\u00A0t"}
                      sublabel="ROUNDING CURVES WITHOUT A STEERING WHEEL"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_steering_flap_punch",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE MOUNTAIN CURVE MYSTERY"
                    headline="10,000 TONS WITH ZERO STEERING LINKAGE"
                    drawingNumber="BPE-44-01A"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep44/wheelset_cutaway_cutout.png")}
                        style={{ width: 470, height: 350, objectFit: "contain", filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSplitFlap
                        label="STEERING GEARS"
                        fromValue="02 WHEELS"
                        toValue="00 GEARS"
                        flipFrame={2}
                        accent="crimson"
                        width={430}
                        fontSize={58}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b01_versus_car_vs_train",
                startFrame: g0[3],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="MECHANICAL PARADOX"
                    headline="LOCKED CAR AXLE VS FREIGHT WHEELSET"
                    drawingNumber="BPE-44-01"
                    tone="obsidian-lab"
                    leftCard={{
                      eyebrow: "LOCKED CAR AXLE",
                      title: "INSTANT TIRE SKID",
                      statBadge: "CRASHES ON TURN 1",
                      accent: "crimson",
                      debunked: true,
                      body: "Car differentials exist purely so outer tires can spin faster than inner tires on every bend.",
                    }}
                    rightCard={{
                      eyebrow: "RAILWAY WHEELSET",
                      title: "FORGED SOLID BAR",
                      statBadge: "IDENTICAL RPM",
                      accent: "brass",
                      body: "Both forged steel train wheels press solidly onto one rigid axle with zero gears inside.",
                    }}
                    cutoutSrc="media/ep44/wheelset_cutaway_cutout.png"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Solid Forged Axle Paradox — Zero Steering Linkage */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 453}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b02_forest_curve_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_09.mp4"
                    imageSrc={"media/ep44/broll_09_poster.jpg"}
                    fieldStamp="CONTINUOUS MOUNTAIN BEND · ZERO STEERING LINKAGE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/wheelset_cutaway_cutout.png"
                      label="ZERO STEERING WHEEL IN CAB"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b02_loco_flap_stage",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="UNDER THE LOCOMOTIVE FLOOR"
                    headline="BOTH WHEELS SPIN AT ONE EXACT SPEED"
                    drawingNumber="BPE-44-02"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep44/freight_loco_cutout.png")}
                        style={{ width: 420, height: 320, objectFit: "contain", filter: "drop-shadow(0 22px 34px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSplitFlap
                        label="DIFFERENTIAL GEARS"
                        fromValue="04 GEARS"
                        toValue="00 GEARS"
                        flipFrame={2}
                        accent="crimson"
                        width={420}
                        fontSize={60}
                      />
                      <BlueprintSpecCard
                        eyebrow="RIGID FORGED STEEL"
                        title="ONE SOLID BAR"
                        statBadge="1:1 RPM LOCK"
                        accent="brass"
                        width={430}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Left and right wheels are interference-fitted onto one solid forged steel axle that never unlocks on curves.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b02_valley_scurve_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_16.mp4"
                    imageSrc={"media/ep44/broll_16_poster.jpg"}
                    fieldStamp="LONG VALLEY S-CURVE · THOUSANDS OF RIGID AXLES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="OUTER VS INNER RAIL"
                      value="LONGER ARC"
                      sublabel="OUTER WHEEL MUST COVER MORE TRACK"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: The Inner Rim Flange Myth */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 330}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b03_flange_myth_card",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE POPULAR ASSUMPTION"
                    headline="DO RIM FLANGES SHOVE TRAINS ON BENDS?"
                    drawingNumber="BPE-44-03"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep44/wheelset_cutaway_cutout.png")}
                        style={{ width: 520, height: 390, objectFit: "contain", filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="COMMON MYTH"
                        title="FLANGE STEERING"
                        statBadge="MYTH DEBUNKED"
                        accent="crimson"
                        debunked
                        width={540}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Almost everyone points straight at the inner metal lip and assumes it pushes 10,000 tons around steel corners.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b03_wheel_closeup_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_13.mp4"
                    imageSrc={"media/ep44/broll_13_poster.jpg"}
                    fieldStamp="TRACK-LEVEL WHEEL BOGIE · SMOOTH ROLLING CONTACT"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/bogie_damper_cutout.png"
                      label="FLANGE IS LAST-RESORT GUARDRAIL"
                      position="bottom-right"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b03_snow_curve_broll",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_20.mp4"
                    imageSrc={"media/ep44/broll_20_poster.jpg"}
                    fieldStamp="HIGH-GRADE ALPINE CURVE · SILENT TRACKING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NORMAL CURVE GAP"
                      value="DAYLIGHT"
                      sublabel="FLANGE STAYS CLEAR OF RAIL SIDE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Why Flange Steering Would Climb & Derail */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 469}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b04_flange_climb_versus",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="STEEL-ON-STEEL PHYSICS"
                    headline="WHY FLANGE STEERING DESTROYS TRACKS"
                    drawingNumber="BPE-44-04"
                    tone="obsidian-lab"
                    leftCard={{
                      eyebrow: "HARD FLANGE CONTACT",
                      title: "FLANGE CLIMB RISK",
                      statBadge: "DERAILMENT",
                      accent: "crimson",
                      debunked: true,
                      body: "Biting steel lips overheat, shriek at highway speed, and climb straight up and over the rail head.",
                    }}
                    rightCard={{
                      eyebrow: "TUNED MAINLINE CURVE",
                      title: "CLEAN AIR GAP",
                      statBadge: "ZERO SCRAPE",
                      accent: "brass",
                      body: "A crisp sliver of daylight sits between flange and rail side — rims act strictly as emergency backstops.",
                    }}
                    cutoutSrc="media/ep44/freight_loco_cutout.png"
                  />
                ),
              },
              {
                id: "ch01_b04_canyon_plate_proof",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep44/plate_canyon_curve.jpg"
                    fieldStamp="ALPINE FREIGHT CORRIDOR · 10,000 t SELF-CENTERING"
                  >
                    <BrollKineticStatPill
                      eyebrow="EMERGENCY BACKSTOP ONLY"
                      value="ZERO TOUCH"
                      sublabel="GEOMETRY STEERS BEFORE FLANGES ENGAGE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b04_tread_clue_card",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HIDDEN IN PLAIN SIGHT"
                    headline="THE STEERING ENGINE IS THE WHEEL TREAD"
                    drawingNumber="BPE-44-05"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep44/wheelset_cutaway_cutout.png")}
                        style={{ width: 520, height: 390, objectFit: "contain", filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="NEXT REVEAL"
                        title="SUBTLE CONICAL SLOPE"
                        statBadge="1:20 TAPER"
                        accent="brass"
                        width={520}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Machined straight into the rolling steel surface is a three-degree geometry trick that turns a solid axle into a self-steering compass.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: SpecimenSpine Stage 0 — Full Railway Architecture Roadmap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 555}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b05_specimen_stage0",
                startFrame: g4[0],
                render: () => <SpecimenSpine
                    specimenCode="BPE-44"
                    specimenName="STEEL-ON-STEEL SELF-STEERING ARCHITECTURE"
                    stages={EP44_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.2}
                    renderSpecimenSvg={renderEp44SpecimenSvg}
                  />,
              },
              {
                id: "ch01_b05_bridge_flap",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CHAPTER 02 PREVIEW"
                    headline="THREE DEGREES THAT GUIDE CONTINENTS"
                    drawingNumber="BPE-44-06"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 42, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="WHEEL TREAD TAPER"
                        fromValue="1:00 FLAT"
                        toValue="1:20 CONE"
                        flipFrame={2}
                        accent="brass"
                        width={460}
                        fontSize={58}
                      />
                      <BlueprintSpecCard
                        eyebrow="AUTOMATIC DIFFERENTIAL"
                        title="ZERO JOINTS OR SENSORS"
                        statBadge="3° SLOPE"
                        accent="brass"
                        width={500}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Without a single gear, hinge, or computer, subtle geometry turns a rigid bar of forged steel around mountain bends.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b05_specimen_reprise",
                startFrame: g4[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-44"
                    specimenName="STAGE 01 · THE CONICAL SOLID-AXLE WHEELSET"
                    stages={EP44_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.2}
                    renderSpecimenSvg={renderEp44SpecimenSvg}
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
