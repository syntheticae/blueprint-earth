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
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import timelineRaw from "../../data/ep44_timeline.json";
import {
  EP44_ADHESION_BAR_ITEMS,
  EP44_SFX,
  buildShotGrid,
  createEp44TimelineHelpers,
} from "./ep44Data";
import { HertzianContactPatchSim } from "./Ep44Sims";
import { SpecimenSpine } from "../../components/v10";
import { EP44_SPECIMEN_STAGES, renderEp44SpecimenSvg } from "./Ep44Specimen";

const TRANS = 16;
const { getEp44Chapter } = createEp44TimelineHelpers(timelineRaw);

export const Ep44Chapter03: React.FC = () => {
  const ch = getEp44Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 5 transitions, 20 shots (2+4+3+3+4+4), every shot <= 6.2s!
  // 8 B-roll clips (3x 1st-use b07, b11, b18 + 5x 2nd-use from Ch01 w/ startFromSec=1.2: b01, b02, b09, b16, b20)
  // ZERO overlap with Ch02!
  const g0 = buildShotGrid(seqDur[0] ?? 301, 2);
  const g1 = buildShotGrid(seqDur[1] ?? 758, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 392, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 445, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 631, 4);
  const g5 = buildShotGrid(seqDur[5] ?? 589, 4);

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
          { file: EP44_SFX.impact, startFrame: (seqDur[0] ?? 301) + g1[1], durationFrames: 30, volume: 0.13 },
          { file: EP44_SFX.tick, startFrame: (seqDur[0] ?? 301) + (seqDur[1] ?? 758) + g2[1] - TRANS * 2, durationFrames: 30, volume: 0.13 },
          {
            file: EP44_SFX.snap,
            startFrame: (seqDur[0] ?? 301) + (seqDur[1] ?? 758) + (seqDur[2] ?? 392) + (seqDur[3] ?? 445) - TRANS * 4 + g4[1],
            durationFrames: 30,
            volume: 0.12,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Rigid Steel Squishes Like Stiff Rubber */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 301}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_freight_reuse_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_01.mp4"
                    imageSrc={"media/ep44/broll_01_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="HEAVY HAUL MAINLINE · 15 t PER FORGED STEEL WHEEL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="AXLE LOAD"
                      value={"15\u00A0t / WHEEL"}
                      sublabel="STEEL ELASTICALLY DEFORMS ON CONTACT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_rigid_myth_card",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MATERIAL SURPRISE"
                    headline="FORGED STEEL SQUISHES LIKE STIFF RUBBER"
                    drawingNumber="BPE-44-15"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep44/freight_loco_cutout.png")}
                        style={{ width: 470, height: 350, objectFit: "contain", filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="RIGID BODY MYTH"
                        title="ZERO DEFORMATION"
                        statBadge="DEBUNKED"
                        accent="crimson"
                        debunked
                        width={500}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Under 15 tons per wheel, both steel wheel tread and rail crown flatten microscopically into a pressurized oval footprint.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Hertz (1881) — 1.3 cm2 Patch & 1,100 MPa Stress */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 758}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_hertz_sim_dime",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HEINRICH HERTZ (1881)"
                    headline="15 TONS SQUEEZED THROUGH 1.3 cm² OF STEEL"
                    drawingNumber="BPE-44-16"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <HertzianContactPatchSim mode="dime_stress" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b02_railyard_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_11.mp4"
                    imageSrc={"media/ep44/broll_11_poster.jpg"}
                    fieldStamp="MAINLINE RAIL YARD · 11,000× ATMOSPHERIC PRESSURE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LOCALIZED CONTACT STRESS"
                      value={"1,100\u00A0MPa"}
                      sublabel="OVER 11,000× SEA-LEVEL AIR PRESSURE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_specimen_stage1",
                startFrame: g1[2],
                render: () => <SpecimenSpine
                    specimenCode="BPE-44"
                    specimenName="STEEL-ON-STEEL SELF-STEERING ARCHITECTURE"
                    stages={EP44_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.4}
                    renderSpecimenSvg={renderEp44SpecimenSvg}
                  />,
              },
              {
                id: "ch03_b02_alpine_reuse_broll",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_02.mp4"
                    imageSrc={"media/ep44/broll_02_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="MOUNTAIN HAUL · ELASTIC STEEL SPRINGS RIGHT BACK"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/wheelset_cutaway_cutout.png"
                      label="1.3 cm² — SMALLER THAN A DIME"
                      position="bottom-right"
                      accent="brass"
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

        {/* BEAT 03: 10x Lower Rolling Resistance — 1 Locomotive = 300+ Semi-Trucks */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 392}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03_rolling_drag_versus",
                startFrame: g2[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="ROLLING RESISTANCE ADVANTAGE"
                    headline="STEEL-ON-STEEL CUTS ROLLING DRAG BY 10×"
                    drawingNumber="BPE-44-17"
                    tone="cyanotype"
                    leftCard={{
                      eyebrow: "HIGHWAY RUBBER TIRE",
                      title: "CONSTANT FLEX HEAT",
                      statBadge: "C_rr = 0.010",
                      accent: "crimson",
                      debunked: true,
                      body: "Squishy rubber sidewalls waste huge fuel energy deforming continuously against hot highway asphalt.",
                    }}
                    rightCard={{
                      eyebrow: "FORGED STEEL ON RAIL",
                      title: "MICRO-ELASTIC REBOUND",
                      statBadge: "C_rr = 0.001",
                      accent: "brass",
                      body: "Steel snaps right back with minimal hysteresis — one locomotive hauls 300+ semi-trucks' worth of cargo.",
                    }}
                    cutoutSrc="media/ep44/freight_loco_cutout.png"
                  />
                ),
              },
              {
                id: "ch03_b03_bridge_topdown_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_18.mp4"
                    imageSrc={"media/ep44/broll_18_poster.jpg"}
                    fieldStamp="LONG-DISTANCE CORRIDOR · 1 LOCOMOTIVE = 300+ TRUCKS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FREIGHT EQUIVALENCE"
                      value="300+ TRUCKS"
                      sublabel="HAULED BY ONE DIESEL-ELECTRIC LOCOMOTIVE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03_forest_reuse_broll",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_09.mp4"
                    imageSrc={"media/ep44/broll_09_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="FORESTED GRADE · MODEST DRY ADHESION μ = 0.30"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/freight_loco_cutout.png"
                      label="DRY STEEL FRICTION: μ ≈ 0.30"
                      position="bottom-right"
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

        {/* BEAT 04: The Autumn Catch — Modest Dry Friction */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 445}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_adhesion_bar_chart",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE AUTUMN ADHESION CLIFF"
                    headline="WET LEAVES CRUSH RAIL GRIP OVER 7×"
                    drawingNumber="BPE-44-18"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <BlueprintBarChart
                      title="WHEEL-RAIL FRICTION COEFFICIENT (μ)"
                      rows={EP44_ADHESION_BAR_ITEMS}
                      maxValue={0.35}
                      width={1180}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b04_autumn_leaves_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_07.mp4"
                    imageSrc={"media/ep44/broll_07_poster.jpg"}
                    fieldStamp="AUTUMN TRACKSIDE · FALLEN LEAVES ON STEEL RAIL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ADHESION COLLAPSE"
                      value="μ = 0.04"
                      sublabel="OVER 7× SLICKER THAN DRY STEEL · WORSE THAN ICE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_scurve_reuse_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_16.mp4"
                    imageSrc={"media/ep44/broll_16_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="VALLEY GRADE · LOW FRICTION TRIPLES BRAKING DISTANCE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/wheelset_cutaway_cutout.png"
                      label="3× LONGER STOPPING DISTANCE"
                      position="bottom-right"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Black Pectin Glaze Crisis & Quartz Sand Blast */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 631}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05_leaf_glaze_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PRESSURE-COOKED FOLIAGE"
                    headline="1,100 MPa BAKES LEAVES INTO BLACK GLAZE"
                    drawingNumber="BPE-44-19"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <HertzianContactPatchSim mode="leaf_glaze" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_friction_flap",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SLICKER THAN WET ICE"
                    headline="ADHESION PLUNGES OVER 7× IN SECONDS"
                    drawingNumber="BPE-44-20"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="WHEEL-RAIL FRICTION"
                        fromValue="μ = 0.30"
                        toValue="μ = 0.04"
                        flipFrame={2}
                        accent="crimson"
                        width={440}
                        fontSize={62}
                      />
                      <BlueprintSpecCard
                        eyebrow="CHEMICAL BOND"
                        title="HARD PECTIN FILM"
                        statBadge="7.5× DROP"
                        accent="crimson"
                        width={500}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        15-ton wheels crush wet leaves at 1,100 MPa into a Teflon-slick black glaze bonded straight onto the rail crown.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_snow_reuse_broll",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_20.mp4"
                    imageSrc={"media/ep44/broll_20_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="WINTER & AUTUMN GRADES · PNEUMATIC QUARTZ SANDERS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TRACTION RESCUE"
                      value="QUARTZ SAND"
                      sublabel="BLASTED INCHES AHEAD OF SPINNING TREAD"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b05_leaf_sim_sand",
                startFrame: g4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PNEUMATIC SAND NOZZLES"
                    headline="DRY QUARTZ GRIT CHEWS THROUGH THE GLAZE"
                    drawingNumber="BPE-44-21"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <HertzianContactPatchSim mode="leaf_glaze" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: Flat Spots + Open Loop #2 (180 km/h Violent Hunting) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 589}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b06_flatspot_card",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHEEL SLIDE DAMAGE"
                    headline="LOCKED WHEELS GRIND PERMANENT FLAT SPOTS"
                    drawingNumber="BPE-44-22"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep44/wheelset_cutaway_cutout.png")}
                        style={{ width: 510, height: 380, objectFit: "contain", filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="METALLURGICAL SCAR"
                        title="WHEEL FLATS HAMMER RAILS"
                        statBadge="3× BRAKE DIST"
                        accent="crimson"
                        width={500}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Once a sliding wheel shaves a flat chord onto its circular rim, every revolution slams the track like a sledgehammer.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b06_sand_cure_versus",
                startFrame: g5[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="AUTUMN RECOVERY"
                    headline="UNSANDED SLIDE VS PNEUMATIC QUARTZ SAND"
                    drawingNumber="BPE-44-23"
                    tone="obsidian-lab"
                    leftCard={{
                      eyebrow: "PECTIN GLAZE",
                      title: "SLIP & FLAT SPOTS",
                      statBadge: "μ = 0.04",
                      accent: "crimson",
                      debunked: true,
                      body: "Unchecked leaf glaze triples stopping distance and burns costly flat chords into forged steel wheels.",
                    }}
                    rightCard={{
                      eyebrow: "AIR SAND NOZZLES",
                      title: "CRUSHED QUARTZ GRIT",
                      statBadge: "μ = 0.22",
                      accent: "brass",
                      body: "Compressed air shoots dry silica straight into the wheel-rail nip, biting through pectin glaze on contact.",
                    }}
                    cutoutSrc="media/ep44/wheelset_cutaway_cutout.png"
                  />
                ),
              },
              {
                id: "ch03_b06_loop_180_flap",
                startFrame: g5[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OPEN LOOP · THE SPEED CRISIS"
                    headline="PAST 180 km/h, SELF-STEERING TURNS VIOLENT"
                    drawingNumber="BPE-44-24"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="CRITICAL SPEED"
                        fromValue={"080\u00A0km/h"}
                        toValue={"180\u00A0km/h"}
                        flipFrame={2}
                        accent="crimson"
                        width={460}
                        fontSize={56}
                      />
                      <BlueprintSpecCard
                        eyebrow="CHAPTER 04 TEASER"
                        title="KLINGEL HUNTING INSTABILITY"
                        statBadge="RAIL TO RAIL"
                        accent="crimson"
                        width={500}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        The exact conical taper that saves trains on curves suddenly tries to shake high-speed express cars clean off straight track.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b06_shinkansen_teaser",
                startFrame: g5[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · TAMING THE CONE AT 320 km/h"
                    headline="HOW SHINKANSEN & TGV CURED HUNTING"
                    drawingNumber="BPE-44-25"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 42, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep44/shinkansen_nose_cutout.png")}
                        style={{ width: 520, height: 320, objectFit: "contain", filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="HIGH-SPEED PHYSICS"
                        title="1883 WAVE EQUATION"
                        statBadge={"320\u00A0km/h"}
                        accent="brass"
                        width={480}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Engineers didn't ditch conical wheels to go faster — they surgically re-tuned the cone, bushings, and oil dampers.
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
