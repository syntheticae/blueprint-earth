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
import {
  ArchivalPolaroidCard,
  TapedDeskCableAnatomy,
  TiltShiftNewspaperSpread,
} from "../../components/TactilePrintEngine";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { whipPan } from "../../components/remocn/whip-pan";
import { zoomBlur } from "../../components/remocn/zoom-blur";
import { pushThrough } from "../../components/remocn/push-through";
import { ScribbleCircle } from "../../components/remocn/scribble-circle";
import { getEp01Teaser } from "./ep01Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Clean editorial vertical top lockup inside Reels/Shorts safe zone (y >= 175px) — strict 2-color restraint */
const VerticalTopHook: React.FC<{ eyebrow: string; headline: string; accent?: string }> = ({
  eyebrow,
  headline,
  accent = EDITORIAL.oxidizedBrass,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 20, stiffness: 160 } });

  return (
    <div
      style={{
        position: "absolute",
        top: 175,
        left: 58,
        right: 120,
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
          color: accent,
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
          fontSize: 66,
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

/** VBeat 1 (World A): Vertical Macro Tilt-Shift Archival Broadsheet + Live Marker + Satellite Cutout */
const VBeat01ArchivalSatellites: React.FC = () => (
  <TiltShiftNewspaperSpread
    vertical
    masthead="INFRASTRUCTURE CHRONICLE"
    issueCode="DOSSIER // 01"
    headline="THE SATELLITE MYTH"
    leadBefore="Almost everyone believes global data bounces off"
    leadHighlight="satellites in orbit"
    leadAfter="— yet space carries under one percent."
    highlightStartFrame={36}
    photoSrc="media/ep01/shot02_orbital_satellites.jpg"
    cutoutSrc="media/ep01_v3/satellite_cutout.png"
    stampText="< 1% USES SPACE"
    stampFrame={146}
  />
);

/** VBeat 2 (World B): Vertical Zero-Flash MapLibre Flyover — Bone White Fiber + Crimson Suez Chokepoint */
const VBeat02MapFlyover: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={[
        [-74.006, 40.7128],
        [-30.0, 47.0],
        [-5.69, 50.07],
        [32.55, 29.97],
      ]}
      markers={[
        { name: "NEW YORK", coords: [-74.006, 40.7128], role: "hub" },
        { name: "UK HUB", coords: [-5.69, 50.07], role: "hub" },
        { name: "SUEZ", coords: [32.55, 29.97], role: "choke" },
      ]}
      lineColor={EDITORIAL.boneWhite}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <VerticalTopHook
      eyebrow="INTERCONTINENTAL DATA"
      headline="99% Runs Underwater"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 3 (World A/B Hybrid): $10 Trillion Optical Vault + Taped Archival Polaroid Drop */
const VBeat03FinancialVault: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01/shot05_financial_datacenter.jpg"
      preset="dolly-in"
      darken={0.52}
      lightBeam="brass"
      gradeFilter="saturate(0.45) contrast(1.12) blur(3px)"
      seed="t1-b3"
    />
    <VerticalTopHook
      eyebrow="GLOBAL BANKING BACKBONE"
      headline="$10 Trillion Every Day"
      accent={EDITORIAL.oxidizedBrass}
    />
    <ArchivalPolaroidCard
      imageSrc="media/ep01/shot05_financial_datacenter.jpg"
      caption="SUBSEA LANDING VAULT"
      tag="SWIFT"
      enterFrame={18}
      rotateDeg={-2.6}
      width={720}
      height={430}
      monochrome={false}
      seed="t1-pol-vault"
      style={{ left: 165, top: 530 }}
    />
  </AbsoluteFill>
);

/** VBeat 4 (World B): Garden Hose Macro Comparison — Bone White + Oxidized Brass */
const VBeat04GardenHose: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01/shot09_garden_hose_cable.jpg"
      preset="pan-left"
      darken={0.22}
      lightBeam="brass"
      gradeFilter="saturate(0.68) contrast(1.12)"
      particles={false}
      objectPosition="82% 50%"
      seed="t1-b4"
    />
    <VerticalTopHook
      eyebrow="17–21 MM WIDE"
      headline="Thin as a Garden Hose"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 5 (World B Signature): Vertical 3-Plane DepthLayeredHero — Giant "8,000M" BEHIND Titanic Wreck! */
const VBeat05AbyssalDepthHero: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep01/shot03_ocean_surface_dive.jpg"
      fgCutoutSrc="media/ep01_v3/titanic_bow_cutout.png"
      giantBackText="8,000M"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.9}
      giantFontSize={290}
      giantTopPx={560}
      fgWidthPx={980}
      fgBottomPx={320}
      bgDarken={0.58}
      cameraDirection="push-in"
    />
    <VerticalTopHook
      eyebrow="ABYSSAL PLAIN"
      headline="8 Kilometers Underwater"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (World B): Submarine Hull Implosion — Single Signal Crimson Accent + Damped Impact Shake */
const VBeat06SubmarineCrush: React.FC = () => {
  const frame = useCurrentFrame();
  const decay = Math.exp(-frame / 8.5);
  const sx = decay * Math.sin(frame * 2.5) * 18;
  const sy = decay * Math.cos(frame * 3.1) * 14;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: EDITORIAL.obsidian }}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) scale(${1 + decay * 0.03})` }}>
        <CinemaMediaPlate
          imageSrc="media/ep01/shot08_submarine_crush.jpg"
          preset="tension-push"
          darken={0.24}
          lightBeam="crimson"
          gradeFilter="saturate(0.54) contrast(1.18)"
          seed="t1-b6"
        />
      </AbsoluteFill>
      <VerticalTopHook
        eyebrow="800 ATMOSPHERES"
        headline="Flattens Steel Submarines"
        accent={EDITORIAL.signalCrimson}
      />
      <div style={{ position: "absolute", left: 260, top: 680, pointerEvents: "none" }}>
        <ScribbleCircle
          width={480}
          height={340}
          color={EDITORIAL.signalCrimson}
          strokeWidth={11}
          delay={16}
          durationSteps={9}
          seed="t1-crush-ring"
        />
      </div>
    </AbsoluteFill>
  );
};

/** VBeat 7 (World A/B Climax): Vertical Taped Engineer's Desk + Photoreal Cable Cutout (ZERO Toy Three.js!) */
const VBeat07TapedDeskAnatomy: React.FC = () => {
  const frame = useCurrentFrame();
  const specs = [
    { start: 0, label: "LAYER 01 // CORE", title: "Hair-Thin Silica Glass", accent: EDITORIAL.oxidizedBrass, ringX: 830 },
    { start: 105, label: "LAYER 02 // POWER", title: "15,000V Copper Tube", accent: EDITORIAL.oxidizedBrass, ringX: 665 },
    { start: 215, label: "LAYER 03 // ARMOR", title: "Helical Steel Strands", accent: EDITORIAL.boneWhite, ringX: 435 },
    { start: 305, label: "OPTICAL REPEATERS", title: "Boosted Every 70 km · 25 Yrs", accent: EDITORIAL.signalCrimson, ringX: 830 },
  ];
  const activeIdx = Math.max(
    0,
    specs.reduce((acc, s, idx) => (frame >= s.start ? idx : acc), 0),
  );
  const active = specs[activeIdx];

  return (
    <AbsoluteFill>
      <TapedDeskCableAnatomy vertical />
      <VerticalTopHook
        eyebrow={active.label}
        headline={active.title}
        accent={active.accent}
      />
      {/* Dynamic single-accent ScribbleCircle gliding to highlight each real physical zone along the specimen */}
      <div
        style={{
          position: "absolute",
          left: active.ringX - 110,
          top: 810,
          pointerEvents: "none",
        }}
      >
        <ScribbleCircle
          key={activeIdx}
          width={220}
          height={180}
          color={EDITORIAL.signalCrimson}
          strokeWidth={8}
          delay={6}
          durationSteps={8}
          seed={`t1-zone-${activeIdx}`}
        />
      </div>
    </AbsoluteFill>
  );
};

/** VBeat 8 (World B Signature): Vertical 3-Plane DepthLayeredHero — Giant "BLUEPRINT" BEHIND Cable Ship Cutout! */
const VBeat08ShipDepthOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep01_v3/stormy_atlantic_sea.jpg"
      fgCutoutSrc="media/ep01_v3/cable_ship_cutout.png"
      giantBackText="BLUEPRINT"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={235}
      giantTopPx={575}
      fgWidthPx={1040}
      fgBottomPx={410}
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

export const Ep01Teaser1Vertical: React.FC = () => {
  const t = getEp01Teaser("teaser1");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.5, dur: 45 },
    { from: 146, file: "audio/sfx/shutter-modern.wav", vol: 0.48, dur: 24 },
    { from: 192, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
    { from: 326, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 348, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 458, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 590, file: "audio/sfx/shutter-modern.wav", vol: 0.48, dur: 24 },
    { from: 722, file: "audio/sfx/seismic_impact.wav", vol: 0.6, dur: 54 },
    { from: 854, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
    { from: 1250, file: "audio/sfx/chapter_sting.wav", vol: 0.54, dur: 48 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 211+151+148+148+148+148+412+165 - (7 * 16) = 1531 - 112 = 1419f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={211}>
          <VBeat01ArchivalSatellites />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={151}>
          <VBeat02MapFlyover />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={148}>
          <VBeat03FinancialVault />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={148}>
          <VBeat04GardenHose />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.2, blur: 14 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={148}>
          <VBeat05AbyssalDepthHero />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={148}>
          <VBeat06SubmarineCrush />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={412}>
          <VBeat07TapedDeskAnatomy />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={165}>
          <VBeat08ShipDepthOutro />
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
