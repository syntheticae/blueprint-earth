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
import { MapLibreCableFlyover } from "../../components/MapLibreCableFlyover";
import {
  ArchivalPolaroidCard,
  TiltShiftNewspaperSpread,
} from "../../components/TactilePrintEngine";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { whipPan } from "../../components/remocn/whip-pan";
import { zoomBlur } from "../../components/remocn/zoom-blur";
import { pushThrough } from "../../components/remocn/push-through";
import { XRayLoupeWipe } from "./XRayLoupeWipe";
import { ASML_GLOBAL_LOGISTICS_ROUTE, getEp03Chapter } from "./ep03Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): Cleanroom Cold Open + Minimal Chapter 01 Architectural Lockup */
const Beat01CleanroomColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [190, 232], [1, 0], CLAMP);
  const lineW = interpolate(frame, [16, 52], [0, 340], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep03/high_na_cleanroom_bay.jpg"
        preset="dolly-in"
        darken={0.28}
        lightBeam="brass"
        gradeFilter="saturate(0.62) contrast(1.14)"
        seed="ep03-ch01-b01"
      />
      <CinemaMinimalHud
        leftText="BLUEPRINT EARTH // EP03"
        rightText="VELDHOVEN, NETHERLANDS · CLASS-1 CLEANROOM"
        accent={EDITORIAL.oxidizedBrass}
      />

      <div
        style={{
          position: "absolute",
          right: 84,
          bottom: 128,
          fontFamily: FONTS.condensed,
          fontSize: 220,
          fontWeight: 700,
          lineHeight: 0.85,
          letterSpacing: -4,
          color: EDITORIAL.boneWhite,
          opacity: 0.08 * titleIn,
          pointerEvents: "none",
        }}
      >
        $380M
      </div>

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
          CHAPTER 01 // THE SINGLE CHOKEPOINT
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 94,
            fontWeight: 700,
            lineHeight: 0.94,
            letterSpacing: 1,
            color: EDITORIAL.boneWhite,
            textTransform: "uppercase",
            textShadow: "0 12px 42px rgba(0,0,0,0.92)",
          }}
        >
          THE $380 MILLION
          <br />
          MONOPOLY
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.oxidizedBrass, marginTop: 20 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World B): 300mm Silicon Wafer Macro — Transistors Smaller Than a Virus */
const Beat02SiliconWaferScale: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep03/silicon_wafer_macro.jpg"
      preset="dolly-in"
      darken={0.22}
      lightBeam="brass"
      gradeFilter="saturate(0.70) contrast(1.14)"
      particles={false}
      seed="ep03-ch01-b02"
    />
    <CinemaMinimalHud
      leftText="FRONTIER SILICON // 300MM WAFER"
      rightText="TRANSISTORS < VIRUS SCALE"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 145 }}>
      <EditorialHeroStat
        eyebrow="PER FLAGSHIP AI PROCESSOR"
        value="100B+"
        subline="Microscopic switches etched smaller than a biological virus across crystalline silicon."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={16}
      />
    </div>
    <BlueprintCaliperCallout
      x1={520}
      y1={735}
      x2={1410}
      y2={735}
      label="300 MM SILICON WAFER"
      sublabel="HUNDREDS OF AI & SMARTPHONE DIES PER DISC"
      color={EDITORIAL.boneWhite}
      delayFrames={42}
    />
  </AbsoluteFill>
);

/** Beat 3 (World A): Archival Broadsheet — California Designs, Taiwan Prints, Yet Only ONE Machine */
const Beat03MonopolyBroadsheet: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="SEMICONDUCTOR INTELLIGENCE LEDGER"
    issueCode="DOSSIER // EP03-A"
    headline="THE $380M BOTTLENECK"
    leadBefore="Trillion-dollar giants design frontier silicon in California and cast wafers in Asia — yet every single advanced chip depends on"
    leadHighlight="one bus-sized machine"
    leadAfter="built inside a quiet Dutch town."
    highlightStartFrame={34}
    photoSrc="media/ep03/euv_cleanroom_closed.jpg"
    figureCaption="FIG 1.1 // EXTREME ULTRAVIOLET LITHOGRAPHY BAY"
    fillerTop="Global compute demand surged past historical projections as hyperscale artificial intelligence clusters raced toward two-nanometer nodes."
    fillerBottom="Behind every flagship processor lies a single industrial bottleneck that no competing nation has replicated."
    stampText="$380M PER UNIT"
    stampFrame={148}
  />
);

/** Beat 4 (SIGNATURE UPGRADE): Circular Brass Optical Loupe Gliding Across Closed EUV Hardware */
const Beat04XRayLoupePeek: React.FC = () => (
  <AbsoluteFill>
    <XRayLoupeWipe
      exteriorSrc="media/ep03/euv_cleanroom_closed.jpg"
      xraySrc="media/ep03/euv_internal_xray_blueprint.jpg"
      mode="loupe-lens"
      schematicMode="full-euv"
      loupeBadge="X-RAY LOUPE // ASML EUV INTERNAL CORE"
      callouts={[
        { xFrac: 0.72, yFrac: 0.50, label: "30KW CO2 LASER", spec: "DUAL-PULSE DRIVE", accent: "crimson" },
        { xFrac: 0.57, yFrac: 0.50, label: "TIN PLASMA STAR", spec: "500,000°C · 13.5NM", accent: "brass" },
        { xFrac: 0.46, yFrac: 0.30, label: "ZEISS BRAGG OPTICS", spec: "10 ULTRA-FLAT MIRRORS", accent: "brass" },
      ]}
    />
    <CinemaMinimalHud
      leftText="INTERNAL ARCHITECTURE // X-RAY SCAN"
      rightText="VACUUM OPTICAL CHAMBER"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (World B): Zero-Flash MapLibre Flyover — Veldhoven Netherlands to Global Foundries */
const Beat05VeldhovenMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={ASML_GLOBAL_LOGISTICS_ROUTE}
      markers={[
        { name: "VELDHOVEN · ASML", coords: [5.402, 51.419], role: "choke" },
        { name: "HSINCHU · TSMC", coords: [120.968, 24.814], role: "hub" },
        { name: "PYEONGTAEK", coords: [127.112, 36.992], role: "hub" },
      ]}
      center={[66, 36]}
      zoom={2.0}
      lineColor={EDITORIAL.boneWhite}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <CinemaMinimalHud
      leftText="GLOBAL EUV DEPENDENCY"
      rightText="SOURCE: VELDHOVEN, NETHERLANDS"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 88, bottom: 158 }}>
      <EditorialHeroStat
        eyebrow="WORLDWIDE EUV MARKET SHARE"
        value="100%"
        subline="One Dutch manufacturer supplies every cutting-edge foundry on Earth."
        accent={EDITORIAL.crimsonText}
        delayFrames={24}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (World A/B Hybrid): Pre-Baked Blurred Wafer + Archival Polaroid Evidence Drops */
const Beat06ZeroRivalsPolaroids: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep03/silicon_wafer_blur.jpg"
      preset="dolly-in"
      darken={0.54}
      lightBeam="brass"
      gradeFilter="saturate(0.45) contrast(1.12)"
      seed="ep03-ch01-b06"
    />
    <CinemaMinimalHud
      leftText="COMPETITIVE LANDSCAPE"
      rightText="US · JAPAN · CHINA // ZERO EUV RIVALS"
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
        eyebrow="EXTREME ULTRAVIOLET COMPETITORS"
        value="ZERO RIVALS"
        subline="No corporation in the United States, Japan, or China manufactures an EUV scanner."
        accent={EDITORIAL.oxidizedBrass}
        align="center"
        delayFrames={10}
      />
    </div>
    <ArchivalPolaroidCard
      imageSrc="media/ep03/euv_cleanroom_closed.jpg"
      caption="VELDHOVEN ASSEMBLY BAY"
      tag="ASML NL"
      enterFrame={20}
      rotateDeg={-3.2}
      width={450}
      height={265}
      monochrome={false}
      seed="ep03-ch01-pol1"
      style={{ left: 255, bottom: 136 }}
    />
    <ArchivalPolaroidCard
      imageSrc="media/ep03/zeiss_mirror_cleanroom.jpg"
      caption="GERMAN OPTICAL MONOPOLY"
      tag="ZEISS SMT"
      enterFrame={68}
      rotateDeg={2.9}
      width={450}
      height={265}
      monochrome
      seed="ep03-ch01-pol2"
      style={{ right: 255, bottom: 144 }}
    />
  </AbsoluteFill>
);

/** Beat 7 (SIGNATURE UPGRADE): Brass Vernier Straightedge Split-Wipe Revealing 100,000 Parts */
const Beat07BrassSplitWipe: React.FC = () => (
  <AbsoluteFill>
    <XRayLoupeWipe
      exteriorSrc="media/ep03/euv_cleanroom_closed.jpg"
      xraySrc="media/ep03/euv_internal_xray_blueprint.jpg"
      mode="split-wipe"
      schematicMode="full-euv"
      sweepFrom={0.14}
      sweepTo={0.86}
      loupeBadge="SPLIT WIPE // 100,000+ PARTS · 2KM HOSES"
      callouts={[
        { xFrac: 0.42, yFrac: 0.56, label: "300MM WAFER STAGE", spec: "SUB-NANOMETER LOCK", accent: "brass" },
        { xFrac: 0.57, yFrac: 0.54, label: "13.5NM VACUUM SOURCE", spec: "AIR DESTROYS BEAM", accent: "crimson" },
        { xFrac: 0.72, yFrac: 0.54, label: "40,000 PRECISION BOLTS", spec: "MODULAR VACUUM CORE", accent: "brass" },
      ]}
    />
    <CinemaMinimalHud
      leftText="SYSTEM COMPLEXITY AUDIT"
      rightText="100,000 PARTS · 40,000 BOLTS · 2KM HOSES"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 8 (World B Signature): DepthLayeredHero on EMPTY Cleanroom Corridor + EUV Scanner Cutout */
const Beat08AsmlDepthOutro: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep03/cleanroom_corridor_empty.jpg"
    fgCutoutSrc="media/ep03/euv_scanner_cutout.png"
    giantBackText="ASML"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={390}
    giantTopPx={195}
    topHeadline="OPENING THE BLUEPRINT"
    topEyebrow="THE HARDEST MACHINE HUMANS EVER BUILT"
    topAccentColor={EDITORIAL.signalCrimson}
    fgWidthPx={920}
    fgBottomPx={28}
    bgDarken={0.38}
    cameraDirection="pull-out"
  />
);

export const Ep03Chapter01: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp03Chapter("ch01");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.52, dur: 48 },
    { from: 242, file: "audio/sfx/whoosh.wav", vol: 0.44, dur: 30 },
    { from: 544, file: "audio/sfx/page-turn.wav", vol: 0.50, dur: 30 },
    { from: 786, file: "audio/sfx/switch.wav", vol: 0.46, dur: 24 },
    { from: 1118, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 1470, file: "audio/sfx/shutter-modern.wav", vol: 0.45, dur: 24 },
    { from: 1538, file: "audio/sfx/shutter-modern.wav", vol: 0.45, dur: 24 },
    { from: 1772, file: "audio/sfx/cinema_riser.wav", vol: 0.46, dur: 66 },
    { from: 2164, file: "audio/sfx/chapter_sting.wav", vol: 0.52, dur: 48 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 260+320+260+350+370+320+410+335 - (7*18) = 2625 - 126 = 2499f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={260}>
          <Beat01CleanroomColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={320}>
          <Beat02SiliconWaferScale />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={260}>
          <Beat03MonopolyBroadsheet />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={350}>
          <Beat04XRayLoupePeek />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={370}>
          <Beat05VeldhovenMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={320}>
          <Beat06ZeroRivalsPolaroids />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.2, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={410}>
          <Beat07BrassSplitWipe />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={335}>
          <Beat08AsmlDepthOutro />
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
