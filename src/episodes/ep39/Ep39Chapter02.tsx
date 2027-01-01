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
import { SarcophagusCollapseRiskSim } from "./Ep39Sims";
import { EP39_SPECIMEN_STAGES, renderEp39SpecimenSvg } from "./Ep39Specimen";

const TRANS = 16;

export const Ep39Chapter02: React.FC = () => {
  const ch = getEp39Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions (3+4+3+3+4 = 17 shots; broll_03 <= 4.0s < 5.19s; 6/17 live B-roll)
  const g0 = buildShotGrid(seqDur[0] ?? 340, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 685, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 488, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 407, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 585, 4);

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
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 340) + (seqDur[1] ?? 685) + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 340) + (seqDur[1] ?? 685) + (seqDur[2] ?? 488) + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (11.3s): May 1986 Origin — 3 shots (~3.78s each, broll_03 < 5.19s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 340}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_control_hall_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_03.mp4"
                    imageSrc="media/ep39/broll_03_poster.jpg"
                    fieldStamp="MAY 1986 · REACTOR 4 EXPLOSION AFTERMATH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="EMERGENCY CONTAINMENT"
                      value="MAY 1986"
                      sublabel="ZERO TIME FOR SOIL SURVEYS OR BLUEPRINTS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_specimen_s0",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-39"
                    specimenName="CHERNOBYL CONFINEMENT ANATOMY"
                    stages={EP39_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.78}
                    renderSpecimenSvg={renderEp39SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_b01_206_days_flap",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OBJECT SHELTER CONSTRUCTION"
                    headline="BUILT IN 206 FRANTIC DAYS"
                    drawingNumber="BPE-39-07"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="EMERGENCY BUILD TIME"
                        fromValue="000 D"
                        toValue="206 D"
                        flipFrame={3}
                        accent="crimson"
                        width={460}
                        fontSize={70}
                      />
                      <BlueprintSpecCard
                        eyebrow="1986 MATERIAL POUR"
                        title="400,000 m³ CONCRETE + 7,300 t STEEL"
                        statBadge="206 DAYS"
                        accent="brass"
                        width={620}
                        revealStartFrame={5}
                      >
                        Poured rapidly around the ruined reactor hall with zero inspected foundation footings underneath.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (22.8s): No Foundations — 4 shots (~5.7s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 685}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_pripyat_ruin_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_07.mp4"
                    imageSrc="media/ep39/broll_07_poster.jpg"
                    fieldStamp="PRYPIAT SECTOR · BLAST-CRACKED RUBBLE SUPPORT WALLS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO HAND WELDING"
                      value="REMOTE CRANES"
                      sublabel="GIRDERS DROPPED STRAIGHT ONTO DAMAGED WALLS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_no_foundation_versus",
                startFrame: g1[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="STRUCTURAL INTEGRITY AUDIT"
                    headline="1986 RUBBLE vs ENGINEERED SEAL"
                    drawingNumber="BPE-39-08"
                    tone="cyanotype"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep39/cutout_nsc_arch.png"
                    leftCard={{
                      eyebrow: "1986 OBJECT SHELTER",
                      title: "UNSEALED GIRDERS ON RUBBLE",
                      statBadge: "20–30 YRS",
                      accent: "crimson",
                      debunked: true,
                      body: "No bolted joints, unsealed roof seams open to rain and snow, and beams resting on cracked blast walls.",
                    }}
                    rightCard={{
                      eyebrow: "ENGINEERED REQUIREMENT",
                      title: "INDEPENDENT SEALED SPAN",
                      statBadge: "100 YRS",
                      accent: "brass",
                      body: "Zero structural load on the damaged reactor hall, hermetic weather isolation, and remote demolition cranes.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_b02_rusted_steel_broll",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_08.mp4"
                    imageSrc="media/ep39/broll_08_poster.jpg"
                    fieldStamp="OPEN ROOF SEAMS · DECADES OF RAIN & WINTER CORROSION"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_nsc_arch.png"
                      label="UNSEALED SEAMS"
                      sublabel="RAIN & SNOW POURED INSIDE"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_unbolted_card",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="UNBOLTED ROOF GIRDERS"
                    headline="NO WORKER COULD WALK UP TO BOLT A JOINT"
                    drawingNumber="BPE-39-09"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 42, width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard
                          eyebrow="GRAVITY-ONLY JOINTS"
                          title="FRICTION-HELD ROOF BEAMS"
                          statBadge="NO BOLTS"
                          accent="crimson"
                          width={600}
                          revealStartFrame={2}
                        >
                          Remote tower cranes set 1-meter steel pipes directly across fractured concrete walls without hand welds.
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" placement="corner-badge" width={92} height={74} startFrame={8} />
                        </div>
                      </div>
                      <BlueprintSpecCard
                        eyebrow="CONTAMINATION PATH"
                        title="RAIN -> RUST -> GROUNDWATER"
                        statBadge="ACTIVE LEAK"
                        accent="brass"
                        width={540}
                        revealStartFrame={8}
                      >
                        Unsealed roof gaps turned every Ukrainian storm into a radioactive groundwater wash.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (16.3s): Mammoth Beam & 1,000t Elena Lid — 3 shots (~5.4s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 488}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_collapse_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="INTERNAL STRUCTURAL HAZARDS"
                    headline="MAMMOTH BEAM & 1,000 t ELENA LID"
                    drawingNumber="BPE-39-10"
                    tone="obsidian-lab"
                  >
                    <SarcophagusCollapseRiskSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b03_instrumentation_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_04.mp4"
                    imageSrc="media/ep39/broll_04_poster.jpg"
                    fieldStamp="UNIT 4 INTERIOR SENSORS · MONITORING CRACKING SUPPORTS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SCHEME E · ELENA LID"
                      value="1,000 TONS"
                      sublabel="PERCHED AT A 15° TILT ON LOOSE BLAST DEBRIS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b03_elena_flap",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="UPPER BIOLOGICAL SHIELD · SCHEME E"
                    headline="1,000-TON LID BALANCED ON RUBBLE"
                    drawingNumber="BPE-39-11"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="ELENA SHIELD TILT"
                        fromValue="00 DEG"
                        toValue="15 DEG"
                        flipFrame={4}
                        accent="crimson"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="FALL HAZARD"
                        title="AIRBORNE DUST PLUME RISK"
                        statBadge="30 t DUST"
                        accent="crimson"
                        width={600}
                        revealStartFrame={6}
                      >
                        If the 1,000 t disk or Mammoth Beam dropped, the shockwave would blast radioactive dust out of roof gaps.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (13.6s): Rain & 2006 DSSS Brace — 3 shots (~4.5s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 407}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_deterioration_chart",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="1986–2016 STRUCTURAL DECAY CURVE"
                    headline="1986 SHELTER SAFETY MARGIN FALLING"
                    drawingNumber="BPE-39-12"
                    tone="obsidian-lab"
                  >
                    <StagedBlueprintChart
                      title="1986 SARCOPHAGUS STRUCTURAL SAFETY MARGIN (%)"
                      subtitle="CORROSION & ROOF DEGRADATION vs 20–30 YEAR DESIGN HORIZON"
                      maxValue={100}
                      width={1060}
                      height={470}
                      calloutText="FEB 2013: 600 m² TURBINE ROOF COLLAPSE"
                      calloutFrame={54}
                      series={[
                        {
                          name: "REMAINING STRUCTURAL MARGIN",
                          color: "#F87171",
                          revealStartFrame: 4,
                          revealDurationFrames: 55,
                          points: [
                            { label: "1986", value: 92, displayValue: "92%" },
                            { label: "1996", value: 64, displayValue: "64%" },
                            { label: "2006 DSSS", value: 52, displayValue: "52%" },
                            { label: "2013", value: 28, displayValue: "28%" },
                            { label: "2016 NSC", value: 18, displayValue: "18%" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_demolition_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_18.mp4"
                    imageSrc="media/ep39/broll_18_poster.jpg"
                    fieldStamp="FEBRUARY 2013 · 600 m² ADJACENT TURBINE ROOF FAILURE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WARNING SHOT · 2013"
                      value="600 m² COLLAPSE"
                      sublabel="TURBINE HALL ROOF CAVED IN WITHOUT WARNING"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b04_brace_card",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="2006 EMERGENCY STABILIZATION"
                    headline="YELLOW STEEL BRACE BOUGHT ONE FINAL DECADE"
                    drawingNumber="BPE-39-13"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSpecCard
                        eyebrow="DSSS CANTILEVER · 2006"
                        title="50% WESTERN LOAD TRANSFERRED"
                        statBadge="63 m TALL"
                        accent="brass"
                        width={600}
                        revealStartFrame={2}
                      >
                        An external yellow steel brace took roughly 400 tons off the cracked Axis 50 wall — buying time for the arch.
                      </BlueprintSpecCard>
                      <BlueprintSplitFlap
                        label="SOVIET LIFE ESTIMATE"
                        fromValue="20 YRS"
                        toValue="30 YRS"
                        flipFrame={4}
                        accent="crimson"
                        width={460}
                        fontSize={68}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (19.5s): Open Loop 1 — 4 shots (~4.88s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 585}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b05_cooling_tower_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_19.mp4"
                    imageSrc="media/ep39/broll_19_poster.jpg"
                    fieldStamp="CHERNOBYL EXCLUSION ZONE · CLOCK EXPIRED ON 1986 SHELTER"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_nsc_arch.png"
                      label="CLOCK EXPIRED"
                      sublabel="1988 FORECAST: 20–30 YEARS MAX"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b05_site_plate_bridge",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_20.mp4"
                    imageSrc="media/ep39/broll_20_poster.jpg"
                    fieldStamp="THE 327 m OFF-SITE CHALLENGE · HOW DO YOU BUILD FROM AFAR?"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="OPEN ENGINEERING PUZZLE"
                      value="108 m ARCH"
                      sublabel="ASSEMBLE ACROSS THE YARD · DELIVER INTACT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b05_open_loop_card",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE CONSTRUCTION DILEMMA"
                    headline="BUILD A 32-STORY SHIELD FROM AFAR"
                    drawingNumber="BPE-39-14"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_nsc_arch.png")}
                        style={{ width: 520, height: 350, objectFit: "contain", filter: "drop-shadow(0 22px 36px rgba(0,0,0,0.72))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="NEXT: CHAPTER 3"
                        title="FLIP SKYSCRAPER ASSEMBLY UPSIDE DOWN"
                        statBadge="327 m WEST"
                        accent="brass"
                        width={600}
                        revealStartFrame={4}
                      >
                        Even three football fields away, climbing 108 m up into open gamma sky demanded building the roof at ground level first.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_collapse_recap_sim",
                startFrame: g4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO MARGIN FOR DELAY"
                    headline="CONTAINING 200 t CORIUM BEFORE FAILURE"
                    drawingNumber="BPE-39-15"
                    tone="cyanotype"
                  >
                    <SarcophagusCollapseRiskSim />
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
