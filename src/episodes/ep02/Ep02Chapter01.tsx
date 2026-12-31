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
import { getEp02Chapter, PANAMA_CANAL_MARKERS, PANAMA_CANAL_WAYPOINTS } from "./ep02Data";
import { PanamaElevationLockStepper } from "./PanamaElevationLockStepper";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): Blue-Hour Panama Canal Aerial + Chapter 01 Editorial Lockup */
const Beat01AerialColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [155, 195], [1, 0], CLAMP);
  const lineW = interpolate(frame, [16, 52], [0, 340], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep02/ep02_ch01_canal_aerial.jpg"
        preset="dolly-in"
        darken={0.26}
        lightBeam="brass"
        gradeFilter="saturate(0.70) contrast(1.12)"
        seed="ep02-ch01-b01"
      />
      <CinemaMinimalHud
        leftText="BLUEPRINT EARTH // EP02"
        rightText="SUMMIT +26.0M · ZERO PUMPS"
        accent={EDITORIAL.oxidizedBrass}
      />
      <div
        style={{
          position: "absolute",
          right: 84,
          bottom: 132,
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
        +26M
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
          CHAPTER 01 // HYDROSTATIC ARCHITECTURE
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
          THE WATER BRIDGE
          <br />
          OVER MOUNTAINS
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.oxidizedBrass, marginTop: 20 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World A): Macro Tilt-Shift Broadsheet Busting the Flat Trench & Electric Pump Myths */
const Beat02PumpMythPrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="THE INFRASTRUCTURE CHRONICLE"
    issueCode="ARCHIVE DOSSIER // EP. 02"
    headline="THE SEA-LEVEL ILLUSION"
    leadBefore="Most assume giant canals slice straight at sea level or rely on"
    leadHighlight="colossal diesel and electric pumping stations"
    leadAfter="— yet both assumptions about Panama are completely wrong."
    highlightStartFrame={38}
    photoSrc="media/ep02/ep02_ch01_canal_aerial.jpg"
    figureCaption="FIG 1.1 // STEPPED LOCK STAIRCASE PROFILE"
    fillerTop="Unlike Egypt's flat sandy Suez trench, the Isthmus of Panama rises sharply across the rugged basalt spine of the Continental Divide."
    fillerBottom="Every daily transit elevates 100,000-ton vessels twenty-six meters above both oceans using stored tropical rainwater alone."
    cutoutSrc="media/ep02/ep02_cutout_water_pump.png"
    stampText="ZERO PUMPS USED"
    stampFrame={175}
  />
);

/** Beat 3 (World B): Zero-Flash MapLibre Flyover across the 82km Panama Isthmus */
const Beat03IsthmusMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={PANAMA_CANAL_WAYPOINTS}
      markers={PANAMA_CANAL_MARKERS}
      center={[-79.74, 9.14]}
      zoom={9.4}
      lineColor={EDITORIAL.boneWhite}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <CinemaMinimalHud
      leftText="ISTHMUS OF PANAMA // 82 KM"
      rightText="ATLANTIC ↔ CONTINENTAL DIVIDE ↔ PACIFIC"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 88, bottom: 162 }}>
      <EditorialHeroStat
        eyebrow="MOUNTAIN SPINE CROSSING"
        value="82 KM"
        subline="Bridging two oceans across dense rainforest and volcanic bedrock."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={24}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 4 (World B Signature): DepthLayeredHero — "26 METERS" BEHIND Neopanamax Container Ship over EMPTY Gatun Mist */
const Beat04ShipDepthLayered: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep02/ep02_env_gatun_mist.jpg"
      fgCutoutSrc="media/ep02/ep02_cutout_container_ship.png"
      giantBackText="26 METERS"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.88}
      giantFontSize={315}
      giantTopPx={148}
      topHeadline="100,000-TON CLIMB"
      topEyebrow="LIFTED PURELY BY GRAVITY — ZERO PUMPS"
      topAccentColor={EDITORIAL.oxidizedBrass}
      fgWidthPx={1160}
      fgBottomPx={-22}
      bgDarken={0.34}
      cameraDirection="push-in"
    />
    <CinemaMinimalHud
      leftText="VESSEL DISPLACEMENT"
      rightText="100,000+ METRIC TONS"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (World A/B Hybrid): Pre-Baked Blur Aerial + Taped Archival Polaroids */
const Beat05NatureElevatorPolaroids: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch01_canal_aerial_blur.jpg"
      preset="dolly-in"
      darken={0.48}
      lightBeam="brass"
      gradeFilter="saturate(0.48) contrast(1.12)"
      seed="ep02-ch01-b05"
    />
    <CinemaMinimalHud
      leftText="HYDROSTATIC PRINCIPLE"
      rightText="NATURE AS A HYDRAULIC ELEVATOR"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", top: 108, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <EditorialHeroStat
        eyebrow="INSTEAD OF DIGGING TO SEA LEVEL"
        value="FLOOD THE VALLEY"
        subline="Engineers turned tropical rainfall into a permanent high-altitude engine."
        accent={EDITORIAL.oxidizedBrass}
        align="center"
        delayFrames={10}
      />
    </div>
    <ArchivalPolaroidCard
      imageSrc="media/ep02/ep02_env_gatun_mist.jpg"
      caption="GATUN LAKE (+26.0M)"
      tag="RESERVOIR"
      enterFrame={22}
      rotateDeg={-3.2}
      width={450}
      height={265}
      monochrome={false}
      seed="ep02-ch01-pol1"
      style={{ left: 255, bottom: 136 }}
    />
    <ArchivalPolaroidCard
      imageSrc="media/ep02/ep02_ch02_gatun_dam.jpg"
      caption="CHAGRES RIVER DAM"
      tag="GRAVITY HEAD"
      enterFrame={64}
      rotateDeg={2.8}
      width={450}
      height={265}
      monochrome
      seed="ep02-ch01-pol2"
      style={{ right: 255, bottom: 144 }}
    />
  </AbsoluteFill>
);

/** Beat 6 (World B): Damming the Violent Tropical River — Gatun Spillway Dam */
const Beat06GatunDam: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch02_gatun_dam.jpg"
      preset="pan-right"
      darken={0.22}
      lightBeam="bone"
      gradeFilter="saturate(0.64) contrast(1.14)"
      seed="ep02-ch01-b06"
    />
    <CinemaMinimalHud
      leftText="CHAGRES RIVER IMPOUNDMENT"
      rightText="425 KM² MAN-MADE LAKE"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 155 }}>
      <EditorialHeroStat
        eyebrow="FLOODED RAINFOREST VALLEY"
        value="GATUN LAKE"
        subline="Once the largest artificial lake on Earth — perched 26 meters above both coasts."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={14}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 7 (Signature Craft Upgrade #1): Animated Elevation Cross-Section & Gravity-Lock Water-Level Stepper */
const Beat07ElevationStepper: React.FC = () => (
  <PanamaElevationLockStepper
    focusMode="full-climb"
    eyebrow="ELEVATION CROSS-SECTION // ZERO PUMPS"
    headline="3-STEP GRAVITY STAIRCASE"
  />
);

/** Beat 8 (World B): Climate Threat Foreshadowing — 100+ Ships Queued */
const Beat08ClimateForeshadow: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch06_drought_queue.jpg"
      preset="tension-push"
      darken={0.28}
      lightBeam="crimson"
      gradeFilter="saturate(0.55) contrast(1.16)"
      seed="ep02-ch01-b08"
    />
    <CinemaMinimalHud
      leftText="GLOBAL SUPPLY CHAIN RISK"
      rightText="5% OF WORLD MARITIME TRADE"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 165 }}>
      <EditorialHeroStat
        eyebrow="ONE EXTRAORDINARY VULNERABILITY"
        value="RAINWATER"
        subline="When tropical monsoons fail, this gravity machine slows world commerce."
        accent={EDITORIAL.signalCrimson}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 9 (World B): Atmospheric Culebra Cut Canyon — "Open the Blueprint" */
const Beat09OpenBlueprint: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_env_culebra_cut_empty.jpg"
      preset="dolly-in"
      darken={0.32}
      lightBeam="brass"
      gradeFilter="saturate(0.62) contrast(1.14)"
      seed="ep02-ch01-b09"
    />
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <EditorialHeroStat
        eyebrow="BLUEPRINT EARTH // EPISODE 02"
        value="OPEN THE BLUEPRINT"
        subline="How gravity, concrete, and rainwater conquered a continent."
        accent={EDITORIAL.oxidizedBrass}
        align="center"
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

export const Ep02Chapter01: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp02Chapter("ch01");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.52, dur: 48 },
    { from: 202, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
    { from: 377, file: "audio/sfx/shutter-modern.wav", vol: 0.48, dur: 24 },
    { from: 474, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 716, file: "audio/sfx/whoosh.wav", vol: 0.48, dur: 30 },
    { from: 1038, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 1285, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 1542, file: "audio/sfx/page-turn.wav", vol: 0.54, dur: 30 },
    { from: 1899, file: "audio/sfx/cinema_riser.wav", vol: 0.46, dur: 66 },
    { from: 2141, file: "audio/sfx/chapter_sting.wav", vol: 0.54, dur: 48 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Exact sum: 220+290+260+340+265+275+375+260+240 - (8*18) = 2525 - 144 = 2381f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={220}>
          <Beat01AerialColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16, rise: 12 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={290}>
          <Beat02PumpMythPrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={260}>
          <Beat03IsthmusMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.2, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={340}>
          <Beat04ShipDepthLayered />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={265}>
          <Beat05NatureElevatorPolaroids />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={275}>
          <Beat06GatunDam />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={375}>
          <Beat07ElevationStepper />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 18 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={260}>
          <Beat08ClimateForeshadow />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={240}>
          <Beat09OpenBlueprint />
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
