import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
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
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintCompareBeat, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp33Short } from "./ep33Data";
import { StepPotentialPylonCad3D } from "./Ep33Cad3D";
import { FaultReturnCircuitSim, StepPotentialGradientSim } from "./Ep33Sims";

const TRANS = 10;

export const Ep33Short1Vertical: React.FC = () => {
  const short = getEp33Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 3+4+4+3+3+3 = 20 shots (ALL <= 3.2s <= 3.6s; 100% native 1080x1920 portrait B-roll; 0 adjacent clip repeats)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 3);
  const g5 = buildShotGrid(seqDur[5], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — Never Touch 12,000 V, Yet 1 Stride Stops Your Heart */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep33/broll_v01_tower_grass_v.mp4"
                    imageSrc="media/ep33/broll_v01_tower_grass_v_poster.jpg"
                    eyebrow="DOWNED POWER LINE · STEP POTENTIAL"
                    headline="1 STRIDE STOPS YOUR HEART."
                    forceLabel=""
                    targetX={400}
                    targetY={900}
                    counterFrom="12 kV"
                    counterTo="6,000 V Δ"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "74%", height: "74%", marginRight: "auto", marginLeft: 56 }}>
                        <circle cx={360} cy={310} r={220} fill="none" stroke="#38BDF8" strokeWidth={4.5} strokeDasharray="12 8" />
                        <circle cx={360} cy={310} r={142} fill="none" stroke={V10_COLORS.brass} strokeWidth={5.5} />
                        <circle cx={360} cy={310} r={70} fill="rgba(217,30,54,0.48)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={360} y={322} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
                          12 kV
                        </text>
                        <text x={360} y={586} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={23} fontWeight={700} fill={V10_COLORS.brass}>
                          1 m → 2 m = 6,000 V STEP
                        </text>
                        <text x={360} y={644} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          ZERO WIRE CONTACT NEEDED
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_mud_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v02_wet_mud_v.mp4"
                    imageSrc="media/ep33/broll_v02_wet_mud_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STEP POTENTIAL TRAP"
                      value="12,000 V"
                      sublabel="WET SOIL TURNS INTO A LETHAL SLOPE"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_cad_funnel_v",
                startFrame: g0[2],
                render: () => <StepPotentialPylonCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Myth — Dirt Doesn't Swallow Electricity, Forms Concentric Rings */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_hv_tower_v",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v03_hv_tower_v.mp4"
                    imageSrc="media/ep33/broll_v03_hv_tower_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NOT A SPONGE"
                      value="100 Ω·m"
                      sublabel="DAMP SOIL RESISTS CURRENT FIERCELY"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b2_return_sim_v",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="CLOSED LOOP PHYSICS" headline="DIRT IS A RESISTOR, NOT A SPONGE" drawingNumber="BPE-33-S1A" vertical>
                    <FaultReturnCircuitSim vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_cad_rings_v",
                startFrame: g1[2],
                render: () => <StepPotentialPylonCad3D vertical />,
              },
              {
                id: "s1_b2_tower_grass_v2",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v01_tower_grass_v.mp4"
                    imageSrc="media/ep33/broll_v01_tower_grass_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="INVISIBLE RINGS"
                      value="1/r DECAY"
                      sublabel="VOLTAGE DROPS STEEPLY EVERY METER"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Math — 1 Normal Running Stride Bridges 6,000 V Across Shoes */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_stride_sim_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="RADIAL POTENTIAL DROP" headline="12,000 V -> 6,000 V IN 1 STRIDE" drawingNumber="BPE-33-S1B" vertical>
                    <StepPotentialGradientSim mode="stride" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_mud_v2",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v02_wet_mud_v.mp4"
                    imageSrc="media/ep33/broll_v02_wet_mud_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="ACROSS YOUR SHOES"
                      value="6,000 V Δ"
                      sublabel="FRONT HEEL AND BACK TOE HIT TWO RINGS"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_splitflap_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="STEP POTENTIAL MATH" headline="6,000 V STRAIGHT ACROSS YOUR BOOTS" drawingNumber="BPE-33-S1C" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 26, width: 740, marginRight: "auto" }}>
                      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
                        <Img src={staticFile("media/ep33/cutout_granite_boot.png")} style={{ width: 320, height: 270, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      </div>
                      <BlueprintSplitFlap label="VOLTAGE ACROSS 1 STRIDE" fromValue="12,000 V" toValue="6,000 V Δ" accent="crimson" flipFrame={4} width={720} fontSize={54} />
                      <BlueprintSpecCard eyebrow="CONCENTRIC SOIL DROP" title="12 kV → 6 kV" statBadge="1 m APART" accent="crimson" width={720} staggerFrames={0}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.4, color: V10_COLORS.line }}>
                          Front heel lands on the 12,000 V ring while your back toe still touches 6,000 V wet soil.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_hv_tower_v2",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v03_hv_tower_v.mp4"
                    imageSrc="media/ep33/broll_v03_hv_tower_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Body Shortcut — 6 A Through Legs */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_versus_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintCompareBeat eyebrow="WHY RUNNING KILLS" headline="1 m STRIDE vs ANKLES LOCKED" drawingNumber="BPE-33-S1D" vertical>
                    <BlueprintSpecCard
                      eyebrow="SPRINTING BACKWARD"
                      title="6,000 V SHORTCUT"
                      statBadge="6 A · 60× LETHAL"
                      debunked
                      accent="crimson"
                      width={730}
                      revealStartFrame={0}
                    >
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.42, color: V10_COLORS.line }}>
                        Wide footsteps turn your legs into a low-resistance bypass wire across wet mud.
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="LOCKED ANKLES"
                      title="1 VOLTAGE RING"
                      statBadge="~0 V · SAFE"
                      accent="brass"
                      width={730}
                      revealStartFrame={5}
                    >
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.42, color: V10_COLORS.line }}>
                        Gluing both boots together erases the voltage difference across your body.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b4_amps_flap_v",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="OHM'S LAW IN YOUR LEGS" headline="60× THE LETHAL FIBRILLATION LIMIT" drawingNumber="BPE-33-S1E" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 26, width: 740, marginRight: "auto" }}>
                      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
                        <Img src={staticFile("media/ep33/cutout_insulator.png")} style={{ width: 220, height: 270, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      </div>
                      <BlueprintSplitFlap label="BODY CURRENT VS HEART LIMIT" fromValue="100 mA" toValue="6,000 mA" accent="crimson" flipFrame={4} width={720} fontSize={54} />
                      <BlueprintSpecCard eyebrow="IEEE STD 80 BODY MODEL" title="6,000 V ÷ 1,000 Ω" statBadge="6 FULL AMPS" accent="crimson" width={720} staggerFrames={0}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.4, color: V10_COLORS.line }}>
                          Current surges up one leg and down the other at 60× the 100 mA ventricular fibrillation threshold.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_tower_grass_v3",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v01_tower_grass_v.mp4"
                    imageSrc="media/ep33/broll_v01_tower_grass_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="BEFORE STEP TWO"
                      value="6 AMPS"
                      sublabel="SURGES UP ONE LEG AND DOWN THE OTHER"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Why Linemen Never Sprint */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_shuffle_sim_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="LINEMAN ESCAPE RULE" headline="BOTH SOLES STAY ON ONE RING" drawingNumber="BPE-33-S1F" vertical>
                    <StepPotentialGradientSim mode="shuffle" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b5_mud_v3",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v02_wet_mud_v.mp4"
                    imageSrc="media/ep33/broll_v02_wet_mud_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="NEVER SPRINT"
                      value="SHUFFLE"
                      sublabel="KEEP BOTH FEET PRESSING TIGHT TOGETHER"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b5_cad_out_v",
                startFrame: g4[2],
                render: () => <StepPotentialPylonCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 06: Seamless Loop Out */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b6_shuffle_flap_v",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="BIRD-ON-A-WIRE ESCAPE" headline="LOCK ANKLES TOGETHER · SHUFFLE CLEAR" drawingNumber="BPE-33-S1G" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 26, width: 740, marginRight: "auto" }}>
                      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
                        <Img src={staticFile("media/ep33/cutout_granite_boot.png")} style={{ width: 320, height: 270, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      </div>
                      <BlueprintSplitFlap label="STEP VOLTAGE DROPS TO" fromValue="6,000 V" toValue="~0 VOLTS" accent="brass" flipFrame={4} width={720} fontSize={54} />
                      <BlueprintSpecCard eyebrow="EQUIPOTENTIAL SURVIVAL" title="GLUE ANKLES · SHUFFLE" statBadge="10 m CLEAR" accent="brass" width={720} staggerFrames={0}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.4, color: V10_COLORS.line }}>
                          Keep heels and toes pressed tightly together with tiny sliding steps until clear of the downed wire.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b6_hv_tower_v3",
                startFrame: g5[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v03_hv_tower_v.mp4"
                    imageSrc="media/ep33/broll_v03_hv_tower_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="SURVIVAL RULE"
                      value="GLUE ANKLES"
                      sublabel="SHUFFLE STEADILY BACK TO SAFETY"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b6_loop_grass_v",
                startFrame: g5[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v01_tower_grass_v.mp4"
                    imageSrc="media/ep33/broll_v01_tower_grass_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={0.8}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
