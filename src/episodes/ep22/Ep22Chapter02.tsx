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
  BlueprintCompareBeat,
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp22Chapter } from "./ep22Data";
import { GpsBlockIIISatelliteCad3D } from "./Ep22Cad3D";
import { FourSatelliteTrilaterationSim } from "./Ep22Sims";

const TRANS = 16;

export const Ep22Chapter02: React.FC = () => {
  const ch = getEp22Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [21.8, 22.8, 17.4, 22.6, 8.0] -> 16 shots; 5 live video, 10 World 1, 1 static plate; every video <= clip.durationSec!
  const g0 = [0, 225, 465]; // shot0-1 W1/sim, shot2=6.60s (<=7.0s broll_11)
  const g1 = buildShotGrid(seqDur[1], 4); // ~5.84s each (broll_04=6.2s & broll_16=7.0s fit cleanly!)
  const g2 = buildShotGrid(seqDur[2], 3); // ~5.98s each (broll_12=7.0s fits!)
  const g3 = buildShotGrid(seqDur[3], 4); // ~5.78s each
  const g4 = buildShotGrid(seqDur[4], 2); // ~4.15s each (broll_05=7.0s fits!)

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
          { file: "audio/sfx/caliper_click.wav", startFrame: g0[1], durationFrames: 30, volume: 0.12 },
          { file: "audio/sfx/switch.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/sonar_ping.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[0], durationFrames: 42, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Sphere Intersection Geometry (1 -> 2 -> 3 Satellites) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_trilat_fail_sim",
                startFrame: g0[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-02A"
                    eyebrow="WHITEBOARD VS REAL HARDWARE"
                    headline="WHY 3 SATELLITES MISS BY 300 KM"
                    tone="deep-lab"
                  >
                    <FourSatelliteTrilaterationSim mode="quartz_fail" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_sphere_math_barchart",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 22-02A"
                    eyebrow="GEOMETRIC INTERSECTION STAGES"
                    headline="HOW 3 SPHERES LOCK ONE POINT"
                  >
                    <BlueprintBarChart
                      title="POSSIBLE LOCATIONS REMAINING AFTER EACH SATELLITE"
                      subtitle="PERFECT CLOCKS ONLY NEED THREE SPHERES — REAL PHONES NEED FOUR"
                      width={1160}
                      height={490}
                      rows={[
                        { label: "1 SATELLITE (SPHERE SHELL)", value: 100, displayValue: "ENTIRE 3D SPHERE", tone: "cyan", unitNote: "INFINITE POINTS" },
                        { label: "2 SATELLITES (CIRCLE RING)", value: 42, displayValue: "INTERSECTION RING", tone: "brass", unitNote: "THOUSANDS OF KM" },
                        { label: "3 SATELLITES (2 POINTS)", value: 8, displayValue: "1 POINT ON EARTH", tone: "crimson", unitNote: "FAILS IF CLOCK DRIFTS" },
                      ]}
                      maxValue={105}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_dish_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_11_tracking_dish_hd.mp4"
                    imageSrc="media/ep22/broll_11_tracking_dish_hd_poster.jpg"
                    fieldStamp="RADIO ARRIVAL TIMESTAMPS • NANOSECOND MARGIN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="3-SPHERE INTERSECTION"
                      value="3 SATELLITES"
                      sublabel="ENOUGH ONLY ON A WHITEBOARD"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Penny Quartz Crystal Failure vs Atomic Standard */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_orbit_sat_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_04_satellite_orbit_4k.mp4"
                    imageSrc="media/ep22/broll_04_satellite_orbit_4k_poster.jpg"
                    fieldStamp="ORBITAL ATOMIC PRECISION VS POCKET QUARTZ"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch02_quartz_pcb_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_16_microchip_pcb_4k.mp4"
                    imageSrc="media/ep22/broll_16_microchip_pcb_4k_poster.jpg"
                    fieldStamp="SMARTPHONE MOTHERBOARD • PENNY QUARTZ CRYSTAL"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep22/quartz_receiver_cutout.png"
                      label="QUARTZ OSCILLATOR"
                      sublabel="1 MS ERROR = 300 KM OFF COURSE"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_quartz_drift_chart",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 22-02"
                    eyebrow="DAILY CLOCK ERROR GROWTH"
                    headline="QUARTZ SLIP VS ATOMIC LOCK"
                  >
                    <StagedBlueprintChart
                      title="POSITION ERROR ACCUMULATION OVER 24 HOURS"
                      subtitle="UNCORRECTED PHONE QUARTZ (CRIMSON) VS ORBITAL ATOMIC CLOCK (GOLD)"
                      maxValue={370}
                      width={1140}
                      height={490}
                      calloutText="300 KM QUARTZ BLOWUP"
                      calloutFrame={34}
                      series={[
                        {
                          name: "PHONE QUARTZ CRYSTAL (KM)",
                          color: V10_COLORS.crimsonPillBg,
                          revealStartFrame: 6,
                          revealDurationFrames: 26,
                          points: [
                            { label: "0H", value: 0, displayValue: "0 KM" },
                            { label: "6H", value: 75, displayValue: "75 KM" },
                            { label: "12H", value: 150, displayValue: "150 KM" },
                            { label: "18H", value: 225, displayValue: "225 KM" },
                            { label: "24H", value: 300, displayValue: "300 KM" },
                          ],
                        },
                        {
                          name: "GPS RUBIDIUM LOCKED",
                          color: V10_COLORS.brass,
                          revealStartFrame: 16,
                          revealDurationFrames: 22,
                          points: [
                            { label: "0H", value: 2, displayValue: "" },
                            { label: "6H", value: 2, displayValue: "<5 M" },
                            { label: "12H", value: 2, displayValue: "<5 M" },
                            { label: "18H", value: 2, displayValue: "<5 M" },
                            { label: "24H", value: 2, displayValue: "<5 M" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_quartz_vs_atomic_compare",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="IMPOSSIBLE HARDWARE TRADE-OFF"
                    headline="WHY PHONES SKIP ATOMIC CLOCKS"
                    drawingNumber="CMP 22-03"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="NAIVE FIX" title="$1M SPACE ATOMIC CLOCK" accent="crimson" width={440}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                            Weighs kilograms, burns watts of heat, and drains a phone battery in minutes.
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", top: 10, right: 14, width: 92, height: 74, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" width={92} height={74} startFrame={16} durationFrames={14} />
                        </div>
                      </div>
                      <Img
                        src={staticFile("media/ep22/rubidium_clock_cutout.png")}
                        style={{ width: 250, height: 240, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="ARCHITECTURAL ESCAPE HATCH" title="ADD A 4TH SATELLITE" accent="brass" width={440} revealStartFrame={26}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 38, fontWeight: 700, color: V10_COLORS.brass }}>
                          4 EQUATIONS · 4 UNKNOWNS
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 8 }}>
                          Solves X, Y, Z plus your phone's exact clock bias Δt to within nanoseconds.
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
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: The Fourth Unknown — Cleanroom Hardware Cost Wall */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_cleanroom_plate",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep22/plate_02_cleanroom_gps.jpg"
                    fieldStamp="SPACE-QUALIFIED HARDWARE • ~$1M PER ATOMIC CLOCK"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="COST WALL SOLVED BY ALGEBRA"
                      value="4TH SATELLITE"
                      sublabel="TURNS A $0.10 CRYSTAL ATOMIC"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={110}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_fourth_lock_sim",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-02B"
                    eyebrow="REAL-TIME CLOCK BIAS CONVERGENCE"
                    headline="4TH SIGNAL SNAPS SPHERES LOCKED"
                    tone="deep-lab"
                  >
                    <FourSatelliteTrilaterationSim mode="fourth_lock" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_radio_array_broll",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_12_radio_array_hd.mp4"
                    imageSrc="media/ep22/broll_12_radio_array_hd_poster.jpg"
                    fieldStamp="SIMULTANEOUS MULTI-SATELLITE TRACKING"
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

        {/* BEAT 04: Phone Steals Atomic Accuracy Straight From Space */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_fourth_lock_sim2",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-02C"
                    eyebrow="X · Y · Z + RECEIVER BIAS Δt"
                    headline="NANOSECOND LOCK ON A PENNY CHIP"
                  >
                    <FourSatelliteTrilaterationSim mode="fourth_lock" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_earth_vs_space_compare",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ONE HIDDEN CATCH REMAINS"
                    headline="DO ORBITING CLOCKS MATCH EARTH?"
                    drawingNumber="CMP 22-04"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="NEWTONIAN ASSUMPTION" title="UNIVERSAL CONSTANT TIME" accent="brass" width={450}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          One identical atomic second on Earth should equal one identical second in medium Earth orbit.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep22/gps_satellite_cutout.png")}
                        style={{ width: 270, height: 220, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="RELATIVISTIC REALITY" title="NOT EVEN CLOSE" accent="crimson" width={450} revealStartFrame={26}>
                        <div style={{ display: "inline-block", backgroundColor: V10_COLORS.crimsonPillBg, color: "#FFFFFF", padding: "4px 14px", borderRadius: 4, fontFamily: V10_FONTS.condensed, fontSize: 34, fontWeight: 700, letterSpacing: "0.02em" }}>
                          +38.6 μs FASTER DAILY
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 10 }}>
                          At 20,200 km and 14,000 km/h, Einstein's two laws pull orbital time apart.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_sat_cad_climb",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <GpsBlockIIISatelliteCad3D
                    eyebrow="20,200 KM MEDIUM EARTH ORBIT"
                    title="WHERE EARTH TIME BREAKS APART"
                    drawingNumber="CAD 22-02"
                  />
                ),
              },
              {
                id: "ch02_quartz_fail_reprise",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-02D"
                    eyebrow="SHARED TIME ASSUMPTION TESTED"
                    headline="WHY SPACE TIME REFUSES TO SYNC"
                    tone="deep-lab"
                  >
                    <FourSatelliteTrilaterationSim mode="quartz_fail" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: Bridge to Relativity Clash */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_bridge_orbit_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_05_earth_horizon_4k.mp4"
                    imageSrc="media/ep22/broll_05_earth_horizon_4k_poster.jpg"
                    fieldStamp="CLIMBING TO 20,200 KM • MEDIUM EARTH ORBIT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE FATAL ASSUMPTION"
                      value="SHARED TIME?"
                      sublabel="ORBITAL CLOCKS REFUSE TO MATCH EARTH"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_bridge_fail_sim",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-02E"
                    eyebrow="CHAPTER 03 PREVIEW"
                    headline="WHEN SPACETIME BREAKS LOCK"
                  >
                    <FourSatelliteTrilaterationSim mode="fourth_lock" />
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
