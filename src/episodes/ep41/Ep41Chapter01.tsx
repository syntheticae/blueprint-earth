import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  TelemetryCountdownHook,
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
import { buildShotGrid, getEp41Chapter } from "./ep41Data";
import { BrassRegulatorCutawayCad3D } from "./Ep41Cad3D";
import { DiaphragmForceBalanceSim } from "./Ep41Sims";

const TRANS = 16;

export const Ep41Chapter01: React.FC = () => {
  const ch = getEp41Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 4+3+3+3+3+2 = 18 shots (9+ rapid cuts in 0-30s, max hold < 5.8s)
  // 7 live B-roll shots (all 1st uses: 01, 02, 03, 09, 19, 12, 07)
  const g0 = buildShotGrid(seqDur[0] ?? 420, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 440, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 320, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 360, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 340, 3);
  const g5 = buildShotGrid(seqDur[5] ?? 290, 2);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 420) + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 420) + (seqDur[1] ?? 440) + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: TelemetryCountdownHook Rotated Cold Open (200.0 -> 1.0 bar) — 4 rapid cuts */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 420}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b01_telemetry_open",
                startFrame: g0[0],
                render: () => (
                  <TelemetryCountdownHook
                    videoSrc="media/ep41/broll_01.mp4"
                    imageSrc="media/ep41/broll_01_poster.jpg"
                    startValue={200.0}
                    targetValue={1.0}
                    decimals={1}
                    unit="bar"
                    label="SCUBA CYLINDER TO LUNG PRESSURE"
                    subline="ZERO SENSORS · ZERO BATTERIES · PURE BRASS PHYSICS"
                    thresholdBadge="0.14 bar LUNG TEAR LIMIT"
                  />
                ),
              },
              {
                id: "ch01_b01_diver_tank_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_02.mp4"
                    imageSrc="media/ep41/broll_02_poster.jpg"
                    fieldStamp="EN 250 SCUBA CYLINDER · 200 bar ALUMINUM PRESSURE VESSEL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LOCKED BEHIND YOUR HEAD"
                      value="200 bar"
                      sublabel="OVER 80x CAR TIRE AIR PRESSURE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_stage1_cad",
                startFrame: g0[2],
                render: () => <BrassRegulatorCutawayCad3D />,
              },
              {
                id: "ch01_b01_scale_flap",
                startFrame: g0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PRESSURE DROP ACROSS 10 cm OF BRASS"
                    headline="FROM 200 bar CYLINDER TO GENTLE AIR"
                    drawingNumber="BPE-41-01"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/scuba_tank.png")}
                        style={{ width: 220, height: 420, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="ONE-BREATH STEP-DOWN"
                        fromValue="200 bar"
                        toValue="1.0 bar"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="MECHANICAL REGULATOR"
                        title="ZERO WIRES · ZERO CHIPS"
                        statBadge="200:1 DROP"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        Drops lethal high-pressure gas to exact lung safety using only one coil spring and rubber diaphragm.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Pressure Scale & 0.14 bar Lung Tear Limit */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 440}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b02_divers_ocean_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_03.mp4"
                    imageSrc="media/ep41/broll_03_poster.jpg"
                    fieldStamp="PULMONARY BAROTRAUMA THRESHOLD · US NAVY DIVING MANUAL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LUNG RUPTURE LIMIT"
                      value="0.14 bar"
                      sublabel="JUST 2 psi ABOVE AMBIENT TEARS ALVEOLI"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b02_pressure_bar_chart",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="REAL-WORLD PRESSURE SCALE"
                    headline="WHY 200 bar IS LETHAL TO SOFT TISSUE"
                    drawingNumber="BPE-41-02"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, width: "100%" }}>
                      <BlueprintBarChart
                        title="PRESSURE COMPARISON (LOG-WEIGHTED SCALE)"
                        subtitle="ALVEOLI TEAR LIMIT vs STANDARD INDUSTRIAL VESSELS"
                        maxValue={100}
                        width={860}
                        height={450}
                        rows={[
                          { label: "ALUMINUM SCUBA CYLINDER", value: 96, displayValue: "200 bar", tone: "crimson" },
                          { label: "TRANSMISSION GAS TRUNKLINE", value: 68, displayValue: "60 bar", tone: "brass" },
                          { label: "PASSENGER CAR TIRE", value: 30, displayValue: "2.4 bar", tone: "cyan" },
                          { label: "HUMAN LUNG TEAR MARGIN", value: 12, displayValue: "0.14 bar", tone: "crimson" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, width: 380 }}>
                        <Img
                          src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                          style={{ width: 310, height: 360, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                        />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 17, fontWeight: 700, color: V10_COLORS.brass, textAlign: "center" }}>
                          MACHINED BRASS SAFETY WALL
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b02_plate_bench_macro",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep41/plates/plate_01.jpg"
                    fieldStamp="TEST BENCH MANIFOLD · 200 bar ANALOG SUBMERSIBLE DIAL"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep41/cutouts/scuba_tank.png"
                      label="200 bar CYLINDER"
                      sublabel="1,400x LUNG TEAR MARGIN"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Zero Electronics Paradox */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 320}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b03_brass_gears_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_12.mp4"
                    imageSrc="media/ep41/broll_12_poster.jpg"
                    fieldStamp="PURE MECHANICAL HARDWARE · ZERO FIRMWARE, ZERO BATTERIES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CONTROL ARCHITECTURE"
                      value="0 CHIPS"
                      sublabel="NO TRANSDUCER · NO SOLENOID · NO REBOOT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b03_versus_elec_vs_brass",
                startFrame: g2[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHY LIFE-SAFETY REJECTS SOFTWARE"
                    headline="DIGITAL CONTROL vs DUMB BRASS"
                    drawingNumber="BPE-41-03"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep41/cutouts/regulator_stage1.png"
                    leftCard={{
                      eyebrow: "ELECTRONIC SOLENOID VALVE",
                      title: "CRASHES & DRAINS BATTERIES",
                      statBadge: "CAN FREEZE",
                      accent: "crimson",
                      debunked: true,
                      body: "Needs waterproof batteries, digital sensors, and firmware that can glitch 30 m underwater.",
                    }}
                    rightCard={{
                      eyebrow: "SPRING + ELASTOMER SHEET",
                      title: "ZERO-LAG PHYSICAL LAW",
                      statBadge: "F = P × A",
                      accent: "brass",
                      body: "Responds at the speed of sound in gas with zero electrical power and zero calibration drift.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_b03_ocean_rays_broll",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_07.mp4"
                    imageSrc="media/ep41/broll_07_poster.jpg"
                    fieldStamp="AMBIENT HYDROSTATIC ENVIRONMENT · ZERO ELECTRICAL POWER"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Everyday Home Natural Gas Stakes */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 360}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b04_gas_flame_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_09.mp4"
                    imageSrc="media/ep41/broll_09_poster.jpg"
                    fieldStamp="RESIDENTIAL NATURAL GAS BURNER · 0.02 bar (0.25 psi) DELIVERY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="KITCHEN STOVE PRESSURE"
                      value="0.02 bar"
                      sublabel="STEPPED DOWN FROM 60 bar STEEL STREET MAINS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b04_gas_cascade_flap",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OUTSIDE EVERY FRONT DOOR"
                    headline="3,000-TO-1 PRESSURE DROP WITHOUT POWER"
                    drawingNumber="BPE-41-04"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/city_gas_reg.png")}
                        style={{ width: 320, height: 340, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="GAS GRID STEP-DOWN"
                        fromValue="60.0 bar"
                        toValue="0.02 bar"
                        flipFrame={2}
                        accent="brass"
                        width={430}
                        fontSize={62}
                      />
                      <BlueprintSpecCard
                        eyebrow="CITY DISTRIBUTION VAULTS"
                        title="CAST-IRON ANALOG BRAIN"
                        statBadge="3,000:1"
                        accent="brass"
                        width={440}
                        revealStartFrame={3}
                      >
                        Runs continuously underground for decades without a single grid power wire or computer chip.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b04_force_sim_preview",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MECHANICAL NEGATIVE FEEDBACK"
                    headline="ONE SPRING vs ONE RUBBER DIAPHRAGM"
                    drawingNumber="BPE-41-05"
                    tone="obsidian-lab"
                  >
                    <DiaphragmForceBalanceSim mode="force_balance" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Merrimack Valley 2018 Disaster Tease */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 340}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b05_merrimack_fire_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_19.mp4"
                    imageSrc="media/ep41/broll_19_poster.jpg"
                    fieldStamp="MERRIMACK VALLEY, MA · SEPT 13, 2018 OVER-PRESSURIZATION"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WHEN ONE REGULATOR WENT BLIND"
                      value="60-80 FIRES"
                      sublabel="12x NORMAL GAS PRESSURE IN ONE AFTERNOON"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b05_blind_regulator_card",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE STAKES OF MECHANICAL FEEDBACK"
                    headline="WHAT HAPPENS WHEN THE VALVE LOSES SIGHT"
                    drawingNumber="BPE-41-06"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/city_gas_reg.png")}
                        style={{ width: 340, height: 360, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="SEPTEMBER 13, 2018 · NTSB PAR-19/02"
                        title="BLINDED DIAPHRAGM SLAMMED WIDE OPEN"
                        statBadge="131 BUILDINGS"
                        accent="crimson"
                        debunked
                        width={620}
                        revealStartFrame={2}
                      >
                        Severing one external copper sensing pipe made the regulator read 0 psi, dumping 12x pressure across three Massachusetts towns.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b05_firetrucks_broll",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_20.mp4"
                    imageSrc="media/ep41/broll_20_poster.jpg"
                    fieldStamp="MERRIMACK VALLEY EMERGENCY RESPONSE · 131 STRUCTURES HIT"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: Chapter Bridge */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 290}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b06_bridge_versus",
                startFrame: g5[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE CORE ENGINEERING QUESTION"
                    headline="HOW DOES DUMB BRASS REGULATE ON DEMAND?"
                    drawingNumber="BPE-41-07"
                    tone="cyanotype"
                    rightRevealStartFrame={4}
                    cutoutSrc="media/ep41/cutouts/regulator_stage1.png"
                    leftCard={{
                      eyebrow: "VIOLENT SUPPLY INPUT",
                      title: "200 bar TANK · 60 bar MAIN",
                      statBadge: "HIGH ENERGY",
                      accent: "crimson",
                      body: "Unchecked pressure ruptures hoses, tears lungs, and ignites household furnaces instantly.",
                    }}
                    rightCard={{
                      eyebrow: "PASSIVE MECHANICAL BRAIN",
                      title: "COIL SPRING + RUBBER SHEET",
                      statBadge: "SELF-CLOSING",
                      accent: "brass",
                      body: "Balances force automatically across every breath and shuts dead tight the moment flow pauses.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_b06_pinhole_tease_sim",
                startFrame: g5[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · WHY SIMPLE VALVES FAIL"
                    headline="THE DEADLY PINHOLE TRAP"
                    drawingNumber="BPE-41-08"
                    tone="obsidian-lab"
                  >
                    <DiaphragmForceBalanceSim mode="orifice_equalize" />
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
