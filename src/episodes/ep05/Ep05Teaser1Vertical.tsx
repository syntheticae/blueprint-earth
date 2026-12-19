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
  directionalMaskSweep,
  hardBeatFlashCut,
  MacroPortalZoom,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { MagneticPinchSim } from "./MagneticPinchSim";
import { PulseVsTokamakComparator } from "./PulseVsTokamakComparator";
import { getEp05Teaser } from "./ep05Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 14;

/** Clean 9:16 Reels/Shorts top editorial lockup respecting right-rail safe zone (>= 175px) */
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
          fontSize: 64,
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

/** VBeat 1 (Frame 0 MacroPortalZoom + Native 9:16 Moving HD Plasma B-Roll — ZERO cream newsprint!) */
const VBeat01MacroPortalHook: React.FC = () => (
  <MacroPortalZoom
    vertical
    videoSrc="media/ep05/broll_v01_plasma_electrode.mp4"
    imageSrc="media/ep05/ep05_thumb_hero.jpg"
    metricBadge="100 NANOSECONDS // NEW MEXICO"
    headline="100-NS STAR"
  />
);

/** VBeat 2: Vertical Tokamak vs 5mm Pulsed Liner Comparator */
const VBeat02TokamakComparator: React.FC = () => (
  <AbsoluteFill>
    <PulseVsTokamakComparator vertical />
    <VerticalTopHook
      eyebrow="23,000 TONS VS 5 MILLIMETERS"
      headline="Skip Holding Plasma Still"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 3: Vertical Animated Lorentz Force J x B Magnetic Pinch Simulator */
const VBeat03LorentzPinchSim: React.FC = () => (
  <AbsoluteFill>
    <MagneticPinchSim mode="lorentz-pinch" vertical />
    <VerticalTopHook
      eyebrow="60 MILLION AMPS IN 100 NS"
      headline="Pure Current Crushes Matter"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 4: Mach 200+ Magnetic Crush — Incandescent Macro Pinched Core */
const VBeat04Mach200Core: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep05/plasma_pinch_core_macro.jpg"
      preset="tension-push"
      darken={0.28}
      lightBeam="brass"
      particles={false}
      seed="ep05-t1-b4"
    />
    <VerticalTopHook
      eyebrow="LORENTZ FORCE // F = J × B"
      headline="200× The Speed of Sound"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 5: 10,000-Tesla Trapped Flux — Native 9:16 High-Voltage Lightning Surge B-Roll */
const VBeat05SolarHeatStakes: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep05/broll_v05_lightning_bolt.mp4"
      imageSrc="media/ep05/ep05_thumb_hero.jpg"
      preset="dolly-in"
      darken={0.34}
      lightBeam="brass"
      particles={false}
      seed="ep05-t1-b5"
    />
    <VerticalTopHook
      eyebrow="10,000-TESLA HEAT BOTTLE"
      headline="100 Million Degrees Celsius"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Outro): Vertical DepthLayeredHero on EMPTY Vacuum Chamber + Wire Array Cutout */
const VBeat06BlueprintOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep05/vacuum_chamber_empty.jpg"
      fgCutoutSrc="media/ep05/wire_array_cutout.png"
      giantBackText="60 MA"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={275}
      giantTopPx={470}
      fgWidthPx={510}
      fgBottomPx={520}
      bgDarken={0.36}
      cameraDirection="pull-out"
    />
    <VerticalTopHook
      eyebrow="FULL BREAKDOWN LIVE NOW"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep05Teaser1Vertical: React.FC = () => {
  const t = getEp05Teaser("teaser1");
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
          <VBeat01MacroPortalHook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02TokamakComparator />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03LorentzPinchSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04Mach200Core />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <VBeat05SolarHeatStakes />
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
