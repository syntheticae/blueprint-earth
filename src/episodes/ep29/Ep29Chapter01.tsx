import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  LiveFootageKineticSlam,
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
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp29Chapter } from "./ep29Data";
import { LeoOrbitHandoffSim } from "./Ep29Sims";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep29Chapter01: React.FC = () => {
  const ch = getEp29Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 5+4+3+4+3 = 19 shots (<= 6.2s each; >= 8 cuts in 0-30s; 6 first-use B-roll!)
  const g0 = buildShotGrid(seqDur[0], 5);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 2);
  const g3 = buildShotGrid(seqDur[3], 7);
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
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: LiveFootageKineticSlam Cold Open (Cycle-6 Step 1) — Motionless Rooftop Slab */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_kinetic_slam_open",
                startFrame: g0[0],
                render: () => (
                  <LiveFootageKineticSlam
                    videoSrc="media/ep29/broll_01_alpine_rooftop.mp4"
                    imageSrc="media/ep29/broll_01_alpine_rooftop_poster.jpg"
                    lightingMode="daylight"
                    eyebrow="PHASED-ARRAY SPECIMEN 29 // ZERO MOVING PARTS"
                    lines={["NO MOTORS.", "27,000 km/h LOCK."]}
                    subline="550 km ORBIT • 4-MINUTE PASSES • 0° MECHANICAL ROTATION"
                  />
                ),
              },
              {
                id: "ch01_rooftop_dish_plate",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep29/plate_01_rooftop_dish.jpg"
                    fieldStamp="FIXED ROOFTOP TERMINAL · 50 cm SOLID-STATE PANEL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="MOVING PARTS"
                      value="ZERO"
                      sublabel="NO MOTORS · NO GEARS · NO HINGES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_frozen_sign_cards",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ROOFTOP PARADOX"
                    headline="BOLTED FROZEN LIKE A WOODEN SIGN"
                    drawingNumber="BPE-29-00A"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="0 rpm"
                        toValue="27,000 km/h"
                        label="MOTIONLESS SLAB TRACKING ORBITAL TARGETS"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={16}
                        width={580}
                        fontSize={64}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_01_flat_dish.png")}
                        style={{ width: 290, height: 250, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_orbit_limb_broll",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_02_earth_orbit_limb.mp4"
                    imageSrc="media/ep29/broll_02_earth_orbit_limb_poster.jpg"
                    fieldStamp="LOW EARTH ORBIT · 550 km ALTITUDE SHELL"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep29/cutout_01_flat_dish.png"
                      position="bottom-right"
                      label="4-MINUTE PASS"
                      sublabel="TARGET CROSSES SKY AT 7.5 km/s"
                      accent="brass"
                      startFrame={4}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_zero_hinge_compare",
                startFrame: g0[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE TRACKING CONTRADICTION"
                    headline="WHY NOTHING BEHIND THE PANEL TURNS"
                    drawingNumber="BPE-29-00B"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="OUTSIDE APPEARANCE"
                        title="WHITE PLASTIC TRAY"
                        statBadge="3 cm THICK"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 145, height: 126, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Screwed rigid onto a cabin roof bracket with zero curved bowl or geared motor mast.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="OVERHEAD TARGET"
                        title="7.5 km/s SPACECRAFT"
                        statBadge="9× BULLET"
                        accent="crimson"
                        revealStartFrame={5}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_03_beamformer_asic.png")} style={{ width: 138, height: 122, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Crosses your sky 9× faster than a rifle bullet before vanishing in 4 minutes.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: GEO (35,786 km, 600 ms) vs LEO (550 km, 25 ms, 65x closer) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_geo_leo_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ORBITAL ALTITUDE PHYSICS"
                    headline="65× CLOSER THAN GEOSTATIONARY ORBIT"
                    drawingNumber="BPE-29-01"
                    tone="deep-lab"
                  >
                    <LeoOrbitHandoffSim mode="geo_vs_leo" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_sat_earth_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_18_satellite_orbit_earth.mp4"
                    imageSrc="media/ep29/broll_18_satellite_orbit_earth_poster.jpg"
                    fieldStamp="550 km LEO CONSTELLATION · 27,000 km/h"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ORBITAL SPEED"
                      value="7.5 km/s"
                      sublabel="9× FASTER THAN A RIFLE BULLET"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_geo_fixed_cards",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ORBITAL ALTITUDE TRADE-OFF"
                    headline="STATIC SKY LOCK VS SPEEDING LEO"
                    drawingNumber="BPE-29-02"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="OLD GEOSTATIONARY"
                        title="35,786 km EQUATOR"
                        statBadge="600 ms"
                        accent="crimson"
                        debunked
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_02_parabolic_dish.png")} style={{ width: 132, height: 145, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Hovers over one fixed spot so dishes never move, but light takes 600 ms round trip.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="LOW EARTH ORBIT"
                        title="550 km ALTITUDE"
                        statBadge="25 ms"
                        accent="brass"
                        revealStartFrame={5}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 145, height: 126, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>65× closer for crisp live calls, but gravity forces non-stop 27,000 km/h speed.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_telecom_aerial_broll",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_10_telecom_tower_aerial.mp4"
                    imageSrc="media/ep29/broll_10_telecom_tower_aerial_poster.jpg"
                    fieldStamp="GLOBAL LATENCY BENCHMARK · GROUND TO ORBIT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="GEO ROUND-TRIP LAG"
                      value="600 ms"
                      sublabel="WALKIE-TALKIE VIDEO CALL PAUSES"
                      position="bottom-right"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Latency Collapse Bar Chart (600 ms GEO vs 25 ms LEO) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_latency_bar_chart",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ROUND-TRIP SPEED OF LIGHT"
                    headline="DROPPING TO 550 km CUTS PING 24×"
                    drawingNumber="BPE-29-03"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="ROUND-TRIP SIGNAL LATENCY COMPARISON (ms)"
                      subtitle="GEO AT 35,786 km IS 65× FARTHER THAN LEO AT 550 km"
                      maxValue={650}
                      width={1320}
                      height={540}
                      rows={[
                        { label: "GEOSTATIONARY (35,786 km)", value: 600, displayValue: "600 ms LAG", tone: "crimson" },
                        { label: "MEDIUM EARTH ORBIT (8,000 km)", value: 150, displayValue: "150 ms MEO", tone: "cyan" },
                        { label: "LOW EARTH ORBIT (550 km)", value: 25, displayValue: "25 ms LIVE", tone: "brass" },
                      ]}
                      startFrame={3}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_parabolic_meadow_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_03_parabolic_dish_meadow.mp4"
                    imageSrc="media/ep29/broll_03_parabolic_dish_meadow_poster.jpg"
                    fieldStamp="MOTORIZED PARABOLIC BOWL · MECHANICAL LIMIT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE MECHANICAL TRAP"
                      value="360 / DAY"
                      sublabel="SLEW REVERSALS EVERY 4 MINUTES"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Why Motorized Parabolic Dishes Fail (360/day, 131,400/yr, 10s Dead Cutout, Twin $50k Domes) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_motor_vs_solid_versus",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="MECHANICAL VS SOLID-STATE TRACKING"
                    headline="WHY MOTORIZED BOWLS DIE ON LEO"
                    drawingNumber="BPE-29-04"
                    tone="lit-drafting"
                    cutoutSrc="media/ep29/cutout_02_parabolic_dish.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "MOTORIZED PARABOLIC",
                      title: "131,400 REVERSALS/YR",
                      statBadge: "10 s CUTOUT",
                      accent: "crimson",
                      debunked: true,
                      body: "Whips across sky every 4 min; gears freeze in ice and calls drop during every rewind.",
                    }}
                    rightCard={{
                      eyebrow: "PHASED-ARRAY PANEL",
                      title: "0 MOVING GEARS",
                      statBadge: "<1 ms SNAP",
                      accent: "brass",
                      body: "Bolted motionless; silicon timing bends radio waves across 80° of sky instantly.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_parabolic_array_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_04_parabolic_array_sky.mp4"
                    imageSrc="media/ep29/broll_04_parabolic_array_sky_poster.jpg"
                    fieldStamp="TWIN MARINE TRACKING DOMES · $50,000+ EACH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NAVAL WORKAROUND"
                      value="2× $50,000"
                      sublabel="ONE HUNTS WHILE THE OTHER TALKS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_reversals_flap",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="YEARLY GEAR FATIGUE"
                    headline="360 DAILY REWINDS IN WINTER ICE"
                    drawingNumber="BPE-29-05"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="360 / DAY"
                        toValue="131,400 / YR"
                        label="MECHANICAL HARD STOPS ON ROOFTOP GEARS"
                        accent="crimson"
                        flipFrame={5}
                        flipDuration={18}
                        width={580}
                        fontSize={64}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_02_parabolic_dish.png")}
                        style={{ width: 250, height: 270, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_slew_budget_chart",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HANDOFF BLACKOUT RATIO"
                    headline="MOTORS WASTE 10 SECONDS EVERY REWIND"
                    drawingNumber="BPE-29-05A"
                    tone="deep-lab"
                  >
                    <BlueprintBarChart
                      title="ANTENNA HANDOFF TIME BETWEEN LEO SATELLITES (ms)"
                      subtitle="MECHANICAL INERTIA IS 10,000× SLOWER THAN ELECTRONIC PHASE STEERING"
                      maxValue={10500}
                      width={1320}
                      height={540}
                      rows={[
                        { label: "MOTORIZED PARABOLIC REWIND", value: 10000, displayValue: "10,000 ms DEAD", tone: "crimson" },
                        { label: "HUMAN EYE BLINK BENCHMARK", value: 300, displayValue: "300 ms BLINK", tone: "cyan" },
                        { label: "SOLID-STATE PHASED ARRAY", value: 1, displayValue: "1 ms SNAP", tone: "brass" },
                      ]}
                      startFrame={3}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_twin_dome_cards",
                startFrame: g3[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="REWIND BLACKOUT TRAP"
                    headline="10-SECOND DEAD AIR EVERY 4 MINUTES"
                    drawingNumber="BPE-29-05B"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="SINGLE MOTOR DISH"
                        title="CALLS DROP EVERY 4 MIN"
                        statBadge="10 s DEAD"
                        accent="crimson"
                        debunked
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_02_parabolic_dish.png")} style={{ width: 128, height: 142, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Physical inertia forces a 10-second blind slew back to the opposite horizon.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="SHIPBOARD FIX"
                        title="TWIN $50,000 DOMES"
                        revealStartFrame={5}
                        statBadge="TOO HEAVY"
                        accent="crimson"
                        debunked
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 145, height: 125, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Works on cruise ships, impossible to bolt onto an ordinary family rooftop.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_slew_vs_snap_flap",
                startFrame: g3[5],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="SPEED GAP AT HANDOFF"
                    headline="10,000× FASTER WITHOUT A SINGLE GEAR"
                    drawingNumber="BPE-29-05C"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="10.0 s SLEW"
                        toValue="<1 ms SNAP"
                        label="INSTANT ELECTRONIC HANDOFF ACROSS 80° OF SKY"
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
              {
                id: "ch01_winter_ice_cards",
                startFrame: g3[6],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ROOFTOP SURVIVAL TEST"
                    headline="SLEET & WIND SHRED MOVING GIMBALS"
                    drawingNumber="BPE-29-05D"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="EXPOSED BEARINGS"
                        title="FREEZE & BACKLASH"
                        statBadge="FAILS FAST"
                        accent="crimson"
                        debunked
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_02_parabolic_dish.png")} style={{ width: 128, height: 142, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Freezing rain jams gear teeth and high winds torque thin dishes off-axis.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="SEALED SLAB"
                        title="ZERO EXPOSED JOINTS"
                        revealStartFrame={5}
                        statBadge="SOLID-STATE"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_03_beamformer_asic.png")} style={{ width: 138, height: 122, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Only electrons move inside a weatherproof 3 cm flat rooftop laminate.</p>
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

        {/* BEAT 05: Bridge — Throw Away the Motors, Bend Waves With Pure Timing */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_bridge_cards",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE SOLID-STATE BREAKTHROUGH"
                    headline="BENDING RADIO WAVES WITH PURE TIMING"
                    drawingNumber="BPE-29-06"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", gap: 40, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="OLD MECHANICS"
                        title="MOVE HEAVY METAL"
                        statBadge="RETIRED"
                        accent="crimson"
                        debunked
                        staggerFrames={4}
                        width={680}
                      >
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, paddingTop: 10 }}>
                          <Img src={staticFile("media/ep29/cutout_02_parabolic_dish.png")} style={{ width: 230, height: 220, objectFit: "contain" }} />
                          <p style={{ ...cardBodyStyle, fontSize: 24, textAlign: "center" }}>Motors, bearings, and slip rings fight inertia and ice every 4 minutes.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="NEW PHYSICS"
                        title="DELAY WAVES BY ps"
                        revealStartFrame={5}
                        statBadge="1,280 TILES"
                        accent="brass"
                        staggerFrames={4}
                        width={680}
                      >
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, paddingTop: 10 }}>
                          <Img src={staticFile("media/ep29/cutout_03_beamformer_asic.png")} style={{ width: 245, height: 220, objectFit: "contain" }} />
                          <p style={{ ...cardBodyStyle, fontSize: 24, textAlign: "center" }}>Picosecond phase delays aim an invisible beam across half the sky instantly.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_bridge_flat_dish_broll",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep29/plate_01_rooftop_dish.jpg"
                    fieldStamp="CHAPTER 02 NEXT · WAVE INTERFERENCE STEERING"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep29/cutout_03_beamformer_asic.png"
                      position="bottom-right"
                      label="PURE TIMING"
                      sublabel="HOW 20.8 ps STEERS A BEAM 30°"
                      accent="brass"
                      startFrame={4}
                      durationFrames={190}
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
