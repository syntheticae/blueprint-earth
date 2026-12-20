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
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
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
import { FissionStirlingRadiatorSim } from "./FissionStirlingRadiatorSim";
import { ShackletonRimSolarSim } from "./ShackletonRimSolarSim";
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

/** VBeat 1 (Frame 0 v7.4 MacroPortalZoom on NATIVE 4K VERTICAL Orbital Solar Array B-Roll — ZERO upscale, ZERO cream!) */
const VBeat01MacroPortalPolarOpen: React.FC = () => (
  <MacroPortalZoom
    vertical
    videoSrc="media/ep10/broll_v02_orbital_solar_4k_v.mp4"
    imageSrc="media/ep10/empty_shackleton_crater_rim.jpg"
    metricBadge="SHACKLETON CRATER • 89.9°S"
    headline="86% SUNLIT RIM · -230°C ABYSS"
    subline="WHY NASA IS BUILDING A 40KW LUNAR REACTOR"
    accent={EDITORIAL.oxidizedBrass}
  />
);

/** VBeat 2: Vertical v7.4 OrbitalIlluminationArc Polar Grazing Mode + 160-Hr Winter Eclipse (right-rail-safe camera shift) */
const VBeat02ShackletonEclipseSim: React.FC = () => (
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
      <ShackletonRimSolarSim mode="polar-rim-grazing" vertical />
    </ContinuousCameraStage>
    <VerticalTopHook
      eyebrow="16M VERTICAL SOLAR TOWERS"
      headline="Still Hit 160-Hr Blackouts"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 3: Vertical NASA 40kW Passive 800°C Sodium Heat Pipes + Stirling Core Simulator */
const VBeat03SodiumStirlingCore: React.FC = () => (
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
      <FissionStirlingRadiatorSim mode="sodium-stirling-core" vertical />
    </ContinuousCameraStage>
    <VerticalTopHook
      eyebrow="ZERO MOVING COOLANT PUMPS"
      headline="800°C Sodium + Stirling"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4: Vertical v7.4 VacuumRadiatorFinArray — 13.73s with ContinuousCameraStage + 2-Phase Thermal Balance Shift */
const VBeat04VacuumRadiatorSim: React.FC = () => (
  <AbsoluteFill>
    <ContinuousCameraStage
      worldWidth={1080}
      worldHeight={1920}
      showBlueprintGrid={false}
      keyframes={[
        { frame: 0, fx: 540, fy: 960, zoom: 1.0 },
        { frame: 205, fx: 552, fy: 945, zoom: 1.024 },
        { frame: 410, fx: 546, fy: 968, zoom: 1.012 },
      ]}
    >
      <FissionStirlingRadiatorSim mode="vacuum-t4-radiator" vertical />
    </ContinuousCameraStage>
    <VerticalTopHook
      eyebrow="ZERO AIR CONVECTION IN VACUUM"
      headline="134 M² Infrared Wings"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 5: Full-Bleed NASA Deployable 16m Radiator Reactor Sled Plate (Mid-beat cutaway preventing repetitive contact tiles!) */
const VBeat05RadiatorTowerScalePlate: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep10/lunar_fission_radiator_plate.jpg"
      preset="tension-push"
      darken={0.34}
      lightBeam="bone"
      particles={false}
      seed="ep10-t2-b05"
    />
    <VerticalTopHook
      eyebrow="16 METERS TALL ON OUTRIGGERS"
      headline="10× Taller Than The Core"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Outro): Vertical DepthLayeredHero on EMPTY Shackleton Crater Rim + Vacuum Radiator Wing Cutout (2nd of 2 max uses) */
const VBeat06BlueprintOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep10/empty_shackleton_crater_rim.jpg"
      fgCutoutSrc="media/ep10/vacuum_radiator_wing_cutout.png"
      giantBackText="40KW"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={300}
      giantTopPx={360}
      fgWidthPx={235}
      fgBottomPx={585}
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
      eyebrow="FULL LUNAR REACTOR BLUEPRINT"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep10Teaser2Vertical: React.FC = () => {
  const t = getEp10Teaser("teaser2");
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
          <VBeat01MacroPortalPolarOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02ShackletonEclipseSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03SodiumStirlingCore />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04VacuumRadiatorSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <VBeat05RadiatorTowerScalePlate />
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
