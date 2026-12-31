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
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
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
import { buildWeightedGrid, getEp26Chapter } from "./ep26Data";
import { PhosphorWhiteSpectrumSim } from "./Ep26Sims";
import { EP26_SPECIMEN_STAGES, renderEp26SpecimenSvg } from "./Ep26Specimen";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep26Chapter06: React.FC = () => {
  const ch = getEp26Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 16 shots (4+3+2+4+3), all <= 6.3s (< 6.8s clip dur); 5 live B-roll (16 1st use NASA ISS + 04, 14, 17, 18 2nd use @1.8, 0 overlap w/ Ch05!)
  const g0 = buildWeightedGrid(seqDur[0], [5.0, 5.2, 4.9, 4.9]);
  const g1 = buildWeightedGrid(seqDur[1], [6.2, 6.2, 6.1]);
  const g2 = buildWeightedGrid(seqDur[2], [6.2, 6.3]);
  const g3 = buildWeightedGrid(seqDur[3], [4.5, 4.5, 4.4, 4.4]);
  const g4 = buildWeightedGrid(seqDur[4], [4.4, 4.2, 4.0]);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 32, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[1], durationFrames: 36, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Painting Yellow YAG:Ce Phosphor Over the 450 nm Blue Die */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_phosphor_macro_plate",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep26/plate_02_phosphor_macro.jpg"
                    fieldStamp="WHITE LED ARRAY · 450 nm BLUE DIE + YAG:Ce DOME"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WHITE LIGHT ILLUSION"
                      value="BLUE + YELLOW"
                      sublabel="HALF PASSES THROUGH · HALF DOWN-CONVERTS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_phosphor_white_sim",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PHOSPHOR DOWN-CONVERSION SPECTRUM"
                    headline="BLUE SPIKE + YELLOW DUST = DAYLIGHT WHITE"
                    drawingNumber="BPE-26-43"
                    tone="deep-lab"
                  >
                    <PhosphorWhiteSpectrumSim mode="blue_phosphor_white" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_smd_led_pcb_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_14.mp4"
                    imageSrc="media/ep26/broll_14_poster.jpg"
                    fieldStamp="SOLID-STATE DIODE ARRAY · ZERO HOT FILAMENT"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep26/cutout_03_led_bulb_cutaway.png"
                      position="bottom-right"
                      label="YAG:Ce DOME"
                      sublabel="CERIUM-DOPED GARNET PHOSPHOR CAP"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_10x_splitflap",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="EXACT POWER BUDGET · 1,600 LUMENS"
                    headline="10 W × 160 lm/W = 100 W × 16 lm/W"
                    drawingNumber="BPE-26-44"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                        <BlueprintSplitFlap
                          fromValue="16 lm/W"
                          toValue="160 lm/W"
                          label="LUMINOUS EFFICACY (EXACT 10× JUMP)"
                          accent="brass"
                          flipFrame={5}
                          flipDuration={18}
                          width={520}
                          fontSize={68}
                        />
                        <BlueprintSplitFlap
                          fromValue="100 W"
                          toValue="10 W"
                          label="POWER FOR 1,600 lm (90% SAVED)"
                          accent="crimson"
                          flipFrame={13}
                          flipDuration={18}
                          width={520}
                          fontSize={68}
                        />
                      </div>
                      <Img
                        src={staticFile("media/ep26/cutout_03_led_bulb_cutaway.png")}
                        style={{ width: 250, height: 420, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Old-School 100 W Tungsten Coil (>90% Heat Waste, 16 lm/W) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_tungsten_coil_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_04.mp4"
                    imageSrc="media/ep26/broll_04_poster.jpg"
                    fieldStamp="100 W TUNGSTEN FILAMENT · >90% INFRARED HEAT"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="INCANDESCENT WASTE"
                      value="16 lm/W"
                      sublabel="BURNS HOT ENOUGH TO BLISTER FINGERTIPS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_incandescent_heat_sim",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BLACKBODY RADIATION PENALTY"
                    headline="TUNGSTEN DUMPS >90% INTO INFRARED HEAT"
                    drawingNumber="BPE-26-45"
                    tone="deep-lab"
                  >
                    <PhosphorWhiteSpectrumSim mode="incandescent_heat" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_10w_vs_100w_versus",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={8}
                    eyebrow="EXACT 1,600 lm SHOWDOWN"
                    headline="10 W LED MATCHES A SCORCHING 100 W BULB"
                    drawingNumber="BPE-26-46"
                    tone="lit-drafting"
                    cutoutSrc="media/ep26/cutout_03_led_bulb_cutaway.png"
                    connectorLabel="10×"
                    leftCard={{
                      eyebrow: "TUNGSTEN FILAMENT",
                      title: "100 W -> 1,600 lm",
                      statBadge: "16 lm/W",
                      accent: "crimson",
                      debunked: true,
                      body: "Wastes over 90% of input wattage as invisible infrared heat and burns out in ~1,000 hours.",
                    }}
                    rightCard={{
                      eyebrow: "WHITE InGaN LED",
                      title: "10 W -> 1,600 lm",
                      statBadge: "160 lm/W",
                      accent: "brass",
                      body: "Delivers 10× higher efficacy directly in the visible band for tens of thousands of hours.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 160 lm/W Efficiency Leap & Specimen Stage 3 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_efficacy_bars",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LUMINOUS EFFICACY EVOLUTION"
                    headline="TEN TIMES MORE LIGHT PER WATT OF POWER"
                    drawingNumber="BPE-26-47"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="LIGHTING EFFICACY COMPARISON (lm/W)"
                      subtitle="VISIBLE LUMENS PRODUCED PER ELECTRICAL WATT"
                      maxValue={200}
                      width={1320}
                      height={540}
                      rows={[
                        { label: "INCANDESCENT TUNGSTEN", value: 16, displayValue: "16 lm/W · 100 W", tone: "crimson" },
                        { label: "FLUORESCENT TUBE", value: 70, displayValue: "70 lm/W · MERCURY", tone: "brass" },
                        { label: "MODERN WHITE InGaN LED", value: 160, displayValue: "160 lm/W · 10 W", tone: "cyan" },
                      ]}
                      startFrame={2}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_specimen_stage3",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-26"
                    specimenName="GaN BLUE LED EPITAXIAL CRYSTAL STACK"
                    stages={EP26_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.14}
                    renderSpecimenSvg={renderEp26SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Global Scale — Phones, Cities, Orbital NASA Space Crops & 2014 Nobel Map */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_phone_scale_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_17.mp4"
                    imageSrc="media/ep26/broll_17_poster.jpg"
                    fieldStamp="POCKET BACKLIGHTS · BILLIONS OF DISPLAYS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="DISPLAY REVOLUTION"
                      value="EVERY POCKET"
                      sublabel="PHONES · STADIUMS · UV WATER STERILIZERS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_city_grid_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_18.mp4"
                    imageSrc="media/ep26/broll_18_poster.jpg"
                    fieldStamp="GLOBAL URBAN LIGHTING · MASSIVE GRID SAVINGS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="PLANETARY IMPACT"
                      value="−90% WATTS"
                      sublabel="LIGHTING SHIFTED TO SOLID-STATE GaN"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_nasa_led_crops_broll",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_16.mp4"
                    imageSrc="media/ep26/broll_16_poster.jpg"
                    fieldStamp="NASA ISS PLANT HABITAT-04 · TUNED GaN LED ARRAYS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ORBITAL AGRICULTURE"
                      value="450 nm + RED"
                      sublabel="SPACE STATIONS GROW CROPS UNDER GaN LEDs"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_nobel_global_map",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="2014 NOBEL PRIZE IN PHYSICS · GLOBAL JOURNEY"
                    title="FROM RURAL TOKUSHIMA TO STOCKHOLM"
                    center={[42, 38]}
                    scale={295}
                    pins={[
                      { lon: 134.56, lat: 34.07, name: "TOKUSHIMA & NAGOYA", tag: "1986–1993 GaN BREAKTHROUGH", accent: true, labelSide: "left" },
                      { lon: 18.07, lat: 59.33, name: "STOCKHOLM", tag: "2014 NOBEL PHYSICS PRIZE", accent: true, labelSide: "top" },
                      { lon: -119.7, lat: 34.42, name: "UC SANTA BARBARA", tag: "SOLID-STATE LIGHTING LAB", accent: false, labelSide: "right" },
                    ]}
                    arcs={[
                      { from: [134.56, 34.07], to: [18.07, 59.33], label: "2014 NOBEL", startFrame: 6, durationFrames: 34, accent: true },
                    ]}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: 2014 Nobel Citation & Final Synthesis */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_nobel_citation_card",
                startFrame: g4[0],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="ROYAL SWEDISH ACADEMY OF SCIENCES · STOCKHOLM"
                    dateLabel="OCTOBER 7, 2014 · NOBEL PRIZE IN PHYSICS"
                    headline="AKASAKI, AMANO & NAKAMURA — EFFICIENT BLUE LEDs"
                    quoteLines={[
                      "For the invention of efficient blue light-emitting diodes",
                      "which has enabled bright and energy-saving white light sources.",
                    ]}
                    highlightPhrase="efficient blue light-emitting diodes"
                    citation="THE NOBEL COMMITTEE FOR PHYSICS · 2014 SCIENTIFIC BACKGROUND"
                    pointerLabel="31-YEAR WALL BROKEN"
                    companionStickerSrc="media/ep26/cutout_02_blue_led_die.png"
                  />
                ),
              },
              {
                id: "ch06_three_locks_recap",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THREE ATOMIC BREAKTHROUGHS COMBINED"
                    headline="BUFFER · ANNEAL · 3 nm QUANTUM WELL"
                    drawingNumber="BPE-26-50"
                    tone="cyanotype"
                  >
                    <BlueprintSpecCard
                      eyebrow="LOCKS 01 & 02 · CRYSTAL + CHARGE"
                      title="510°C BUFFER + N2 BAKE"
                      statBadge="10⁶× CONDUCTIVE"
                      accent="brass"
                      width={520}
                      revealStartFrame={2}
                    >
                      <p style={cardBodyStyle}>
                        A 20 nm cushion tamed sapphire&apos;s 16% gap, and 400–700°C nitrogen freed Mg-H handcuffs.
                      </p>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep26/cutout_01_gan_wafer.png")}
                      style={{ width: 280, height: 204, objectFit: "contain", flexShrink: 0 }}
                    />
                    <BlueprintSpecCard
                      eyebrow="LOCK 03 · PHOTONS + WHITE"
                      title="3 nm InGaN + YAG:Ce"
                      statBadge="160 lm/W"
                      accent="crimson"
                      width={520}
                      revealStartFrame={10}
                    >
                      <p style={cardBodyStyle}>
                        Indium valleys dodged cracks at 450 nm, turning 10 W into the light of a 100 W bulb.
                      </p>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_closing_specimen",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BLUEPRINT EARTH · EPISODE 26 ARCHIVE"
                    headline="HOW THREE ENGINEERS REWROTE LIGHT"
                    drawingNumber="BPE-26-51"
                    tone="deep-lab"
                  >
                    <PhosphorWhiteSpectrumSim mode="blue_phosphor_white" />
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
