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
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp29Chapter, splitBeatsToFive } from "./ep29Data";
import { PhasedArrayPcbCad3D } from "./Ep29Cad3D";
import { PhasedArrayBeamSteerSim } from "./Ep29Sims";
import { EP29_SPECIMEN_STAGES, renderEp29SpecimenSvg } from "./Ep29Specimen";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep29Chapter03: React.FC = () => {
  const ch = getEp29Chapter("ch03");
  const fiveBeats = splitBeatsToFive(ch.beats);
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 3+3+3+3+3 = 15 shots (6 B-roll: broll_16 1st-use + 01,03,04,10,18 @ startFromSec=1.8; ZERO Ch02 overlap!)
  const g0 = buildShotGrid(seqDur[0], 2);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: g0[0] + 10, durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (Part A): 3 cm Multilayer PCB Sandwich — Live 3D CAD #1 (focus="array") */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_pcb_cad3d_array",
                startFrame: g0[0],
                render: () => <PhasedArrayPcbCad3D focus="array" />,
              },
              {
                id: "ch03_alpine_rooftop_broll2",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_01_alpine_rooftop.mp4"
                    imageSrc="media/ep29/broll_01_alpine_rooftop_poster.jpg"
                    fieldStamp="3 cm SEALED POLYCARBONATE RADOME"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="TUNED COVER"
                      value="12 GHz PASS"
                      sublabel="MINIMAL RF REFLECTION THROUGH PLASTIC"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* PART B (Beat 01): 640 Silicon Beamforming ASICs (focus="chips") vs Half-Ton Coax Spools */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_pcb_cad3d_chips",
                startFrame: g1[0],
                render: () => <PhasedArrayPcbCad3D focus="chips" />,
              },
              {
                id: "ch03_coax_vs_cmos_versus",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="HOW TO DELAY LIGHT BY 20.8 ps"
                    headline="HALF-TON COAX SPOOLS VS SILICON SWITCHES"
                    drawingNumber="BPE-29-13"
                    tone="lit-drafting"
                    cutoutSrc="media/ep29/cutout_03_beamformer_asic.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "EARLY RADAR DELAY",
                      title: "1,280 COAX LOOPS",
                      statBadge: "500 kg MASS",
                      accent: "crimson",
                      debunked: true,
                      body: "Physical wire spools for 1,280 tiles would turn a roof slab into a half-ton beast.",
                    }}
                    rightCard={{
                      eyebrow: "640 SILICON ASICs",
                      title: "TRANSISTOR PATHS",
                      statBadge: "2 TILES/CHIP",
                      accent: "brass",
                      body: "Microscopic CMOS delay lines switch in billionths of a second behind plated vias.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_parabolic_meadow_broll2",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_03_parabolic_dish_meadow.mp4"
                    imageSrc="media/ep29/broll_03_parabolic_dish_meadow_poster.jpg"
                    fieldStamp="LEGACY HARDWARE · BULKY MECHANICAL WAVEGUIDES"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="SILICON DENSITY"
                      value="640 CHIPS"
                      sublabel="2 COPPER PATCHES PER BEAMFORMER"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: SpecimenSpine Stage 1 + 6-Bit Digital Phase Shifters (64 Steps = 5.625°) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_specimen_stage1",
                startFrame: g2[0],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-29-ARRAY"
                    specimenName="1,280-ELEMENT PHASED-ARRAY FLAT DISH"
                    stages={EP29_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.48}
                    renderSpecimenSvg={renderEp29SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch03_six_bit_flap",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="6-BIT BINARY PHASE RESOLUTION"
                    headline="360° ÷ 64 STEPS = 5.625° PER CLICK"
                    drawingNumber="BPE-29-14"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="64 STEPS"
                        toValue="5.625°"
                        label="6 BINARY SWITCHES ACROSS 360° WAVE CYCLE"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={16}
                        width={540}
                        fontSize={72}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_03_beamformer_asic.png")}
                        style={{ width: 270, height: 240, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_telecom_tower_broll2",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_10_telecom_tower_aerial.mp4"
                    imageSrc="media/ep29/broll_10_telecom_tower_aerial_poster.jpg"
                    fieldStamp="COLLECTIVE AVERAGING · SUB-DEGREE ACCURACY"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="1,280-ELEMENT AVERAGE"
                      value="< 0.1° LOCK"
                      sublabel="DISCRETE CLICKS SMOOTH OUT TOGETHER"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_layer_stack_cards",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="MULTILAYER RF ARCHITECTURE"
                    headline="COPPER PATCHES ABOVE, SILICON TIMING BELOW"
                    drawingNumber="BPE-29-14B"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="TOP LAMINATE"
                        title="1,280 COPPER PATCHES"
                        statBadge="λ/2 PITCH"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 145, height: 125, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Honeycomb microstrip radiators transmit and receive 12 GHz Ku-band waves.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="BOTTOM BACKPLANE"
                        title="640 BEAMFORMER DIES"
                        revealStartFrame={5}
                        statBadge="6-BIT CMOS"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_03_beamformer_asic.png")} style={{ width: 138, height: 122, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Plated vias feed two patches per chip with independent phase and gain control.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Collective Averaging Bar Chart & IEEE Primary Source Proof Card */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_bit_resolution_chart",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PHASE QUANTIZATION STEPS"
                    headline="WHY 6-BIT SILICON HITS THE SWEET SPOT"
                    drawingNumber="BPE-29-15"
                    tone="deep-lab"
                  >
                    <BlueprintBarChart
                      title="DISCRETE PHASE STATES PER 360° RF CYCLE"
                      subtitle="6-BIT CMOS DELIVERS 64 CLEAN STATES (5.625°) WITHOUT BLOATING DIE AREA"
                      maxValue={70}
                      width={1320}
                      height={540}
                      rows={[
                        { label: "3-BIT COARSE SHIFTER (45.0°)", value: 8, displayValue: "8 STATES", tone: "crimson" },
                        { label: "4-BIT ENTRY SHIFTER (22.5°)", value: 16, displayValue: "16 STATES", tone: "cyan" },
                        { label: "6-BIT CONSUMER BEAMFORMER (5.625°)", value: 64, displayValue: "64 STATES", tone: "brass" },
                      ]}
                      startFrame={3}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_ieee_source_card",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="IEEE ANTENNA THEORY · FCC Ku-band RULES"
                    dateLabel="GRATING LOBE CONDITION"
                    headline="THE HALF-WAVELENGTH LAW"
                    quoteLines={[
                      "Element pitch exceeding λ/2 (12.5 mm at 12 GHz)",
                      "spawns secondary phantom grating lobes into GEO arcs.",
                    ]}
                    highlightPhrase="λ/2 (12.5 mm at 12 GHz)"
                    citation="FCC PART 25 & IEEE PHASED-ARRAY DESIGN"
                    pointerLabel="NON-NEGOTIABLE"
                    companionStickerSrc="media/ep29/cutout_03_beamformer_asic.png"
                  />
                ),
              },
              {
                id: "ch03_sat_orbit_broll2",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_18_satellite_orbit_earth.mp4"
                    imageSrc="media/ep29/broll_18_satellite_orbit_earth_poster.jpg"
                    fieldStamp="FCC SPECTRUM COMPLIANCE · ZERO RIVAL INTERFERENCE"
                    preset="dolly-out"
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="CRITICAL PITCH RULE"
                      value="≤ λ/2"
                      sublabel="12.5 mm MAX GAP AT 12 GHz"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={190}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_averaging_flap",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="COLLECTIVE ARRAY PRECISION"
                    headline="1,280 COARSE CLICKS AVERAGE TO 0.1° AIM"
                    drawingNumber="BPE-29-15B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="5.625° STEP"
                        toValue="<0.1° LOCK"
                        label="QUANTIZATION ERRORS CANCEL ACROSS 1,280 ELEMENTS"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={16}
                        width={580}
                        fontSize={64}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_03_beamformer_asic.png")}
                        style={{ width: 270, height: 240, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Grating Lobe Phantom Beam Failure Simulator */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_grating_lobe_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SPACING FAILURE PHYSICS"
                    headline="STRETCHING GAPS SPAWNS PHANTOM BEAMS"
                    drawingNumber="BPE-29-16"
                    tone="deep-lab"
                  >
                    <PhasedArrayBeamSteerSim mode="grating_lobe" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_rocket_launch_broll",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_16_rocket_day_launch.mp4"
                    imageSrc="media/ep29/broll_16_rocket_day_launch_poster.jpg"
                    fieldStamp="SHARED ORBITAL SPECTRUM · PROTECTING GEO SATS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="GRATING LOBE PENALTY"
                      value="-50% POWER"
                      sublabel="BLASTS ILLEGAL SIGNAL INTO RIVAL SATS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_parabolic_array_broll2",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_04_parabolic_array_sky.mp4"
                    imageSrc="media/ep29/broll_04_parabolic_array_sky_poster.jpg"
                    fieldStamp="CHAPTER 04 NEXT · WHY FLAT SLABS HATE THE HORIZON"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep29/cutout_01_flat_dish.png"
                      position="bottom-right"
                      label="COSINE CLIFF"
                      sublabel="WHY 60° SIDEWAYS KILLS HALF YOUR DISH"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={95}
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
