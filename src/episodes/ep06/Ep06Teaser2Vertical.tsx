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
  shutterIrisWipe,
  TelemetryCountdownHook,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { NonlinearWaveFocusSim } from "./NonlinearWaveFocusSim";
import { SatelliteSarRadarSim } from "./SatelliteSarRadarSim";
import { getEp06Teaser } from "./ep06Data";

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
          fontSize: 62,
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

/** VBeat 1 (Frame 0 TelemetryCountdownHook + Native 9:16 Seamless Orbital Ocean B-Roll — ZERO cream newsprint!) */
const VBeat01OrbitalCountdownHook: React.FC = () => (
  <TelemetryCountdownHook
    vertical
    videoSrc="media/ep06/broll_v02_orbital_ocean.mp4"
    imageSrc="media/ep06/storm_clouds_orbital.jpg"
    startValue={100}
    targetValue={700}
    unit="KM"
    label="HUNTING 30M ROGUE WAVES FROM ORBIT"
    accent={EDITORIAL.oxidizedBrass}
  />
);

/** VBeat 2: Cyclone Clouds Blind Optical Satellites */
const VBeat02CloudBlindspot: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep06/storm_clouds_orbital.jpg"
      preset="tension-push"
      darken={0.34}
      lightBeam="bone"
      particles={false}
      seed="ep06-t2-b2"
    />
    {/* Top atmospheric contrast scrim so crimson eyebrow reads crisply over bright cyclone cloud tops */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "linear-gradient(180deg, rgba(6, 10, 18, 0.84) 0%, rgba(6, 10, 18, 0.56) 24%, transparent 48%)",
        pointerEvents: "none",
      }}
    />
    <VerticalTopHook
      eyebrow="OPTICAL SATELLITES BLINDED"
      headline="Hidden Beneath Cyclone Clouds"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 3: Vertical Animated C-Band SAR Orbital Scan Simulator */
const VBeat03SarOrbitalSim: React.FC = () => (
  <AbsoluteFill>
    <SatelliteSarRadarSim mode="sar-orbital" vertical />
    <VerticalTopHook
      eyebrow="PROJECT MAXWAVE · C-BAND SAR"
      headline="10+ Monsters In 3 Weeks"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4: Vertical Opposing Agulhas Current Caustic Ship Graveyard Simulator */
const VBeat04AgulhasLensSim: React.FC = () => (
  <AbsoluteFill>
    <NonlinearWaveFocusSim mode="agulhas-caustic" vertical />
    <VerticalTopHook
      eyebrow="2.5 M/S AGULHAS CURRENT"
      headline="Mapping Ocean Ship Graveyards"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 5: Vertical Shipboard Marine X-Band Wave Radar (2-Minute Bridge Warning!) */
const VBeat05XBandWarningSim: React.FC = () => (
  <AbsoluteFill>
    <SatelliteSarRadarSim mode="xband-routing" vertical />
    <VerticalTopHook
      eyebrow="MAST X-BAND WAVE RADAR"
      headline="2-Minute Early Warning"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Outro): Vertical DepthLayeredHero on EMPTY Night Ocean + Sentinel SAR Spacecraft Cutout */
const VBeat06SarOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep06/empty_night_ocean.jpg"
      fgCutoutSrc="media/ep06/sar_satellite_cutout.png"
      giantBackText="SAR"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={310}
      giantTopPx={470}
      fgWidthPx={760}
      fgBottomPx={540}
      bgDarken={0.34}
      cameraDirection="push-in"
    />
    <VerticalTopHook
      eyebrow="FULL BREAKDOWN LIVE NOW"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep06Teaser2Vertical: React.FC = () => {
  const t = getEp06Teaser("teaser2");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const durs = computeTransitionDurations(t.beats, TRANSITION_FRAMES, t.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/sonar_ping.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <VBeat01OrbitalCountdownHook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02CloudBlindspot />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03SarOrbitalSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04AgulhasLensSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <VBeat05XBandWarningSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <VBeat06SarOutro />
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
