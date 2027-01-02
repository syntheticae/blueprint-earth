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
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import timelineRaw from "../../data/ep43_timeline.json";
import { createEp43TimelineHelpers } from "./ep43Data";
import { ClimbingCollarCad3D } from "./Ep43Cad3D";
import { KangarooRoofDisassemblySim } from "./Ep43Sims";
import { EP43_SPECIMEN_STAGES, renderEp43SpecimenSvg } from "./Ep43Specimen";

const TRANS = 16;
const { getEp43Chapter } = createEp43TimelineHelpers(timelineRaw);

export const Ep43Chapter05: React.FC = () => {
  const ch = getEp43Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions -> 3+7+3+4+2 = 19 shots (every hold <= 5.87s; every 2nd-use B-roll <= 4.67s <= 4.8s!)
  // 8 live B-roll clips (42.1%!): 1 1st-use (b20 @ startFromSec=0) + 7 2nd-use (b05, b08, b10, b11, b17, b18, b19 @ startFromSec=1.0)
  // + 1 static documentary plate max (plate_03_rooftop_derrick.jpg on Beat 04 derrick disassembly).
  // ZERO overlap with Ch04 or Ch06!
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
          { file: "audio/sfx/hud_tick.wav", startFrame: 140, durationFrames: 30, volume: 0.13 },
          {
            file: "audio/sfx/caliper_click.wav",
            startFrame: (seqDur[0] ?? 483) + 390,
            durationFrames: 30,
            volume: 0.13,
          },
          {
            file: "audio/sfx/breaker_snap.wav",
            startFrame: (seqDur[0] ?? 483) + (seqDur[1] ?? 912) + 140,
            durationFrames: 30,
            volume: 0.13,
          },
          {
            file: "audio/sfx/metal_clank.wav",
            startFrame: (seqDur[0] ?? 483) + (seqDur[1] ?? 912) + (seqDur[2] ?? 491) + 154,
            durationFrames: 30,
            volume: 0.13,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Past 300 m on Cramped Lots — Moving the Crane Inside the Elevator Core */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 483}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01_supertall_glass_reuse",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_17.mp4"
                    imageSrc="media/ep43/broll_17_poster.jpg"
                    fieldStamp="SUPERTALL URBAN FOOTPRINT · PAST 300 m EXTERNAL SIDEWALK MASTS STOP MAKING SENSE"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="INTERNAL CLIMBING SHIFT"
                      value={"300+\u00A0m"}
                      sublabel="DROPPED STRAIGHT INTO AN EMPTY ELEVATOR SHAFT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_specimen_s4",
                startFrame: 140,
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-43"
                    specimenName="SELF-CLIMBING TOWER CRANE"
                    stages={EP43_SPECIMEN_STAGES}
                    activeStageIndex={4}
                    stressLevel={0.62}
                    renderSpecimenSvg={renderEp43SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch05_b01_internal_climb_sim",
                startFrame: 312,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CENTRAL CONCRETE ELEVATOR CORE"
                    headline="DROPPED INSIDE THE ELEVATOR SHAFT"
                    drawingNumber="BPE-43-42"
                    tone="cyanotype"
                  >
                    <KangarooRoofDisassemblySim mode="internal_climb" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 25 m Steel Trunk & Two Hydraulic Floor Collars Inchworming Up the Core */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 912}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_concrete_core_reuse",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_05.mp4"
                    imageSrc="media/ep43/broll_05_poster.jpg"
                    fieldStamp="ZERO FULL-HEIGHT TOWER TO DIRT · STRUCTURAL CONCRETE CORE CARRIES THE CRANE"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="NO SIDEWALK MAST REQUIRED"
                      value={"25\u00A0m TRUNK"}
                      sublabel="HELD BY TWO HYDRAULIC FLOOR COLLARS IN WALL POCKETS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_collars_sim_dark",
                startFrame: 130,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CAST CONCRETE WALL POCKETS"
                    headline="2 FLOOR COLLARS WEDGE INTO CORE WALLS"
                    drawingNumber="BPE-43-43"
                    tone="obsidian-lab"
                  >
                    <KangarooRoofDisassemblySim mode="internal_climb" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_hydraulic_rams_reuse",
                startFrame: 260,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_10.mp4"
                    imageSrc="media/ep43/broll_10_poster.jpg"
                    fieldStamp="EVERY FEW STORIES · HYDRAULIC RAMS PUSH THE 25 m TRUNK TO THE NEXT FLOOR"
                    loopVideo={false}
                    startFromSec={1.0}
                  />
                ),
              },
              {
                id: "ch05_b02_hydraulic_collar_cad",
                startFrame: 390,
                render: () => <ClimbingCollarCad3D />,
              },
              {
                id: "ch05_b02_external_mast_reuse",
                startFrame: 520,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_08.mp4"
                    imageSrc="media/ep43/broll_08_poster.jpg"
                    fieldStamp="ABANDONING LOWER STORIES · SUPPORT DOGS SNAP UNDERNEATH ON CURED SLABS"
                    loopVideo={false}
                    startFromSec={1.0}
                  />
                ),
              },
              {
                id: "ch05_b02_trunk_length_flap",
                startFrame: 650,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STEEL INCHWORM ARCHITECTURE"
                    headline={"200\u00A0m STREET MAST → 25\u00A0m CORE TRUNK"}
                    drawingNumber="BPE-43-44"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_mast_section.png")}
                        style={{ width: 320, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="ACTIVE CRANE MAST"
                        fromValue={"200\u00A0m"}
                        toValue={"025\u00A0m"}
                        flipFrame={2}
                        accent="brass"
                        width={410}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="EVERY FEW CURED STORIES"
                        title="HYDRAULIC RAMS PUSH TRUNK UP"
                        statBadge="2 COLLARS"
                        accent="brass"
                        width={450}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Heavy steel support dogs snap onto cured floor slabs, leaving lower elevator shafts free for crews below.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_hoist_elevator_reuse",
                startFrame: 782,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_19.mp4"
                    imageSrc="media/ep43/broll_19_poster.jpg"
                    fieldStamp="PARALLEL CONSTRUCTION · ELEVATOR CREWS WIRE THE SHAFT RIGHT UNDERNEATH"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep43/cutout_climbing_collar.png"
                      label="INCHWORM"
                      sublabel="CRAWLS UP RIBS"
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

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: The Rooftop Trap — 80 t Crane Stranded 300 m Up With No Mast Underneath */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 491}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03_rooftop_skyline_reuse",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_18.mp4"
                    imageSrc="media/ep43/broll_18_poster.jpg"
                    fieldStamp="TOP ROOF SLAB CURED · 80 t CRANE STRANDED 300 m UP WITH ZERO MAST BELOW"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE FINAL ROOFTOP PUZZLE"
                      value={"80\u00A0t STRANDED"}
                      sublabel={"300\u00A0m UP · NO STREET RIG OR HELICOPTER CAN LIFT IT"}
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_rooftop_trap_versus",
                startFrame: 140,
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE ROOFTOP EXTRACTION PARADOX"
                    headline={"STRANDED 300\u00A0m UP: THE ROOFTOP TRAP"}
                    drawingNumber="BPE-43-45"
                    tone="obsidian-lab"
                    rightRevealStartFrame={4}
                    cutoutSrc="media/ep43/cutout_hook_block.png"
                    leftCard={{
                      eyebrow: "80-TON MAIN CRANE ON ROOF",
                      title: "NO MAST BELOW TO CLIMB DOWN",
                      statBadge: "80\u00A0t · 300\u00A0m",
                      accent: "crimson",
                      debunked: true,
                      body: "Street cranes stop at 100 m and heavy cargo helicopters max out near 20 t — never cleared over downtown.",
                    }}
                    rightCard={{
                      eyebrow: "RECURSIVE SHRINKING CRANES",
                      title: "15\u00A0t ROOF DERRICK → 2\u00A0t HOIST",
                      statBadge: "4-STEP EXIT",
                      accent: "brass",
                      body: "The giant hoists its own smaller replacement onto the roof, launching a cascading teardown straight into the freight elevator.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_b03_stepdown_preview_sim",
                startFrame: 316,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE ONLY WAY OFF A SUPERTALL ROOF"
                    headline="RECURSIVE SHRINKING-CRANE ESCAPE"
                    drawingNumber="BPE-43-46"
                    tone="cyanotype"
                  >
                    <KangarooRoofDisassemblySim mode="derrick_stepdown" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 15-Ton Rooftop Recovery Derrick Unbolts the 80-Ton Main Crane Piece by Piece */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 611}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_rigging_dismantle_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_20.mp4"
                    imageSrc="media/ep43/broll_20_poster.jpg"
                    fieldStamp="FINAL ACT OF THE GIANT · HOISTS PARTS FOR A 15 t RECOVERY DERRICK ONTO ROOF"
                    loopVideo={false}
                    startFromSec={0}
                  >
                    <BrollKineticStatPill
                      eyebrow="SHRINKING CRANE STEP 02"
                      value={"15\u00A0t DERRICK"}
                      sublabel="BOLTED ON ROOF TO UNBOLT THE 80 t MAIN CRANE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_rooftop_derrick_plate",
                startFrame: 154,
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep43/plate_03_rooftop_derrick.jpg"
                    fieldStamp="300 m ROOF DECK · 15 t RECOVERY DERRICK LOWERS COUNTERWEIGHTS & BOOM DOWN FACADE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep43/cutout_hook_block.png"
                      label={"15\u00A0t DERRICK"}
                      sublabel="UNBOLTS MAIN CRANE"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_stepdown_bar_chart",
                startFrame: 309,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RECURSIVE PIECE-WEIGHT CASCADE"
                    headline={"STEP-DOWN WEIGHT: 80\u00A0t TO 0.2\u00A0t PARTS"}
                    drawingNumber="BPE-43-47"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 34, width: "100%" }}>
                      <BlueprintBarChart
                        title="ROOFTOP ESCAPE STEP-DOWN PIECE MASS (t)"
                        subtitle={"80\u00A0t MAIN CRANE → 15\u00A0t DERRICK → 2\u00A0t HOIST → 0.2\u00A0t ELEVATOR LOADS"}
                        maxValue={85}
                        width={900}
                        height={530}
                        startFrame={0}
                        rowStaggerFrames={8}
                        barDurationFrames={14}
                        rows={[
                          { label: "01 · MAIN TOWER CRANE (ROOFTOP)", value: 80, displayValue: "80\u00A0t", tone: "crimson" },
                          { label: "02 · ROOFTOP RECOVERY DERRICK", value: 15, displayValue: "15\u00A0t", tone: "brass" },
                          { label: "03 · PORTABLE ROOF HOIST", value: 2, displayValue: "2\u00A0t", tone: "cyan" },
                          { label: "04 · FREIGHT ELEVATOR PARTS", value: 0.2, displayValue: "0.2\u00A0t", tone: "cyan" },
                        ]}
                      />
                      <Img
                        src={staticFile("media/ep43/cutout_hook_block.png")}
                        style={{ width: 290, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_ironworkers_unbolt_reuse",
                startFrame: 471,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_11.mp4"
                    imageSrc="media/ep43/broll_11_poster.jpg"
                    fieldStamp="FACADE DROP TO STREET TRUCKS · COUNTERWEIGHTS, BOOM SECTIONS & CAB"
                    loopVideo={false}
                    startFromSec={1.0}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: 2-Ton Portable Hoist Dismantles Derrick -> Hand Wrenches -> Freight Elevator */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 346}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b05_elevator_exit_flap",
                startFrame: 0,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HAND-WRENCH FINAL TEARDOWN"
                    headline="FINAL PIECES RIDE THE FREIGHT ELEVATOR"
                    drawingNumber="BPE-43-48"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_hook_block.png")}
                        style={{ width: 310, height: 330, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="MAX PIECE WEIGHT"
                        fromValue={"080\u00A0t"}
                        toValue={"0.2\u00A0t"}
                        flipFrame={2}
                        accent="brass"
                        width={410}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="VANISHED DOWN THE HALLWAY"
                        title={"2\u00A0t PORTABLE HOIST → HAND WRENCHES"}
                        statBadge="FREIGHT LIFT"
                        accent="brass"
                        width={450}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Ironworkers break the last 2-ton portable hoist into cart-sized loads and roll the entire machine straight down the building's freight elevator.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b05_stepdown_encore_sim",
                startFrame: 173,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RECURSIVE ENGINEERING LOOP COMPLETE"
                    headline="BIG → MEDIUM → SMALL → ELEVATOR"
                    drawingNumber="BPE-43-49"
                    tone="obsidian-lab"
                  >
                    <KangarooRoofDisassemblySim mode="derrick_stepdown" />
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
