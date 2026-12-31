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
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp32Chapter } from "./ep32Data";
import { CometFuselageCad3D } from "./Ep32Cad3D";
import { HoopStressBalloonSim, StressConcentrationCrackSim } from "./Ep32Sims";
import { EP32_SPECIMEN_STAGES, renderEp32SpecimenSvg } from "./Ep32Specimen";

const TRANS = 16;

export const Ep32Chapter02: React.FC = () => {
  const ch = getEp32Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats [15.2, 18.8, 8.1, 38.1, 10.2] -> 3+4+2+7+2 = 18 shots (ALL <= 5.44s < 6.2s; 6 first-use B-roll: 04,05,11,13,14,17)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 2);
  const g3 = buildShotGrid(seqDur[3], 7);
  const g4 = buildShotGrid(seqDur[4], 2);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 11 km Stratosphere Altitude & Pressurization Paradox */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_cumulus_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_04_wing_cumulus_cruise.mp4"
                    imageSrc="media/ep32/broll_04_wing_cumulus_cruise_poster.jpg"
                    fieldStamp="11.0 km STRATOSPHERE · OUTSIDE AIR CANNOT SUSTAIN LIFE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TIME OF CONSCIOUSNESS"
                      value="< 30 s"
                      sublabel="CABIN MUST TRAP BREATHING PRESSURE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_pressure_sim",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PRESSURIZATION LEAP"
                    headline="DOUBLING ALTITUDE DOUBLED BURSTING LOAD"
                    drawingNumber="BPE-32-07"
                  >
                    <HoopStressBalloonSim mode="pressure_compare" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b01_thunderhead_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_05_wing_thunderhead.mp4"
                    imageSrc="media/ep32/broll_05_wing_thunderhead_poster.jpg"
                    fieldStamp="HIGH-ALTITUDE CRUISE · ABOVE WEATHER DECKS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="COMET CABIN DIFFERENTIAL"
                      value="57 kPa"
                      sublabel="8.25 psi · MORE THAN 2× PISTON AIRLINERS"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 02: Pressure Differential Scale & 5.8 Tons per Square Meter */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_pressure_chart",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CABIN WALL FORCE SCALING"
                    headline="57 kPa BECOMES 5.8 TONS PER m²"
                    drawingNumber="BPE-32-08"
                  >
                    <StagedBlueprintChart
                      title="OUTWARD CABIN SKIN PRESSURE LOAD (METRIC TONS PER m²)"
                      maxValue={6.8}
                      calloutText="2.1× PISTON LOAD!"
                      calloutFrame={26}
                      series={[
                        {
                          name: "COMET 1 JETLINER (57 kPa)",
                          color: "#D91E36",
                          revealStartFrame: 6,
                          points: [
                            { label: "3 km", value: 1.2, displayValue: "1.2 t/m²" },
                            { label: "5.5 km", value: 2.8, displayValue: "2.8 t/m²" },
                            { label: "8.5 km", value: 4.5, displayValue: "4.5 t/m²" },
                            { label: "11.0 km", value: 5.8, displayValue: "5.8 t/m²" },
                          ],
                        },
                        {
                          name: "1940s PISTON LINER (28 kPa)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 20,
                          points: [
                            { label: "3 km", value: 1.0, displayValue: "1.0 t/m²" },
                            { label: "5.5 km", value: 2.8, displayValue: "2.8 t/m²" },
                            { label: "8.5 km", value: 2.8, displayValue: "MAX 5.5 km" },
                            { label: "11.0 km", value: 2.8, displayValue: "MAX 5.5 km" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b02_wing_rivets_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_11_water_tank_submerged.mp4"
                    imageSrc="media/ep32/broll_11_water_tank_submerged_poster.jpg"
                    fieldStamp="RIVETED ALUMINUM ALLOY SKIN · CONTINUOUS FLIGHT CYCLES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="OUTWARD WALL FORCE"
                      value="5.8 t/m²"
                      sublabel="LIKE STACKING 3 CARS ON EVERY SQUARE METER"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_specimen_s0",
                startFrame: g1[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-32"
                    specimenName="COMET PRESSURIZED BARREL"
                    stages={EP32_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.32}
                    renderSpecimenSvg={renderEp32SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_b02_jet_sky_broll",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_19_airport_runway_jet.mp4"
                    imageSrc="media/ep32/broll_19_airport_runway_jet_poster.jpg"
                    fieldStamp="11.0 km PRESSURIZED CLIMB · 5.8 TONS OUTWARD PER SQUARE METER"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RELENTLESS LOAD"
                      value="5.8 t/m²"
                      sublabel="EVERY SINGLE FLIGHT INFLATES THE ALUMINUM TUBE"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: 0.71 mm Aluminum Skin vs Credit Card */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_cnc_aluminum_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_13_cnc_aluminum_mill.mp4"
                    imageSrc="media/ep32/broll_13_cnc_aluminum_mill_poster.jpg"
                    fieldStamp="WEIGHT-SAVING AIRFRAME ALLOY · DTD 546 ALUMINUM SHEET"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="0.71 mm ALLOY"
                      sublabel="22-GAUGE UPPER CROWN SKIN"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={140}
                      stickerSrc="media/ep32/cutout_square_window.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b03_fuselage_barrel_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_17_modern_787_fuselage.mp4"
                    imageSrc="media/ep32/broll_17_modern_787_fuselage_poster.jpg"
                    fieldStamp="PRESSURIZED CYLINDER GEOMETRY · INFLATES EVERY CLIMB"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="UPPER CROWN GAUGE"
                      value="0.71 mm"
                      sublabel="THINNER THAN A 0.76 mm CREDIT CARD"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04 (38.1s -> 7 shots @ 5.44s <= 6.2s): 0.71 mm Skin, Balloon Inflation, Hoop 122 vs Axial 61 MPa */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_hoop_axial_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PRESSURE VESSEL MECHANICS"
                    headline="HOOP STRESS PULLS 2× HARDER THAN AXIAL"
                    drawingNumber="BPE-32-10"
                  >
                    <HoopStressBalloonSim mode="hoop_vs_axial" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_grinder_stress_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_14_metal_grinder_sparks.mp4"
                    imageSrc="media/ep32/broll_14_metal_grinder_sparks_poster.jpg"
                    fieldStamp="CYCLIC METALLIC TENSION · EVERY CLIMB & DESCENT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NOMINAL HOOP TENSION"
                      value="122 MPa"
                      sublabel="2× THE 61 MPa LONGITUDINAL AXIAL PULL"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b04_cad_barrel_inflate",
                startFrame: g3[2],
                render: () => <CometFuselageCad3D focus="square" />,
              },
              {
                id: "ch02_b04_splitflap_stresses",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CYLINDER EQUILIBRIUM"
                    headline="BASELINE TENSION LOOKED SAFE ON PAPER"
                    drawingNumber="BPE-32-11"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 40, padding: "18px 34px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep32/cutout_water_tank_rig.png")} style={{ width: 240, height: 210, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            DE HAVILLAND STATIC PROOF TESTS (1950–1952)
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05, marginBottom: 10 }}>
                            SURVIVED 2× STATIC LOAD — YET FAILED MIDAIR
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 20, color: "rgba(248,250,253,0.86)", lineHeight: 1.35 }}>
                            Pre-stressing one nose rig to 2× proof load artificially work-hardened its corners, masking real cyclic fatigue on production aircraft.
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 36 }}>
                        <BlueprintSplitFlap label="CIRCUMFERENTIAL HOOP" fromValue="061 MPa" toValue="122 MPa" accent="crimson" flipFrame={4} width={460} fontSize={54} />
                        <BlueprintSplitFlap label="LONGITUDINAL AXIAL" fromValue="000 MPa" toValue="061 MPa" accent="brass" flipFrame={8} width={460} fontSize={54} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_versus_card_skin",
                startFrame: g3[4],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="RAZOR-THIN PRESSURE VESSEL"
                    headline="CREDIT CARD vs COMET CROWN ALLOY"
                    drawingNumber="BPE-32-09"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "WALLET CREDIT CARD",
                      title: "0.76 mm PVC",
                      statBadge: "THICKER SHEET",
                      accent: "brass",
                      body: "Standard ISO bank cards measure 0.76 mm thick — slightly thicker than the alloy skin holding back the stratosphere.",
                    }}
                    rightCard={{
                      eyebrow: "COMET 1 UPPER CROWN",
                      title: "0.71 mm DTD 546",
                      statBadge: "5.8 t/m² LOAD",
                      accent: "crimson",
                      body: "Weight-trimmed 22-gauge aluminum-copper sheet had to hold 57 kPa differential across every long-range climb.",
                    }}
                    cutoutSrc="media/ep32/cutout_square_window.png"
                    cutoutWidth={300}
                    cutoutHeight={290}
                  />
                ),
              },
              {
                id: "ch02_b04_square_preview",
                startFrame: g3[5],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CUTOUT CONCENTRATION"
                    headline="WINDOWS BREAK THE SMOOTH CYLINDER RING"
                    drawingNumber="BPE-32-11C"
                  >
                    <StressConcentrationCrackSim mode="square_spike" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_specimen_reprise",
                startFrame: g3[6],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-32"
                    specimenName="COMET PRESSURIZED BARREL"
                    stages={EP32_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.42}
                    renderSpecimenSvg={renderEp32SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Bridge to Chapter 03 — Why Static Tests Fooled Everyone */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b05_plate_hangar_tease",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep32/plate_02_water_tank_hangar.jpg"
                    fieldStamp="NEXT // FARNBOROUGH BUILDS A 34 m STEEL WATER TANK"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE FALSE CONFIDENCE"
                      value="18,000 CYCLES"
                      sublabel="STATIC PROOF PRE-STRESS MASKED REAL FATIGUE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b05_hoop_reprise_sim",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="UNSEEN VULNERABILITY"
                    headline="SMOOTH CYLINDERS HOLD — CORNERS DON'T"
                    drawingNumber="BPE-32-12"
                  >
                    <HoopStressBalloonSim mode="hoop_vs_axial" />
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
