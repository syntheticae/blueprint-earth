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

export const Ep29Chapter02: React.FC = () => {
  const ch = getEp29Chapter("ch02");
  const fiveBeats = splitBeatsToFive(ch.beats);
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 3+3+3+3+3 = 15 shots (ALL <= 6.2s; 6 first-use B-roll: 05,06,07,08,09,15; ZERO Ch01 overlap!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 4);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (Part A): Calm Pond Ripple Analogy (1 Stone vs 8 Simultaneous Stones) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_pond_ripples_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_05_water_ripples_pond.mp4"
                    imageSrc="media/ep29/broll_05_water_ripples_pond_poster.jpg"
                    fieldStamp="HUYGENS RIPPLE TANK · OMNIDIRECTIONAL SPREAD"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SINGLE SOURCE"
                      value="360° LEAK"
                      sublabel="ONE STONE WASTES ENERGY EVERYWHERE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_boresight_sim",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO-DELAY WAVEFRONT"
                    headline="8 SYNCHRONIZED STONES MERGE STRAIGHT UP"
                    drawingNumber="BPE-29-07"
                    tone="cyanotype"
                  >
                    <PhasedArrayBeamSteerSim mode="boresight" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_lake_waves_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_06_lake_waves_interference.mp4"
                    imageSrc="media/ep29/broll_06_lake_waves_interference_poster.jpg"
                    fieldStamp="OVERLAPPING WAVE CRESTS · CONSTRUCTIVE MERGE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SYNCHRONIZED ROW"
                      value="0° FLAT WALL"
                      sublabel="CIRCLES FUSE INTO ONE DIRECTIONAL FRONT"
                      position="bottom-right"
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

        {/* PART B (Beat 01): Progressive Time Delay Tilts the Wavefront Without Moving! */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_steered_30_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PHASE-DELAY BEAM STEERING"
                    headline="DELAY EACH STONE TO TILT THE WAVE"
                    drawingNumber="BPE-29-08"
                    tone="deep-lab"
                  >
                    <PhasedArrayBeamSteerSim mode="steered_30" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_constructive_versus",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="WAVE INTERFERENCE PHYSICS"
                    headline="PEAKS AMPLIFY WHILE TROUGHS CANCEL"
                    drawingNumber="BPE-29-09"
                    tone="lit-drafting"
                    cutoutSrc="media/ep29/cutout_03_beamformer_asic.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "OFF-TARGET ANGLES",
                      title: "DESTRUCTIVE CANCEL",
                      statBadge: "FLAT ZERO",
                      accent: "crimson",
                      debunked: true,
                      body: "Crests collide with opposing troughs and erase unwanted side waves completely.",
                    }}
                    rightCard={{
                      eyebrow: "TARGET SATELLITE ANGLE",
                      title: "CONSTRUCTIVE LOCK",
                      statBadge: "1,000×+ GAIN",
                      accent: "brass",
                      body: "All 1,280 peaks arrive in exact phase lock, forming one razor-sharp beam.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_silicon_pins_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_09_silicon_gold_pins.mp4"
                    imageSrc="media/ep29/broll_09_silicon_gold_pins_poster.jpg"
                    fieldStamp="GOLD RF INTERCONNECTS · PICOSECOND TIMING"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep29/cutout_03_beamformer_asic.png"
                      position="bottom-left"
                      label="12 GHz TANK"
                      sublabel="SAME POND PHYSICS AT LIGHT SPEED"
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

        {/* BEAT 02: 12 GHz Ku-band Wavelength (25 mm) & 1,280 Tiles at λ/2 = 12.5 mm */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_specimen_stage0",
                startFrame: g2[0],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-29-ARRAY"
                    specimenName="1,280-ELEMENT PHASED-ARRAY FLAT DISH"
                    stages={EP29_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.22}
                    renderSpecimenSvg={renderEp29SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_pcb_hex_plate",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep29/plate_02_pcb_hexagons.jpg"
                    fieldStamp="1,280 HEXAGONAL COPPER PATCHES · λ/2 = 12.5 mm"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="12 GHz WAVELENGTH"
                      value="25 mm"
                      sublabel="HALF-WAVE PITCH = 12.5 mm EXACT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_pcb_copper_broll",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_08_pcb_copper_matrix.mp4"
                    imageSrc="media/ep29/broll_08_pcb_copper_matrix_poster.jpg"
                    fieldStamp="COPPER ANTENNA MATRIX · PRECISION ETCHED PCB"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ELEMENT COUNT"
                      value="1,280 TILES"
                      sublabel="SPACED 12.5 mm CENTER TO CENTER"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_wavelength_flap",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="KU-BAND GEOMETRY RULE"
                    headline="12 GHz LOCKS TILE SPACING AT 12.5 mm"
                    drawingNumber="BPE-29-09B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="25 mm λ"
                        toValue="12.5 mm λ/2"
                        label="HALF-WAVELENGTH ELEMENT PITCH ACROSS 1,280 PATCHES"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={16}
                        width={580}
                        fontSize={64}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_01_flat_dish.png")}
                        style={{ width: 270, height: 235, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Exact Picosecond Math — sin(30°) = 0.5 -> 6.25 mm -> 20.8 ps */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_picosecond_flap",
                startFrame: g3[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="EXACT 30° STEERING GEOMETRY"
                    headline="LIGHT CROSSES 6.25 mm IN 20.8 ps"
                    drawingNumber="BPE-29-10"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="6.25 mm"
                        toValue="20.8 ps"
                        label="NEIGHBOR DELAY FOR 30° BEAM TILT (sin 30° = 0.5)"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={18}
                        width={580}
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
                id: "ch02_pcb_gold_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_07_pcb_gold_traces.mp4"
                    imageSrc="media/ep29/broll_07_pcb_gold_traces_poster.jpg"
                    fieldStamp="RF MICROSTRIP CIRCUIT · 20.8 ps STEP DELAY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STEP DELAY"
                      value="20.8 ps"
                      sublabel="20.8 TRILLIONTHS OF ONE SECOND"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_math_cards",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="PHASE EQUATION BREAKDOWN"
                    headline="Δt = (12.5 mm × sin(30°)) / c"
                    drawingNumber="BPE-29-11"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="EXTRA PATH LENGTH"
                        title="6.25 mm PER TILE"
                        statBadge="sin(30°)=0.5"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 145, height: 125, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Neighboring 12.5 mm tiles sit 6.25 mm offset along a 30° slanted orbital ray.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="COMBINED FOCUS"
                        title="+33 dBi GAIN BEAM"
                        revealStartFrame={5}
                        statBadge="1,000×+"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_03_beamformer_asic.png")} style={{ width: 138, height: 122, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>1,280 tiny ripples lock in phase to pierce 550 km of space cleanly.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_delay_angle_cards",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="CONTINUOUS BEAM SWEEP"
                    headline="CHANGE THE DELAY, CHANGE THE SKY ANGLE"
                    drawingNumber="BPE-29-11B"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="SHALLOW TILT"
                        title="15° OFF BORESIGHT"
                        statBadge="10.8 ps"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_03_beamformer_asic.png")} style={{ width: 138, height: 122, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Half the step delay aims the flat wavefront gently across mid-sky passes.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="STEEP TILT"
                        title="45° OFF BORESIGHT"
                        revealStartFrame={5}
                        statBadge="29.5 ps"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 145, height: 125, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Longer picosecond steps steer the beam steeply toward rising LEO satellites.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 1,000×+ Directional Power — Bridge to Inside the 3 cm Sandwich */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_gain_flap",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="COHERENT ARRAY MULTIPLIER"
                    headline="1,280 PATCHES FUSE INTO 1 TIGHT BEAM"
                    drawingNumber="BPE-29-12"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="1 TILE"
                        toValue="1,000×+"
                        label="DIRECTIONAL POWER BOOST (+33 dBi GAIN)"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={16}
                        width={540}
                        fontSize={72}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_01_flat_dish.png")}
                        style={{ width: 280, height: 240, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_pcb_inductors_broll",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_15_pcb_inductors_ics.mp4"
                    imageSrc="media/ep29/broll_15_pcb_inductors_ics_poster.jpg"
                    fieldStamp="CHAPTER 03 NEXT · INSIDE THE 3 cm PCB SANDWICH"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep29/cutout_03_beamformer_asic.png"
                      position="bottom-right"
                      label="640 ASICs"
                      sublabel="HOW SILICON DELAYS LIGHT BY 20.8 ps"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_steered_summary_sim",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO MECHANICAL INERTIA"
                    headline="NOTHING MOVES AN INCH ON YOUR ROOF"
                    drawingNumber="BPE-29-12B"
                    tone="cyanotype"
                  >
                    <PhasedArrayBeamSteerSim mode="steered_30" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_coherent_power_cards",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NEXT: INSIDE THE 3 cm LAMINATE"
                    headline="HOW SILICON CREATES 20.8 ps DELAYS"
                    drawingNumber="BPE-29-12C"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="SINGLE COPPER PATCH"
                        title="WEAK 0 dBi WHISPER"
                        statBadge="1× BASE"
                        accent="crimson"
                        debunked
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 145, height: 125, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>One tiny hexagon alone scatters radio energy too weakly to reach orbit.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="PHASE-LOCKED ARRAY"
                        title="1,280 TILES IN UNISON"
                        revealStartFrame={5}
                        statBadge="+33 dBi"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_03_beamformer_asic.png")} style={{ width: 138, height: 122, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>640 hidden silicon chips synchronize every element into a laser-like radio beam.</p>
                        </div>
                      </BlueprintSpecCard>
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
