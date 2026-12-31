import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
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
  StagedBlueprintChart,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp35Chapter } from "./ep35Data";
import { BaseIsolationPeriodShiftSim } from "./Ep35Sims";
import { EP35_SPECIMEN_STAGES, renderEp35SpecimenSvg } from "./Ep35Specimen";

const TRANS = 16;

export const Ep35Chapter02: React.FC = () => {
  const ch = getEp35Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 native beats -> split beat 4 into 2 sequences for 4 transitions (4+4+4+3+2 = 17 shots; SpecimenSpine stage 0; obsidian-lab!)
  // EVEN-group live clips (1st use): broll_06, 07, 15, 18 (0 overlap with Ch01 or Ch03!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 4);
  const s3a = Math.floor((seqDur[3] + TRANS) * 0.6);
  const s3b = seqDur[3] + TRANS - s3a;
  const g3a = buildShotGrid(s3a, 3);
  const g3b = buildShotGrid(s3b, 2);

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
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3a[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Quake Spectrum — Rapid 0.2 s to 0.8 s Tectonic Hammer Band */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_seismic_city_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_07_seismic_city_towers.mp4"
                    imageSrc="media/ep35/broll_07_seismic_city_towers_poster.jpg"
                    fieldStamp="SEISMIC METROPOLIS · PEAK TECTONIC ENERGY BETWEEN 0.2 s AND 0.8 s"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="EARTHQUAKE BAND"
                      value="0.2–0.8 s"
                      sublabel="MOST DESTRUCTIVE LATERAL CYCLES HIT THIS WINDOW"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_specimen_s0",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-35"
                    specimenName="SEISMIC BASE-ISOLATED HOSPITAL"
                    stages={EP35_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.86}
                    renderSpecimenSvg={renderEp35SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_b01_rubble_dust_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_06_building_rubble_dust.mp4"
                    imageSrc="media/ep35/broll_06_building_rubble_dust_poster.jpg"
                    fieldStamp="UNISOLATED RIGID CONCRETE · DESTRUCTIVE FREQUENCY LOCK-IN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WHY STIFFNESS HURTS"
                      value="0.4 s SWAY"
                      sublabel="6-STORY CONCRETE MATCHES QUAKE PEAK DEAD-ON"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_spectrum_sim_obsidian",
                startFrame: g0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ASCE 7 SEISMIC RESPONSE SPECTRUM"
                    headline="DEAD CENTER INSIDE THE QUAKE SPIKE"
                    drawingNumber="BPE-35-07"
                    tone="obsidian-lab"
                  >
                    <BaseIsolationPeriodShiftSim mode="response_cliff" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Stiff Resonance — Six-Story Concrete Hospital at 0.4 s Natural Period */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_highrise_crane_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_15_highrise_concrete_crane.mp4"
                    imageSrc="media/ep35/broll_15_highrise_concrete_crane_poster.jpg"
                    fieldStamp="HEAVY REINFORCED CONCRETE CORE · RIGID 0.4 s NATURAL PERIOD"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PLAYGROUND SWING PHYSICS"
                      value="RESONANCE"
                      sublabel="EVERY TREMOR PUSHES IN PHASE WITH THE PREVIOUS SWAY"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_resonance_chart_obsidian",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SPECTRAL ACCELERATION CURVE (obsidian-lab)"
                    headline="WHY RIGID FRAMES AMPLIFY GROUND MOTION 3×"
                    drawingNumber="BPE-35-08"
                    tone="obsidian-lab"
                  >
                    <StagedBlueprintChart
                      title="ASCE 7 PEAK HORIZONTAL ACCELERATION vs NATURAL PERIOD"
                      subtitle="RIGID FIXED-BASE PEAK (0.4 s) VS ISOLATED CLIFF DROP (3.0 s)"
                      maxValue={1.45}
                      calloutText="3× WHIP: 1.20 g!"
                      calloutFrame={20}
                      width={1160}
                      height={500}
                      series={[
                        {
                          name: "EARTHQUAKE RESPONSE SPECTRUM (Sa)",
                          color: "#D91E36",
                          revealStartFrame: 4,
                          points: [
                            { label: "0.2 s", value: 1.15, displayValue: "1.15 g" },
                            { label: "0.4 s", value: 1.2, displayValue: "1.20 g" },
                            { label: "0.8 s", value: 0.95, displayValue: "0.95 g" },
                            { label: "1.5 s", value: 0.55, displayValue: "0.55 g" },
                            { label: "3.0 s", value: 0.3, displayValue: "0.30 g" },
                          ],
                        },
                        {
                          name: "BEDROCK INPUT BASELINE",
                          color: "#F5C84B",
                          revealStartFrame: 14,
                          points: [
                            { label: "0.2 s", value: 0.4, displayValue: "0.40 g" },
                            { label: "0.4 s", value: 0.4, displayValue: "0.40 g" },
                            { label: "0.8 s", value: 0.4, displayValue: "0.40 g" },
                            { label: "1.5 s", value: 0.4, displayValue: "0.40 g" },
                            { label: "3.0 s", value: 0.4, displayValue: "0.40 g" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b02_shake_table_plate",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep35/plate_shake_table.jpg"
                    fieldStamp="E-DEFENSE FULL-SCALE TEST · 5-STORY HOSPITAL ON HYDRAULIC ACTUATORS"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="0.4 s MATCH"
                      sublabel="MAXIMUM AMPLIFICATION ZONE"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep35/cutout_lrb_bearing.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_whip_sim_obsidian",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COUPLED FRAME AMPLIFICATION"
                    headline="0.4 g GROUND -> 1.2 g UPPER-FLOOR WHIP"
                    drawingNumber="BPE-35-09"
                    tone="obsidian-lab"
                  >
                    <BaseIsolationPeriodShiftSim mode="whip_compare" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Whiplash Math — Airborne Surgical Gear & Burst Risers Above 1.0 g */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_tokyo_skyline_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_18_tokyo_japan_skyline.mp4"
                    imageSrc="media/ep35/broll_18_tokyo_japan_skyline_poster.jpg"
                    fieldStamp="JAPAN SEISMIC CODE · NON-STRUCTURAL SURVIVAL FOR EMERGENCY HOSPITALS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ABOVE 1.0 g LATERAL"
                      value="AIRBORNE GEAR"
                      sublabel="MONITORS, VENTILATORS & WATER RISERS FAIL INSIDE WALLS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b03_thicker_vs_dodge",
                startFrame: g2[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE BRUTE-FORCE TRAP"
                    headline="THICKER WALLS vs DODGING THE FREQUENCY"
                    drawingNumber="BPE-35-10"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep35/cutout_lrb_bearing.png"
                    leftCard={{
                      eyebrow: "BRUTE-FORCE CONCRETE",
                      title: "POUR THICKER SHEAR WALLS",
                      statBadge: "SHARPER WHIP",
                      debunked: true,
                      accent: "crimson",
                      body: "Added stiffness keeps period near 0.4 s, firing even harsher g-forces into surgical equipment.",
                    }}
                    rightCard={{
                      eyebrow: "PERIOD-SHIFT STRATEGY",
                      title: "STRETCH SWAY TO 3.0 s",
                      statBadge: "7.5× SLOWER",
                      accent: "brass",
                      body: "Flexible base isolators slide the hospital off the response cliff so tremors pass harmlessly.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_b03_splitflap_period",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NATURAL SWAY PERIOD SHIFT"
                    headline="STRETCHING RHYTHM 7.5× OFF THE CLIFF"
                    drawingNumber="BPE-35-11"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                        style={{ width: 390, height: 290, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.5))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="HOSPITAL NATURAL SWAY PERIOD (T)"
                          fromValue="0.4 s"
                          toValue="3.0 s"
                          flipFrame={6}
                          flipDuration={18}
                          width={490}
                          fontSize={64}
                          accent="brass"
                        />
                        <BlueprintSpecCard
                          eyebrow="ENERGY DODGE"
                          title="REFUSES TO CATCH THE QUAKE"
                          statBadge="1.20 g -> 0.30 g"
                          accent="brass"
                          width={490}
                          revealStartFrame={4}
                        >
                          Instead of absorbing resonant shocks with thicker steel, the building detunes past the peak.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b03_detuned_cutout",
                startFrame: g2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DETUNED FOUNDATION INTERFACE"
                    headline="300 BEARINGS DROP FLOOR FORCE 75%"
                    drawingNumber="BPE-35-11B"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                        style={{ width: 410, height: 295, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="DETUNED MASS"
                        title="0.30 g PEAK FLOOR FORCE"
                        statBadge="-75% FROM 1.20 g"
                        accent="brass"
                        width={510}
                        revealStartFrame={2}
                      >
                        Decoupled bearings slide the hospital past the 0.2–0.8 s quake peak so wards glide gently.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04A: Period Shift — Plunging Off the Response Spectrum Cliff */}
        <TransitionSeries.Sequence durationInFrames={s3a}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_response_cliff_sim",
                startFrame: g3a[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FREQUENCY DECOUPLING PAYOFF"
                    headline="PLUNGING OFF THE ACCELERATION CLIFF"
                    drawingNumber="BPE-35-12"
                    tone="obsidian-lab"
                  >
                    <BaseIsolationPeriodShiftSim mode="response_cliff" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_period_barchart",
                startFrame: g3a[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NATURAL SWAY PERIOD COMPARISON"
                    headline="7.5× SLOWER THAN RIGID CONCRETE"
                    drawingNumber="BPE-35-13"
                    tone="obsidian-lab"
                  >
                    <BlueprintBarChart
                      title="FUNDAMENTAL VIBRATION PERIOD (SECONDS PER CYCLE)"
                      subtitle="LONGER PERIOD = LOWER PEAK ACCELERATION"
                      maxValue={4.5}
                      rows={[
                        { label: "RIGID 6-STORY HOSPITAL (RESONANT)", value: 0.4, displayValue: "0.4 s (1.2 g)", tone: "crimson" },
                        { label: "EARTHQUAKE PEAK ENERGY BAND", value: 0.8, displayValue: "0.2–0.8 s", tone: "brass" },
                        { label: "LEAD-RUBBER ISOLATED HOSPITAL", value: 3.0, displayValue: "3.0 s (0.3 g)", tone: "cyan" },
                        { label: "TRIPLE FRICTION PENDULUM", value: 4.0, displayValue: "4.0 s", tone: "cyan" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_rubble_stagger",
                startFrame: g3a[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_06_building_rubble_dust.mp4"
                    imageSrc="media/ep35/broll_06_building_rubble_dust_poster.jpg"
                    fieldStamp="WITHOUT PERIOD SHIFT · BRITTLE CONCRETE FRAMES SHATTER IN SECONDS"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE CATCH"
                      value="SOFTNESS TRAP"
                      sublabel="HOW CAN SOFT RUBBER HOLD 500 TONS PER COLUMN?"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 04B: Materials Paradox Tease */}
        <TransitionSeries.Sequence durationInFrames={s3b}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_whip_compare_reprise",
                startFrame: g3b[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DECOUPLED KINEMATICS"
                    headline="THE FAULT ROARS · HOSPITAL IGNORES IT"
                    drawingNumber="BPE-35-14"
                    tone="obsidian-lab"
                  >
                    <BaseIsolationPeriodShiftSim mode="whip_compare" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_seismic_city_stagger",
                startFrame: g3b[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_07_seismic_city_towers.mp4"
                    imageSrc="media/ep35/broll_07_seismic_city_towers_poster.jpg"
                    fieldStamp="NEXT PARADOX · SUPPORTING 500 TONS OF CONCRETE ON ELASTOMER"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollStickerCallout
                      label="LEAD-RUBBER SANDWICH"
                      sublabel="24 STEEL SHIMS + PURE LEAD"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={140}
                      stickerSrc="media/ep35/cutout_lrb_bearing.png"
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
