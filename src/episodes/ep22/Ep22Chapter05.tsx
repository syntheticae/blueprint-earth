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
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp22Chapter } from "./ep22Data";
import { RubidiumAtomicClockCad3D } from "./Ep22Cad3D";
import { OrbitalWobbleSagnacSim } from "./Ep22Sims";

const TRANS = 16;

export const Ep22Chapter05: React.FC = () => {
  const ch = getEp22Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [20.6, 20.6, 12.8, 22.4, 8.0] -> 14 shots; 6 live video, 7 World 1, 1 static plate; every video <= clip.durationSec!
  const g0 = [0, 215, 430]; // shot2=6.57s (<=7.0s broll_08)
  const g1 = [0, 215, 410]; // shot1=6.50s (<=7.0s broll_06)
  const g2 = buildShotGrid(seqDur[2], 2); // ~6.68s each (<=7.0s broll_09)
  const g3 = buildShotGrid(seqDur[3], 4); // ~5.72s each (<=7.0s broll_16)
  const g4 = buildShotGrid(seqDur[4], 2); // ~4.13s each (broll_13 & broll_14=7.0s)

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
          { file: "audio/sfx/sonar_ping.wav", startFrame: g0[1], durationFrames: 38, volume: 0.12 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.12 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 34, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Inside the GPS Block 3 Rubidium-87 Vapor Cell (6.835 GHz) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_rubidium_bench_plate",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep22/plate_03_rubidium_bench.jpg"
                    fieldStamp="RUBIDIUM ATOMIC FREQUENCY STANDARD • 3× REDUNDANT PER SATELLITE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HYPERFINE RESONANCE"
                      value="6.835 GHz"
                      sublabel="6.835 BILLION CYCLES / SECOND"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_rubidium_cad3d",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => <RubidiumAtomicClockCad3D />,
              },
              {
                id: "ch05_nasa_sat_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_08_ia_iss_orbit_4k_pd.mp4"
                    imageSrc="media/ep22/broll_08_ia_iss_orbit_4k_pd_poster.jpg"
                    fieldStamp="QUANTUM PENDULUM • ±2 NANOSECONDS / DAY STABILITY"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep22/rubidium_clock_cutout.png"
                      label="RB-87 VAPOR CORE"
                      sublabel="SHIELDED MU-METAL ENCLOSURE"
                      position="bottom-right"
                      startFrame={5}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Elliptical Orbit Eccentricity Tide (±45 ns / 14 m) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_eccentricity_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-06A"
                    eyebrow="12-HOUR ELLIPTICAL GRAVITY TIDE"
                    headline="OVAL ORBITS CREATE A 14-METER WAVE"
                    tone="deep-lab"
                  >
                    <OrbitalWobbleSagnacSim mode="eccentricity" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_earth_sunrise_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_06_earth_sunrise_hd.mp4"
                    imageSrc="media/ep22/broll_06_earth_sunrise_hd_poster.jpg"
                    fieldStamp="PERIGEE DIP TO APOGEE CLIMB • 6 HOURS EACH WAY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ELLIPTICAL TIMING SWING"
                      value="±45 NS / 12 H"
                      sublabel="UP TO 14 METERS RHYTHMIC DRIFT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_rubidium_spec_compare",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="CIRCULAR DETUNING HAS A LIMIT"
                    headline="WHY REAL ORBITS STILL WOBBLE"
                    drawingNumber="CMP 22-07"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="PERFECT CIRCLE ASSUMED" title="STATIC −4.57 MILLIHERTZ" accent="brass" width={450}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Factory detuning cancels average circular altitude and velocity permanently in hardware.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep22/rubidium_clock_cutout.png")}
                        style={{ width: 250, height: 230, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="ACTUAL OVAL ORBIT (e ≤ 0.02)" title="±45 NANOSECOND WAVE" accent="crimson" width={450} revealStartFrame={24}>
                        <div style={{ display: "inline-block", backgroundColor: V10_COLORS.crimsonPillBg, color: "#FFFFFF", padding: "4px 14px", borderRadius: 4, fontFamily: V10_FONTS.condensed, fontSize: 34, fontWeight: 700, letterSpacing: "0.02em" }}>
                          14 METERS OF TIDE
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 10 }}>
                          Every 12 hours the satellite dips closer to Earth, shifting gravity and speed live.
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

        {/* BEAT 03: Smartphone Silicon Runs Eccentricity Formula Live */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_phone_vs_sat_compare",
                startFrame: g2[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="DIVISION OF RELATIVISTIC LABOR"
                    headline="HARDWARE IN SPACE · MATH IN POCKET"
                    drawingNumber="CMP 22-08"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="SATELLITE HARDWARE" title="CIRCULAR DETUNE" accent="brass" width={450}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 36, fontWeight: 700, color: V10_COLORS.brass }}>
                          −4.57 mHz PERMANENT
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 8 }}>
                          Cancels the 38.6 μs/day average circular drift permanently.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep22/quartz_receiver_cutout.png")}
                        style={{ width: 245, height: 225, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="YOUR PHONE SILICON" title="2 LIVE SPACE FIXES" accent="crimson" width={450} revealStartFrame={24}>
                        <div style={{ display: "inline-block", backgroundColor: V10_COLORS.crimsonPillBg, color: "#FFFFFF", padding: "4px 14px", borderRadius: 4, fontFamily: V10_FONTS.condensed, fontSize: 34, fontWeight: 700, letterSpacing: "0.02em" }}>
                          OVAL TIDE + EARTH SPIN
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 10 }}>
                          Cancels ±45 ns orbital eccentricity plus up to 133 ns Sagnac shift.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_earth_spin_broll2",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_09_nasa_jpl_cleanroom_pd.mp4"
                    imageSrc="media/ep22/broll_09_nasa_jpl_cleanroom_pd_poster.jpg"
                    fieldStamp="EARTH ROTATING EASTWARD BENEATH FALLING RADIO PULSES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="67–85 MS SIGNAL FLIGHT"
                      value="40 M SPIN SHIFT"
                      sublabel="SAGNAC EFFECT NEAR EQUATOR"
                      position="bottom-left"
                      accent="crimson"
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
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Sagnac Earth Rotation Twist (67-85 ms -> 133 ns / 40 m) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_sagnac_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-07A"
                    eyebrow="ROTATING REFERENCE FRAME PHYSICS"
                    headline="THE 40-METER SAGNAC SPIN TWIST"
                    tone="deep-lab"
                  >
                    <OrbitalWobbleSagnacSim mode="sagnac_spin" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_pcb_chip_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_16_microchip_pcb_4k.mp4"
                    imageSrc="media/ep22/broll_16_microchip_pcb_4k_poster.jpg"
                    fieldStamp="SMARTPHONE GNSS SILICON • SOLVING EINSTEIN IN REAL TIME"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch05_sagnac_sim2",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-07B"
                    eyebrow="SUBTRACTING PLANETARY ROTATION"
                    headline="133 NANOSECONDS STRIPPED LIVE"
                  >
                    <OrbitalWobbleSagnacSim mode="sagnac_spin" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_rubidium_cad_reprise",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <RubidiumAtomicClockCad3D
                    eyebrow="THREE LAYERS WORKING AS ONE"
                    title="DETUNED ATOMS + LIVE POCKET MATH"
                    drawingNumber="CAD 22-02B"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: Bridge to Civilization Backbone */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_bridge_aviation_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_15_jet_landing_4k.mp4"
                    imageSrc="media/ep22/broll_15_jet_landing_4k_poster.jpg"
                    fieldStamp="NEXT • CIVILIZATION'S HIDDEN NANOSECOND CLOCK"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch05_bridge_logistics_broll",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_03_port_highway_4k.mp4"
                    imageSrc="media/ep22/broll_03_port_highway_4k_poster.jpg"
                    fieldStamp="RUNWAYS • POWER GRIDS • GLOBAL FINANCE"
                    loopVideo={false}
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
