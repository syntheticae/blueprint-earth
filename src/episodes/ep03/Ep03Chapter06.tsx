import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { BlueprintLogoMark, DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  BlueprintCaliperCallout,
  CinemaMediaPlate,
  CinemaMinimalHud,
  EditorialHeroStat,
} from "../../components/CinemaCameraRig";
import {
  ArchivalPolaroidCard,
  TiltShiftNewspaperSpread,
} from "../../components/TactilePrintEngine";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { whipPan } from "../../components/remocn/whip-pan";
import { zoomBlur } from "../../components/remocn/zoom-blur";
import { pushThrough } from "../../components/remocn/push-through";
import { Ep03WorkbenchDissection } from "./Ep03WorkbenchDissection";
import { XRayLoupeWipe } from "./XRayLoupeWipe";
import { getEp03Chapter } from "./ep03Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): Two-Story High-NA Cleanroom Bay + Chapter 06 Editorial Lockup */
const Beat01HighNaColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [190, 232], [1, 0], CLAMP);
  const lineW = interpolate(frame, [14, 48], [0, 350], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep03/high_na_cleanroom_bay.jpg"
        preset="dolly-in"
        darken={0.30}
        lightBeam="brass"
        gradeFilter="saturate(0.62) contrast(1.16)"
        seed="ep03-ch06-b01"
      />
      <CinemaMinimalHud
        leftText="CHAPTER 06 // NEXT FRONTIER"
        rightText="TWINSCAN EXE:5000 · HIGH-NA EUV"
        accent={EDITORIAL.oxidizedBrass}
      />
      <div
        style={{
          position: "absolute",
          top: 148,
          left: 96,
          opacity: titleIn * titleOut,
          transform: `translateY(${(1 - titleIn) * 24}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 4,
            color: EDITORIAL.oxidizedBrass,
            marginBottom: 12,
            textShadow: "0 2px 12px rgba(0,0,0,0.92)",
          }}
        >
          CHAPTER 06 // SUB-2NM ERA
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 92,
            fontWeight: 700,
            lineHeight: 0.94,
            color: EDITORIAL.boneWhite,
            textTransform: "uppercase",
            textShadow: "0 12px 42px rgba(0,0,0,0.92)",
          }}
        >
          HIGH-NA &amp; THE
          <br />
          ATOMIC LIMIT
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.oxidizedBrass, marginTop: 20 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World B): 150 Metric Tons · Two Stories Tall · $380M Price Tag */
const Beat02HighNaScale: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep03/high_na_cleanroom_bay.jpg"
      preset="pan-left"
      darken={0.24}
      lightBeam="brass"
      gradeFilter="saturate(0.64) contrast(1.15)"
      seed="ep03-ch06-b02"
    />
    <CinemaMinimalHud
      leftText="TWINSCAN EXE ARCHITECTURE"
      rightText="2 STORIES TALL · $380M PER UNIT"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 145 }}>
      <EditorialHeroStat
        eyebrow="MONOLITHIC MACHINE WEIGHT"
        value="150 TONS"
        subline="Standing two stories tall — pushing lithography physics to the atomic edge of silicon."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={14}
      />
    </div>
    <BlueprintCaliperCallout
      x1={420}
      y1={740}
      x2={1480}
      y2={740}
      label="0.33 NA  →  0.55 HIGH-NA LEAP"
      sublabel="PRINTS 8 NM FEATURES IN A SINGLE EXPOSURE FLASH"
      color={EDITORIAL.boneWhite}
      delayFrames={44}
    />
  </AbsoluteFill>
);

/** Beat 3 (SIGNATURE UPGRADE): Brass Vernier Split-Wipe — High-NA 0.55 Optical Column Scan */
const Beat03HighNaXRaySplit: React.FC = () => (
  <AbsoluteFill>
    <XRayLoupeWipe
      exteriorSrc="media/ep03/euv_cleanroom_closed.jpg"
      xraySrc="media/ep03/euv_internal_xray_blueprint.jpg"
      mode="split-wipe"
      schematicMode="full-euv"
      sweepFrom={0.18}
      sweepTo={0.86}
      loupeBadge="HIGH-NA SCAN // 0.55 APERTURE · 8 NM RESOLUTION"
      callouts={[
        { xFrac: 0.49, yFrac: 0.30, label: "0.55 HIGH-NA OPTICS", spec: "ANAMORPHIC ZEISS BARREL", accent: "brass" },
        { xFrac: 0.42, yFrac: 0.56, label: "8 NM SINGLE FLASH", spec: "UNLOCKS SUB-2NM AI CHIPS", accent: "crimson" },
      ]}
    />
    <CinemaMinimalHud
      leftText="NUMERICAL APERTURE UPGRADE"
      rightText="0.33 → 0.55 ANAMORPHIC OPTICS"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (World A/B Tactile): Workbench Dissection of High-NA Anamorphic Projection Optics Barrel */
const Beat04HighNaBarrelWorkbench: React.FC = () => (
  <AbsoluteFill>
    <Ep03WorkbenchDissection
      specimenSrc="media/ep03/high_na_optics_cutout.png"
      specimenWidthPx={410}
      seed="ep03-highna-bench"
      callouts={[
        {
          label: "0.55 ANAMORPHIC COLUMN",
          sub: "LARGEST PRECISION OPTICS EVER MADE",
          x: 200,
          y: 235,
          arrowFrom: { x: 250, y: 58 },
          arrowTo: { x: 640, y: 175 },
          delay: 22,
        },
        {
          label: "CRYO THERMAL SHIELDING",
          sub: "ZERO NANOMETER DRIFT",
          x: 1215,
          y: 250,
          arrowFrom: { x: 20, y: 58 },
          arrowTo: { x: -185, y: 195 },
          delay: 64,
        },
        {
          label: "SUB-2NM AI FRONTIER",
          sub: "ANGSTROM-ERA PROCESSORS",
          x: 1200,
          y: 710,
          arrowFrom: { x: 20, y: -26 },
          arrowTo: { x: -175, y: -115 },
          delay: 108,
        },
      ]}
      scribbleRect={{ left: 775, top: 360, width: 370, height: 290, delay: 145 }}
    />
    <CinemaMinimalHud
      leftText="WORKBENCH DISSECTION // SPECIMEN 06"
      rightText="HIGH-NA PROJECTION OPTICS BARREL"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (World A): Archival Broadsheet — Nuclear-Grade Geopolitical Export Controls */
const Beat05GeopoliticalPrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="GLOBAL GEOPOLITICS LEDGER"
    issueCode="EXPORT CONTROL // SEC. VI"
    headline="THE STRATEGIC CHOKEPOINT"
    leadBefore="High-NA lithography turns one quiet Dutch industrial park into the world's most fiercely guarded"
    leadHighlight="strategic economic chokepoint"
    leadAfter="governed by international export controls rivaling nuclear technology."
    highlightStartFrame={30}
    photoSrc="media/ep03/euv_cleanroom_closed.jpg"
    figureCaption="FIG 6.1 // VELDHOVEN SOVEREIGN EXPORT CORRIDOR"
    fillerTop="Access to sub-two-nanometer compute capacity defines national defense, frontier AI training, and global capital flows."
    fillerBottom="Control over a single lithography supply chain now carries the diplomatic weight of an entire industrial era."
    stampText="EXPORT CONTROLLED"
    stampFrame={155}
  />
);

/** Beat 6 (World A/B Hybrid): Pre-Baked Blurred Wafer + Closing Tribute Polaroids */
const Beat06ClosingTributePolaroids: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep03/silicon_wafer_blur.jpg"
      preset="dolly-in"
      darken={0.54}
      lightBeam="brass"
      gradeFilter="saturate(0.48) contrast(1.14)"
      seed="ep03-ch06-b06"
    />
    <CinemaMinimalHud
      leftText="INSIDE EVERY MODERN PROCESSOR"
      rightText="PLASMA STAR · GERMAN MIRRORS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div
      style={{
        position: "absolute",
        top: 108,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <EditorialHeroStat
        eyebrow="THE ENGINE BEHIND MODERN SILICON"
        value="HUMAN INGENUITY"
        subline="A 500,000°C tin star and atomic German mirrors etched the brain inside your pocket."
        accent={EDITORIAL.oxidizedBrass}
        align="center"
        delayFrames={10}
      />
    </div>
    <ArchivalPolaroidCard
      imageSrc="media/ep03/tin_plasma_chamber.jpg"
      caption="500,000°C TIN STAR"
      tag="50 KHZ"
      enterFrame={18}
      rotateDeg={-3.0}
      width={450}
      height={265}
      monochrome={false}
      seed="ep03-ch06-pol1"
      style={{ left: 255, bottom: 136 }}
    />
    <ArchivalPolaroidCard
      imageSrc="media/ep03/zeiss_mirror_cleanroom.jpg"
      caption="ATOMIC BRAGG MIRRORS"
      tag="0.1 MM"
      enterFrame={64}
      rotateDeg={2.8}
      width={450}
      height={265}
      monochrome
      seed="ep03-ch06-pol2"
      style={{ right: 255, bottom: 144 }}
    />
  </AbsoluteFill>
);

/** Beat 7 (World B Signature Finale): DepthLayeredHero on EMPTY Cleanroom Corridor + High-NA Optics Barrel */
const Beat07BlueprintOutro: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep03/cleanroom_corridor_empty.jpg"
    fgCutoutSrc="media/ep03/high_na_optics_cutout.png"
    giantBackText="2 NM"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={415}
    giantTopPx={195}
    topHeadline="BLUEPRINT EARTH"
    topEyebrow="SUBSCRIBE FOR THE NEXT HIDDEN SYSTEM"
    topAccentColor={EDITORIAL.signalCrimson}
    fgWidthPx={440}
    fgBottomPx={-18}
    bgDarken={0.40}
    cameraDirection="pull-out"
  />
);

export const Ep03Chapter06: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp03Chapter("ch06");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.52, dur: 48 },
    { from: 242, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 584, file: "audio/sfx/switch.wav", vol: 0.46, dur: 24 },
    { from: 916, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 1268, file: "audio/sfx/page-turn.wav", vol: 0.50, dur: 30 },
    { from: 1590, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 1654, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 1932, file: "audio/sfx/chapter_sting.wav", vol: 0.54, dur: 48 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 18, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 260+360+350+370+340+360+400 - (6*18) = 2440 - 108 = 2332f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={260}>
          <Beat01HighNaColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={360}>
          <Beat02HighNaScale />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={350}>
          <Beat03HighNaXRaySplit />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={370}>
          <Beat04HighNaBarrelWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={340}>
          <Beat05GeopoliticalPrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={360}>
          <Beat06ClosingTributePolaroids />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={400}>
          <Beat07BlueprintOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 22 : undefined} />

      {standalone && (
        <>
          <Audio src={staticFile(ch.narrationFile)} volume={1.0} />
          <Audio src={staticFile(ch.bgmFile)} volume={0.28} />
          {sfxCues.map((cue, idx) => (
            <Sequence key={idx} from={cue.from} durationInFrames={cue.dur}>
              <Audio src={staticFile(cue.file)} volume={cue.vol} />
            </Sequence>
          ))}
        </>
      )}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
