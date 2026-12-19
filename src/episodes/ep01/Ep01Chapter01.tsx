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
  CinemaLightLeakOverlay,
  CinemaMediaPlate,
  CinemaMinimalHud,
  EditorialHeroStat,
} from "../../components/CinemaCameraRig";
import { MapLibreCableFlyover } from "../../components/MapLibreCableFlyover";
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
import { InkArrow } from "../../components/remocn/ink-arrow";
import { getEp01Chapter } from "./ep01Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): Desaturated Abyssal Cold Open + Subtle Depth Watermark & Minimal Chapter Lockup */
const Beat01AbyssColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [145, 182], [1, 0], CLAMP);
  const lineW = interpolate(frame, [18, 52], [0, 320], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep01/shot01_abyss_cable.jpg"
        preset="dolly-in"
        darken={0.24}
        lightBeam="bone"
        gradeFilter="saturate(0.65) contrast(1.12)"
        seed="ch01-b01"
      />
      <CinemaMinimalHud
        leftText="BLUEPRINT EARTH // EP01"
        rightText="DEPTH 8,000M · ABYSSAL FLOOR"
        accent={EDITORIAL.oxidizedBrass}
      />

      {/* Restrained architectural depth watermark breathing quietly in deep negative space */}
      <div
        style={{
          position: "absolute",
          right: 84,
          bottom: 130,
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
        8,000M
      </div>

      {/* Minimal editorial chapter lockup — strict Bone White + 1 Oxidized Brass accent */}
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
          CHAPTER 01 // SUBSEA INFRASTRUCTURE
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 96,
            fontWeight: 700,
            lineHeight: 0.94,
            letterSpacing: 1,
            color: EDITORIAL.boneWhite,
            textTransform: "uppercase",
            textShadow: "0 12px 42px rgba(0,0,0,0.92)",
          }}
        >
          THE INVISIBLE
          <br />
          ARTERY
        </div>
        <div
          style={{
            width: lineW,
            height: 3,
            backgroundColor: EDITORIAL.oxidizedBrass,
            marginTop: 20,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World A): Macro 50mm Tilt-Shift Archival Broadsheet + Live Highlighter + Floating Satellite Cutout */
const Beat02ArchivalSatelliteMyth: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="THE INFRASTRUCTURE CHRONICLE"
    issueCode="ARCHIVE DOSSIER // VOL. IV"
    headline="THE WIRELESS ILLUSION"
    leadBefore="Most people imagine their messages"
    leadHighlight="bouncing off satellites in orbit"
    leadAfter="across an invisible ring of spaceborne relays — yet reality runs miles below."
    highlightStartFrame={32}
    photoSrc="media/ep01/shot02_orbital_satellites.jpg"
    cutoutSrc="media/ep01_v3/satellite_cutout.png"
    stampText="< 1% ACTUAL SHARE"
    stampFrame={190}
  />
);

/** Beat 3 (World B): Zero-Flash MapLibre Transatlantic Flyover — Obsidian + Bone White Trace + Crimson Suez Chokepoint */
const Beat03MapLibreGlobal: React.FC = () => {
  const frame = useCurrentFrame();
  const surge = interpolate(frame, [145, 178], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <MapLibreCableFlyover
        waypoints={[
          [-74.006, 40.7128],
          [-38.0, 46.5],
          [-5.69, 50.07],
          [5.37, 43.3],
          [32.55, 29.97],
        ]}
        markers={[
          { name: "NEW YORK", coords: [-74.006, 40.7128], role: "hub" },
          { name: "CORNWALL UK", coords: [-5.69, 50.07], role: "hub" },
          { name: "MARSEILLE", coords: [5.37, 43.3], role: "hub" },
          { name: "SUEZ CORRIDOR", coords: [32.55, 29.97], role: "choke" },
        ]}
        lineColor={EDITORIAL.boneWhite}
        coreColor="#FFFFFF"
        ghostColor={EDITORIAL.mutedStone}
        chokeColor={EDITORIAL.signalCrimson}
      />
      <CinemaMinimalHud
        leftText="GLOBAL SUBSEA TRUNK"
        rightText="550+ ACTIVE CABLE SYSTEMS"
        accent={EDITORIAL.oxidizedBrass}
      />

      <div
        style={{
          position: "absolute",
          left: 88,
          bottom: 158,
          opacity: 0.25 + surge * 0.75,
          transform: `translateY(${(1 - surge) * 18}px)`,
        }}
      >
        <EditorialHeroStat
          eyebrow="INTERCONTINENTAL TRAFFIC SHARE"
          value="99.0%"
          subline="Carried physically along deep-ocean fiber optic corridors."
          accent={EDITORIAL.oxidizedBrass}
          delayFrames={148}
        />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 4 (World A/B Hybrid): $10 Trillion Optical Vault + Taped Archival Polaroid Evidence Drops */
const Beat04TenTrillionVault: React.FC = () => {
  const frame = useCurrentFrame();
  const counter = interpolate(frame, [16, 72], [0.4, 10.0], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep01/shot05_financial_datacenter.jpg"
        preset="dolly-in"
        darken={0.56}
        lightBeam="brass"
        gradeFilter="saturate(0.45) contrast(1.12) blur(3.5px)"
        seed="ch01-b04"
      />
      <CinemaMinimalHud
        leftText="CABLE LANDING STATION"
        rightText="SWIFT // GLOBAL CLEARING"
        accent={EDITORIAL.oxidizedBrass}
      />

      {/* Restrained top editorial numeric reveal */}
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
          eyebrow="DAILY INTERBANK SETTLEMENT"
          value={`$${counter.toFixed(1)} TRILLION`}
          subline="Sovereign clearing, banking, and cloud traffic pulsing every millisecond."
          accent={EDITORIAL.oxidizedBrass}
          align="center"
          delayFrames={8}
        />
      </div>

      {/* Tactile Polaroid Evidence Prints dropping onto frame with masking tape & cast shadows */}
      <ArchivalPolaroidCard
        imageSrc="media/ep01/shot05_financial_datacenter.jpg"
        caption="OPTICAL LANDING VAULT"
        tag="SWIFT"
        enterFrame={22}
        rotateDeg={-3.4}
        width={450}
        height={265}
        monochrome={false}
        seed="pol-vault"
        style={{ left: 260, bottom: 138 }}
      />
      <ArchivalPolaroidCard
        imageSrc="media/ep01/shot01_abyss_cable.jpg"
        caption="ABYSSAL FIBER BACKBONE"
        tag="250+ TBPS"
        enterFrame={62}
        rotateDeg={2.8}
        width={450}
        height={265}
        monochrome
        seed="pol-fiber"
        style={{ right: 260, bottom: 146 }}
      />
    </AbsoluteFill>
  );
};

/** Beat 5 (World B): Pitch-Black ROV Sweep + Crisp Bone-White Caliper & Brass InkArrow */
const Beat05RovSweep: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01/shot06_abyssal_rov_sweep.jpg"
      preset="dolly-in"
      darken={0.18}
      lightBeam="bone"
      gradeFilter="saturate(0.62) contrast(1.14)"
      seed="ch01-b05"
    />
    <CinemaMinimalHud
      leftText="ABYSSAL SURVEY // ROV FEED"
      rightText="TEMP 2.0°C · ZERO SUNLIGHT"
      accent={EDITORIAL.oxidizedBrass}
    />

    <BlueprintCaliperCallout
      x1={480}
      y1={760}
      x2={960}
      y2={610}
      label="ACTIVE SUBSEA ARTERY"
      sublabel="RESTING IN ABYSSAL VOLCANIC SILT"
      color={EDITORIAL.boneWhite}
      delayFrames={24}
    />

    <div style={{ position: "absolute", left: 1080, top: 340 }}>
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 2.2,
          color: EDITORIAL.oxidizedBrass,
          textShadow: "0 3px 16px rgba(0,0,0,0.95)",
          marginBottom: 4,
        }}
      >
        PITCH-BLACK SEABED
      </div>
      <div style={{ marginLeft: -220, marginTop: 8 }}>
        <InkArrow
          from={{ x: 250, y: 12 }}
          to={{ x: 20, y: 175 }}
          color={EDITORIAL.oxidizedBrass}
          strokeWidth={6}
          delay={42}
          seed="rov-arrow"
        />
      </div>
    </div>
  </AbsoluteFill>
);

/** Beat 6 (World B): Surface-to-Trench Bathymetric Plunge */
const Beat06OceanPlunge: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const depthM = Math.round(
    interpolate(frame, [0, durationInFrames - 1], [120, 4200], {
      ...CLAMP,
      easing: Easing.inOut(Easing.quad),
    }),
  );
  const atm = Math.round(1 + depthM / 10);

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep01/shot03_ocean_surface_dive.jpg"
        preset="dive-down"
        darken={0.26}
        lightBeam="bone"
        gradeFilter="saturate(0.58) contrast(1.14)"
        seed="ch01-b06"
      />
      <CinemaMinimalHud
        leftText="BATHYMETRIC DESCENT"
        rightText={`-${depthM.toLocaleString()} M // ${atm} ATM`}
        accent={EDITORIAL.oxidizedBrass}
      />

      <div style={{ position: "absolute", left: 96, top: 255 }}>
        <EditorialHeroStat
          eyebrow="MAXIMUM OPERATING DEPTH"
          value="8,000 M"
          subline="Deeper than Mount Everest inverted beneath the waves."
          accent={EDITORIAL.oxidizedBrass}
          delayFrames={16}
        />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 7 (World B Signature): 3-Plane DepthLayeredHero — Giant "8,000M" BEHIND Foreground Titanic Cutout! */
const Beat07TitanicDepthLayered: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const depthM = Math.round(
    interpolate(frame, [0, durationInFrames - 24], [3800, 8000], {
      ...CLAMP,
      easing: Easing.inOut(Easing.cubic),
    }),
  );
  const atm = Math.round(1 + depthM / 10);
  const isExtreme = atm > 600;
  const accent = isExtreme ? EDITORIAL.signalCrimson : EDITORIAL.oxidizedBrass;

  return (
    <AbsoluteFill>
      <DepthLayeredHero
        bgImageSrc="media/ep01/shot03_ocean_surface_dive.jpg"
        fgCutoutSrc="media/ep01_v3/titanic_bow_cutout.png"
        giantBackText="8,000M"
        giantBackColor={EDITORIAL.boneWhite}
        giantBackOpacity={0.86}
        giantFontSize={410}
        giantTopPx={125}
        fgWidthPx={1040}
        fgBottomPx={-40}
        fgRightPx={55}
        bgDarken={0.58}
        cameraDirection="push-in"
      />
      <CinemaMinimalHud
        leftText="DEEP-SEA BENCHMARK // 3,800M → 8,000M"
        rightText={`DEPTH ${depthM.toLocaleString()}M · ${atm} ATM`}
        accent={accent}
      />

      <div style={{ position: "absolute", left: 92, bottom: 165 }}>
        <EditorialHeroStat
          eyebrow="HYDROSTATIC FORCE"
          value={`${atm} ATM`}
          subline="Equivalent to balancing an adult elephant on every square inch."
          accent={accent}
          delayFrames={14}
        />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 8 (World B): Steel Submarine Hull Implosion — Single Signal Crimson Accent + Damped Impact Shake */
const Beat08SubmarineCrush: React.FC = () => {
  const frame = useCurrentFrame();
  const decay = Math.exp(-frame / 9.5);
  const shakeX = decay * Math.sin(frame * 2.4) * 20;
  const shakeY = decay * Math.cos(frame * 3.1) * 16;
  const flash = interpolate(frame, [0, 4, 14], [0.2, 0.07, 0], CLAMP);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: EDITORIAL.obsidian }}>
      <AbsoluteFill style={{ transform: `translate(${shakeX}px, ${shakeY}px) scale(${1 + decay * 0.03})` }}>
        <CinemaMediaPlate
          imageSrc="media/ep01/shot08_submarine_crush.jpg"
          preset="tension-push"
          darken={0.22}
          lightBeam="crimson"
          gradeFilter="saturate(0.55) contrast(1.18)"
          seed="ch01-b08"
        />
      </AbsoluteFill>

      <CinemaMinimalHud
        leftText="STRUCTURAL FAILURE LIMIT"
        rightText="HOLLOW STEEL HULL // ~1,000M"
        accent={EDITORIAL.signalCrimson}
      />

      <div style={{ position: "absolute", left: 94, top: 155 }}>
        <EditorialHeroStat
          eyebrow="PRESSURE IMPLOSION"
          value="800×"
          subline="Surface atmospheric pressure — flattens hollow military steel hulls instantly."
          accent={EDITORIAL.signalCrimson}
          delayFrames={8}
        />
      </div>

      <div style={{ position: "absolute", left: 685, top: 240, pointerEvents: "none" }}>
        <ScribbleCircle
          width={420}
          height={310}
          color={EDITORIAL.signalCrimson}
          strokeWidth={10}
          delay={22}
          durationSteps={10}
          seed="hull-crush"
        />
      </div>

      {flash > 0 && (
        <AbsoluteFill style={{ backgroundColor: `rgba(244,241,234,${flash})`, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};

/** Beat 9 (World B): Macro Studio Comparison — Garden Hose vs 17mm Cable (Strict Bone + Brass) */
const Beat09GardenHoseScale: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01/shot09_garden_hose_cable.jpg"
      preset="dolly-in"
      darken={0.2}
      lightBeam="brass"
      gradeFilter="saturate(0.68) contrast(1.12)"
      particles={false}
      seed="ch01-b09"
    />
    <CinemaMinimalHud
      leftText="PHYSICAL SCALE BENCHMARK"
      rightText="OUTER DIAMETER: 17–21 MM"
      accent={EDITORIAL.oxidizedBrass}
    />

    <BlueprintCaliperCallout
      x1={420}
      y1={720}
      x2={1460}
      y2={720}
      label="17–21 MM DIAMETER"
      sublabel="BARELY WIDER THAN A BACKYARD GARDEN HOSE"
      color={EDITORIAL.boneWhite}
      delayFrames={20}
    />

    <div style={{ position: "absolute", left: 102, top: 132 }}>
      <EditorialHeroStat
        eyebrow="ZERO HOLLOW AIR GAPS"
        value="17 MM"
        subline="Solid-packed engineering survives 800 ATM for 25 years straight."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 10 (World A/B Tactile Climax): Taped Engineer's Desk Blueprint + Photoreal Cable Cutout (ZERO Toy Three.js!) */
const Beat10TapedDeskAnatomy: React.FC = () => (
  <AbsoluteFill>
    <TapedDeskCableAnatomy vertical={false} />
    <CinemaMinimalHud
      leftText="ENGINEERING DISSECTION // SPECIMEN 01"
      rightText="SILICA GLASS · 15KV COPPER · STEEL ARMOR"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 11 (World B Signature): 3-Plane DepthLayeredHero — Giant "BLUEPRINT" BEHIND Stormy Cable Ship Cutout! */
const Beat11CableShipDepthOutro: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep01_v3/stormy_atlantic_sea.jpg"
    fgCutoutSrc="media/ep01_v3/cable_ship_cutout.png"
    giantBackText="BLUEPRINT"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={350}
    giantTopPx={165}
    topHeadline="BLUEPRINT EARTH"
    topEyebrow="OPENING THE ENGINEERING DOSSIER"
    topAccentColor={EDITORIAL.signalCrimson}
    fgWidthPx={1240}
    fgBottomPx={-24}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep01Chapter01: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp01Chapter("ch01");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.52, dur: 48 },
    { from: 194, file: "audio/sfx/whoosh.wav", vol: 0.44, dur: 30 },
    { from: 386, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 432, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
    { from: 680, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 704, file: "audio/sfx/shutter-modern.wav", vol: 0.44, dur: 24 },
    { from: 744, file: "audio/sfx/shutter-modern.wav", vol: 0.44, dur: 24 },
    { from: 924, file: "audio/sfx/sonar_ping.wav", vol: 0.45, dur: 60 },
    { from: 1152, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 1320, file: "audio/sfx/cinema_riser.wav", vol: 0.48, dur: 66 },
    { from: 1545, file: "audio/sfx/seismic_impact.wav", vol: 0.62, dur: 54 },
    { from: 1716, file: "audio/sfx/shutter-modern.wav", vol: 0.48, dur: 24 },
    { from: 1924, file: "audio/sfx/page-turn.wav", vol: 0.54, dur: 30 },
    { from: 2102, file: "audio/sfx/chapter_sting.wav", vol: 0.54, dur: 48 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 18, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 216+255+269+249+240+207+222+189+230+195+147 - (18+18+20+18+18+18+18+20+18) = 2419 - 166 = 2253f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={216}>
          <Beat01AbyssColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 18, rise: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={255}>
          <Beat02ArchivalSatelliteMyth />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 26 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={269}>
          <Beat03MapLibreGlobal />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.2, blur: 14 })}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence durationInFrames={249}>
          <Beat04TenTrillionVault />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={24}>
          <CinemaLightLeakOverlay hueShift={34} />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence durationInFrames={240}>
          <Beat05RovSweep />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={207}>
          <Beat06OceanPlunge />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={222}>
          <Beat07TitanicDepthLayered />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 28 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={189}>
          <Beat08SubmarineCrush />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 18 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={230}>
          <Beat09GardenHoseScale />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.3, blur: 14 })}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence durationInFrames={195}>
          <Beat10TapedDeskAnatomy />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={147}>
          <Beat11CableShipDepthOutro />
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
