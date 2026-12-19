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
import { ScribbleCircle } from "../../components/remocn/scribble-circle";
import { Ep03WorkbenchDissection } from "./Ep03WorkbenchDissection";
import { getEp03Chapter } from "./ep03Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): Chapter 02 Editorial Lockup over Silicon Wafer Macro */
const Beat01PhysicsWallOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [195, 236], [1, 0], CLAMP);
  const lineW = interpolate(frame, [14, 48], [0, 340], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep03/silicon_wafer_macro.jpg"
        preset="pan-right"
        darken={0.34}
        lightBeam="brass"
        gradeFilter="saturate(0.60) contrast(1.16)"
        seed="ep03-ch02-b01"
      />
      <CinemaMinimalHud
        leftText="CHAPTER 02 // LITHOGRAPHY PHYSICS"
        rightText="RAYLEIGH DIFFRACTION LIMIT"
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
          CHAPTER 02 // WAVELENGTH WALL
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 94,
            fontWeight: 700,
            lineHeight: 0.94,
            color: EDITORIAL.boneWhite,
            textTransform: "uppercase",
            textShadow: "0 12px 42px rgba(0,0,0,0.92)",
          }}
        >
          THE 13.5 NANOMETER
          <br />
          WALL
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.oxidizedBrass, marginTop: 20 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World A): Archival Broadsheet — How Photolithography Prints Billions of Switches */
const Beat02PhotolithographyPrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="OPTICAL ENGINEERING MONOGRAPH"
    issueCode="LITHOGRAPHY // SEC. II"
    headline="PRINTING WITH LIGHT"
    leadBefore="Foundries never carve transistors one by one — photolithography projects light through a"
    leadHighlight="patterned quartz photomask"
    leadAfter="shrinking entire processor architectures onto spinning silicon wafers."
    highlightStartFrame={34}
    photoSrc="media/ep03/silicon_wafer_macro.jpg"
    figureCaption="FIG 2.1 // PHOTO-EXPOSED SILICON DIE ARRAY"
    fillerTop="Each flash exposes hundreds of identical processor layers simultaneously onto light-sensitive chemical photoresist."
    fillerBottom="For forty years, shrinking transistors meant simply buying lamps with shorter optical wavelengths."
    stampText="OPTICAL STENCIL"
    stampFrame={175}
  />
);

/** Beat 3 (World A/B Tactile Climax): Lithography Workbench Dissecting Real 300mm Wafer Cutout */
const Beat03WaferWorkbench: React.FC = () => (
  <AbsoluteFill>
    <Ep03WorkbenchDissection
      specimenSrc="media/ep03/silicon_wafer_cutout.png"
      specimenWidthPx={760}
      seed="ep03-wafer-bench"
      callouts={[
        {
          label: "PHOTORESIST LAYER",
          sub: "CHEMICALLY REACTS TO EUV",
          x: 240,
          y: 230,
          arrowFrom: { x: 140, y: 58 },
          arrowTo: { x: 415, y: 175 },
          delay: 22,
        },
        {
          label: "300MM CRYSTAL DISC",
          sub: "99.9999999% PURE SILICON",
          x: 1320,
          y: 190,
          arrowFrom: { x: 20, y: 58 },
          arrowTo: { x: -160, y: 190 },
          delay: 64,
        },
        {
          label: "SUB-5NM DIE GRID",
          sub: "100+ EXPOSURE LAYERS",
          x: 1315,
          y: 775,
          arrowFrom: { x: 15, y: -26 },
          arrowTo: { x: -175, y: -130 },
          delay: 110,
        },
      ]}
      scribbleRect={{ left: 790, top: 370, width: 320, height: 230, delay: 145 }}
    />
    <CinemaMinimalHud
      leftText="WORKBENCH DISSECTION // SPECIMEN 02"
      rightText="300MM EXPOSED SILICON WAFER"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (World B): The 193nm DUV Diffraction Brick Wall (House Paint Roller Analogy) */
const Beat04DiffractionWall: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep03/high_na_cleanroom_bay.jpg"
      preset="tension-push"
      darken={0.32}
      lightBeam="crimson"
      gradeFilter="saturate(0.54) contrast(1.16)"
      seed="ep03-ch02-b04"
    />
    <CinemaMinimalHud
      leftText="LEGACY DEEP ULTRAVIOLET // DUV"
      rightText="WAVELENGTH 193 NM · DIFFRACTION LIMIT"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 150 }}>
      <EditorialHeroStat
        eyebrow="DEEP ULTRAVIOLET LIMIT"
        value="193 NM"
        subline="Printing 5nm circuits with 193nm light is like sketching a Swiss watch with a paint roller."
        accent={EDITORIAL.crimsonText}
        delayFrames={16}
      />
    </div>
    <BlueprintCaliperCallout
      x1={380}
      y1={740}
      x2={1510}
      y2={740}
      label="14× WAVELENGTH JUMP REQUIRED"
      sublabel="193 NM DUV  →  13.5 NM EXTREME ULTRAVIOLET"
      color={EDITORIAL.boneWhite}
      delayFrames={46}
    />
  </AbsoluteFill>
);

/** Beat 5 (World A/B Hybrid): Pre-Baked Blurred Wafer + Moore's Law Leap Polaroids */
const Beat05MooresLawLeap: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep03/silicon_wafer_blur.jpg"
      preset="dolly-in"
      darken={0.54}
      lightBeam="brass"
      gradeFilter="saturate(0.45) contrast(1.14)"
      seed="ep03-ch02-b05"
    />
    <CinemaMinimalHud
      leftText="EXTREME ULTRAVIOLET SPECTRUM"
      rightText="BORDERING ON SOFT X-RAYS"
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
        eyebrow="WAVELENGTH REDUCTION"
        value="14× SMALLER"
        subline="Physicists plunged down to 13.5 nanometers — right on the edge of soft X-rays."
        accent={EDITORIAL.oxidizedBrass}
        align="center"
        delayFrames={10}
      />
    </div>
    <ArchivalPolaroidCard
      imageSrc="media/ep03/tin_plasma_chamber.jpg"
      caption="SOFT X-RAY BORDER"
      tag="13.5 NM"
      enterFrame={22}
      rotateDeg={-3.0}
      width={450}
      height={265}
      monochrome={false}
      seed="ep03-ch02-pol1"
      style={{ left: 255, bottom: 136 }}
    />
    <ArchivalPolaroidCard
      imageSrc="media/ep03/zeiss_mirror_cleanroom.jpg"
      caption="ALL-MIRROR VACUUM OPTICS"
      tag="ZERO GLASS"
      enterFrame={66}
      rotateDeg={2.8}
      width={450}
      height={265}
      monochrome
      seed="ep03-ch02-pol2"
      style={{ right: 255, bottom: 144 }}
    />
  </AbsoluteFill>
);

/** Beat 6 (World B): Brutal Absorption — Glass Lenses & Air Destroy 13.5nm Light */
const Beat06AbsorptionCrisis: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep03/zeiss_mirror_cleanroom.jpg"
      preset="dolly-in"
      darken={0.28}
      lightBeam="crimson"
      gradeFilter="saturate(0.58) contrast(1.16)"
      seed="ep03-ch02-b06"
    />
    <CinemaMinimalHud
      leftText="OPTICAL ABSORPTION CRISIS"
      rightText="GLASS & AIR BLOCK 13.5 NM PHOTONS"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 150 }}>
      <EditorialHeroStat
        eyebrow="ABSORBED BY EVERYTHING"
        value="ZERO GLASS"
        subline="Even ordinary air and solid quartz lenses swallow 13.5nm light instantly on contact."
        accent={EDITORIAL.crimsonText}
        delayFrames={14}
      />
    </div>
    <div style={{ position: "absolute", left: 770, top: 270, pointerEvents: "none" }}>
      <ScribbleCircle
        width={420}
        height={350}
        color={EDITORIAL.signalCrimson}
        strokeWidth={10}
        delay={42}
        durationSteps={9}
        seed="ep03-ch02-abs-ring"
      />
    </div>
  </AbsoluteFill>
);

/** Beat 7 (World B Signature): DepthLayeredHero on EMPTY Vacuum Chamber + Quartz Photomask Reticle */
const Beat07VacuumReticleHero: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep03/vacuum_chamber_dark_empty.jpg"
    fgCutoutSrc="media/ep03/photomask_reticle_cutout.png"
    giantBackText="VACUUM"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.88}
    giantFontSize={340}
    giantTopPx={195}
    topHeadline="NEAR-SPACE VACUUM"
    topEyebrow="REFLECTIVE OPTICS REPLACED EVERY LENS"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={860}
    fgBottomPx={30}
    bgDarken={0.34}
    cameraDirection="push-in"
  />
);

export const Ep03Chapter02: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp03Chapter("ch02");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.50, dur: 48 },
    { from: 242, file: "audio/sfx/page-turn.wav", vol: 0.50, dur: 30 },
    { from: 564, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 906, file: "audio/sfx/whip.wav", vol: 0.48, dur: 30 },
    { from: 1248, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 1314, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 1570, file: "audio/sfx/cinema_riser.wav", vol: 0.46, dur: 66 },
    { from: 1912, file: "audio/sfx/chapter_sting.wav", vol: 0.50, dur: 48 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 260+340+360+360+340+360+378 - (6*18) = 2398 - 108 = 2290f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={260}>
          <Beat01PhysicsWallOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={340}>
          <Beat02PhotolithographyPrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={360}>
          <Beat03WaferWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={360}>
          <Beat04DiffractionWall />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={340}>
          <Beat05MooresLawLeap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={360}>
          <Beat06AbsorptionCrisis />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={378}>
          <Beat07VacuumReticleHero />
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
