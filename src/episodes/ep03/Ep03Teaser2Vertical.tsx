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
import { MapLibreCableFlyover } from "../../components/MapLibreCableFlyover";
import { TiltShiftNewspaperSpread } from "../../components/TactilePrintEngine";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { whipPan } from "../../components/remocn/whip-pan";
import { zoomBlur } from "../../components/remocn/zoom-blur";
import { pushThrough } from "../../components/remocn/push-through";
import { ScribbleCircle } from "../../components/remocn/scribble-circle";
import { XRayLoupeWipe } from "./XRayLoupeWipe";
import { ASML_GLOBAL_LOGISTICS_ROUTE, getEp03Teaser } from "./ep03Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Clean 9:16 top editorial hook lockup respecting Reels/Shorts safe zones (right >= 175px) */
const VerticalTopHook: React.FC<{ eyebrow: string; headline: string; accent?: string }> = ({
  eyebrow,
  headline,
  accent = EDITORIAL.signalCrimson,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 20, stiffness: 160 } });

  const eyebrowColor = accent === EDITORIAL.signalCrimson ? EDITORIAL.crimsonText : accent;

  return (
    <div
      style={{
        position: "absolute",
        top: 175,
        left: 60,
        right: 178,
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
          lineHeight: 0.98,
          letterSpacing: 0.5,
          color: EDITORIAL.boneWhite,
          textTransform: "uppercase",
          textShadow: "0 6px 28px rgba(0,0,0,0.95)",
        }}
      >
        {headline}
      </div>
      <div
        style={{
          width: 130,
          height: 3.5,
          backgroundColor: accent,
          marginTop: 14,
        }}
      />
    </div>
  );
};

/** VBeat 1 (World A): Vertical Tilt-Shift Broadsheet — Why No Superpower Can Copy ASML */
const VBeat01CopyMythPrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    vertical
    masthead="SUPPLY CHAIN AUDIT"
    issueCode="FILE // EP03-B"
    headline="IMPOSSIBLE TO COPY"
    leadBefore="One Extreme Ultraviolet scanner fuses 100,000 parts from"
    leadHighlight="4,000 specialized suppliers"
    leadAfter="across three continents."
    highlightStartFrame={30}
    photoSrc="media/ep03/high_na_cleanroom_bay.jpg"
    figureCaption="FIG 2 // FINAL INTEGRATION CLEANROOM BAY"
    fillerTop="Even unlimited national budgets struggle to replicate thirty years of proprietary laser and mirror supply lines."
    fillerBottom="Every single machine requires coordinated precision deliveries before assembly even begins."
    stampText="100,000+ PARTS"
    stampFrame={126}
  />
);

/** VBeat 2 (World B): Vertical Zero-Flash MapLibre Logistics Corridor */
const VBeat02GlobalSuppliersMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={ASML_GLOBAL_LOGISTICS_ROUTE}
      markers={[
        { name: "VELDHOVEN", coords: [5.402, 51.419], role: "choke" },
        { name: "DUBAI", coords: [55.27, 25.2], role: "hub" },
        { name: "TAIWAN", coords: [120.968, 24.814], role: "hub" },
      ]}
      center={[76, 34]}
      zoom={1.32}
      lineColor={EDITORIAL.boneWhite}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.oxidizedBrass}
    />
    <VerticalTopHook
      eyebrow="EUROPE · USA · ASIA"
      headline="4,000 Elite Suppliers"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 3 (World B): 747 Nose-Door Loading on Rain-Slicked Night Tarmac */
const VBeat03TarmacLoading: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep03/cargo_747_tarmac_night.jpg"
      preset="dolly-in"
      darken={0.22}
      lightBeam="crimson"
      gradeFilter="saturate(0.68) contrast(1.16)"
      objectPosition="68% 50%"
      seed="ep03-t2-b3"
    />
    <VerticalTopHook
      eyebrow="150 METRIC TONS"
      headline="Torn Into 40 Containers"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 455, top: 685, pointerEvents: "none" }}>
      <ScribbleCircle
        width={420}
        height={320}
        color={EDITORIAL.signalCrimson}
        strokeWidth={10}
        delay={22}
        durationSteps={9}
        seed="ep03-t2-crate-ring"
      />
    </div>
  </AbsoluteFill>
);

/** VBeat 4 (World B Signature): Vertical DepthLayeredHero — "3 × 747" BEHIND Airborne Freighter */
const VBeat04Three747Hero: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep03/empty_night_sky_clouds.jpg"
      fgCutoutSrc="media/ep03/cargo_747_cutout.png"
      giantBackText="3 × 747"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.9}
      giantFontSize={275}
      giantTopPx={535}
      fgWidthPx={980}
      fgBottomPx={740}
      bgDarken={0.34}
      cameraDirection="push-in"
    />
    <VerticalTopHook
      eyebrow="20 TRUCKS · 3 JUMBO JETS"
      headline="Just to Ship ONE Unit"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 5 (SIGNATURE UPGRADE): Vertical Brass Straightedge Split-Wipe Across ASML Hardware */
const VBeat05VerticalSplitWipe: React.FC = () => (
  <AbsoluteFill>
    <XRayLoupeWipe
      vertical
      exteriorSrc="media/ep03/euv_cleanroom_closed.jpg"
      xraySrc="media/ep03/euv_internal_xray_blueprint.jpg"
      mode="split-wipe"
      schematicMode="full-euv"
      sweepFrom={0.18}
      sweepTo={0.82}
      loupeBadge="X-RAY WIPE // REBUILT IN CLEANROOM"
    />
    <VerticalTopHook
      eyebrow="TAIWAN & ARIZONA FABS"
      headline="Reassembled Atom by Atom"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (World B Signature): Vertical DepthLayeredHero — "7.0 G" BEHIND Maglev Wafer Stage */
const VBeat06SevenGStageHero: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep03/cleanroom_corridor_empty.jpg"
      fgCutoutSrc="media/ep03/wafer_stage_cutout.png"
      giantBackText="7.0 G"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={315}
      giantTopPx={530}
      fgWidthPx={880}
      fgBottomPx={650}
      bgDarken={0.42}
      cameraDirection="push-in"
    />
    <VerticalTopHook
      eyebrow="MAGLEV WAFER TABLE"
      headline="Faster Than a Fighter Jet"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 7 (World B Signature): Vertical DepthLayeredHero Outro — "ASML" BEHIND High-NA Barrel */
const VBeat07HighNaOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep03/cleanroom_corridor_empty.jpg"
      fgCutoutSrc="media/ep03/high_na_optics_cutout.png"
      giantBackText="ASML"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={320}
      giantTopPx={535}
      fgWidthPx={410}
      fgBottomPx={560}
      bgDarken={0.40}
      cameraDirection="pull-out"
    />
    <VerticalTopHook
      eyebrow="FULL ENGINEERING STORY"
      headline="Blueprint Earth"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

export const Ep03Teaser2Vertical: React.FC = () => {
  const t = getEp03Teaser("teaser2");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.50, dur: 45 },
    { from: 126, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 204, file: "audio/sfx/page-turn.wav", vol: 0.50, dur: 30 },
    { from: 418, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 652, file: "audio/sfx/cinema_riser.wav", vol: 0.48, dur: 66 },
    { from: 896, file: "audio/sfx/switch.wav", vol: 0.46, dur: 24 },
    { from: 1120, file: "audio/sfx/seismic_impact.wav", vol: 0.54, dur: 54 },
    { from: 1354, file: "audio/sfx/chapter_sting.wav", vol: 0.52, dur: 48 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 220+230+250+260+240+250+214 - (6*16) = 1664 - 96 = 1568f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={220}>
          <VBeat01CopyMythPrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={230}>
          <VBeat02GlobalSuppliersMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={250}>
          <VBeat03TarmacLoading />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={260}>
          <VBeat04Three747Hero />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={240}>
          <VBeat05VerticalSplitWipe />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={250}>
          <VBeat06SevenGStageHero />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={214}>
          <VBeat07HighNaOutro />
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
