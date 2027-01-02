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
import { buildShotGrid, getEp42Short } from "./ep42Data";
import { AzipodIceMillingCad3D, IcebreakerSpoonBowCad3D } from "./Ep42Cad3D";
import { DoubleActingAzipodSim } from "./Ep42Sims";

const TRANS = 10;

export const Ep42Short2Vertical: React.FC = () => {
  const short = getEp42Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 2+3+3+3+3 = 14 shots (ALL 1.8s-3.1s <= 3.6s ceiling!)
  const g0 = buildShotGrid(seqDur[0] ?? 150, 2);
  const g1 = buildShotGrid(seqDur[1] ?? 220, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 220, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 250, 3);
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
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, (seqDur[0] ?? 150) - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, (seqDur[0] ?? 150) + (seqDur[1] ?? 220) - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 0-2s Anti-Swipe Paradox Hook — 299 m Tanker Drives Backwards */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 150}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_das_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep42/broll_v02_v.mp4"
                    imageSrc="media/ep42/broll_v02_v_poster.jpg"
                    eyebrow="299 m ARCTIC LNG TANKER"
                    headline={"FASTER\u00A0BACKWARDS."}
                    forceLabel=""
                    targetX={420}
                    targetY={860}
                    counterFrom="2.5 kn"
                    counterTo="7.2 kn"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 860" style={{ width: "74%", height: "78%", marginRight: "auto", marginLeft: 28 }}>
                        <rect x={24} y={92} width={664} height={74} rx={10} fill="#D91E36" />
                        <text x={356} y={140} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          BOW-FIRST: STALLS AT 2.5 kn
                        </text>
                        <rect x={24} y={190} width={664} height={410} rx={12} fill="#0A1A32" stroke="#38BDF8" strokeWidth={4.5} />
                        <text x={356} y={258} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#F5C84B">
                          SPIN 180° STERN-FIRST
                        </text>
                        <text x={356} y={310} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={25} fontWeight={700} fill="#FFFFFF">
                          SURGES TO 7.2 kn IN 1.5 m ICE
                        </text>
                        {/* Miniature Stern-First Double-Acting Hull Schematic */}
                        <rect x={58} y={348} width={596} height={176} rx={10} fill="#0F2D59" stroke="#38BDF8" strokeWidth={2.5} />
                        <path d="M128,412 L470,412 L542,456 L176,456 C144,456 128,434 128,412 Z" fill="#1A67B8" stroke="#FFFFFF" strokeWidth={3} />
                        <circle cx={496} cy={476} r={22} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={3} />
                        <line x1={526} y1={476} x2={610} y2={476} stroke="#38BDF8" strokeWidth={5} strokeDasharray="10 8" />
                        <text x={294} y={442} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={21} fontWeight={800} fill="#FFFFFF">
                          299 m ARC7 HULL
                        </text>
                        <text x={552} y={418} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={21} fontWeight={800} fill="#F5C84B">
                          3x FASTER
                        </text>
                        <text x={356} y={570} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#7DD3FC">
                          45 MW ABB AZIPOD MILLING
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_azipod_cad_v",
                startFrame: g0[1],
                render: () => <AzipodIceMillingCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Spoon Bow Open-Ocean Wave Slamming Tradeoff */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_spoon_cad_v",
                startFrame: g1[0],
                render: () => <IcebreakerSpoonBowCad3D vertical />,
              },
              {
                id: "s2_b2_tradeoff_card_v",
                startFrame: g1[1],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="OPEN-OCEAN PENALTY"
                    headline="SPOON BOWS SLAM HARD"
                    drawingNumber="S2-01"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "78%", marginRight: "auto", marginLeft: 12 }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 420, height: 300, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="9 MONTHS ICE-FREE"
                        title="BURNS EXTRA FUEL IN WAVES"
                        statBadge="SLAM DRAG"
                        accent="crimson"
                        debunked
                        width={580}
                        revealStartFrame={2}
                      >
                        A flat polar spoon bow pounds heavily against open-ocean swells and wastes fuel across long summer routes.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b2_ice_water_v",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_v01_v.mp4"
                    imageSrc="media/ep42/broll_v01_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE TWO-WORLD PROBLEM"
                      value="WAVES vs ICE"
                      sublabel="SLEEK BOW NEEDED FOR OPEN SEA"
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

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Finnish Double-Acting Ship Flip */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_das_sim_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DOUBLE-ACTING SHIP"
                    headline="SLEEK BOW · ICE STERN"
                    drawingNumber="S2-02"
                    tone="obsidian-lab"
                    vertical
                  >
                    <DoubleActingAzipodSim mode="bow_vs_stern" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_iceberg_v",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_v03_v.mp4"
                    imageSrc="media/ep42/broll_v03_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FINNISH REVERSAL"
                      value="180° SPIN"
                      sublabel="OPEN SEA AHEAD · PACK ICE ASTERN"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_das_card_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="BEST OF BOTH WORLDS"
                    headline="19.5 kn AHEAD · ICEBREAKER ASTERN"
                    drawingNumber="S2-03"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "78%", marginRight: "auto", marginLeft: 12 }}>
                      <Img
                        src={staticFile("media/ep42/cutout_azipod_thruster.png")}
                        style={{ width: 340, height: 340, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="AKER ARCTIC ARCHITECTURE"
                        title="STERN SCULPTED TO BREAK PACK ICE"
                        statBadge="299 m HULL"
                        accent="brass"
                        width={580}
                        revealStartFrame={2}
                      >
                        Cruises efficiently bow-first through waves, then spins around when winter pack ice closes across the Arctic.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 2017 Arctic Trial Proof — 2.5 kn Bow-First vs 7.2 kn Backwards */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 250}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_speed_flap_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="2017 KARA SEA TRIALS"
                    headline="NEARLY 3x FASTER IN REVERSE"
                    drawingNumber="S2-04"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "80%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_azipod_thruster.png")}
                        style={{ width: 340, height: 340, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="1.5 m ICE SPEED"
                        fromValue="2.5 kn"
                        toValue="7.2 kn"
                        flipFrame={2}
                        accent="brass"
                        width={540}
                        fontSize={62}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_das_sim_b_v",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="2.9x SPEED ADVANTAGE"
                    headline="FLUSHES & MILLS THE RIDGE"
                    drawingNumber="S2-05"
                    tone="obsidian-lab"
                    vertical
                  >
                    <DoubleActingAzipodSim mode="bow_vs_stern" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_bow_reuse_v",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_v02_v.mp4"
                    imageSrc="media/ep42/broll_v02_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="1.5 m SOLID PACK ICE"
                      value="7.2 kn"
                      sublabel="BEATS 2.5 kn BOW-FIRST CRAWL"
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

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: 3 Electric Azipods Mill Solid Ice + Option 1A Related Breakdown Pointer */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_azipod_cad_v",
                startFrame: g4[0],
                render: () => <AzipodIceMillingCad3D vertical />,
              },
              {
                id: "s2_b5_45mw_flap_v",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="3 × 15 MW ELECTRIC PODS"
                    headline="45 MW STAINLESS ICE MILL"
                    drawingNumber="S2-06"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "80%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_azipod_thruster.png")}
                        style={{ width: 340, height: 340, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="TOTAL POD THRUST"
                        fromValue="15 MW"
                        toValue="45 MW"
                        flipFrame={2}
                        accent="brass"
                        width={540}
                        fontSize={62}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b5_related_pointer_v",
                startFrame: g4[2],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="FULL BREAKDOWN BELOW"
                    headline="HOW SHIPS CRACK 3 m ICE"
                    drawingNumber="S2-07"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "78%", marginRight: "auto", marginLeft: 12 }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 420, height: 300, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="EP42 FULL ENGINEERING FILM"
                        title={"20° SPOON · AIR · -60\u00A0°C STEEL"}
                        statBadge="LINKED BELOW"
                        accent="brass"
                        width={580}
                        revealStartFrame={2}
                      >
                        Watch the complete polar icebreaker physics breakdown — from spoon-bow flexure to -60 °C Polar Class hulls.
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
