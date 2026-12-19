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
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep05WorkbenchDissection } from "./Ep05WorkbenchDissection";
import { MagneticPinchSim } from "./MagneticPinchSim";
import { getEp05Teaser } from "./ep05Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 14;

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

/** VBeat 1 (Frame 0 MacroPortalZoom + Native 9:16 Moving Electric Arc B-Roll — ZERO cream newsprint!) */
const VBeat01MacroArcHook: React.FC = () => (
  <MacroPortalZoom
    vertical
    videoSrc="media/ep05/broll_v02_electric_arc.mp4"
    imageSrc="media/ep05/z_machine_highbay_wide.jpg"
    metricBadge="TIME COMPRESSION // 10⁹ : 1"
    headline="60 MILLION AMPS"
  />
);

/** VBeat 2: Native 9:16 High-Voltage Substation B-Roll — Why Grids Can't Deliver 290 TW Direct */
const VBeat02SubstationLimit: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep05/broll_v04_power_substation.mp4"
      imageSrc="media/ep05/capacitor_bank_oil_tank.jpg"
      preset="dolly-in"
      darken={0.38}
      lightBeam="crimson"
      particles={false}
      seed="ep05-t2-b2"
    />
    <VerticalTopHook
      eyebrow="80–290 TERAWATTS DEMAND"
      headline="10× Earth's Power Grid"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 3: Vertical 60-MA Radial Capacitor Ring & Water Time-Compression Simulator */
const VBeat03CapacitorRingSim: React.FC = () => (
  <AbsoluteFill>
    <MagneticPinchSim mode="capacitor-ring" vertical />
    <VerticalTopHook
      eyebrow="36 OIL MARX BANKS · 2M L WATER"
      headline="Minutes Into 100 Nanoseconds"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4: Vertical DepthLayeredHero on EMPTY Desert Bay + Twisted Vaporized Steel Debris */
const VBeat04VaporizedDebris: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep05/desert_highbay_empty.jpg"
      fgCutoutSrc="media/ep05/vaporized_debris_cutout.png"
      giantBackText="TWISTED"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.9}
      giantFontSize={220}
      giantTopPx={545}
      fgWidthPx={780}
      fgBottomPx={585}
      bgDarken={0.36}
      cameraDirection="push-in"
    />
    <VerticalTopHook
      eyebrow="AFTER ONE 100-NS SHOT"
      headline="Solid Steel Vaporized"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 5: Vertical Workbench Dissecting Next-Gen Solid-State Pulsed Driver Brick */
const VBeat05SolidStateBrick: React.FC = () => (
  <AbsoluteFill>
    <Ep05WorkbenchDissection
      vertical
      specimenSrc="media/ep05/solidstate_brick_cutout.png"
      specimenWidthPx={700}
      eyebrow="NEXT-GEN REPETITIVE PULSED POWER"
      title="SOLID-STATE DRIVER"
    />
    <VerticalTopHook
      eyebrow="NO OIL · NO STEAM TURBINE"
      headline="Regenerative Fusion Power"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Outro): Vertical DepthLayeredHero on EMPTY Vacuum Chamber + Marx Capacitor Cutout */
const VBeat06Outro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep05/vacuum_chamber_empty.jpg"
      fgCutoutSrc="media/ep05/marx_capacitor_cutout.png"
      giantBackText="100 NS"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={265}
      giantTopPx={475}
      fgWidthPx={590}
      fgBottomPx={520}
      bgDarken={0.36}
      cameraDirection="pull-out"
    />
    <VerticalTopHook
      eyebrow="OPEN THE FULL BLUEPRINT"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep05Teaser2Vertical: React.FC = () => {
  const t = getEp05Teaser("teaser2");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const durs = computeTransitionDurations(t.beats, TRANSITION_FRAMES, t.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <VBeat01MacroArcHook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02SubstationLimit />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03CapacitorRingSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04VaporizedDebris />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <VBeat05SolidStateBrick />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "X" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <VBeat06Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={t.words} mode="karaoke9x16" />

      <Audio src={staticFile(t.narrationFile)} volume={1.0} />
      <Audio src={staticFile(t.bgmFile)} volume={0.28} />
      <Sequence from={0} durationInFrames={42}>
        <Audio src={staticFile("audio/sfx/chapter_sting.wav")} volume={0.5} />
      </Sequence>
      {triggers.map((tr, i) => (
        <Sequence key={i} from={tr} durationInFrames={44}>
          <Audio src={staticFile(sfxFiles[i % sfxFiles.length])} volume={0.48} />
        </Sequence>
      ))}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
