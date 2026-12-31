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
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp32Chapter } from "./ep32Data";
import { FatigueAndTearStopperSim, StressConcentrationCrackSim } from "./Ep32Sims";
import { EP32_SPECIMEN_STAGES, renderEp32SpecimenSvg } from "./Ep32Specimen";

const TRANS = 16;

export const Ep32Chapter05: React.FC = () => {
  const ch = getEp32Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats [14.9, 20.5, 8.4, 18.5, 13.4, 10.3] -> 3+4+2+4+2+2 = 17 shots (ALL <= 6.7s; B-roll <= 5.15s < 6.2s)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 2);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 2);
  const g5 = buildShotGrid(seqDur[5], 2);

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
          { file: "audio/sfx/metal_clank.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Paperclip Cyclic Fatigue Analogy (70% UTS Still Snaps) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01_versus_static_cyclic",
                startFrame: g0[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE FATIGUE PARADOX"
                    headline="1 PULL HOLDS vs 1,000 CYCLES SNAP"
                    drawingNumber="BPE-32-26"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "STATIC HANGAR LOAD",
                      title: "100% STATIC LIMIT",
                      statBadge: "PASSES ONCE",
                      debunked: true,
                      accent: "crimson",
                      body: "A single bending pull at 70% strength leaves aluminum intact — just like bending a steel paperclip halfway once.",
                    }}
                    rightCard={{
                      eyebrow: "CYCLIC FLIGHT LOAD",
                      title: "70% × 1,000 CLIMBS",
                      statBadge: "SNAPS CLEAN",
                      accent: "brass",
                      body: "Repeated pressurization cycles slide crystal dislocations back and forth until a fatigue crack marches right through the sheet.",
                    }}
                    cutoutSrc="media/ep32/cutout_square_window.png"
                    cutoutWidth={300}
                    cutoutHeight={290}
                  />
                ),
              },
              {
                id: "ch05_b01_takeoff_stagger",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_02_jet_takeoff_sky.mp4"
                    imageSrc="media/ep32/broll_02_jet_takeoff_sky_poster.jpg"
                    fieldStamp="CLIMB #1 TO CLIMB #1,286 · ONE INFLATION PER FLIGHT"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="PAPERCLIP PHYSICS"
                      value="1,000× BENDS"
                      sublabel="EACH CLIMB SLIDES ATOMIC SLIP BANDS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_fatigue_sim",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PARIS-LAW FATIGUE GROWTH"
                    headline="SILENT CREEP SPEEDS UP EXPONENTIALLY"
                    drawingNumber="BPE-32-27"
                  >
                    <FatigueAndTearStopperSim mode="fatigue_unzip" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02 (20.5s -> 4 shots @ 5.12s < 6.2s): Microscopic Slip Bands & Fatigue Striations */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_cumulus_stagger",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_04_wing_cumulus_cruise.mp4"
                    imageSrc="media/ep32/broll_04_wing_cumulus_cruise_poster.jpg"
                    fieldStamp="DTD 546 COPPER-ALUMINUM GRAINS · STRIATIONS PER FLIGHT"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollStickerCallout
                      label="BEACH-MARK RINGS"
                      sublabel="1 MICRO-STEP PER PRESSURIZATION"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={140}
                      stickerSrc="media/ep32/cutout_square_window.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_specimen_s2",
                startFrame: g1[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-32"
                    specimenName="COMET PRESSURIZED BARREL"
                    stages={EP32_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.88}
                    renderSpecimenSvg={renderEp32SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch05_b02_thunderhead_stagger",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_05_wing_thunderhead.mp4"
                    imageSrc="media/ep32/broll_05_wing_thunderhead_poster.jpg"
                    fieldStamp="ATOMIC SLIP BANDS MARCH ONE MICRO-STEP PER FLIGHT"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="FATIGUE STRIATIONS"
                      value="1 RING / FLIGHT"
                      sublabel="MICROSCOPIC BEACH RIPPLES ON FRACTURE FACE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_spike_micro",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DISLOCATION PILEUP"
                    headline="SLIP BANDS MARCH OUT OF CORNER RIVETS"
                    drawingNumber="BPE-32-27B"
                  >
                    <StressConcentrationCrackSim mode="square_spike" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03 (8.4s -> 2 shots @ 4.2s): Hidden Beneath Rivet Head & Silver Paint */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03_plate_hidden",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep32/plate_01_comet_climb.jpg"
                    fieldStamp="0 TO 900 FLIGHTS · CRACK HIDDEN UNDER RIVET & SILVER PAINT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WALK-AROUND CHECKS"
                      value="0% VISIBLE"
                      sublabel="CREEPING SPLIT STAYED BURIED UNDER RIVET HEAD"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_stress_spike_reprise",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FRACTURE MECHANICS // K = σ·√(π·a)"
                    headline="LONGER CRACKS AMPLIFY TIP TENSION"
                    drawingNumber="BPE-32-28"
                  >
                    <StressConcentrationCrackSim mode="square_spike" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04 (18.5s -> 4 shots @ 4.62s): Exponential Growth, Flight 781 (1,286) & Flight 201 (903) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_fatigue_curve_close",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EXPONENTIAL ACCELERATION"
                    headline="AT 30 mm SLOW CREEP STOPS DEAD"
                    drawingNumber="BPE-32-29"
                  >
                    <FatigueAndTearStopperSim mode="fatigue_unzip" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_med_sea_stagger",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_09_mediterranean_sea.mp4"
                    imageSrc="media/ep32/broll_09_mediterranean_sea_poster.jpg"
                    fieldStamp="FLIGHT 781 (1,286 CYCLES) · FLIGHT 201 (903 CYCLES)"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="SILENT COUNTDOWN"
                      value="1,286 & 903"
                      sublabel="FLIGHT 781 & FLIGHT 201 CYCLES TO RUPTURE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_pressure_wave_stagger",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_12_water_bubbles_press.mp4"
                    imageSrc="media/ep32/broll_12_water_bubbles_press_poster.jpg"
                    fieldStamp="EXPLOSIVE DECOMPRESSION · STORED CABIN ENERGY UNLEASHED"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="RUNAWAY TEAR VELOCITY"
                      value="1,000 m/s"
                      sublabel="PRESSURE WAVE UNZIPS ROOF CROWN LENGTHWISE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_specimen_reprise",
                startFrame: g3[3],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-32"
                    specimenName="COMET PRESSURIZED BARREL"
                    stages={EP32_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.95}
                    renderSpecimenSvg={renderEp32SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05 (13.4s -> 3 shots @ 4.46s): 30 mm Critical Length & 0.03 s Supersonic Unzip */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b05_splitflap_unzip",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="0.03-SECOND STRUCTURAL UNZIP"
                    headline="TEN TIMES FASTER THAN A HUMAN BLINK"
                    drawingNumber="BPE-32-30"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 40, padding: "18px 34px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep32/cutout_square_window.png")} style={{ width: 220, height: 220, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            FAST FRACTURE // CRITICAL LENGTH ≈ 30 mm
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05, marginBottom: 10 }}>
                            NO BARRIER STOPPED THE RUNNING CRACK
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 20, color: "rgba(248,250,253,0.86)", lineHeight: 1.35 }}>
                            Once the corner split crossed 30 mm, elastic energy in the cabin air drove the rip along the continuous thin skin in 30 milliseconds.
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 36 }}>
                        <BlueprintSplitFlap label="CRITICAL CRACK" fromValue="01 mm" toValue="30 mm" accent="brass" flipFrame={4} width={440} fontSize={54} />
                        <BlueprintSplitFlap label="CABIN UNZIP TIME" fromValue="0.30 s" toValue="0.03 s" accent="crimson" flipFrame={8} width={440} fontSize={54} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b05_tear_stopper_preview",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DAMAGE-TOLERANT DESIGN"
                    headline="ASSUME A CRACK STARTS — TRAP IT COLD"
                    drawingNumber="BPE-32-31B"
                  >
                    <FatigueAndTearStopperSim mode="tear_stopper" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 06 (10.3s -> 2 shots @ 5.15s): Bridge to Chapter 06 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b06_tear_bridge",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CHAPTER 06 // FAIL-SAFE REDESIGN"
                    headline="OVAL WINDOWS + 50 cm TEAR-STOPPERS"
                    drawingNumber="BPE-32-32"
                  >
                    <FatigueAndTearStopperSim mode="tear_stopper" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b06_jet_climb_reprise",
                startFrame: g5[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_19_airport_runway_jet.mp4"
                    imageSrc="media/ep32/broll_19_airport_runway_jet_poster.jpg"
                    fieldStamp="NEXT // HOW MODERN JETS MAKE SQUARE-CORNER UNZIPS IMPOSSIBLE"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="CHAPTER 06"
                      value="FAIL-SAFE"
                      sublabel="OVAL FRAMES + 50 cm TEAR-STOPPER STRAPS"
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
      </TransitionSeries>
    </AbsoluteFill>
  );
};
