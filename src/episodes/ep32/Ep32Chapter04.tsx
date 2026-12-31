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
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp32Chapter } from "./ep32Data";
import { CometFuselageCad3D } from "./Ep32Cad3D";
import { HoopStressBalloonSim, StressConcentrationCrackSim } from "./Ep32Sims";

const TRANS = 16;

export const Ep32Chapter04: React.FC = () => {
  const ch = getEp32Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats [16.3, 12.7, 14.6, 11.8, 32.0] -> 3+3+3+2+5 = 16 shots (ALL <= 6.4s; B-roll <= 5.9s < 6.2s)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 2);
  const g4 = buildShotGrid(seqDur[4], 5);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Highway Traffic Stress-Flow Analogy Around a Cutout */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_oval_flow_sim",
                startFrame: g0[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LOAD-PATH HIGHWAY ANALOGY"
                    headline="HOOP TENSION SWERVES AROUND CUTOUTS"
                    drawingNumber="BPE-32-18"
                  >
                    <StressConcentrationCrackSim mode="oval_flow" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b01_wing_rivets_stagger",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_11_water_tank_submerged.mp4"
                    imageSrc="media/ep32/broll_11_water_tank_submerged_poster.jpg"
                    fieldStamp="LOAD FLOWING THROUGH RIVETED ALUMINUM PANELS"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="CONTINUOUS SKIN"
                      value="122 MPa"
                      sublabel="EVEN LOAD BEFORE YOU CUT A HOLE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_square_pinch_sim",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GEOMETRIC BOTTLENECK"
                    headline="TIGHT CORNERS JAM FORCE INTO ONE POINT"
                    drawingNumber="BPE-32-19"
                  >
                    <StressConcentrationCrackSim mode="square_spike" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: Charles Inglis 1913 Stress Concentration Equation */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02_inglis_barchart",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="INGLIS 1913 EQUATION // Kt = 1 + 2·√(a / ρ)"
                    headline="TINY CORNER RADII SEND Kt SKYROCKETING"
                    drawingNumber="BPE-32-20"
                  >
                    <BlueprintBarChart
                      title="THEORETICAL STRESS CONCENTRATION MULTIPLIER (Kt)"
                      width={1480}
                      height={540}
                      rows={[
                        { label: "UNBROKEN SKIN SHEET", value: 1.0, displayValue: "1.0×", tone: "cyan" },
                        { label: "MODERN OVAL WINDOW (R=75 mm)", value: 2.2, displayValue: "2.2×", tone: "brass" },
                        { label: "PURE CIRCULAR HOLE", value: 3.0, displayValue: "3.0×", tone: "cyan" },
                        { label: "SHARP 90° SQUARE CORNER", value: 7.4, displayValue: "> 7.0×", tone: "crimson" },
                      ]}
                      maxValue={8.2}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02_cnc_mill_stagger",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_13_cnc_aluminum_mill.mp4"
                    imageSrc="media/ep32/broll_13_cnc_aluminum_mill_poster.jpg"
                    fieldStamp="CORNER RADIUS ρ CONTROLS PEAK EDGE TENSION"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="INGLIS LAW (1913)"
                      value="1 + 2√(a/ρ)"
                      sublabel="AS RADIUS ρ SHRINKS, LOCAL STRESS SPIKES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02_versus_oval_square",
                startFrame: g1[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WINDOW CORNER GEOMETRY"
                    headline="FORGED OVAL CURVE vs SHARP 90° CORNER"
                    drawingNumber="BPE-32-21"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "COMET SQUARE CUTOUT",
                      title: "Kt > 7× THEORETICAL",
                      statBadge: "BOTTLENECK",
                      debunked: true,
                      accent: "crimson",
                      body: "Tight corner curvature concentrates hoop tension into a pinhead of thin alloy right beside structural rivet holes.",
                    }}
                    rightCard={{
                      eyebrow: "ROUNDED OVAL FRAME",
                      title: "Kt ≈ 2.2× SMOOTH",
                      statBadge: "STRESS CUT > 50%",
                      accent: "brass",
                      body: "Generous curved radii let vertical hoop tension lanes glide evenly around the opening without local metal overload.",
                    }}
                    cutoutSrc="media/ep32/cutout_oval_window.png"
                    cutoutWidth={260}
                    cutoutHeight={300}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 03: Sculpted 3D Comet Barrel CAD & Roof ADF Window Cutout */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_cad_square_adf",
                startFrame: g2[0],
                render: () => <CometFuselageCad3D focus="square" />,
              },
              {
                id: "ch04_b03_microscope_alloy_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_15_microscope_alloy.mp4"
                    imageSrc="media/ep32/broll_15_microscope_alloy_poster.jpg"
                    fieldStamp="FORENSIC METALLURGY LAB · ELBA CROWN ROOF PANEL"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="ROOF ADF WINDOW"
                      sublabel="FIBERGLASS RADIO COMPASS CUTOUT"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={140}
                      stickerSrc="media/ep32/cutout_square_window.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b03_microscope_slide_broll",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_16_microscope_slide.mp4"
                    imageSrc="media/ep32/broll_16_microscope_slide_poster.jpg"
                    fieldStamp="PUNCHED COUNTERSUNK RIVETS · MICROSCOPIC CORNER BURRS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FACTORY SHORTCUT"
                      value="PUNCHED RIVETS"
                      sublabel="REPLACED SMOOTH REDUX GLUE AT CORNER EDGE"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Punched Countersunk Rivets + Redux Glue Shortcut */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_grinder_stagger",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_14_metal_grinder_sparks.mp4"
                    imageSrc="media/ep32/broll_14_metal_grinder_sparks_poster.jpg"
                    fieldStamp="MECHANICAL PUNCHING · MICRO-CRACK BURRS INSIDE HIGHEST STRESS"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="DOUBLE COMPOUNDING"
                      value="CORNER + BURR"
                      sublabel="RIVET HOLE SAT RIGHT ON THE 90° PEAK ZONE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_splitflap_315mpa",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FARNBOROUGH STRAIN GAUGE VERDICT"
                    headline="CLIMBS HIT 315 MPa — 70% OF BREAK LIMIT"
                    drawingNumber="BPE-32-23"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 40, padding: "18px 34px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep32/cutout_square_window.png")} style={{ width: 220, height: 220, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            ELECTRIC STRAIN GAUGE TELEMETRY // G-ALYU
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05, marginBottom: 10 }}>
                            EVEN REINFORCED FRAMES SURGED TO 315 MPa
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 20, color: "rgba(248,250,253,0.86)", lineHeight: 1.35 }}>
                            With DTD 546 ultimate tensile strength near 450 MPa, hitting 315 MPa every flight guaranteed rapid cyclic fatigue nucleation.
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 36 }}>
                        <BlueprintSplitFlap label="NOMINAL SKIN HOOP" fromValue="000 MPa" toValue="122 MPa" accent="brass" flipFrame={4} width={460} fontSize={54} />
                        <BlueprintSplitFlap label="MEASURED CORNER PEAK" fromValue="122 MPa" toValue="315 MPa" accent="crimson" flipFrame={8} width={460} fontSize={54} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05 (32.0s -> 5 shots @ 6.4s <= 7.5s, 0 B-roll): Punched Rivets + 315 MPa Strain Gauges + Bridge */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b05_cad_reprise",
                startFrame: g4[0],
                render: () => <CometFuselageCad3D focus="square" />,
              },
              {
                id: "ch04_b05_spike_gauge",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FARNBOROUGH STRAIN GAUGE"
                    headline="315 MPa HIT AGAIN ON EVERY SINGLE CLIMB"
                    drawingNumber="BPE-32-25A"
                  >
                    <StressConcentrationCrackSim mode="square_spike" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_hoop_reprise",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="70% OF ULTIMATE STRENGTH"
                    headline="WHY 315 MPa BREAKS 450 MPa ALUMINUM"
                    drawingNumber="BPE-32-25B"
                  >
                    <HoopStressBalloonSim mode="hoop_vs_axial" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_versus_redux_rivet",
                startFrame: g4[3],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="PRODUCTION SHORTCUT"
                    headline="REDUX GLUE vs PUNCHED CORNER RIVETS"
                    drawingNumber="BPE-32-25C"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "PUNCHED RIVETS (ACTUAL)",
                      title: "MICRO-BURR AT 90°",
                      statBadge: "CRACK SEED",
                      debunked: true,
                      accent: "crimson",
                      body: "Punching thin sheet metal left jagged microscopic flaws dead inside the corner's 315 MPa peak stress zone.",
                    }}
                    rightCard={{
                      eyebrow: "REDUX BONDING (SPEC)",
                      title: "SMOOTH LOAD SHEAR",
                      statBadge: "NO PUNCH BURR",
                      accent: "brass",
                      body: "Original Comet drawings called for structural adhesive bonding to avoid perforating the thin high-stress frame corner.",
                    }}
                    cutoutSrc="media/ep32/cutout_square_window.png"
                    cutoutWidth={290}
                    cutoutHeight={270}
                  />
                ),
              },
              {
                id: "ch04_b05_bridge_next",
                startFrame: g4[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CHAPTER 05 // METAL FATIGUE"
                    headline="EACH CLIMB ADVANCES A SILENT CRACK"
                    drawingNumber="BPE-32-25E"
                  >
                    <StressConcentrationCrackSim mode="square_spike" />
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
