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
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp37Chapter } from "./ep37Data";
import { F1FrontWingVortexCad3D, F1VenturiFloorCad3D } from "./Ep37Cad3D";
import { OutwashVortexSealSim, PorpoisingFloorStallSim } from "./Ep37Sims";
import { EP37_SPECIMEN_STAGES, renderEp37SpecimenSvg } from "./Ep37Specimen";

const TRANS = 16;

export const Ep37Chapter04: React.FC = () => {
  const ch = getEp37Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 5 transitions natively (2+3+3+3+3+5 = 19 shots, ALL <= 5.3s < 7.5s!)
  // Ch04 live B-roll: broll_16 (1st, sparks), broll_19 (1st, driver POV),
  // broll_04 (2nd w/ startFromSec=2.0, separated from Ch02), broll_07 (2nd w/ startFromSec=2.0, separated from Ch01)
  const g0 = buildShotGrid(seqDur[0] ?? 180, 2);
  const g1 = buildShotGrid(seqDur[1] ?? 220, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 220, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 220, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 220, 3);
  const g5 = buildShotGrid(seqDur[5] ?? 360, 5);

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
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 180) + (seqDur[1] ?? 220) + (seqDur[2] ?? 220) + g3[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/seismic_impact.wav", startFrame: (seqDur[0] ?? 180) + (seqDur[1] ?? 220) + (seqDur[2] ?? 220) + (seqDur[3] ?? 220) + (seqDur[4] ?? 220) + g5[0], durationFrames: 36, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Curled Floor Edge Wings — Skirts Built Out of Air */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 180}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_edge_wings_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_15.mp4"
                    imageSrc="media/ep37/broll_15_poster.jpg"
                    fieldStamp="HIGH-SPEED TRACK FLOW · SWIRLING AIR REPLACES BANNED RUBBER SKIRTS"
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO PHYSICAL SKIRTS"
                      value="AIR CURTAINS"
                      sublabel="CURLED FLOOR STRAKES SEAL THE LOW-PRESSURE CORE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_specimen_stage2",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPECIMEN · BPE-37"
                    specimenName="F1 GROUND-EFFECT ARCHITECTURE"
                    stages={EP37_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.85}
                    renderSpecimenSvg={renderEp37SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Edge Vortices — Horizontal Tornadoes Blocking Side Leaks */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02_vortex_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COUNTER-ROTATING EDGE VORTICES"
                    headline="INVISIBLE AIR CURTAINS SEAL THE FLOOR"
                    drawingNumber="BPE-37-22"
                    tone="obsidian-lab"
                  >
                    <OutwashVortexSealSim mode="vortex_curtain_2022" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02_vortex_flow_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_02.mp4"
                    imageSrc="media/ep37/broll_02_poster.jpg"
                    fieldStamp="SPINNING EDGE VORTICES · FLEXING OVER CURBS WITHOUT LOSING SEAL"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollStickerCallout
                      label="EDGE VORTEX SEAL"
                      sublabel="FLEXES HARMLESSLY OVER CURBS"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep37/cutout_venturi_floor.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02_edge_card",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY AIR BEATS RUBBER OVER CURBS"
                    headline="SPINNING TORNADOES CAN'T CRACK OR JAM"
                    drawingNumber="BPE-37-23"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="PRESSURE BARRIER"
                        title="BLOCKS OUTSIDE AIR LEAKS"
                        statBadge="FLEXIBLE"
                        accent="brass"
                        width={650}
                        revealStartFrame={6}
                      >
                        High-energy horizontal edge vortices spin rapidly down both floor rims, blocking ambient pressure from leaking into the Venturi throat even across painted curbs.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep37/cutout_venturi_floor.png")}
                        style={{ width: 610, height: 350, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.58))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Front-Wing Outwash Vortices Shielding Dirty Front-Tire Wake */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_front_wing_outwash_cad3d",
                startFrame: g2[0],
                render: () => <F1FrontWingVortexCad3D showTelemetry />,
              },
              {
                id: "ch04_b03_tire_wake_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_01.mp4"
                    imageSrc="media/ep37/broll_01_poster.jpg"
                    fieldStamp="HIGH-SPEED RACE CIRCUIT · OUTWASH KICKS DIRTY TIRE WAKE OUTWARD"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="OUTWASH VORTICES"
                      value="CLEAN INLET AIR"
                      sublabel="PUSHES FRONT TIRE TURBULENCE AWAY FROM FLOOR"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b03_tolerance_spec",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WIND-TUNNEL ROLLING BELT PRECISION"
                    headline="0.1 mm FLOOR-EDGE TOLERANCE ON STEEL BELTS"
                    drawingNumber="BPE-37-24"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="TUNNEL BELT TOLERANCE"
                        fromValue="1.0 mm"
                        toValue="0.1 mm"
                        flipFrame={16}
                        accent="brass"
                        width={420}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="CLEAN VENTURI FEED"
                        title="FRONT ENDPLATES PROTECT FLOOR INLETS"
                        statBadge="OUTWASH"
                        accent="brass"
                        width={680}
                        revealStartFrame={6}
                      >
                        Sculpted outer endplates spin outwash vortices around the chunky spinning front tires so dense, undisturbed air feeds cleanly into the Venturi fences.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 2022 Porpoising Feedback Loop (15 mm -> 4 mm) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_cockpit_pov_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_19.mp4"
                    imageSrc="media/ep37/broll_19_poster.jpg"
                    fieldStamp="300 km/h STRAIGHT-LINE SPEED · WHEN SIMULATORS MISSED REAL ASPHALT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="2022 REALITY SHOCK"
                      value="PORPOISING"
                      sublabel="SELF-SUSTAINING AERODYNAMIC BOUNCE AT 300 km/h"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_porpoising_sim",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AERODYNAMIC FEEDBACK TRAP"
                    headline="SUCTION PULLS THE FLOOR FROM 15 mm TO 4 mm"
                    drawingNumber="BPE-37-25"
                    tone="obsidian-lab"
                  >
                    <PorpoisingFloorStallSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b04_clearance_flap",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CRITICAL RIDE-HEIGHT COLLAPSE"
                    headline="4 MILLIMETERS CHOKES THE VENTURI THROAT"
                    drawingNumber="BPE-37-26"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="FLOOR CLEARANCE DROP"
                        fromValue="15 mm"
                        toValue="4 mm"
                        flipFrame={18}
                        accent="crimson"
                        width={430}
                        fontSize={72}
                      />
                      <BlueprintSpecCard
                        eyebrow="BOUNDARY LAYER CHOKE"
                        title="AIRFLOW STOPS · SUCTION COLLAPSES"
                        statBadge="4 mm STALL"
                        debunked
                        accent="crimson"
                        width={680}
                        revealStartFrame={6}
                      >
                        As speed climbs toward 300 km/h, Venturi suction compresses stiff springs until the floor drops to 4 mm and chokes incoming air completely shut.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Stall & Stiff Spring Rebound Snap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b05_sparks_broll",
                startFrame: g4[0],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_16.mp4"
                    imageSrc="media/ep37/broll_16_poster.jpg"
                    fieldStamp="TITANIUM SKID BLOCKS STRIKING ASPHALT · INSTANT SUCTION LOSS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STALL -> REBOUND"
                      value="SPRING SNAP"
                      sublabel="FRESH AIR REATTACHES AND SLAMS CAR DOWN AGAIN"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b05_cad3d_plank",
                startFrame: g4[1],
                render: () => <F1VenturiFloorCad3D focus="titanium_plank" showTelemetry />,
              },
              {
                id: "ch04_b05_porpoise_sim_loop",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SELF-REPEATING CYCLE"
                    headline="SUCK DOWN -> CHOKE -> SNAP UP -> REPEAT"
                    drawingNumber="BPE-37-27"
                    tone="cyanotype"
                  >
                    <PorpoisingFloorStallSim />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: Baku 2 km Straight 6G Driver Toll & 2023 FIA +15 mm / 1 mm Plank Rule (5 shots -> 5.2s/shot!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 360}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b06_baku_map",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMapCanvas
                    theme="blueprint"
                    title="2022 PORPOISING EPICENTERS · BAKU, IMOLA & SILVERSTONE"
                    center={[22, 46]}
                    scale={1120}
                    eyebrow="2022 GROUND-EFFECT TELEMETRY HUBS"
                    pins={[
                      { name: "BAKU CIRCUIT", lon: 49.867, lat: 40.409, tag: "2.2 km · 6G SPIKES", accent: true, labelSide: "right" },
                      { name: "IMOLA, ITALY", lon: 11.714, lat: 44.344, tag: "2022 BOUNCE", accent: false, labelSide: "left" },
                      { name: "SILVERSTONE, UK", lon: -1.017, lat: 52.078, tag: "F1 AERO CORRIDOR", accent: false, labelSide: "top" },
                    ]}
                    arcs={[
                      { from: [-1.017, 52.078], to: [11.714, 44.344], label: "WIND TUNNEL", accent: false },
                      { from: [11.714, 44.344], to: [49.867, 40.409], label: "300 km/h STRAIGHT", accent: true },
                    ]}
                  />
                ),
              },
              {
                id: "ch04_b06_aero_stall_stagger",
                startFrame: g5[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_13.mp4"
                    imageSrc="media/ep37/broll_13_poster.jpg"
                    fieldStamp="BAKU MAIN STRAIGHT · 6–8 AERODYNAMIC STALLS EVERY SECOND AT 6G"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="DRIVER SPINAL LOAD"
                      value="6G · 6–8 Hz"
                      sublabel="HAMMERING COCKPITS DOWN A 2-KILOMETER STRAIGHT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b06_fia_td39_proof",
                startFrame: g5[2],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="FIA TECHNICAL DIRECTIVE TD039 & 2023 FLOOR RULES"
                    dateLabel="JUNE 2022 – 2023"
                    headline="CHASSIS ACCELEROMETER METRIC & +15 mm FLOOR-EDGE RAISE"
                    quoteLines={[
                      "Introduced mandatory vertical Aerodynamic Oscillation Metric (AOM) sensor enforcement to protect drivers from sustained 6G porpoising spikes.",
                      "Raised outer floor edges by 15 mm for 2023 while strictly policing the 10 mm central plank down to a 9 mm minimum wear limit (1 mm max wear).",
                    ]}
                    highlightPhrase="1 mm max wear"
                    citation="FIA Technical Directive TD039 (2022) & 2023 F1 Technical Regs Art. 3.5.9"
                    companionStickerSrc="media/ep37/cutout_venturi_floor.png"
                    pointerLabel="+15 mm EDGE"
                  />
                ),
              },
              {
                id: "ch04_b06_plank_cad3d_detail",
                startFrame: g5[3],
                render: () => <F1VenturiFloorCad3D focus="titanium_plank" showTelemetry />,
              },
              {
                id: "ch04_b06_razor_edge_spec",
                startFrame: g5[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE ONE-MILLIMETER KNIFE-EDGE"
                    headline="10 mm PLANK · 9 mm LEGAL FLOOR"
                    drawingNumber="BPE-37-28"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="FIA PLANK WEAR CAP"
                        fromValue="10.0 mm"
                        toValue="9.0 mm"
                        flipFrame={16}
                        accent="crimson"
                        width={430}
                        fontSize={66}
                      />
                      <BlueprintSpecCard
                        eyebrow="RAZOR SETUP WINDOW"
                        title="±1 mm MAKES OR BREAKS A CAR"
                        statBadge="1 mm CAP"
                        accent="brass"
                        width={680}
                        revealStartFrame={6}
                      >
                        Run one millimeter too high and suction drops, losing lap time; run one millimeter too low and the plank wears illegal or triggers a violent stall.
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
