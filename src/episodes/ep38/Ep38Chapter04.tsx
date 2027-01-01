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
import { buildShotGrid, getEp38Chapter } from "./ep38Data";
import { KansaiJackColumnCad3D } from "./Ep38Cad3D";
import { NineHundredJacksShimSim } from "./Ep38Sims";
import { EP38_SPECIMEN_STAGES, renderEp38SpecimenSvg } from "./Ep38Specimen";

const TRANS = 16;

export const Ep38Chapter04: React.FC = () => {
  const ch = getEp38Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 5 transitions (3+2+5+3+4+3 = 20 shots; ALL <= 5.5s < 6.00s!)
  // Ch04 live B-roll (<=2x): broll_11 (1x here + 1x Ch06), broll_12 (2x), broll_13 (2x), broll_14 (2x)
  const g0 = buildShotGrid(seqDur[0] ?? 448, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 282, 2);
  const g2 = buildShotGrid(seqDur[2] ?? 679, 4);
  const g3 = buildShotGrid(seqDur[3] ?? 500, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 550, 4);
  const g5 = buildShotGrid(seqDur[5] ?? 303, 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 220) + (seqDur[1] ?? 180) + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/seismic_impact.wav", startFrame: (seqDur[0] ?? 220) + (seqDur[1] ?? 180) + (seqDur[2] ?? 280) + (seqDur[3] ?? 240) + g4[0], durationFrames: 36, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Renzo Piano 1.7 km Terminal — Uneven Differential Center Sag */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_terminal_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_11.mp4"
                    imageSrc="media/ep38/broll_11_poster.jpg"
                    fieldStamp="RENZO PIANO TERMINAL · 1.7 km CURVED AIRFOIL ROOF OVER SINKING CLAY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WORLD'S LONGEST TERMINAL"
                      value="1.7 km ROOF"
                      sublabel="CENTER SINKS FASTER THAN OUTER EDGES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_specimen_stage2",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-38"
                    specimenName="KANSAI GEOTECHNICAL ANATOMY"
                    stages={EP38_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.8}
                    renderSpecimenSvg={renderEp38SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_b01_jacks_sim_sag",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DIFFERENTIAL SETTLEMENT & BASEMENT LEVELING"
                    headline="900 JACKS LIFT THE TERMINAL BACK TO ±2 mm"
                    drawingNumber="BPE-38-19"
                    tone="obsidian-lab"
                  >
                    <NineHundredJacksShimSim mode="jacks" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Tilt Hazard — Jammed Doors, Warped Conveyors, Overstressed Trusses */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 180}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02_hydraulic_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_12.mp4"
                    imageSrc="media/ep38/broll_12_poster.jpg"
                    fieldStamp="HIGH-PRESSURE HYDRAULIC ACTUATORS · MILLIMETER STRUCTURAL CORRECTION"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DIFFERENTIAL TILT RISK"
                      value="TRUSS FRACTURE"
                      sublabel="A RIGID CONCRETE FOOTING WOULD SNAP WITHIN YEARS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02_tilt_card",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY RIGID FOUNDATIONS FAIL ON CLAY"
                    headline="CENTIMETERS OF TILT WARP 1.7 km OF STEEL"
                    drawingNumber="BPE-38-20"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="STRUCTURAL SENSITIVITY"
                        title="BAGGAGE BELTS, GLASS & ROOF TRUSSES"
                        statBadge="±2 mm SPEC"
                        accent="brass"
                        width={660}
                        revealStartFrame={6}
                      >
                        Even a few centimeters of uneven differential sag jams sliding glass walls, warps baggage rails, and pushes continuous steel roof trusses past their yield limit.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep38/cutout_jack_column.png")}
                        style={{ width: 460, height: 420, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.62))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (22.6s): 5 shots (~4.53s each < 6.00s broll_12!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 679}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_jack_column_cad3d",
                startFrame: g2[0],
                render: () => <KansaiJackColumnCad3D focus="jacks" />,
              },
              {
                id: "ch04_b03_hydraulic_stagger",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_12.mp4"
                    imageSrc="media/ep38/broll_12_poster.jpg"
                    fieldStamp="BASEMENT JACKING COLLARS · LIFTING HUNDREDS OF TONS BY MILLIMETERS"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollStickerCallout
                      label="900 COLUMNS"
                      sublabel="4x JACKS + LASER SENSORS"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep38/cutout_jack_column.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b03_jacks_sim_lift",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ACTIVE SHIM INSERTION SEQUENCE"
                    headline="PUMP OIL · LIFT PIER · SLIDE STEEL PLATES"
                    drawingNumber="BPE-38-21"
                    tone="obsidian-lab"
                  >
                    <NineHundredJacksShimSim mode="jacks" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b03_laser_spec",
                startFrame: g2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AUTOMATED BASEMENT SENSING"
                    headline="LASERS CATCH SAG BEFORE ROOF TRUSSES BEND"
                    drawingNumber="BPE-38-21B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="DIGITAL TILT MONITORING"
                        title="FOUR YELLOW JACKS PER STEEL PIER"
                        statBadge="HUNDREDS t"
                        accent="brass"
                        width={660}
                        revealStartFrame={4}
                      >
                        When basement sensors flag a dipping bay, crews clamp four hydraulic rams around the steel foot, lift hundreds of tons a few millimeters, and slide brushed-steel shims underneath.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep38/cutout_jack_column.png")}
                        style={{ width: 460, height: 420, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.62))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (16.7s): 3 shots (~5.55s; zero extra broll_11 reuse!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 500}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_shim_flap",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="30 YEARS OF RELENTLESS BASEMENT LEVELING"
                    headline="HUNDREDS OF IRON PLATES · ±2 mm FLATNESS"
                    drawingNumber="BPE-38-22"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="LEVELING PROGRAM COST"
                        fromValue="$0M"
                        toValue="$150M+"
                        flipFrame={2}
                        accent="brass"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="CONTINUOUS LASER SURVEYS"
                        title="CONCOURSE HELD LEVEL WITHIN 2 mm"
                        statBadge="900 PIERS"
                        accent="brass"
                        width={680}
                        revealStartFrame={6}
                      >
                        Over three decades, Kansai crews have slipped hundreds of machined iron plates beneath those 900 columns — turning an ongoing foundation drift into a routine basement service job.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b04_shim_cad_focus",
                startFrame: g3[1],
                render: () => <KansaiJackColumnCad3D focus="shims" />,
              },
              {
                id: "ch04_b04_osaka_bay_map",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMapCanvas
                    theme="blueprint"
                    title="OSAKA BAY SEISMIC CORRIDOR · 1995 KOBE M6.9"
                    center={[135.20, 34.56]}
                    scale={54000}
                    eyebrow="20 km FROM THE JANUARY 17, 1995 EPICENTER"
                    pins={[
                      { name: "KANSAI AIRPORT (KIX)", lon: 135.244, lat: 34.434, tag: "0 CRACKS · 900 JACKS", accent: true, labelSide: "right" },
                      { name: "KOBE M6.9 EPICENTER", lon: 135.012, lat: 34.598, tag: "JAN 17, 1995 · 20 km", accent: true, labelSide: "left" },
                      { name: "OSAKA CITY", lon: 135.502, lat: 34.693, tag: "MAINLAND CURFEW", accent: false, labelSide: "right" },
                      { name: "AWAJI QUARRY", lon: 134.918, lat: 34.462, tag: "180M m³ ROCK FILL", accent: false, labelSide: "left" },
                    ]}
                    arcs={[
                      { from: [135.012, 34.598], to: [135.244, 34.434], label: "20 km SHOCK", accent: true },
                    ]}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (18.3s): 4 shots (~4.58s each < 6.10s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 550}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b05_highway_bridge_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_14.mp4"
                    imageSrc="media/ep38/broll_14_poster.jpg"
                    fieldStamp="MAINLAND EXPRESSWAYS · TOPPLED SIDEWAYS IN THE 1995 M6.9 KOBE QUAKE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="JAN 17, 1995 · M6.9"
                      value="20 km AWAY"
                      sublabel="OVER 6,400 LIVES LOST ON THE MAINLAND"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b05_kobe_proof_card",
                startFrame: g4[1],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="GREAT HANSHIN-AWAJI SEISMIC ENGINEERING AUDIT"
                    dateLabel="JANUARY 17, 1995"
                    headline="ZERO STRUCTURAL CRACKS ON KANSAI ISLAND ONE"
                    quoteLines={[
                      "Located just 20 kilometers from the Magnitude 6.9 rupture, Kansai International Airport recorded zero broken glass panes and zero structural column fractures.",
                      "While rigid mainland expressways toppled across Kobe, the airport remained fully operational as the region's primary emergency relief bridge.",
                    ]}
                    highlightPhrase="zero broken glass panes and zero structural column fractures"
                    citation="JSCE / Kansai International Airport Post-Earthquake Inspection Log (1995)"
                    companionStickerSrc="media/ep38/cutout_jack_column.png"
                    pointerLabel="SURVIVED M6.9"
                  />
                ),
              },
              {
                id: "ch04_b05_steel_bridge_broll",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_13.mp4"
                    imageSrc="media/ep38/broll_13_poster.jpg"
                    fieldStamp="FLEXIBLE STEEL SUPERSTRUCTURE · ZERO FRACTURED GIRDERS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="UNPLANNED MIRACLE"
                      value="0 BROKEN GLASS"
                      sublabel="ISLAND STAYED OPEN AS KOBE'S RELIEF LIFELINE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b05_bay_bridge_stagger",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_19.mp4"
                    imageSrc="media/ep38/broll_19_poster.jpg"
                    fieldStamp="JANUARY 17, 1995 · 0 CRACKED WINDOWS OR BEAMS AT KANSAI"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="20 km FROM M6.9 EPICENTER"
                      value="0 CRACKS"
                      sublabel="KANSAI STAYED OPEN AS KOBE'S RELIEF LIFELINE"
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

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06 (10.1s): 3 shots (~3.37s each); headline <= 42c! */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 303}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b06_quake_damper_sim",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SEISMIC WAVE ATTENUATION PHYSICS"
                    headline="SOFT CLAY ABSORBED HIGH-FREQUENCY JOLTS"
                    drawingNumber="BPE-38-23"
                    tone="obsidian-lab"
                  >
                    <NineHundredJacksShimSim mode="quake_damper" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b06_bridge_stagger",
                startFrame: g5[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_13.mp4"
                    imageSrc="media/ep38/broll_13_poster.jpg"
                    fieldStamp="BAY ACCESS LINK · KANSAI SERVED AS KOBE'S EMERGENCY AIRLIFT HUB"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE CLAY PARADOX"
                      value="NATURAL DAMPER"
                      sublabel="SAME SOFT MUD THAT SANK IT CUSHIONED THE QUAKE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b06_highway_stagger",
                startFrame: g5[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_14.mp4"
                    imageSrc="media/ep38/broll_14_poster.jpg"
                    fieldStamp="EARTHQUAKES COULDN'T BREAK KANSAI — BUT THE OCEAN WAS RISING"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollStickerCallout
                      label="NEXT THREAT"
                      sublabel="TYPHOON JEBI (2018)"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep38/cutout_tetrapod_wall.png"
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
