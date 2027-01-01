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
  V10_COLORS,
} from "../../components/v10";
import { BlueprintMarkerAnnotate, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp38Chapter } from "./ep38Data";
import { KansaiSandDrainCad3D } from "./Ep38Cad3D";
import { SandDrainConsolidationSim } from "./Ep38Sims";
import { EP38_SPECIMEN_STAGES, renderEp38SpecimenSvg } from "./Ep38Specimen";

const TRANS = 16;

export const Ep38Chapter02: React.FC = () => {
  const ch = getEp38Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions (3+4+4+3+5 = 19 shots; ALL <= 5.8s < 6.10s clip len!)
  // Ch02 live B-roll (<=2x): broll_05 (2x), broll_06 (2x), broll_07 (1x), broll_08 (2x)
  const g0 = buildShotGrid(seqDur[0] ?? 528, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 671, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 611, 4);
  const g3 = buildShotGrid(seqDur[3] ?? 361, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 719, 4);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 260) + (seqDur[1] ?? 260) + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 260) + (seqDur[1] ?? 260) + (seqDur[2] ?? 260) + (seqDur[3] ?? 240) + g4[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 20 m Soft Holocene Clay (70% Water — Chilled Mayonnaise) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 260}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_barge_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_08.mp4"
                    imageSrc="media/ep38/broll_08_poster.jpg"
                    fieldStamp="OSAKA BAY SEABED SURVEY 1987 · 20 m OF SOFT HOLOCENE ALLUVIAL CLAY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HOLOCENE SEAFLOOR"
                      value="70% WATER"
                      sublabel="SHEAR STRENGTH OF CHILLED MAYONNAISE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_specimen_stage0",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-38"
                    specimenName="KANSAI GEOTECHNICAL ANATOMY"
                    stages={EP38_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.4}
                    renderSpecimenSvg={renderEp38SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_b01_mayo_card",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="1987 SURVEY ROD PENETRATION"
                    headline="20 METERS OF WATERLOGGED MARINE SILT"
                    drawingNumber="BPE-38-06"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="HOLOCENE ALLUVIAL CLAY"
                        title="70% TRAPPED SEAWATER BY VOLUME"
                        statBadge="20 m THICK"
                        accent="brass"
                        width={660}
                        revealStartFrame={6}
                      >
                        Drop a steel sounding rod onto Osaka Bay's floor and it slices straight through 20 meters of saturated silt unable to bear a single wide-body landing gear.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep38/cutout_sand_drain_rig.png")}
                        style={{ width: 520, height: 420, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.6))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Failed Naive Idea — Dumping Rock Straight on Wet Clay (100-Yr Wait + Toothpaste Slip) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 260}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_naive_versus",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHY YOU CAN'T JUST DUMP ROCK ON MUD"
                    headline="TRAPPED PORE WATER vs DRAINED CLAY"
                    drawingNumber="BPE-38-07"
                    tone="obsidian-lab"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep38/cutout_sand_drain_rig.png"
                    leftCard={{
                      eyebrow: "NAIVE ROCK DUMP",
                      title: "TOOTHPASTE BEARING FAILURE",
                      statBadge: "~100 YRS",
                      accent: "crimson",
                      debunked: true,
                      body: "Pore pressure spikes instantly; water can't escape 20 m of tight silt so the mud shears sideways.",
                    }}
                    rightCard={{
                      eyebrow: "SAND-DRAIN SQUEEZE",
                      title: "CONTROLLED 5-YEAR CONSOLIDATION",
                      statBadge: "5 YEARS",
                      accent: "brass",
                      body: "Vertical coarse sand chimneys bleed excess pore pressure sideways so clay locks solid.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_b02_crusher_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_06.mp4"
                    imageSrc="media/ep38/broll_06_poster.jpg"
                    fieldStamp="GRANITE AGGREGATE OVER SATURATED SILT · PORE PRESSURE SPIKES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NATURAL DRAINAGE"
                      value="~100 YEARS"
                      sublabel="NOBODY WAITS A CENTURY TO PAVE A RUNWAY"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_xslash_card",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="REJECTED NAIVE APPROACH"
                    headline="WAIT FOR NATURAL VERTICAL DRAINAGE?"
                    drawingNumber="BPE-38-08"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <div style={{ position: "relative", width: 640 }}>
                        <BlueprintSpecCard
                          eyebrow="NATURAL CONSOLIDATION"
                          title="20 m VERTICAL ESCAPE PATH"
                          statBadge="100 YRS"
                          accent="crimson"
                          debunked
                          width={640}
                          revealStartFrame={4}
                        >
                          Tight microscopic clay platelets block upward seepage. Dumping boulders straight on top triggers lateral mud-wave failure across the bay floor.
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", top: 14, right: 14, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" placement="corner-badge" width={92} height={74} startFrame={8} />
                        </div>
                      </div>
                      <BlueprintSplitFlap
                        label="DRAIN TIME CUT"
                        fromValue="100 YR"
                        toValue="5 YRS"
                        flipFrame={2}
                        accent="brass"
                        width={460}
                        fontSize={68}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b02_sim_preview",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PORE-WATER PRESSURE WALL"
                    headline="WHY WATER LOCKS INSIDE TIGHT SILT"
                    drawingNumber="BPE-38-08B"
                    tone="cyanotype"
                  >
                    <SandDrainConsolidationSim />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 1,000,000 Vertical Sand Drains — 40 cm Pipes on 2.5 m Grid */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 611}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_sand_barge_cad3d",
                startFrame: g2[0],
                render: () => <KansaiSandDrainCad3D />,
              },
              {
                id: "ch02_b03_barge_stagger",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_08.mp4"
                    imageSrc="media/ep38/broll_08_poster.jpg"
                    fieldStamp="MARINE PILE-DRIVER BARGES · 1,000,000 SAND COLUMNS DRIVEN THROUGH CLAY"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollStickerCallout
                      label="1,000,000 DRAINS"
                      sublabel="40 cm WIDE · 2.5 m GRID"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep38/cutout_sand_drain_rig.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b03_grid_spec",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="VERTICAL SAND-DRAIN GEOMETRY"
                    headline="HOLLOW CASINGS PACKED WITH COARSE SAND"
                    drawingNumber="BPE-38-09"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="SAND CHIMNEY GRID"
                        title="40 cm DIAMETER · 2.5 m SPACING"
                        statBadge="1M PIPES"
                        accent="brass"
                        width={660}
                        revealStartFrame={6}
                      >
                        Steel sleeves punched straight through the 20-meter clay blanket, filled with permeable coarse sand, and retracted to leave one million permanent drainage wicks.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep38/cutout_sand_drain_rig.png")}
                        style={{ width: 520, height: 420, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.6))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b03_pipe_flap",
                startFrame: g2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MARINE INSTALLATION SCALE"
                    headline="ONE MILLION PERMANENT SAND CHIMNEYS"
                    drawingNumber="BPE-38-09B"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="SAND PIPES DRIVEN"
                        fromValue="0"
                        toValue="1,000,000"
                        flipFrame={2}
                        accent="brass"
                        width={460}
                        fontSize={62}
                      />
                      <BlueprintSpecCard
                        eyebrow="ESCAPE HATCHES FOR SEAWATER"
                        title="PULL SLEEVE OUT · LEAVE SAND BEHIND"
                        statBadge="2.5 m GRID"
                        accent="brass"
                        width={680}
                        revealStartFrame={4}
                      >
                        Every 40 cm column of coarse sand gave locked clay pore water a low-resistance vertical highway straight up to the surface drainage blanket.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Terzaghi Drainage Math — T ∝ H² (20 m -> 1.25 m Sideways!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 361}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_sand_drain_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TERZAGHI RADIAL CONSOLIDATION · T ∝ H²"
                    headline="CUTTING WATER PATH FROM 20 m TO 1.25 m"
                    drawingNumber="BPE-38-10"
                    tone="obsidian-lab"
                  >
                    <SandDrainConsolidationSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_quarry_truck_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_05.mp4"
                    imageSrc="media/ep38/broll_05_poster.jpg"
                    fieldStamp="HEAVY QUARRY HAUL FLEETS · SHAVING THREE COASTAL MOUNTAINS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SQUARED PATH LAW"
                      value="1.25 m SIDEWAYS"
                      sublabel="SEAWATER ESCAPES UP SAND CHIMNEYS FAST"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b04_marine_bridge_broll",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_19.mp4"
                    imageSrc="media/ep38/broll_19_poster.jpg"
                    fieldStamp="OSAKA BAY MARINE CONSTRUCTION · FAST CONSOLIDATION BEFORE ROCK FILL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TERZAGHI SQUARED LAW"
                      value="20× FASTER"
                      sublabel="1.25 m SIDEWAYS EXIT TURNED 100 YRS INTO 5 YRS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (24.0s): 5 shots (~4.79s each < 6.10s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 719}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b05_crusher_stagger",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_06.mp4"
                    imageSrc="media/ep38/broll_06_poster.jpg"
                    fieldStamp="360 MILLION METRIC TONS PRESSING THE HOLOCENE SPONGE SOLID"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="FIVE-YEAR SQUEEZE"
                      value="70 PYRAMIDS"
                      sublabel="CRUSHED ROCK PRESSED THE TOP MUD SOLID"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b05_quarry_aerial_broll",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_07.mp4"
                    imageSrc="media/ep38/broll_07_poster.jpg"
                    fieldStamp="AWAJI ISLAND & WAKAYAMA QUARRIES · 3 MOUNTAINS SHAVED FLAT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ISLAND 1 ROCK FILL"
                      value="180M m³"
                      sublabel="ROUGHLY 70 GREAT PYRAMIDS OF CRUSHED MOUNTAIN"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b05_mountain_card",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THREE MOUNTAINS MOVED TO SEA"
                    headline="180 MILLION m³ PRESSED THE BAY SPONGE"
                    drawingNumber="BPE-38-11B"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="ISLAND 1 ROCK VOLUME"
                        fromValue="0 m³"
                        toValue="180M m³"
                        flipFrame={2}
                        accent="brass"
                        width={460}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="AWAJI · WAKAYAMA · HANNAN"
                        title="FIVE YEARS TO SOLID ASPHALT BASE"
                        statBadge="360M TONS"
                        accent="brass"
                        width={680}
                        revealStartFrame={4}
                      >
                        Fleet after fleet of split-hull barges poured crushed coastal granite across the sand drains, compressing the 20-meter Holocene mud in just five years.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_truck_stagger",
                startFrame: g4[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_05.mp4"
                    imageSrc="media/ep38/broll_05_poster.jpg"
                    fieldStamp="TOP 20 m MUD COMPRESSED IN 5 YRS — YET LASERS KEPT FALLING"
                    loopVideo={false}
                    startFromSec={1.1}
                  >
                    <BrollKineticStatPill
                      eyebrow="OPEN LOOP · 1994"
                      value="STILL DROPPING"
                      sublabel="SURVEY LASERS SPOTTED A SECOND, DEEPER SINK"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },

            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
