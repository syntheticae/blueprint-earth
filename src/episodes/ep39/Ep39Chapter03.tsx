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
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintMarkerAnnotate, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp39Chapter } from "./ep39Data";
import { ChernobylArchCutawayCad3D } from "./Ep39Cad3D";
import { ChernobylTeflonSkidSim } from "./Ep39Sims";
import { EP39_SPECIMEN_STAGES, renderEp39SpecimenSvg } from "./Ep39Specimen";

const TRANS = 16;

export const Ep39Chapter03: React.FC = () => {
  const ch = getEp39Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 5 transitions (3+5+3+4+2+3 = 20 shots; ALL <= 5.7s; 7/20 live B-roll)
  // Staggered 2nd uses: broll_12 (1.5s), broll_09 (1.5s), broll_10 (1.5s), broll_06 (1.5s) -> all 6.80s - 1.50s = 5.30s!
  const g0 = buildShotGrid(seqDur[0] ?? 432, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 853, 5);
  const g2 = buildShotGrid(seqDur[2] ?? 464, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 620, 4);
  const g4 = buildShotGrid(seqDur[4] ?? 308, 2);
  const g5 = buildShotGrid(seqDur[5] ?? 638, 3);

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
          { file: "audio/sfx/blueprint_unfold.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 432) + (seqDur[1] ?? 853) + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 432) + (seqDur[1] ?? 853) + (seqDur[2] ?? 464) + (seqDur[3] ?? 620) + (seqDur[4] ?? 308) + g5[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (14.4s): 1992 Global Design Contest — 3 shots (~4.8s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 432}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_blueprints_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_17.mp4"
                    imageSrc="media/ep39/broll_17_poster.jpg"
                    fieldStamp="1992 UKRAINE COMPETITION · 394 GLOBAL ENGINEERING PROPOSALS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1 OUT OF 394 ENTRIES"
                      value="SLIDING ARCH"
                      sublabel="BUILD OFF-SITE · DELIVER OVER REACTOR 4"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_chernobyl_map",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMapCanvas
                    theme="blueprint"
                    title="CHERNOBYL EXCLUSION ZONE · 30 km RADIATION CORRIDOR"
                    center={[30.13, 51.345]}
                    scale={145000}
                    eyebrow="NORTHERN UKRAINE · 327 m OFF-SITE SLIDE CORRIDOR"
                    pins={[
                      { name: "PRYPIAT", lon: 30.048, lat: 51.406, tag: "3 km NW · EVACUATED", accent: false, labelSide: "left" },
                      { name: "REACTOR 4 / NSC", lon: 30.100, lat: 51.389, tag: "327 m TEFLON TRACK", accent: true, labelSide: "right" },
                      { name: "CHORNOBYL TOWN", lon: 30.222, lat: 51.276, tag: "15 km SE · CREW BASE", accent: false, labelSide: "left" },
                    ]}
                    arcs={[
                      { from: [30.222, 51.276], to: [30.100, 51.389], label: "15 km ACCESS", accent: true },
                    ]}
                  />
                ),
              },
              {
                id: "ch03_b01_specimen_s1",
                startFrame: g0[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-39"
                    specimenName="CHERNOBYL CONFINEMENT ANATOMY"
                    stages={EP39_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.45}
                    renderSpecimenSvg={renderEp39SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (28.4s): Clean Pad Excavation & 25m Piles — 5 shots (~5.68s -> keep B-roll <= 5.2s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 853}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_excavation_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_13.mp4"
                    imageSrc="media/ep39/broll_13_poster.jpg"
                    fieldStamp="CLEAN STAGING PAD · 327 m WEST OF REACTOR 4"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STEP 1 · DECONTAMINATION"
                      value="CLEAN SLAB"
                      sublabel="CONTAMINATED TOPSOIL STRIPPED & SHIELDED"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_pile_spec",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DEEP RAIL FOUNDATIONS"
                    headline="1 m CONCRETE PILES DRILLED 25 m DEEP"
                    drawingNumber="BPE-39-16"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="PILE DEPTH"
                        fromValue="00 m"
                        toValue="25 m"
                        flipFrame={4}
                        accent="brass"
                        width={450}
                        fontSize={72}
                      />
                      <BlueprintSpecCard
                        eyebrow="TWIN FOUNDATION BEAMS"
                        title="20,000 m³ REINFORCED CONCRETE"
                        statBadge="±1 mm LEVEL"
                        accent="brass"
                        width={620}
                        revealStartFrame={6}
                      >
                        North and south continuous foundation rails span the clean erection yard straight past Unit 4.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b02_rails_aerial_broll",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_12.mp4"
                    imageSrc="media/ep39/broll_12_poster.jpg"
                    fieldStamp="LONGITUDINAL SKID BEAMS · MILLIMETER LEVEL TOLERANCE"
                    loopVideo={false}
                    startFromSec={1.1}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_nsc_arch.png"
                      label="NORTH & SOUTH RAILS"
                      sublabel="ANCHORED ON 25 m DEEP PILES"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_arch_cutaway",
                startFrame: g1[3],
                render: () => <ChernobylArchCutawayCad3D focus="arch" />,
              },
              {
                id: "ch03_b02_levelness_card",
                startFrame: g1[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY MILLIMETERS MATTER"
                    headline="RAIL DIPS OVERLOAD 700 t SKID SHOES"
                    drawingNumber="BPE-39-17"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 42, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_ptfe_skid.png")}
                        style={{ width: 520, height: 360, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="TRACK PRECISION"
                        title="CONTINUOUS LASER-LEVELED TRACK"
                        statBadge="327 m RUN"
                        accent="brass"
                        width={580}
                        revealStartFrame={4}
                      >
                        Heavy soil compaction and 1-meter piles ensured the twin guide beams wouldn't bow under 36,000 tons.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (15.5s): Top-Down Radiation Trap — 3 shots (~5.15s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 464}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03_top_down_versus",
                startFrame: g2[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE VERTICAL GAMMA SHINE TRAP"
                    headline="WHY CREWS BUILT THE ROOF ON GROUND"
                    drawingNumber="BPE-39-18"
                    tone="obsidian-lab"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep39/cutout_nsc_arch.png"
                    leftCard={{
                      eyebrow: "NORMAL BOTTOM-UP BUILD",
                      title: "HIGH-ALTITUDE RADIATION EXPOSURE",
                      statBadge: "HIGH DOSE",
                      accent: "crimson",
                      debunked: true,
                      body: "At 108 m elevation, direct line-of-sight gamma rays from Unit 4's roof hit steelworkers much harder.",
                    }}
                    rightCard={{
                      eyebrow: "TOP-DOWN JACKING",
                      title: "WELD CROWN ON SHIELDED PAD",
                      statBadge: "3 LIFTS",
                      accent: "brass",
                      body: "Bolt the crown near the shielded concrete floor, hoist with strand jacks, and splice lower legs from below.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_b03_arch_cranes_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_09.mp4"
                    imageSrc="media/ep39/broll_09_poster.jpg"
                    fieldStamp="STRAND-JACK LIFTING TOWERS · 3-STAGE TOP-DOWN ERECTION"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="UPSIDE-DOWN ASSEMBLY"
                      value="3 JACK STAGES"
                      sublabel="CROWN BOLTED LOW · HOISTED SKYWARD IN STEPS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03_dose_chart",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RADIATION-DRIVEN ERECTION GEOMETRY"
                    headline="STAYING LOW SLASHED GAMMA DOSE"
                    drawingNumber="BPE-39-19"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <BlueprintBarChart
                        title="RELATIVE WORKER RADIATION EXPOSURE BY WORK ZONE"
                        subtitle="CLEAN PAD GROUND SHIELDING vs UNSHIELDED HIGH ELEVATION"
                        maxValue={100}
                        width={860}
                        height={440}
                        rows={[
                          { label: "DIRECTLY OVER 1986 ROOF", value: 100, displayValue: "LETHAL", tone: "crimson" },
                          { label: "108 m OPEN AIR (327 m WEST)", value: 42, displayValue: "HIGH SHINE", tone: "brass" },
                          { label: "GROUND CLEAN PAD (TOP-DOWN)", value: 12, displayValue: "SHIELDED", tone: "cyan" },
                        ]}
                      />
                      <BlueprintSpecCard
                        eyebrow="SAFETY PAYOFF"
                        title="GROUND-LEVEL SPLICING"
                        statBadge="2 HALVES"
                        accent="brass"
                        width={460}
                        revealStartFrame={5}
                      >
                        Building East and West halves in 3 lifts kept welders near ground shielding throughout assembly.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (20.7s): Three-Stage Jacking & 2 Halves — 4 shots (~5.16s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 620}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_steel_factory_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_14.mp4"
                    imageSrc="media/ep39/broll_14_poster.jpg"
                    fieldStamp="1-METER TUBULAR STEEL MEMBERS · BOLTED INTO 13 ARCH RIBS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="MODULAR STEEL SKELETON"
                      value="13 ARCH RIBS"
                      sublabel="1 m DIAMETER STEEL TUBES SPACED 12.5 m APART"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_two_halves_card",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TWO-HALF SEQUENTIAL BUILD"
                    headline="EAST HALF SLID 112 m INTO BAY FIRST"
                    drawingNumber="BPE-39-20"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="EAST HALF STAGING SHIFT"
                        fromValue="000 m"
                        toValue="112 m"
                        flipFrame={4}
                        accent="brass"
                        width={460}
                        fontSize={72}
                      />
                      <BlueprintSpecCard
                        eyebrow="DOUBLE-HALF MERGE"
                        title="WEST HALF BUILT BEHIND IT"
                        statBadge="25,000 t"
                        accent="brass"
                        width={600}
                        revealStartFrame={6}
                      >
                        Building half the arch at a time halved the lifting tower footprint, then massive pins joined both halves.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b04_span_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_10.mp4"
                    imageSrc="media/ep39/broll_10_poster.jpg"
                    fieldStamp="MERGED MEGA-ARCH · 257 m WIDE × 162 m LONG × 108 m TALL"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_nsc_arch.png"
                      label="257 m CLEAR SPAN"
                      sublabel="WIDER THAN TWO FOOTBALL FIELDS"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_dimensions_spec",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COMPLETED SHELL ENVELOPE"
                    headline="COVERS NOTRE-DAME OR EIFFEL BASE"
                    drawingNumber="BPE-39-21"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_nsc_arch.png")}
                        style={{ width: 640, height: 220, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.62))" }}
                      />
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 34, width: "100%" }}>
                        <BlueprintSpecCard eyebrow="HEIGHT" title="108 METERS" statBadge="32 STORIES" accent="brass" width={360} revealStartFrame={2}>
                          Clears the 1986 reactor stack roof with full crane headroom inside.
                        </BlueprintSpecCard>
                        <BlueprintSpecCard eyebrow="CLEAR SPAN" title="257 METERS" statBadge="2+ FIELDS" accent="brass" width={360} revealStartFrame={6}>
                          Straddles Reactor 4 without touching a single cracked 1986 wall.
                        </BlueprintSpecCard>
                        <BlueprintSpecCard eyebrow="LENGTH" title="162 METERS" statBadge="12 BAYS" accent="brass" width={360} revealStartFrame={10}>
                          Thirteen primary tubular steel arch ribs linked by rigid cross-bracing.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (10.3s): Arch Join — 2 shots (~5.13s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 308}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05_joined_plate",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_21.mp4"
                    imageSrc="media/ep39/broll_21_poster.jpg"
                    fieldStamp="JULY 2015 · EAST & WEST ARCH HALVES JOINED INTO ONE 36,000 t SHELL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ASSEMBLY COMPLETE"
                      value="36,000 TONS"
                      sublabel="NOW ONE BRUTAL PHYSICS TRAP WAITED ON THE RAILS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b05_truss_broll",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_06.mp4"
                    imageSrc="media/ep39/broll_06_poster.jpg"
                    fieldStamp="STRUCTURAL PINS LOCKED · READY FOR 327 m TRANSFER"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_nsc_arch.png"
                      label="ONE FINAL CATCH"
                      sublabel="HOW DO YOU MOVE 36,000 TONS?"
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

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06 (21.3s): Friction Trap Open Loop #2 — 3 shots (~7.0s -> 4 shots ~5.3s for crisp pacing!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 638}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b06_friction_math",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COULOMB FRICTION EQUATION · F = μ × N"
                    headline="BARE STEEL NEEDS 25,200 t OF SHOVE"
                    drawingNumber="BPE-39-22"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="BARE STEEL DRAG (μ = 0.70)"
                        fromValue="00,000 t"
                        toValue="25,200 t"
                        flipFrame={5}
                        accent="crimson"
                        width={490}
                        fontSize={64}
                      />
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard
                          eyebrow="FOUNDATION SHEAR FAILURE"
                          title="STEEL GALLS & TEARS CONCRETE BEAMS"
                          statBadge="36,000 × 0.70"
                          accent="crimson"
                          width={590}
                          revealStartFrame={6}
                        >
                          Pushing 25,200 tons sideways would cold-weld bare steel plates and rip the guide beams clean out of Ukrainian soil.
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" placement="corner-badge" width={92} height={74} startFrame={12} />
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b06_sim_trap",
                startFrame: g5[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OPEN LOOP · THE RAIL SEIZURE TRAP"
                    headline="WHY BARE STEEL LOCKS SOLID AT 36,000 TONS"
                    drawingNumber="BPE-39-23"
                    tone="cyanotype"
                  >
                    <ChernobylTeflonSkidSim mode="friction" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b06_next_teflon_preview",
                startFrame: g5[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ENTER CHAPTER 4 · MATERIAL BREAKTHROUGH"
                    headline="TEFLON ERASED 23,760 TONS OF DRAG"
                    drawingNumber="BPE-39-24"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_ptfe_skid.png")}
                        style={{ width: 540, height: 380, objectFit: "contain", filter: "drop-shadow(0 24px 38px rgba(0,0,0,0.75))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="MAMMOET SKIDDING SYSTEM"
                        title="116 PTFE SHOES + 224 SYNCED JACKS"
                        statBadge="μ = 0.04"
                        accent="brass"
                        width={580}
                        revealStartFrame={5}
                      >
                        Swap bare steel contact for mirror stainless + pure white PTFE, and horizontal push drops nearly 18-fold.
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
