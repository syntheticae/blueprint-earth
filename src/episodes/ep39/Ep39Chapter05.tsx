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
} from "../../components/v10";
import { BlueprintMarkerAnnotate, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp39Chapter } from "./ep39Data";
import { ChernobylAnnulusWallCad3D } from "./Ep39Cad3D";
import { AnnulusDryAirCorrosionSim } from "./Ep39Sims";
import { EP39_SPECIMEN_STAGES, renderEp39SpecimenSvg } from "./Ep39Specimen";

const TRANS = 16;

export const Ep39Chapter05: React.FC = () => {
  const ch = getEp39Chapter("ch05");
  // 4 native beats -> split long beat 2 (dehumidifier_loop 33.3s) cleanly via Math.round(dur * 0.5) for stills alignment
  const b2HalfA = Math.round(ch.beats[2].durationFrames * 0.5);
  const splitBeats = [
    ch.beats[0],
    ch.beats[1],
    { ...ch.beats[2], id: `${ch.beats[2].id}_a`, durationFrames: b2HalfA },
    { ...ch.beats[2], id: `${ch.beats[2].id}_b`, startFrame: ch.beats[2].startFrame + b2HalfA, durationFrames: ch.beats[2].durationFrames - b2HalfA },
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 sequences -> 4 transitions (4+5+4+3+4 = 20 shots -> ALL <= 5.5s; 6/20 live B-roll)
  // Staggered 2nd uses: broll_08 (1.4s), broll_19 (1.4s), broll_02 (1.4s), broll_03 (0.9s -> 4.29s > 4.16s), broll_05 (0.8s -> 4.20s > 4.17s)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 5);
  const g2a = buildShotGrid(seqDur[2], 4);
  const g2b = buildShotGrid(seqDur[3], 3);
  const g3 = buildShotGrid(seqDur[4], 4);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2a[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/blueprint_unfold.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (16.3s): The Rust Paradox — 4 shots (~4.08s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01_winter_snow_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_11.mp4"
                    imageSrc="media/ep39/broll_11_poster.jpg"
                    fieldStamp="UKRAINIAN WINTER · -43 °C TO +45 °C ANNUAL SWING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE SILENT ENEMY"
                      value="CORROSION"
                      sublabel="RADIATION BANS HUMAN PAINTERS FOR 100 YEARS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_specimen_s3",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-39"
                    specimenName="CHERNOBYL CONFINEMENT ANATOMY"
                    stages={EP39_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.18}
                    renderSpecimenSvg={renderEp39SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch05_b01_rust_steel_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_14.mp4"
                    imageSrc="media/ep39/broll_14_poster.jpg"
                    fieldStamp="UNPROTECTED INDUSTRIAL STEEL · DECADE PAINT CYCLE IMPOSSIBLE"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_annulus_wall.png"
                      label="ZERO REPAINTING"
                      sublabel="NO CREWS INSIDE FOR A CENTURY"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_century_flap",
                startFrame: g0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NO-MAINTENANCE INTERIOR"
                    headline="100 YEARS OF STEEL WITH ZERO PAINT"
                    drawingNumber="BPE-39-36"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="NO-PAINT SERVICE LIFE"
                        fromValue="010 YR"
                        toValue="100 YR"
                        flipFrame={3}
                        accent="brass"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="THERMAL EXTREMES"
                        title="-43 °C FROST TO +45 °C HEAT"
                        statBadge="88 °C SWING"
                        accent="brass"
                        width={600}
                        revealStartFrame={5}
                      >
                        Paint blisters and peels across extreme Ukrainian winters; once bare steel sees moisture, trusses oxidize fast.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (23.9s): Double Skin 12 m Hollow Annulus — 5 shots (~4.78s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_paint_versus",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="ANTI-CORROSION ARCHITECTURE"
                    headline="PAINT vs 12 m DRY-AIR DOUBLE SKIN"
                    drawingNumber="BPE-39-37"
                    tone="cyanotype"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep39/cutout_annulus_wall.png"
                    leftCard={{
                      eyebrow: "ORDINARY BRIDGE PAINT",
                      title: "PEELS IN -43 °C WINTERS",
                      statBadge: "10 YR CAP",
                      accent: "crimson",
                      debunked: true,
                      body: "Requires blasting and repainting every decade — impossible inside a sealed radioactive containment dome.",
                    }}
                    rightCard={{
                      eyebrow: "12 m HOLLOW ANNULUS",
                      title: "DRY AIR HALTS OXIDATION",
                      statBadge: "<40% RH",
                      accent: "brass",
                      body: "Two steel shells enclose the 25,000 t skeleton in circulating dry air where bare carbon steel cannot rust.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_b02_annulus_cad_25d",
                startFrame: g1[1],
                render: () => <ChernobylAnnulusWallCad3D />,
              },
              {
                id: "ch05_b02_nuclear_sky_broll",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_17.mp4"
                    imageSrc="media/ep39/broll_17_poster.jpg"
                    fieldStamp="EXTERIOR CLADDING · 86,000 m² TRIPLE-LAYER STAINLESS SHELL"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="OUTER WEATHER ARMOR"
                      value="86,000 m²"
                      sublabel="2.5 MILLION STAINLESS FASTENERS · ZERO LEAKS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_end_membrane_card",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HERMETIC END-WALL SEALING"
                    headline="FLEXIBLE MEMBRANES SEAL BOTH ENDS"
                    drawingNumber="BPE-39-38"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 42, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="HOLLOW AIR CAVITY"
                        fromValue="00 m"
                        toValue="12 m"
                        flipFrame={4}
                        accent="brass"
                        width={440}
                        fontSize={72}
                      />
                      <BlueprintSpecCard
                        eyebrow="INDEPENDENT ENVELOPE"
                        title="ZERO LOAD ON CRACKED UNIT 4"
                        statBadge="SEALED ENDS"
                        accent="brass"
                        width={620}
                        revealStartFrame={6}
                      >
                        Flexible end membranes bridge both ends of the arch around existing structures without resting weight on Unit 4.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_control_panel_broll",
                startFrame: g1[4],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep39/plate_01_nsc_sliding.jpg"
                    fieldStamp="INNER SHELL LINING · POLYCARBONATE BLOCKS HOT DUST"
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_annulus_wall.png"
                      label="DUAL BARRIER"
                      sublabel="STAINLESS OUT · POLYCARBONATE IN"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03A (16.6s): Dehumidifier Loop — 4 shots (~4.15s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03a_dry_air_sim",
                startFrame: g2a[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ACTIVE ANNULAR VENTILATION"
                    headline="DESICCANT WHEELS HOLD <40% HUMIDITY"
                    drawingNumber="BPE-39-39"
                    tone="obsidian-lab"
                  >
                    <AnnulusDryAirCorrosionSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b03a_hall_broll",
                startFrame: g2a[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_03.mp4"
                    imageSrc="media/ep39/broll_03_poster.jpg"
                    fieldStamp="ANNULAR VENTILATION · CONTINUOUS CLOSED-LOOP DRY AIR"
                    loopVideo={false}
                    startFromSec={0.85}
                  >
                    <BrollKineticStatPill
                      eyebrow="OXIDATION THRESHOLD"
                      value="<40% RH"
                      sublabel="CARBON STEEL CANNOT FORM ELECTROCHEMICAL RUST"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03a_humidity_flap",
                startFrame: g2a[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ELECTROCHEMICAL CORROSION CUTOFF"
                    headline="STARVE STEEL OF WATER TO STOP RUST"
                    drawingNumber="BPE-39-40"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="ANNULUS RELATIVE HUMIDITY"
                        fromValue="78% RH"
                        toValue="36% RH"
                        flipFrame={4}
                        accent="brass"
                        width={460}
                        fontSize={66}
                      />
                      <BlueprintSpecCard
                        eyebrow="DRY-FILM PHYSICS"
                        title="NO WATER FILM · ZERO RUST CELL"
                        statBadge="25,000 t SAFE"
                        accent="brass"
                        width={600}
                        revealStartFrame={6}
                      >
                        Iron needs a microscopic electrolyte water film to rust; holding the air below 40% RH shuts the reaction down.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b03a_annulus_cutout_focus",
                startFrame: g2a[3],
                render: () => <ChernobylAnnulusWallCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03B (16.6s): Corrosion Rate Curve — 3 shots (~5.54s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03b_corrosion_chart",
                startFrame: g2b[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CARBON STEEL OXIDATION CURVE"
                    headline="RUST STOPS COLD BELOW 40% HUMIDITY"
                    drawingNumber="BPE-39-41"
                    tone="obsidian-lab"
                  >
                    <StagedBlueprintChart
                      title="RELATIVE CARBON STEEL CORROSION RATE vs HUMIDITY (% RH)"
                      subtitle="WHY THE 12 m ANNULUS LOCKS HUMIDITY UNDER THE 40% CRITICAL KNEE"
                      maxValue={100}
                      width={1060}
                      height={470}
                      calloutText="NSC TARGET: <40% RH · ZERO RUST"
                      calloutFrame={54}
                      series={[
                        {
                          name: "STEEL OXIDATION RATE (%)",
                          color: "#38BDF8",
                          revealStartFrame: 4,
                          revealDurationFrames: 56,
                          points: [
                            { label: "20% RH", value: 2, displayValue: "≈0%" },
                            { label: "36% NSC", value: 4, displayValue: "4%" },
                            { label: "50% RH", value: 18, displayValue: "18%" },
                            { label: "70% RH", value: 58, displayValue: "58%" },
                            { label: "90% RH", value: 96, displayValue: "96%" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b03b_desiccant_card",
                startFrame: g2b[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DESICCANT WHEEL REGENERATION"
                    headline="WARM DRY AIR PREVENTS CONDENSATION"
                    drawingNumber="BPE-39-42"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_annulus_wall.png")}
                        style={{ width: 520, height: 360, objectFit: "contain", filter: "drop-shadow(0 22px 34px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="CLOSED DRY LOOP"
                        title="WARMED ABOVE INNER DEW POINT"
                        statBadge="0 DRIPS"
                        accent="brass"
                        width={590}
                        revealStartFrame={5}
                      >
                        Lightly warming the dry annular air keeps the inner steel skin warmer than the reactor hall dew point — halting ceiling drips.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b03b_sim_verify",
                startFrame: g2b[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PRESSURE DIFFERENTIAL PHYSICS"
                    headline="CLEAN DRY AIR ONLY LEAKS INWARD"
                    drawingNumber="BPE-39-43"
                    tone="obsidian-lab"
                  >
                    <AnnulusDryAirCorrosionSim />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (16.7s): +50 Pa Positive Pressure Barrier — 4 shots (~4.17s; broll_05 startFromSec=0.75 -> 4.25s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_pressure_flap",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PNEUMATIC CONTAINMENT LOCK"
                    headline="+50 Pa OVERPRESSURE SEALS EVERY SEAM"
                    drawingNumber="BPE-39-44"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="ANNULUS OVERPRESSURE"
                        fromValue="+00 Pa"
                        toValue="+50 Pa"
                        flipFrame={4}
                        accent="brass"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="INWARD FLOW INVARIANT"
                        title="RADIOACTIVE DUST CANNOT ESCAPE"
                        statBadge="1-WAY SEAL"
                        accent="brass"
                        width={600}
                        revealStartFrame={6}
                      >
                        Holding the hollow skin 50 Pa higher than the reactor hall forces clean air inward through any pinhole seam.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_dosimeter_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_05.mp4"
                    imageSrc="media/ep39/broll_05_poster.jpg"
                    fieldStamp="ZERO CONDENSATION DRIP · CONTAMINATION LOCKED INSIDE"
                    loopVideo={false}
                    startFromSec={0.75}
                  >
                    <BrollKineticStatPill
                      eyebrow="DEW-POINT SHIELD"
                      value="ZERO CONDENSE"
                      sublabel="WARM INNER SKIN STOPS RADIOACTIVE WATER RUNOFF"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_condensation_warn",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY CEILING DRIPS ARE FATAL TO DECONTAMINATION"
                    headline="WARM DRY AIR STOPS INDOOR DRIPS"
                    drawingNumber="BPE-39-45"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 42, width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard
                          eyebrow="COLD UNHEATED DOME"
                          title="CONDENSATION SPREADS HOT DUST"
                          statBadge="CONTAMINATES"
                          accent="crimson"
                          width={580}
                          revealStartFrame={2}
                        >
                          Cold metal ceilings condense water droplets that wash radioactive particles straight across working floors.
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" placement="corner-badge" width={92} height={74} startFrame={8} />
                        </div>
                      </div>
                      <BlueprintSpecCard
                        eyebrow="CHERNOBYL NSC SOLUTION"
                        title="WARM ANNULUS > DEW POINT"
                        statBadge="+50 Pa DRY"
                        accent="brass"
                        width={540}
                        revealStartFrame={8}
                      >
                        Keeping the inner skin slightly above the hall dew point leaves the whole interior bone-dry for robotic dismantling.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_next_cranes_card",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT: CHAPTER 6 · INSIDE THE SEALED VAULT"
                    headline="TWIN 50 t ROBOTS DISMANTLE UNIT 4"
                    drawingNumber="BPE-39-46"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_nsc_arch.png")}
                        style={{ width: 520, height: 350, objectFit: "contain", filter: "drop-shadow(0 22px 36px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="NOT JUST AN UMBRELLA"
                        title="100-YEAR ROBOTIC DEMOLITION FACTORY"
                        statBadge="2x 50 t CRANES"
                        accent="brass"
                        width={590}
                        revealStartFrame={4}
                      >
                        Suspended from the dry ceiling trusses hang two 96 m automated bridge cranes built to slice up the Mammoth Beam.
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
