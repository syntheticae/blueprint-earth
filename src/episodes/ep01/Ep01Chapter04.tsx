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
import { getEp01Chapter } from "./ep01Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): 6,000 km Optical Signal Attenuation + Chapter 04 Editorial Lockup */
const Beat01LaserAttenuation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [260, 315], [1, 0], CLAMP);
  const lineW = interpolate(frame, [16, 52], [0, 330], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep01_v4/ch03_silica_glass_fiber.jpg"
        preset="dolly-in"
        darken={0.36}
        lightBeam="brass"
        gradeFilter="saturate(0.6) contrast(1.16)"
        seed="ch04-b01"
      />
      <CinemaMinimalHud
        leftText="CHAPTER 04 // PHOTONICS & POWER"
        rightText="6,000 KM TRANSATLANTIC RUN"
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
            marginBottom: 10,
            textShadow: "0 2px 12px rgba(0,0,0,0.92)",
          }}
        >
          CHAPTER 04 // OPTICAL BOOSTERS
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
          LIGHT &amp; 10,000 VOLTS
          <br />
          IN PITCH BLACK
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.oxidizedBrass, marginTop: 18 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World A): Archival Broadsheet — The 70 km Optical Attenuation Wall */
const Beat02SignalFadePrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="SUBMARINE TELECOM MONOGRAPH"
    issueCode="PHOTONICS // SEC. IV"
    headline="THE 70 KM SIGNAL WALL"
    leadBefore="Even through the purest silica glass ever manufactured, optical laser pulses fade sharply after"
    leadHighlight="sixty to one hundred kilometers"
    leadAfter="— demanding amplification miles beneath the surface."
    highlightStartFrame={24}
    photoSrc="media/ep01/shot01_abyss_cable.jpg"
    figureCaption="FIG 4.1 // TRANSOCEANIC ATTENUATION CURVE"
    fillerTop="Converting light back into electricity on the abyssal seafloor would bottleneck bandwidth and introduce catastrophic heat."
    fillerBottom="Engineers needed a passive-looking pressure capsule capable of amplifying photons directly inside glass."
    stampText="SIGNAL FADES"
    stampFrame={76}
  />
);

/** Beat 3 (World A/B Signature): Taped Walnut Workbench Dissecting Real Beryllium-Copper Repeater Cutout! */
const Beat03RepeaterWorkbench: React.FC = () => (
  <AbsoluteFill>
    <TapedDeskCableAnatomy
      vertical={false}
      specimenSrc="media/ep01_v4/repeater_cutout.png"
      specimenWidthPx={1440}
      customCallouts={[
        {
          label: "TITANIUM END-CONE",
          sub: "800 ATM PRESSURE SEAL",
          x: 340,
          y: 235,
          arrowFrom: { x: 85, y: 50 },
          arrowTo: { x: 145, y: 185 },
          delay: 24,
        },
        {
          label: "BERYLLIUM-COPPER VAULT",
          sub: "SPLICED EVERY 70 KM",
          x: 820,
          y: 720,
          arrowFrom: { x: 110, y: 0 },
          arrowTo: { x: 110, y: -125 },
          delay: 64,
        },
        {
          label: "ERBIUM AMPLIFIER CORE",
          sub: "EDFA PHOTON BOOST",
          x: 1185,
          y: 235,
          arrowFrom: { x: 40, y: 50 },
          arrowTo: { x: -40, y: 185 },
          delay: 115,
        },
      ]}
      scribbleRect={{ left: 740, top: 410, width: 420, height: 220, delay: 145 }}
    />
    <CinemaMinimalHud
      leftText="SUBSEA REPEATER CAPSULE"
      rightText="ERBIUM-DOPED FIBER AMPLIFIER"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (World B Signature): 3-Plane DepthLayeredHero — Giant "EDFA" BEHIND Beryllium-Copper Repeater! */
const Beat04EdfaDepthHero: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep01/shot03_ocean_surface_dive.jpg"
      fgCutoutSrc="media/ep01_v4/repeater_cutout.png"
      giantBackText="EDFA"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.88}
      giantFontSize={450}
      giantTopPx={145}
      topHeadline="PURE LIGHT AMPLIFIES LIGHT"
      topEyebrow="RARE-EARTH ERBIUM PHOTON EXCITATION"
      topAccentColor={EDITORIAL.oxidizedBrass}
      fgWidthPx={1420}
      fgBottomPx={290}
      bgDarken={0.58}
      cameraDirection="push-in"
    />
    <div style={{ position: "absolute", left: 92, bottom: 145 }}>
      <EditorialHeroStat
        eyebrow="STIMULATED EMISSION"
        value="NANOSECONDS"
        subline="Pump lasers excite erbium atoms to clone passing data photons at exact wavelength."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={24}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (World A/B Hybrid): Pre-Baked Blurred Power Hall + Taped Archival Polaroid Prints */
const Beat05ContinuousPowerPolaroids: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01_v4/ch04_power_feed_blur.jpg"
      preset="dolly-in"
      darken={0.48}
      lightBeam="brass"
      gradeFilter="saturate(0.5) contrast(1.12)"
      seed="ch04-b05"
    />
    <CinemaMinimalHud
      leftText="SUBSEA POWER DEMAND"
      rightText="CONTINUOUS DEEP-OCEAN FEED"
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
        eyebrow="ZERO BATTERIES AT 8,000M"
        value="SHORE-FED DC"
        subline="Every single optical pump laser along the ocean floor draws continuous shore current."
        accent={EDITORIAL.oxidizedBrass}
        align="center"
        delayFrames={10}
      />
    </div>
    <ArchivalPolaroidCard
      imageSrc="media/ep01_v4/ch03_silica_glass_fiber.jpg"
      caption="ERBIUM PUMP OPTICS"
      tag="OPTICAL"
      enterFrame={18}
      rotateDeg={-3.1}
      width={450}
      height={265}
      monochrome={false}
      seed="ch04-pol1"
      style={{ left: 255, bottom: 136 }}
    />
    <ArchivalPolaroidCard
      imageSrc="media/ep01_v4/ch04_power_feed_station.jpg"
      caption="HIGH-VOLTAGE BUSBARS"
      tag="15,000V DC"
      enterFrame={56}
      rotateDeg={2.8}
      width={450}
      height={265}
      monochrome
      seed="ch04-pol2"
      style={{ right: 255, bottom: 144 }}
    />
  </AbsoluteFill>
);

/** Beat 6 (World B): 15,000V Coastal Power Feed Equipment + Ocean Return Ground */
const Beat06PowerFeedHall: React.FC = () => {
  const frame = useCurrentFrame();
  const volts = Math.round(
    interpolate(frame, [16, 110], [1200, 15000], {
      ...CLAMP,
      easing: Easing.out(Easing.cubic),
    }),
  );

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep01_v4/ch04_power_feed_station.jpg"
        preset="dolly-in"
        darken={0.28}
        lightBeam="crimson"
        gradeFilter="saturate(0.62) contrast(1.16)"
        seed="ch04-b06"
      />
      <CinemaMinimalHud
        leftText="POWER FEED EQUIPMENT // PFE"
        rightText="+7.5KV ↔ -7.5KV · OCEAN GROUND"
        accent={EDITORIAL.signalCrimson}
      />
      <div style={{ position: "absolute", right: 96, top: 185, textAlign: "right" }}>
        <EditorialHeroStat
          eyebrow="CONTINENT-TO-CONTINENT CIRCUIT"
          value={`${volts.toLocaleString()} V`}
          subline="Direct current flows down the copper conductor — returning through the salty ocean itself."
          accent={EDITORIAL.signalCrimson}
          align="right"
          delayFrames={12}
        />
      </div>
      <div style={{ position: "absolute", left: 170, top: 225, pointerEvents: "none" }}>
        <ScribbleCircle
          width={390}
          height={310}
          color={EDITORIAL.signalCrimson}
          strokeWidth={10}
          delay={45}
          durationSteps={9}
          seed="ch04-pfe-ring"
        />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 7 (World B Signature): 25 Years Untouched at 2°C — DepthLayeredHero Repeater Finale */
const Beat07TwentyFiveYears: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep01/shot01_abyss_cable.jpg"
    fgCutoutSrc="media/ep01_v4/repeater_cutout.png"
    giantBackText="25 YRS"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={410}
    giantTopPx={135}
    topHeadline="ZERO MAINTENANCE"
    topEyebrow="RUNNING UNTOUCHED IN NEAR-ZERO WATER"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={1380}
    fgBottomPx={245}
    bgDarken={0.56}
    cameraDirection="pull-out"
  />
);

export const Ep01Chapter04: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp01Chapter("ch04");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.5, dur: 48 },
    { from: 337, file: "audio/sfx/page-turn.wav", vol: 0.5, dur: 30 },
    { from: 499, file: "audio/sfx/whoosh.wav", vol: 0.48, dur: 30 },
    { from: 951, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 1383, file: "audio/sfx/shutter-modern.wav", vol: 0.45, dur: 24 },
    { from: 1630, file: "audio/sfx/voltage_hum.wav", vol: 0.46, dur: 90 },
    { from: 2097, file: "audio/sfx/chapter_sting.wav", vol: 0.48, dur: 48 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 14, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 355+180+470+450+265+485+262 - (6*18) = 2467 - 108 = 2359f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={355}>
          <Beat01LaserAttenuation />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={180}>
          <Beat02SignalFadePrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={470}>
          <Beat03RepeaterWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={450}>
          <Beat04EdfaDepthHero />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={265}>
          <Beat05ContinuousPowerPolaroids />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={485}>
          <Beat06PowerFeedHall />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={262}>
          <Beat07TwentyFiveYears />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 18 : undefined} />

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
