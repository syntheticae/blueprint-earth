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
import { ConicalTaperSteeringSim, KlingelHuntingStabilitySim } from "./Ep44Sims";

const { getEp44Short } = createEp44TimelineHelpers(timelineRaw);
const TRANS = 10;

export const Ep44Short1Vertical: React.FC = () => {
  const short = getEp44Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 native beats -> 3+3+5+2 = 13 shots (ALL 2.5s-3.3s <= 3.6s strict vertical ceiling!)
  const g0 = buildShotGrid(seqDur[0] ?? 314, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 228, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 496, 5);
  const g3 = buildShotGrid(seqDur[3] ?? 177, 2);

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
          { file: EP44_SFX.tick, startFrame: Math.max(0, (seqDur[0] ?? 314) - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: EP44_SFX.click, startFrame: Math.max(0, (seqDur[0] ?? 314) + (seqDur[1] ?? 228) - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 0-2s Anti-Swipe Paradox Hook — 10,000-Ton Trains Have Zero Steering */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 314}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep44/broll_v01.mp4"
                    imageSrc={"media/ep44/broll_v01_poster.jpg"}
                    eyebrow={"10,000\u00A0t TRAIN · ZERO GEARS"}
                    headline={"WELDED\u00A0SOLID."}
                    forceLabel=""
                    targetX={420}
                    targetY={860}
                    counterFrom={"10,000\u00A0t"}
                    counterTo="0 GEARS"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 860" style={{ width: "74%", height: "78%", marginRight: "auto", marginLeft: 28 }}>
                        <rect x={24} y={92} width={664} height={74} rx={10} fill="#D91E36" />
                        <text x={356} y={140} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          {"NO STEERING · NO DIFFERENTIAL"}
                        </text>
                        <rect x={24} y={190} width={664} height={422} rx={12} fill="#0A1A32" stroke="#38BDF8" strokeWidth={4.5} />
                        <text x={356} y={252} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#F5C84B">
                          RIGID FORGED STEEL AXLE
                        </text>
                        <text x={356} y={302} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#FFFFFF">
                          {"1:20 OUTWARD CONE · FLANGES CLEAR"}
                        </text>
                        {/* Clean Wheelset Schematic strictly inside box */}
                        <rect x={58} y={340} width={596} height={224} rx={10} fill="#0F2D59" stroke="#38BDF8" strokeWidth={2.5} />
                        <rect x={148} y={442} width={416} height={26} rx={4} fill="#CBD5E1" stroke="#FFFFFF" strokeWidth={2} />
                        <polygon points="148,402 218,380 230,380 230,528 218,528 148,506" fill="rgba(56,189,248,0.34)" stroke="#38BDF8" strokeWidth={3} />
                        <polygon points="482,380 494,380 564,402 564,506 494,528 482,528" fill="rgba(245,200,75,0.38)" stroke="#F5C84B" strokeWidth={3} />
                        <text x={356} y={554} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#BAE6FD">
                          {"WIDER NEAR INNER RIM -> STEERS ITSELF"}
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_bridge_broll_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_v02.mp4"
                    imageSrc={"media/ep44/broll_v02_poster.jpg"}
                    fieldStamp="RIGID AXLES · ZERO DIFFERENTIAL"
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="SOLID BAR"
                      value="1:1 RPM"
                      sublabel="LEFT & RIGHT WHEELS PRESSED SOLID"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={95}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_flat_fail_sim_v",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LOCKED AXLE PARADOX"
                    headline="WHY FLAT WHEELS JUMP OFF"
                    drawingNumber="BPE-44-S1"
                    tone="obsidian-lab"
                    vertical
                    disableHeaderReveal
                  >
                    <div style={{ width: "80%", height: "100%", marginRight: "auto", marginLeft: 18 }}>
                      <ConicalTaperSteeringSim mode="flat_fail" vertical />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Debunking the Rim Flange Myth */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 228}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_flange_myth_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COMMON MYTH"
                    headline="RIM FLANGES DON'T STEER CURVES"
                    drawingNumber="BPE-44-S1"
                    tone="cyanotype"
                    vertical
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24, width: "78%", marginRight: "auto", marginLeft: 24 }}>
                      <Img
                        src={staticFile("media/ep44/wheelset_cutaway_cutout.png")}
                        style={{ width: 520, height: 340, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="MYTH DEBUNKED"
                        title="DAYLIGHT GAP ON NORMAL BENDS"
                        statBadge="0% TOUCH"
                        accent="crimson"
                        debunked
                        width={580}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        On a normal mainline curve, the inner metal flange never even touches the rail — it's strictly a backup guardrail.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_wheelset_cad_v",
                startFrame: g1[1],
                render: () => <ConicalWheelsetAxleCad3D vertical />,
              },
              {
                id: "s1_b2_broll_v1_reuse",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_v01.mp4"
                    imageSrc={"media/ep44/broll_v01_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="NORMAL CURVE · FLANGE STAYS CLEAR"
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="THE REAL STEERING"
                      value="1:20 CONE"
                      sublabel="HIDDEN IN THE WHEEL TREAD SLOPE"
                      position="top-left"
                      accent="brass"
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

        {/* BEAT 03: The 1:20 Outward Cone Automatic Differential */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 496}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_taper_flap_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MACHINED GEOMETRY"
                    headline="EACH TREAD TAPERS OUTWARD 1:20"
                    drawingNumber="BPE-44-S1"
                    tone="obsidian-lab"
                    vertical
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24, width: "78%", marginRight: "auto", marginLeft: 24 }}>
                      <BlueprintSplitFlap
                        label="OUTWARD CONICAL SLOPE"
                        fromValue="1:00 FLAT"
                        toValue="1:20 CONE"
                        flipFrame={2}
                        accent="brass"
                        width={540}
                        fontSize={58}
                      />
                      <BlueprintSpecCard
                        eyebrow="RIM-TO-RIM PROFILE"
                        title="WIDER NEAR INNER RIM"
                        statBadge="3° TAPER"
                        accent="brass"
                        width={580}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Every forged wheel is subtly thicker near its inner flange and narrower toward its outer edge.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_conical_steer_sim_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AUTOMATIC DIFFERENTIAL"
                    headline="OUTER CLIMBS WIDER · INNER DROPS NARROWER"
                    drawingNumber="BPE-44-S1"
                    tone="cyanotype"
                    vertical
                    disableHeaderReveal
                  >
                    <div style={{ width: "80%", height: "100%", marginRight: "auto", marginLeft: 18 }}>
                      <ConicalTaperSteeringSim mode="conical_steer" vertical />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_versus_radii_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="EXACT CURVE PHYSICS"
                    headline="SAME RPM · DIFFERENT DISTANCES"
                    drawingNumber="BPE-44-S1"
                    tone="obsidian-lab"
                    vertical
                    leftCard={{
                      eyebrow: "OUTER WHEEL",
                      title: "WIDER CIRCLE",
                      statBadge: "LONGER PATH",
                      accent: "brass",
                      body: "Nudged outward onto its thicker inner cone, covering more rail on each turn.",
                    }}
                    rightCard={{
                      eyebrow: "INNER WHEEL",
                      title: "NARROWER CIRCLE",
                      statBadge: "SHORTER PATH",
                      accent: "brass",
                      body: "Slides onto its smaller outer edge, steering the solid bar cleanly around the bend.",
                    }}
                  />
                ),
              },
              {
                id: "s1_b3_broll_v2_reuse",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_v02.mp4"
                    imageSrc={"media/ep44/broll_v02_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="AUTOMATIC CURVE STEERING · ZERO GEARS"
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO DIFFERENTIAL"
                      value={"5\u00A0mm SHIFT"}
                      sublabel="STEERS A 1,400 m BEND AUTOMATICALLY"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={90}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_hunting_sim_v",
                startFrame: g2[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE 180 km/h TRAP"
                    headline="PUSH PAST 180 km/h AND CONES ATTACK"
                    drawingNumber="BPE-44-S1"
                    tone="obsidian-lab"
                    vertical
                    disableHeaderReveal
                  >
                    <div style={{ width: "80%", height: "100%", marginRight: "auto", marginLeft: 18 }}>
                      <KlingelHuntingStabilitySim mode="hunting_wild" vertical />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Option 1A Related Video Bridge — Hunting Cure Linked Below */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 177}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_hunting_flap_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="VIOLENT KLINGEL HUNTING"
                    headline="180 km/h SHAKES BOGIES RAIL TO RAIL"
                    drawingNumber="BPE-44-S1"
                    tone="obsidian-lab"
                    vertical
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24, width: "78%", marginRight: "auto", marginLeft: 24 }}>
                      <BlueprintSplitFlap
                        label="HUNTING ONSET"
                        fromValue={"100\u00A0km/h"}
                        toValue={"180\u00A0km/h"}
                        flipFrame={2}
                        accent="crimson"
                        width={540}
                        fontSize={56}
                      />
                      <BlueprintSpecCard
                        eyebrow="WATCH FULL BREAKDOWN"
                        title="SEE THE 320 km/h YAW-DAMPER FIX"
                        statBadge="LINKED BELOW"
                        accent="crimson"
                        width={580}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Tap the related video below to see how shallow 1:40 cones and hydraulic oil dampers hit 574.8 km/h.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_related_cta_v",
                startFrame: g3[1],
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep44/plate_shinkansen_viaduct.jpg"
                    fgCutoutSrc="media/ep44/bogie_damper_cutout.png"
                    topEyebrow="WATCH HOW IT WORKS BELOW"
                    topHeadline={"THE\u00A0320\u00A0km/h\u00A0FIX"}
                    topAccentColor="#F5C84B"
                    topOffsetPx={182}
                    topHeadlineFontSize={54}
                    topEyebrowFontSize={26}
                    giantBackText="320"
                    giantFontSize={190}
                    giantTopPx={430}
                    giantBackOpacity={0.34}
                    fgWidthPx={760}
                    fgBottomPx={615}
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
