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
import { TiltShiftNewspaperSpread } from "../../components/TactilePrintEngine";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { whipPan } from "../../components/remocn/whip-pan";
import { zoomBlur } from "../../components/remocn/zoom-blur";
import { pushThrough } from "../../components/remocn/push-through";
import { InkArrow } from "../../components/remocn/ink-arrow";
import { getEp02Chapter } from "./ep02Data";
import { NeopanamaxBlueprintWipe } from "./NeopanamaxBlueprintWipe";
import { PanamaElevationLockStepper } from "./PanamaElevationLockStepper";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): Agua Clara Neopanamax Aerial + Ch05 Editorial Lockup */
const Beat01NeopanamaxOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [205, 250], [1, 0], CLAMP);
  const lineW = interpolate(frame, [14, 50], [0, 360], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep02/ep02_ch05_water_basins.jpg"
        preset="dolly-in"
        darken={0.28}
        lightBeam="brass"
        gradeFilter="saturate(0.68) contrast(1.14)"
        seed="ep02-ch05-b01"
      />
      <CinemaMinimalHud
        leftText="CHAPTER 05 // THIRD LANE EXPANSION"
        rightText="AGUA CLARA & COCOLI · 2016"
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
          CHAPTER 05 // MODERN EVOLUTION
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 88,
            fontWeight: 700,
            lineHeight: 0.94,
            color: EDITORIAL.boneWhite,
            textTransform: "uppercase",
            textShadow: "0 12px 42px rgba(0,0,0,0.92)",
          }}
        >
          1914 VS 2016:
          <br />
          THE NEOPANAMAX LEAP
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.oxidizedBrass, marginTop: 18 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World A): Archival Broadsheet — Outgrowing 33.5m & $5.4 Billion Third Lane */
const Beat02OutgrowingPanamaxPrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="GLOBAL SHIPPING DISPATCH"
    issueCode="EXPANSION // 2007–2016"
    headline="OUTGROWING 1914 CONCRETE"
    leadBefore="For a century ships bent around Panama's walls, until mega-carriers grew"
    leadHighlight="far too wide for the 33.5-meter channel"
    leadAfter="triggering a nine-year, $5.4 billion concrete expansion."
    highlightStartFrame={34}
    photoSrc="media/ep02/ep02_ch01_canal_aerial.jpg"
    figureCaption="FIG 5.1 // POST-PANAMAX VESSEL GROWTH PRESSURE"
    fillerTop="Containerized logistics demanded vessels carrying nearly three times the cargo capacity of original Panamax freighters."
    fillerBottom="Engineers excavated parallel Atlantic and Pacific third-lane approaches without halting daily 1914 operations."
    stampText="$5.4 BILLION"
    stampFrame={170}
  />
);

/** Beat 3 (World B): 427m × 55m Chambers Accommodating 14,000 TEU Vessels */
const Beat03ColossalDimensions: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch05_water_basins.jpg"
      preset="pan-left"
      darken={0.22}
      lightBeam="bone"
      gradeFilter="saturate(0.68) contrast(1.14)"
      seed="ep02-ch05-b03"
    />
    <CinemaMinimalHud
      leftText="NEOPANAMAX CHAMBER SPEC"
      rightText="427M LONG × 55M WIDE"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 140 }}>
      <EditorialHeroStat
        eyebrow="NEARLY TRIPLE CONTAINER LOAD"
        value="14,000 TEU"
        subline="55-meter concrete chambers built to carry today's colossal trans-oceanic vessels."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
    <BlueprintCaliperCallout
      x1={385}
      y1={655}
      x2={1060}
      y2={495}
      label="427M × 55M CHAMBER"
      sublabel="+64% WIDER THAN ORIGINAL 1914 LOCKS"
      color={EDITORIAL.boneWhite}
      delayFrames={28}
    />
  </AbsoluteFill>
);

/** Beat 4 (SIGNATURE CRAFT UPGRADE #2): Split-Screen 1914 Original vs 2016 Neopanamax Blueprint Curtain Wipe! */
const Beat04BlueprintWipeSplit: React.FC = () => <NeopanamaxBlueprintWipe />;

/** Beat 5 (World B Signature): DepthLayeredHero — "AZIMUTH" BEHIND Escort Tugboat Cutout over EMPTY Gatun Mist */
const Beat05TugboatEscortDepth: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep02/ep02_env_gatun_mist.jpg"
      fgCutoutSrc="media/ep02/ep02_cutout_tugboat_drought.png"
      giantBackText="AZIMUTH"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.88}
      giantFontSize={350}
      giantTopPx={152}
      topHeadline="TUGBOATS REPLACE RAIL MULES"
      topEyebrow="TWIN-AZIMUTH THRUSTER ESCORT FORE & AFT"
      topAccentColor={EDITORIAL.oxidizedBrass}
      fgWidthPx={860}
      fgBottomPx={-10}
      bgDarken={0.36}
      cameraDirection="push-in"
    />
    <CinemaMinimalHud
      leftText="NEOPANAMAX GUIDANCE"
      rightText="360° AZIMUTH PROPULSION"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 6 (World B Signature): DepthLayeredHero — "4,000 TONS" BEHIND 2016 Rolling Steel Gate Cutout over EMPTY Lock Canyon */
const Beat06RollingGateDepth: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep02/ep02_env_concrete_wall_empty.jpg"
      fgCutoutSrc="media/ep02/ep02_cutout_rolling_gate.png"
      giantBackText="4,000 TONS"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.9}
      giantFontSize={310}
      giantTopPx={148}
      topHeadline="16 MONUMENTAL ROLLING GATES"
      topEyebrow="TALLER THAN A 10-STORY BUILDING · GLIDING HORIZONTALLY"
      topAccentColor={EDITORIAL.signalCrimson}
      fgWidthPx={920}
      fgBottomPx={-16}
      bgDarken={0.44}
      cameraDirection="pull-out"
    />
    <CinemaMinimalHud
      leftText="STEEL CAISSON GATES"
      rightText="33M TALL · 4,000+ METRIC TONS"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** Beat 7 (World B): 3 Stepped Tiered Water-Saving Basins Flanking Every Chamber */
const Beat07WaterSavingBasins: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch05_water_basins.jpg"
      preset="pan-right"
      darken={0.2}
      lightBeam="brass"
      gradeFilter="saturate(0.72) contrast(1.14)"
      seed="ep02-ch05-b07"
    />
    <CinemaMinimalHud
      leftText="WATER-SAVING BASINS"
      rightText="3 STEPPED TIERS PER CHAMBER"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 140 }}>
      <EditorialHeroStat
        eyebrow="GRAVITY SIDE-DRAIN RECYCLING"
        value="60% REUSED"
        subline="Instead of dumping into the sea, water drains sideways into terraced basins for the next ship."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
    <div style={{ position: "absolute", left: 1270, top: 245 }}>
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: 2,
          color: EDITORIAL.boneWhite,
          backgroundColor: "rgba(9, 13, 20, 0.86)",
          borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
          padding: "7px 14px",
        }}
      >
        TIERED GRAVITY BASINS
      </div>
      <div style={{ marginLeft: 0, marginTop: 10 }}>
        <InkArrow
          from={{ x: 140, y: 12 }}
          to={{ x: 205, y: 365 }}
          color={EDITORIAL.boneWhite}
          strokeWidth={6}
          delay={34}
          seed="ep02-basin-arr"
        />
      </div>
    </div>
  </AbsoluteFill>
);

/** Beat 8 (World A): Elevation Stepper Recap — 7% Less Water Than Smaller 1914 Locks */
const Beat08LessWaterRecap: React.FC = () => (
  <PanamaElevationLockStepper
    focusMode="culvert-hydraulics"
    eyebrow="NEOPANAMAX EFFICIENCY // 60% RECYCLED"
    headline="7% LESS WATER THAN 1914 LOCKS"
  />
);

export const Ep02Chapter05: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp02Chapter("ch05");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.5, dur: 48 },
    { from: 292, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
    { from: 604, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 941, file: "audio/sfx/switch.wav", vol: 0.5, dur: 24 },
    { from: 1338, file: "audio/sfx/whoosh.wav", vol: 0.48, dur: 30 },
    { from: 1610, file: "audio/sfx/seismic_impact.wav", vol: 0.52, dur: 48 },
    { from: 1992, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 2339, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Exact sum: 310+330+355+415+290+400+365+392 - (7*18) = 2857 - 126 = 2731f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={310}>
          <Beat01NeopanamaxOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={330}>
          <Beat02OutgrowingPanamaxPrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={355}>
          <Beat03ColossalDimensions />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={415}>
          <Beat04BlueprintWipeSplit />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={290}>
          <Beat05TugboatEscortDepth />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={400}>
          <Beat06RollingGateDepth />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={365}>
          <Beat07WaterSavingBasins />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={392}>
          <Beat08LessWaterRecap />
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
