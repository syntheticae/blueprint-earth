import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  MultiAngleShotDirector,
  PrimarySourceProofCard,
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
import {
  BlueprintCompareBeat,
  BlueprintSpecCard,
  BlueprintVersusBeat,
  StagedBlueprintChart,
} from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import timelineRaw from "../../data/ep43_timeline.json";
import {
  EP43_MEDIA,
  EP43_PROOF_CARDS,
  EP43_SFX,
  EP43_WIND_FORCE_CHART,
  buildShotGrid,
  createEp43TimelineHelpers,
  ep43PosterFor,
} from "./ep43Data";
import { SlewingRingBearingCad3D } from "./Ep43Cad3D";
import { FreeSlewWeathervaneSim } from "./Ep43Sims";

const { getEp43Short } = createEp43TimelineHelpers(timelineRaw);

const TRANS = 10;

// Snappy 9:16 reveal timings so both curves settle cleanly before the ~2.5s sub-shot midpoint
const SHORT2_WIND_SERIES = EP43_WIND_FORCE_CHART.series.map((s, idx) => ({
  ...s,
  revealStartFrame: idx === 0 ? 0 : 6,
  revealDurationFrames: 24,
}));

export const Ep43Short2Vertical: React.FC = () => {
  const short = getEp43Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 native beats -> 4+3+3+3 = 13 shots (ALL 2.53s-3.29s <= 3.4s strict ceiling!)
  const g0 = buildShotGrid(seqDur[0] ?? 317, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 228, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 272, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 296, 3);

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
            startFrame: Math.max(0, (seqDur[0] ?? 317) - TRANS + g1[1]),
            durationFrames: 30,
            volume: 0.13,
          },
          {
            file: EP43_SFX.click,
            startFrame: Math.max(0, (seqDur[0] ?? 317) + (seqDur[1] ?? 228) - TRANS * 2 + g2[1]),
            durationFrames: 30,
            volume: 0.13,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 0-2s Anti-Swipe Paradox Hook — 70 m Boom Unlocked in Hurricanes */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 317}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc={EP43_MEDIA.b24v}
                    imageSrc={ep43PosterFor(EP43_MEDIA.b24v)}
                    eyebrow={"70\u00A0m BOOM • 150\u00A0km/h GALE"}
                    headline={"UNLOCKED\u00A0SURVIVES."}
                    forceLabel=""
                    targetX={420}
                    targetY={860}
                    counterFrom="LOCKED"
                    counterTo="−75%"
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
                          LOCKED BRAKES SNAP IN GALES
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
                          UNLOCKED IN HURRICANES
                        </text>
                        <text
                          x={356}
                          y={304}
                          textAnchor="middle"
                          fontFamily={V10_FONTS.mono}
                          fontSize={23}
                          fontWeight={700}
                          fill="#FFFFFF"
                        >
                          FREE-SLEW SPINS LIKE A WIND SOCK
                        </text>
                        {/* Plan-View Weathervane Schematic (>= 24px clearance between labels and crane) */}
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
                        {/* Hurricane Wind Streamlines (Left -> Right) */}
                        {[404, 444, 484].map((wy) => (
                          <g key={wy}>
                            <line x1={76} y1={wy} x2={182} y2={wy} stroke="#38BDF8" strokeWidth={3.5} strokeDasharray="16 10" />
                            <polygon points={`196,${wy} 178,${wy - 7} 178,${wy + 7}`} fill="#38BDF8" />
                          </g>
                        ))}
                        {/* Top-Down Weathervaning Crane Boom Aligned Downwind */}
                        <circle cx={286} cy={444} r={66} fill="none" stroke="rgba(186,230,253,0.34)" strokeWidth={2} strokeDasharray="7 5" />
                        <rect x={226} y={432} width={60} height={24} rx={3} fill="#94A3B8" stroke="#FFFFFF" strokeWidth={2} />
                        <rect x={286} y={433} width={156} height={22} rx={3} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2} />
                        <circle cx={286} cy={444} r={20} fill="#0A1A32" stroke="#38BDF8" strokeWidth={4} />
                        {/* Clean Labels (>= 26px clear of boom y:433..455 and streamlines) */}
                        <text x={136} y={376} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={800} fill="#7DD3FC">
                          {"150\u00A0km/h"}
                        </text>
                        <text x={542} y={392} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={800} fill="#F5C84B">
                          FREE-SLEW 360°
                        </text>
                        <text x={542} y={502} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={800} fill="#FFFFFF">
                          −75% TORQUE
                        </text>
                        <text
                          x={356}
                          y={584}
                          textAnchor="middle"
                          fontFamily={V10_FONTS.mono}
                          fontSize={23}
                          fontWeight={700}
                          fill="#7DD3FC"
                        >
                          2× WIND SPEED = 4× FORCE (F ∝ v²)
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_slewing_cad_v",
                startFrame: g0[1],
                render: () => <SlewingRingBearingCad3D vertical />,
              },
              {
                id: "s2_b1_locked_sail_v",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RIGID SAIL TRAP"
                    headline={"LOCKED 70\u00A0m BOOM SNAPS"}
                    drawingNumber="S2-01"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 24,
                        width: "78%",
                        marginRight: "auto",
                        marginLeft: 12,
                      }}
                    >
                      <Img
                        src={staticFile(EP43_MEDIA.cutoutSlewingRing)}
                        style={{
                          width: 440,
                          height: 290,
                          objectFit: "contain",
                          filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))",
                        }}
                      />
                      <BlueprintSplitFlap
                        label="BROADSIDE GUST LEVER"
                        fromValue="2× WIND"
                        toValue="4× FORCE"
                        flipFrame={6}
                        flipDuration={12}
                        accent="crimson"
                        width={540}
                        fontSize={58}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b1_city_wind_v",
                startFrame: g0[3],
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
                      eyebrow="BROADSIDE LEVER"
                      value={"70\u00A0m SAIL"}
                      sublabel="CLAMPED BRAKES OVERLOAD MAST"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={72}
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

        {/* BEAT 02: Wind Force Square Law (F ∝ v²) — 150 km/h Shears Mast Bolts */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 228}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_locked_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="F ∝ v² SQUARE LAW"
                    headline="2× WIND = 4× FORCE"
                    drawingNumber="S2-02"
                    tone="obsidian-lab"
                    vertical
                  >
                    <FreeSlewWeathervaneSim mode="locked_shear" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_wind_chart_v",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GUST FORCE CURVE"
                    headline={"150\u00A0km/h SHEARS BOLTS"}
                    drawingNumber="S2-03"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ width: "100%", display: "flex", justifyContent: "flex-start" }}>
                      <StagedBlueprintChart
                        title="WIND FORCE (F ∝ v²)"
                        subtitle="LOCKED SAIL vs FREE-SLEW (%)"
                        maxValue={EP43_WIND_FORCE_CHART.maxValue}
                        calloutText="FREE-SLEW: −75% LOAD"
                        calloutFrame={8}
                        width={740}
                        height={600}
                        series={SHORT2_WIND_SERIES}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_crane_sky_v",
                startFrame: g1[2],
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
                      eyebrow="STORM SHEAR LIMIT"
                      value={"150\u00A0km/h"}
                      sublabel="QUADRUPLES LATERAL MAST LOAD"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={70}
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

        {/* BEAT 03: Free-Slew Weathervaning Cuts Sideways Torque 75% */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 272}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_versus_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="STORM SURVIVAL CODE"
                    headline="UNLOCK TO SURVIVE"
                    drawingNumber="S2-04"
                    tone="cyanotype"
                    cutoutSrc={EP43_MEDIA.cutoutSlewingRing}
                    cutoutWidth={210}
                    cutoutHeight={140}
                    connectorLabel="−75% TORQUE"
                    rightRevealStartFrame={0}
                    vertical
                    leftCard={{
                      eyebrow: "RIGID SAIL",
                      title: "LOCKED BRAKE: SNAP",
                      statBadge: "100% SHEAR",
                      accent: "crimson",
                      debunked: true,
                      body: "Broadside gusts hammer the 70\u00A0m boom until mast bolts shear off.",
                    }}
                    rightCard={{
                      eyebrow: "WIND SOCK MODE",
                      title: "FREE-SLEW: −75% TORQUE",
                      statBadge: "−75% LOAD",
                      accent: "brass",
                      body: "Releasing the turntable spins the long boom downwind safely.",
                    }}
                  />
                ),
              },
              {
                id: "s2_b3_slewing_cad_v",
                startFrame: g2[1],
                render: () => <SlewingRingBearingCad3D vertical />,
              },
              {
                id: "s2_b3_freeslew_sim_v",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="360° CROSS-ROLLER RING"
                    headline="ALIGNS DOWNWIND · −75%"
                    drawingNumber="S2-05"
                    tone="obsidian-lab"
                    vertical
                  >
                    <FreeSlewWeathervaneSim mode="free_slew" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: 2012 Hurricane Sandy One57 Proof + Option 1A Pointer */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 296}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_one57_hero_v",
                startFrame: g3[0],
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc={EP43_MEDIA.plateOne57Storm}
                    fgCutoutSrc={EP43_MEDIA.cutoutCounterjibBallast}
                    giantBackText="ONE57"
                    giantFontSize={250}
                    giantTopPx={365}
                    topEyebrow="OCT 29, 2012 · HURRICANE SANDY"
                    topHeadline={"74 FLOORS · 300\u00A0m FLIP"}
                    topHeadlineFontSize={56}
                    fgWidthPx={540}
                    fgBottomPx={630}
                    lightingMode="balanced"
                    vertical
                  />
                ),
              },
              {
                id: "s2_b4_one57_proof_v",
                startFrame: g3[1],
                render: () => <PrimarySourceProofCard {...EP43_PROOF_CARDS.one57Sandy} vertical />,
              },
              {
                id: "s2_b4_related_pointer_v",
                startFrame: g3[2],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="FULL CLIMBING PHYSICS LINKED BELOW"
                    headline="HOW CRANES CLIMB UNBOLTED"
                    drawingNumber="S2-06"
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
                        src={staticFile(EP43_MEDIA.cutoutClimbingCollar)}
                        style={{
                          width: 290,
                          height: 375,
                          objectFit: "contain",
                          filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))",
                        }}
                      />
                      <BlueprintSpecCard
                        eyebrow="FULL CLIMBING PHYSICS LINKED BELOW"
                        title={"80\u00A0t UNBOLTED · 300\u00A0bar RAM"}
                        statBadge="LINKED BELOW"
                        accent="brass"
                        width={580}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        {"See how one hydraulic ram lifts an unbolted 80-ton crane 3.5\u00A0m mid-air and locks 8 pins home."}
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
