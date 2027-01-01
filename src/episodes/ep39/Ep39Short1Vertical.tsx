import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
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
import { buildShotGrid, getEp39Short } from "./ep39Data";
import { ChernobylArchCutawayCad3D, ChernobylPtfeSkidCad3D } from "./Ep39Cad3D";
import { ChernobylTeflonSkidSim } from "./Ep39Sims";

const TRANS = 10;

export const Ep39Short1Vertical: React.FC = () => {
  const short = getEp39Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 native beats (11.23s, 6.67s, 9.90s, 8.77s) -> 4+3+4+3 = 14 shots, ALL <= 2.95s <= 3.6s!
  // 100% 1080x1920 vertical B-roll (broll_v1 6.50s, broll_v2 5.00s) + staggered 2nd reuse!
  const g0 = buildShotGrid(seqDur[0] ?? 337, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 200, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 297, 4);
  const g3 = buildShotGrid(seqDur[3] ?? 263, 3);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, (seqDur[0] ?? 337) - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, (seqDur[0] ?? 337) + (seqDur[1] ?? 200) - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (11.2s): Paradox Hook — 4 shots (~2.81s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 337}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep39/broll_v1.mp4"
                    imageSrc="media/ep39/broll_v1_poster.jpg"
                    eyebrow="CHERNOBYL · NOV 2016"
                    headline={"36,000\u00A0TONS ON\u00A0TEFLON."}
                    forceLabel=""
                    targetX={420}
                    targetY={860}
                    counterFrom="25,200 t"
                    counterTo="1,440 t"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "78%", height: "78%", marginRight: "auto", marginLeft: 44 }}>
                        <rect x={36} y={108} width={648} height={74} rx={10} fill="#D91E36" />
                        <text x={360} y={156} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          STEEL RAILS SNAP AT 36,000 t
                        </text>
                        <rect x={36} y={214} width={648} height={240} rx={12} fill="#0A1A32" stroke="#38BDF8" strokeWidth={4.5} />
                        <text x={360} y={295} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#F5C84B">
                          SLID 327 m ON TEFLON
                        </text>
                        <text x={360} y={362} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={26} fontWeight={700} fill="#FFFFFF">
                          ZERO WHEELS · 116 PTFE SHOES
                        </text>
                        <text x={360} y={418} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#7DD3FC">
                          224 SYNCED HYDRAULIC JACKS
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_dosimeter_broll_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_v2.mp4"
                    imageSrc="media/ep39/broll_v2_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="UNIT 4 RADIATION"
                      value="TOO HOT"
                      sublabel="COULDN'T BUILD DIRECTLY ABOVE THE RUIN"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_arch_cad_v",
                startFrame: g0[2],
                render: () => <ChernobylArchCutawayCad3D vertical focus="arch" />,
              },
              {
                id: "s1_b1_offsite_card_v",
                startFrame: g0[3],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="OFF-SITE ASSEMBLY"
                    headline="BUILT 327 m WEST IN CLEAN DIRT"
                    drawingNumber="S1-01"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_nsc_arch.png")}
                        style={{ width: 640, height: 390, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.65))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="HEAVIEST LAND MOVE"
                        title="36,000-TON STEEL ARCH"
                        statBadge="327 m PUSH"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        Assembled safely three football fields away, then pushed intact over Reactor 4.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (6.7s): Naive Bare Steel Failure — 3 shots (~2.22s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 200}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_drag_flap_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BARE STEEL ON STEEL · μ = 0.70"
                    headline="25,200 TONS OF SIDEWAYS SHOVE"
                    drawingNumber="S1-02"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "86%", marginRight: "auto" }}>
                      <BlueprintSplitFlap
                        label="BARE STEEL DRAG"
                        fromValue="00,000 t"
                        toValue="25,200 t"
                        flipFrame={2}
                        accent="crimson"
                        width={560}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="CATASTROPHIC SHEAR"
                        title="RIPS CONCRETE TRACKS OUT"
                        statBadge="SEIZES RAIL"
                        accent="crimson"
                        debunked
                        width={660}
                        revealStartFrame={3}
                      >
                        Dragging bare steel under 36,000 tons cold-welds plates and shears foundation beams clean out of the ground.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_teflon_sim_v",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STEEL SEIZURE vs PTFE TEFLON"
                    headline="17.5x FRICTION COLLAPSE"
                    drawingNumber="S1-03"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ width: 810, height: 810, marginRight: "auto" }}>
                      <ChernobylTeflonSkidSim vertical mode="friction" />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_arch_broll_v2",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_v1.mp4"
                    imageSrc="media/ep39/broll_v1_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE MATERIAL SWAP"
                      value="PURE PTFE"
                      sublabel="FRYING-PAN POLYMER ON MIRROR STAINLESS"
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

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (9.9s): PTFE Teflon Mechanism — 4 shots (~2.48s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 297}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_ptfe_cad_v",
                startFrame: g2[0],
                render: () => <ChernobylPtfeSkidCad3D vertical />,
              },
              {
                id: "s1_b3_drag_drop_flap_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PTFE ON MIRROR STAINLESS"
                    headline="FRICTION DROPS NEARLY 18-FOLD"
                    drawingNumber="S1-04"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "86%", marginRight: "auto" }}>
                      <BlueprintSplitFlap
                        label="REQUIRED PUSH FORCE"
                        fromValue="25,200 t"
                        toValue="1,440 t"
                        flipFrame={3}
                        accent="brass"
                        width={580}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="23,760 TONS SAVED"
                        title="μ DROPS FROM 0.70 TO 0.04"
                        statBadge="116 SHOES"
                        accent="brass"
                        width={660}
                        revealStartFrame={3}
                      >
                        Lubricated white PTFE pads glide smoother as vertical contact pressure climbs.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_sim_glide_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LIVE SLIDING SIMULATION"
                    headline="1,440 TONS MOVES 36,000 TONS"
                    drawingNumber="S1-05"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ width: 810, height: 810, marginRight: "auto" }}>
                      <ChernobylTeflonSkidSim vertical mode="friction" />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_dosimeter_v2",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_v3.mp4"
                    imageSrc="media/ep39/broll_v3_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="EXCLUSION ZONE · PRYPIAT"
                      value="327 m SLIDE"
                      sublabel="REMOTE PUSH KEPT CREWS SAFE FROM FALLOUT"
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

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (8.8s): Payoff & Related Video Pointer — 3 shots (~2.92s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 263}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_jacks_card_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NOVEMBER 14–29, 2016"
                    headline="WALKED 327 METERS IN 60 cm STEPS"
                    drawingNumber="S1-06"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_ptfe_skid.png")}
                        style={{ width: 640, height: 390, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="INCHWORM HYDRAULICS"
                        title="224 LASER-SYNCED JACKS"
                        statBadge="327 METERS"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        33 hours of active pushing moved Earth's heaviest movable land structure cleanly over Unit 4.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b4_arch_cutout_v2",
                startFrame: g3[1],
                render: () => <ChernobylArchCutawayCad3D vertical focus="cranes" />,
              },
              {
                id: "s1_b4_related_pointer_v",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_v1.mp4"
                    imageSrc="media/ep39/broll_v1_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="FULL BREAKDOWN"
                      value="LINKED BELOW"
                      sublabel="HOW UNPAINTED STEEL SURVIVES 100 YEARS"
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
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
