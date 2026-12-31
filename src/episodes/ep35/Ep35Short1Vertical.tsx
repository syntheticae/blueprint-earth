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
import { buildShotGrid, getEp35Short } from "./ep35Data";
import { LrbBearingCad3D } from "./Ep35Cad3D";
import { LrbShearHysteresisSim } from "./Ep35Sims";

const TRANS = 10;

export const Ep35Short1Vertical: React.FC = () => {
  const short = getEp35Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+4+4+5+3 = 20 shots (ALL <= 3.15s <= 3.6s; 100% native 1080x1920 vertical B-roll; 0 adjacent repeats)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 5);
  const g4 = buildShotGrid(seqDur[4], 3);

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
        {/* BEAT 01: Hook — 500 Tons on Black Rubber Without Splitting */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep35/broll_v04_concrete_collapse_v.mp4"
                    imageSrc="media/ep35/broll_v04_concrete_collapse_v_poster.jpg"
                    eyebrow="BASE-ISOLATED HOSPITAL · 500 t / PAD"
                    headline={"500\u00A0TONS ON RUBBER."}
                    forceLabel=""
                    targetX={400}
                    targetY={900}
                    counterFrom="0 t"
                    counterTo="500 t LOAD"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "74%", height: "74%", marginRight: "auto", marginLeft: 56 }}>
                        <text x={360} y={142} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
                          500 t COLUMN LOAD
                        </text>
                        <rect x={140} y={190} width={440} height={240} rx={12} fill="rgba(11,37,78,0.8)" stroke="#38BDF8" strokeWidth={4.5} />
                        {Array.from({ length: 7 }, (_, i) => (
                          <line key={`shk_${i}`} x1={164} y1={224 + i * 28} x2={556} y2={224 + i * 28} stroke="#E2E8F0" strokeWidth={6} />
                        ))}
                        <path d="M 324 198 H 396 V 422 H 324 Z" fill="#F5C84B" stroke="#FFFFFF" strokeWidth={3.5} />
                        <text x={360} y={505} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={23} fontWeight={700} fill={V10_COLORS.brass}>
                          24 BONDED STEEL SHIMS
                        </text>
                        <text x={360} y={572} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          1,000× VERTICAL STIFFNESS
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_basement_plate_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep35/plate_seismic_basement.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HOSPITAL BASEMENT"
                      value="300 PADS"
                      sublabel="HOLDING 100,000 TONS OF CONCRETE ABOVE BEDROCK"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_lrb_cutout_v",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LEAD-RUBBER BEARING (LRB)"
                    headline="STEEL SHIMS + SOLID LEAD CORE"
                    drawingNumber="S1-01"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                        style={{ width: 650, height: 430, objectFit: "contain", filter: "drop-shadow(0 18px 32px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="IMPOSSIBLE MATERIAL RATIO"
                        title="24 HIDDEN STEEL PLATES"
                        statBadge="ZERO CRUSH · ZERO SPLIT"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Clamps vertical compression rock-solid while shearing sideways cleanly during a quake.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b1_pylon_broll_v",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_v03_structural_bridge_pylon_v.mp4"
                    imageSrc="media/ep35/broll_v03_structural_bridge_pylon_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NAIVE RUBBER BLOCK"
                      value="SPLITS OPEN"
                      sublabel="PLAIN RUBBER BALLOONS OUTWARD UNDER 500 t"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Bulge Physics — Plain Rubber Balloons vs 24 Bonded Steel Shims */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_shim_bulge_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="POISSON BULGE PHYSICS"
                    headline="WHY PLAIN RUBBER FLATTENS FLAT"
                    drawingNumber="S1-02"
                    tone="obsidian-lab"
                    vertical
                  >
                    <LrbShearHysteresisSim mode="shim_bulge" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_compare_v",
                startFrame: g1[1],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="INTERNAL HANDCUFFS"
                    headline="PLAIN RUBBER vs 24 STEEL SHIMS"
                    drawingNumber="S1-03"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                        style={{ width: 520, height: 270, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="UNCONFINED BLOCK"
                        title="SIDES BULGE OUTWARD"
                        statBadge="INSTANT TEAR"
                        debunked
                        accent="crimson"
                        width={680}
                        revealStartFrame={0}
                      >
                        Rubber only squashes vertically when its outer perimeter is free to balloon sideways.
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="VULCANIZED SANDWICH"
                        title="3 mm BONDED STEEL SHIMS"
                        statBadge="BULGE CLAMPED"
                        accent="brass"
                        width={680}
                        revealStartFrame={4}
                      >
                        Steel plates lock every 10 mm elastomer slice vertically so deflection stays microscopic.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b2_lrb_cad_v",
                startFrame: g1[2],
                render: () => <LrbBearingCad3D vertical focus="shims_load" />,
              },
              {
                id: "s1_b2_surgical_broll_v",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_v01_surgical_tools_v.mp4"
                    imageSrc="media/ep35/broll_v01_surgical_tools_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ABOVE THE PADS"
                      value="CALM WARDS"
                      sublabel="SURGICAL INSTRUMENTS STAY STEADY IN QUAKES"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Stiffness Ratio — 1,000x Vertical vs Playing-Card Horizontal Shear */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_splitflap_1000x_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DIRECTIONAL STIFFNESS RATIO"
                    headline="1,000× STIFFER DOWN THAN SIDEWAYS"
                    drawingNumber="S1-04"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                        style={{ width: 580, height: 370, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSplitFlap
                        label="VERTICAL / HORIZONTAL STIFFNESS"
                        fromValue="3×"
                        toValue="1,000×"
                        flipFrame={4}
                        flipDuration={16}
                        width={640}
                        fontSize={62}
                        accent="brass"
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_monitor_broll_v",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_v02_medical_monitor_v.mp4"
                    imageSrc="media/ep35/broll_v02_medical_monitor_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DECK-OF-CARDS SHEAR"
                      value="±80 cm"
                      sublabel="THIN RUBBER LAYERS LEAN SMOOTHLY SIDEWAYS"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_lrb_shear_cad_v",
                startFrame: g2[2],
                render: () => <LrbBearingCad3D vertical focus="lead_shear" />,
              },
              {
                id: "s1_b3_collapse_stagger_v",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_v04_concrete_collapse_v.mp4"
                    imageSrc="media/ep35/broll_v04_concrete_collapse_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="PURE RUBBER FLAW"
                      value="WIND SWAY"
                      sublabel="WITHOUT LEAD CORE, STORMS SHAKE THE BUILDING"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Pure Lead Core — Wind Lock, 30% Energy -> Heat, 20°C Self-Healing */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_hysteresis_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PURE LEAD ENERGY SINK"
                    headline="YIELDS LIKE WARM CLAY · BURNS 30% AS HEAT"
                    drawingNumber="S1-05"
                    tone="obsidian-lab"
                    vertical
                  >
                    <LrbShearHysteresisSim mode="hysteresis_loop" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_pylon_stagger_v",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_v03_structural_bridge_pylon_v.mp4"
                    imageSrc="media/ep35/broll_v03_structural_bridge_pylon_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="SOLID LEAD PIN"
                      value="RIGID IN WIND"
                      sublabel="DAILY GUSTS CANNOT BUDGE THE CORE"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b4_self_heal_card_v",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AMBIENT RECRYSTALLIZATION"
                    headline="SELF-HEALS ITS CRYSTALS AT 20°C"
                    drawingNumber="S1-06"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                        style={{ width: 590, height: 380, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="ZERO METAL FATIGUE"
                        title="HEALS BEFORE AFTERSHOCKS END"
                        statBadge="30% ENERGY -> HEAT"
                        accent="crimson"
                        width={680}
                        revealStartFrame={2}
                      >
                        Pure lead reforms its sheared crystal lattice at room temperature, restoring full strength automatically.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_shake_table_v",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep35/plate_shake_table.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="M9.0 PROVEN"
                      value="-75% FORCE"
                      sublabel="READY FOR 1,000+ AFTERSHOCKS IN A ROW"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b4_lead_splitflap_v",
                startFrame: g3[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PURE LEAD DAMPING"
                    headline="30% QUAKE ENERGY BURNED AS HEAT"
                    drawingNumber="S1-06B"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                        style={{ width: 560, height: 350, objectFit: "contain", filter: "drop-shadow(0 16px 28px rgba(4,12,26,0.55))" }}
                      />
                      <BlueprintSplitFlap
                        label="LEAD CORE RECRYSTALLIZATION TEMP"
                        fromValue="10 MPa"
                        toValue="20°C HEAL"
                        flipFrame={4}
                        flipDuration={16}
                        width={640}
                        fontSize={58}
                        accent="brass"
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Seamless Logical Loop — Non-Bare Cutout Visual Finale */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_surgical_stagger_v",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep35/broll_v01_surgical_tools_v.mp4"
                    imageSrc="media/ep35/broll_v01_surgical_tools_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="STEEL + RUBBER + LEAD"
                      value="1,000× RATIO"
                      sublabel="THREE SIMPLE MATERIALS · ONE UNBREAKABLE PAD"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b5_loop_cutout_v",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE STRUCTURAL PARADOX"
                    headline="ELASTOMER + 24 STEEL SHIMS + PURE LEAD"
                    drawingNumber="S1-07"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep35/cutout_lrb_bearing.png")}
                        style={{ width: 620, height: 400, objectFit: "contain", filter: "drop-shadow(0 18px 32px rgba(4,12,26,0.6))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="SEISMIC DECOUPLING"
                        title="500 t HELD WITHOUT SPLITTING"
                        statBadge="SELF-HEALING CORE"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Bonded steel shims and room-temperature recrystallizing lead turn soft rubber into M9.0 armor.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b5_basement_loop_v",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep35/plate_seismic_basement.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="REWATCH SEAM"
                      value="500 t / PAD"
                      sublabel="24 HIDDEN STEEL SHIMS STOP COLLAPSE"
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
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
