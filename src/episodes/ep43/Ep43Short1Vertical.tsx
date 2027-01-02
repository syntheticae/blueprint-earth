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
import { BlueprintCompareBeat, BlueprintSpecCard, BlueprintVersusBeat } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import timelineRaw from "../../data/ep43_timeline.json";
import {
  EP43_MEDIA,
  EP43_SFX,
  buildShotGrid,
  createEp43TimelineHelpers,
  ep43PosterFor,
} from "./ep43Data";
import { ClimbingCollarCad3D } from "./Ep43Cad3D";
import { ClimbingCageJackingSim, OverturningMomentBalanceSim } from "./Ep43Sims";

const { getEp43Short } = createEp43TimelineHelpers(timelineRaw);

const TRANS = 10;

export const Ep43Short1Vertical: React.FC = () => {
  const short = getEp43Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 native beats -> 3+4+3+3 = 13 shots (ALL 2.94s-3.15s <= 3.4s strict ceiling!)
  const g0 = buildShotGrid(seqDur[0] ?? 265, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 378, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 276, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 265, 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting={EP43_SFX.snap}
        sceneFoleyCues={[
          {
            file: EP43_SFX.tick,
            startFrame: Math.max(0, (seqDur[0] ?? 265) - TRANS + g1[1]),
            durationFrames: 30,
            volume: 0.13,
          },
          {
            file: EP43_SFX.click,
            startFrame: Math.max(0, (seqDur[0] ?? 265) + (seqDur[1] ?? 378) - TRANS * 2 + g2[1]),
            durationFrames: 30,
            volume: 0.13,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 0-2s Anti-Swipe Paradox Hook — 80-Ton Crane Unbolted Mid-Air */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 265}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc={EP43_MEDIA.b22v}
                    imageSrc={ep43PosterFor(EP43_MEDIA.b22v)}
                    eyebrow={"80\u00A0t CRANE • 200\u00A0m UP"}
                    headline={"UNBOLTED\u00A0MID-AIR."}
                    forceLabel=""
                    targetX={420}
                    targetY={860}
                    counterFrom={"80\u00A0t"}
                    counterTo="0 PINS"
                    vertical
                    blueprintOverlaySvg={
                      <svg
                        viewBox="0 0 760 860"
                        style={{ width: "74%", height: "78%", marginRight: "auto", marginLeft: 28 }}
                      >
                        <rect x={24} y={92} width={664} height={74} rx={10} fill="#D91E36" />
                        <text
                          x={356}
                          y={140}
                          textAnchor="middle"
                          fontFamily={V10_FONTS.condensed}
                          fontSize={36}
                          fontWeight={700}
                          fill="#FFFFFF"
                        >
                          {"80\u00A0t CAB UNBOLTED MID-AIR"}
                        </text>
                        <rect
                          x={24}
                          y={190}
                          width={664}
                          height={422}
                          rx={12}
                          fill="#0A1A32"
                          stroke="#38BDF8"
                          strokeWidth={4.5}
                        />
                        <text
                          x={356}
                          y={254}
                          textAnchor="middle"
                          fontFamily={V10_FONTS.condensed}
                          fontSize={42}
                          fontWeight={700}
                          fill="#F5C84B"
                        >
                          HYDRAULIC CLIMBING COLLAR
                        </text>
                        <text
                          x={356}
                          y={304}
                          textAnchor="middle"
                          fontFamily={V10_FONTS.mono}
                          fontSize={24}
                          fontWeight={700}
                          fill="#FFFFFF"
                        >
                          {"4 PINS OUT · 3.5\u00A0m OPEN VOID"}
                        </text>
                        {/* Clean Crane Climbing Schematic (>= 22px clearance between labels and steel geometry) */}
                        <rect
                          x={58}
                          y={338}
                          width={596}
                          height={200}
                          rx={10}
                          fill="#0F2D59"
                          stroke="#38BDF8"
                          strokeWidth={2.5}
                        />
                        {/* Upper Unbolted Cab + Short Boom Silhouette */}
                        <rect x={198} y={360} width={190} height={18} rx={3} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2} />
                        <rect x={252} y={378} width={72} height={26} rx={4} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
                        {/* Outer Climbing Collar Frame */}
                        <rect
                          x={234}
                          y={394}
                          width={108}
                          height={114}
                          rx={5}
                          fill="none"
                          stroke="#38BDF8"
                          strokeWidth={3.2}
                          strokeDasharray="9 5"
                        />
                        {/* Glowing 3.5 m Mid-Air Void */}
                        <rect
                          x={256}
                          y={410}
                          width={64}
                          height={52}
                          rx={3}
                          fill="rgba(217,30,54,0.34)"
                          stroke="#D91E36"
                          strokeWidth={2.6}
                          strokeDasharray="6 4"
                        />
                        {/* Lower Fixed Lattice Mast */}
                        <rect x={256} y={468} width={64} height={58} fill="none" stroke="#F5C84B" strokeWidth={3} />
                        <line x1={256} y1={468} x2={320} y2={526} stroke="#F5C84B" strokeWidth={2} />
                        <line x1={320} y1={468} x2={256} y2={526} stroke="#F5C84B" strokeWidth={2} />
                        {/* 300-bar Red Hydraulic Ram (left of collar) */}
                        <rect x={196} y={442} width={20} height={74} rx={4} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
                        <line x1={206} y1={442} x2={206} y2={394} stroke="#E2E8F0" strokeWidth={5} />
                        {/* Left Telemetry Callout (>= 24px clear of ram x=196) */}
                        <text x={122} y={448} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={21} fontWeight={800} fill="#F5C84B">
                          {"300\u00A0bar"}
                        </text>
                        <text x={122} y={480} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={800} fill="#FFFFFF">
                          {"96\u00A0t UP"}
                        </text>
                        {/* Right Telemetry Callouts (>= 34px clear of boom x=388 & collar x=342) */}
                        <text x={524} y={432} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={800} fill="#F5C84B">
                          {"3.5\u00A0m VOID"}
                        </text>
                        <text x={524} y={482} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={800} fill="#7DD3FC">
                          SIDE RAIL IN
                        </text>
                        <text
                          x={356}
                          y={584}
                          textAnchor="middle"
                          fontFamily={V10_FONTS.mono}
                          fontSize={22}
                          fontWeight={700}
                          fill="#7DD3FC"
                        >
                          {"1 RAM JACKS 80\u00A0t · 5 CYCLES = 17.5\u00A0m"}
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_collar_cad_v",
                startFrame: g0[1],
                render: () => <ClimbingCollarCad3D vertical />,
              },
              {
                id: "s1_b1_skyline_crane_v",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc={EP43_MEDIA.b22v}
                    imageSrc={ep43PosterFor(EP43_MEDIA.b22v)}
                    fieldStamp=""
                    preset="dolly-in"
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TELESCOPING SLEEVE"
                      value={"80\u00A0t CAB"}
                      sublabel="COLLAR WRAPS RIGHT BELOW CAB"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={82}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Zero-Moment Seesaw Balance — 20t Counter-Jib vs 4t Block @ 38 m */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 378}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_preload_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow={"20\u00A0t REAR COUNTER-JIB"}
                    headline={"PULLS −1.5\u00A0MN·m BACK"}
                    drawingNumber="S1-01"
                    tone="obsidian-lab"
                    vertical
                  >
                    <OverturningMomentBalanceSim mode="counter_preload" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_balance_versus_v",
                startFrame: g1[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="ZERO-MOMENT SEESAW"
                    headline={"0.0\u00A0MN·m BEFORE UNBOLTING"}
                    drawingNumber="S1-02"
                    tone="cyanotype"
                    cutoutSrc={EP43_MEDIA.cutoutCounterjibBallast}
                    cutoutWidth={200}
                    cutoutHeight={145}
                    connectorLabel={"= 0.0\u00A0MN·m"}
                    rightRevealStartFrame={0}
                    vertical
                    leftCard={{
                      eyebrow: "REAR BALLAST",
                      title: "20\u00A0t COUNTER-JIB",
                      statBadge: "−1.5\u00A0MN·m",
                      accent: "crimson",
                      body: "Rear concrete blocks tip an empty unbolted top backward off the mast.",
                    }}
                    rightCard={{
                      eyebrow: "FRONT LEVER",
                      title: "4\u00A0t BALANCE @ 38\u00A0m",
                      statBadge: "+1.5\u00A0MN·m",
                      accent: "brass",
                      body: "A mast block out at 38\u00A0m cancels rear pull cleanly to zero torque.",
                    }}
                  />
                ),
              },
              {
                id: "s1_b2_unbolt_sim_v",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="KNIFE-EDGE BALANCE"
                    headline={"4\u00A0t @ 38\u00A0m = 0.0\u00A0MN·m"}
                    drawingNumber="S1-03"
                    tone="obsidian-lab"
                    vertical
                  >
                    <ClimbingCageJackingSim mode="balance_unbolt" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_steelwork_v",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc={EP43_MEDIA.b24v}
                    imageSrc={ep43PosterFor(EP43_MEDIA.b24v)}
                    fieldStamp=""
                    preset="dolly-out"
                    vertical
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="BALANCED TO ZERO"
                      value={"0.0\u00A0MN·m"}
                      sublabel="SAFE TO KNOCK OUT 4 PINS"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Single 300-bar Hydraulic Piston Lifts Unbolted 80t Crane 3.5 m */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 276}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_collar_cad_v",
                startFrame: g2[0],
                render: () => <ClimbingCollarCad3D vertical />,
              },
              {
                id: "s1_b3_jack_sim_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow={"300\u00A0bar • 20\u00A0cm PISTON"}
                    headline={"96\u00A0t JACKS 80\u00A0t UP 3.5\u00A0m"}
                    drawingNumber="S1-04"
                    tone="cyanotype"
                    vertical
                  >
                    <ClimbingCageJackingSim mode="jack_insert" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_high_steel_v",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc={EP43_MEDIA.b23v}
                    imageSrc={ep43PosterFor(EP43_MEDIA.b23v)}
                    fieldStamp=""
                    preset="dolly-out"
                    vertical
                    loopVideo={false}
                    startFromSec={2.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="SINGLE HYDRAULIC RAM"
                      value={"300\u00A0bar"}
                      sublabel={"LIFTS 80\u00A0t UP 3.5\u00A0m MID-AIR"}
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={85}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Side Rail Slides Mast Into 3.5 m Void, 8 Pins Lock + Option 1A Pointer */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 265}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_void_flap_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SIDE MONORAIL INSERT"
                    headline={"3.5\u00A0m VOID -> 8 PINS"}
                    drawingNumber="S1-05"
                    tone="cyanotype"
                    vertical
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 22,
                        width: "78%",
                        marginRight: "auto",
                        marginLeft: 12,
                      }}
                    >
                      <Img
                        src={staticFile(EP43_MEDIA.cutoutMastSection)}
                        style={{
                          width: 310,
                          height: 410,
                          objectFit: "contain",
                          filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))",
                        }}
                      />
                      <BlueprintSplitFlap
                        label="SPINE LOCK CYCLE"
                        fromValue={"3.5\u00A0m VOID"}
                        toValue="8 PINS"
                        flipFrame={6}
                        flipDuration={12}
                        accent="brass"
                        width={540}
                        fontSize={58}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_midtown_towers_v",
                startFrame: g3[1],
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc={EP43_MEDIA.plateCraneSkyline}
                    fgCutoutSrc={EP43_MEDIA.cutoutHookBlock}
                    giantBackText={"17.5\u00A0m"}
                    giantFontSize={235}
                    giantTopPx={410}
                    topEyebrow="ONE AFTERNOON CLIMB"
                    topHeadline={"5 CYCLES · 17.5\u00A0m HIGHER"}
                    topHeadlineFontSize={52}
                    fgWidthPx={310}
                    fgBottomPx={630}
                    lightingMode="daylight"
                    vertical
                  />
                ),
              },
              {
                id: "s1_b4_related_pointer_v",
                startFrame: g3[2],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="FULL BREAKDOWN LINKED BELOW"
                    headline="HOW IT ESCAPES THE ROOF"
                    drawingNumber="S1-06"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 22,
                        width: "78%",
                        marginRight: "auto",
                        marginLeft: 12,
                      }}
                    >
                      <Img
                        src={staticFile(EP43_MEDIA.cutoutClimbingCollar)}
                        style={{
                          width: 290,
                          height: 375,
                          objectFit: "contain",
                          filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))",
                        }}
                      />
                      <BlueprintSpecCard
                        eyebrow="FULL BREAKDOWN LINKED BELOW"
                        title={"80\u00A0t CRANE · 3.5\u00A0m STEP · ROOF EXIT"}
                        statBadge="LINKED BELOW"
                        accent="brass"
                        width={580}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        From 400-ton bedrock anchors to rooftop derricks that unbolt themselves down the freight elevator.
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
