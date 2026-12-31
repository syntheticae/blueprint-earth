import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  PrimarySourceProofCard,
  blueprintFoldReveal,
  matchCutZoom,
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
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp35Chapter } from "./ep35Data";
import { FrictionPendulumCad3D } from "./Ep35Cad3D";
import { BaseIsolationPeriodShiftSim } from "./Ep35Sims";

const TRANS = 16;

export const Ep35Chapter06: React.FC = () => {
  const ch = getEp35Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 native beats -> split beat 3 into 2 sequences for 4 transitions (4+4+3+2+4 = 17 shots; cyanotype + obsidian-lab bridge!)
  // EVEN-group live clips: 1st use broll_20 (plus staggered 2nd); 2nd staggered use broll_13, 14, 18, 19 (0 overlap with Ch05!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 4);
  const s2a = Math.floor((seqDur[2] + TRANS) * 0.6);
  const s2b = seqDur[2] + TRANS - s2a;
  const g2a = buildShotGrid(s2a, 3);
  const g2b = buildShotGrid(s2b, 2);
  const g3 = buildShotGrid(seqDur[3], 4);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + g2a[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Tohoku Proof — March 11, 2011 M9.0 Six-Minute Megathrust Stress Test */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_tokyo_stagger",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_18_tokyo_japan_skyline.mp4"
                    imageSrc="media/ep35/broll_18_tokyo_japan_skyline_poster.jpg"
                    fieldStamp="MARCH 11, 2011 · MAGNITUDE 9.0 TOHOKU MEGATHRUST RUPTURE"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="ULTIMATE STRESS TEST"
                      value="M9.0 · 6 min"
                      sublabel="RELENTLESS GROUND MOTION ACROSS EASTERN JAPAN"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_tohoku_source_card",
                startFrame: g0[1],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="JAPAN BUILDING RESEARCH INSTITUTE · TOHOKU M9.0 INSTRUMENTED LOG"
                    dateLabel="MARCH 11, 2011"
                    headline="ISHINOMAKI RED CROSS STAYED OPEN THROUGH 1,000+ AFTERSHOCKS"
                    quoteLines={[
                      "Roof-to-ground accelerometers across base-isolated Sendai & Ishinomaki hospitals logged up to 75% lower floor acceleration.",
                      "While conventional wards suffered burst sprinklers and shattered scanners, isolated surgical suites never lost power or water.",
                    ]}
                    highlightPhrase="up to 75% lower floor acceleration"
                    citation="ASCE 7 / BRI Japan Base-Isolated Medical Center Performance Report (2011)"
                    companionStickerSrc="media/ep35/cutout_lrb_bearing.png"
                    pointerLabel="-75% ACCEL LOGGED"
                  />
                ),
              },
              {
                id: "ch06_b01_fixed_vs_ishinomaki",
                startFrame: g0[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="MARCH 11, 2011 FIELD VERDICT"
                    headline="RIGID WARDS vs ISOLATED HOSPITALS"
                    drawingNumber="BPE-35-41"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep35/cutout_lrb_bearing.png"
                    leftCard={{
                      eyebrow: "FIXED-BASE HOSPITALS",
                      title: "CRACKED WALLS & BURST PIPES",
                      statBadge: "SCANNERS DISABLED",
                      debunked: true,
                      accent: "crimson",
                      body: "Sprinklers flooded floors and diagnostic gear broke down right as thousands of casualties arrived.",
                    }}
                    rightCard={{
                      eyebrow: "ISHINOMAKI RED CROSS",
                      title: "NONSTOP EMERGENCY SURGERY",
                      statBadge: "-75% FLOOR ACCEL",
                      accent: "brass",
                      body: "Survived 6 minutes of M9.0 shaking plus 1,000+ aftershocks with uninterrupted power and water.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_b01_shake_table_plate",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep35/plate_shake_table.jpg"
                    fieldStamp="ACCELEROMETER-VERIFIED DECOUPLING · REAL-WORLD M9.0 SURVIVAL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="AFTERSHOCK ENDURANCE"
                      value="1,000+"
                      sublabel="SELF-HEALING LEAD CORES ABSORBED EVERY TREMOR"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Ishinomaki Result — -75% Floor Acceleration & 1,000+ Aftershocks */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02_splitflap_aftershocks",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ISHINOMAKI RED CROSS · TOHOKU M9.0"
                    headline="NONSTOP SURGERY · 1,000+ AFTERSHOCKS"
                    drawingNumber="BPE-35-42"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                        style={{ width: 400, height: 295, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.5))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="MEASURED PEAK ACCELERATION DROP"
                          fromValue="0%"
                          toValue="-75%"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={64}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="OPERATIONAL CONTINUITY"
                          title="1,000+ AFTERSHOCKS · ZERO OUTAGE"
                          statBadge="WATER & OXYGEN LIVE"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Decoupled foundations, flexible moat lifelines, and self-healing lead kept wards open nonstop.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b02_machined_stagger",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_13_machined_steel_mechanism.mp4"
                    imageSrc="media/ep35/broll_13_machined_steel_mechanism_poster.jpg"
                    fieldStamp="ZERO STRUCTURAL FATIGUE · READY FOR EVERY AFTERSHOCK"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollStickerCallout
                      label="PROVEN PHYSICS"
                      sublabel="LRB + TRIPLE PENDULUM"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep35/cutout_friction_pendulum.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02_whip_sim_final",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="REAL INSTRUMENTED RESPONSE"
                    headline="WHY ISOLATED WARDS NEVER LOST POWER"
                    drawingNumber="BPE-35-43"
                    tone="obsidian-lab"
                  >
                    <BaseIsolationPeriodShiftSim mode="whip_compare" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b02_oscillator_stagger",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_14_precision_oscillator_macro.mp4"
                    imageSrc="media/ep35/broll_14_precision_oscillator_macro_poster.jpg"
                    fieldStamp="GLOBAL SEISMIC STANDARD · MULTIPLYING ACROSS ACTIVE FAULT ZONES"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="WORLDWIDE ADOPTION"
                      value="RING OF FIRE"
                      sublabel="JAPAN · CALIFORNIA · TURKEY · NEW ZEALAND"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03A: Global Scale — Stanford 206 Triple Pendulums & Istanbul 2,068 Isolators */}
        <TransitionSeries.Sequence durationInFrames={s2a}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_california_stagger",
                startFrame: g2a[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_19_california_bay_skyline.mp4"
                    imageSrc="media/ep35/broll_19_california_bay_skyline_poster.jpg"
                    fieldStamp="STANFORD HOSPITAL, CALIFORNIA · 206 TRIPLE FRICTION PENDULUMS"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="SAN ANDREAS READY"
                      value="206 PENDULUMS"
                      sublabel="ENGINEERED TO STAY OPEN AFTER MAJOR FAULT RUPTURE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03_global_fault_map",
                startFrame: g2a[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GLOBAL BASE-ISOLATED MEDICAL NETWORK"
                    headline="ISTANBUL · SENDAI · CALIFORNIA FAULTS"
                    drawingNumber="BPE-35-44"
                    tone="cyanotype"
                    disableCameraDrift
                  >
                    <BlueprintMapCanvas
                      center={[95, 36]}
                      scale={340}
                      eyebrow="MAJOR BASE-ISOLATED HOSPITALS"
                      pins={[
                        { name: "ISTANBUL (BASAKSEHIR)", lon: 28.97, lat: 41.01, tag: "2,068 ISOLATORS", accent: true, labelSide: "bottom" },
                        { name: "SENDAI / ISHINOMAKI", lon: 141.3, lat: 38.43, tag: "M9.0 SURVIVED", accent: true, labelSide: "top" },
                        { name: "STANFORD, CA", lon: -122.17, lat: 37.43, tag: "206 PENDULUMS", accent: false, labelSide: "bottom" },
                      ]}
                      arcs={[
                        { from: [28.97, 41.01], to: [141.3, 38.43], label: "SEISMIC BELT", accent: true },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b03_istanbul_broll",
                startFrame: g2a[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_20_istanbul_bosphorus_skyline.mp4"
                    imageSrc="media/ep35/broll_20_istanbul_bosphorus_skyline_poster.jpg"
                    fieldStamp="ISTANBUL BASAKSEHIR CITY HOSPITAL · LARGEST BASE-ISOLATED BUILDING ON EARTH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WORLD RECORD COMPLEX"
                      value="2,068 PADS"
                      sublabel="PROTECTING 1 MILLION SQUARE METERS ABOVE THE ANATOLIAN FAULT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 03B: Global Scale BarChart & Finale Pendulum CAD */}
        <TransitionSeries.Sequence durationInFrames={s2b}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_isolator_scale_barchart",
                startFrame: g2b[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GLOBAL BASE-ISOLATION SCALE"
                    headline="FROM 206 PENDULUMS TO 2,068 ISOLATORS"
                    drawingNumber="BPE-35-45"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="SEISMIC BASE ISOLATORS SUPPORTING FLAGSHIP HOSPITALS"
                      subtitle="NUMBER OF ISOLATION BEARINGS UNDER ONE MEDICAL COMPLEX"
                      maxValue={2300}
                      rows={[
                        { label: "ISTANBUL BASAKSEHIR CITY HOSPITAL (TURKEY)", value: 2068, displayValue: "2,068 ISOLATORS", tone: "crimson" },
                        { label: "REFERENCE 100,000 t HOSPITAL (LRB)", value: 300, displayValue: "300 PADS", tone: "cyan" },
                        { label: "STANFORD HOSPITAL (CALIFORNIA)", value: 206, displayValue: "206 PENDULUMS", tone: "brass" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b03_tfp_cad_finale",
                startFrame: g2b[1],
                render: () => <FrictionPendulumCad3D focus="slider_glide" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 04: End-Screen Curiosity Bridge — Zero Cliché Wrap -> 13 m Sinking Island Airport Hook! */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_basement_finale_plate",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep35/plate_seismic_basement.jpg"
                    fieldStamp="DECOUPLING 100,000 TONS FROM BEDROCK DEFEATS BRUTAL SIDEWAYS SHAKING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HORIZONTAL VICTORY"
                      value="-75% FORCE"
                      sublabel="RUBBER SHIMS · SELF-HEALING LEAD · CONCAVE BOWLS · 1 m MOAT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b04_complete_system_cards",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COMPLETE SEISMIC ISOLATION ARCHITECTURE"
                    headline="THREE SYSTEMS · ZERO RIGID ANCHORS"
                    drawingNumber="BPE-35-46"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", gap: 38, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                        <Img
                          src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                          style={{ width: 340, height: 220, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(4,12,26,0.5))" }}
                        />
                        <BlueprintSpecCard
                          eyebrow="LEAD-RUBBER & PENDULUM"
                          title="0.4 s -> 3.0–4.0 s PERIOD"
                          statBadge="1,000× VERT · MASS-BLIND"
                          accent="brass"
                          width={550}
                          revealStartFrame={0}
                        >
                          Dodges the lethal quake spike while burning 30% of kinetic energy into harmless heat.
                        </BlueprintSpecCard>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                        <Img
                          src={staticFile("media/ep35/cutout_flex_pipe_joint.png")}
                          style={{ width: 360, height: 220, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(4,12,26,0.5))" }}
                        />
                        <BlueprintSpecCard
                          eyebrow="1 m MOAT & FLEX LOOPS"
                          title="±90 cm SWIVEL LIFELINES"
                          statBadge="M9.0 FIELD PROVEN"
                          accent="brass"
                          width={550}
                          revealStartFrame={3}
                        >
                          Sacrificial cover plates, hung elevator shafts, and braided U-loops keep every ward alive.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_istanbul_stagger",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_20_istanbul_bosphorus_skyline.mp4"
                    imageSrc="media/ep35/broll_20_istanbul_bosphorus_skyline_poster.jpg"
                    fieldStamp="SIDEWAYS SHAKING SOLVED · NOW MEET THE OPPOSITE GEOTECHNICAL NIGHTMARE"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="NEXT GEOTECHNICAL PARADOX"
                      value="-13 METERS"
                      sublabel="WHEN THE SEABED ITSELF COMPRESSES LIKE A WET SPONGE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b04_end_screen_bridge",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT ON BLUEPRINT EARTH · GEOTECHNICAL EXTREMES"
                    headline="THE $20B AIRPORT SINKING 13 m DOWN"
                    drawingNumber="BPE-35-47"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_friction_pendulum.png")}
                        style={{ width: 430, height: 270, objectFit: "contain", filter: "drop-shadow(0 18px 34px rgba(4,12,26,0.6))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                        <BlueprintSpecCard
                          eyebrow="HORIZONTAL vs VERTICAL EARTH"
                          title="FROM ±80 cm SHEAR TO -13 m SINK"
                          statBadge="900 HYDRAULIC JACKS"
                          accent="crimson"
                          width={520}
                          revealStartFrame={0}
                        >
                          Rubber pads stop earthquakes sideways—but what saves an entire island airport sinking straight into seabed clay?
                        </BlueprintSpecCard>
                        <BlueprintSpecCard
                          eyebrow="BLUEPRINT EARTH"
                          title="EXTREME ENGINEERING · HIDDEN SYSTEMS"
                          statBadge="UP NEXT"
                          accent="brass"
                          width={520}
                          revealStartFrame={4}
                        >
                          Explore how engineers keep impossible mega-infrastructure standing against an unstoppable planet.
                        </BlueprintSpecCard>
                      </div>
                    </div>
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
