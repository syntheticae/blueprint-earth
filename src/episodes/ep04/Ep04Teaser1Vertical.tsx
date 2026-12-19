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
  directionalMaskSweep,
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
import { StealthWorkbenchDissection } from "./StealthWorkbenchDissection";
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
const VBeat01KineticB2Slam: React.FC = () => (
  <LiveFootageKineticSlam
    vertical
    videoSrc="media/ep04/broll_05_teaser1_vert.mp4"
    imageSrc="media/ep04/ep04_fullbleed_stealth_hero.jpg"
    eyebrow="150 TONS // 0.001 M² RADAR"
    lines={["52M BOMBER.", "BUMBLEBEE ECHO."]}
    accent={EDITORIAL.oxidizedBrass}
  />
);

/** VBeat 2 (Naive Fail -> RCS Shrinkage HUD): Dynamic RCS Sphere Shrinkage (100 m² -> 0.001 m²) */
const VBeat02RcsShrinkage: React.FC = () => (
  <AbsoluteFill>
    <RadarWaveSim mode="rcs-hud" vertical />
    <VerticalTopHook
      eyebrow="NOT BLACK PAINT"
      headline="100,000× Smaller Echo"
      accent={EDITORIAL.crimsonText}
    />
  </AbsoluteFill>
);

/** VBeat 3 (Mechanism Sim): Phased-Array Specular Deflection Simulator (90° Corner vs 35° Chine) */
const VBeat03DeflectionSim: React.FC = () => (
  <AbsoluteFill>
    <RadarWaveSim mode="deflection" vertical />
    <VerticalTopHook
      eyebrow="1962 EDGE-WAVE EQUATION"
      headline="Bounce Radar Into Sky"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4 (Human Analogy): Grounded RAM Honeycomb Composite Cutout on Blueprint Workbench */
const VBeat04RamHoneycomb: React.FC = () => (
  <AbsoluteFill>
    <StealthWorkbenchDissection
      vertical
      specimenSrc="media/ep04/ram_honeycomb_cutout.png"
      specimenWidthPx={680}
    />
    <VerticalTopHook
      eyebrow="IRON-FERRITE RAM SKIN"
      headline="Turns Radar Into Heat"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 5 (Stakes): Vertical Serpentine S-Duct RAM Attenuation Simulator (-38 dB) */
const VBeat05SDuctSim: React.FC = () => (
  <AbsoluteFill>
    <RadarWaveSim mode="s-duct" vertical />
    <VerticalTopHook
      eyebrow="4 BURIED JET TURBINES"
      headline="Trapped Past -38 dB"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Bridge Outro): Vertical DepthLayeredHero on EMPTY Twilight Sky + B-21 Raider Cutout */
const VBeat06Outro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep04/empty_twilight_sky.jpg"
      fgCutoutSrc="media/ep04/b21_raider_cutout.png"
      giantBackText="BLUEPRINT"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={174}
      giantTopPx={715}
      fgWidthPx={920}
      fgBottomPx={785}
      bgDarken={0.34}
      cameraDirection="pull-out"
    />
    <VerticalTopHook
      eyebrow="FULL PHYSICS BREAKDOWN"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep04Teaser1Vertical: React.FC = () => {
  const t = getEp04Teaser("teaser1");
  const frame = useCurrentFrame();
  const seqDurs = computeTransitionDurations(t.beats, TRANSITION_FRAMES, t.durationFrames);
  const triggers = computeTransitionTriggerFrames(seqDurs, TRANSITION_FRAMES);
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/shutter-modern.wav",
    "audio/sfx/sonar_ping.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={seqDurs[0]}>
          <VBeat01KineticB2Slam />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={hardBeatFlashCut({ flashColor: EDITORIAL.blueprintNavy })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[1]}>
          <VBeat02RcsShrinkage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={architecturalSplitPush({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[2]}>
          <VBeat03DeflectionSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={shutterIrisWipe({ centerX: "48%", centerY: "48%" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[3]}>
          <VBeat04RamHoneycomb />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={directionalMaskSweep({ slantPct: 14 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[4]}>
          <VBeat05SDuctSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={matchCutZoom({ origin: "50% 48%" })}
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

export const _t1TransitionRef = blueprintFoldReveal;
