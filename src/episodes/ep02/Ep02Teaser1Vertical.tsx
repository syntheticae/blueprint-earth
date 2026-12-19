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
import { EDITORIAL, FONTS } from "../../design/tokens";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { TiltShiftNewspaperSpread } from "../../components/TactilePrintEngine";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { whipPan } from "../../components/remocn/whip-pan";
import { zoomBlur } from "../../components/remocn/zoom-blur";
import { pushThrough } from "../../components/remocn/push-through";
import { ScribbleCircle } from "../../components/remocn/scribble-circle";
import { getEp02Teaser } from "./ep02Data";
import { PanamaElevationLockStepper } from "./PanamaElevationLockStepper";
import { PanamaDeskSpecimenAnatomy } from "./PanamaDeskSpecimenAnatomy";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const isCrimsonAccent = (color?: string): boolean => {
  const c = (color ?? "").toUpperCase();
  return c === "#C81E1E" || c === "#D91E36";
};

/** Reels/Shorts Safe-Zone Vertical Top Hook (top >= 175px, right >= 165px icon rail clearance) */
const VerticalTopHook: React.FC<{ eyebrow: string; headline: string; accent?: string }> = ({
  eyebrow,
  headline,
  accent = EDITORIAL.oxidizedBrass,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 20, stiffness: 160 } });
  const crimsonPill = isCrimsonAccent(accent);

  return (
    <div
      style={{
        position: "absolute",
        top: 175,
        left: 58,
        right: 165,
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
          letterSpacing: 3.2,
          color: crimsonPill ? EDITORIAL.paperWarm : accent,
          backgroundColor: crimsonPill ? EDITORIAL.collageRed : "transparent",
          display: crimsonPill ? "inline-block" : "block",
          padding: crimsonPill ? "4px 12px" : 0,
          textTransform: "uppercase",
          textShadow: crimsonPill ? "none" : "0 3px 14px rgba(0,0,0,0.95)",
          marginBottom: crimsonPill ? 12 : 8,
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          fontFamily: FONTS.condensed,
          fontSize: 64,
          fontWeight: 700,
          lineHeight: 0.98,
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

/** VBeat 1 (World A): Vertical Archival Broadsheet — Busting Flat Trench & Electric Pumps */
const VBeat01PumpMyth: React.FC = () => (
  <TiltShiftNewspaperSpread
    vertical
    masthead="INFRASTRUCTURE CHRONICLE"
    issueCode="DOSSIER // EP02"
    headline="ZERO PUMPS"
    leadBefore="Most think the Panama Canal is flat or powered by"
    leadHighlight="giant electric pumps"
    leadAfter="— neither is true."
    highlightStartFrame={34}
    photoSrc="media/ep02/ep02_ch01_canal_aerial.jpg"
    figureCaption="FIG 1.1 // STEPPED LOCK STAIRCASE"
    fillerTop="Unlike Egypt's flat sea-level trench, Panama rises over a jungle mountain spine."
    fillerBottom="Pure tropical gravity does every ton of lifting without a single pump."
    cutoutSrc="media/ep02/ep02_cutout_water_pump.png"
    stampText="NEITHER IS TRUE"
    stampFrame={195}
  />
);

/** VBeat 2 (World B): Dammed Tropical Valley -> Gatun Lake +26m Above Sea */
const VBeat02GatunDam: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch02_gatun_dam.jpg"
      preset="dolly-in"
      darken={0.22}
      lightBeam="brass"
      gradeFilter="saturate(0.68) contrast(1.14)"
      seed="ep02-t1-b2"
    />
    <VerticalTopHook
      eyebrow="FLOODED MOUNTAIN VALLEY"
      headline="Gatun Lake: +26m High"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 3 (World B): Subway-Sized 5.5m Concrete Culverts Inside Lock Walls */
const VBeat03SubwayCulverts: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch03_culvert_tunnel.jpg"
      preset="tension-push"
      darken={0.2}
      lightBeam="brass"
      gradeFilter="saturate(0.70) contrast(1.14)"
      particles={false}
      seed="ep02-t1-b3"
    />
    <VerticalTopHook
      eyebrow="BURIED INSIDE 18M WALLS"
      headline="Subway-Sized Culverts"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 265, top: 750, pointerEvents: "none" }}>
      <ScribbleCircle
        width={470}
        height={380}
        color={EDITORIAL.signalCrimson}
        strokeWidth={10}
        delay={26}
        durationSteps={9}
        seed="ep02-t1-culvert-ring"
      />
    </div>
  </AbsoluteFill>
);

/** VBeat 4 (VERTICAL SIGNATURE UPGRADE #1): Animated Archival 3-Step Gravity Staircase + Vernier Gauge */
const VBeat04GravityStepper: React.FC = () => (
  <PanamaElevationLockStepper
    vertical
    focusMode="culvert-hydraulics"
    eyebrow="200M LITERS IN 8 MINUTES"
    headline="3-STEP GRAVITY LIFT"
  />
);

/** VBeat 5 (World B): 100,000-Ton Ship Crossing Panama's Mountain Spine */
const VBeat05OverMountains: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch01_canal_aerial.jpg"
      preset="pan-left"
      darken={0.22}
      lightBeam="bone"
      gradeFilter="saturate(0.70) contrast(1.14)"
      seed="ep02-t1-b5"
    />
    <VerticalTopHook
      eyebrow="100,000-TON HULLS"
      headline="Floated Over Mountains"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (World A/B Tactile): 700-Ton Hollow Miter Gate & Valve Specimen Dissection */
const VBeat06MiterGateSpecimen: React.FC = () => (
  <AbsoluteFill>
    <PanamaDeskSpecimenAnatomy
      vertical
      specimenSrc="media/ep02/ep02_cutout_miter_gate.png"
      specimenWidthPx={780}
      specimenPaddingRight={95}
      seed="ep02-t1-miter"
    />
    <VerticalTopHook
      eyebrow="700-TON HOLLOW STEEL"
      headline="Water Pressure Seals It"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 680, top: 755, pointerEvents: "none" }}>
      <ScribbleCircle
        width={215}
        height={245}
        color={EDITORIAL.signalCrimson}
        strokeWidth={9}
        delay={22}
        durationSteps={8}
        seed="ep02-t1-valve-ring"
      />
    </div>
  </AbsoluteFill>
);

/** VBeat 7 (World B Signature Outro): DepthLayeredHero — Genuine 3-Plane Occlusion + Reels/Karaoke Safe Margins */
const VBeat07ShipOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep02/ep02_env_gatun_mist.jpg"
      fgCutoutSrc="media/ep02/ep02_cutout_container_ship.png"
      giantBackText="BLUEPRINT"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={184}
      giantTopPx={820}
      fgWidthPx={880}
      fgBottomPx={560}
      fgLeftPx={40}
      bgDarken={0.34}
      cameraDirection="pull-out"
    />
    <VerticalTopHook
      eyebrow="FULL BREAKDOWN LIVE NOW"
      headline="Blueprint Earth"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

export const Ep02Teaser1Vertical: React.FC = () => {
  const t = getEp02Teaser("teaser1");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.5, dur: 45 },
    { from: 195, file: "audio/sfx/shutter-modern.wav", vol: 0.48, dur: 24 },
    { from: 254, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
    { from: 478, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 707, file: "audio/sfx/switch.wav", vol: 0.5, dur: 24 },
    { from: 986, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 1155, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
    { from: 1324, file: "audio/sfx/chapter_sting.wav", vol: 0.54, dur: 48 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Exact sum: 270+240+245+295+185+185+148 - (6*16) = 1568 - 96 = 1472f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={270}>
          <VBeat01PumpMyth />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={240}>
          <VBeat02GatunDam />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={245}>
          <VBeat03SubwayCulverts />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={295}>
          <VBeat04GravityStepper />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.2, blur: 14 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={185}>
          <VBeat05OverMountains />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={185}>
          <VBeat06MiterGateSpecimen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={148}>
          <VBeat07ShipOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={t.words} mode="karaoke9x16" />

      <Audio src={staticFile(t.narrationFile)} volume={1.0} />
      <Audio src={staticFile(t.bgmFile)} volume={0.28} />
      {sfxCues.map((cue, idx) => (
        <Sequence key={idx} from={cue.from} durationInFrames={cue.dur}>
          <Audio src={staticFile(cue.file)} volume={cue.vol} />
        </Sequence>
      ))}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
