import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  ContinuousCameraStage,
  directionalMaskSweep,
  hardBeatFlashCut,
  MacroPortalZoom,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { BatteryMassWallSim } from "./BatteryMassWallSim";
import { LunarNightFreezeSim } from "./LunarNightFreezeSim";
import { RegolithDustTrapSim } from "./RegolithDustTrapSim";
import { getEp10Teaser } from "./ep10Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 14;

/** Clean 9:16 Reels/Shorts top editorial lockup strictly respecting right-rail safe zone (>= 175px) */
const VerticalTopHook: React.FC<{ eyebrow: string; headline: string; accent?: string }> = ({
  eyebrow,
  headline,
  accent = EDITORIAL.oxidizedBrass,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 20, stiffness: 165 } });
  const eyebrowColor = accent === EDITORIAL.signalCrimson ? EDITORIAL.crimsonText : accent;

  return (
    <div
      style={{
        position: "absolute",
        top: 168,
        left: SAFE_9X16.left,
        right: SAFE_9X16.right,
        opacity: enter,
        transform: `translateY(${(1 - enter) * 18}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 3.0,
          color: eyebrowColor,
          textTransform: "uppercase",
          textShadow: "0 3px 14px rgba(0,0,0,0.95)",
          marginBottom: 8,
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          fontFamily: FONTS.condensed,
          fontSize: 60,
          fontWeight: 700,
          lineHeight: 0.96,
          letterSpacing: 0.5,
          color: EDITORIAL.boneWhite,
          textTransform: "uppercase",
          textShadow: "0 6px 28px rgba(0,0,0,0.95)",
        }}
      >
        {headline}
      </div>
      <div style={{ width: 130, height: 3.5, backgroundColor: accent, marginTop: 14 }} />
    </div>
  );
};

/** VBeat 1 (Frame 0 v7.4 MacroPortalZoom on NATIVE 4K VERTICAL Moon Zoom B-Roll — ZERO cream!) */
const VBeat01MacroPortalColdOpen: React.FC = () => (
  <MacroPortalZoom
    vertical
    videoSrc="media/ep10/broll_v01_moon_crater_zoom_v.mp4"
    imageSrc="media/ep10/ep10_thumb_hero.jpg"
    metricBadge="ZERO CLOUDS • 1,361 W/M² SUN"
    headline="WHY SOLAR DIES ON THE MOON"
    subline="LANDERS FREEZE SOLID INSIDE 14 DAYS"
    accent={EDITORIAL.oxidizedBrass}
  />
);

/** VBeat 2: Vertical v7.4 OrbitalIlluminationArc — 354 Uninterrupted Hours at -180°C (with right-rail-safe camera shift) */
const VBeat02LunarNightFreezeSim: React.FC = () => (
  <AbsoluteFill>
    <ContinuousCameraStage
      worldWidth={1080}
      worldHeight={1920}
      showBlueprintGrid={false}
      keyframes={[
        { frame: 0, fx: 540, fy: 960, zoom: 1.0 },
        { frame: 140, fx: 552, fy: 945, zoom: 1.024 },
        { frame: 320, fx: 546, fy: 968, zoom: 1.012 },
      ]}
    >
      <LunarNightFreezeSim mode="synodic-terminator" vertical />
    </ContinuousCameraStage>
    <VerticalTopHook
      eyebrow="14.7 EARTH DAYS OF DARKNESS"
      headline="354 Hours at -180°C"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 3: Vertical Cryogenic Crash Telemetry Curve (+120°C -> -180°C, 8.93s with ContinuousCameraStage + 2-phase mid-beat shift) */
const VBeat03CryoCrashCurve: React.FC = () => (
  <AbsoluteFill>
    <ContinuousCameraStage
      worldWidth={1080}
      worldHeight={1920}
      showBlueprintGrid={false}
      keyframes={[
        { frame: 0, fx: 540, fy: 960, zoom: 1.0 },
        { frame: 135, fx: 552, fy: 946, zoom: 1.024 },
        { frame: 270, fx: 545, fy: 968, zoom: 1.012 },
      ]}
    >
      <LunarNightFreezeSim mode="cryo-crash-curve" vertical />
    </ContinuousCameraStage>
    <VerticalTopHook
      eyebrow="40 KW FOUR-ASTRONAUT BASE"
      headline="14.2 MWh Needed Overnight"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4: Vertical 95-Ton Battery Wall & Airliner Mass Comparator (with right-rail-safe camera push) */
const VBeat04BatteryMassWall: React.FC = () => (
  <AbsoluteFill>
    <ContinuousCameraStage
      worldWidth={1080}
      worldHeight={1920}
      showBlueprintGrid={false}
      keyframes={[
        { frame: 0, fx: 540, fy: 960, zoom: 1.0 },
        { frame: 150, fx: 552, fy: 945, zoom: 1.024 },
        { frame: 340, fx: 546, fy: 968, zoom: 1.012 },
      ]}
    >
      <BatteryMassWallSim mode="storage-mass-math" vertical />
    </ContinuousCameraStage>
    <VerticalTopHook
      eyebrow="150 WH/KG · $1M+ PER KG LAUNCH"
      headline="95 Tons of Space Batteries"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 5: Vertical Electrostatic 20-Micron Volcanic Glass Dust Levitation */
const VBeat05ElectrostaticDustSim: React.FC = () => (
  <AbsoluteFill>
    <RegolithDustTrapSim mode="electrostatic-levitation" vertical />
    <VerticalTopHook
      eyebrow="20-MICRON VOLCANIC GLASS"
      headline="Charged Dust Scratches Panels"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Outro): Vertical DepthLayeredHero on EMPTY Lunar Plains + Solar Cell Cutout (2nd of 2 max uses) */
const VBeat06BlueprintOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep10/empty_lunar_plains_night.jpg"
      fgCutoutSrc="media/ep10/solar_cell_frosted_cutout.png"
      giantBackText="-180°C"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={295}
      giantTopPx={490}
      fgWidthPx={540}
      fgBottomPx={560}
      bgDarken={0.34}
      cameraDirection="pull-out"
    />
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 540,
        backgroundImage:
          "linear-gradient(180deg, transparent 0%, rgba(7, 11, 18, 0.72) 28%, rgba(7, 11, 18, 0.96) 60%, #070B12 100%)",
        pointerEvents: "none",
      }}
    />
    <VerticalTopHook
      eyebrow="FULL LUNAR POWER BLUEPRINT"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep10Teaser1Vertical: React.FC = () => {
  const t = getEp10Teaser("teaser1");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const durs = computeTransitionDurations(t.beats, TRANSITION_FRAMES, t.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <VBeat01MacroPortalColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02LunarNightFreezeSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03CryoCrashCurve />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04BatteryMassWall />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <VBeat05ElectrostaticDustSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <VBeat06BlueprintOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={t.words} mode="karaoke9x16" />

      <Audio src={staticFile(t.narrationFile)} volume={1.0} />
      <Audio src={staticFile(t.bgmFile)} volume={0.28} />
      <Sequence from={0} durationInFrames={42}>
        <Audio src={staticFile("audio/sfx/chapter_sting.wav")} volume={0.5} />
      </Sequence>
      {triggers.map((tr, i) => (
        <Sequence key={i} from={tr} durationInFrames={42}>
          <Audio src={staticFile(sfxFiles[i % sfxFiles.length])} volume={0.48} />
        </Sequence>
      ))}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
