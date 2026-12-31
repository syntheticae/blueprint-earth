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
import { PrimarySourceProofCard } from "../../components/v9/PrimarySourceProofCard";
import {
  BlueprintBarChart,
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollMarkerHighlight,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildWeightedGrid, getEp26Chapter } from "./ep26Data";
import { HydrogenPassivationAnnealSim } from "./Ep26Sims";
import { EP26_SPECIMEN_STAGES, renderEp26SpecimenSvg } from "./Ep26Specimen";

const TRANS = 16;

export const Ep26Chapter04: React.FC = () => {
  const ch = getEp26Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beats: [17.1, 27.4, 16.23, 16.43, 14.77] -> 3+5+3+3+3 = 17 shots (all <= 5.8s < 6.8s; 6 B-roll: 14, 18 1st + 06, 08, 10, 12 2nd @1.8, 0 overlap w/ Ch03!)
  const g0 = buildWeightedGrid(seqDur[0], [5.6, 5.8, 5.6]);
  const g1 = buildWeightedGrid(seqDur[1], [5.4, 5.6, 5.6, 5.4, 5.4]);
  const g2 = buildWeightedGrid(seqDur[2], [5.4, 5.6, 5.2]);
  const g3 = buildWeightedGrid(seqDur[3], [5.4, 5.6, 5.4]);
  const g4 = buildWeightedGrid(seqDur[4], [5.2, 4.8, 4.8]);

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
          { file: "audio/sfx/breaker_snap.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[0], durationFrames: 32, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Clear Crystals Weren't Enough — P-N Junction Needs Both Halves */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_wafer_slide_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_06.mp4"
                    imageSrc="media/ep26/broll_06_poster.jpg"
                    fieldStamp="P-N DIODE ARCHITECTURE · TWO OPPOSITE HALVES"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="HALFWAY DEADLOCK"
                      value="n-GaN ONLY"
                      sublabel="SILICON GAVE ELECTRONS — HOLES STAYED DEAD"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_ntype_vs_ptype_versus",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="DIODE ONE-WAY ATOMIC WATERFALL"
                    headline="n-TYPE WORKED — p-TYPE TURNED TO GLASS"
                    drawingNumber="BPE-26-25"
                    tone="lit-drafting"
                    cutoutSrc="media/ep26/cutout_02_blue_led_die.png"
                    connectorLabel="P-N"
                    leftCard={{
                      eyebrow: "n-TYPE GaN (Si DOPED)",
                      title: "FREE ELECTRONS",
                      statBadge: "EASY CONDUCTOR",
                      accent: "brass",
                      body: "Silicon atoms handed gallium nitride abundant mobile electrons on the first try.",
                    }}
                    rightCard={{
                      eyebrow: "p-TYPE GaN (Mg DOPED)",
                      title: "10⁸ Ω·cm DEAD BRICK",
                      statBadge: "20-YEAR MYSTERY",
                      accent: "crimson",
                      debunked: true,
                      body: "Adding magnesium to create positive holes somehow produced a stubborn electrical insulator.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_city_dark_scale_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_18.mp4"
                    imageSrc="media/ep26/broll_18_poster.jpg"
                    fieldStamp="THE MISSING HALF · GLOBAL LIGHTING STALLED"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="OHMMETER SHOCK"
                      value="10⁸ Ω·cm"
                      sublabel="BEHAVED LIKE DRY WINDOW GLASS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 20-Year Insulator Brick & Resistivity Scale */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_ic_probe_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_12.mp4"
                    imageSrc="media/ep26/broll_12_poster.jpg"
                    fieldStamp="DOPANT PARADOX · CONDUCTIVE METAL INSIDE INSULATOR"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollMarkerHighlight
                      kind="circle"
                      x={780}
                      y={380}
                      width={340}
                      height={240}
                      label="Mg ACCEPTOR LOCKED"
                      color="#D91E36"
                      startFrame={8}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_mgh_locked_sim",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ATOMIC PASSIVATION · AS-GROWN Mg-DOPED GaN"
                    headline="ROGUE HYDROGEN HANDCUFFED EVERY Mg ATOM"
                    drawingNumber="BPE-26-26"
                    tone="deep-lab"
                  >
                    <HydrogenPassivationAnnealSim mode="mg_h_locked" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_resistivity_splitflap",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ELECTRICAL RESISTIVITY WALL"
                    headline="TWENTY YEARS STUCK AT 10⁸ Ω·cm"
                    drawingNumber="BPE-26-27"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 44, width: "100%", justifyContent: "center" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap fromValue="Mg DOPED" toValue="10⁸ Ω·cm" label="AS-GROWN RESISTIVITY (DEAD)" accent="crimson" flipFrame={6} flipDuration={18} width={480} />
                        <BlueprintSplitFlap fromValue="1969" toValue="1989" label="YEARS OF p-TYPE DEADLOCK" accent="brass" flipFrame={14} flipDuration={18} width={480} />
                      </div>
                      <Img
                        src={staticFile("media/ep26/cutout_01_gan_wafer.png")}
                        style={{ width: 380, height: 276, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch04_resistivity_drop_bars",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE INSULATOR WALL IN NUMBERS"
                    headline="Mg-GaN RESISTED CURRENT LIKE DRY GLASS"
                    drawingNumber="BPE-26-27B"
                    tone="lit-drafting"
                  >
                    <BlueprintBarChart
                      title="p-GaN RESISTIVITY LOG SCALE (LOG10 Ω·cm)"
                      subtitle="SIX ORDERS OF MAGNITUDE BLOCKED UNTIL HYDROGEN ESCAPED"
                      maxValue={9}
                      rows={[
                        { label: "AS-GROWN (Mg-H LOCKED)", value: 8.0, displayValue: "10⁸ Ω·cm · DEAD", tone: "crimson" },
                        { label: "NH3 BAKE (RE-PASSIVATED)", value: 6.5, displayValue: "10⁶ Ω·cm · RE-LOCKED", tone: "brass" },
                        { label: "N2 BAKE 700°C (UNLOCKED)", value: 0.3, displayValue: "~2 Ω·cm · 10⁶× DROP", tone: "cyan" },
                      ]}
                      startFrame={4}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_specimen_stage2",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-26"
                    specimenName="GaN BLUE LED EPITAXIAL CRYSTAL STACK"
                    stages={EP26_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.68}
                    renderSpecimenSvg={renderEp26SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 1989 Electron Microscope Accident (LEEBI — 100x Brighter!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_microscope_beam_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_10.mp4"
                    imageSrc="media/ep26/broll_10_poster.jpg"
                    fieldStamp="NAGOYA LAB · 1989 ELECTRON MICROSCOPE ACCIDENT"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="AMANO'S ACCIDENT · 1989"
                      value="100× BRIGHTER"
                      sublabel="STRAY SEM BEAM WOKE DEAD Mg-GaN"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_leebi_compare",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="LOW-ENERGY ELECTRON BEAM IRRADIATION (LEEBI)"
                    headline="ONE STRAY BEAM ACTIVATED p-TYPE GaN"
                    drawingNumber="BPE-26-28"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard
                      eyebrow="UNEXPOSED WAFER"
                      title="DARK INSULATOR"
                      statBadge="DEAD ROCK"
                      accent="crimson"
                      debunked
                      revealStartFrame={2}
                      width={460}
                    >
                      Untouched magnesium-doped regions stayed completely non-conductive and dim.
                    </BlueprintSpecCard>
                    <Img src={staticFile("media/ep26/cutout_01_gan_wafer.png")} style={{ width: 250, height: 185, objectFit: "contain", alignSelf: "center" }} />
                    <BlueprintSpecCard
                      eyebrow="SEM BEAM SPOT · 1989"
                      title="100× BRIGHTER GLOW"
                      statBadge="TRUE p-TYPE"
                      accent="brass"
                      revealStartFrame={8}
                      width={460}
                    >
                      Wherever Amano's electron beam grazed, the crystal conducted current — but why?
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch04_led_pcb_first_broll",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_14.mp4"
                    imageSrc="media/ep26/broll_14_poster.jpg"
                    fieldStamp="FIRST TRUE p-n GaN GLOW · SLOW SEM LIMIT"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep26/cutout_02_blue_led_die.png"
                      position="bottom-right"
                      label="TOO SLOW TO SCALE"
                      sublabel="COULD NOT SCAN MILLIONS OF WAFERS BY SEM"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Nakamura's 1992 Chemical Detective Solve (NH3 -> 3 Rogue H Atoms) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_ammonia_chem_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_08.mp4"
                    imageSrc="media/ep26/broll_08_poster.jpg"
                    fieldStamp="AMMONIA FEED GAS (NH3) · HIDDEN HYDROGEN SOURCE"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="NAKAMURA · 1992"
                      value="NH3 -> 3 H"
                      sublabel="EVERY NITROGEN DRAGGED IN 3 HYDROGEN ATOMS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_primary_source_1992",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="JAPANESE JOURNAL OF APPLIED PHYSICS · VOL. 31"
                    dateLabel="FEBRUARY 1992 · L139–L142"
                    headline="PURE N2 ANNEALING CRACKED THE CASE"
                    quoteLines={[
                      "Thermal annealing in N2-ambient above 400°C dissociates",
                      "Mg-H complexes and boils atomic hydrogen out of the film,",
                      "converting insulating Mg-doped GaN into ~2 Ω·cm p-type.",
                    ]}
                    highlightPhrase="dissociates Mg-H complexes"
                    citation="S. NAKAMURA, T. MUKAI, M. SENOH & N. IWASA · NICHIA CHEMICAL"
                    pointerLabel="1,000,000× RESISTIVITY DROP"
                    companionStickerSrc="media/ep26/cutout_01_gan_wafer.png"
                  />
                ),
              },
              {
                id: "ch04_mgh_handcuff_detail",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AMMONIA PASSIVATION MECHANISM"
                    headline="HYDROGEN LOCKED EVERY POSITIVE HOLE"
                    drawingNumber="BPE-26-29"
                    tone="cyanotype"
                  >
                    <HydrogenPassivationAnnealSim mode="mg_h_locked" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: 400-700°C Pure Nitrogen Bake Boils H2 Out -> 1,000,000x Drop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_n2_anneal_unlocked_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PURE N2 THERMAL ANNEALING · 400–700°C"
                    headline="SIMPLE NITROGEN BAKE BOILED HYDROGEN OUT"
                    drawingNumber="BPE-26-30"
                    tone="deep-lab"
                  >
                    <HydrogenPassivationAnnealSim mode="n2_anneal_unlocked" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_sem_vs_oven_versus",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="FACTORY SCALABILITY"
                    headline="EXPENSIVE ELECTRON BEAM VS PLAIN N2 OVEN"
                    drawingNumber="BPE-26-32"
                    tone="lit-drafting"
                    cutoutSrc="media/ep26/cutout_02_blue_led_die.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "1989 LEEBI MICROSCOPE",
                      title: "SPOT-BY-SPOT SCAN",
                      statBadge: "TOO SLOW",
                      accent: "crimson",
                      debunked: true,
                      body: "Knocked hydrogen loose only at shallow electron depths — useless for mass production.",
                    }}
                    rightCard={{
                      eyebrow: "1992 N2 ANNEAL OVEN",
                      title: "WHOLE-WAFER BAKE",
                      statBadge: "1,000,000× DROP",
                      accent: "brass",
                      body: "Baking in hydrogen-free nitrogen activated entire batches uniformly in minutes.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_bridge_to_quantum_well",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NEXT · TWO FINAL QUANTUM CURVEBALLS"
                    headline="PURE GaN STILL FIRED INVISIBLE UV LIGHT"
                    drawingNumber="BPE-26-33"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap fromValue="10⁸ Ω·cm" toValue="~2 Ω·cm" label="LOCK 02 SOLVED · p-GaN ACTIVE" accent="brass" flipFrame={4} flipDuration={18} width={450} />
                      <BlueprintSplitFlap fromValue="365 nm" toValue="450 nm" label="NEXT · 3.40 eV UV -> 2.75 eV BLUE" accent="crimson" flipFrame={12} flipDuration={18} width={450} />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
