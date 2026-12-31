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
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollKineticStatPill,
  BrollMarkerHighlight,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp22Chapter } from "./ep22Data";
import { RelativisticClockDriftSim } from "./Ep22Sims";
import { EP22_SPECIMEN_STAGES, renderEp22SpecimenSvg } from "./Ep22Specimen";

const TRANS = 16;

export const Ep22Chapter03: React.FC = () => {
  const ch = getEp22Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [13.9, 27.9, 20.4, 15.2, 8.7] -> 14 shots; 5 live video, 8 World 1, 1 static plate; every video <= clip.durationSec!
  const g0 = [0, 200]; // shot0=6.67s (<=7.0s broll_08), shot1=7.47s W1 SpecimenSpine
  const g1 = [0, 195, 415, 635]; // shot0=6.50s (<=7.0s broll_02), shots1-3 ~7.3s W1
  const g2 = [0, 195, 410]; // shot0=6.50s (<=7.0s broll_05), shots1-2 ~7.2s W1
  const g3 = buildShotGrid(seqDur[3], 3); // ~5.24s each (broll_09=7.0s fits!)
  const g4 = buildShotGrid(seqDur[4], 2); // ~4.48s each (broll_10=6.2s fits!)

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
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 32, volume: 0.12 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[0], durationFrames: 36, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Climbing to 20,200 KM & 14,000 KM/H Medium Earth Orbit */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_nasa_pushbroom_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_08_ia_iss_orbit_4k_pd.mp4"
                    imageSrc="media/ep22/broll_08_ia_iss_orbit_4k_pd_poster.jpg"
                    fieldStamp="NASA GODDARD SPACECRAFT TELEMETRY • 20,200 KM MEO"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ORBITAL VELOCITY"
                      value="14,000 KM/H"
                      sublabel="4× FASTER THAN A RIFLE BULLET"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_specimen_stage1",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-22"
                    specimenName="GPS RELATIVITY ARCHITECTURE"
                    stages={EP22_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.48}
                    renderSpecimenSvg={renderEp22SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: 1905 Special Relativity Speed Slowdown (-7.2 us/day) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_driver_bridge_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_02_river_bridge_4k.mp4"
                    imageSrc="media/ep22/broll_02_river_bridge_4k_poster.jpg"
                    fieldStamp="SURFACE FRAME • COLORADO REFERENCE LAB"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1905 SPECIAL RELATIVITY"
                      value="−7.2 μs / DAY"
                      sublabel="HIGH SPEED DRAGS CLOCKS SLOWER"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_sr_dual_sim",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-03A"
                    eyebrow="1905 SPECIAL VS 1915 GENERAL"
                    headline="SPEED DRAGS BACK · GRAVITY WINS"
                    tone="deep-lab"
                  >
                    <RelativisticClockDriftSim mode="dual_clash" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_sr_splitflap",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 22-03"
                    eyebrow="PURE KINEMATIC TIME DILATION"
                    headline="SPEED ALONE LOSES 2.2 KM DAILY"
                  >
                    <div style={{ display: "flex", gap: 46, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="SPECIAL RELATIVITY DAILY OFFSET"
                        fromValue="0.0 μs"
                        toValue="−7.2 μs"
                        flipFrame={16}
                        accent="crimson"
                        width={560}
                        fontSize={86}
                      />
                      <Img
                        src={staticFile("media/ep22/gps_satellite_cutout.png")}
                        style={{ width: 340, height: 270, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_sr_vs_gr_preview_compare",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="HALF THE STORY IS NOT ENOUGH"
                    headline="WHY SPEED ISN'T THE BIGGEST FORCE"
                    drawingNumber="CMP 22-05"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="1905 SPECIAL RELATIVITY" title="−7.21 MICROSEC / DAY" accent="crimson" width={450}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Hurtling at 14,000 km/h stretches time slightly slower than a lab on Earth.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep22/rubidium_clock_cutout.png")}
                        style={{ width: 250, height: 230, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="1915 GENERAL RELATIVITY" title="+45.85 MICROSEC / DAY" accent="brass" width={450} revealStartFrame={24}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 38, fontWeight: 700, color: V10_COLORS.brass }}>
                          6.4× STRONGER PULL
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 8 }}>
                          Weak orbital gravity at 20,200 km overwhelms the velocity slowdown.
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

        {/* BEAT 03: 1915 General Relativity Gravity Well (+45.85 us/day) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_gravity_horizon_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_05_earth_horizon_4k.mp4"
                    imageSrc="media/ep22/broll_05_earth_horizon_4k_poster.jpg"
                    fieldStamp="20,200 KM ALTITUDE • < 1/15TH SURFACE GRAVITY"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      label="0.06 g GRAVITY WELL"
                      x={1240}
                      y={210}
                      width={420}
                      height={110}
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_relativity_barchart",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 22-03"
                    eyebrow="ASHBY (2003) · RELATIVISTIC BUDGET"
                    headline="GRAVITY WINS BY MORE THAN 6 TO 1"
                  >
                    <BlueprintBarChart
                      title="DAILY ORBITAL TIME OFFSET (MICROSECONDS / DAY)"
                      subtitle="SPECIAL VELOCITY SLOWDOWN VS GENERAL GRAVITY SPEEDUP AT 20,200 KM"
                      width={1160}
                      height={490}
                      rows={[
                        { label: "SPECIAL RELATIVITY (14,000 KM/H)", value: 7.21, displayValue: "−7.21 μs SLOW", tone: "cyan", unitNote: "VELOCITY DRAG" },
                        { label: "GENERAL RELATIVITY (20,200 KM)", value: 45.85, displayValue: "+45.85 μs FAST", tone: "brass", unitNote: "WEAK GRAVITY" },
                        { label: "NET DAILY CLOCK GAIN", value: 38.64, displayValue: "+38.64 μs = 11.4 KM", tone: "crimson", unitNote: "UNCORRECTED FAIL" },
                      ]}
                      maxValue={50}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_net_splitflap",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 22-03B"
                    eyebrow="DUELING SPACETIME LAWS"
                    headline="NET +38.6 MICROSECONDS FAST DAILY"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 46, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="NET RELATIVISTIC DAILY GAIN"
                        fromValue="−7.2 μs"
                        toValue="+38.6 μs"
                        flipFrame={14}
                        accent="brass"
                        width={580}
                        fontSize={86}
                      />
                      <Img
                        src={staticFile("media/ep22/gps_satellite_cutout.png")}
                        style={{ width: 320, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Net 38.6 us Collision & 1970s Skeptics */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_dual_clash_payoff",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-03B"
                    eyebrow="45.85 − 7.21 = +38.64 MICROSECONDS / DAY"
                    headline="11.4 KM OF UNSTOPPABLE DRIFT"
                    tone="deep-lab"
                  >
                    <RelativisticClockDriftSim mode="dual_clash" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_skeptics_plate",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep22/plate_03_rubidium_bench.jpg"
                    fieldStamp="1970s HARDWARE ENGINEERS • CHALKBOARD VS CIRCUIT BENCH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1977 ENGINEERING DOUBT"
                      value="PROVE IT"
                      sublabel="SKEPTICS DEMANDED A LIVE BYPASS SWITCH"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_earth_spin_broll",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_09_nasa_jpl_cleanroom_pd.mp4"
                    imageSrc="media/ep22/broll_09_nasa_jpl_cleanroom_pd_poster.jpg"
                    fieldStamp="WOULD RELATIVITY ACTUALLY SHOW UP IN ORBIT?"
                    loopVideo={false}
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

        {/* BEAT 05: Bridge to Chapter 04 (1977 NTS-2) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_launch_tease_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_10_rocket_launch_4k.mp4"
                    imageSrc="media/ep22/broll_10_rocket_launch_4k_poster.jpg"
                    fieldStamp="JUNE 23, 1977 • LAUNCHING THE FIRST SPACE CESIUM CLOCK"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch03_bridge_nts2_sim",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-04P"
                    eyebrow="CHAPTER 04 PREVIEW"
                    headline="THE 1977 EINSTEIN OFF-SWITCH"
                  >
                    <RelativisticClockDriftSim mode="nts2_switch" />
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
