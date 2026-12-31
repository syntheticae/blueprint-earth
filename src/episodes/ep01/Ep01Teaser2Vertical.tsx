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
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { MapLibreCableFlyover } from "../../components/MapLibreCableFlyover";
import { TiltShiftNewspaperSpread } from "../../components/TactilePrintEngine";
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

const VerticalTopHook: React.FC<{ eyebrow: string; headline: string; accent?: string }> = ({
  eyebrow,
  headline,
  accent = EDITORIAL.signalCrimson,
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

/** VBeat 1 (World A): Vertical Archival Broadsheet (+30px right clearance, ZERO live blur!) */
const VBeat01SharkMythPrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    vertical
    masthead="MARITIME FAULT LEDGER"
    issueCode="DOSSIER // 02"
    headline="NOT SHARKS"
    leadBefore="Sharks are"
    leadHighlight="not the biggest threat"
    leadAfter="to undersea internet cables — humans are."
    highlightStartFrame={24}
    photoSrc="media/ep01_v4/ch05_anchor_drag_seabed.jpg"
    figureCaption="FIG 2.1 // COMMERCIAL ANCHOR FAULT"
    fillerTop="Viral deep-sea clips popularized shark bites, yet modern outage telemetry exposes a far larger threat."
    fillerBottom="Shallow coastal anchor zones generate more than seventy percent of global subsea fiber failures."
    stampText="70%+ HUMAN"
    stampFrame={84}
  />
);

/** VBeat 2 (World B): Shallow-Water Cargo Anchor Drag */
const VBeat02AnchorDrag: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01_v4/ch05_anchor_drag_seabed.jpg"
      preset="dolly-in"
      darken={0.22}
      lightBeam="crimson"
      gradeFilter="saturate(0.65) contrast(1.16)"
      objectPosition="58% 50%"
      seed="t2-b2"
    />
    <VerticalTopHook
      eyebrow="70%+ OF ALL OUTAGES"
      headline="Ship Anchors & Trawlers"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 260, top: 910, pointerEvents: "none" }}>
      <ScribbleCircle
        width={480}
        height={350}
        color={EDITORIAL.signalCrimson}
        strokeWidth={11}
        delay={24}
        durationSteps={9}
        seed="t2-anchor-ring"
      />
    </div>
  </AbsoluteFill>
);

/** VBeat 3 (World B): Dec 2006 Taiwan M7.0 Earthquake MapLibre Flyover */
const VBeat03TaiwanQuakeMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={[
        [114.17, 22.32],
        [120.45, 21.85],
        [121.56, 25.03],
        [139.69, 35.68],
      ]}
      markers={[
        { name: "HONG KONG", coords: [114.17, 22.32], role: "hub" },
        { name: "HENGCHUN M7.0", coords: [120.45, 21.85], role: "choke" },
        { name: "TAIWAN", coords: [121.56, 25.03], role: "hub" },
      ]}
      center={[120.5, 22.4]}
      zoom={3.55}
      lineColor={EDITORIAL.boneWhite}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <VerticalTopHook
      eyebrow="DECEMBER 2006 · TAIWAN"
      headline="M 7.0 Undersea Quake"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 4 (World B): 40+ km/h Landslide Snaps 9 Cables + Seismic Impact Shake */
const VBeat04NineCablesSnapped: React.FC = () => {
  const frame = useCurrentFrame();
  const decay = Math.exp(-frame / 8.5);
  const sx = decay * Math.sin(frame * 2.6) * 18;
  const sy = decay * Math.cos(frame * 3.1) * 14;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: EDITORIAL.obsidian }}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) scale(${1 + decay * 0.03})` }}>
        <CinemaMediaPlate
          imageSrc="media/ep01_v4/ch05_subsea_landslide.jpg"
          preset="tension-push"
          darken={0.2}
          lightBeam="crimson"
          gradeFilter="saturate(0.62) contrast(1.18)"
          seed="t2-b4"
        />
      </AbsoluteFill>
      <VerticalTopHook
        eyebrow="CANYON TURBIDITY AVALANCHE"
        headline="9 Cables Snapped in Minutes"
        accent={EDITORIAL.signalCrimson}
      />
    </AbsoluteFill>
  );
};

/** VBeat 5 (World B Signature): Grapnel Hook DepthLayeredHero -> Cleanroom Arc Splice Cut */
const VBeat05GrapnelAndSplice: React.FC = () => {
  const frame = useCurrentFrame();
  const isSplice = frame >= 146;
  const dropY = interpolate(frame, [0, 145], [-90, 35], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  if (!isSplice) {
    return (
      <AbsoluteFill>
        <DepthLayeredHero
          bgImageSrc="media/ep01/shot03_ocean_surface_dive.jpg"
          fgCutoutSrc="media/ep01_v4/grapnel_cutout.png"
          giantBackText="4,000M"
          giantBackColor={EDITORIAL.boneWhite}
          giantBackOpacity={0.9}
          giantFontSize={285}
          giantTopPx={590}
          fgWidthPx={540}
          fgBottomPx={Math.round(520 - dropY)}
          bgDarken={0.54}
          cameraDirection="push-in"
        />
        <VerticalTopHook
          eyebrow="11 SHIPS · 49 DAYS"
          headline="Hooked 4km Underwater"
          accent={EDITORIAL.oxidizedBrass}
        />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep01_v4/ch06_ship_cleanroom_splice.jpg"
        preset="dolly-in"
        darken={0.2}
        lightBeam="bone"
        gradeFilter="saturate(0.74) contrast(1.14)"
        particles={false}
        seed="t2-b5b"
      />
      <VerticalTopHook
        eyebrow="FLOATING CLEANROOM"
        headline="Arc-Welded Glass Fibers"
        accent={EDITORIAL.oxidizedBrass}
      />
    </AbsoluteFill>
  );
};

/** VBeat 6 (World B Signature): DepthLayeredHero Cable Ship Outro */
const VBeat06ShipOutro: React.FC = () => (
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
      eyebrow="FULL ENGINEERING STORY"
      headline="Blueprint Earth"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

export const Ep01Teaser2Vertical: React.FC = () => {
  const t = getEp01Teaser("teaser2");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.5, dur: 45 },
    { from: 84, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 140, file: "audio/sfx/page-turn.wav", vol: 0.5, dur: 30 },
    { from: 356, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 580, file: "audio/sfx/seismic_impact.wav", vol: 0.62, dur: 54 },
    { from: 812, file: "audio/sfx/sonar_ping.wav", vol: 0.48, dur: 60 },
    { from: 958, file: "audio/sfx/shutter-modern.wav", vol: 0.48, dur: 24 },
    { from: 1088, file: "audio/sfx/chapter_sting.wav", vol: 0.54, dur: 48 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 156+232+240+248+292+160 - (5 * 16) = 1328 - 80 = 1248f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={156}>
          <VBeat01SharkMythPrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={232}>
          <VBeat02AnchorDrag />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={240}>
          <VBeat03TaiwanQuakeMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={248}>
          <VBeat04NineCablesSnapped />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.2, blur: 14 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={292}>
          <VBeat05GrapnelAndSplice />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        <TransitionSeries.Sequence durationInFrames={160}>
          <VBeat06ShipOutro />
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
