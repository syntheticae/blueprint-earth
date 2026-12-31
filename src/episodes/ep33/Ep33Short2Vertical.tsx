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
import { SubstationGroundGridCad3D } from "./Ep33Cad3D";
import { CopperGridGraniteSim } from "./Ep33Sims";

const TRANS = 10;

export const Ep33Short2Vertical: React.FC = () => {
  const short = getEp33Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+4+6+4+4 = 22 shots (ALL <= 2.80s <= 3.6s; 100% native 1080x1920 portrait B-roll; 0 adjacent clip repeats)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 6);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 4);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/metal_clank.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — 15 cm Sharp Rock Stops 10,000 V Shocks */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep33/broll_v04_gravel_crusher_v.mp4"
                    imageSrc="media/ep33/broll_v04_gravel_crusher_v_poster.jpg"
                    eyebrow="IEEE STD 80 · 500 kV SUBSTATIONS"
                    headline="15 cm OF ROCK STOPS 10,000 V."
                    forceLabel=""
                    targetX={400}
                    targetY={900}
                    counterFrom="100 Ω·m"
                    counterTo="3,000 Ω·m"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "74%", height: "74%", marginRight: "auto", marginLeft: 56 }}>
                        <rect x={28} y={145} width={316} height={240} rx={8} fill="rgba(217,30,54,0.46)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={186} y={248} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
                          WET CLAY
                        </text>
                        <text x={186} y={304} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">
                          100 Ω·m · CONDUCTS
                        </text>
                        <line x1={374} y1={120} x2={374} y2={406} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />
                        <rect x={402} y={145} width={318} height={240} rx={16} fill="rgba(20,86,166,0.9)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={561} y={248} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          GRANITE
                        </text>
                        <text x={561} y={304} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">
                          3,000 Ω·m · 30× SAFE
                        </text>
                        <text x={374} y={482} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.brass}>
                          +13,000 Ω UNDER YOUR BOOTS
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_eng_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v06_substation_eng_v.mp4"
                    imageSrc="media/ep33/broll_v06_substation_eng_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SUBSTATION FLOOR"
                      value="15 cm ROCK"
                      sublabel="STANDS BETWEEN BOOTS AND 10,000 V STEEL"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b1_boot_cutout_v",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="IEEE STD 80 ARMOR" headline="WASHED ANGULAR GRANITE UNDERFOOT" drawingNumber="BPE-33-S2A" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 26, width: 740, marginRight: "auto" }}>
                      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
                        <Img src={staticFile("media/ep33/cutout_granite_boot.png")} style={{ width: 320, height: 270, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      </div>
                      <BlueprintSplitFlap label="GRAVEL DEPTH SPEC" fromValue="0 cm" toValue="15 cm" accent="brass" flipFrame={4} width={720} fontSize={54} />
                      <BlueprintSpecCard eyebrow="CLEAN QUARRY AGGREGATE" title="3,000 Ω·m BED" statBadge="ZERO CLAY FINES" accent="brass" width={720} staggerFrames={0}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.4, color: V10_COLORS.line }}>
                          Sharp 2–4 cm granite chunks lock air pockets underfoot so rainwater drains straight past your soles.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b1_conveyor_v",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v05_gravel_conveyor_v.mp4"
                    imageSrc="media/ep33/broll_v05_gravel_conveyor_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Myth — Not For Weeds or Muddy Puddles */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_versus_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintCompareBeat eyebrow="THE BIG MISCONCEPTION" headline="WEED CONTROL vs SHOCK INSULATION" drawingNumber="BPE-33-S2B" vertical>
                    <BlueprintSpecCard
                      eyebrow="WHAT DRIVERS THINK"
                      title="BLOCKS WEEDS"
                      statBadge="MYTH"
                      debunked
                      accent="crimson"
                      width={730}
                      revealStartFrame={0}
                    >
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.42, color: V10_COLORS.line }}>
                        Most people assume yards pour sharp gray stone just to keep grass away from steel.
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="IEEE STD 80 REALITY"
                      title="+13,000 Ω SHIELD"
                      statBadge="30× RESISTIVE"
                      accent="brass"
                      width={730}
                      revealStartFrame={5}
                    >
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.42, color: V10_COLORS.line }}>
                        Washed granite drains rain fast and wires huge insulation directly under your soles.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b2_crusher_v2",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v04_gravel_crusher_v.mp4"
                    imageSrc="media/ep33/broll_v04_gravel_crusher_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO FINE SILT"
                      value="WASHED ROCK"
                      sublabel="CLEAN ANGULAR STONES NEVER PACK FLAT"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_cad_mesh_v",
                startFrame: g1[2],
                render: () => <SubstationGroundGridCad3D vertical focus="copper_mesh" />,
              },
              {
                id: "s2_b2_eng_v2",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v06_substation_eng_v.mp4"
                    imageSrc="media/ep33/broll_v06_substation_eng_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.5}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Physics — Copper Mesh Lifts Ground, Granite Drains Rainwater (6 shots -> 2.80s <= 3.6s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_grid_sim_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="BURIED COPPER MESH" headline="YARD SURGES TO 10,000 V DURING FAULTS" drawingNumber="BPE-33-S2C" vertical>
                    <CopperGridGraniteSim mode="grid" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_conveyor_v2",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v05_gravel_conveyor_v.mp4"
                    imageSrc="media/ep33/broll_v05_gravel_conveyor_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="OPEN AIR POCKETS"
                      value="FAST DRAIN"
                      sublabel="RAINWATER DROPS THROUGH VOIDS IN SECONDS"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={75}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_weld_cutout_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="BENEATH THE ROCK" headline="EXOTHERMIC 4/0 COPPER MESH BELOW" drawingNumber="BPE-33-S2D" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 26, width: 740, marginRight: "auto" }}>
                      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
                        <Img src={staticFile("media/ep33/cutout_copper_weld.png")} style={{ width: 320, height: 260, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      </div>
                      <BlueprintSplitFlap label="GRID EARTH RESISTANCE" fromValue="30.0 Ω" toValue="0.5 Ω" accent="brass" flipFrame={4} width={720} fontSize={54} />
                      <BlueprintSpecCard eyebrow="2,500°C THERMITE WELD" title="EQUIPOTENTIAL RAFT" statBadge="20 kA → 10 kV" accent="brass" width={720} staggerFrames={0}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.4, color: V10_COLORS.line }}>
                          Buried 4/0 bare copper cables lift the entire yard evenly during faults before granite insulates boots above.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_crusher_v3",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v04_gravel_crusher_v.mp4"
                    imageSrc="media/ep33/broll_v04_gravel_crusher_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={2.4}
                  />
                ),
              },
              {
                id: "s2_b3_cad_mesh_v2",
                startFrame: g2[4],
                render: () => <SubstationGroundGridCad3D vertical focus="copper_mesh" />,
              },
              {
                id: "s2_b3_eng_v2b",
                startFrame: g2[5],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v06_substation_eng_v.mp4"
                    imageSrc="media/ep33/broll_v06_substation_eng_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="DAMP CLAY VS ROCK"
                      value="3,000 Ω·m"
                      sublabel="DRAINED GRANITE RESISTS FAULT VOLTAGE"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={75}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Math — 30× More Resistive = +13,000 Ω Under Your Soles */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_granite_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="SERIES CIRCUIT ARMOR" headline="+13,000 Ω ROCK + 1,000 Ω BODY = 14 kΩ" drawingNumber="BPE-33-S2E" vertical>
                    <CopperGridGraniteSim mode="granite" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_eng_v3",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v06_substation_eng_v.mp4"
                    imageSrc="media/ep33/broll_v06_substation_eng_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="RESISTIVITY JUMP"
                      value="30× HIGHER"
                      sublabel="DRAINED GRANITE BEATS WET CLAY"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_ohms_flap_v",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="PROTECTIVE BOOT SERIES" headline="14× HIGHER SURVIVABLE STEP VOLTAGE" drawingNumber="BPE-33-S2F" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 26, width: 740, marginRight: "auto" }}>
                      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
                        <Img src={staticFile("media/ep33/cutout_granite_boot.png")} style={{ width: 320, height: 270, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      </div>
                      <BlueprintSplitFlap label="STEP CIRCUIT RESISTANCE" fromValue="1,000 Ω" toValue="14,000 Ω" accent="brass" flipFrame={4} width={720} fontSize={54} />
                      <BlueprintSpecCard eyebrow="SERIES DIVIDER CIRCUIT" title="+13,000 Ω FOOTING" statBadge="14× SAFER STEP" accent="brass" width={720} staggerFrames={0}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.4, color: V10_COLORS.line }}>
                          15 cm of washed granite adds 13 kΩ in series with your 1 kΩ body, absorbing 93% of fault voltage.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_conveyor_v3",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v05_gravel_conveyor_v.mp4"
                    imageSrc="media/ep33/broll_v05_gravel_conveyor_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={2.4}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Seamless Loop Out */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_cad_final_v",
                startFrame: g4[0],
                render: () => <SubstationGroundGridCad3D vertical focus="copper_mesh" />,
              },
              {
                id: "s2_b5_survivable_flap_v",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat eyebrow="SILENT SUBSTATION SHIELD" headline="FATAL SURGE -> SURVIVABLE JOLT" drawingNumber="BPE-33-S2G" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 26, width: 740, marginRight: "auto" }}>
                      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
                        <Img src={staticFile("media/ep33/cutout_granite_boot.png")} style={{ width: 320, height: 270, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,11,21,0.52))" }} />
                      </div>
                      <BlueprintSplitFlap label="SAFE STEP MARGIN" fromValue="1× MUD" toValue="14× ROCK" accent="brass" flipFrame={4} width={720} fontSize={54} />
                      <BlueprintSpecCard eyebrow="IEEE STD 80 ARMOR" title="WHY GRAVEL SAVES LIVES" statBadge="13,000 Ω SHIELD" accent="brass" width={720} staggerFrames={0}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.4, color: V10_COLORS.line }}>
                          Clean angular granite stands between workers' boots and ten-thousand-volt steel during grid faults.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b5_eng_v4",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v06_substation_eng_v.mp4"
                    imageSrc="media/ep33/broll_v06_substation_eng_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={0.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="REMEMBER WHY"
                      value="13,000 Ω"
                      sublabel="JAGGED STONES INSULATE EVERY FOOTSTEP"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={80}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b5_loop_crusher_v",
                startFrame: g4[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_v04_gravel_crusher_v.mp4"
                    imageSrc="media/ep33/broll_v04_gravel_crusher_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={0.5}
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
