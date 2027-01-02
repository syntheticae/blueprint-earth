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
import { AirBubblerHeelingHullCad3D, IcebreakerSpoonBowCad3D } from "./Ep42Cad3D";
import { HeelingTankTorqueSim, IceFlexureVsWedgeSim } from "./Ep42Sims";

const TRANS = 10;

export const Ep42Short1Vertical: React.FC = () => {
  const short = getEp42Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 2+3+3+3+3 = 14 shots (ALL 1.8s-3.1s <= 3.6s ceiling!)
  const g0 = buildShotGrid(seqDur[0] ?? 160, 2);
  const g1 = buildShotGrid(seqDur[1] ?? 240, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 220, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 240, 3);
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
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, (seqDur[0] ?? 160) - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, (seqDur[0] ?? 160) + (seqDur[1] ?? 240) - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 0-2s Anti-Swipe Paradox Hook — Never Slice Ice */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 160}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep42/broll_v01_v.mp4"
                    imageSrc="media/ep42/broll_v01_v_poster.jpg"
                    eyebrow="30,000-TON POLAR ICEBREAKER"
                    headline={"CLIMB\u00A0NOT\u00A0CUT."}
                    forceLabel=""
                    targetX={420}
                    targetY={860}
                    counterFrom="6.0 MPa"
                    counterTo="0.7 MPa"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 860" style={{ width: "74%", height: "78%", marginRight: "auto", marginLeft: 28 }}>
                        <rect x={24} y={92} width={664} height={74} rx={10} fill="#D91E36" />
                        <text x={356} y={140} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          SHARP BOW JAMS AT 6.0 MPa
                        </text>
                        <rect x={24} y={190} width={664} height={410} rx={12} fill="#0A1A32" stroke="#38BDF8" strokeWidth={4.5} />
                        <text x={356} y={258} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#F5C84B">
                          20° BLUNT SPOON BOW
                        </text>
                        <text x={356} y={310} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={25} fontWeight={700} fill="#FFFFFF">
                          ZERO BLADES · PURE GRAVITY
                        </text>
                        {/* Miniature 20° Spoon-Bow Climbing Schematic */}
                        <rect x={58} y={348} width={596} height={176} rx={10} fill="#0F2D59" stroke="#38BDF8" strokeWidth={2.5} />
                        <rect x={76} y={454} width={560} height={36} rx={4} fill="#BAE6FD" fillOpacity={0.35} stroke="#BAE6FD" strokeWidth={2.5} />
                        <path d="M126,382 L374,382 C442,382 486,436 520,456 L218,456 C166,456 126,426 126,382 Z" fill="#D91E36" stroke="#FFFFFF" strokeWidth={3} />
                        <path d="M466,454 L490,486 L510,468 L532,494" fill="none" stroke="#F5C84B" strokeWidth={4.5} strokeLinecap="round" />
                        <text x={286} y={432} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={800} fill="#FFFFFF">
                          30,000 t HULL
                        </text>
                        <text x={556} y={436} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={21} fontWeight={800} fill="#F5C84B">
                          0.7 MPa SNAP
                        </text>
                        <text x={356} y={570} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#7DD3FC">
                          SNAPS 3 m ICE 8x EASIER
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_spoon_cad_v",
                startFrame: g0[1],
                render: () => <IcebreakerSpoonBowCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Sharp Bow Wedge Failure (6.0 MPa Concrete Lock) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_wedge_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SHARP V-BOW TRAP"
                    headline="6.0 MPa LIKE CONCRETE"
                    drawingNumber="S1-01"
                    tone="obsidian-lab"
                    vertical
                  >
                    <IceFlexureVsWedgeSim mode="wedge_lock" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_ship_bow_v",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_v02_v.mp4"
                    imageSrc="media/ep42/broll_v02_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="EDGE-ON CRUSHING"
                      value="6.0 MPa"
                      sublabel="NARROW WEDGE LOCKS TIGHT"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b2_wedge_card_v",
                startFrame: g1[2],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="BENCH-VISE CLAMP"
                    headline="THRUST LOCKS BOTH CHEEKS"
                    drawingNumber="S1-02"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "78%", marginRight: "auto", marginLeft: 12 }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 420, height: 300, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="RAZOR BOW FAILURE"
                        title="WEDGES DEAD SOLID IN ICE"
                        statBadge="STALLED"
                        accent="crimson"
                        debunked
                        width={580}
                        revealStartFrame={2}
                      >
                        Pushing ice sideways builds concrete-grade clamping pressure until even full reverse cannot yank the bow free.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Downward Bending — 0.7 MPa (8x Weaker) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_flexure_sim_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ROTATE LOAD 90°"
                    headline="BEND DOWN -> 8x WEAKER"
                    drawingNumber="S1-03"
                    tone="obsidian-lab"
                    vertical
                  >
                    <IceFlexureVsWedgeSim mode="spoon_flexure" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_ratio_flap_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SEA ICE BENDING FLAW"
                    headline="6.0 MPa -> 0.7 MPa SNAP"
                    drawingNumber="S1-04"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "80%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 420, height: 300, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="BREAKING STRESS"
                        fromValue="6.0 MPa"
                        toValue="0.7 MPa"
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
                id: "s1_b3_iceberg_v",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_v03_v.mp4"
                    imageSrc="media/ep42/broll_v03_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="UNDERSIDE TENSION"
                      value="8x WEAKER"
                      sublabel="BRINE POCKETS UNZIP CLEANLY"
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

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 20° Blunt Spoon Bow Slides Up On Top */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_spoon_cad_v",
                startFrame: g3[0],
                render: () => <IcebreakerSpoonBowCad3D vertical />,
              },
              {
                id: "s1_b4_angle_flap_v",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GRAVITY DOES THE WORK"
                    headline="20° SPOON CLIMBS ON TOP"
                    drawingNumber="S1-05"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, width: "78%", marginRight: "auto", marginLeft: 12 }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 540, height: 380, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="BOW STEM SLOPE"
                        fromValue="75°"
                        toValue="20°"
                        flipFrame={2}
                        accent="brass"
                        width={540}
                        fontSize={68}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_ice_water_reuse_v",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_v01_v.mp4"
                    imageSrc="media/ep42/broll_v01_v_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="PURE SHIP WEIGHT"
                      value="30,000 t"
                      sublabel="GRAVITY SNAPS SLAB FROM BELOW"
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

        {/* BEAT 05: Heeling Tanks Rock Port-to-Starboard + Seamless Loop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_heeling_sim_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SIDE-CLAMP ESCAPE"
                    headline="1,000 t PUMPS ROCK ±7°"
                    drawingNumber="S1-06"
                    tone="obsidian-lab"
                    vertical
                  >
                    <HeelingTankTorqueSim vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b5_bubbler_cad_v",
                startFrame: g4[1],
                render: () => <AirBubblerHeelingHullCad3D vertical />,
              },
              {
                id: "s1_b5_loop_card_v",
                startFrame: g4[2],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WEIGHT INTO A LEVER"
                    headline="ZERO BLADES NEEDED"
                    drawingNumber="S1-07"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "78%", marginRight: "auto", marginLeft: 12 }}>
                      <Img
                        src={staticFile("media/ep42/cutout_heeling_bubbler.png")}
                        style={{ width: 420, height: 320, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="PURE GRAVITY PHYSICS"
                        title="CLIMB · BEND · ROCK FREE"
                        statBadge="20° SPOON"
                        accent="brass"
                        width={580}
                        revealStartFrame={2}
                      >
                        Turning 30,000 tons of ship weight into a vertical bending lever shatters three-meter sheets without a single blade.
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
