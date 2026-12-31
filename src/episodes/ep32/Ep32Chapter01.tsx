import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  SplitCompareReveal,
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
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp32Chapter } from "./ep32Data";
import { CometFuselageCad3D } from "./Ep32Cad3D";
import { StressConcentrationCrackSim } from "./Ep32Sims";

const TRANS = 16;

export const Ep32Chapter01: React.FC = () => {
  const ch = getEp32Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats [20.5, 15.8, 9.0, 34.0, 7.9] -> 5+4+2+6+2 = 19 shots (ALL <= 5.67s; >= 7 cuts in 0-30s; 7 B-roll clips: 01,02,03,06,07,08,18)
  const g0 = buildShotGrid(seqDur[0], 5);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 2);
  const g3 = buildShotGrid(seqDur[3], 6);
  const g4 = buildShotGrid(seqDur[4], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/blueprint_unfold.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: SplitCompareReveal Daylight Cold Open (Rotated Archetype) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_split_compare_open",
                startFrame: g0[0],
                render: () => (
                  <SplitCompareReveal
                    leftImageSrc="media/ep32/plate_01_comet_climb.jpg"
                    rightImageSrc="media/ep32/plate_03_modern_fuselage_factory.jpg"
                    rightVideoSrc="media/ep32/broll_03_oval_window_clouds.mp4"
                    leftTag="1952 COMET 1 · 90° SQUARE GLASS"
                    rightTag="MODERN AIRLINER · FORGED OVAL"
                    headline="WHY SQUARE WINDOWS TORE 1954 JETS MIDAIR"
                  />
                ),
              },
              {
                id: "ch01_comet_climb_plate",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep32/plate_01_comet_climb.jpg"
                    fieldStamp="MAY 1952 · DE HAVILLAND DH-106 COMET 1"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WORLD'S FIRST JETLINER"
                      value="2× HIGH · 2× FAST"
                      sublabel="4 BURIED WING-ROOT GHOST TURBOJETS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_jet_climb_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_01_jet_climb_clouds.mp4"
                    imageSrc="media/ep32/broll_01_jet_climb_clouds_poster.jpg"
                    fieldStamp="LONDON TO JOHANNESBURG · 11 km STRATOSPHERE CRUISE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="90° SQUARE WINDOWS"
                      sublabel="SHARP CORNER FATIGUE TRAP"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep32/cutout_square_window.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_stress_tease_sim",
                startFrame: g0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AEROSPACE PARADOX"
                    headline="ONE SHARP CORNER MULTIPLIES HOOP STRESS"
                    drawingNumber="BPE-32-01"
                  >
                    <StressConcentrationCrackSim mode="square_spike" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_cad_barrel_tease",
                startFrame: g0[4],
                render: () => <CometFuselageCad3D focus="square" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: Comet vs Piston Liners & Clear-Sky Disappearance */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_prop_plane_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_06_prop_plane_window.mp4"
                    imageSrc="media/ep32/broll_06_prop_plane_window_poster.jpg"
                    fieldStamp="1940s PISTON AIRLINERS · 5.5 km TURBULENT ALTITUDE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PISTON CRUISE CEILING"
                      value="5.5 km"
                      sublabel="BOUNCED THROUGH WEATHER BELOW"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_altitude_barchart",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="JET AGE PERFORMANCE JUMP"
                    headline="COMET DOUBLED ALTITUDE AND CABIN LOAD"
                    drawingNumber="BPE-32-02"
                  >
                    <BlueprintBarChart
                      title="COMMERCIAL AIRLINER CRUISING ALTITUDE (KILOMETERS)"
                      width={1480}
                      height={540}
                      rows={[
                        { label: "DC-3 UNPRESSURIZED (1936)", value: 3.0, displayValue: "3.0 km", tone: "cyan" },
                        { label: "CONSTELLATION PISTON (1946)", value: 5.5, displayValue: "5.5 km", tone: "cyan" },
                        { label: "DE HAVILLAND COMET 1 (1952)", value: 11.0, displayValue: "11.0 km", tone: "crimson" },
                        { label: "MODERN JETLINER (787 / A350)", value: 12.2, displayValue: "12.2 km", tone: "brass" },
                      ]}
                      maxValue={13.5}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_rome_climb_broll",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_07_wing_high_altitude.mp4"
                    imageSrc="media/ep32/broll_07_wing_high_altitude_poster.jpg"
                    fieldStamp="JAN 10, 1954 · BOAC FLIGHT 781 CLIMBING OUT OF ROME"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FLIGHT 781 · 20 min OUT"
                      value="8.2 km UP"
                      sublabel="RADIO CUT OFF MID-SENTENCE OVER ELBA"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_map_italy_1954",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MEDITERRANEAN CRASH CORRIDOR"
                    headline="TWO CLEAR-SKY LOSSES OUT OF ROME"
                    drawingNumber="BPE-32-03"
                  >
                    <BlueprintMapCanvas
                      center={[12.2, 41.5]}
                      scale={4600}
                      pins={[
                        { name: "ROME CIAMPINO", lon: 12.59, lat: 41.8, tag: "DEPARTURE HUB", accent: false, labelSide: "bottom" },
                        { name: "ELBA · JAN 10, 1954", lon: 10.28, lat: 42.75, tag: "BOAC 781 · 1,286 FLIGHTS", accent: true, labelSide: "left" },
                        { name: "NAPLES · APR 8, 1954", lon: 14.1, lat: 40.35, tag: "SAA 201 · 903 FLIGHTS", accent: true, labelSide: "right" },
                      ]}
                      arcs={[
                        { from: [12.59, 41.8], to: [10.28, 42.75], label: "BOAC 781", accent: true },
                        { from: [12.59, 41.8], to: [14.1, 40.35], label: "SAA 201", accent: true },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 03: Elba Sea Wreckage & 35 Lost */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_elba_boat_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_08_ocean_salvage_boat.mp4"
                    imageSrc="media/ep32/broll_08_ocean_salvage_boat_poster.jpg"
                    fieldStamp="TYRRHENIAN SEA · ELBA FISHERMEN WITNESS MIDAIR BREAKUP"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CALM CLEAR WEATHER"
                      value="ZERO WARNING"
                      sublabel="NO STORM · NO PILOT ERROR · NO DISTRESS CALL"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_splitflap_losses",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="1954 AVIATION SHOCKWAVE"
                    headline="TWO FLAGSHIP JETS LOST IN 88 DAYS"
                    drawingNumber="BPE-32-04"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 40, padding: "18px 34px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep32/cutout_square_window.png")} style={{ width: 220, height: 220, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            DE HAVILLAND COMET 1 // CLEAR-SKY FAILURES
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05, marginBottom: 10 }}>
                            SOUND AIRFRAMES DISINTEGRATED DURING CLIMB
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 20, color: "rgba(248,250,253,0.86)", lineHeight: 1.35 }}>
                            Both Flight 781 (G-ALYP) and Flight 201 (G-ALYY) vanished roughly 20 minutes after departing Rome while cabin pressure approached peak cruise differential.
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 36 }}>
                        <BlueprintSplitFlap label="BOAC FLIGHT 781 (FLIGHTS)" fromValue="0000" toValue="1,286" accent="crimson" flipFrame={4} width={460} fontSize={54} />
                        <BlueprintSplitFlap label="SAA FLIGHT 201 (FLIGHTS)" fromValue="0000" toValue="903" accent="crimson" flipFrame={8} width={460} fontSize={54} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04 (34.0s -> 6 shots @ 5.67s <= 6.2s): 60 Failed Upgrades, Naples Crash, Churchill Grounding */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_versus_theories",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="MISDIAGNOSED FAILURE"
                    headline="60 ENGINE MODS vs INVISIBLE FATIGUE"
                    drawingNumber="BPE-32-05"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "EARLY THEORY (DEBUNKED)",
                      title: "ENGINE FIRE / SABOTAGE",
                      statBadge: "60 MODS FAILED",
                      debunked: true,
                      accent: "crimson",
                      body: "Armored turbine plates, thickened fuel tanks, and rebuilt flight controls left Flight 201 doomed 16 days after restart.",
                    }}
                    rightCard={{
                      eyebrow: "ACTUAL ROOT CAUSE",
                      title: "PRESSURIZED SKIN FATIGUE",
                      statBadge: "90° CORNER",
                      accent: "brass",
                      body: "Repeated stratospheric cabin inflation concentrated hoop tension into sharp square roof cutouts until metal unzipped.",
                    }}
                    cutoutSrc="media/ep32/cutout_square_window.png"
                    cutoutWidth={300}
                    cutoutHeight={290}
                  />
                ),
              },
              {
                id: "ch01_oval_window_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_03_oval_window_clouds.mp4"
                    imageSrc="media/ep32/broll_03_oval_window_clouds_poster.jpg"
                    fieldStamp="MODERN CABIN WINDOWS · LEGACY OF THE 1954 GROUNDING"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollStickerCallout
                      label="EVERY MODERN JET"
                      sublabel="CURVED WINDOWS FOR A REASON"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep32/cutout_oval_window.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_jet_takeoff_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_02_jet_takeoff_sky.mp4"
                    imageSrc="media/ep32/broll_02_jet_takeoff_sky_poster.jpg"
                    fieldStamp="MARCH 1954 · FLEET RETURNS AFTER 60 RUSHED MODS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="60 SAFETY UPGRADES"
                      value="ALL MISSED"
                      sublabel="FLIGHT 201 VANISHED 16 DAYS AFTER RESTART"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b04_cad_reprise",
                startFrame: g3[3],
                render: () => <CometFuselageCad3D focus="square" />,
              },
              {
                id: "ch01_b04_grounded_flap",
                startFrame: g3[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="APRIL 1954 · CERTIFICATE REVOKED"
                    headline="CHURCHILL GROUNDS EVERY COMET FLEETWIDE"
                    drawingNumber="BPE-32-05C"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 40, padding: "18px 34px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep32/cutout_water_tank_rig.png")} style={{ width: 240, height: 210, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            ROYAL AIRCRAFT ESTABLISHMENT MOBILIZED
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05, marginBottom: 10 }}>
                            ALL 60 MODS MISSED THE INVISIBLE KILLER
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 20, color: "rgba(248,250,253,0.86)", lineHeight: 1.35 }}>
                            With zero storm, zero sabotage, and zero engine failure, investigators had to examine what stratospheric pressure was doing to the aluminum hull.
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 36 }}>
                        <BlueprintSplitFlap label="RUSHED SAFETY MODS" fromValue="00" toValue="60 MODS" accent="brass" flipFrame={4} width={440} fontSize={54} />
                        <BlueprintSplitFlap label="DAYS BEFORE 2ND LOSS" fromValue="60" toValue="16 DAYS" accent="crimson" flipFrame={8} width={440} fontSize={54} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b04_oval_flow_preview",
                startFrame: g3[5],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TEARING FROM THE INSIDE"
                    headline="WHY SOUND ALUMINUM RIPPED MIDAIR"
                    drawingNumber="BPE-32-05D"
                  >
                    <StressConcentrationCrackSim mode="oval_flow" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05 (7.9s -> 2 shots @ 3.95s <= 4.97s): Bridge to Chapter 02 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b5_cad_close",
                startFrame: g4[0],
                render: () => <CometFuselageCad3D focus="square" />,
              },
              {
                id: "ch01_b5_modern_jet_nose",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_18_modern_jet_nose_on.mp4"
                    imageSrc="media/ep32/broll_18_modern_jet_nose_on_poster.jpg"
                    fieldStamp="NEXT // INSIDE A 0.71 mm ALUMINUM PRESSURE BALLOON"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CHAPTER 02"
                      value="5.8 t/m²"
                      sublabel="THE INVISIBLE OUTWARD LOAD AT 11 km"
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
      </TransitionSeries>
    </AbsoluteFill>
  );
};
