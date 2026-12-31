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
import { Ep03WorkbenchDissection } from "./Ep03WorkbenchDissection";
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
  accent = EDITORIAL.oxidizedBrass,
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

/** VBeat 1 (World A): Vertical Tilt-Shift Archival Broadsheet — The $380M Single Monopoly */
const VBeat01MonopolyPrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    vertical
    masthead="SEMICONDUCTOR DOSSIER"
    issueCode="FILE // EP03"
    headline="ONLY ONE COMPANY"
    leadBefore="Every frontier AI chip on Earth depends on a single"
    leadHighlight="$380 million machine"
    leadAfter="built solely in the Netherlands."
    highlightStartFrame={30}
    photoSrc="media/ep03/euv_cleanroom_closed.jpg"
    figureCaption="FIG 1 // ASML EUV VACUUM LITHOGRAPHY BAY"
    fillerTop="Trillion-dollar tech giants across California and Asia all queue for the same bus-sized Dutch cleanroom system."
    fillerBottom="No rival nation in the United States, Japan, or China manufactures an Extreme Ultraviolet scanner."
    stampText="ASML MONOPOLY"
    stampFrame={126}
  />
);

/** VBeat 2 (World B): Vertical Zero-Flash MapLibre Flyover — Veldhoven to Global Fabs */
const VBeat02VeldhovenMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={ASML_GLOBAL_LOGISTICS_ROUTE}
      markers={[
        { name: "VELDHOVEN", coords: [5.402, 51.419], role: "choke" },
        { name: "HSINCHU", coords: [120.968, 24.814], role: "hub" },
      ]}
      center={[76, 34]}
      zoom={1.32}
      lineColor={EDITORIAL.boneWhite}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <VerticalTopHook
      eyebrow="100% GLOBAL SHARE"
      headline="Zero Rivals on Earth"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 3 (SIGNATURE UPGRADE): Vertical Circular Brass X-Ray Loupe Scanning ASML Cleanroom Core */
const VBeat03VerticalXRayLoupe: React.FC = () => (
  <AbsoluteFill>
    <XRayLoupeWipe
      vertical
      exteriorSrc="media/ep03/euv_cleanroom_closed.jpg"
      xraySrc="media/ep03/euv_internal_xray_blueprint.jpg"
      mode="loupe-lens"
      schematicMode="tin-plasma"
      loupeBadge="X-RAY LOUPE // 30KW CO2 + TIN PLASMA"
    />
    <VerticalTopHook
      eyebrow="INSIDE THE VACUUM CORE"
      headline="50,000 Laser Blasts / Sec"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4 (World B Impact): 500,000°C Molten Tin Plasma — 40× Hotter Than the Sun */
const VBeat04PlasmaFireball: React.FC = () => {
  const frame = useCurrentFrame();
  const decay = Math.exp(-frame / 8.5);
  const sx = decay * Math.sin(frame * 2.5) * 18;
  const sy = decay * Math.cos(frame * 3.1) * 14;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: EDITORIAL.obsidian }}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) scale(${1 + decay * 0.03})` }}>
        <CinemaMediaPlate
          imageSrc="media/ep03/tin_plasma_chamber.jpg"
          preset="tension-push"
          darken={0.22}
          lightBeam="crimson"
          gradeFilter="saturate(0.84) contrast(1.20)"
          seed="ep03-t1-b4"
        />
      </AbsoluteFill>
      <VerticalTopHook
        eyebrow="500,000°C TIN PLASMA"
        headline="40× Hotter Than the Sun"
        accent={EDITORIAL.signalCrimson}
      />
      <div style={{ position: "absolute", left: 300, top: 720, pointerEvents: "none" }}>
        <ScribbleCircle
          width={440}
          height={360}
          color={EDITORIAL.signalCrimson}
          strokeWidth={11}
          delay={16}
          durationSteps={9}
          seed="ep03-t1-plasma-ring"
        />
      </div>
    </AbsoluteFill>
  );
};

/** VBeat 5 (World A/B Tactile): Vertical Workbench Dissecting Real Carl Zeiss Bragg Mirror */
const VBeat05ZeissMirrorBench: React.FC = () => (
  <AbsoluteFill>
    <Ep03WorkbenchDissection
      vertical
      specimenSrc="media/ep03/zeiss_bragg_mirror_cutout.png"
      specimenWidthPx={620}
      seed="ep03-t1-zeiss"
    />
    <VerticalTopHook
      eyebrow="10 CARL ZEISS MIRRORS"
      headline="Flattest Objects Ever Made"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (World B Signature): Vertical DepthLayeredHero — "13.5 NM" BEHIND CO2 Collector Drum */
const VBeat06LaserDepthHero: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep03/vacuum_chamber_dark_empty.jpg"
      fgCutoutSrc="media/ep03/co2_laser_source_cutout.png"
      giantBackText="13.5 NM"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.9}
      giantFontSize={255}
      giantTopPx={535}
      fgWidthPx={860}
      fgBottomPx={615}
      bgDarken={0.38}
      cameraDirection="push-in"
    />
    <VerticalTopHook
      eyebrow="SCALED TO ALL OF GERMANY"
      headline="Bumps Thinner Than a Hair"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 7 (World B Signature): Vertical DepthLayeredHero Outro — "BLUEPRINT" BEHIND ASML Scanner */
const VBeat07ScannerOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep03/cleanroom_corridor_empty.jpg"
      fgCutoutSrc="media/ep03/euv_scanner_cutout.png"
      giantBackText="BLUEPRINT"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={174}
      giantTopPx={555}
      fgWidthPx={760}
      fgBottomPx={565}
      bgDarken={0.38}
      cameraDirection="pull-out"
    />
    <VerticalTopHook
      eyebrow="FULL BREAKDOWN LIVE NOW"
      headline="Blueprint Earth"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

export const Ep03Teaser1Vertical: React.FC = () => {
  const t = getEp03Teaser("teaser1");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.50, dur: 45 },
    { from: 126, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 204, file: "audio/sfx/page-turn.wav", vol: 0.50, dur: 30 },
    { from: 398, file: "audio/sfx/switch.wav", vol: 0.46, dur: 24 },
    { from: 642, file: "audio/sfx/seismic_impact.wav", vol: 0.60, dur: 54 },
    { from: 846, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 1040, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 1224, file: "audio/sfx/chapter_sting.wav", vol: 0.52, dur: 48 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 220+210+260+220+210+200+192 - (6*16) = 1512 - 96 = 1416f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={220}>
          <VBeat01MonopolyPrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={210}>
          <VBeat02VeldhovenMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={260}>
          <VBeat03VerticalXRayLoupe />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={220}>
          <VBeat04PlasmaFireball />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={210}>
          <VBeat05ZeissMirrorBench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={200}>
          <VBeat06LaserDepthHero />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={192}>
          <VBeat07ScannerOutro />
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
