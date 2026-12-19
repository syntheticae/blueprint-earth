import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { BlueprintLogoMark, DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  CinemaMediaPlate,
  CinemaMinimalHud,
  EditorialHeroStat,
} from "../../components/CinemaCameraRig";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  ContinuousCameraStage,
  directionalMaskSweep,
  FlowStream,
  ForceVectorOverlay,
  matchCutZoom,
  ScaleComparator,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { getEp06Chapter } from "./ep06Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving Seamless-Loop Storm Waves — Extreme Wave Heights Climbing +1% / Year */
const Beat01ClimbingExtremesParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep06/broll_01_storm_waves.mp4"
      imageSrc="media/ep06/empty_storm_horizon.jpg"
      preset="tension-push"
      darken={0.38}
      lightBeam="crimson"
      particles={false}
      seed="ep06-ch06-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 06 // NAVIGATING A WILDER OCEAN"
      rightText="30-YEAR SATELLITE ALTIMETRY TREND"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 155 }}>
      <EditorialHeroStat
        eyebrow="SOUTHERN & NORTH PACIFIC EXTREMES"
        value="+1% / YEAR"
        subline="Warmer surface oceans inject heavier wind energy into winter storm tracks every decade."
        accent={EDITORIAL.crimsonText}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Moving Tanker Bow B-Roll — Why Shortest Great-Circle Lanes Walk Straight Into Caustics */
const Beat02GreatCircleTrap: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep06/broll_05_tanker_bow_sea.mp4"
      imageSrc="media/ep06/storm_bridge_view.jpg"
      preset="dolly-in"
      darken={0.38}
      lightBeam="brass"
      particles={false}
      seed="ep06-ch06-b02"
    />
    <CinemaMinimalHud
      leftText="STATIC SHIPPING CORRIDORS // GREAT-CIRCLE SHORTCUT"
      rightText="FUNNELING MEGASHIPS INTO AGULHAS & GULF STREAM"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 155 }}>
      <EditorialHeroStat
        eyebrow="LEGACY DISTANCE-ONLY ROUTING"
        value="STRAIGHT INTO DANGER"
        subline="Shortest-distance ocean tracks slice straight across intensifying opposing-current caustic lenses."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): ContinuousCameraStage AI Dynamic Caustic-Avoidance Weather Routing Blueprint */
const Beat03AiDynamicRoutingStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);
  const shipX = interpolate(p, [0.06, 0.94], [620, 2680], CLAMP);
  const shipT = (shipX - 620) / (2680 - 620);
  // Smooth rerouted parabolic curve bending cleanly NORTH/SOUTH around central red caustic danger cell
  const shipY = 820 + Math.sin(shipT * Math.PI) * 340;

  return (
    <ContinuousCameraStage
      worldWidth={3400}
      worldHeight={1680}
      keyframes={[
        { frame: 0, fx: 1220, fy: 820, zoom: 0.96 },
        { frame: Math.round(durationInFrames * 0.5), fx: 1700, fy: 860, zoom: 0.78 },
        { frame: durationInFrames, fx: 2200, fy: 840, zoom: 0.96 },
      ]}
    >
      <svg width="3400" height="1680" style={{ position: "absolute", inset: 0 }}>
        {/* Central Red Agulhas / North Atlantic Opposing-Current Caustic Hazard Zone */}
        <ellipse
          cx={1680}
          cy={760}
          rx={440}
          ry={210}
          fill="rgba(200, 30, 30, 0.24)"
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={3.5}
          strokeDasharray="14 10"
        />
        <ellipse cx={1680} cy={760} rx={320} ry={130} fill="rgba(200, 30, 30, 0.34)" stroke={EDITORIAL.crimsonText} strokeWidth={2} />
        <text x={1680} y={728} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={22} fontWeight={700} letterSpacing={3} textAnchor="middle">
          CAUSTIC ROGUE-WAVE HAZARD CELL
        </text>
        <text x={1680} y={784} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={42} fontWeight={700} textAnchor="middle">
          PREDICTED 28M–30M NONLINEAR FOCUS
        </text>

        {/* Naive Direct Great-Circle Track (Red Dashed Straight Through Hazard!) */}
        <line x1={620} y1={820} x2={2680} y2={820} stroke={EDITORIAL.signalCrimson} strokeWidth={4} strokeDasharray="14 10" strokeOpacity={0.78} />
        <text x={1680} y={860} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="middle">
          NAIVE GREAT-CIRCLE TRACK (HIGH IMPACT RISK)
        </text>

        {/* AI Dynamic Rerouted Path Bending Smoothly Around Caustic Cell */}
        <FlowStream
          d="M 620 820 Q 1680 1480 2680 820"
          color={EDITORIAL.oxidizedBrass}
          width={8}
          speedPxPerFrame={6}
          dashArray="24 14"
        />

        {/* Departure & Arrival Port Anchors */}
        <circle cx={620} cy={820} r={14} fill={EDITORIAL.boneWhite} stroke={EDITORIAL.oxidizedBrass} strokeWidth={4} />
        <text x={620} y={782} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} textAnchor="middle">
          PORT ORIGIN
        </text>
        <circle cx={2680} cy={820} r={14} fill={EDITORIAL.boneWhite} stroke={EDITORIAL.oxidizedBrass} strokeWidth={4} />
        <text x={2680} y={782} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} textAnchor="middle">
          DESTINATION PORT
        </text>

        {/* Moving Ship Marker Gliding Along Safe AI Curve */}
        <circle cx={shipX} cy={shipY} r={20} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.boneWhite} strokeWidth={4} />
        <circle cx={shipX} cy={shipY} r={7} fill={EDITORIAL.oxidizedBrass} />

        <ForceVectorOverlay
          x1={1680}
          y1={1000}
          x2={1680}
          y2={1140}
          label=""
          color={EDITORIAL.oxidizedBrass}
          enterFrame={22}
        />
        <text x={1680} y={1200} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={26} fontWeight={700} letterSpacing={2.5} textAnchor="middle">
          AI DETOUR (+4 HRS · -92% ROGUE RISK)
        </text>
      </svg>

      {/* Top Spatial Header Card */}
      <div style={{ position: "absolute", left: 820, top: 310, width: 1760, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 3.5, color: EDITORIAL.oxidizedBrass }}>
            SENTINEL SAR + CURRENT VECTORS + LIVE HULL STRAIN GAUGES
          </div>
          <div style={{ fontFamily: FONTS.condensed, fontSize: 78, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>
            AI DYNAMIC CAUSTIC-AVOIDANCE ROUTING
          </div>
        </div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 4 (Human Analogy): Unrouted Transit vs AI Caustic-Avoidance Engineering Tradeoff Comparator */
const Beat04RoutingTradeoffComparator: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep06/empty_night_ocean.jpg"
      preset="dolly-out"
      darken={0.44}
      lightBeam="brass"
      particles={false}
      seed="ep06-ch06-b04"
    />
    <CinemaMinimalHud
      leftText="DYNAMIC WEATHER ROUTING // ENGINEERING TRADEOFF"
      rightText="4 EXTRA HOURS SAVES A 100,000-TON HULL"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 88, top: 185 }}>
      <EditorialHeroStat
        eyebrow="ROGUE ENCOUNTER REDUCTION"
        value="-92% RISK"
        subline="A minor detour on a 2-week voyage avoids nonlinear focusing zones and adds decades of hull fatigue life."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
    <div style={{ position: "absolute", right: 84, bottom: 165 }}>
      <ScaleComparator
        title="GREAT-CIRCLE VS AI WAVE-SPECTRUM ROUTING"
        enterFrame={16}
        items={[
          { label: "Extra Crossing Time (14-Day Voyage)", metric: "+4 HOURS", ratio: 0.08 },
          { label: "Extra Fuel Burn", metric: "+1.4%", ratio: 0.10 },
          { label: "Rogue-Wave Encounter Reduction", metric: "-92% RISK", ratio: 0.92, highlight: true },
          { label: "Structural Hull Fatigue Life Gain", metric: "+40% LIFE", ratio: 0.78, highlight: true },
        ]}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Moving Seamless-Loop Dark Ocean Swells — Folklore to Solved Nonlinear Physics */
const Beat05SolvedPhysicsStakes: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep06/broll_02_dark_ocean_swells.mp4"
      imageSrc="media/ep06/empty_ocean_trough.jpg"
      preset="dolly-in"
      darken={0.36}
      lightBeam="bone"
      particles={false}
      seed="ep06-ch06-b05"
    />
    <CinemaMinimalHud
      leftText="1995 DRAUPNER → 2026 ORBITAL SAR & X-BAND"
      rightText="FROM SAILOR FOLKLORE TO SOLVED PHYSICS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 160 }}>
      <EditorialHeroStat
        eyebrow="THIRTY YEARS OF MARINE ENGINEERING"
        value="IMPOSSIBLE SOLVED"
        subline="Nonlinear wave equations, crack-arresting steel, and spaceborne radar turned ocean myths into forecastable physics."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Closing Bridge): DepthLayeredHero on EMPTY Ocean Trough + 300m Container Ship Cutout */
const Beat06BlueprintEarthOutro: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep06/empty_ocean_trough.jpg"
    fgCutoutSrc="media/ep06/container_ship_cutout.png"
    giantBackText="30 METERS"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={350}
    giantTopPx={185}
    topHeadline="BLUEPRINT EARTH"
    topEyebrow="SUBSCRIBE FOR THE NEXT HIDDEN SYSTEM"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={1040}
    fgBottomPx={38}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep06Chapter06: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp06Chapter("ch06");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/whoosh.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/sonar_ping.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 18, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01ClimbingExtremesParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02GreatCircleTrap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03AiDynamicRoutingStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04RoutingTradeoffComparator />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05SolvedPhysicsStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06BlueprintEarthOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 22 : undefined} />

      {standalone && (
        <>
          <Audio src={staticFile(ch.narrationFile)} volume={1.0} />
          <Audio src={staticFile(ch.bgmFile)} volume={0.28} />
          <Sequence from={0} durationInFrames={46}>
            <Audio src={staticFile("audio/sfx/chapter_sting.wav")} volume={0.5} />
          </Sequence>
          {triggers.map((tr, i) => (
            <Sequence key={i} from={tr} durationInFrames={36}>
              <Audio src={staticFile(sfxFiles[i % sfxFiles.length])} volume={0.46} />
            </Sequence>
          ))}
        </>
      )}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
