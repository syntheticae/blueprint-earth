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
  GroundedCutout,
  hardBeatFlashCut,
  LiveFootageKineticSlam,
  matchCutZoom,
  shutterIrisWipe,
} from "../../components/v6";
import {
  computeTransitionDurations,
  computeTransitionTriggerFrames,
} from "../../lib/autoBeatTimeline";
import { RadarWaveSim } from "./RadarWaveSim";
import { ThermalExhaustSim } from "./ThermalExhaustSim";
import { StealthBlueprintStage } from "./StealthBlueprintStage";
import { getEp04Teaser } from "./ep04Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const TRANSITION_FRAMES = 14;

/** Clean 9:16 top editorial hook lockup strictly respecting SAFE_9X16 right rail (>= 175px) */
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
        top: 175,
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
      <div style={{ width: 132, height: 3.5, backgroundColor: accent, marginTop: 14 }} />
    </div>
  );
};

/** VBeat 1 (Frame 0 Mandatory Moving B-Roll + Assigned LiveFootageKineticSlam Archetype — ZERO cream newsprint!) */
const VBeat01KineticNoTail: React.FC = () => (
  <LiveFootageKineticSlam
    vertical
    videoSrc="media/ep04/broll_06_teaser2_vert.mp4"
    imageSrc="media/ep04/ep04_fullbleed_stealth_hero.jpg"
    eyebrow="STEALTH ENGINEERING PARADOX"
    lines={["NO TAILFIN.", "NO RUDDER.", "40 HZ MATH."]}
    accent={EDITORIAL.oxidizedBrass}
  />
);

/** VBeat 2 (Naive Fail): Vertical Phased-Array 90° Tailfin Corner Reflector Simulator */
const VBeat02TailfinMirror: React.FC = () => (
  <AbsoluteFill>
    <RadarWaveSim mode="deflection" vertical />
    <VerticalTopHook
      eyebrow="90° VERTICAL TAILFIN"
      headline="Giant Radar Mirror"
      accent={EDITORIAL.crimsonText}
    />
  </AbsoluteFill>
);

/** VBeat 3 (Mechanism Sim): Vertical ContinuousCameraStage Tailless Split Drag-Rudder World */
const VBeat03SplitDragRudders: React.FC = () => (
  <AbsoluteFill>
    <StealthBlueprintStage mode="tailless-fbw" vertical />
    <VerticalTopHook
      eyebrow="4 VOTING COMPUTERS"
      headline="40 Corrections / Sec"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4 (Human Analogy): Vertical Dorsal Ceramic Thermal Exhaust Suppression Simulator */
const VBeat04ThermalTrough: React.FC = () => (
  <AbsoluteFill>
    <ThermalExhaustSim vertical />
    <VerticalTopHook
      eyebrow="910°C JET EXHAUST"
      headline="Hidden Over The Wing"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 5 (Stakes): Grounded Quad-Redundant Fly-By-Wire Computer Cutout on Aerospace Workbench */
const VBeat05AvionicsCore: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian }}>
    <CinemaMediaPlate
      imageSrc="media/ep04/desk_blueprint_stealth_blur.jpg"
      preset="dolly-in"
      darken={0.50}
      lightBeam="brass"
      particles={false}
      seed="ep04-t2-b5"
    />
    <GroundedCutout
      baseSrc="media/ep04/avionics_fbw_cutout.png"
      widthPx={660}
      bottomPx={630}
      enterFrame={6}
      lightWrapTint="rgba(200, 155, 84, 0.25)"
      contactShadowOpacity={0.82}
    />
    <VerticalTopHook
      eyebrow="HUMAN REFLEX: 250 MS"
      headline="Silicon Reacts in 25 ms"
      accent={EDITORIAL.crimsonText}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Bridge Outro): Vertical DepthLayeredHero on EMPTY Night Runway + B-2 Spirit Cutout */
const VBeat06Outro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep04/night_runway_empty.jpg"
      fgCutoutSrc="media/ep04/b2_bomber_cutout.png"
      giantBackText="0.001 M²"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={220}
      giantTopPx={540}
      fgWidthPx={840}
      fgBottomPx={670}
      bgDarken={0.34}
      cameraDirection="pull-out"
    />
    <VerticalTopHook
      eyebrow="FULL BLUEPRINT LIVE NOW"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep04Teaser2Vertical: React.FC = () => {
  const t = getEp04Teaser("teaser2");
  const frame = useCurrentFrame();
  const seqDurs = computeTransitionDurations(t.beats, TRANSITION_FRAMES, t.durationFrames);
  const triggers = computeTransitionTriggerFrames(seqDurs, TRANSITION_FRAMES);
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/page-turn.wav",
    "audio/sfx/hud_tick.wav",
    "audio/sfx/shutter-modern.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={seqDurs[0]}>
          <VBeat01KineticNoTail />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={hardBeatFlashCut({ flashColor: EDITORIAL.blueprintNavy })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[1]}>
          <VBeat02TailfinMirror />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={blueprintFoldReveal({ axis: "Y" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[2]}>
          <VBeat03SplitDragRudders />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={shutterIrisWipe({ centerX: "48%", centerY: "50%" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[3]}>
          <VBeat04ThermalTrough />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={architecturalSplitPush({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[4]}>
          <VBeat05AvionicsCore />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={directionalMaskSweep({ slantPct: 14 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[5]}>
          <VBeat06Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={t.words} mode="karaoke9x16" />

      <Audio src={staticFile(t.narrationFile)} volume={1.0} />
      <Audio src={staticFile(t.bgmFile)} volume={0.28} />
      <Sequence from={0} durationInFrames={45}>
        <Audio src={staticFile("audio/sfx/chapter_sting.wav")} volume={0.5} />
      </Sequence>
      {triggers.map((tFrame, idx) => (
        <Sequence key={idx} from={tFrame} durationInFrames={32}>
          <Audio src={staticFile(sfxFiles[idx % sfxFiles.length])} volume={0.46} />
        </Sequence>
      ))}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};

export const _t2TransitionRef = matchCutZoom;
