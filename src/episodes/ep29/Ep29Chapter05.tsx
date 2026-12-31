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
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp29Chapter, splitBeatsToFive } from "./ep29Data";
import { ThermalChassisRadarCad3D } from "./Ep29Cad3D";
import { DopplerSweepThermalSim } from "./Ep29Sims";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep29Chapter05: React.FC = () => {
  const ch = getEp29Chapter("ch05");
  const fiveBeats = splitBeatsToFive(ch.beats);
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 3+3+3+3+3 = 15 shots (6 B-roll: 02,06,07,08,15,16 all 2nd-use @ startFromSec=1.8; ZERO Ch04 overlap!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Military Origin — Aegis Destroyers & Stealth Fighter AESA Radars ($1,000/tile -> $1M) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_fighter_aesa_plate",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep29/plate_03_aesa_fighter_radar.jpg"
                    fieldStamp="FIGHTER NOSE AESA RADAR · GALLIUM-ARSENIDE T/R GRID"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="MILITARY RADAR FACE"
                      value="$1,000,000+"
                      sublabel="~$1,000 PER GaAs ELEMENT × 1,000"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_cost_collapse_flap",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="50 YEARS OF DEFENSE PHASED ARRAYS"
                    headline="WHY WARSHIP RADARS COST OVER $1 MILLION"
                    drawingNumber="BPE-29-22"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="$1,000,000"
                        toValue="$350"
                        label="OVER 2,500× HARDWARE COST COLLAPSE VIA CMOS"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={18}
                        width={600}
                        fontSize={62}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_03_beamformer_asic.png")}
                        style={{ width: 270, height: 240, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_rocket_day_broll2",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_16_rocket_day_launch.mp4"
                    imageSrc="media/ep29/broll_16_rocket_day_launch_poster.jpg"
                    fieldStamp="AEROSPACE HERITAGE · AEGIS & STEALTH AESA"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="GaAs MODULE COST"
                      value="$1,000 / TILE"
                      sublabel="HAND-MACHINED LIKE SWISS WATCHES"
                      position="bottom-right"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_aegis_cost_cards",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WHY ONLY WARSHIPS HAD PHASED ARRAYS"
                    headline="1,000 HAND-TUNED MODULES × $1,000 EACH"
                    drawingNumber="BPE-29-22B"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="NAVAL & FIGHTER AESA"
                        title="GALLIUM-ARSENIDE T/R"
                        statBadge="$1,000/TILE"
                        accent="crimson"
                        debunked
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_02_parabolic_dish.png")} style={{ width: 128, height: 142, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Exotic military waveguides had to be machined and tuned like Swiss watches.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="ROOFTOP REALITY"
                        title="CONSUMER PRICE WALL"
                        revealStartFrame={5}
                        statBadge="2,500× GAP"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 145, height: 125, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>No household could ever bolt a $1 million radar nose cone onto a shingle roof.</p>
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

        {/* BEAT 02: Silicon CMOS Manufacturing Leap (2,500×+ Drop to ~$350) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_gaas_vs_cmos_versus",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="SEMICONDUCTOR MANUFACTURING LEAP"
                    headline="EXOTIC GaAs BRICKS VS SMARTPHONE CMOS"
                    drawingNumber="BPE-29-23"
                    tone="lit-drafting"
                    cutoutSrc="media/ep29/cutout_03_beamformer_asic.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "MILITARY GaAs MODULES",
                      title: "$1,000,000 RADAR",
                      statBadge: "HAND-BUILT",
                      accent: "crimson",
                      debunked: true,
                      body: "Individually machined defense waveguide blocks costing ~$1,000 per element.",
                    }}
                    rightCard={{
                      eyebrow: "CONSUMER SILICON CMOS",
                      title: "$350 ROOFTOP SLAB",
                      statBadge: "2,500×+ LESS",
                      accent: "brass",
                      body: "640 mass-printed silicon chips reflow-soldered straight onto one flat PCB.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_pcb_copper_broll2",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_08_pcb_copper_matrix.mp4"
                    imageSrc="media/ep29/broll_08_pcb_copper_matrix_poster.jpg"
                    fieldStamp="SINGLE MULTILAYER BOARD · ZERO WAVEGUIDE BOLTS"
                    preset="dolly-out"
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="CONSUMER PRICE"
                      value="~$350 SLAB"
                      sublabel="DOWN FROM $1 MILLION MILITARY RADAR"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={190}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_pcb_gold_broll2",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_07_pcb_gold_traces.mp4"
                    imageSrc="media/ep29/broll_07_pcb_gold_traces_poster.jpg"
                    fieldStamp="AUTOMATED PICK-AND-PLACE · 640 SILICON DIES"
                    preset="dolly-out"
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep29/cutout_03_beamformer_asic.png"
                      position="bottom-left"
                      label="CMOS REFLOW"
                      sublabel="SMARTPHONE CHIP LINES SLASH COST"
                      accent="brass"
                      startFrame={4}
                      durationFrames={190}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_cmos_scale_flap",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WAFER-SCALE SILICON ECONOMICS"
                    headline="PER-ELEMENT COST DROPS OVER 2,500×"
                    drawingNumber="BPE-29-23B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="$1,000/TILE"
                        toValue="$0.27/TILE"
                        label="HIGH-VOLUME SILICON WAFERS + AUTOMATED PCB REFLOW"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={16}
                        width={600}
                        fontSize={60}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_03_beamformer_asic.png")}
                        style={{ width: 270, height: 240, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: The Fanless 75 W Thermal Trap Behind a Sun-Baked Sealed Shell */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_thermal_budget_chart",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ROOFTOP POWER DISSIPATION"
                    headline="75 W CONTINUOUS HEAT INSIDE A SEALED BOX"
                    drawingNumber="BPE-29-25"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="THERMAL LOAD COMPARISON (WATTS DISSIPATED)"
                      subtitle="ZERO SPINNING FANS ALLOWED INSIDE A WATERPROOF ROOFTOP ENCLOSURE"
                      maxValue={115}
                      width={1320}
                      height={540}
                      rows={[
                        { label: "IDLE STANDBY RECEIVER", value: 25, displayValue: "25 W IDLE", tone: "cyan" },
                        { label: "ACTIVE TRACKING (640 CHIPS)", value: 75, displayValue: "75 W STEADY", tone: "brass" },
                        { label: "BLIZZARD SNOW-MELT BOOST", value: 100, displayValue: "100 W DE-ICE", tone: "crimson" },
                      ]}
                      startFrame={3}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_thermal_trap_sim",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SEALED SILICON THERMAL BUDGET"
                    headline="640 ACTIVE CHIPS TRAP 75 W WITH ZERO FANS"
                    drawingNumber="BPE-29-24"
                    tone="deep-lab"
                  >
                    <DopplerSweepThermalSim mode="thermal_melt" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_pcb_inductors_broll2",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_15_pcb_inductors_ics.mp4"
                    imageSrc="media/ep29/broll_15_pcb_inductors_ics_poster.jpg"
                    fieldStamp="CMOS POWER AMPLIFIERS · WASTE HEAT PENALTY"
                    preset="dolly-out"
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="THERMAL CEILING"
                      value="105°C MAX"
                      sublabel="ABOVE 105°C TIMING DRIFTS & DIES COOK"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={190}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (Part A): Sculpted 3D CAD #2 — Compliant Gap Pads & Cast Aluminum Backplate (focus="heatsink") */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_thermal_cad3d_heatsink",
                startFrame: g3[0],
                render: () => <ThermalChassisRadarCad3D focus="heatsink" />,
              },
              {
                id: "ch05_thermal_cards",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="SUMMER SURVIVAL VS WINTER ARMOR"
                    headline="TURNING A THERMAL BUG INTO A SNOW MELTER"
                    drawingNumber="BPE-29-26"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 40, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="JULY ROOFTOP SUN"
                        title="GAP PADS + AL FINS"
                        statBadge="< 105°C"
                        accent="brass"
                        staggerFrames={3}
                        width={680}
                      >
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, paddingTop: 10 }}>
                          <Img src={staticFile("media/ep29/cutout_03_beamformer_asic.png")} style={{ width: 245, height: 220, objectFit: "contain" }} />
                          <p style={{ ...cardBodyStyle, fontSize: 24, textAlign: "center" }}>Compliant thermal pads clamp all 640 silicon dies straight to cast aluminum.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="JANUARY BLIZZARD"
                        title="BIAS CURRENT BOOST"
                        revealStartFrame={5}
                        statBadge="40 mm/h"
                        accent="crimson"
                        staggerFrames={3}
                        width={680}
                      >
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, paddingTop: 10 }}>
                          <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 255, height: 220, objectFit: "contain" }} />
                          <p style={{ ...cardBodyStyle, fontSize: 24, textAlign: "center" }}>Software boosts chip heat on purpose to melt heavy snow before slush mirrors form.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_earth_limb_broll2",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_02_earth_orbit_limb.mp4"
                    imageSrc="media/ep29/broll_02_earth_orbit_limb_poster.jpg"
                    fieldStamp="PASSIVE CONDUCTION · JULY SUN TO WINTER WIND"
                    preset="dolly-out"
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="FANLESS RADIATOR"
                      value="CAST Al"
                      sublabel="FULL-WIDTH BACKPLATE SHEDS 75 W SILENTLY"
                      position="bottom-left"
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

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* PART B (Beat 04): Sculpted 3D CAD #2 — Blizzard Snow-Melt Mode (focus="snowmelt") */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_thermal_cad3d_snowmelt",
                startFrame: g4[0],
                render: () => <ThermalChassisRadarCad3D focus="snowmelt" />,
              },
              {
                id: "ch05_lake_waves_broll2",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_06_lake_waves_interference.mp4"
                    imageSrc="media/ep29/broll_06_lake_waves_interference_poster.jpg"
                    fieldStamp="CHAPTER 06 NEXT · 540 kHz ORBITAL DOPPLER SWING"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep29/cutout_01_flat_dish.png"
                      position="bottom-right"
                      label="40 mm/h MELT"
                      sublabel="NOW: TRACKING A 540 kHz DOPPLER SLIDE"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_silicon_pins_broll2",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_09_silicon_gold_pins.mp4"
                    imageSrc="media/ep29/broll_09_silicon_gold_pins_poster.jpg"
                    fieldStamp="BIAS-CURRENT DE-ICING · ZERO SEPARATE HEATER COIL"
                    loopVideo={false}
                    startFromSec={0.3}
                  >
                    <BrollKineticStatPill
                      eyebrow="WASTE HEAT REPURPOSED"
                      value="40 mm/h MELT"
                      sublabel="RADIO CHIPS CLEAR BLIZZARDS ALONE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={90}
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
