import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  PrimarySourceProofCard,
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
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp37Chapter } from "./ep37Data";
import { F1FrontWingVortexCad3D } from "./Ep37Cad3D";
import { EP37_SPECIMEN_STAGES, renderEp37SpecimenSvg } from "./Ep37Specimen";

const TRANS = 16;

export const Ep37Chapter02: React.FC = () => {
  const ch = getEp37Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 5 transitions natively (3+3+4+3+3+3 = 19 shots, ALL < 6.4s)
  // Ch02 live B-roll (1st use): broll_02, broll_04, broll_08, broll_14 (0 overlap with Ch01 or Ch03!)
  const g0 = buildShotGrid(seqDur[0] ?? 220, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 220, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 220, 4);
  const g3 = buildShotGrid(seqDur[3] ?? 220, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 220, 3);
  const g5 = buildShotGrid(seqDur[5] ?? 220, 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: (seqDur[0] ?? 220) + (seqDur[1] ?? 220) + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 220) + (seqDur[1] ?? 220) + (seqDur[2] ?? 220) + (seqDur[3] ?? 220) + g4[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hand Outside Car Window -> Deflection & Newton's 3rd Law */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_gt3_wing_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_02.mp4"
                    imageSrc="media/ep37/broll_02_poster.jpg"
                    fieldStamp="REAR WING AIRFOIL · DEFLECTING AIRFLOW UPWARD TO PUSH TIRES DOWN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ACTION & REACTION"
                      value="AIR UP -> CAR DOWN"
                      sublabel="TILTED SURFACE REDIRECTS HIGH-SPEED FLOW"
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
                    specimenCode="SPECIMEN · BPE-37"
                    specimenName="F1 GROUND-EFFECT ARCHITECTURE"
                    stages={EP37_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.42}
                    renderSpecimenSvg={renderEp37SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_b01_front_aero_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_08.mp4"
                    imageSrc="media/ep37/broll_08_poster.jpg"
                    fieldStamp="FRONT AERO SPLITTER & INTAKE DUCTS · FIRST CONTACT WITH CLEAN AIR"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="FRONT WING"
                      sublabel="SHAPES AIRFLOW FOR ENTIRE CAR"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep37/cutout_front_wing.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Airplane Wing Lift vs Inverted F1 Wing */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_plane_wing_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_14.mp4"
                    imageSrc="media/ep37/broll_14_poster.jpg"
                    fieldStamp="JETLINER AIRFOIL · LOW PRESSURE ABOVE LIFTS AIRCRAFT SKYWARD"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="AIRCRAFT WING"
                      value="UPWARD LIFT"
                      sublabel="FLIP THE CAMBER 180° FOR DOWNFORCE"
                      position="top-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_jet_vs_f1",
                startFrame: g1[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="IDENTICAL PHYSICS · OPPOSITE VECTOR"
                    headline="AIRCRAFT LIFT vs FORMULA ONE DOWNFORCE"
                    drawingNumber="BPE-37-08"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep37/cutout_front_wing.png"
                    leftCard={{
                      eyebrow: "JETLINER WING",
                      title: "LOW PRESSURE ON TOP",
                      statBadge: "LIFTS UP",
                      accent: "brass",
                      body: "Curved upper skin speeds air over the wing, creating upward suction into the sky.",
                    }}
                    rightCard={{
                      eyebrow: "INVERTED F1 WING",
                      title: "LOW PRESSURE BELOW",
                      statBadge: "CLAMPS DOWN",
                      accent: "brass",
                      body: "Inverted camber speeds air beneath the blade, pulling the carbon chassis into asphalt.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_b02_wind_tunnel_wing",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep37/plate_02_wind_tunnel.jpg"
                    fieldStamp="WIND-TUNNEL SMOKE FILAMENTS · PRESSURE DIFFERENTIAL ACROSS BLADES"
                  >
                    <BrollKineticStatPill
                      eyebrow="STATIC PRESSURE ΔP"
                      value="HIGH OVER LOW"
                      sublabel="UPPER PUSH + LOWER SUCTION ADD TOGETHER"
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

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Multi-Element Slot Gaps — Monaco vs Monza Trim */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_front_wing_cad3d",
                startFrame: g2[0],
                render: () => <F1FrontWingVortexCad3D showTelemetry />,
              },
              {
                id: "ch02_b03_pit_splitter_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_04.mp4"
                    imageSrc="media/ep37/broll_04_poster.jpg"
                    fieldStamp="MULTI-ELEMENT FRONT CASCADE · SLOT GAPS PREVENT STEEP-ANGLE STALL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BOUNDARY LAYER JET"
                      value="SLOT GAPS"
                      sublabel="FRESH AIR KEEPS STEEP FLAPS ATTACHED"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b03_monaco_vs_monza",
                startFrame: g2[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="CIRCUIT WING TRIM EXTREMES"
                    headline="MONACO HAIRPINS vs MONZA 350 km/h"
                    drawingNumber="BPE-37-09"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep37/cutout_f1_side.png"
                    leftCard={{
                      eyebrow: "MONACO · HIGH ANGLE",
                      title: "NEAR-VERTICAL FLAPS",
                      statBadge: "MAX GRIP",
                      accent: "brass",
                      body: "Steep stacked flaps maximize slow-corner bite where top speed barely matters.",
                    }}
                    rightCard={{
                      eyebrow: "MONZA · LOW DRAG",
                      title: "RAZOR-FLAT BLADES",
                      statBadge: "350 km/h",
                      accent: "brass",
                      body: "Shaved rear wings slash turbulent wake so engines can hit 350 km/h down straights.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_b03_monza_wing_broll",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_13.mp4"
                    imageSrc="media/ep37/broll_13_poster.jpg"
                    fieldStamp="MONZA HIGH-SPEED APPROACH · SHAVING FLAP ANGLE TO HIT 350 km/h"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LOW-DRAG SETUP"
                      value="350 km/h"
                      sublabel="FLATTER BLADES TRADE DOWNFORCE FOR TOP SPEED"
                      position="bottom-right"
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

        {/* BEAT 04: Wingtip Vortices & Induced Drag Penalty */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_drag_proof_card",
                startFrame: g3[0],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="FIA TECHNICAL REGULATIONS · AERODYNAMIC EFFICIENCY"
                    dateLabel="2022–2025 SPEC"
                    headline="INDUCED WINGTIP DRAG vs GROUND-EFFECT EFFICIENCY"
                    quoteLines={[
                      "High-pressure air above a cambered wing spills around outer tips into the low-pressure underside, rolling into drag-heavy trailing vortices.",
                      "Ground-effect Venturi tunnels generate over 60% of modern downforce at roughly half the drag-to-downforce penalty of exposed wings.",
                    ]}
                    highlightPhrase="half the drag-to-downforce penalty"
                    citation="FIA Formula 1 Technical Regulations Art. 3 · Aerodynamic Components"
                    companionStickerSrc="media/ep37/cutout_front_wing.png"
                    pointerLabel="WINGTIP SPILL"
                  />
                ),
              },
              {
                id: "ch02_b04_wingtip_cad_drag",
                startFrame: g3[1],
                render: () => <F1FrontWingVortexCad3D showTelemetry={false} />,
              },
              {
                id: "ch02_b04_drag_spec",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE BARN-DOOR WING FALLACY"
                    headline="BIGGER WINGS HIT AN EXPONENTIAL WALL"
                    drawingNumber="BPE-37-10"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="2× AIRSPEED POWER COST"
                        fromValue="1× HP"
                        toValue="8× HP"
                        flipFrame={18}
                        accent="crimson"
                        width={460}
                        fontSize={72}
                      />
                      <BlueprintSpecCard
                        eyebrow="CUBIC POWER LAW (P ∝ v³)"
                        title="2× SPEED -> 4× DRAG -> 8× POWER"
                        statBadge="v³ WALL"
                        debunked
                        accent="crimson"
                        width={680}
                        revealStartFrame={8}
                      >
                        Doubling speed quadruples aerodynamic drag and requires eight times more engine power just to hold pace.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Staged Chart (v² Drag vs v³ Power) + 40/60 Wing-Floor Split */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b05_staged_drag_curve",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="QUADRATIC DRAG vs CUBIC POWER"
                    headline="ENGINE POWER CAN'T OUTRUN BIG WINGS"
                    drawingNumber="BPE-37-11"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="DRAG FORCE (v²) & ENGINE POWER REQUIRED (v³)"
                      subtitle="NORMALIZED RELATIVE TO 100 km/h BASELINE"
                      maxValue={28}
                      width={1260}
                      height={540}
                      calloutText="AT 300 km/h POWER COST HITS 27×!"
                      calloutFrame={42}
                      series={[
                        {
                          name: "DRAG FORCE (∝ v²)",
                          color: "#38BDF8",
                          revealStartFrame: 4,
                          revealDurationFrames: 24,
                          points: [
                            { label: "100 km/h", value: 1.0, displayValue: "1.0×" },
                            { label: "160 km/h", value: 2.6, displayValue: "2.6×" },
                            { label: "220 km/h", value: 4.8, displayValue: "4.8×" },
                            { label: "300 km/h", value: 9.0, displayValue: "9.0×" },
                          ],
                        },
                        {
                          name: "ENGINE POWER (∝ v³)",
                          color: "#D91E36",
                          revealStartFrame: 18,
                          revealDurationFrames: 26,
                          points: [
                            { label: "100 km/h", value: 1.0, displayValue: "1.0×" },
                            { label: "160 km/h", value: 4.1, displayValue: "4.1×" },
                            { label: "220 km/h", value: 10.6, displayValue: "10.6×" },
                            { label: "300 km/h", value: 27.0, displayValue: "27.0×" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_40_60_barchart",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHERE REAL F1 GRIP COMES FROM"
                    headline="60% OF DOWNFORCE HIDES UNDER FLOOR"
                    drawingNumber="BPE-37-12"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "94%", gap: 36 }}>
                      <BlueprintBarChart
                        title="TOTAL MODERN F1 DOWNFORCE SHARE (%)"
                        subtitle="EXPOSED WINGS vs SCULPTED VENTURI UNDERFLOOR"
                        maxValue={75}
                        width={900}
                        height={460}
                        rows={[
                          { label: "FRONT + REAR WINGS (HIGH DRAG)", value: 40, displayValue: "40%", tone: "crimson" },
                          { label: "VENTURI UNDERFLOOR (LOW DRAG)", value: 60, displayValue: "60%", tone: "cyan" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, width: 470 }}>
                        <Img
                          src={staticFile("media/ep37/cutout_venturi_floor.png")}
                          style={{ width: 450, height: 270, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.6))" }}
                        />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 18, fontWeight: 700, color: "#7DD3FC", textAlign: "center" }}>
                          60% DOWNFORCE · ~50% LESS DRAG
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_wingtip_flow_broll",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_15.mp4"
                    imageSrc="media/ep37/broll_15_poster.jpg"
                    fieldStamp="WINGTIP VORTEX LOSS · WHY FLOOR SUCTION BEATS EXPOSED WINGS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE HIDDEN ENGINE"
                      value="60% UNDERFLOOR"
                      sublabel="LOW-DRAG SUCTION BENEATH THE CARBON MONOCOQUE"
                      position="bottom-right"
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

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: Open Loop #1 — The Lethal Catch of Floor Suction */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b06_open_loop_card",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OPEN LOOP · THE BRUTAL CATCH"
                    headline="ONE FLOOR LEAK ERASES HALF YOUR GRIP"
                    drawingNumber="BPE-37-13"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <Img
                        src={staticFile("media/ep37/cutout_venturi_floor.png")}
                        style={{ width: 620, height: 360, objectFit: "contain", filter: "drop-shadow(0 20px 34px rgba(0,0,0,0.65))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="MID-CORNER HAZARD"
                        title="BREAK THE SEAL -> INSTANT SPIN"
                        statBadge="-50% GRIP"
                        accent="crimson"
                        width={620}
                        revealStartFrame={6}
                      >
                        Pulling 60% of grip underneath the chassis slashed straight-line drag — until a broken floor seal flung drivers straight into concrete barriers.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b06_cad_bridge",
                startFrame: g5[1],
                render: () => <F1FrontWingVortexCad3D showTelemetry={false} />,
              },
              {
                id: "ch02_b06_ch03_tease_card",
                startFrame: g5[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · CHAPTER 03"
                    headline="INSIDE THE CARBON VENTURI TUNNELS"
                    drawingNumber="BPE-37-13B"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "90%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="GROUND-EFFECT SECRET"
                        title="HOURGLASS CHANNELS & 1978 SKIRTS"
                        statBadge="BERNOULLI -ΔP"
                        accent="brass"
                        width={660}
                        revealStartFrame={6}
                      >
                        Flip a modern chassis upside down and two sculpted hourglass channels reveal how thin air acts like a vacuum pump.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep37/cutout_f1_side.png")}
                        style={{ width: 620, height: 220, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.6))" }}
                      />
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
