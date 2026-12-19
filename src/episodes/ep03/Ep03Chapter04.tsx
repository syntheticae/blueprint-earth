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
  CinemaMediaPlate,
  CinemaMinimalHud,
  EditorialHeroStat,
} from "../../components/CinemaCameraRig";
import { MapLibreCableFlyover } from "../../components/MapLibreCableFlyover";
import {
  ArchivalPolaroidCard,
  TiltShiftNewspaperSpread,
} from "../../components/TactilePrintEngine";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { whipPan } from "../../components/remocn/whip-pan";
import { zoomBlur } from "../../components/remocn/zoom-blur";
import { pushThrough } from "../../components/remocn/push-through";
import { ScribbleCircle } from "../../components/remocn/scribble-circle";
import { Ep03WorkbenchDissection } from "./Ep03WorkbenchDissection";
import { XRayLoupeWipe } from "./XRayLoupeWipe";
import { ASML_EUROPE_ROUTE, getEp03Chapter } from "./ep03Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): Zeiss Metrology Cleanroom Open + Chapter 04 Editorial Lockup */
const Beat01ZeissMirrorOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [190, 232], [1, 0], CLAMP);
  const lineW = interpolate(frame, [14, 48], [0, 350], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep03/zeiss_mirror_cleanroom.jpg"
        preset="dolly-in"
        darken={0.32}
        lightBeam="brass"
        gradeFilter="saturate(0.58) contrast(1.16)"
        seed="ep03-ch04-b01"
      />
      <CinemaMinimalHud
        leftText="CHAPTER 04 // ATOMIC OPTICS"
        rightText="CARL ZEISS SMT · OBERKOCHEN"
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
          CHAPTER 04 // ZEISS BRAGG MIRRORS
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
          THE FLATTEST MIRRORS
          <br />
          ON EARTH
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.oxidizedBrass, marginTop: 20 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World B): Zero-Flash Regional MapLibre Flyover — Veldhoven NL to Oberkochen Germany */
const Beat02EuropeOpticsMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={ASML_EUROPE_ROUTE}
      markers={[
        { name: "VELDHOVEN · ASML", coords: [5.402, 51.419], role: "hub", labelAnchor: "bottom" },
        { name: "OBERKOCHEN · ZEISS", coords: [10.099, 48.785], role: "choke", labelAnchor: "top" },
      ]}
      center={[7.8, 50.1]}
      zoom={4.75}
      lineColor={EDITORIAL.boneWhite}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.oxidizedBrass}
    />
    <CinemaMinimalHud
      leftText="EXCLUSIVE OPTICAL PARTNER"
      rightText="450 KM EUROPEAN PRECISION AXIS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 88, bottom: 158 }}>
      <EditorialHeroStat
        eyebrow="ONLY ONE OPTICS MAKER ON EARTH"
        value="CARL ZEISS"
        subline="Every EUV projection mirror system is forged exclusively in Oberkochen, Germany."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={20}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (World A): Archival Broadsheet — Why Even Silver Mirrors Absorb EUV */
const Beat03BraggBroadsheet: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="QUANTUM OPTICS ARCHIVE"
    issueCode="BRAGG COATING // SEC. IV"
    headline="EVEN SILVER SWALLOWS EUV"
    leadBefore="Ordinary polished mirrors absorb thirteen-point-five nanometer waves whole — forcing Zeiss to deposit"
    leadHighlight="one hundred alternating atomic layers"
    leadAfter="of molybdenum and silicon onto sculpted ultra-low-expansion glass."
    highlightStartFrame={32}
    photoSrc="media/ep03/zeiss_mirror_cleanroom.jpg"
    figureCaption="FIG 4.1 // MULTILAYER BRAGG REFLECTOR SUBSTRATE"
    fillerTop="Refractive lenses fail completely below 150 nanometers, leaving constructive wave interference as the sole optical solution."
    fillerBottom="Each alternating atomic film acts like a microscopic quarter-wave mirror tuned strictly to 13.5 nanometers."
    stampText="100 ATOMIC LAYERS"
    stampFrame={156}
  />
);

/** Beat 4 (World A/B Tactile): Workbench Dissection of Carl Zeiss Multilayer Bragg Mirror Cutout */
const Beat04ZeissWorkbench: React.FC = () => (
  <AbsoluteFill>
    <Ep03WorkbenchDissection
      specimenSrc="media/ep03/zeiss_bragg_mirror_cutout.png"
      specimenWidthPx={620}
      seed="ep03-zeiss-bench"
      callouts={[
        {
          label: "MO / SI BRAGG COATING",
          sub: "100 ATOMIC LAYERS · NANOMETER THICK",
          x: 205,
          y: 230,
          arrowFrom: { x: 220, y: 58 },
          arrowTo: { x: 565, y: 185 },
          delay: 22,
        },
        {
          label: "HEXAPOD ACTUATORS",
          sub: "PICOMETER VIBRATION LOCK",
          x: 1310,
          y: 190,
          arrowFrom: { x: 20, y: 58 },
          arrowTo: { x: -185, y: 215 },
          delay: 68,
        },
        {
          label: "70% REFLECTIVITY",
          sub: "30% LOST AS HEAT EVERY BOUNCE",
          x: 1310,
          y: 770,
          arrowFrom: { x: 10, y: -26 },
          arrowTo: { x: -265, y: -165 },
          delay: 118,
        },
      ]}
      scribbleRect={{ left: 745, top: 325, width: 390, height: 360, delay: 160 }}
    />
    <CinemaMinimalHud
      leftText="WORKBENCH DISSECTION // SPECIMEN 04"
      rightText="ZEISS MULTILAYER BRAGG REFLECTOR"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (World B): Photon Loss Cascade — Less Than 2% Reaches the Silicon Wafer */
const Beat05TwoPercentSurvival: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep03/zeiss_mirror_cleanroom.jpg"
      preset="pan-left"
      darken={0.28}
      lightBeam="crimson"
      gradeFilter="saturate(0.56) contrast(1.18)"
      seed="ep03-ch04-b05"
    />
    <CinemaMinimalHud
      leftText="OPTICAL TRANSMISSION BUDGET"
      rightText="10 MIRROR BOUNCES · 0.70¹⁰ CASCADE"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 150 }}>
      <EditorialHeroStat
        eyebrow="PHOTONS REACHING THE SILICON WAFER"
        value="< 2%"
        subline="Each bounce loses 30% as heat — demanding brutal 500,000°C source power."
        accent={EDITORIAL.crimsonText}
        delayFrames={14}
      />
    </div>
    <div style={{ position: "absolute", left: 790, top: 270, pointerEvents: "none" }}>
      <ScribbleCircle
        width={420}
        height={370}
        color={EDITORIAL.signalCrimson}
        strokeWidth={10}
        delay={42}
        durationSteps={9}
        seed="ep03-ch04-loss-ring"
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (SIGNATURE UPGRADE): Circular Machined Brass Loupe Inspecting the 10-Mirror Bragg Column */
const Beat06XRayBraggLoupe: React.FC = () => (
  <AbsoluteFill>
    <XRayLoupeWipe
      exteriorSrc="media/ep03/euv_cleanroom_closed.jpg"
      xraySrc="media/ep03/euv_internal_xray_blueprint.jpg"
      mode="loupe-lens"
      schematicMode="bragg-path"
      loupeBadge="OPTICAL LOUPE // 10-MIRROR ZEISS BRAGG PATH"
      callouts={[
        { xFrac: 0.50, yFrac: 0.30, label: "UPPER BRAGG STACK", spec: "10 REFLECTIVE BOUNCES", accent: "brass" },
        { xFrac: 0.42, yFrac: 0.55, label: "4× PATTERN REDUCTION", spec: "FOCUSED ON SILICON DIE", accent: "crimson" },
      ]}
    />
    <CinemaMinimalHud
      leftText="PROJECTION OPTICS COLUMN // X-RAY"
      rightText="ALL-REFLECTIVE VACUUM BEAM PATH"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 7 (World A/B Hybrid): Pre-Baked Blurred Cleanroom + Smoothest Object Polaroids */
const Beat07SmoothestPolaroids: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep03/high_na_blur.jpg"
      preset="dolly-in"
      darken={0.54}
      lightBeam="brass"
      gradeFilter="saturate(0.45) contrast(1.12)"
      seed="ep03-ch04-b07"
    />
    <CinemaMinimalHud
      leftText="SURFACE FIGURE TOLERANCE"
      rightText="ATOM-SCALE ION BEAM POLISHING"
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
        eyebrow="HUMAN ENGINEERING RECORD"
        value="SMOOTHEST EVER"
        subline="Polished atom-by-atom inside vibration-isolated optical metrology vaults."
        accent={EDITORIAL.oxidizedBrass}
        align="center"
        delayFrames={10}
      />
    </div>
    <ArchivalPolaroidCard
      imageSrc="media/ep03/zeiss_mirror_cleanroom.jpg"
      caption="METROLOGY TEST RIG"
      tag="SUB-ANGSTROM"
      enterFrame={18}
      rotateDeg={-3.1}
      width={450}
      height={265}
      monochrome={false}
      seed="ep03-ch04-pol1"
      style={{ left: 255, bottom: 136 }}
    />
    <ArchivalPolaroidCard
      imageSrc="media/ep03/silicon_wafer_macro.jpg"
      caption="GERMANY-SCALE TOLERANCE"
      tag="< 0.1 MM"
      enterFrame={62}
      rotateDeg={2.8}
      width={450}
      height={265}
      monochrome
      seed="ep03-ch04-pol2"
      style={{ right: 255, bottom: 144 }}
    />
  </AbsoluteFill>
);

/** Beat 8 (World B Signature): DepthLayeredHero on EMPTY Vacuum Chamber + Zeiss Bragg Mirror */
const Beat08GermanyFlatnessHero: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep03/vacuum_chamber_dark_empty.jpg"
    fgCutoutSrc="media/ep03/zeiss_bragg_mirror_cutout.png"
    giantBackText="0.1 MM"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={380}
    giantTopPx={195}
    topHeadline="SCALED TO GERMANY"
    topEyebrow="TALLEST BUMP THINNER THAN A HUMAN HAIR"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={580}
    fgBottomPx={32}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep03Chapter04: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp03Chapter("ch04");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.50, dur: 48 },
    { from: 237, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 514, file: "audio/sfx/page-turn.wav", vol: 0.50, dur: 30 },
    { from: 806, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 1158, file: "audio/sfx/sonar_ping.wav", vol: 0.44, dur: 60 },
    { from: 1480, file: "audio/sfx/switch.wav", vol: 0.46, dur: 24 },
    { from: 1852, file: "audio/sfx/shutter-modern.wav", vol: 0.45, dur: 24 },
    { from: 1914, file: "audio/sfx/shutter-modern.wav", vol: 0.45, dur: 24 },
    { from: 2154, file: "audio/sfx/chapter_sting.wav", vol: 0.52, dur: 48 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 255+295+310+370+340+390+320+321 - (7*18) = 2601 - 126 = 2475f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={255}>
          <Beat01ZeissMirrorOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={295}>
          <Beat02EuropeOpticsMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={310}>
          <Beat03BraggBroadsheet />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={370}>
          <Beat04ZeissWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={340}>
          <Beat05TwoPercentSurvival />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={390}>
          <Beat06XRayBraggLoupe />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={320}>
          <Beat07SmoothestPolaroids />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={321}>
          <Beat08GermanyFlatnessHero />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 20 : undefined} />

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
