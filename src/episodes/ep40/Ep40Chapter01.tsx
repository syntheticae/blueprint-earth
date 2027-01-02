import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MacroPortalZoom,
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintBarChart,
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
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp40Chapter } from "./ep40Data";
import { MemsTuningForkDieCad3D } from "./Ep40Cad3D";
import { SpinningGimbalFailureSim } from "./Ep40Sims";

const TRANS = 16;

export const Ep40Chapter01: React.FC = () => {
  const ch = getEp40Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats (15.93s, 17.03s, 13.37s, 10.37s, 11.23s) -> 5+4+3+2+3 = 17 shots
  // 9 rapid cuts inside 0-30s! 7/17 live B-roll (1st uses: 01, 02, 10, 11, 04, 16, 05)
  const g0 = buildShotGrid(seqDur[0] ?? 478, 5);
  const g1 = buildShotGrid(seqDur[1] ?? 511, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 401, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 311, 2);
  const g4 = buildShotGrid(seqDur[4] ?? 337, 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 478) + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 478) + (seqDur[1] ?? 511) + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (15.9s): MacroPortalZoom Rotated Cold Open — 5 rapid cuts (~3.19s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 478}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b01_portal_zoom_open",
                startFrame: g0[0],
                render: () => (
                  <MacroPortalZoom
                    videoSrc="media/ep40/broll_01.mp4"
                    imageSrc="media/ep40/broll_01_poster.jpg"
                    metricBadge="7 mm SMARTPHONE · 1,000 Hz TRACKING"
                    headline="ZERO SPINNING WHEELS"
                    subline="HOW A 1 mm SILICON FORK REPLACED MECHANICAL GYROSCOPES"
                  />
                ),
              },
              {
                id: "ch01_b01_phone_tilt_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_02.mp4"
                    imageSrc="media/ep40/broll_02_poster.jpg"
                    fieldStamp="OPTICAL IMAGE STABILIZATION · 1,000 RATE SAMPLES PER SECOND"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="INSTANT TILT RESPONSE"
                      value="1.0 ms"
                      sublabel="CANCELS HAND TREMOR WITH ZERO MOVING BEARINGS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_mems_die_25d",
                startFrame: g0[2],
                render: () => <MemsTuningForkDieCad3D />,
              },
              {
                id: "ch01_b01_drone_stabilize_broll",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_16.mp4"
                    imageSrc="media/ep40/broll_16_poster.jpg"
                    fieldStamp="3-AXIS GIMBAL HORIZON LOCK · SOLID-STATE MEMS IMU"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep40/cutout_mems_die.png"
                      label="1.0 mm SILICON DIE"
                      sublabel="SURVIVES 1,000 DROPS"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_scale_drop_flap",
                startFrame: g0[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="100 YEARS OF MINIATURIZATION"
                    headline="FROM 2 kg BRASS ROTOR TO 1 mm CHIP"
                    drawingNumber="BPE-40-01"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_brass_gyro.png")}
                        style={{ width: 290, height: 290, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="GYROSCOPE FOOTPRINT"
                        fromValue="120 mm"
                        toValue="1.0 mm"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="POCKET SOLID-STATE IMU"
                        title="ZERO BEARINGS · ZERO AXLES"
                        statBadge="1.0 mm²"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        Carved from one crystal of silicon that senses rotation without anything spinning inside.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (17.0s): Old Brass Flywheel Physics — 4 shots (~4.26s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 511}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b02_flight_deck_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_10.mp4"
                    imageSrc="media/ep40/broll_10_poster.jpg"
                    fieldStamp="20TH-CENTURY AVIONICS · MECHANICAL ARTIFICIAL HORIZON"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CLASSICAL ROTOR SPEED"
                      value="20,000 rpm"
                      sublabel="2.0 kg BRASS WHEEL ON PRECISION BALL BEARINGS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b02_rotor_mass_chart",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MASS COLLAPSE ACROSS GENERATIONS"
                    headline="MILLION-FOLD DROP IN GYRO MASS"
                    drawingNumber="BPE-40-02"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <BlueprintBarChart
                        title="GYROSCOPE SENSOR MASS (LOG SCALE COMPARISON)"
                        subtitle="AIRCRAFT BRASS FLYWHEEL vs MODERN SOLID-STATE SENSORS"
                        maxValue={100}
                        width={860}
                        height={450}
                        rows={[
                          { label: "1940s AIRCRAFT BRASS GIMBAL", value: 96, displayValue: "2,000 g", tone: "crimson" },
                          { label: "BOEING 787 RING LASER BLOCK", value: 68, displayValue: "650 g", tone: "brass" },
                          { label: "JWST QUARTZ WINE-GLASS HRG", value: 52, displayValue: "180 g", tone: "cyan" },
                          { label: "SMARTPHONE 1 mm MEMS PACKAGE", value: 14, displayValue: "0.01 g", tone: "cyan" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, width: 420 }}>
                        <Img
                          src={staticFile("media/ep40/cutout_brass_gyro.png")}
                          style={{ width: 340, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                        />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 17, fontWeight: 700, color: V10_COLORS.brass, textAlign: "center" }}>
                          3 CONCENTRIC STEEL GIMBAL RINGS
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b02_pilot_cockpit_broll",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_11.mp4"
                    imageSrc="media/ep40/broll_11_poster.jpg"
                    fieldStamp="ANGULAR MOMENTUM LOCK · AXLE POINTS AT FIXED STAR"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep40/cutout_brass_gyro.png"
                      label="GYROSCOPIC RIGIDITY"
                      sublabel="AIRPLANE ROLLS AROUND ROTOR"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b02_angular_momentum_versus",
                startFrame: g1[3],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="SPINNING WHEEL vs POCKET ENVELOPE"
                    headline="WHY YOU CAN'T JUST SHRINK A WHEEL"
                    drawingNumber="BPE-40-03"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep40/cutout_brass_gyro.png"
                    leftCard={{
                      eyebrow: "2.0 kg AIRCRAFT ROTOR",
                      title: "HEAVY RIM HOLDS INERTIA",
                      statBadge: "20,000 rpm",
                      accent: "brass",
                      body: "Large radius squared multiplies angular momentum so bearing friction barely disturbs the axle.",
                    }}
                    rightCard={{
                      eyebrow: "7 mm POCKET PHONE",
                      title: "NO ROOM FOR SPINNING MASS",
                      statBadge: "FRICTION WALL",
                      accent: "crimson",
                      debunked: true,
                      body: "Shrink a wheel 100x and inertia collapses by 100,000,000x while surface friction grinds bearings dead.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (13.4s): Failed Naive Shrink — 3 shots (~4.45s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 401}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b03_chip_socket_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_04.mp4"
                    imageSrc="media/ep40/broll_04_poster.jpg"
                    fieldStamp="MICRO-SCALE TRIBOLOGY · SURFACE AREA DOMINATES VOLUME"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SCALING LAW TRAP"
                      value="R⁵ COLLAPSE"
                      sublabel="ANGULAR MOMENTUM VANISHES AT MILLIMETER SCALE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b03_bearing_wear_card",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MICRO-BEARING FAILURE"
                    headline="FRICTION GRINDS TINY AXLES TO POWDER"
                    drawingNumber="BPE-40-04"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_brass_gyro.png")}
                        style={{ width: 320, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="NAIVE MINIATURE WHEEL"
                        title="SEIZES IN HOURS · BENDS ON 1 DROP"
                        statBadge="1,000 g FAIL"
                        accent="crimson"
                        debunked
                        width={640}
                        revealStartFrame={3}
                      >
                        Microscopic steel axles weld from stiction and bend permanently the first time your phone hits pavement.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b03_gimbal_sim_intro",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MECHANICAL GIMBAL ANATOMY"
                    headline="SPINNING RINGS vs SOLID SILICON"
                    drawingNumber="BPE-40-05"
                    tone="obsidian-lab"
                  >
                    <SpinningGimbalFailureSim />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (10.4s): Apollo 11 Gimbal Lock Stakes — 2 shots (~5.18s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 311}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b04_gimbal_lock_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="APOLLO 11 GUIDANCE HAZARD · 90° PITCH"
                    headline="GIMBAL LOCK MERGES TWO RINGS INTO ONE"
                    drawingNumber="BPE-40-06"
                    tone="obsidian-lab"
                  >
                    <SpinningGimbalFailureSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b04_apollo_flap",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THREE-RING GEOMETRY LIMIT"
                    headline="LOST DEGREE OF FREEDOM AT 90°"
                    drawingNumber="BPE-40-07"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="GIMBAL LOCK ANGLE"
                        fromValue="00 DEG"
                        toValue="90 DEG"
                        flipFrame={3}
                        accent="crimson"
                        width={420}
                        fontSize={64}
                      />
                      <Img
                        src={staticFile("media/ep40/cutout_brass_gyro.png")}
                        style={{ width: 280, height: 280, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="APOLLO IMU WARNING"
                        title="OUTER & INNER RINGS ALIGN"
                        statBadge="AXIS LOST"
                        accent="brass"
                        width={460}
                        revealStartFrame={4}
                      >
                        Pitch straight up and two gimbal rings lock into one plane, blinding mechanical guidance instantly.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (11.2s): 1mm Silicon Chip & Housefly Bridge — 3 shots (~3.74s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 337}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b05_pcb_die_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_05.mp4"
                    imageSrc="media/ep40/broll_05_poster.jpg"
                    fieldStamp="MONOLITHIC SILICON MEMS · ZERO WHEELS · ZERO BEARINGS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="INSIDE EVERY SMARTPHONE"
                      value="1.0 mm CHIP"
                      sublabel="NOTHING SPINS · VIBRATES LIKE AN INSECT WING STALK"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b05_mems_cutaway_25d",
                startFrame: g4[1],
                render: () => <MemsTuningForkDieCad3D />,
              },
              {
                id: "ch01_b05_fly_trick_card",
                startFrame: g4[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="NATURE'S SOLID-STATE BLUEPRINT"
                    headline="REPLACING SPIN WITH VIBRATION"
                    drawingNumber="BPE-40-08"
                    tone="cyanotype"
                    rightRevealStartFrame={4}
                    cutoutSrc="media/ep40/cutout_mems_die.png"
                    leftCard={{
                      eyebrow: "19TH-CENTURY MACHINE",
                      title: "SPINNING BRASS FLYWHEEL",
                      statBadge: "3 GIMBALS",
                      accent: "crimson",
                      debunked: true,
                      body: "Needs high-speed bearings, heavy rim inertia, and fragile gimbal pivots.",
                    }}
                    rightCard={{
                      eyebrow: "BIOLOGICAL + SILICON FIX",
                      title: "OSCILLATING CORIOLIS FORK",
                      statBadge: "25 kHz",
                      accent: "brass",
                      body: "Inspired by vibrating housefly halteres, etched silicon bends sideways whenever you twist.",
                    }}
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
