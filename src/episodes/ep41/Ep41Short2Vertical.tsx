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
import { buildShotGrid, getEp41Short } from "./ep41Data";
import { BrassRegulatorCutawayCad3D, CityGasRegulatorCad3D } from "./Ep41Cad3D";
import { JouleThomsonFreezeSim } from "./Ep41Sims";

const TRANS = 10;

export const Ep41Short2Vertical: React.FC = () => {
  const short = getEp41Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 2+3+3+3+3 = 14 shots (ALL 1.8s-2.9s <= 3.6s!)
  const g0 = buildShotGrid(seqDur[0] ?? 120, 2);
  const g1 = buildShotGrid(seqDur[1] ?? 240, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 240, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 220, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 240, 3);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, (seqDur[0] ?? 120) - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, (seqDur[0] ?? 120) + (seqDur[1] ?? 240) - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 0-2s Anti-Swipe Ice Failure Hook */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 120}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_ice_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep41/broll_24_v.mp4"
                    imageSrc="media/ep41/broll_24_v_poster.jpg"
                    eyebrow="UNDERWATER FREEZE PARADOX"
                    headline={"ICE\u00A0AT\u00A0+5\u00A0°C."}
                    forceLabel=""
                    targetX={420}
                    targetY={860}
                    counterFrom="+5 °C"
                    counterTo="-40 °C"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "78%", height: "78%", marginRight: "auto", marginLeft: 44 }}>
                        <rect x={36} y={108} width={648} height={74} rx={10} fill="#D91E36" />
                        <text x={360} y={156} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          JOULE-THOMSON -45 °C DROP
                        </text>
                        <rect x={36} y={214} width={648} height={240} rx={12} fill="#0A1A32" stroke="#38BDF8" strokeWidth={4.5} />
                        <text x={360} y={295} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#F5C84B">
                          -40 °C INSIDE BRASS
                        </text>
                        <text x={360} y={362} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={26} fontWeight={700} fill="#FFFFFF">
                          ICE WEDGES VALVE WIDE OPEN
                        </text>
                        <text x={360} y={418} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#7DD3FC">
                          DRAINS TANK IN &lt; 3 min
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_stage1_cad_v",
                startFrame: g0[1],
                render: () => <BrassRegulatorCutawayCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 200 -> 10 bar Expansion Steals Heat */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_jt_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="200 bar -> 10 bar THROAT"
                    headline="EXPANDING AIR STEALS HEAT"
                    drawingNumber="S2-01"
                    tone="obsidian-lab"
                    vertical
                  >
                    <JouleThomsonFreezeSim mode="freeze_lock" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_diver_broll_v",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_22_v.mp4"
                    imageSrc="media/ep41/broll_22_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="3 mm BRASS THROAT"
                      value="190 bar DROP"
                      sublabel="DECOMPRESSION FLASH-CHILLS METAL"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_brass_cutaway_v",
                startFrame: g1[2],
                render: () => <BrassRegulatorCutawayCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: -45 °C Chill Plunges Brass to -40 °C */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_temp_flap_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="JOULE-THOMSON CHILL"
                    headline="+5 °C LAKE -> -40 °C VALVE"
                    drawingNumber="S2-02"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                        style={{ width: 340, height: 340, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="THROAT TEMPERATURE"
                        fromValue="+05 °C"
                        toValue="-40 °C"
                        flipFrame={2}
                        accent="crimson"
                        width={540}
                        fontSize={62}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_frost_reuse_v",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_24_v.mp4"
                    imageSrc="media/ep41/broll_24_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="INSTANT CRYSTALLIZATION"
                      value="-40 °C"
                      sublabel="LIQUID LAKE TURNS BRASS TO ICE"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_freeze_sim_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="0.25 °C/bar EXPANSION DROP"
                    headline="ICE WEDGES POPPET OPEN"
                    drawingNumber="S2-03"
                    tone="obsidian-lab"
                    vertical
                  >
                    <JouleThomsonFreezeSim mode="freeze_lock" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Runaway Free-Flow Drains Tank in Minutes */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_freeflow_card_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="RUNAWAY FREE-FLOW"
                    headline="JAMMED PIN VENTS FULL TANK"
                    drawingNumber="S2-04"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "78%", marginRight: "auto", marginLeft: 12 }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/scuba_tank.png")}
                        style={{ width: 220, height: 390, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="ICE-LOCK HAZARD"
                        title="DUMPS 200 bar IN < 3 min"
                        statBadge="FREE-FLOW"
                        accent="crimson"
                        debunked
                        width={580}
                        revealStartFrame={2}
                      >
                        Hard ice wedges the brass pin wide open, turning gentle breaths into a roaring unstoppable blast.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b4_silicone_sim_v",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COLD-WATER ENGINEERING FIX"
                    headline="NON-FREEZING SILICONE OIL"
                    drawingNumber="S2-05"
                    tone="cyanotype"
                    vertical
                  >
                    <JouleThomsonFreezeSim mode="silicone_seal" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_diver_safe_v",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_22_v.mp4"
                    imageSrc="media/ep41/broll_22_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Silicone Seal + Option 1A Related Video Pointer */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_seal_sim_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SEALED SECONDARY DIAPHRAGM"
                    headline="ZERO WATER TOUCHES THE SPRING"
                    drawingNumber="S2-06"
                    tone="obsidian-lab"
                    vertical
                  >
                    <JouleThomsonFreezeSim mode="silicone_seal" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b5_gas_cad_v",
                startFrame: g4[1],
                render: () => <CityGasRegulatorCad3D vertical />,
              },
              {
                id: "s2_b5_related_card_v",
                startFrame: g4[2],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="FULL ENGINEERING BREAKDOWN"
                    headline="CUTAWAY & 2018 GAS DISASTER"
                    drawingNumber="S2-07"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/city_gas_reg.png")}
                        style={{ width: 380, height: 360, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="LINKED RIGHT BELOW"
                        title="HOW ONE BLIND VALVE LIT 60+ HOMES"
                        statBadge="WATCH FULL"
                        accent="brass"
                        width={660}
                        revealStartFrame={2}
                      >
                        See the complete brass cutaway and how one severed copper tube triggered 12x pressure across three towns.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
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
