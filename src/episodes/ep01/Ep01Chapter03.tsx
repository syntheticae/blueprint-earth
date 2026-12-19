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
  TapedDeskCableAnatomy,
  TiltShiftNewspaperSpread,
} from "../../components/TactilePrintEngine";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { whipPan } from "../../components/remocn/whip-pan";
import { zoomBlur } from "../../components/remocn/zoom-blur";
import { pushThrough } from "../../components/remocn/push-through";
import { InkArrow } from "../../components/remocn/ink-arrow";
import { getEp01Chapter } from "./ep01Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World A/B): Taped Workbench Specimen Opening + Chapter 03 Editorial Title */
const Beat01WorkbenchOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [160, 210], [1, 0], CLAMP);
  const lineW = interpolate(frame, [12, 48], [0, 320], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <TapedDeskCableAnatomy vertical={false} />
      <CinemaMinimalHud
        leftText="CHAPTER 03 // CROSS-SECTION"
        rightText="17MM OPTIMIZED ARCHITECTURE"
        accent={EDITORIAL.oxidizedBrass}
      />
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 96,
          opacity: titleIn * titleOut,
          transform: `translateY(${(1 - titleIn) * 20}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 4,
            color: EDITORIAL.oxidizedBrass,
            marginBottom: 8,
            textShadow: "0 2px 12px rgba(0,0,0,0.95)",
          }}
        >
          CHAPTER 03 // MATERIALS
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 84,
            fontWeight: 700,
            lineHeight: 0.94,
            color: EDITORIAL.boneWhite,
            textTransform: "uppercase",
            textShadow: "0 12px 38px rgba(0,0,0,0.95)",
          }}
        >
          ANATOMY OF A GARDEN HOSE
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.oxidizedBrass, marginTop: 14 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World B): Ultra-Pure Hair-Thin Silica Glass Optical Fibers Macro */
const Beat02SilicaGlassCore: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01_v4/ch03_silica_glass_fiber.jpg"
      preset="dolly-in"
      darken={0.2}
      lightBeam="bone"
      gradeFilter="saturate(0.7) contrast(1.12)"
      particles={false}
      seed="ch03-b02"
    />
    <CinemaMinimalHud
      leftText="CORE LAYER 01 // OPTICS"
      rightText="125 MICRON SILICA GLASS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <BlueprintCaliperCallout
      x1={560}
      y1={640}
      x2={1220}
      y2={540}
      label="125 MICRONS WIDE"
      sublabel="EACH STRAND THINNER THAN A HUMAN HAIR"
      color={EDITORIAL.boneWhite}
      delayFrames={18}
    />
    <div style={{ position: "absolute", left: 96, top: 136 }}>
      <EditorialHeroStat
        eyebrow="DEAD CENTER OF THE CABLE"
        value="SILICA GLASS"
        subline="Bundles of ultra-pure optical strands guiding laser pulses across oceans."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (World A): Archival Broadsheet — Window Pane vs Kilometers of Solid Ocean-Floor Crystal */
const Beat03ClarityBroadsheet: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="MATERIALS ENGINEERING REVIEW"
    issueCode="OPTICS // VOL. IX"
    headline="KILOMETERS OF CRYSTAL"
    leadBefore="Ordinary window glass dims light after a few inches. Submarine-grade silica lets you"
    leadHighlight="see cleanly through kilometers of solid glass"
    leadAfter="with almost zero optical scattering."
    highlightStartFrame={34}
    photoSrc="media/ep01_v4/ch03_silica_glass_fiber.jpg"
    figureCaption="FIG 3.1 // ULTRA-LOW-ATTENUATION SILICA COIL"
    fillerTop="Standard architectural soda-lime glass absorbs photons rapidly due to microscopic iron impurities trapped during smelting."
    fillerBottom="Subsea vapor-deposited silica reaches chemical purity levels where miles of glass remain clearer than open mountain air."
    stampText="99.9999% PURE"
    stampFrame={115}
  />
);

/** Beat 4 (World B): Pressurized Petroleum Jelly Water-Blocking Barrier */
const Beat04JellyBarrier: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01/shot09_garden_hose_cable.jpg"
      preset="pan-right"
      darken={0.26}
      lightBeam="brass"
      gradeFilter="saturate(0.65) contrast(1.14)"
      particles={false}
      seed="ch03-b04"
    />
    <CinemaMinimalHud
      leftText="CORE LAYER 02 // HYDRO-SEAL"
      rightText="PRESSURIZED PETROLEUM JELLY"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 155 }}>
      <EditorialHeroStat
        eyebrow="WATER MIGRATION DEFENSE"
        value="ZERO FLOOD"
        subline="Thixotropic petroleum jelly stops 800 ATM saltwater from racing down a pierced casing."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (World B): Sealed Copper Tube — Double Duty Pressure Vault & High-Voltage Conductor */
const Beat05CopperVault: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01_v4/ch04_power_feed_station.jpg"
      preset="dolly-in"
      darken={0.34}
      lightBeam="brass"
      gradeFilter="saturate(0.66) contrast(1.14)"
      seed="ch03-b05"
    />
    <CinemaMinimalHud
      leftText="CORE LAYER 03 // CONDUCTOR"
      rightText="SEALED COPPER PRESSURE VAULT"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 185 }}>
      <EditorialHeroStat
        eyebrow="DUAL-PURPOSE COPPER TUBE"
        value="VAULT + POWER"
        subline="Resists crushing hydrostatic forces while carrying thousands of volts of DC power."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (World A/B): Taped Desk Outer Armor Layers — Steel, Polycarbonate, Polyethylene */
const Beat06OuterArmorDesk: React.FC = () => (
  <AbsoluteFill>
    <TapedDeskCableAnatomy
      vertical={false}
      customCallouts={[
        {
          label: "POLYETHYLENE JACKET",
          sub: "ABRASION & SALTWATER SHIELD",
          x: 280,
          y: 250,
          arrowFrom: { x: 95, y: 50 },
          arrowTo: { x: 135, y: 175 },
          delay: 16,
        },
        {
          label: "HIGH-TENSILE STEEL",
          sub: "TENSION & CRUSH ARMOR",
          x: 615,
          y: 715,
          arrowFrom: { x: 75, y: 0 },
          arrowTo: { x: 105, y: -125 },
          delay: 42,
        },
        {
          label: "POLYCARBONATE LAYER",
          sub: "15KV ELECTRICAL INSULATION",
          x: 1020,
          y: 250,
          arrowFrom: { x: 75, y: 50 },
          arrowTo: { x: 95, y: 175 },
          delay: 68,
        },
      ]}
      scribbleRect={{ left: 525, top: 410, width: 280, height: 220, delay: 84 }}
    />
    <CinemaMinimalHud
      leftText="OUTER ARMOR STACK"
      rightText="STEEL · POLYCARBONATE · PE"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 7 (World B): Smithsonian Side-by-Side — Wrist-Thick Double Coastal Armor vs 17mm Deep Sea */
const Beat07CoastalVsAbyssal: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01_v4/ch03_double_armored_cable.jpg"
      preset="dolly-in"
      darken={0.22}
      lightBeam="bone"
      gradeFilter="saturate(0.75) contrast(1.12)"
      particles={false}
      seed="ch03-b07"
    />
    <CinemaMinimalHud
      leftText="DEPTH ARMOR PARADOX"
      rightText="SHALLOW COASTS = THICKEST ARMOR"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", right: 88, top: 82, textAlign: "right" }}>
      <EditorialHeroStat
        eyebrow="COASTAL SHALLOWS (< 2,000M)"
        value="WRIST-THICK"
        subline="Double galvanized steel armor resists ship anchors & rocky surf."
        accent={EDITORIAL.signalCrimson}
        align="right"
        delayFrames={16}
      />
    </div>
    <div style={{ position: "absolute", left: 105, top: 145 }}>
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 2,
          color: EDITORIAL.boneWhite,
          textShadow: "0 3px 16px rgba(0,0,0,0.95)",
        }}
      >
        DOUBLE GALVANIZED ARMOR (~50MM)
      </div>
      <div style={{ marginLeft: 180, marginTop: 8 }}>
        <InkArrow
          from={{ x: 20, y: 10 }}
          to={{ x: 110, y: 120 }}
          color={EDITORIAL.signalCrimson}
          strokeWidth={6}
          delay={48}
          seed="ch03-coast-arr"
        />
      </div>
    </div>
    <BlueprintCaliperCallout
      x1={320}
      y1={830}
      x2={1220}
      y2={830}
      label="DEEP OCEAN (> 2,000M): 17 MM"
      sublabel="HEAVY STEEL STRIPPED WHERE NO ANCHOR CAN REACH"
      color={EDITORIAL.boneWhite}
      delayFrames={115}
    />
  </AbsoluteFill>
);

/** Beat 8 (World B Signature): DepthLayeredHero — "17MM" BEHIND Stormy Cable Ship Hauling Thousands of KM */
const Beat08ShipCapacityOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep01_v3/stormy_atlantic_sea.jpg"
      fgCutoutSrc="media/ep01_v3/cable_ship_cutout.png"
      giantBackText="17MM"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.9}
      giantFontSize={410}
      giantTopPx={172}
      topHeadline="LIGHTWEIGHT DEEP-SEA DESIGN"
      topEyebrow="ONE VESSEL HAULS THOUSANDS OF KILOMETERS"
      topAccentColor={EDITORIAL.oxidizedBrass}
      fgWidthPx={1220}
      fgBottomPx={-24}
      bgDarken={0.36}
      cameraDirection="pull-out"
    />
    <div style={{ position: "absolute", left: 92, bottom: 160 }}>
      <EditorialHeroStat
        eyebrow="PAST 2,000 METERS DEPTH"
        value="8,000+ KM"
        subline="Coiled inside massive rotating cable tanks for single transoceanic runs."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={24}
      />
    </div>
  </AbsoluteFill>
);

export const Ep01Chapter03: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp01Chapter("ch03");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.5, dur: 48 },
    { from: 312, file: "audio/sfx/whoosh.wav", vol: 0.45, dur: 30 },
    { from: 559, file: "audio/sfx/page-turn.wav", vol: 0.5, dur: 30 },
    { from: 871, file: "audio/sfx/whip.wav", vol: 0.45, dur: 30 },
    { from: 1138, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 1405, file: "audio/sfx/page-turn.wav", vol: 0.5, dur: 30 },
    { from: 1637, file: "audio/sfx/whip.wav", vol: 0.48, dur: 30 },
    { from: 2064, file: "audio/sfx/whoosh.wav", vol: 0.48, dur: 30 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 14, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 330+265+330+285+285+250+445+475 - (7*18) = 2665 - 126 = 2539f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={330}>
          <Beat01WorkbenchOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={265}>
          <Beat02SilicaGlassCore />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={330}>
          <Beat03ClarityBroadsheet />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={285}>
          <Beat04JellyBarrier />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={285}>
          <Beat05CopperVault />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={250}>
          <Beat06OuterArmorDesk />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={445}>
          <Beat07CoastalVsAbyssal />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={475}>
          <Beat08ShipCapacityOutro />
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
