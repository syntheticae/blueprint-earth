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
  BlueprintUnfoldStage,
  directionalMaskSweep,
  hardBeatFlashCut,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { AirCollapseThermalSim } from "./AirCollapseThermalSim";
import { ClosedLoopWaterReuseSim } from "./ClosedLoopWaterReuseSim";
import { LiquidCoolingLoopSim } from "./LiquidCoolingLoopSim";
import { EP08_CAD_SCHEMATIC_9X16_LIQUID, getEp08Teaser } from "./ep08Data";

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

/** VBeat 1 (Frame 0 v7.2 BlueprintUnfoldStage + Native 4K Portrait Microchip B-Roll — ZERO cream newsprint!) */
const VBeat01BlueprintUnfoldColdOpen: React.FC = () => (
  <BlueprintUnfoldStage
    vertical
    videoSrc="media/ep08/broll_v01_microchip_circuit_v.mp4"
    imageSrc="media/ep08/ep08_thumb_hero.jpg"
    schematicPath={EP08_CAD_SCHEMATIC_9X16_LIQUID[0]}
    schematicPaths={EP08_CAD_SCHEMATIC_9X16_LIQUID}
    code="120 KW AI RACK · 2026 THERMAL WALL"
    headline="WHY AIR COOLING BREAKS"
    subline="12× HOTTER THAN LEGACY CLOUD RACKS"
    accent={EDITORIAL.oxidizedBrass}
  />
);

/** VBeat 2: Vertical 3,500x Volumetric Heat Capacity & 120 kW Thermal Runaway Simulator */
const VBeat02AirCollapseSim: React.FC = () => (
  <AbsoluteFill>
    <AirCollapseThermalSim mode="air-vs-water-capacity" vertical />
    <VerticalTopHook
      eyebrow="3,500× LESS HEAT CAPACITY"
      headline="115 dB Fan Collapse"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 3: Vertical v7.2 ThermalGradientTube 350-Micron Copper Cold Plate Loop Simulator */
const VBeat03MicroChannelColdPlateSim: React.FC = () => (
  <AbsoluteFill>
    <LiquidCoolingLoopSim mode="microchannel-coldplate" vertical />
    <VerticalTopHook
      eyebrow="350-MICRON COPPER FINS"
      headline="Water Direct On Silicon"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4: Vertical Two-Phase Dielectric Fluorocarbon 50°C Boiling Immersion Bath Simulator */
const VBeat04TwoPhaseImmersionSim: React.FC = () => (
  <AbsoluteFill>
    <LiquidCoolingLoopSim mode="two-phase-immersion" vertical />
    <VerticalTopHook
      eyebrow="TWO-PHASE IMMERSION"
      headline="Boiling Servers At 50°C"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 5: Vertical Sealed 45°C Closed-Loop Dry Cooler Eliminating 5M Gal/Day Evaporative Loss */
const VBeat05ZeroWaterClosedLoopSim: React.FC = () => (
  <AbsoluteFill>
    <ClosedLoopWaterReuseSim mode="evaporative-vs-closedloop" vertical />
    <VerticalTopHook
      eyebrow="45°C WARM-WATER PARADOX"
      headline="Zero Evaporative Waste"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Outro): Vertical DepthLayeredHero on EMPTY Dark Cleanroom Hall + Liquid-Cooled AI Rack Cutout */
const VBeat06BlueprintOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep08/empty_cleanroom_aisle.jpg"
      fgCutoutSrc="media/ep08/liquid_rack_cutout.png"
      giantBackText="1GW"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={315}
      giantTopPx={510}
      fgWidthPx={310}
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
      eyebrow="FULL GIGAWATT BLUEPRINT LIVE"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep08Teaser1Vertical: React.FC = () => {
  const t = getEp08Teaser("teaser1");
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
          <VBeat01BlueprintUnfoldColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02AirCollapseSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03MicroChannelColdPlateSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04TwoPhaseImmersionSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <VBeat05ZeroWaterClosedLoopSim />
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
