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
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp31Chapter } from "./ep31Data";
import { DpThrusterAcousticSim, TensionLegBuoyancySim } from "./Ep31Sims";
import { EP31_SPECIMEN_STAGES, renderEp31SpecimenSvg } from "./Ep31Specimen";

const TRANS = 16;

export const Ep31Chapter06: React.FC = () => {
  const ch = getEp31Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+3+3+3+4 = 17 shots (all B-roll <= 5.5s < 6.20s; 0 overlap with Ch05!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 4);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        openingSting={null}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        sceneFoleyCues={[
          { file: "audio/sfx/breaker_snap.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hurricane Ivan 27 m Rogue Waves & DP3 Riser Motion */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_storm_sea_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_16_pounding_storm_sea.mp4"
                    imageSrc="media/ep31/broll_16_pounding_storm_sea_poster.jpg"
                    fieldStamp="HURRICANE IVAN (2004) · 27 m ROGUE WAVES IN GULF"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="HURRICANE IVAN · 2004"
                      value="27 m WAVE"
                      sublabel="EXTREME GULF HURRICANE STRESS TEST"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_versus_heave",
                startFrame: g0[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="PROTECTING A 3 km STEEL PIPE"
                    headline="TELESCOPING SLIP JOINT ABSORBS ±6 m"
                    drawingNumber="BPE-31-31"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "RIGID CLAMPED RISER",
                      title: "BUCKLES IN 1 SWELL",
                      statBadge: "INSTANT SHEAR",
                      debunked: true,
                      accent: "crimson",
                      body: "A 3,000 m steel drill pipe fixed to a heaving ship hull compresses and kinks in seconds.",
                    }}
                    rightCard={{
                      eyebrow: "SLIP JOINT + TENSIONERS",
                      title: "6 m STROKE ABSORBED",
                      statBadge: "CONSTANT PULL",
                      accent: "brass",
                      body: "Telescoping barrel and pneumatic cable reels let the ship ride waves while pipe tension stays flat.",
                    }}
                    cutoutSrc="media/ep31/cutout_flex_joint.png"
                    cutoutWidth={320}
                    cutoutHeight={300}
                  />
                ),
              },
              {
                id: "ch06_b01_dp_plate",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep31/plate_03_dp_drillship.jpg"
                    fieldStamp="TELESCOPING SLIP JOINT · HYDRAULIC HEAVE COMPENSATORS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HEAVE COMPENSATION"
                      value="±6.0 m"
                      sublabel="PNEUMATIC TENSIONERS ISOLATE DRILL PIPE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_slip_sim_intro",
                startFrame: g0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CONSTANT RISER TENSION"
                    headline="PNEUMATIC REELS ISOLATE PIPE LOAD"
                    drawingNumber="BPE-31-31B"
                  >
                    <DpThrusterAcousticSim />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: Class-3 Watertight Redundancy & SpecimenSpine Stage 3 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02_welder_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_08_welder_fabrication.mp4"
                    imageSrc="media/ep31/broll_08_welder_fabrication_poster.jpg"
                    fieldStamp="DP CLASS-3 REDUNDANCY · FIREPROOF ISOLATED ENGINE ZONES"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="DP CLASS-3 RULE"
                      value="SPLIT ZONES"
                      sublabel="LOSE HALF THE SHIP, STILL HOLD STATION"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02_specimen_s3",
                startFrame: g1[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-31"
                    specimenName="DEEPWATER TLP & DP3 EVOLUTION"
                    stages={EP31_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.85}
                    renderSpecimenSvg={renderEp31SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch06_b02_dp_sim",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WORST-CASE BLACKOUT WATCH CIRCLE"
                    headline="90 m DRIFT (3%) FIRES 45 s DISCONNECT"
                    drawingNumber="BPE-31-32"
                  >
                    <DpThrusterAcousticSim />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 03: Emergency Disconnect Sequence (EDS) 45-Second Failsafe */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_rov_bop_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_11_subsea_rov_deep.mp4"
                    imageSrc="media/ep31/broll_11_subsea_rov_deep_poster.jpg"
                    fieldStamp="SEABED BLOWOUT PREVENTER · AUTOMATED SHEAR & SEAL"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="EMERGENCY DISCONNECT"
                      value="45 sec"
                      sublabel="SHEARS PIPE & SEALS WELL AT 90 m DRIFT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03_eds_splitflap",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EMERGENCY DISCONNECT SEQUENCE (EDS)"
                    headline="SHEAR PIPE & SEAL WELL IN 45 s"
                    drawingNumber="BPE-31-33"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 44, padding: "18px 36px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep31/cutout_azimuth_thruster.png")} style={{ width: 230, height: 230, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            RED-ALERT WATCH CIRCLE // 3% WATER DEPTH LIMIT
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05, marginBottom: 8 }}>
                            HYDRAULIC RAMS SHEAR, SEAL &amp; UNLATCH IN 45 SECONDS
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: "#E2E8F0", lineHeight: 1.35 }}>
                            At 3,000 m depth, 3% drift equals 90 meters — triggering an automated unlatch so the ship drifts clear safely.
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
                        <BlueprintSplitFlap label="DRIFT LIMIT" fromValue="00 m" toValue="90 m (3%)" accent="crimson" flipFrame={4} width={440} fontSize={54} />
                        <BlueprintSplitFlap label="EDS SEAL TIME" fromValue="00 s" toValue="< 45 s" accent="crimson" flipFrame={8} width={440} fontSize={54} />
                        <BlueprintSplitFlap label="ENGINE ZONES" fromValue="1 ZONE" toValue="DP3 SPLIT" accent="brass" flipFrame={12} width={440} fontSize={54} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b03_wind_preview_broll",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_18_offshore_wind_trio.mp4"
                    imageSrc="media/ep31/broll_18_offshore_wind_trio_poster.jpg"
                    fieldStamp="FOUR DECADES OF DEEPWATER PHYSICS · NOW POWERING CLEAN ENERGY"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="PROVEN AT SEA"
                      sublabel="40 YEARS OF TLP & DP3 MASTERY"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep31/cutout_tlp_hull.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Floating 15 MW Offshore Wind Turbines (80% Deepwater Resource!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_wind_farm_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_17_offshore_wind_farm.mp4"
                    imageSrc="media/ep31/broll_17_offshore_wind_farm_poster.jpg"
                    fieldStamp="NEXT FRONTIER · FLOATING 15 MW TLP OFFSHORE WIND"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DEEPWATER WIND RESOURCE"
                      value="80%"
                      sublabel="OF EARTH'S OFFSHORE WIND BLOWS OVER DEEP WATER"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b04_wind_barchart",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CLEAN ENERGY SPINOFF"
                    headline="FLOATING TLP HULLS UNLOCK 80% OF WIND"
                    drawingNumber="BPE-31-34"
                  >
                    <BlueprintBarChart
                      title="OFFSHORE WIND WATER-DEPTH ACCESSIBILITY (%)"
                      width={1480}
                      height={540}
                      maxValue={100}
                      rows={[
                        { label: "FIXED MONOPILE (< 60 m)", value: 20, displayValue: "20% SHALLOW", tone: "cyan" },
                        { label: "FLOATING TLP / SEMI-SUB (> 60 m)", value: 80, displayValue: "80% DEEPWATER", tone: "brass" },
                        { label: "TURBINE SCALE ON TLP HULL", value: 75, displayValue: "15 MW / UNIT", tone: "crimson" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_wind_trio_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_18_offshore_wind_trio.mp4"
                    imageSrc="media/ep31/broll_18_offshore_wind_trio_poster.jpg"
                    fieldStamp="DEEP CONTINENTAL SHELVES · TENSIONED WIND PLATFORMS"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="NEXT-GEN TURBINES"
                      value="15 MW"
                      sublabel="ANCHORED ON COMPACT TENSION-LEG HULLS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Closing Wonder — Anchoring Cities to Empty Ocean */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b05_finale_versus",
                startFrame: g4[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="INVISIBLE STRUCTURAL STEEL"
                    headline="BUOYANCY + MUD SUCTION + ACTIVE THRUST"
                    drawingNumber="BPE-31-35"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "PASSIVE PHYSICS · 1.5 km",
                      title: "18,000 t TENSION LOCK",
                      statBadge: "< 3 cm HEAVE",
                      accent: "brass",
                      body: "Excess buoyancy + 16 hollow pipes + 150 atm clay suction piles turn open water into solid ground.",
                    }}
                    rightCard={{
                      eyebrow: "ACTIVE PHYSICS · 3.0 km",
                      title: "40 MW DP3 THRUST",
                      statBadge: "±1.5 m HOLD",
                      accent: "brass",
                      body: "4-second seabed sound pings + eight 360° thrusters pin 60,000 t over pitch-black abyss.",
                    }}
                    cutoutSrc="media/ep31/cutout_tlp_hull.png"
                    cutoutWidth={330}
                    cutoutHeight={300}
                    connectorLabel="+"
                  />
                ),
              },
              {
                id: "ch06_b05_finale_tlp_sim",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BLUEPRINT EARTH // EPISODE 31"
                    headline="ANCHORING INDUSTRIAL CITIES TO EMPTY OCEAN"
                    drawingNumber="BPE-31-36"
                  >
                    <TensionLegBuoyancySim mode="tension_legs" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b05_finale_wind_broll",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_17_offshore_wind_farm.mp4"
                    imageSrc="media/ep31/broll_17_offshore_wind_farm_poster.jpg"
                    fieldStamp="FLOATING DEEPWATER INFRASTRUCTURE · THE NEXT CENTURY"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="DEEPWATER MASTERY"
                      value="3,000 m"
                      sublabel="60,000 t CITIES PINNED TO OPEN SEA"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b05_finale_tlp_plate",
                startFrame: g4[3],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep31/plate_01_tlp_gulf.jpg"
                    fieldStamp="BLUEPRINT EARTH · DEEPWATER ENGINEERING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TENSION LEGS"
                      value="18,000 t PULL"
                      sublabel="FLIPPING GRAVITY UPSIDE DOWN AT SEA"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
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
