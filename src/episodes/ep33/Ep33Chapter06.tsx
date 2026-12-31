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
  V10_FONTS,
} from "../../components/v10";
import { BlueprintMarkerAnnotate, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp33Chapter } from "./ep33Data";
import { SubstationGroundGridCad3D } from "./Ep33Cad3D";
import { DalzielHeartbeatCurveSim } from "./Ep33Sims";
import { EP33_SPECIMEN_STAGES, renderEp33SpecimenSvg } from "./Ep33Specimen";

const TRANS = 16;

export const Ep33Chapter06: React.FC = () => {
  const ch = getEp33Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  // Split Beat 02 (~26.1s) into 2 sequences -> 5 sequences = 4 transitions!
  const b1A = Math.round((seqDur[1] + TRANS) / 2);
  const b1B = seqDur[1] + TRANS - b1A;
  const splitSeqs = [seqDur[0], b1A, b1B, seqDur[2], seqDur[3]];
  const transitionTriggers = computeTransitionTriggerFrames(splitSeqs, TRANS);

  // 5 sequences -> 4+3+3+4+5 = 19 shots (ALL <= 5.1s <= 6.2s; SpecimenSpine stage 3)
  // Non-adjacent Ch06 clips: 01(s), 04(s), 05(s), 08(s), 09(s), 10(s), 11(s), 12(s), 13(s), 14(s) (ZERO overlap with Ch05!)
  const g0 = buildShotGrid(splitSeqs[0], 4);
  const g1a = buildShotGrid(splitSeqs[1], 3);
  const g1b = buildShotGrid(splitSeqs[2], 3);
  const g2 = buildShotGrid(splitSeqs[3], 4);
  const g3 = buildShotGrid(splitSeqs[4], 5);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: splitSeqs[0] + g1a[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: splitSeqs[0] + splitSeqs[1] + splitSeqs[2] + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* SEQ 01 (Beat 01): The Silent 4-Layer Armor Beneath the Yard */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_golden_lines_stagger",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_05_hv_lines_golden.mp4"
                    imageSrc="media/ep33/broll_05_hv_lines_golden_poster.jpg"
                    fieldStamp="LOOK BELOW THE STEEL GANTRIES · 4 INTERLOCKING LAYERS"
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="SILENT ARCHITECTURE"
                      value="4 LAYERS"
                      sublabel="THE CLEVEREST ENGINEERING LIES UNDER YOUR BOOTS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_substation_plate",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep33/plate_01_substation_yard.jpg"
                    fieldStamp="500 kV SWITCHYARD · EVERY LAYER ENGINEERED TO IEEE STD 80"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="PORCELAIN & GRID"
                      sublabel="OVERHEAD STEEL + SUBSURFACE COPPER"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep33/cutout_insulator.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_molten_weld_stagger",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_12_molten_weld.mp4"
                    imageSrc="media/ep33/broll_12_molten_weld_poster.jpg"
                    fieldStamp="LAYER 1 · 2,500°C EXOTHERMIC COPPER MESH (0.5 Ω)"
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="LAYER 1"
                      value="0.5 Ω RAFT"
                      sublabel="PERMANENT THERMITE-FUSED COPPER WAFFLE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_specimen_s3",
                startFrame: g0[3],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-33"
                    specimenName="500 kV GROUNDING STACK"
                    stages={EP33_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.14}
                    renderSpecimenSvg={renderEp33SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* SEQ 02 (Beat 02A): Copper Waffle + Washed Granite Recap */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02a_trench_stagger",
                startFrame: g1a[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_10_trench_excavation.mp4"
                    imageSrc="media/ep33/broll_10_trench_excavation_poster.jpg"
                    fieldStamp="LAYER 1 + 3 · ACRE-WIDE COPPER WAFFLE & FENCE LOOPS"
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="SPATIAL EQUALIZATION"
                      value="0.5 Ω + 1 m LOOP"
                      sublabel="FLATTENS STEP & TOUCH VOLTAGES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02a_mesh_cad3d_final",
                startFrame: g1a[1],
                render: () => <SubstationGroundGridCad3D focus="copper_mesh" />,
              },
              {
                id: "ch06_b02a_countryside_stagger",
                startFrame: g1a[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_08_substation_countryside.mp4"
                    imageSrc="media/ep33/broll_08_substation_countryside_poster.jpg"
                    fieldStamp="LAYER 2 · 15 cm WASHED GRANITE LOCKS 13 kΩ UNDER BOOTS"
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollStickerCallout
                      label="13,000 Ω ROCK"
                      sublabel="14× HIGHER TOLERABLE STEP VOLTAGE"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep33/cutout_granite_boot.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* SEQ 03 (Beat 02B): Perimeter Loop & 50 ms Breaker Recap */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02b_dalziel_recap",
                startFrame: g1b[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LAYER 4 · HIGH-SPEED PROTECTION"
                    headline="50 ms RELAYS BEAT THE HUMAN HEARTBEAT"
                    drawingNumber="BPE-33-34"
                  >
                    <DalzielHeartbeatCurveSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b02b_four_layer_card",
                startFrame: g1b[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COMPLETE IEEE STD 80 ARCHITECTURE"
                    headline="FOUR INTERLOCKING LAYERS OF PHYSICS"
                    drawingNumber="BPE-33-35"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_copper_weld.png")}
                        style={{ width: 410, height: 340, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ position: "relative", width: 650 }}>
                        <BlueprintSpecCard
                          eyebrow="SPACE + INSULATION + TIME"
                          title="4-LAYER DEFENSE STACK"
                          statBadge="0.5 Ω · 13 kΩ · 50 ms"
                          accent="brass"
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.48, color: V10_COLORS.line }}>
                            1) 0.5 Ω welded copper raft · 2) 15 cm 3,000 Ω·m granite shield · 3) 1 m perimeter touch loops · 4) 50 ms SF6 breaker clear.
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
                id: "ch06_b02b_gravel_conveyor_stagger",
                startFrame: g1b[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_13_gravel_conveyor.mp4"
                    imageSrc="media/ep33/broll_13_gravel_conveyor_poster.jpg"
                    fieldStamp="ENGINEERED GRANITE AGGREGATE · ZERO FINE SILT"
                    loopVideo={false}
                    startFromSec={1.5}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* SEQ 04 (Beat 03): Dirt Truth — Soil Is Just Another Resistor in Ohm's Law */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_engineers_stagger",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_09_substation_engineers.mp4"
                    imageSrc="media/ep33/broll_09_substation_engineers_poster.jpg"
                    fieldStamp="ZERO ILLUSIONS · OHM'S LAW RULES EVERY METER OF DIRT"
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="HARD-WON TRUTH"
                      value="V = I · R"
                      sublabel="SOIL IS 6 BILLION× WORSE THAN SOLID COPPER"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03_gravel_crusher_stagger",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_14_gravel_crusher.mp4"
                    imageSrc="media/ep33/broll_14_gravel_crusher_poster.jpg"
                    fieldStamp="SCULPTING EARTH RESISTIVITY · COPPER BELOW, GRANITE ABOVE"
                    loopVideo={false}
                    startFromSec={1.3}
                  >
                    <BrollKineticStatPill
                      eyebrow="ENGINEERED GROUND"
                      value="NOT ABSORBED"
                      sublabel="CURRENT IS STEERED, NEVER ERASED"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03_myth_vs_highway",
                startFrame: g2[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="FINAL ENGINEERING PARADIGM"
                    headline="SPONGE MYTH vs ENGINEERED HIGHWAY"
                    drawingNumber="BPE-33-36"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep33/cutout_copper_weld.png"
                    leftCard={{
                      eyebrow: "WHAT WE ASSUME",
                      title: "DIRT ERASES CHARGE",
                      statBadge: "FALSE",
                      debunked: true,
                      accent: "crimson",
                      body: "Pretending ground swallows stray energy leaves people exposed to steep 6,000 V step cliffs.",
                    }}
                    rightCard={{
                      eyebrow: "HOW GRIDS STAY SAFE",
                      title: "SCULPTED RETURN PATH",
                      statBadge: "IEEE STD 80",
                      accent: "brass",
                      body: "Give 20,000 fault amps a flat 0.5 Ω copper highway home while insulating every boot on top.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_b03_wet_gravel_stagger",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_15_wet_gravel_close.mp4"
                    imageSrc="media/ep33/broll_15_wet_gravel_close_poster.jpg"
                    fieldStamp="ENGINEERED GROUND · EVERY AMP RIDES HOME SAFELY"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* SEQ 05 (Beat 04): Closing Synthesis — Flat Invisible Highway Home (5 shots -> 5.1s) */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_hv_tower_stagger",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_01_hv_tower_sky.mp4"
                    imageSrc="media/ep33/broll_01_hv_tower_sky_poster.jpg"
                    fieldStamp="500 kV BULK POWER GRID · ENGINEERED DOWN TO THE CLAY"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="20,000 A CONTAINED"
                      value="FLAT HIGHWAY"
                      sublabel="SAFE GROUND UNDER HALF A MILLION VOLTS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b04_final_splitflap",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BLUEPRINT EARTH · EPISODE 33"
                    headline="SCULPTING THE DIRT UNDER 500 kV"
                    drawingNumber="BPE-33-38"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_copper_weld.png")}
                        style={{ width: 410, height: 350, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 790 }}>
                        <BlueprintSplitFlap
                          label="SUBSTATION FAULT SURVIVAL MARGIN"
                          fromValue="30 Ω SPIKE"
                          toValue="0.5 Ω + 50 ms"
                          accent="brass"
                          flipFrame={10}
                          width={790}
                          fontSize={56}
                        />
                        <BlueprintSpecCard
                          eyebrow="IEEE STD 80 FOUR-LAYER STACK"
                          title="FLAT COPPER HIGHWAY HOME"
                          statBadge="0.5 Ω · 13 kΩ · 50 ms"
                          accent="brass"
                          width={790}
                          staggerFrames={0}
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.44, color: V10_COLORS.line }}>
                            Thermite-welded copper waffle, 15 cm washed granite, 1 m perimeter touch loops, and 50 ms SF6 clearing tame 20,000 A safely.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_specimen_s3_finale",
                startFrame: g3[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-33"
                    specimenName="500 kV GROUNDING STACK"
                    stages={EP33_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.1}
                    renderSpecimenSvg={renderEp33SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch06_b04_damp_soil_stagger",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_04_damp_soil_grass.mp4"
                    imageSrc="media/ep33/broll_04_damp_soil_grass_poster.jpg"
                    fieldStamp="ENGINEERED GROUND · TURNING LETHAL CLAY INTO SAFETY"
                    loopVideo={false}
                    startFromSec={1.0}
                  />
                ),
              },
              {
                id: "ch06_b04_yard_site_stagger",
                startFrame: g3[4],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_11_gravel_yard_site.mp4"
                    imageSrc="media/ep33/broll_11_gravel_yard_site_poster.jpg"
                    fieldStamp="THE HIDDEN HIGHWAY HOME · BLUEPRINT EARTH"
                    loopVideo={false}
                    startFromSec={1.0}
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
