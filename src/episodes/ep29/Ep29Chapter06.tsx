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
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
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
import { DopplerSweepThermalSim, LeoOrbitHandoffSim } from "./Ep29Sims";
import { EP29_SPECIMEN_STAGES, renderEp29SpecimenSvg } from "./Ep29Specimen";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep29Chapter06: React.FC = () => {
  const ch = getEp29Chapter("ch06");
  const fiveBeats = splitBeatsToFive(ch.beats);
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 3+3+3+3+3 = 15 shots (5 B-roll: 11,12@1.4s,13,14,17 all 2nd-use; ZERO Ch05 overlap!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 2);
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
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Orbital Doppler Shift (+270 kHz Approach -> -270 kHz Recede = 540 kHz Swing) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_doppler_sim",
                startFrame: g0[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RELATIVISTIC & ORBITAL DOPPLER"
                    headline="540 kHz FREQUENCY SLIDE EVERY 4 MINUTES"
                    drawingNumber="BPE-29-28"
                    tone="deep-lab"
                  >
                    <DopplerSweepThermalSim mode="doppler_shift" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_jet_clouds_broll2",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_17_nasa_orbit_dellingr.mp4"
                    imageSrc="media/ep29/broll_17_nasa_orbit_dellingr_poster.jpg"
                    fieldStamp="7.5 km/s OVERHEAD PASS · AMBULANCE SIREN EFFECT"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="CARRIER STRETCH"
                      value="±270 kHz"
                      sublabel="12 GHz WAVES SQUEEZE THEN STRETCH"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_doppler_flap",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="LIVE DIGITAL MODEM TRACKING"
                    headline="540 kHz CONTINUOUS SWEEP PER PASS"
                    drawingNumber="BPE-29-29"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="+270 kHz"
                        toValue="-270 kHz"
                        label="REAL-TIME FREQUENCY TRACKING AT 7.5 km/s"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={18}
                        width={560}
                        fontSize={68}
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

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Orbital Constellation Ground Track Map (53° Inclination Pass Corridor) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_constellation_map",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="53° INCLINATION LEO SHELL · 550 km ALTITUDE"
                    title="SYNCHRONIZED CONSTELLATION HANDOFF CORRIDOR"
                    center={[-98.0, 42.5]}
                    scale={720}
                    pins={[
                      { name: "REDMOND RF LAB", lon: -122.12, lat: 47.67, tag: "PHASED-ARRAY HQ", accent: false, labelSide: "left" },
                      { name: "53° PEAK DENSITY", lon: -96.5, lat: 49.0, tag: "20° TILT TARGET", accent: true, labelSide: "top" },
                      { name: "BOCA CHICA GATE", lon: -97.15, lat: 25.99, tag: "ORBITAL LAUNCH", accent: false, labelSide: "bottom" },
                    ]}
                    arcs={[
                      { from: [-122.12, 47.67], to: [-96.5, 49.0], label: "4-MIN PASS", startFrame: 6, durationFrames: 32, accent: true },
                      { from: [-96.5, 49.0], to: [-97.15, 25.99], label: "550 km SHELL", startFrame: 14, durationFrames: 32, accent: false },
                    ]}
                  />
                ),
              },
              {
                id: "ch06_alpine_snow_broll2",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_13_alpine_snow_roofs.mp4"
                    imageSrc="media/ep29/broll_13_alpine_snow_roofs_poster.jpg"
                    fieldStamp="DOWNLOADED EPHEMERIS · PREDICTIVE TRACKING"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="ORBITAL TIMETABLE"
                      value="PRE-LOADED"
                      sublabel="DISH KNOWS SAT-B BEFORE SAT-A SETS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_rain_clouds_broll2",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_11_heavy_rain_clouds.mp4"
                    imageSrc="media/ep29/broll_11_heavy_rain_clouds_poster.jpg"
                    fieldStamp="PREDICTIVE HANDOFF · AVOIDING COSINE CLIFF"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="SYNCHRONIZED TICK"
                      value="640 CHIPS"
                      sublabel="ALL PHASE CODES RELOAD IN UNISON"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_ephemeris_cards",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="PREDICTIVE CONSTELLATION TIMING"
                    headline="DISH KNOWS THE NEXT ORBIT BEFORE HANDOFF"
                    drawingNumber="BPE-29-29B"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="EPHEMERIS TABLE"
                        title="ORBITS PRE-LOADED"
                        statBadge="ZERO GUESS"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 145, height: 125, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Downloads exact satellite paths in advance so the next lock is ready ahead of time.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="SYNCHRONIZED TICK"
                        title="640 CHIPS RELOAD"
                        revealStartFrame={5}
                        statBadge="IN UNISON"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_03_beamformer_asic.png")} style={{ width: 138, height: 122, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Every 6-bit shifter loads its next phase word together before cosine fade hits.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (Part A): Sub-Millisecond (<1 ms) 80° Sky Beam Snap Simulator */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_handoff_snap_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ELECTRONIC SATELLITE HANDOFF"
                    headline="BEAM SNAPS 80° ACROSS SKY IN <1 ms"
                    drawingNumber="BPE-29-30"
                    tone="deep-lab"
                  >
                    <LeoOrbitHandoffSim mode="handoff_snap" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_specimen_stage3",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-29-ARRAY"
                    specimenName="1,280-ELEMENT PHASED-ARRAY FLAT DISH"
                    stages={EP29_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.96}
                    renderSpecimenSvg={renderEp29SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch06_rain_curtain_broll2",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_12_rain_curtain_horizon.mp4"
                    imageSrc="media/ep29/broll_12_rain_curtain_horizon_poster.jpg"
                    fieldStamp="ZERO DROPPED CALL FRAMES · CONTINUOUS LINK"
                    preset="dolly-out"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="SWITCHOVER TIME"
                      value="< 1.0 ms"
                      sublabel="10,000× FASTER THAN A MOTOR REWIND"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={190}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* PART B (Beat 03): Flipping Phased-Array Physics Upside Down — 25 m² Orbital Direct-to-Cell Arrays */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_orbital_array_plate",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep29/plate_04_orbital_array.jpg"
                    fieldStamp="25 m² ORBITAL PHASED ARRAY · DIRECT-TO-CELL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SPACE CELL TOWER"
                      value="25 m² ARRAY"
                      sublabel="STEERS BEAMS STRAIGHT TO YOUR PHONE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={190}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_snowfall_village_broll2",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_14_snowfall_village.mp4"
                    imageSrc="media/ep29/broll_14_snowfall_village_poster.jpg"
                    fieldStamp="REMOTE CONNECTIVITY · ZERO TOWERS NEEDED"
                    preset="dolly-out"
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep29/cutout_01_flat_dish.png"
                      position="bottom-right"
                      label="SKY-WIDE LENS"
                      sublabel="PURE PICOSECONDS REPLACE EVERY GEAR"
                      accent="brass"
                      startFrame={2}
                      durationFrames={190}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Finale — Zero Gears, Zero Motors, Picoseconds Turning Flat Metal Into a Sky-Wide Lens */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_finale_flap",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="BLUEPRINT EARTH · SOLID-STATE OPTICS"
                    headline="FLAT METAL TURNED INTO A SKY-WIDE LENS"
                    drawingNumber="BPE-29-32"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="0 GEARS"
                        toValue="20.8 ps"
                        label="PURE WAVE TIMING TRACKING 27,000 km/h ORBITS"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={16}
                        width={560}
                        fontSize={72}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_01_flat_dish.png")}
                        style={{ width: 280, height: 242, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_finale_recap_cards",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="FOUR-LAYER PHASED-ARRAY STACK"
                    headline="HOW SOLID-STATE TIMING BEAT GRAVITY"
                    drawingNumber="BPE-29-32B"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 40, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="WAVEFRONT ENGINE"
                        title="1,280 TILES · 640 ASICs"
                        statBadge="λ/2 = 12.5 mm"
                        accent="brass"
                        staggerFrames={3}
                        width={680}
                      >
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, paddingTop: 10 }}>
                          <Img src={staticFile("media/ep29/cutout_03_beamformer_asic.png")} style={{ width: 245, height: 220, objectFit: "contain" }} />
                          <p style={{ ...cardBodyStyle, fontSize: 24, textAlign: "center" }}>6-bit silicon shifters deliver 20.8 ps timing and {"<1 ms"} 80° sky handoffs.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="THERMAL & ORBITAL LOCK"
                        title="75 W HEAT · ±270 kHz"
                        revealStartFrame={5}
                        statBadge="$350 SLAB"
                        accent="brass"
                        staggerFrames={3}
                        width={680}
                      >
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, paddingTop: 10 }}>
                          <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 255, height: 220, objectFit: "contain" }} />
                          <p style={{ ...cardBodyStyle, fontSize: 24, textAlign: "center" }}>Cast aluminum cooling doubles as a 40 mm/h blizzard melter in winter.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_finale_orbital_plate",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep29/plate_04_orbital_array.jpg"
                    fieldStamp="BLUEPRINT EARTH · EP29 COMPLETE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO MOTORS"
                      value="27,000 km/h"
                      sublabel="LOCKED BY PURE PICOSECOND TIMING"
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
      </TransitionSeries>
    </AbsoluteFill>
  );
};
