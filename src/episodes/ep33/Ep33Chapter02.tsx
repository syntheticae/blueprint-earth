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
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp33Chapter } from "./ep33Data";
import { StepPotentialPylonCad3D, SubstationGroundGridCad3D } from "./Ep33Cad3D";
import { StepPotentialGradientSim } from "./Ep33Sims";
import { EP33_SPECIMEN_STAGES, renderEp33SpecimenSvg } from "./Ep33Specimen";

const TRANS = 16;

export const Ep33Chapter02: React.FC = () => {
  const ch = getEp33Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 4+3+3+4+3+3 = 20 shots (ALL <= 5.7s <= 6.2s; SpecimenSpine stage 0)
  // Non-adjacent Ch02 clips: 07, 08, 17, 18, 19 (ZERO overlap with Ch01 or Ch03!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 3);
  const g5 = buildShotGrid(seqDur[5], 2);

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
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Expanding Subsurface Hemispheres */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_valley_grid_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_19_grid_valley_river.mp4"
                    imageSrc="media/ep33/broll_19_grid_valley_river_poster.jpg"
                    fieldStamp="SUBSURFACE CURRENT SHELLS · NESTED HEMISPHERES IN CLAY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="GEOMETRIC CHOKE POINT"
                      value="TINY BOWL"
                      sublabel="NARROW SOIL SHELLS CREATE BRUTAL RESISTANCE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_funnel_cad",
                startFrame: g0[1],
                render: () => <StepPotentialPylonCad3D />,
              },
              {
                id: "ch02_b01_specimen_s0",
                startFrame: g0[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-33"
                    specimenName="500 kV GROUNDING STACK"
                    stages={EP33_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.92}
                    renderSpecimenSvg={renderEp33SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: Inverse 1/r Potential Decay Math */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_conductor_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_07_conductor_spans.mp4"
                    imageSrc="media/ep33/broll_07_conductor_spans_poster.jpg"
                    fieldStamp="RADIAL POTENTIAL LAW · V(r) = ρ · I / (2π · r)"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1 m → 2 m DROP"
                      value="12 kV → 6 kV"
                      sublabel="SURFACE VOLTAGE HALVES OVER ONE STRIDE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_step_sim_stride",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="INVERSE-DISTANCE VOLTAGE FUNNEL"
                    headline="12,000 V AT 1 m DROPS TO 6,000 V AT 2 m"
                    drawingNumber="BPE-33-09"
                  >
                    <StepPotentialGradientSim mode="stride" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b02_decay_chart",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RADIAL SURFACE POTENTIAL PROFILE"
                    headline="HALF THE VOLTAGE DROPS IN ONE STRIDE"
                    drawingNumber="BPE-33-10"
                  >
                    <StagedBlueprintChart
                      title="GROUND SURFACE VOLTAGE VS DISTANCE FROM FAULT (kV)"
                      maxValue={14}
                      calloutText="6,000 V DROP IN 1 m!"
                      calloutFrame={22}
                      series={[
                        {
                          name: "UNGRIDDED WET CLAY (100 Ω·m)",
                          color: "#D91E36",
                          revealStartFrame: 4,
                          points: [
                            { label: "1 m", value: 12.0, displayValue: "12.0 kV" },
                            { label: "2 m", value: 6.0, displayValue: "6.0 kV" },
                            { label: "3 m", value: 4.0, displayValue: "4.0 kV" },
                            { label: "4 m", value: 3.0, displayValue: "3.0 kV" },
                            { label: "6 m", value: 2.0, displayValue: "2.0 kV" },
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 03: Step Voltage Between Front Heel and Back Toe */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_hydro_tower_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_18_hydro_dam_tower.mp4"
                    imageSrc="media/ep33/broll_18_hydro_dam_tower_poster.jpg"
                    fieldStamp="STEP POTENTIAL · ZERO WIRE CONTACT NEEDED"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="VOLTAGE ACROSS BOOTS"
                      value="6,000 V Δ"
                      sublabel="12,000 V FRONT HEEL MINUS 6,000 V BACK TOE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b03_step_splitflap",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="POTENTIAL DIFFERENCE"
                    headline="6,000 V PARKED BETWEEN YOUR TWO SHOES"
                    drawingNumber="BPE-33-11"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_granite_boot.png")}
                        style={{ width: 410, height: 360, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 780 }}>
                        <BlueprintSplitFlap
                          label="STEP VOLTAGE ACROSS ONE 1 m STRIDE"
                          fromValue="12,000 V"
                          toValue="6,000 V Δ"
                          accent="crimson"
                          flipFrame={10}
                          width={780}
                          fontSize={62}
                        />
                        <BlueprintSpecCard
                          eyebrow="NO WIRE CONTACT NEEDED"
                          title="1 m STRIDE BRIDGES 2 RINGS"
                          statBadge="12 kV → 6 kV"
                          accent="crimson"
                          width={780}
                          staggerFrames={0}
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.44, color: V10_COLORS.line }}>
                            The snapped line sits completely untouched beside you — resistant wet soil creates the lethal 6,000 V voltage drop across your stride.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b03_step_sim_hold",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE HUMAN SHORTCUT"
                    headline="YOUR LEGS BRIDGE TWO VOLTAGE RINGS"
                    drawingNumber="BPE-33-12"
                  >
                    <StepPotentialGradientSim mode="stride" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: 6 Amps Through 1,000 Ω Body = 60× Lethal Threshold (4 shots -> 5.7s <= 7.5s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_body_ohm_card",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OHM'S LAW THROUGH THE BODY"
                    headline="6,000 V ÷ 1,000 Ω = 6 AMPS (60× LETHAL)"
                    drawingNumber="BPE-33-13"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_granite_boot.png")}
                        style={{ width: 410, height: 360, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ width: 650 }}>
                        <BlueprintSpecCard
                          eyebrow="IEEE STD 80 BODY RESISTANCE"
                          title="6,000 mA SURGE"
                          statBadge="60× FIBRILLATION LIMIT"
                          accent="crimson"
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, lineHeight: 1.48, color: V10_COLORS.line }}>
                            Standard safety models place foot-to-foot body resistance at 1,000 Ω. Driving 6,000 V across 1,000 Ω pushes 6 A — 60× the 100 mA ventricular fibrillation threshold.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_lethal_splitflap",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HEART FIBRILLATION THRESHOLD"
                    headline="100 mA KILLS — 1 STRIDE DRIVES 6,000 mA"
                    drawingNumber="BPE-33-14"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <svg viewBox="0 0 380 420" style={{ width: 380, height: 420, flexShrink: 0 }}>
                        <rect x={14} y={14} width={352} height={392} rx={8} fill="rgba(12,38,80,0.68)" stroke="rgba(186,230,253,0.45)" strokeWidth={2} />
                        <text x={190} y={52} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#BAE6FD">
                          OHM'S LAW CIRCUIT
                        </text>
                        <path d="M 76 318 L 76 150 L 304 150 L 304 318" fill="none" stroke="#FF6B7E" strokeWidth={5} />
                        <rect x={68} y={114} width={244} height={72} rx={6} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.5} />
                        <text x={190} y={146} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill="#FFFFFF">
                          BODY: 1,000 Ω
                        </text>
                        <text x={190} y={173} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FDE68A">
                          I = 6.0 AMPS
                        </text>
                        <rect x={36} y={310} width={84} height={34} rx={5} fill="#F5C84B" stroke="#0F3E7E" strokeWidth={2} />
                        <text x={78} y={333} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#0F172A">
                          12 kV
                        </text>
                        <rect x={260} y={310} width={84} height={34} rx={5} fill="#38BDF8" stroke="#0F3E7E" strokeWidth={2} />
                        <text x={302} y={333} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#0F172A">
                          6 kV
                        </text>
                        <line x1={124} y1={327} x2={256} y2={327} stroke="#FFFFFF" strokeWidth={2.5} strokeDasharray="7 5" />
                        <text x={190} y={266} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#F5C84B">
                          ΔV = 6,000 V
                        </text>
                        <text x={190} y={384} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
                          1 m WET CLAY STRIDE
                        </text>
                      </svg>
                      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 780 }}>
                        <BlueprintSplitFlap
                          label="BODY CURRENT VS LETHAL LIMIT"
                          fromValue="100 mA"
                          toValue="6,000 mA"
                          accent="crimson"
                          flipFrame={10}
                          width={780}
                          fontSize={62}
                        />
                        <BlueprintSpecCard
                          eyebrow="VENTRICULAR FIBRILLATION"
                          title="60× LETHAL CURRENT"
                          statBadge="6,000 V ÷ 1,000 Ω"
                          accent="crimson"
                          width={780}
                          staggerFrames={0}
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.44, color: V10_COLORS.line }}>
                            Just 100 mA across the chest can trigger fatal heart fibrillation. One stride bridges 6,000 V and blasts 6,000 mA through your body.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_switchgear_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_17_breaker_switchgear.mp4"
                    imageSrc="media/ep33/broll_17_breaker_switchgear_poster.jpg"
                    fieldStamp="ELECTRICAL SAFETY MODEL · 1,000 Ω HUMAN BODY PATH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NAIVE FIX FAILURE"
                      value="30 Ω ROD"
                      sublabel="1,000 A BLASTS SOIL TO 30,000 V"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b04_trench_plate",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep33/plate_02_copper_grid_trench.jpg"
                    fieldStamp="WHY UTILITIES ABANDONED SINGLE GROUND SPIKES"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Why a Single 3 m Copper Rod Fails (30 Ω -> 30,000 V) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b05_countryside_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_08_substation_countryside.mp4"
                    imageSrc="media/ep33/broll_08_substation_countryside_poster.jpg"
                    fieldStamp="SINGLE 3 m COPPER SPIKE · 30 Ω IN 100 Ω·m CLAY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DWIGHT ROD EQUATION"
                      value="30 Ω → 30 kV"
                      sublabel="EVEN 1,000 A CREATES A LETHAL CRATER"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b05_single_rod_cad3d",
                startFrame: g4[1],
                render: () => <SubstationGroundGridCad3D focus="single_rod" />,
              },
              {
                id: "ch02_b05_specimen_s0_repeat",
                startFrame: g4[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-33"
                    specimenName="500 kV GROUNDING STACK"
                    stages={EP33_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.96}
                    renderSpecimenSvg={renderEp33SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 06: Shuffle Escape — Bird-on-a-Wire Physics */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b06_shuffle_sim",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EQUIPOTENTIAL ESCAPE"
                    headline="LOCKED ANKLES ERASE STEP VOLTAGE"
                    drawingNumber="BPE-33-15"
                  >
                    <StepPotentialGradientSim mode="shuffle" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b06_run_vs_shuffle",
                startFrame: g5[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="DOWNED LINE SURVIVAL"
                    headline="1 m RUNNING STRIDE vs ANKLE SHUFFLE"
                    drawingNumber="BPE-33-16"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep33/cutout_granite_boot.png"
                    leftCard={{
                      eyebrow: "SPRINTING AWAY",
                      title: "6,000 V ACROSS LEGS",
                      statBadge: "6 A · FATAL",
                      debunked: true,
                      accent: "crimson",
                      body: "Separating your boots by 1 m bridges two different voltage rings and drives 60× lethal current.",
                    }}
                    rightCard={{
                      eyebrow: "ANKLES LOCKED SHUFFLE",
                      title: "ONE VOLTAGE RING",
                      statBadge: "~0 V · SAFE",
                      accent: "brass",
                      body: "Keeping both soles pressed tightly together removes potential difference across your body.",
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
