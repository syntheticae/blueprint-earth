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
import { PrimarySourceProofCard } from "../../components/v9";
import {
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BrollFloatingChart,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp22Chapter } from "./ep22Data";
import { RubidiumAtomicClockCad3D } from "./Ep22Cad3D";
import { FactoryDetuneFrequencySim, RelativisticClockDriftSim } from "./Ep22Sims";
import { EP22_SPECIMEN_STAGES, renderEp22SpecimenSvg } from "./Ep22Specimen";

const TRANS = 16;

export const Ep22Chapter04: React.FC = () => {
  const ch = getEp22Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [24.4, 18.0, 8.8, 32.6, 4.1] -> 15 shots; 4 live video, 9 World 1, 2 static plates; every video <= clip.durationSec!
  const g0 = [0, 185, 365, 555]; // shot1=6.00s (<=6.2s broll_10), shot3=6.13s (<=7.0s broll_07)
  const g1 = buildShotGrid(seqDur[1], 3); // ~6.18s each (broll_11=7.0s fits!)
  const g2 = buildShotGrid(seqDur[2], 2); // ~4.65s each (broll_04=6.2s fits!)
  const g3 = buildShotGrid(seqDur[3], 5); // ~6.63s each (1 plate + 4 W1)
  const g4 = buildShotGrid(seqDur[4], 1); // ~4.37s W1 3D CAD bridge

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
          { file: "audio/sfx/switch.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 34, volume: 0.14 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 34, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: June 23, 1977 NTS-2 Cesium Launch & Radio Bypass Switch */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_nts2_1977_plate",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep22/plate_01_nts2_1977.jpg"
                    fieldStamp="NAVAL RESEARCH LAB • JUNE 23, 1977 • NTS-2 LAUNCH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FIRST SPACE CESIUM CLOCK"
                      value="NTS-2 (1977)"
                      sublabel="FITTED WITH RELATIVITY BYPASS SWITCH"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_rocket_launch_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_10_rocket_launch_4k.mp4"
                    imageSrc="media/ep22/broll_10_rocket_launch_4k_poster.jpg"
                    fieldStamp="SPACEBORNE CESIUM BEAM STANDARD • LIFTOFF"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch04_skeptic_compare",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="1977 SYNTHESIZER BYPASS DESIGN"
                    headline="WHY ENGINEERS BOLTED AN OFF-SWITCH"
                    drawingNumber="CMP 22-06"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="BYPASS POSITION: OFF" title="RAW NEWTONIAN CLOCK" accent="crimson" width={450}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          No relativity offset applied. Let raw orbital gravity test Einstein's 1915 formula live.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep22/rubidium_clock_cutout.png")}
                        style={{ width: 245, height: 225, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="BYPASS POSITION: ON" title="EINSTEIN OFFSET ACTIVE" accent="brass" width={450} revealStartFrame={24}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 38, fontWeight: 700, color: V10_COLORS.brass }}>
                          −4.46E-10 SHIFT
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 8 }}>
                          Radio-commandable frequency synthesizer ready to lock the clock if drift appeared.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch04_nasa_orbit_broll",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_07_nasa_earth_iss_pd.mp4"
                    imageSrc="media/ep22/broll_07_nasa_earth_iss_pd_poster.jpg"
                    fieldStamp="MEDIUM EARTH ORBIT • 20-DAY UNCOMPENSATED TEST"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: 20 Days Off — Telemetry Strip Confirms +4.42e-10 (Within 1%!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_tracking_dish_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_11_tracking_dish_hd.mp4"
                    imageSrc="media/ep22/broll_11_tracking_dish_hd_poster.jpg"
                    fieldStamp="GROUND TRACKING STATIONS • 20 STRAIGHT DAYS OFF"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="NTS-2 RAW CLOCK DRIFT"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={120}
                      bars={[
                        { label: "DAY 1", value: 18, displayValue: "+38 μs" },
                        { label: "DAY 10", value: 58, displayValue: "+386 μs" },
                        { label: "DAY 20", value: 98, displayValue: "+4.42E-10", accent: true },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_nts2_strip_sim",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-04"
                    eyebrow="NRL TELEMETRY VERDICT · JULY 1977"
                    headline="EINSTEIN CONFIRMED WITHIN 1%"
                    tone="deep-lab"
                  >
                    <RelativisticClockDriftSim mode="nts2_switch" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_nts2_primary_source",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <PrimarySourceProofCard
                      sourceName="NAVAL RESEARCH LAB · ASHBY (2003)"
                      dateLabel="JULY 1977 · NTS-2 TELEMETRY LOG"
                      headline="RELATIVITY IN THE GLOBAL POSITIONING SYSTEM"
                      quoteLines={[
                        "For the first 20 days in orbit, the NTS-2 cesium atomic clock ran",
                        "without frequency compensation and gained +4.42 parts in 10^10 —",
                        "matching Einstein's predicted +4.46 parts in 10^10 within 1%.",
                      ]}
                      highlightPhrase="+4.42 parts in 10^10"
                      citation="Neil Ashby · Living Reviews in Relativity 6, 1 (2003) · NRL NTS-2 Flight Data"
                      pointerLabel="MATCHED WITHIN 1%"
                      theme="blueprint"
                    />
                    <Img
                      src={staticFile("media/ep22/gps_satellite_cutout.png")}
                      style={{
                        position: "absolute",
                        right: 92,
                        top: 96,
                        width: 220,
                        height: 185,
                        objectFit: "contain",
                        filter: "drop-shadow(0 14px 24px rgba(6,11,21,0.55))",
                        pointerEvents: "none",
                      }}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Radio Command Snaps Clock Into Earth Lock */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_switch_snap_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-04B"
                    eyebrow="DAY 20 · SYNTHESIZER SWITCH ON"
                    headline="ONE COMMAND LOCKED ORBIT TO EARTH"
                    tone="deep-lab"
                  >
                    <RelativisticClockDriftSim mode="nts2_switch" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_switch_bridge_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_04_satellite_orbit_4k.mp4"
                    imageSrc="media/ep22/broll_04_satellite_orbit_4k_poster.jpg"
                    fieldStamp="THE 20-DAY GAMBLE SETTLED THE DEBATE FOREVER"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: IS-GPS-200 Cleanroom Factory Detuning (-4.57 mHz -> 10.23 MHz) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_cleanroom_detune_plate",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep22/plate_02_cleanroom_gps.jpg"
                    fieldStamp="IS-GPS-200 STANDARD • BUILT SLOW ON THE CLEANROOM FLOOR"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FACTORY PRE-OFFSET"
                      value="−4.57 mHz"
                      sublabel="10.22999999543 MHz ON EARTH"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_factory_broken_sim",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-05A"
                    eyebrow="GROUND BENCH CALIBRATION · 0 KM"
                    headline="FAILS EARTH SPECS ALL AFTERNOON"
                    tone="deep-lab"
                  >
                    <FactoryDetuneFrequencySim mode="ground_broken" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_factory_sync_sim",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-05B"
                    eyebrow="ORBITAL INSERTION · 20,200 KM"
                    headline="WEAK GRAVITY LIFTS IT TO 10.23 MHz"
                  >
                    <FactoryDetuneFrequencySim mode="orbit_sync" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_specimen_stage2",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-22"
                    specimenName="GPS RELATIVITY ARCHITECTURE"
                    stages={EP22_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.74}
                    renderSpecimenSvg={renderEp22SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_detune_compare",
                startFrame: g3[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="IS-GPS-200 HARDWARE SPECIFICATION"
                    headline="DELIBERATELY DETUNED BEFORE LAUNCH"
                    drawingNumber="CMP 22-06B"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="CLEANROOM FLOOR · 0 KM" title="10.22999999543 MHz" accent="crimson" width={450}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Engineered 4.57 millihertz slow so it fails every Earth-gravity frequency test.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep22/rubidium_clock_cutout.png")}
                        style={{ width: 250, height: 230, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="MEO ORBIT · 20,200 KM" title="10.23000000000 MHz" accent="brass" width={450} revealStartFrame={24}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 38, fontWeight: 700, color: V10_COLORS.brass }}>
                          EXACT EARTH LOCK
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 8 }}>
                          Weak gravity speeds the crystal right back onto 10.23 MHz for ground receivers.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: Short Bridge to Chapter 05 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_bridge_rubidium_cad",
                startFrame: g4[0],
                render: () => (
                  <RubidiumAtomicClockCad3D
                    eyebrow="CHAPTER 05 PREVIEW"
                    title="INSIDE THE 6.835 GHz VAPOR CORE"
                    drawingNumber="CAD 22-02P"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
