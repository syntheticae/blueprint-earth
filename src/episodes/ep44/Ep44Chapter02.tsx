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
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { PrimarySourceProofCard } from "../../components/v9";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import timelineRaw from "../../data/ep44_timeline.json";
import {
  EP44_PROOF_AAR_CONICITY,
  EP44_SFX,
  buildShotGrid,
  createEp44TimelineHelpers,
} from "./ep44Data";
import { ConicalWheelsetAxleCad3D } from "./Ep44Cad3D";
import { ConicalTaperSteeringSim } from "./Ep44Sims";

const TRANS = 16;
const { getEp44Chapter } = createEp44TimelineHelpers(timelineRaw);

export const Ep44Chapter02: React.FC = () => {
  const ch = getEp44Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions, 17 shots (3+5+3+3+3), every shot <= 5.6s!
  // 7 1st-use landscape B-roll clips (startFromSec=0, ZERO overlap with Ch01): b04, b05, b14, b17, b12, b19, b10
  const g0 = buildShotGrid(seqDur[0] ?? 516, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 823, 5);
  const g2 = buildShotGrid(seqDur[2] ?? 520, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 500, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 330, 3);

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
          { file: EP44_SFX.click, startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: EP44_SFX.tick, startFrame: (seqDur[0] ?? 516) + g1[2], durationFrames: 30, volume: 0.13 },
          {
            file: EP44_SFX.ping,
            startFrame: (seqDur[0] ?? 516) + (seqDur[1] ?? 823) + g2[1] - TRANS * 2,
            durationFrames: 30,
            volume: 0.12,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Failed Naive Idea — Flat Tin Cans on a Stick */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 516}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_snow_scurve_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_04.mp4"
                    imageSrc={"media/ep44/broll_04_poster.jpg"}
                    fieldStamp="SWISS ALPINE S-CURVE · OUTER RAIL ALWAYS LONGER"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE GEOMETRY TRAP"
                      value="FLAT CYLINDER"
                      sublabel="OUTER RAIL FORMS A LONGER ARC THAN INNER"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_flat_fail_sim",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NAIVE CYLINDER FAILURE"
                    headline="WHY FLAT WHEELS DRAG AND JUMP OFF CURVES"
                    drawingNumber="BPE-44-07"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <ConicalTaperSteeringSim mode="flat_fail" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b01_lake_bend_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_05.mp4"
                    imageSrc={"media/ep44/broll_05_poster.jpg"}
                    fieldStamp="SHORELINE CURVE · FLAT CYLINDERS WOULD BIND HERE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/wheelset_cutaway_cutout.png"
                      label="EQUAL RADII = INSTANT SKID"
                      position="bottom-right"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Rim-to-Rim Coffee Cups — 1:20 Outward Taper + 1:40 Rail Cant */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 823}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_cups_versus",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE COFFEE-CUP BREAKTHROUGH"
                    headline="FLAT CANS VS RIM-TO-RIM CONICAL TAPER"
                    drawingNumber="BPE-44-08"
                    tone="cyanotype"
                    leftCard={{
                      eyebrow: "FLAT CYLINDER",
                      title: "CONSTANT RADIUS",
                      statBadge: "BINDS & JUMPS",
                      accent: "crimson",
                      debunked: true,
                      body: "Both wheels travel identical distance per turn, forcing violent sideways slip around every corner.",
                    }}
                    rightCard={{
                      eyebrow: "RIM-TO-RIM CONES",
                      title: "1:20 OUTWARD TAPER",
                      statBadge: "WIDER AT FLANGE",
                      accent: "brass",
                      body: "Machined wider near the inner flange and narrower outward so tiny sideways shifts vary rolling diameter.",
                    }}
                    cutoutSrc="media/ep44/wheelset_cutaway_cutout.png"
                  />
                ),
              },
              {
                id: "ch02_b02_wheelset_cad3d",
                startFrame: g1[1],
                render: () => <ConicalWheelsetAxleCad3D />,
              },
              {
                id: "ch02_b02_aar_source_proof",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GLOBAL ENGINEERING STANDARD"
                    headline="AAR M-107 & EN 13715 CONICAL PROFILE"
                    drawingNumber="BPE-44-09"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <PrimarySourceProofCard {...EP44_PROOF_AAR_CONICITY} />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b02_emerald_curve_broll",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_14.mp4"
                    imageSrc={"media/ep44/broll_14_poster.jpg"}
                    fieldStamp="ALPINE CURVE · 1:40 INWARD RAIL CANT CENTERS CONTACT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RAIL HEAD TILT"
                      value="1:40 CANT"
                      sublabel="RAILS TILT INWARD TO MATCH WHEEL CONE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_station_broll",
                startFrame: g1[4],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_19.mp4"
                    imageSrc={"media/ep44/broll_19_poster.jpg"}
                    fieldStamp="STATION APPROACH · 3° TAPER LOOKS FLAT TO NAKED EYE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/wheelset_cutaway_cutout.png"
                      label="ONLY 3° SLOPE · HUGE EFFECT"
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

        {/* BEAT 03: Live 5 mm Shift Mechanics — ConicalTaperSteeringSim */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 520}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_conical_steer_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AUTOMATIC SOLID-AXLE DIFFERENTIAL"
                    headline="5 mm SHIFT CREATES TWO ROLLING CIRCLES"
                    drawingNumber="BPE-44-10"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <ConicalTaperSteeringSim mode="conical_steer" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b03_snow_arc_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_17.mp4"
                    imageSrc={"media/ep44/broll_17_poster.jpg"}
                    fieldStamp="CLEAN GEOMETRIC CURVE ARC · OUTER WHEEL CLIMBS CONE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LATERAL AXLE SHIFT"
                      value={"5\u00A0mm"}
                      sublabel="OUTER CLIMBS THICKER · INNER DROPS NARROWER"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b03_shift_flap_card",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DIFFERENTIAL WITHOUT GEARS"
                    headline="OUTER WHEEL COVERS MORE TRACK PER TURN"
                    drawingNumber="BPE-44-11"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="NATURAL CURVE RADIUS"
                        fromValue={"0,000\u00A0m"}
                        toValue={"1,400\u00A0m"}
                        flipFrame={2}
                        accent="brass"
                        width={460}
                        fontSize={58}
                      />
                      <BlueprintSpecCard
                        eyebrow="EXACT CONICITY MATH"
                        title="R = L · r₀ / (2 · γ · Δy)"
                        statBadge={"Δy = 5\u00A0mm"}
                        accent="brass"
                        width={510}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        On a 1:20 cone, shifting just 5 mm outward matches the exact circumference difference of a 1,400 m curve with zero slip.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Proof & Self-Centering Stability */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 500}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_truss_bridge_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_12.mp4"
                    imageSrc={"media/ep44/broll_12_poster.jpg"}
                    fieldStamp="RIVER TRUSS BRIDGE · SELF-CENTERING AXLES"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/bogie_damper_cutout.png"
                      label="ZERO FLANGE SCRAPE ON BENDS"
                      position="bottom-right"
                      accent="brass"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b04_conical_sim_reprise",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PASSIVE FEEDBACK LOOP"
                    headline="EVEN A TRACK BUMP SELF-CENTERS THE AXLE"
                    drawingNumber="BPE-44-12"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <ConicalTaperSteeringSim mode="conical_steer" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_viaduct_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_10.mp4"
                    imageSrc={"media/ep44/broll_10_poster.jpg"}
                    fieldStamp="ALPINE CONCRETE VIADUCT · CONTINUOUS CURVE TRACKING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PASSIVE SELF-CENTERING"
                      value="AUTO-STEER"
                      sublabel="CONES ALWAYS GUIDE AXLE BACK TO MIDDLE"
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

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Open Loop #1 — 15 Tons Balancing on a Patch Smaller Than a Dime */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 330}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b05_open_loop_flap",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE HIDDEN CONTACT PARADOX"
                    headline="15 TONS BALANCED SMALLER THAN A DIME"
                    drawingNumber="BPE-44-13"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="CONTACT FOOTPRINT"
                        fromValue={"9.9\u00A0cm²"}
                        toValue={"1.3\u00A0cm²"}
                        flipFrame={2}
                        accent="crimson"
                        width={440}
                        fontSize={62}
                      />
                      <BlueprintSpecCard
                        eyebrow="OPEN QUESTION"
                        title="WHY DOESN'T STEEL CRUSH?"
                        statBadge={"15\u00A0t / WHEEL"}
                        accent="crimson"
                        width={500}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Steer 10,000 tons cleanly around curves — then look straight down at the tiny sliver of metal holding all that weight up.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_cutout_bridge",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · HERTZIAN CONTACT MECHANICS"
                    headline="RIGID STEEL ACTUALLY SQUISHES LIKE RUBBER"
                    drawingNumber="BPE-44-14"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep44/freight_loco_cutout.png")}
                        style={{ width: 470, height: 350, objectFit: "contain", filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="CHAPTER 03"
                        title="1,100 MPa CONTACT STRESS"
                        statBadge="< 1 DIME"
                        accent="brass"
                        width={490}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Inside that microscopic oval lives a 10× efficiency superpower — and one fatal autumn weakness.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_wheelset_cad_closing",
                startFrame: g4[2],
                render: () => <ConicalWheelsetAxleCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
