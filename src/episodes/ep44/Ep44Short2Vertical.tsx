import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  MultiAngleShotDirector,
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
import { BlueprintSpecCard, BlueprintVersusBeat } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import timelineRaw from "../../data/ep44_timeline.json";
import {
  EP44_SFX,
  buildShotGrid,
  createEp44TimelineHelpers,
} from "./ep44Data";
import { ConicalWheelsetAxleCad3D } from "./Ep44Cad3D";
import { HertzianContactPatchSim } from "./Ep44Sims";

const { getEp44Short } = createEp44TimelineHelpers(timelineRaw);
const TRANS = 10;

export const Ep44Short2Vertical: React.FC = () => {
  const short = getEp44Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 native beats -> 3+3+5+2 = 13 shots (ALL 2.5s-3.3s <= 3.6s strict vertical ceiling!)
  const g0 = buildShotGrid(seqDur[0] ?? 324, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 240, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 455, 5);
  const g3 = buildShotGrid(seqDur[3] ?? 166, 2);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting={EP44_SFX.snap}
        sceneFoleyCues={[
          { file: EP44_SFX.impact, startFrame: Math.max(0, (seqDur[0] ?? 324) - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: EP44_SFX.tick, startFrame: Math.max(0, (seqDur[0] ?? 324) + (seqDur[1] ?? 240) - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 0-2s Anti-Swipe Paradox Hook — Wet Leaves Stop a 10,000-Ton Train */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 324}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_leaves_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep44/broll_v03.mp4"
                    imageSrc={"media/ep44/broll_v03_poster.jpg"}
                    eyebrow={"10,000\u00A0t TRAIN · AUTUMN TRAP"}
                    headline={"STOPPED\u00A0BY\u00A0LEAVES."}
                    forceLabel=""
                    targetX={420}
                    targetY={860}
                    counterFrom="μ 0.30"
                    counterTo="μ 0.04"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 860" style={{ width: "74%", height: "78%", marginRight: "auto", marginLeft: 28 }}>
                        <rect x={24} y={92} width={664} height={74} rx={10} fill="#D91E36" />
                        <text x={356} y={140} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          {"15\u00A0t WHEEL ON < 1 DIME OF STEEL"}
                        </text>
                        <rect x={24} y={190} width={664} height={422} rx={12} fill="#0A1A32" stroke="#38BDF8" strokeWidth={4.5} />
                        <text x={356} y={252} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#F5C84B">
                          1.3 cm² HERTZ CONTACT PATCH
                        </text>
                        <text x={356} y={302} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#FFFFFF">
                          {"1,100\u00A0MPa BAKES LEAVES INTO GLAZE"}
                        </text>
                        {/* Clean Dime vs Contact Patch Schematic */}
                        <rect x={58} y={340} width={596} height={224} rx={10} fill="#0F2D59" stroke="#38BDF8" strokeWidth={2.5} />
                        <circle cx={245} cy={452} r={74} fill="rgba(186,230,253,0.16)" stroke="#BAE6FD" strokeWidth={3} strokeDasharray="8 6" />
                        <ellipse cx={245} cy={452} rx={56} ry={34} fill="rgba(217,30,54,0.78)" stroke="#FFFFFF" strokeWidth={2.5} />
                        <text x={245} y={459} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#FFFFFF">
                          {"1.3\u00A0cm²"}
                        </text>
                        <text x={495} y={430} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#F5C84B">
                          {"μ: 0.30 → 0.04"}
                        </text>
                        <text x={495} y={474} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#BAE6FD">
                          SLICKER THAN ICE
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_dime_sim_v",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HERTZ CONTACT MECHANICS"
                    headline="15 TONS SQUISHED SMALLER THAN A DIME"
                    drawingNumber="BPE-44-S2"
                    tone="obsidian-lab"
                    vertical
                    disableHeaderReveal
                  >
                    <div style={{ width: "80%", height: "100%", marginRight: "auto", marginLeft: 18 }}>
                      <HertzianContactPatchSim mode="dime_stress" vertical />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b1_train_broll_v",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_v01.mp4"
                    imageSrc={"media/ep44/broll_v01_poster.jpg"}
                    fieldStamp="1.3 cm² FOOTPRINT · 10× LOWER ROLLING DRAG"
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="TINY FOOTPRINT"
                      value="10× LESS DRAG"
                      sublabel="1 LOCOMOTIVE = 300+ SEMI-TRUCKS"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={95}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 10x Lower Drag vs Truck Tires */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_drag_versus_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="ROLLING RESISTANCE"
                    headline="STEEL RAIL VS RUBBER TIRE"
                    drawingNumber="BPE-44-S2"
                    tone="cyanotype"
                    vertical
                    leftCard={{
                      eyebrow: "TRUCK RUBBER",
                      title: "C_rr = 0.010",
                      statBadge: "10× MORE DRAG",
                      accent: "crimson",
                      debunked: true,
                      body: "Soft rubber flexes constantly against asphalt, wasting massive haulage fuel.",
                    }}
                    rightCard={{
                      eyebrow: "FORGED STEEL",
                      title: "C_rr = 0.001",
                      statBadge: "1.3 cm² PATCH",
                      accent: "brass",
                      body: "Tiny elastic steel contact lets one locomotive haul hundreds of trucks' worth of freight.",
                    }}
                  />
                ),
              },
              {
                id: "s2_b2_loco_card_v",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FREIGHT SUPERPOWER"
                    headline="ONE LOCOMOTIVE HAULS 300+ TRUCKS"
                    drawingNumber="BPE-44-S2"
                    tone="cyanotype"
                    vertical
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24, width: "78%", marginRight: "auto", marginLeft: 24 }}>
                      <Img
                        src={staticFile("media/ep44/freight_loco_cutout.png")}
                        style={{ width: 520, height: 340, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="THE AUTUMN CATCH"
                        title="EXTREME CONTACT PRESSURE"
                        statBadge={"1,100\u00A0MPa"}
                        accent="brass"
                        width={580}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Drop damp autumn foliage onto that razor-thin track and 1,100 MPa turns leaves into black slime.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_leaves_reuse_v",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_v03.mp4"
                    imageSrc={"media/ep44/broll_v03_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="FALLING LEAVES · BONDED TO RAIL CROWN"
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="PRESSURE COOKED"
                      value="PECTIN GLAZE"
                      sublabel="BLACK LAYER BONDS STRAIGHT TO STEEL"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={75}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Pectin Glaze (0.30 -> 0.04) & Pneumatic Quartz Sand */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 455}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_leaf_glaze_sim_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ADHESION COLLAPSE"
                    headline="PECTIN FILM CUTS GRIP OVER 7×"
                    drawingNumber="BPE-44-S2"
                    tone="obsidian-lab"
                    vertical
                    disableHeaderReveal
                  >
                    <div style={{ width: "80%", height: "100%", marginRight: "auto", marginLeft: 18 }}>
                      <HertzianContactPatchSim mode="leaf_glaze" vertical />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_mu_flap_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SLICKER THAN WET ICE"
                    headline="FRICTION PLUNGES FROM 0.30 TO 0.04"
                    drawingNumber="BPE-44-S2"
                    tone="cyanotype"
                    vertical
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24, width: "78%", marginRight: "auto", marginLeft: 24 }}>
                      <BlueprintSplitFlap
                        label="STEEL ADHESION (μ)"
                        fromValue="0.30"
                        toValue="0.04"
                        flipFrame={2}
                        accent="crimson"
                        width={540}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="TRACTION LOSS"
                        title="OVER 7× SLICKER THAN DRY STEEL"
                        statBadge="WORSE THAN ICE"
                        accent="crimson"
                        width={580}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Wheels spin helplessly on inclines and lock under braking, burning flat spots straight into forged steel.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_sand_fix_versus_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="LOCOMOTIVE COUNTERMEASURE"
                    headline="BLACK PECTIN VS PNEUMATIC QUARTZ SAND"
                    drawingNumber="BPE-44-S2"
                    tone="obsidian-lab"
                    vertical
                    leftCard={{
                      eyebrow: "WET LEAF GLAZE",
                      title: "μ = 0.04 SLIDE",
                      statBadge: "3× BRAKE DIST",
                      accent: "crimson",
                      debunked: true,
                      body: "Teflon-slick pectin film starves 15-ton steel wheels of traction.",
                    }}
                    rightCard={{
                      eyebrow: "AIR SAND NOZZLES",
                      title: "DRY QUARTZ GRIT",
                      statBadge: "μ = 0.22 BITE",
                      accent: "brass",
                      body: "Air jets blast quartz grit straight under the wheel to grind through the glaze.",
                    }}
                  />
                ),
              },
              {
                id: "s2_b3_bridge_reuse_v2",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_v02.mp4"
                    imageSrc={"media/ep44/broll_v02_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="QUARTZ SAND JETS · RESTORES MAINLINE GRIP"
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="TRACTION RESCUE"
                      value="QUARTZ SAND"
                      sublabel="BLASTED INCHES AHEAD OF TREAD"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_wheelset_cad_v",
                startFrame: g2[4],
                render: () => <ConicalWheelsetAxleCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Option 1A Related Video Bridge — Self-Steering Cones Linked Below */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 166}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_steering_teaser_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EVEN WILDER PHYSICS"
                    headline="THOSE COIN PATCHES ALSO STEER CURVES"
                    drawingNumber="BPE-44-S2"
                    tone="obsidian-lab"
                    vertical
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24, width: "78%", marginRight: "auto", marginLeft: 24 }}>
                      <BlueprintSplitFlap
                        label="STEERING GEARS"
                        fromValue={"10,000\u00A0t"}
                        toValue="00 GEARS"
                        flipFrame={2}
                        accent="brass"
                        width={540}
                        fontSize={58}
                      />
                      <BlueprintSpecCard
                        eyebrow="WATCH FULL BREAKDOWN"
                        title="HOW SOLID AXLES STEER BENDS"
                        statBadge="LINKED BELOW"
                        accent="brass"
                        width={580}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Tap the related video below to see the hidden 1:20 cone trick that turns 10,000 tons without a steering wheel.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_related_cta_v",
                startFrame: g3[1],
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep44/plate_canyon_curve.jpg"
                    fgCutoutSrc="media/ep44/wheelset_cutaway_cutout.png"
                    topEyebrow="WATCH HOW IT WORKS BELOW"
                    topHeadline={"ZERO\u00A0STEERING\u00A0WHEEL"}
                    topAccentColor="#F5C84B"
                    topOffsetPx={182}
                    topHeadlineFontSize={54}
                    topEyebrowFontSize={26}
                    giantBackText="1:20"
                    giantFontSize={190}
                    giantTopPx={430}
                    giantBackOpacity={0.34}
                    fgWidthPx={740}
                    fgBottomPx={620}
                    lightingMode="balanced"
                    vertical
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
