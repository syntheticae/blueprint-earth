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
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp22Chapter } from "./ep22Data";
import { GpsBlockIIISatelliteCad3D } from "./Ep22Cad3D";
import { RelativisticClockDriftSim } from "./Ep22Sims";
import { EP22_SPECIMEN_STAGES, renderEp22SpecimenSvg } from "./Ep22Specimen";

const TRANS = 16;

export const Ep22Chapter01: React.FC = () => {
  const ch = getEp22Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [16.4, 27.9, 15.1, 23.1, 5.4] -> 17 shots; 7 cuts in 0-30s; every video <= clip.durationSec!
  const g0 = buildShotGrid(seqDur[0], 5); // ~3.33s each (broll_15=4.9s fits cleanly!)
  const g1 = [0, 195, 415, 635]; // shot0=6.50s (<=7.0s broll_07), shots1-3 ~7.3s W1
  const g2 = buildShotGrid(seqDur[2], 3); // ~5.21s each
  const g3 = buildShotGrid(seqDur[3], 4); // ~5.92s each
  const g4 = buildShotGrid(seqDur[4], 1); // ~5.67s (<=7.0s broll_06)

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 32, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 38, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: SplitCompareReveal Cold Open (Cycle-4 Step 4) + Rapid 0-30s Highway vs Orbit Hook */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_split_compare_open",
                startFrame: g0[0],
                render: () => (
                  <SplitCompareReveal
                    leftVideoSrc="media/ep22/broll_01_coastal_bridge_4k.mp4"
                    leftImageSrc="media/ep22/broll_01_coastal_bridge_4k_poster.jpg"
                    rightImageSrc="media/ep22/broll_05_earth_horizon_4k_poster.jpg"
                    leftTag="HIGHWAY BRIDGE · 0 KM"
                    rightTag="MEO ORBIT · 20,200 KM"
                    headline="38 MICROSECONDS = 11 KM DRIFT"
                  />
                ),
              },
              {
                id: "ch01_bridge_traffic_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_02_river_bridge_4k.mp4"
                    imageSrc="media/ep22/broll_02_river_bridge_4k_poster.jpg"
                    fieldStamp="COASTAL HIGHWAY • BLUE DOT LANE LOCK"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WITHOUT EINSTEIN (1915)"
                      value="11.4 KM / DAY"
                      sublabel="CUMULATIVE NAVIGATION FAILURE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={78}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_power_grid_stakes_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_13_power_grid_4k.mp4"
                    imageSrc="media/ep22/broll_13_power_grid_4k_poster.jpg"
                    fieldStamp="CONTINENTAL INFRASTRUCTURE • TIMING FAILS BY SUNSET"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CIVILIAN & INFRASTRUCTURE STAKES"
                      value="2 MINUTES"
                      sublabel="BEFORE MAPS FAIL WITHOUT RELATIVITY"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={78}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_myth_vs_reality_compare",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="PASSIVE RECEIVER ARCHITECTURE"
                    headline="GPS IS NOT A MAP IN SPACE"
                    drawingNumber="CMP 22-01"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="WHAT DRIVERS ASSUME" title="TWO-WAY RADAR TRACKER" accent="crimson" width={450}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Most assume your smartphone pings satellites overhead or downloads live satellite imagery.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep22/gps_satellite_cutout.png")}
                        style={{ width: 290, height: 240, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="REALITY IN ORBIT" title="ONE-WAY ATOMIC BEACON" accent="brass" width={450} revealStartFrame={20}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 38, fontWeight: 700, color: V10_COLORS.brass }}>
                          31 FLYING STOPWATCHES
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 8 }}>
                          Satellites never hear your phone. They only broadcast coordinates plus billionth-second timestamps.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_telecom_listen_broll",
                startFrame: g0[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_14_telecom_5g_4k.mp4"
                    imageSrc="media/ep22/broll_14_telecom_5g_4k_poster.jpg"
                    fieldStamp="ONE-WAY LISTENING • LIGHTNING & THUNDER MATH"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep22/gps_satellite_cutout.png"
                      label="GPS BLOCK III BUS"
                      sublabel="31 ORBITING ATOMIC STOPWATCHES"
                      position="bottom-right"
                      startFrame={5}
                      durationFrames={78}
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

        {/* BEAT 02: 31 Flying Stopwatches in MEO (NASA Goddard PD + Sculpted 3D CAD + Specimen Spine 0) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_nasa_orbit_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_07_nasa_earth_iss_pd.mp4"
                    imageSrc="media/ep22/broll_07_nasa_earth_iss_pd_poster.jpg"
                    fieldStamp="NASA GODDARD ORBITAL TELEMETRY • 20,200 KM MEO"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ORBITAL CONSTELLATION"
                      value="31 SPACECRAFT"
                      sublabel="BROADCASTING NANOSECOND TIMESTAMPS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_gps_sat_cad3d",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => <GpsBlockIIISatelliteCad3D />,
              },
              {
                id: "ch01_specimen_stage0",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-22"
                    specimenName="GPS RELATIVITY ARCHITECTURE"
                    stages={EP22_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.22}
                    renderSpecimenSvg={renderEp22SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch01_ns_splitflap",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 22-01"
                    eyebrow="RADIO TRAVEL AT 299,792 KM/S"
                    headline="1 NANOSECOND = 30 CENTIMETERS"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 46, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="DISTANCE PER NANOSECOND"
                        fromValue="0.00 M"
                        toValue="0.30 M"
                        flipFrame={16}
                        accent="brass"
                        width={540}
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
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Brutal Light-Speed Ruler (30 cm/ns -> 300 m/us -> 11.4 km/day) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_light_ruler_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-01"
                    eyebrow="c = 299,792,458 METERS / SECOND"
                    headline="EVERY NANOSECOND COSTS 30 CM"
                    tone="deep-lab"
                  >
                    <RelativisticClockDriftSim mode="light_ruler" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_error_scale_barchart",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 22-01"
                    eyebrow="TIMING ERROR MULTIPLICATION"
                    headline="HOW MICROSECONDS BECOME KM"
                  >
                    <BlueprintBarChart
                      title="POSITION ERROR BY CLOCK SLIP (d = c × Δt)"
                      subtitle="EVEN MICROSECOND OFFSETS DESTROY ROAD & RUNWAY PRECISION"
                      width={1160}
                      height={490}
                      rows={[
                        { label: "1 NANOSECOND (10⁻⁹ S)", value: 16, displayValue: "30 CM (FOREARM)", tone: "cyan", unitNote: "ACCEPTABLE LOCK" },
                        { label: "1 MICROSECOND (10⁻⁶ S)", value: 48, displayValue: "300 M (OFF BRIDGE)", tone: "brass", unitNote: "INTO OPEN WATER" },
                        { label: "38.6 MICROSECONDS / DAY", value: 100, displayValue: "11.4 KM DAILY DRIFT", tone: "crimson", unitNote: "WITHOUT EINSTEIN" },
                      ]}
                      maxValue={106}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_light_ruler_compare",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NO ROOM FOR CLOCK SLOP"
                    headline="WHY 1 MICROSECOND THROWS YOU OFF ROAD"
                    drawingNumber="CMP 22-01B"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="1 NANOSECOND SLIP" title="30 CM LANE TOLERANCE" accent="brass" width={440}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          The length of your forearm — tight enough to hold a single highway lane.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep22/rubidium_clock_cutout.png")}
                        style={{ width: 250, height: 230, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="1 MICROSECOND SLIP" title="300 M INTO OPEN WATER" accent="crimson" width={440} revealStartFrame={22}>
                        <div style={{ display: "inline-block", backgroundColor: V10_COLORS.crimsonPillBg, color: "#FFFFFF", padding: "4px 14px", borderRadius: 4, fontFamily: V10_FONTS.condensed, fontSize: 34, fontWeight: 700, letterSpacing: "0.02em" }}>
                          3 FOOTBALL FIELDS OFF
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 10 }}>
                          One millionth of a second throws your blue dot completely off the bridge.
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
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Drift Escalation (2 Minutes -> Sunset Failure -> Pocket Quartz Tease) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_escalation_chart",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 22-01B"
                    eyebrow="CUMULATIVE ERROR CASCADE"
                    headline="TWO MINUTES TO MAP FAILURE"
                  >
                    <StagedBlueprintChart
                      title="UNCOMPENSATED RELATIVISTIC POSITION DRIFT OVER 24 HOURS"
                      subtitle="WITHOUT EINSTEIN'S 38.6-MICROSECOND FIX, ERROR GROWS ~475 M EVERY HOUR"
                      maxValue={14}
                      width={1140}
                      height={490}
                      calloutText="11.4 KM RUNAWAY BY MIDNIGHT"
                      calloutFrame={34}
                      series={[
                        {
                          name: "UNCORRECTED GPS DRIFT (KM)",
                          color: V10_COLORS.crimsonPillBg,
                          revealStartFrame: 6,
                          revealDurationFrames: 26,
                          points: [
                            { label: "0H", value: 0, displayValue: "0 KM" },
                            { label: "6H", value: 2.85, displayValue: "2.9 KM" },
                            { label: "12H", value: 5.7, displayValue: "5.7 KM" },
                            { label: "18H", value: 8.55, displayValue: "8.6 KM" },
                            { label: "24H", value: 11.4, displayValue: "11.4 KM" },
                          ],
                        },
                        {
                          name: "EINSTEIN-COMPENSATED GPS",
                          color: V10_COLORS.brass,
                          revealStartFrame: 16,
                          revealDurationFrames: 22,
                          points: [
                            { label: "0H", value: 0.1, displayValue: "" },
                            { label: "6H", value: 0.1, displayValue: "<5 M" },
                            { label: "12H", value: 0.1, displayValue: "<5 M" },
                            { label: "18H", value: 0.1, displayValue: "<5 M" },
                            { label: "24H", value: 0.1, displayValue: "<5 M" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_bridge_stakes_compare",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="BEFORE RELATIVITY EVEN STARTS"
                    headline="YOUR PHONE HAS A BIGGER FLAW"
                    drawingNumber="CMP 22-02"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="ORBITAL ERROR" title="38.6 MICROSEC / DAY" accent="brass" width={440}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 38, fontWeight: 700, color: V10_COLORS.brass }}>
                          11.4 KM DAILY DRIFT
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 8 }}>
                          Caused by curved spacetime 20,200 km above your highway.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep22/quartz_receiver_cutout.png")}
                        style={{ width: 250, height: 240, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="POCKET QUARTZ ERROR" title="1,000+ MICROSEC / DAY" accent="crimson" width={440} revealStartFrame={22}>
                        <div style={{ display: "inline-block", backgroundColor: V10_COLORS.crimsonPillBg, color: "#FFFFFF", padding: "4px 14px", borderRadius: 4, fontFamily: V10_FONTS.condensed, fontSize: 34, fontWeight: 700, letterSpacing: "0.02em" }}>
                          300 KM INSTANT MISS
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 10 }}>
                          A 10-cent smartphone crystal drifts 25× worse than relativity alone.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_escalation_sim2",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 22-01B"
                    eyebrow="THREE-SPHERE INTERSECTION"
                    headline="WHY CHEAP CRYSTALS SHATTER LOCK"
                    tone="deep-lab"
                  >
                    <RelativisticClockDriftSim mode="light_ruler" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_bridge_sat_cad",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <GpsBlockIIISatelliteCad3D
                    eyebrow="CHAPTER 02 PREVIEW"
                    title="SOLVING THE POCKET CLOCK TRAP"
                    drawingNumber="CAD 22-01B"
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

        {/* BEAT 05: Chapter Bridge to 4th Satellite Trap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_bridge_earth_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_06_earth_sunrise_hd.mp4"
                    imageSrc="media/ep22/broll_06_earth_sunrise_hd_poster.jpg"
                    fieldStamp="NEXT • HOW 4 SATELLITES FIX YOUR PENNY WATCH"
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
