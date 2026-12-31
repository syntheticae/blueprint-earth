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
  V10_FONTS,
} from "../../components/v10";
import { BlueprintMarkerAnnotate, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp33Chapter } from "./ep33Data";
import { SubstationGroundGridCad3D } from "./Ep33Cad3D";
import { CopperGridGraniteSim } from "./Ep33Sims";
import { EP33_SPECIMEN_STAGES, renderEp33SpecimenSvg } from "./Ep33Specimen";

const TRANS = 16;

export const Ep33Chapter03: React.FC = () => {
  const ch = getEp33Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  // Split Beat 03 (longest beat ~26.6s) into 2 TransitionSeries sequences -> 5 sequences = 4 transitions!
  const b2A = Math.round((seqDur[2] + TRANS) / 2);
  const b2B = seqDur[2] + TRANS - b2A;
  const splitSeqs = [seqDur[0], seqDur[1], b2A, b2B, seqDur[3]];
  const transitionTriggers = computeTransitionTriggerFrames(splitSeqs, TRANS);

  // 5 sequences -> 5+4+3+3+4 = 19 shots (ALL <= 4.9s <= 6.2s; SpecimenSpine stage 1)
  // Non-adjacent Ch03 clips: 06(stagger), 09, 10, 11, 12 (ZERO overlap with Ch02 or Ch04!)
  const g0 = buildShotGrid(splitSeqs[0], 4);
  const g1 = buildShotGrid(splitSeqs[1], 4);
  const g2a = buildShotGrid(splitSeqs[2], 3);
  const g2b = buildShotGrid(splitSeqs[3], 2);
  const g3 = buildShotGrid(splitSeqs[4], 4);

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
          { file: "audio/sfx/metal_clank.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: splitSeqs[0] + g1[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: splitSeqs[0] + splitSeqs[1] + g2a[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* SEQ 01 (Beat 01): 20,000 A Substation Fault Paradox */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_engineers_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_09_substation_engineers.mp4"
                    imageSrc="media/ep33/broll_09_substation_engineers_poster.jpg"
                    fieldStamp="500 kV SWITCHYARD MAINTENANCE · WORKERS CAN'T SHUFFLE ALL DAY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SWITCHYARD FAULT LOAD"
                      value="20,000 A"
                      sublabel="ONE CRACKED INSULATOR DUMPS 20 kA INTO STEEL"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_pylon_stagger",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_06_pylon_blue_sky.mp4"
                    imageSrc="media/ep33/broll_06_pylon_blue_sky_poster.jpg"
                    fieldStamp="STEEL SUPPORT COLUMN · DIRECT FAULT PATH TO EARTH"
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollStickerCallout
                      label="CRACKED BUSHING"
                      sublabel="20 kA SLAMS STRAIGHT DOWN STEEL"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep33/cutout_insulator.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_single_vs_grid_sim",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY ISOLATED RODS FAIL"
                    headline="SINGLE 30 Ω RODS ERUPT INTO CRATERS"
                    drawingNumber="BPE-33-17"
                  >
                    <CopperGridGraniteSim mode="grid" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b01_rod_cad",
                startFrame: g0[3],
                render: () => <SubstationGroundGridCad3D focus="single_rod" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* SEQ 02 (Beat 02): Buried Bare 4/0 Copper Waffle Grid (0.5 m Deep) */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_trench_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_10_trench_excavation.mp4"
                    imageSrc="media/ep33/broll_10_trench_excavation_poster.jpg"
                    fieldStamp="FOOTBALL-FIELD FOOTPRINT · 0.5 m TRENCHES BEFORE STEEL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TRENCH DEPTH"
                      value="0.5 m DEEP"
                      sublabel="MILES OF BARE 4/0 COPPER CABLE UNDERFOOT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_copper_trench_plate",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep33/plate_02_copper_grid_trench.jpg"
                    fieldStamp="BURIED COPPER WAFFLE · EVERY TOWER & TANK BONDED"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="4/0 BARE COPPER"
                      sublabel="BONDS EVERY FRAME & DEEP ROD"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep33/cutout_copper_weld.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_mesh_cad3d",
                startFrame: g1[2],
                render: () => <SubstationGroundGridCad3D focus="copper_mesh" />,
              },
              {
                id: "ch03_b02_specimen_s1",
                startFrame: g1[3],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-33"
                    specimenName="500 kV GROUNDING STACK"
                    stages={EP33_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.48}
                    renderSpecimenSvg={renderEp33SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* SEQ 03 (Beat 03A): 2,500 °C Exothermic Thermite Welds */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03a_molten_weld_broll",
                startFrame: g2a[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_12_molten_weld.mp4"
                    imageSrc="media/ep33/broll_12_molten_weld_poster.jpg"
                    fieldStamp="EXOTHERMIC CADWELD · 2,500°C COPPER-OXIDE THERMITE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THERMITE FUSION"
                      value="2,500°C"
                      sublabel="GRAPHITE MOLDS FUSE STRANDS PERMANENTLY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03a_clamp_vs_weld",
                startFrame: g2a[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="40-YEAR BURIED RELIABILITY"
                    headline="BOLTED CLAMPS vs EXOTHERMIC WELDS"
                    drawingNumber="BPE-33-19"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep33/cutout_copper_weld.png"
                    leftCard={{
                      eyebrow: "BRASS MECHANICAL CLAMPS",
                      title: "CORRODES & LOOSENS",
                      statBadge: "HIGH-R CHOKE",
                      debunked: true,
                      accent: "crimson",
                      body: "Acidic groundwater and violent fault heat oxidize bolted joints into brittle failure points.",
                    }}
                    rightCard={{
                      eyebrow: "EXOTHERMIC THERMITE MOLD",
                      title: "1 MOLECULAR BLOCK",
                      statBadge: "40+ YR SOLID Cu",
                      accent: "brass",
                      body: "Molten copper welds cables and rods into a single permanent mass that never corrodes apart.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_b03a_weld_splitflap",
                startFrame: g2a[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MOLTEN COPPER THERMITE"
                    headline="FUSED AT 2,500°C INSIDE GRAPHITE MOLDS"
                    drawingNumber="BPE-33-20"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_copper_weld.png")}
                        style={{ width: 420, height: 350, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 780 }}>
                        <BlueprintSplitFlap
                          label="EXOTHERMIC JOINT TEMPERATURE"
                          fromValue="1,085°C"
                          toValue="2,500°C"
                          accent="brass"
                          flipFrame={10}
                          width={780}
                          fontSize={62}
                        />
                        <BlueprintSpecCard
                          eyebrow="CADWELD GRAPHITE MOLD"
                          title="MOLTEN COPPER FUSION"
                          statBadge="40+ YEAR BOND"
                          accent="brass"
                          width={780}
                          staggerFrames={0}
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.44, color: V10_COLORS.line }}>
                            Zero bolts, zero corrosion seams, and zero loosening — every intersection casts into one permanent molecular copper block.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* SEQ 04 (Beat 03B): Permanent Molecular Copper Bond */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03b_weld_spec_annotate",
                startFrame: g2b[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PERMANENT JOINT PHYSICS"
                    headline="ONE LOOSE CLAMP VAPORIZES AT 20 kA"
                    drawingNumber="BPE-33-21"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_copper_weld.png")}
                        style={{ width: 410, height: 340, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ position: "relative", width: 640 }}>
                        <BlueprintSpecCard
                          eyebrow="SOLID METALLURGICAL BOND"
                          title="ZERO CONTACT RESISTANCE"
                          statBadge="40-YEAR LIFE"
                          accent="brass"
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, lineHeight: 1.48, color: V10_COLORS.line }}>
                            Because molten copper casts directly around every strand, fault current passes across intersections without sparking or degrading over decades.
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", top: 6, right: 10, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="underline" width={160} height={24} color={V10_COLORS.brass} startFrame={8} />
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b03b_grid_spec_card",
                startFrame: g2b[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CONTINUOUS EQUIPOTENTIAL BONDING"
                    headline="EVERY TOWER & TANK TIES TO ONE MESH"
                    drawingNumber="BPE-33-18"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_insulator.png")}
                        style={{ width: 240, height: 380, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ width: 640 }}>
                        <BlueprintSpecCard
                          eyebrow="IEEE STD 80 GRID GEOMETRY"
                          title="4/0 COPPER WAFFLE"
                          statBadge="0.5 m BURIAL · 3 m RODS"
                          accent="brass"
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, lineHeight: 1.48, color: V10_COLORS.line }}>
                            Bare 4/0 copper conductors buried across acres link vertical ground rods and steel structures into a unified underground current highway.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* SEQ 05 (Beat 04): 0.5 Ω Resistance & 10,000 V Equipotential Raft on a Wave */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_excavation_wide_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_11_gravel_yard_site.mp4"
                    imageSrc="media/ep33/broll_11_gravel_yard_site_poster.jpg"
                    fieldStamp="ACRE-WIDE COPPER MESH · SLASHES EARTH RESISTANCE TO 0.5 Ω"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="GROUND POTENTIAL RISE"
                      value="20 kA × 0.5 Ω = 10 kV"
                      sublabel="WHOLE YARD LIFTS TOGETHER LIKE A RAFT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_resistance_barchart",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="60× RESISTANCE DROP"
                    headline="30 Ω SINGLE ROD DOWN TO 0.5 Ω MESH"
                    drawingNumber="BPE-33-22"
                  >
                    <BlueprintBarChart
                      title="SUBSTATION GROUNDING RESISTANCE IN 100 Ω·m CLAY (Ω)"
                      width={1480}
                      height={540}
                      rows={[
                        { label: "SINGLE 3 m COPPER ROD", value: 30.0, displayValue: "30.0 Ω", tone: "crimson" },
                        { label: "SMALL 4-ROD RING", value: 8.5, displayValue: "8.5 Ω", tone: "cyan" },
                        { label: "ACRE-WIDE 4/0 COPPER WAFFLE", value: 0.5, displayValue: "0.5 Ω", tone: "brass" },
                      ]}
                      maxValue={34}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b04_raft_sim",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE RAFT-ON-A-WAVE PRINCIPLE"
                    headline="10 kV RAFT FLATTENS INTERNAL CLIFFS"
                    drawingNumber="BPE-33-23"
                  >
                    <CopperGridGraniteSim mode="grid" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b04_mesh_cad_out",
                startFrame: g3[3],
                render: () => <SubstationGroundGridCad3D focus="copper_mesh" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
