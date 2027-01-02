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
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp40Chapter } from "./ep40Data";
import { RingLaserZerodurCad3D } from "./Ep40Cad3D";
import { RingLaserVsQuartzWineGlassSim } from "./Ep40Sims";
import { EP40_SPECIMEN_STAGES, renderEp40SpecimenSvg } from "./Ep40Specimen";

const TRANS = 16;

export const Ep40Chapter05: React.FC = () => {
  const ch = getEp40Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const g0 = buildShotGrid(seqDur[0] ?? 795, 5);
  const g1 = buildShotGrid(seqDur[1] ?? 755, 5);
  const g2 = buildShotGrid(seqDur[2] ?? 447, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 916, 6);
  const g4 = buildShotGrid(seqDur[4] ?? 337, 2);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 795) + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 795) + (seqDur[1] ?? 755) + (seqDur[2] ?? 447) + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (26.5s): Thermal Drift Trap — 5 shots (~5.30s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 795}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01_phone_warm_reuse",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_02.mp4"
                    imageSrc="media/ep40/broll_02_poster.jpg"
                    fieldStamp="THERMAL ELASTIC DRIFT · +10 °C GAMING HEAT SHIFT"
                    loopVideo={false}
                    startFromSec={1.1}
                  >
                    <BrollKineticStatPill
                      eyebrow="SILICON FATAL FLAW"
                      value="+10 °C WARP"
                      sublabel="NANOMETER SPRING EXPANSION SHIFTS ZERO-RATE BIAS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_specimen_s3",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-40"
                    specimenName="GYROSCOPE EVOLUTION ANATOMY"
                    stages={EP40_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.14}
                    renderSpecimenSvg={renderEp40SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch05_b01_smd_board_reuse",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_07.mp4"
                    imageSrc="media/ep40/broll_07_poster.jpg"
                    fieldStamp="RATE INTEGRATION ERROR · GYRO NEVER SEES TRUE NORTH"
                    loopVideo={false}
                    startFromSec={1.1}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep40/cutout_mems_die.png"
                      label="RATE ONLY (Ω)"
                      sublabel="MATH INTEGRATES 1,000x/SEC"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_drift_flap",
                startFrame: g0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MATHEMATICAL INTEGRATION SNOWBALL"
                    headline="TINY RATE BIAS GROWS EVERY MINUTE"
                    drawingNumber="BPE-40-41"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_mems_die.png")}
                        style={{ width: 300, height: 220, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.7))" }}
                      />
                      <BlueprintSplitFlap
                        label="PHONE HEADING DRIFT"
                        fromValue="00 °/h"
                        toValue="10 °/h"
                        flipFrame={2}
                        accent="crimson"
                        width={410}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="BLIND DEAD-RECKONING"
                        title="60° HEADING ERROR IN 6 HRS"
                        statBadge="SNOWBALLS"
                        accent="crimson"
                        debunked
                        width={460}
                        revealStartFrame={3}
                      >
                        Integrating a tiny 0.003 degree-per-second thermal bias rotates your virtual compass 10 degrees every hour.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b01_drift_accum_chart",
                startFrame: g0[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TRANSATLANTIC DEAD-RECKONING DRIFT"
                    headline="PHONE MEMS vs AIRLINER RING LASER"
                    drawingNumber="BPE-40-42"
                    tone="obsidian-lab"
                  >
                    <StagedBlueprintChart
                      title="ACCUMULATED POSITION ERROR ACROSS 6-HOUR FLIGHT (km)"
                      subtitle="UNCORRECTED PHONE MEMS (10 °/h) vs ZERODUR RING LASER (0.005 °/h)"
                      maxValue={2800}
                      width={1060}
                      height={460}
                      calloutText="6 HOURS: >2,500 km OFF COURSE WITHOUT GPS"
                      calloutFrame={36}
                      series={[
                        {
                          name: "SMARTPHONE MEMS GYRO (10 °/h)",
                          color: "#F87171",
                          revealStartFrame: 3,
                          revealDurationFrames: 45,
                          points: [
                            { label: "0 HR", value: 0, displayValue: "0 km" },
                            { label: "2 HR", value: 310, displayValue: "310 km" },
                            { label: "4 HR", value: 1180, displayValue: "1,180 km" },
                            { label: "6 HR", value: 2540, displayValue: "2,540 km" },
                          ],
                        },
                        {
                          name: "BOEING 787 RING LASER (<0.005 °/h)",
                          color: "#38BDF8",
                          revealStartFrame: 12,
                          revealDurationFrames: 45,
                          points: [
                            { label: "0 HR", value: 0, displayValue: "0 km" },
                            { label: "2 HR", value: 1, displayValue: "<1 km" },
                            { label: "4 HR", value: 1, displayValue: "1.1 km" },
                            { label: "6 HR", value: 2, displayValue: "1.5 km" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (25.2s): Missing London by 2,500 km — 5 shots (~5.03s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 755}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_atlantic_map",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMapCanvas
                    theme="blueprint"
                    title="NORTH ATLANTIC DEAD-RECKONING · 6-HOUR HEADING DRIFT"
                    center={[-37.0, 46.5]}
                    scale={520}
                    eyebrow="NEW YORK (JFK) TO LONDON (LHR) · ZERO GPS FALLBACK TEST"
                    pins={[
                      { name: "NEW YORK JFK", lon: -73.78, lat: 40.64, tag: "DEPARTURE · 0 HR", accent: false, labelSide: "left" },
                      { name: "LONDON LHR", lon: -0.45, lat: 51.47, tag: "RLG: <1.5 km ERROR", accent: false, labelSide: "right" },
                      { name: "60° MEMS DRIFT", lon: -16.5, lat: 29.5, tag: ">2,500 km OFF COURSE", accent: true, labelSide: "right" },
                    ]}
                    arcs={[
                      { from: [-73.78, 40.64], to: [-0.45, 51.47], label: "0.005 °/h RLG", accent: false },
                      { from: [-73.78, 40.64], to: [-16.5, 29.5], label: "10 °/h PHONE GYRO", accent: true },
                    ]}
                  />
                ),
              },
              {
                id: "ch05_b02_jetliner_flight_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_13.mp4"
                    imageSrc="media/ep40/broll_13_poster.jpg"
                    fieldStamp="BOEING 787 INERTIAL REFERENCE · OCEANIC DEAD-RECKONING"
                    loopVideo={false}
                    startFromSec={1.1}
                  >
                    <BrollKineticStatPill
                      eyebrow="6-HOUR ATLANTIC CROSSING"
                      value="2,500 km OFF"
                      sublabel="60° HEADING SWING DUMPS JET SOUTH OF CANARY ISLANDS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_atlantic_flap",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OCEANIC NAVIGATION TOLERANCE"
                    headline="MISSING BRITAIN BY 2,500 KILOMETERS"
                    drawingNumber="BPE-40-43A"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_ring_laser.png")}
                        style={{ width: 310, height: 240, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.7))" }}
                      />
                      <BlueprintSplitFlap
                        label="6-HR POSITION ERROR"
                        fromValue="1.5 km"
                        toValue="2,500 km"
                        flipFrame={2}
                        accent="crimson"
                        width={430}
                        fontSize={58}
                      />
                      <BlueprintSpecCard
                        eyebrow="GPS-DENIED FLIGHT"
                        title="SOLAR STORMS & JAMMING"
                        statBadge="0.005 °/h"
                        accent="brass"
                        width={450}
                        revealStartFrame={3}
                      >
                        Airliners must cross oceans safely even if every navigation satellite goes dark mid-flight.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_drift_vs_rlg_sim",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="INERTIAL NAVIGATION GRADE GAP"
                    headline="2,000x STABILITY GAP OVER THE ATLANTIC"
                    drawingNumber="BPE-40-43"
                    tone="obsidian-lab"
                  >
                    <RingLaserVsQuartzWineGlassSim mode="sagnac_laser" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_airport_runway_broll",
                startFrame: g1[4],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_14.mp4"
                    imageSrc="media/ep40/broll_14_poster.jpg"
                    fieldStamp="FAA / ICAO OCEANIC NAVIGATION · <2 NAUTICAL MILE LIMIT"
                    loopVideo={false}
                    startFromSec={1.1}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep40/cutout_ring_laser.png"
                      label="NAVIGATION GRADE"
                      sublabel="<0.005 °/h REQUIRED FOR JETS"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (14.9s): Phone 9-Axis Kalman Sensor Fusion — 3 shots (~4.97s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 447}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03_phone_kalman_reuse",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_03.mp4"
                    imageSrc="media/ep40/broll_03_poster.jpg"
                    fieldStamp="9-AXIS SENSOR FUSION · GYRO + ACCELEROMETER + MAGNETOMETER"
                    loopVideo={false}
                    startFromSec={1.1}
                  >
                    <BrollKineticStatPill
                      eyebrow="KALMAN FILTER ANCHOR"
                      value="1.0 g + NORTH"
                      sublabel="GRAVITY & MAGNETIC FIELD RESET PHONE DRIFT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_kalman_versus",
                startFrame: g2[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHY AIRLINERS CAN'T USE GRAVITY CHEATS"
                    headline="LIVING-ROOM PHONE vs 2 g BANKING JET"
                    drawingNumber="BPE-40-44"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep40/cutout_ring_laser.png"
                    leftCard={{
                      eyebrow: "SMARTPHONE KALMAN FILTER",
                      title: "TRUSTS DOWNWARD GRAVITY",
                      statBadge: "WORKS ON COUCH",
                      accent: "brass",
                      body: "In your hand, down is almost always Earth's gravity, letting software trim gyro drift every second.",
                    }}
                    rightCard={{
                      eyebrow: "2 g COORDINATED JET TURN",
                      title: "CENTRIFUGAL FORCE FAKES DOWN",
                      statBadge: "CHEAT FAILS",
                      accent: "crimson",
                      debunked: true,
                      body: "In a banked cloud turn, coffee sits flat in the cup — accelerometers feel cabin floor, not true Earth vertical.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_b03_storm_wing_reuse",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_12.mp4"
                    imageSrc="media/ep40/broll_12_poster.jpg"
                    fieldStamp="INSTRUMENT METEOROLOGICAL CONDITIONS · PURE LIGHT GYRO"
                    loopVideo={false}
                    startFromSec={1.1}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO MOVING MASS"
                      value="PURE LIGHT"
                      sublabel="COUNTER-ROTATING LASERS INSIDE ZERODUR GLASS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (30.5s): Zerodur Triangular Ring Laser Gyroscope — 6 shots (~5.09s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 916}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_rlg_cutaway_25d",
                startFrame: g3[0],
                render: () => <RingLaserZerodurCad3D />,
              },
              {
                id: "ch05_b04_sagnac_sim",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="1913 SAGNAC INTERFEROMETRY · 632.8 nm He-Ne"
                    headline="TURN SHORTENS ONE LASER LOOP"
                    drawingNumber="BPE-40-45"
                    tone="obsidian-lab"
                  >
                    <RingLaserVsQuartzWineGlassSim mode="sagnac_laser" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_pilot_cockpit_reuse",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_11.mp4"
                    imageSrc="media/ep40/broll_11_poster.jpg"
                    fieldStamp="HONEYWELL / THALES STRAPDOWN IRU · TRIPLE REDUNDANT RLG"
                    loopVideo={false}
                    startFromSec={1.1}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep40/cutout_ring_laser.png"
                      label="ZERODUR GLASS BLOCK"
                      sublabel="ZERO THERMAL EXPANSION"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_hene_flap",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OPTICAL PATH DIFFERENCE"
                    headline="FRINGE SHIFT READS PICOMETER PATH CHANGE"
                    drawingNumber="BPE-40-46"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_ring_laser.png")}
                        style={{ width: 320, height: 250, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.7))" }}
                      />
                      <BlueprintSplitFlap
                        label="He-Ne LASER WAVELENGTH"
                        fromValue="000.0 nm"
                        toValue="632.8 nm"
                        flipFrame={2}
                        accent="brass"
                        width={430}
                        fontSize={58}
                      />
                      <BlueprintSpecCard
                        eyebrow="3 DIELECTRIC MIRRORS"
                        title="99.999% REFLECTIVITY"
                        statBadge="SAGNAC BEAT"
                        accent="brass"
                        width={440}
                        revealStartFrame={3}
                      >
                        Photodiodes count passing interference fringes directly into exact aircraft heading angle.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_rlg_cutaway_zoom",
                startFrame: g3[4],
                render: () => <RingLaserZerodurCad3D />,
              },
              {
                id: "ch05_b04_grade_chart",
                startFrame: g3[5],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BIAS STABILITY HIERARCHY"
                    headline="2,000x TIGHTER DRIFT THAN POCKET SILICON"
                    drawingNumber="BPE-40-47"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <BlueprintBarChart
                        title="GYRO BIAS DRIFT RATE (LOG STABILITY COMPARISON)"
                        subtitle="LOWER DRIFT HOLDS TRUE HEADING LONGER WITHOUT GPS"
                        maxValue={100}
                        width={850}
                        height={450}
                        rows={[
                          { label: "CONSUMER PHONE MEMS", value: 96, displayValue: "10.0 °/h", tone: "crimson" },
                          { label: "TACTICAL DRONE MEMS IMU", value: 62, displayValue: "0.50 °/h", tone: "brass" },
                          { label: "BOEING 787 RING LASER (RLG)", value: 22, displayValue: "0.005 °/h", tone: "cyan" },
                          { label: "SPACE QUARTZ WINE-GLASS (HRG)", value: 10, displayValue: "0.0005 °/h", tone: "cyan" },
                        ]}
                      />
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 12,
                          padding: "20px 24px",
                          borderRadius: 14,
                          background: "radial-gradient(circle, rgba(245,200,75,0.22) 0%, rgba(16,35,62,0.88) 74%)",
                          border: "2px solid rgba(245,200,75,0.65)",
                        }}
                      >
                        <Img
                          src={staticFile("media/ep40/cutout_ring_laser.png")}
                          style={{ width: 420, height: 310, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.72))" }}
                        />
                        <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.06em" }}>
                          ZERODUR 632.8 nm RLG BLOCK
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (11.2s): 400 Hz Piezo Dither Wheel — 2 shots (~5.6s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 337}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b05_dither_flap",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DEFEATING LOW-RATE LASER LOCK-IN"
                    headline="400 Hz PIEZO WHEEL SHAKES MIRRORS FREE"
                    drawingNumber="BPE-40-48"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_ring_laser.png")}
                        style={{ width: 310, height: 240, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.7))" }}
                      />
                      <BlueprintSplitFlap
                        label="PIEZO DITHER VIBRATION"
                        fromValue="000 Hz"
                        toValue="400 Hz"
                        flipFrame={2}
                        accent="brass"
                        width={410}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="SPOKED SPRING HUB"
                        title="PREVENTS FREQUENCY LOCK-IN"
                        statBadge="<0.005 °/h"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        Micro-dithering keeps both laser beams sweeping past mirror scatter zones even during gentle 0.01 °/s turns.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b05_sagnac_dither_sim",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MECHANICALLY DITHERED ZERODUR CAVITY"
                    headline="PINPOINT OCEAN HEADING WITH ZERO GPS"
                    drawingNumber="BPE-40-49"
                    tone="obsidian-lab"
                  >
                    <RingLaserVsQuartzWineGlassSim mode="sagnac_laser" />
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
