import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MacroPortalZoom,
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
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
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp35Chapter } from "./ep35Data";
import { LrbBearingCad3D } from "./Ep35Cad3D";
import { BaseIsolationPeriodShiftSim } from "./Ep35Sims";

const TRANS = 16;

export const Ep35Chapter01: React.FC = () => {
  const ch = getEp35Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 native beats -> split beat 4 into 2 sequences for 4 transitions (5+4+4+2+2 = 17 shots, >= 7 rapid cuts in 0-30s)
  // ODD-group live clips (1st use): broll_01, 02, 03, 04, 05, 08 (0 overlap with Ch02!)
  const g0 = buildShotGrid(seqDur[0], 5);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 4);
  const s3a = Math.floor((seqDur[3] + TRANS) * 0.5);
  const s3b = seqDur[3] + TRANS - s3a;
  const g3a = buildShotGrid(s3a, 2);
  const g3b = buildShotGrid(s3b, 2);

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
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: MacroPortalZoom Daylight Cold Open (Rotated Archetype) — Detaching 100,000 Tons */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b01_macro_portal_open",
                startFrame: g0[0],
                render: () => (
                  <MacroPortalZoom
                    videoSrc="media/ep35/broll_01_hospital_campus_aerial.mp4"
                    imageSrc="media/ep35/broll_01_hospital_campus_aerial_poster.jpg"
                    metricBadge="100,000 t · 300 RUBBER PADS"
                    headline="FLOATING ABOVE M9.0 BEDROCK"
                    subline="WHY DETACHING A HOSPITAL FROM EARTH SAVES EVERY OPERATING ROOM"
                    accent="#F5C84B"
                  />
                ),
              },
              {
                id: "ch01_b01_surgical_room_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_03_hospital_ultrasound_room.mp4"
                    imageSrc="media/ep35/broll_03_hospital_ultrasound_room_poster.jpg"
                    fieldStamp="SIXTH-FLOOR SURGICAL WARD · ZERO MARGIN FOR EQUIPMENT FAILURE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CRITICAL INFRASTRUCTURE"
                      value="100,000 t"
                      sublabel="MUST STAY OPERATIONAL DURING A MEGATHRUST QUAKE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_bedrock_vs_pads",
                startFrame: g0[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="SEISMIC FOUNDATION PARADOX"
                    headline="RIGID BEDROCK vs 300 FLEXIBLE PADS"
                    drawingNumber="BPE-35-01"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep35/cutout_lrb_bearing.png"
                    leftCard={{
                      eyebrow: "CONVENTIONAL INSTINCT",
                      title: "BOLTED TO SOLID BEDROCK",
                      statBadge: "3× FLOOR WHIPLASH",
                      debunked: true,
                      accent: "crimson",
                      body: "Rigid foundations channel raw fault energy straight up columns, smashing wards at 1.2 g.",
                    }}
                    rightCard={{
                      eyebrow: "BASE-ISOLATED DESIGN",
                      title: "300 LAMINATED BEARINGS",
                      statBadge: "-75% ACCELERATION",
                      accent: "brass",
                      body: "Decoupling the transfer slab lets bedrock whip underneath while surgical floors glide calm.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_b01_foundation_excavation_broll",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_08_deep_foundation_excavation.mp4"
                    imageSrc="media/ep35/broll_08_deep_foundation_excavation_poster.jpg"
                    fieldStamp="REINFORCED CONCRETE FOOTINGS · DEEP BEDROCK ANCHORING"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="LEAD-RUBBER ISOLATOR"
                      sublabel="SITS BETWEEN PEDESTAL & COLUMN"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep35/cutout_lrb_bearing.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_modern_towers_broll",
                startFrame: g0[4],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_02_modern_towers_daylight.mp4"
                    imageSrc="media/ep35/broll_02_modern_towers_daylight_poster.jpg"
                    fieldStamp="RIGID URBAN TOWERS · DIRECTLY COUPLED TO TECTONIC SHEAR"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NAIVE RULE"
                      value="STRONGER ≠ SAFER"
                      sublabel="STIFF WALLS AMPLIFY SIDEWAYS EARTHQUAKE SHOCK"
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

        {/* BEAT 02: Naive Failure — Rigid Anchors Fire Ground Shock Through Operating Rooms */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b02_concrete_demolition_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_05_concrete_demolition_shake.mp4"
                    imageSrc="media/ep35/broll_05_concrete_demolition_shake_poster.jpg"
                    fieldStamp="RIGID CONCRETE SHEAR · UNFILTERED HORIZONTAL IMPULSE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="UPPER FLOOR WHIP"
                      value="1.2 g SHOCK"
                      sublabel="HURLS SURGICAL LAMPS & OXYGEN BANKS ACROSS WARDS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b02_whip_compare_sim",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COUPLED vs DECOUPLED RESPONSE"
                    headline="WHY RIGID ANCHORS TURN FLOORS INTO WHIPS"
                    drawingNumber="BPE-35-02"
                    tone="cyanotype"
                  >
                    <BaseIsolationPeriodShiftSim mode="whip_compare" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b02_ecg_monitor_broll",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_04_hospital_ecg_monitor.mp4"
                    imageSrc="media/ep35/broll_04_hospital_ecg_monitor_poster.jpg"
                    fieldStamp="LIFE-SUPPORT ELECTRONICS · NON-STRUCTURAL FAILURE KNOCKS HOSPITALS OUT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HOSPITAL STAKES"
                      value="ZERO DOWNTIME"
                      sublabel="STANDING SHELL MEANS NOTHING IF ICU POWER DIES"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b02_splitflap_whip",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SURGICAL SUITE SURVIVAL METRIC"
                    headline="FROM 1.2 g CHAOS DOWN TO 0.3 g GLIDE"
                    drawingNumber="BPE-35-03"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                        style={{ width: 410, height: 300, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.5))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="PEAK HORIZONTAL FLOOR ACCELERATION"
                          fromValue="1.20 g"
                          toValue="0.30 g"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={64}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="STRUCTURAL DECOUPLING"
                          title="75% LESS SIDEWAYS FORCE"
                          statBadge="300 BASE ISOLATORS"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Surgical suites, MRI scanners, and emergency generators stay intact while the fault ruptures.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Isolation Reveal — Basement Gallery of 300 Laminated Rubber Bearings */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b03_basement_plate",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep35/plate_seismic_basement.jpg"
                    fieldStamp="ISOLATION GALLERY · 300 LAMINATED BEARINGS UNDER ONE TRANSFER SLAB"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BASEMENT ISOLATION PLANE"
                      value="300 PADS"
                      sublabel="100,000-TON HOSPITAL RESTING ABOVE BEDROCK PEDESTALS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b03_lrb_cad_preview",
                startFrame: g2[1],
                render: () => <LrbBearingCad3D focus="shims_load" />,
              },
              {
                id: "ch01_b03_shake_table_plate",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep35/plate_shake_table.jpg"
                    fieldStamp="FULL-SCALE E-DEFENSE SHAKE TABLE · REAL M9.0 GROUND INPUT"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="TABLECLOTH TRICK"
                      sublabel="BEDROCK WHIPS · BUILDING GLIDES"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={140}
                      stickerSrc="media/ep35/cutout_lrb_bearing.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b03_accel_barchart",
                startFrame: g2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PEAK HORIZONTAL ACCELERATION (M9.0 INPUT)"
                    headline="WHY ISOLATION BEATS BRUTE-FORCE CONCRETE"
                    drawingNumber="BPE-35-04"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="FLOOR ACCELERATION UNDER 0.40 g GROUND MOTION"
                      subtitle="PEAK HORIZONTAL RESPONSE (g)"
                      maxValue={1.4}
                      rows={[
                        { label: "RIGID FIXED-BASE HOSPITAL (T = 0.4 s)", value: 1.2, displayValue: "1.20 g", tone: "crimson" },
                        { label: "BEDROCK GROUND INPUT", value: 0.4, displayValue: "0.40 g", tone: "brass" },
                        { label: "BASE-ISOLATED HOSPITAL (T = 3.0 s)", value: 0.3, displayValue: "0.30 g (-75%)", tone: "cyan" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 04A: Acceleration Drop — Tablecloth Physics */}
        <TransitionSeries.Sequence durationInFrames={s3a}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b04_lrb_shear_cad",
                startFrame: g3a[0],
                render: () => <LrbBearingCad3D focus="lead_shear" />,
              },
              {
                id: "ch01_b04_whip_sim_reprise",
                startFrame: g3a[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE TABLECLOTH MECHANISM"
                    headline="BEDROCK SLIDES · WARDS STAY CALM"
                    drawingNumber="BPE-35-05"
                    tone="cyanotype"
                  >
                    <BaseIsolationPeriodShiftSim mode="whip_compare" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 04B: Materials Paradox Setup */}
        <TransitionSeries.Sequence durationInFrames={s3b}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b04_hospital_aerial_stagger",
                startFrame: g3b[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_02_modern_towers_daylight.mp4"
                    imageSrc="media/ep35/broll_02_modern_towers_daylight_poster.jpg"
                    fieldStamp="M9.0 SURVIVAL · SURGICAL WARDS KEEP OPERATING NONSTOP"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE PARADOX"
                      value="500 t / PAD"
                      sublabel="HOW DOES SOFT RUBBER CARRY HALF A THOUSAND TONS?"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b04_chapter_handoff_cards",
                startFrame: g3b[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ENGINEERING ROADMAP"
                    headline="THREE LAWS BEHIND FLOATING HOSPITALS"
                    drawingNumber="BPE-35-06"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                        style={{ width: 360, height: 270, objectFit: "contain", filter: "drop-shadow(0 16px 26px rgba(4,12,26,0.5))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                        <BlueprintSpecCard
                          eyebrow="STEP 01 · FREQUENCY SHIFT"
                          title="DODGE THE 0.2–0.8 s RESONANCE BAND"
                          statBadge="0.4 s -> 3.0 s"
                          accent="brass"
                          width={560}
                          revealStartFrame={0}
                        >
                          Stretch the hospital sway period 7.5× slower so seismic waves never lock into resonance.
                        </BlueprintSpecCard>
                        <BlueprintSpecCard
                          eyebrow="STEP 02 · COMPOSITE BEARING"
                          title="1,000× VERTICAL-TO-SHEAR RATIO"
                          statBadge="24 STEEL SHIMS + LEAD"
                          accent="crimson"
                          width={560}
                          revealStartFrame={5}
                        >
                          Clamp rubber vertically against 500 t column loads while dissipating 30% of quake heat.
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
