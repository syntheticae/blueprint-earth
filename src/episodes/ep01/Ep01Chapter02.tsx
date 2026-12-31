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
import { ScribbleCircle } from "../../components/remocn/scribble-circle";
import { InkArrow } from "../../components/remocn/ink-arrow";
import { getEp01Chapter } from "./ep01Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): Global 1.4M km Subsea Map + Chapter 02 Editorial Lockup */
const Beat01GlobalMapOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [260, 310], [1, 0], CLAMP);
  const lineW = interpolate(frame, [16, 54], [0, 340], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <MapLibreCableFlyover
        waypoints={[
          [-74.006, 40.7128],
          [-5.69, 50.07],
          [5.37, 43.3],
          [32.55, 29.97],
          [72.87, 19.07],
        ]}
        markers={[
          { name: "NEW YORK", coords: [-74.006, 40.7128], role: "hub" },
          { name: "EUROPE HUB", coords: [-5.69, 50.07], role: "hub" },
          { name: "SUEZ", coords: [32.55, 29.97], role: "choke" },
          { name: "MUMBAI", coords: [72.87, 19.07], role: "hub" },
        ]}
        center={[12, 34]}
        zoom={2.2}
        lineColor={EDITORIAL.boneWhite}
        coreColor="#FFFFFF"
        ghostColor={EDITORIAL.mutedStone}
        chokeColor={EDITORIAL.signalCrimson}
      />
      <CinemaMinimalHud
        leftText="CHAPTER 02 // GLOBAL TOPOLOGY"
        rightText="550+ SYSTEMS · 1.4M KM"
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
          CHAPTER 02 // CARTOGRAPHY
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
          THE 1.4 MILLION
          <br />
          KILOMETER MAP
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.oxidizedBrass, marginTop: 18 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World A): Archival Broadsheet — Equator 35x / Moon & Back Twice */
const Beat02EquatorScalePrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="GLOBAL INFRASTRUCTURE ATLAS"
    issueCode="SURVEY // SHEET 02"
    headline="AROUND EARTH 35 TIMES"
    leadBefore="More than 1.4 million kilometers of subsea fiber — enough to"
    leadHighlight="loop around Earth's equator thirty-five times"
    leadAfter="or stretch all the way to the Moon and back nearly twice."
    highlightStartFrame={34}
    photoSrc="media/ep01/shot01_abyss_cable.jpg"
    figureCaption="FIG 2.1 // CUMULATIVE SUBSEA FIBER LENGTH"
    fillerTop="Active submarine cable networks now form the largest uninterrupted industrial span ever installed across the Earth's crust."
    fillerBottom="Every trunk route balances ocean depth, seismic faults, and coastal landing topography across multi-decade lifespans."
    cutoutSrc="media/ep01_v3/cable_specimen_cutout.png"
    stampText="1.4M KILOMETERS"
    stampFrame={115}
  />
);

/** Beat 3 (World B): LEO Satellites vs Deep-Ocean Physics */
const Beat03PhysicsBeatsOrbit: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01/shot02_orbital_satellites.jpg"
      preset="pan-left"
      darken={0.28}
      lightBeam="bone"
      gradeFilter="saturate(0.58) contrast(1.16)"
      particles={false}
      seed="ch02-b03"
    />
    <CinemaMinimalHud
      leftText="ORBITAL VS SUBSEA PHYSICS"
      rightText="LATENCY & CAPACITY AUDIT"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", right: 110, top: 230, width: 580 }}>
      <EditorialHeroStat
        eyebrow="THERMAL & BANDWIDTH PHYSICS"
        value="UNBEATABLE"
        subline="Glass fiber carries orders of magnitude more terabits per watt than radio beams in orbit."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={16}
      />
    </div>
    <div style={{ position: "absolute", left: 260, top: 290, pointerEvents: "none" }}>
      <ScribbleCircle
        width={420}
        height={290}
        color={EDITORIAL.signalCrimson}
        strokeWidth={10}
        delay={38}
        durationSteps={9}
        seed="ch02-leo-ring"
      />
    </div>
  </AbsoluteFill>
);

/** Beat 4 (World A/B Hybrid): Pre-Baked Blurred Vault + Taped Archival Polaroid Evidence */
const Beat04TerabitReliability: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01_v4/shot05_vault_blur.jpg"
      preset="dolly-in"
      darken={0.48}
      lightBeam="brass"
      gradeFilter="saturate(0.45) contrast(1.12)"
      seed="ch02-b04"
    />
    <CinemaMinimalHud
      leftText="OPTICAL THROUGHPUT"
      rightText="ROCK-SOLID LATENCY"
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
        eyebrow="SINGLE MODERN FIBER PAIR"
        value="TENS OF TBPS"
        subline="Fraction of orbital cost per gigabit — immune to weather storms and solar flares."
        accent={EDITORIAL.oxidizedBrass}
        align="center"
        delayFrames={10}
      />
    </div>
    <ArchivalPolaroidCard
      imageSrc="media/ep01/shot05_financial_datacenter.jpg"
      caption="TERABIT OPTICAL TRUNK"
      tag="LOW COST/GB"
      enterFrame={22}
      rotateDeg={-3.2}
      width={450}
      height={265}
      monochrome={false}
      seed="ch02-pol1"
      style={{ left: 255, bottom: 136 }}
    />
    <ArchivalPolaroidCard
      imageSrc="media/ep01/shot06_abyssal_rov_sweep.jpg"
      caption="ZERO SOLAR FLARE DRIFT"
      tag="SHIELDED"
      enterFrame={68}
      rotateDeg={2.9}
      width={450}
      height={265}
      monochrome
      seed="ch02-pol2"
      style={{ right: 255, bottom: 144 }}
    />
  </AbsoluteFill>
);

/** Beat 5 (World B Signature): DepthLayeredHero — "CHOKEPOINTS" BEHIND Cable Ship Cutout */
const Beat05VulnerabilityReveal: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep01_v3/stormy_atlantic_sea.jpg"
    fgCutoutSrc="media/ep01_v3/cable_ship_cutout.png"
    giantBackText="CHOKEPOINTS"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.86}
    giantFontSize={275}
    giantTopPx={185}
    topHeadline="STRATEGIC VULNERABILITY"
    topEyebrow="GEOGRAPHIC CORRIDOR FUNNELING"
    topAccentColor={EDITORIAL.signalCrimson}
    fgWidthPx={1220}
    fgBottomPx={-24}
    bgDarken={0.38}
    cameraDirection="push-in"
  />
);

/** Beat 6 (World B): Underwater Volcanic Cliffs & Ridges Avoided by Engineers */
const Beat06VolcanicRidges: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01_v4/ch02_sonar_bathymetry.jpg"
      preset="dolly-in"
      darken={0.18}
      lightBeam="bone"
      gradeFilter="saturate(0.62) contrast(1.15)"
      seed="ch02-b06"
    />
    <CinemaMinimalHud
      leftText="SEABED TERRAIN HAZARDS"
      rightText="VOLCANIC RIDGES & SEAMOUNTS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <BlueprintCaliperCallout
      x1={470}
      y1={700}
      x2={1060}
      y2={560}
      label="STEEP ABYSSAL CANYON"
      sublabel="SUSPENDED SPANS SNAP UNDER CURRENTS"
      color={EDITORIAL.boneWhite}
      delayFrames={24}
    />
    <div style={{ position: "absolute", left: 1120, top: 280 }}>
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 2.2,
          color: EDITORIAL.oxidizedBrass,
          textShadow: "0 3px 16px rgba(0,0,0,0.95)",
        }}
      >
        SHARP BASALT RIDGES
      </div>
      <div style={{ marginLeft: -170, marginTop: 8 }}>
        <InkArrow
          from={{ x: 210, y: 12 }}
          to={{ x: 20, y: 165 }}
          color={EDITORIAL.oxidizedBrass}
          strokeWidth={6}
          delay={44}
          seed="ch02-ridge-arr"
        />
      </div>
    </div>
  </AbsoluteFill>
);

/** Beat 7 (World B): Indo-Pacific Chokepoints — Suez -> Red Sea -> Malacca -> Luzon Strait */
const Beat07IndoPacificChokepoints: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={[
        [5.37, 43.3],
        [32.55, 29.97],
        [43.33, 12.6],
        [72.87, 19.07],
        [101.5, 2.5],
        [120.8, 21.0],
      ]}
      markers={[
        { name: "SUEZ & RED SEA", coords: [32.55, 29.97], role: "choke" },
        { name: "MALACCA STRAIT", coords: [101.5, 2.5], role: "choke" },
        { name: "LUZON STRAIT", coords: [120.8, 21.0], role: "choke" },
        { name: "MUMBAI HUB", coords: [72.87, 19.07], role: "hub" },
      ]}
      center={[78, 17]}
      zoom={2.3}
      lineColor={EDITORIAL.boneWhite}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <CinemaMinimalHud
      leftText="EUROPE ↔ ASIA CORRIDORS"
      rightText="3 CRITICAL CHOKEPOINTS"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 88, bottom: 160 }}>
      <EditorialHeroStat
        eyebrow="NARROW GEOGRAPHIC BOTTLENECKS"
        value="3 STRAITS"
        subline="Suez, Malacca, and Luzon funnel dozens of intercontinental cables together."
        accent={EDITORIAL.signalCrimson}
        delayFrames={24}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 8 (World B): Months of Multi-Beam Sonar Surveys */
const Beat08SonarSurveyOutro: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01_v4/ch02_sonar_bathymetry.jpg"
      preset="pan-right"
      darken={0.22}
      lightBeam="brass"
      gradeFilter="saturate(0.55) contrast(1.16)"
      seed="ch02-b08"
    />
    <CinemaMinimalHud
      leftText="PRE-LAY HYDROGRAPHY"
      rightText="MULTI-BEAM SONAR MAPPING"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 240 }}>
      <EditorialHeroStat
        eyebrow="BEFORE 1 KM TOUCHES WATER"
        value="MONTHS"
        subline="High-resolution multi-beam sonar charts every meter of abyssal silt and rock."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={16}
      />
    </div>
  </AbsoluteFill>
);

export const Ep01Chapter02: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp01Chapter("ch02");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.5, dur: 48 },
    { from: 332, file: "audio/sfx/page-turn.wav", vol: 0.5, dur: 30 },
    { from: 594, file: "audio/sfx/whip.wav", vol: 0.45, dur: 30 },
    { from: 816, file: "audio/sfx/shutter-modern.wav", vol: 0.45, dur: 24 },
    { from: 884, file: "audio/sfx/shutter-modern.wav", vol: 0.44, dur: 24 },
    { from: 1148, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 1330, file: "audio/sfx/sonar_ping.wav", vol: 0.48, dur: 60 },
    { from: 1637, file: "audio/sfx/whip.wav", vol: 0.48, dur: 30 },
    { from: 2070, file: "audio/sfx/sonar_ping.wav", vol: 0.46, dur: 60 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 14, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 350+280+240+350+200+325+451+250 - (7*18) = 2446 - 126 = 2320f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={350}>
          <Beat01GlobalMapOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16, rise: 12 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={280}>
          <Beat02EquatorScalePrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={240}>
          <Beat03PhysicsBeatsOrbit />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={350}>
          <Beat04TerabitReliability />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={200}>
          <Beat05VulnerabilityReveal />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={325}>
          <Beat06VolcanicRidges />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={451}>
          <Beat07IndoPacificChokepoints />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={250}>
          <Beat08SonarSurveyOutro />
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
