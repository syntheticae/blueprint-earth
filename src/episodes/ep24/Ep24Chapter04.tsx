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
  BlueprintCompareBeat,
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollMarkerHighlight,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, buildWeightedGrid, getEp24Chapter, splitBeatsToFive } from "./ep24Data";
import { NandCellStackCad3D } from "./Ep24Cad3D";
import { NandTowerScaleSim } from "./Ep24Sims";
import { EP24_SPECIMEN_STAGES, renderEp24SpecimenSvg } from "./Ep24Specimen";

const TRANS = 16;

export const Ep24Chapter04: React.FC = () => {
  const ch = getEp24Chapter("ch04");
  const fiveBeats = splitBeatsToFive(ch.beats); // 5 sequences -> 4 TransitionSeries.Transition cuts!
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 15 shots total, 5 live B-roll (broll_09, broll_10, broll_12 1st-use + broll_05, broll_06 2nd-use staggered — 0 Ch03 overlap!), 2 plates
  const g0 = buildWeightedGrid(seqDur[0], [4.6, 6.4, 4.6]); // broll_09, map, broll_10
  const g1 = buildWeightedGrid(seqDur[1], [6.2, 4.5, 6.2, 4.2]); // planar sim, broll_12, versus, broll_05(1.8s)
  const g2 = buildShotGrid(seqDur[2], 3); // ~5.6s each (vertical sim, cleanroom plate, SpecimenSpine 2)
  const g3 = buildWeightedGrid(seqDur[3], [5.8, 4.2, 6.0]); // layer climb chart, broll_06(1.8s), SEM plate
  const g4 = buildShotGrid(seqDur[4], 3); // ~5.3s each (3D CAD, posthole compare, SplitFlap)

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        openingSting={null}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[0], durationFrames: 32, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 1984 Toshiba Invention to 2013 15 nm Planar Wall */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_motherboard_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_09.mp4"
                    imageSrc="media/ep24/broll_09_poster.jpg"
                    fieldStamp="PLANAR SCALING ERA • 1984 TO 2013"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FUJIO MASUOKA (1984)"
                      value="30 YEARS"
                      sublabel="SHRINKING FLAT CELLS DOUBLED CAPACITY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_global_fab_map",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="GLOBAL FLASH MEMORY ARCHITECTURE HUBS"
                    title="FROM 1984 TOKYO FLASH TO 232-LAYER 3D NAND"
                    center={[12, 34]}
                    scale={300}
                    pins={[
                      { name: "BOISE, IDAHO", lon: -116.2, lat: 43.6, tag: "232-LAYER 3D NAND", labelSide: "right", revealFrame: 4 },
                      { name: "HWASEONG, KOREA", lon: 127.0, lat: 37.2, tag: "2013 24L V-NAND", labelSide: "left", revealFrame: 18 },
                      { name: "KAWASAKI, JAPAN", lon: 139.7, lat: 35.5, tag: "1984 MASUOKA FLASH", accent: true, labelSide: "bottom", revealFrame: 32 },
                    ]}
                    arcs={[
                      { from: [139.7, 35.5], to: [127.0, 37.2], startFrame: 14, durationFrames: 26, accent: true },
                      { from: [127.0, 37.2], to: [-116.2, 43.6], startFrame: 26, durationFrames: 34 },
                    ]}
                  />
                ),
              },
              {
                id: "ch04_socket_macro_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_10.mp4"
                    imageSrc="media/ep24/broll_10_poster.jpg"
                    fieldStamp="2013 SCALING LIMIT • 15 nm FLAT SILICON FLOOR"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep24/cutout_01_nand_chip.png"
                      position="top-left"
                      label="15 nm PLANAR LIMIT"
                      sublabel="PHYSICS SLAMMED THE BRAKES HARD"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "vertical" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 15 nm Crosstalk & Dozen-Electron Instability */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_crosstalk_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 24-04A"
                    eyebrow="CAPACITIVE CELL-TO-CELL INTERFERENCE"
                    headline="15 nm CELLS HELD BARELY ~12 ELECTRONS"
                    tone="lit-drafting"
                  >
                    <NandTowerScaleSim mode="planar_wall" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_processor_die_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_12.mp4"
                    imageSrc="media/ep24/broll_12_poster.jpg"
                    fieldStamp="SILICON DIE • THERMAL NOISE & CROSSTALK"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={680}
                      y={360}
                      width={520}
                      height={310}
                      label="ONE DRIFTING ELECTRON FLIPS DATA"
                      color={V10_COLORS.crimsonPillBg}
                      startFrame={6}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_flat_vs_3d_versus",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHY SHRINKING SIDEWAYS STOPPED"
                    headline="15 nm FLAT CHAOS VS 35 nm 3D STACK"
                    drawingNumber="CMP 24-04A"
                    tone="deep-lab"
                    cutoutSrc="media/ep24/cutout_02_silicon_wafer.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "2013 PLANAR 15 nm",
                      title: "CROSSTALK FAILURE",
                      statBadge: "~12 e⁻ ONLY",
                      accent: "crimson",
                      debunked: true,
                      body: "Charging one tiny gate electrically nudged the threshold voltage of its immediate neighbor.",
                    }}
                    rightCard={{
                      eyebrow: "3D NAND VERTICAL",
                      title: "RELAXED 35 nm CELL",
                      statBadge: "232+ FLOORS",
                      accent: "brass",
                      body: "Widens each trap back to 35 nm for stable charge and stacks hundreds of stories upward.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_ic_stagger_broll",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_05.mp4"
                    imageSrc="media/ep24/broll_05_poster.jpg"
                    fieldStamp="END OF FLAT SCALING • 30-YEAR CEILING HIT"
                    loopVideo={false}
                    startFromSec={1.8}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Flipping the Blueprint 90 Degrees — Silicon Skyscrapers */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_vertical_pivot_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 24-04B"
                    eyebrow="THE 90-DEGREE ARCHITECTURAL PIVOT"
                    headline="RELAX CELL WIDTH · BUILD STRAIGHT UP"
                    tone="deep-lab"
                  >
                    <NandTowerScaleSim mode="vertical_skyscraper" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_cleanroom_fab_plate",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep24/plate_02_cleanroom_fab.jpg"
                    fieldStamp="3D NAND CLEANROOM • 200+ ALTERNATING DEPOSITIONS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STACK ARCHITECTURE"
                      value="35 nm CELL"
                      sublabel="ALTERNATING TUNGSTEN & GLASS FLOORS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={105}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_specimen_stage2",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-24"
                    specimenName="3D NAND QUANTUM CHARGE-TRAP STACK"
                    stages={EP24_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.78}
                    renderSpecimenSvg={renderEp24SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04A: 24 Layers (2013) -> 232+ Layers Climb */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_layer_climb_chart",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 24-04"
                    eyebrow="3D NAND VERTICAL STACK EVOLUTION"
                    headline="24 FLOORS (2013) TO 232+ LAYERS"
                    tone="lit-drafting"
                  >
                    <StagedBlueprintChart
                      title="VERTICAL MEMORY FLOOR COUNT"
                      subtitle="STACKED WORD-LINE LAYERS BY YEAR"
                      maxValue={260}
                      calloutText="232+ LAYERS TODAY"
                      calloutFrame={36}
                      series={[
                        {
                          name: "3D NAND STACK LAYERS",
                          color: V10_COLORS.brass,
                          revealStartFrame: 6,
                          points: [
                            { label: "2013", value: 24, displayValue: "24L" },
                            { label: "2016", value: 48, displayValue: "48L" },
                            { label: "2018", value: 96, displayValue: "96L" },
                            { label: "2020", value: 128, displayValue: "128L" },
                            { label: "2022", value: 176, displayValue: "176L" },
                            { label: "2024", value: 232, displayValue: "232L" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_flash_stagger_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_06.mp4"
                    imageSrc="media/ep24/broll_06_poster.jpg"
                    fieldStamp="BILLIONS OF VERTICAL SHAFTS • PAPER-THIN DIE"
                    loopVideo={false}
                    startFromSec={1.8}
                  />
                ),
              },
              {
                id: "ch04_sem_232_plate",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep24/plate_01_sem_3dnand.jpg"
                    fieldStamp="232-LAYER SEM CROSS-SECTION • 80:1 CHANNEL SHAFTS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PLASMA ETCH RATIO"
                      value="80 : 1"
                      sublabel="100 nm WIDE × 8,000 nm DEEP VERTICAL SHAFT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={105}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04B: 80:1 Plasma Etching & 200 Stacked Traps per Pillar */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_cad3d_vertical_tower",
                startFrame: g4[0],
                render: () => (
                  <NandCellStackCad3D
                    eyebrow="3D VERTICAL PILLAR"
                    title="ONE COLUMN = 200+ QUANTUM TRAPS"
                    drawingNumber="CAD 24-01D // 80:1 SHAFT"
                  />
                ),
              },
              {
                id: "ch04_posthole_analogy_compare",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="HUMAN-SCALE ETCH ANALOGY"
                    headline="80 TO 1 STRAIGHT DOWN WITH ZERO DRIFT"
                    drawingNumber="CMP 24-04B"
                    tone="deep-lab"
                  >
                    <BlueprintSpecCard
                      eyebrow="NANOSCALE REALITY"
                      title="100 nm × 8,000 nm"
                      statBadge="80:1 RATIO"
                      accent="brass"
                      revealStartFrame={4}
                      width={740}
                      height={430}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 18 }}>
                        <Img src={staticFile("media/ep24/cutout_02_silicon_wafer.png")} style={{ width: 186, height: 168, objectFit: "contain", flexShrink: 0 }} />
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 25, lineHeight: 1.45, color: V10_COLORS.line }}>
                          Reactive plasma drills billions of shafts simultaneously through 200+ metal and oxide tiers.
                        </div>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="HUMAN-SCALE EQUIVALENT"
                      title="10 cm WIDE × 8 m DEEP"
                      statBadge="< 1 mm DRIFT"
                      accent="crimson"
                      revealStartFrame={24}
                      width={740}
                      height={430}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 18 }}>
                        <Img src={staticFile("media/ep24/cutout_01_nand_chip.png")} style={{ width: 188, height: 168, objectFit: "contain", flexShrink: 0 }} />
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 25, lineHeight: 1.45, color: V10_COLORS.line }}>
                          Like boring a 10 cm posthole 8 meters down through 200 sheets of steel and glass perfectly plumb.
                        </div>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch04_splitflap_232",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="MET 24-04"
                    eyebrow="CYLINDRICAL NITRIDE SLEEVE"
                    headline="200+ STACKED TRAPS PER SHAFT"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 56, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep24/cutout_02_silicon_wafer.png")} style={{ width: 280, height: 240, objectFit: "contain" }} />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20 }}>
                        <BlueprintSplitFlap label="3D STACK" fromValue="24 L" toValue="232 L" flipFrame={12} fontSize={84} width={460} />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 22, fontWeight: 700, color: V10_COLORS.brass }}>
                          80:1 ASPECT RATIO · ZERO LATERAL CROSSTALK
                        </div>
                      </div>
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
