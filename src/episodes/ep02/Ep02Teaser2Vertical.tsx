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
import { getEp02Teaser, PANAMA_CANAL_MARKERS, PANAMA_CANAL_WAYPOINTS } from "./ep02Data";
import { NeopanamaxBlueprintWipe } from "./NeopanamaxBlueprintWipe";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const isCrimsonAccent = (color?: string): boolean => {
  const c = (color ?? "").toUpperCase();
  return c === "#C81E1E" || c === "#D91E36";
};

const VerticalTopHook: React.FC<{ eyebrow: string; headline: string; accent?: string }> = ({
  eyebrow,
  headline,
  accent = EDITORIAL.signalCrimson,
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

/** VBeat 1 (World A): Vertical Archival Broadsheet — 200 Million Liters Flushed Out to Sea */
const VBeat01RainwaterCost: React.FC = () => (
  <TiltShiftNewspaperSpread
    vertical
    masthead="WATERSHED CRISIS LEDGER"
    issueCode="DOSSIER // 02B"
    headline="200M LITERS LOST"
    leadBefore="Every ship crossing Panama flushes"
    leadHighlight="200 million liters of rainwater"
    leadAfter="straight into the sea — powered by gravity alone."
    highlightStartFrame={30}
    photoSrc="media/ep02/ep02_ch06_low_water_shore.jpg"
    figureCaption="FIG 2.1 // GATUN LAKE DROUGHT LINE"
    fillerTop="With zero electric pumps, every lock descent discharges freshwater permanently into the oceans."
    fillerBottom="One dry monsoon season threatens both Panama's drinking water and global container shipping."
    stampText="ZERO PUMPS"
    stampFrame={140}
  />
);

/** VBeat 2 (World B): 2023 El Nino Drought Plunges Gatun Lake Over 2 Meters */
const VBeat02ElNinoShore: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch06_low_water_shore.jpg"
      preset="tension-push"
      darken={0.22}
      lightBeam="crimson"
      gradeFilter="saturate(0.62) contrast(1.18)"
      seed="ep02-t2-b2"
    />
    <VerticalTopHook
      eyebrow="2023 EL NIÑO DROUGHT"
      headline="Lake Plunged 2+ Meters"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 3 (World B): 100+ Ships Stranded Offshore + Impact Shake & Crimson Ring */
const VBeat03ShipsStranded: React.FC = () => {
  const frame = useCurrentFrame();
  const decay = Math.exp(-frame / 8.5);
  const sx = decay * Math.sin(frame * 2.5) * 16;
  const sy = decay * Math.cos(frame * 3.1) * 12;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: EDITORIAL.obsidian }}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) scale(${1 + decay * 0.025})` }}>
        <CinemaMediaPlate
          imageSrc="media/ep02/ep02_ch06_drought_queue.jpg"
          preset="dolly-in"
          darken={0.22}
          lightBeam="crimson"
          gradeFilter="saturate(0.58) contrast(1.18)"
          seed="ep02-t2-b3"
        />
      </AbsoluteFill>
      <VerticalTopHook
        eyebrow="SLOTS CUT BY OVER A THIRD"
        headline="100+ Ships Stranded"
        accent={EDITORIAL.signalCrimson}
      />
      <div style={{ position: "absolute", left: 245, top: 820, pointerEvents: "none" }}>
        <ScribbleCircle
          width={500}
          height={330}
          color={EDITORIAL.signalCrimson}
          strokeWidth={10}
          delay={24}
          durationSteps={9}
          seed="ep02-t2-queue-ring"
        />
      </div>
    </AbsoluteFill>
  );
};

/** VBeat 4 (VERTICAL SIGNATURE UPGRADE #2): Split-Screen 1914 vs 2016 Neopanamax Water-Saving Basins Blueprint Wipe */
const VBeat04NeopanamaxWipe: React.FC = () => <NeopanamaxBlueprintWipe vertical />;

/** VBeat 5 (World B): MapLibre Panama Chokepoint — 5% of Global Trade */
const VBeat05PanamaChokepointMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={PANAMA_CANAL_WAYPOINTS}
      markers={PANAMA_CANAL_MARKERS}
      center={[-79.74, 9.14]}
      zoom={8.7}
      lineColor={EDITORIAL.boneWhite}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <VerticalTopHook
      eyebrow="DAMMING A NEW RIVER"
      headline="5% of Global Trade"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (World B Signature Outro): DepthLayeredHero — Genuine 3-Plane Occlusion + Reels/Karaoke Safe Margins */
const VBeat06TugboatOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep02/ep02_env_gatun_mist.jpg"
      fgCutoutSrc="media/ep02/ep02_cutout_tugboat_drought.png"
      giantBackText="BLUEPRINT"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={184}
      giantTopPx={755}
      fgWidthPx={760}
      fgBottomPx={540}
      fgLeftPx={80}
      bgDarken={0.34}
      cameraDirection="pull-out"
    />
    <VerticalTopHook
      eyebrow="FULL ENGINEERING STORY"
      headline="Blueprint Earth"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

export const Ep02Teaser2Vertical: React.FC = () => {
  const t = getEp02Teaser("teaser2");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.5, dur: 45 },
    { from: 140, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 269, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
    { from: 468, file: "audio/sfx/seismic_impact.wav", vol: 0.58, dur: 54 },
    { from: 697, file: "audio/sfx/switch.wav", vol: 0.5, dur: 24 },
    { from: 946, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 1145, file: "audio/sfx/chapter_sting.wav", vol: 0.54, dur: 48 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Exact sum: 285+215+245+265+215+182 - (5*16) = 1407 - 80 = 1327f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={285}>
          <VBeat01RainwaterCost />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={215}>
          <VBeat02ElNinoShore />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={245}>
          <VBeat03ShipsStranded />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.2, blur: 14 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={265}>
          <VBeat04NeopanamaxWipe />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={215}>
          <VBeat05PanamaChokepointMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={182}>
          <VBeat06TugboatOutro />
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
