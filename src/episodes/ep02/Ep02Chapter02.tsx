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
import { TiltShiftNewspaperSpread } from "../../components/TactilePrintEngine";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { whipPan } from "../../components/remocn/whip-pan";
import { zoomBlur } from "../../components/remocn/zoom-blur";
import { pushThrough } from "../../components/remocn/push-through";
import { ScribbleCircle } from "../../components/remocn/scribble-circle";
import {
  CAPE_HORN_DETOUR_WAYPOINTS,
  CAPE_HORN_MARKERS,
  getEp02Chapter,
  PANAMA_CANAL_MARKERS,
  PANAMA_CANAL_WAYPOINTS,
} from "./ep02Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): Pre-1914 Cape Horn 21,000km Voyage MapLibre + Chapter 02 Editorial Title */
const Beat01CapeHornMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [240, 290], [1, 0], CLAMP);
  const lineW = interpolate(frame, [16, 54], [0, 340], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <MapLibreCableFlyover
        waypoints={CAPE_HORN_DETOUR_WAYPOINTS}
        markers={CAPE_HORN_MARKERS}
        center={[-66, -14]}
        zoom={1.72}
        lineColor={EDITORIAL.boneWhite}
        coreColor="#FFFFFF"
        ghostColor={EDITORIAL.mutedStone}
        chokeColor={EDITORIAL.signalCrimson}
      />
      <CinemaMinimalHud
        leftText="CHAPTER 02 // MARITIME GEOGRAPHY"
        rightText="PRE-1914 DETOUR: 21,000 KM"
        accent={EDITORIAL.oxidizedBrass}
      />
      <div
        style={{
          position: "absolute",
          bottom: 165,
          left: 88,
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
          CHAPTER 02 // HISTORY & GEOGRAPHY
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
          THE 82-KILOMETER
          <br />
          SHORTCUT
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.oxidizedBrass, marginTop: 18 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World B): Zoomed Panama Isthmus Shortcut — Erasing 13,000 KM */
const Beat02IsthmusShortcut: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={PANAMA_CANAL_WAYPOINTS}
      markers={PANAMA_CANAL_MARKERS}
      center={[-79.75, 9.15]}
      zoom={9.5}
      lineColor={EDITORIAL.oxidizedBrass}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <CinemaMinimalHud
      leftText="TRANS-OCEANIC SHORTCUT"
      rightText="SAVES 13,000 KM PER VOYAGE"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 88, bottom: 162 }}>
      <EditorialHeroStat
        eyebrow="GLOBAL SHIPPING SAVINGS"
        value="-13,000 KM"
        subline="Cutting across 82 km of jungle erased weeks of hazardous Cape Horn storms."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={20}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (World A): Archival Broadsheet — Ferdinand de Lesseps' 1881 Sea-Level Gamble */
const Beat03FrenchGamblePrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="ENGINEERING ARCHIVE LEDGER"
    issueCode="PANAMA // 1881–1889"
    headline="DE LESSEPS' GAMBLE"
    leadBefore="Flush with triumph after completing Egypt's flat, sandy Suez Canal, France launched a"
    leadHighlight="sea-level excavation across Panama"
    leadAfter="— triggering one of history's gravest engineering catastrophes."
    highlightStartFrame={36}
    photoSrc="media/ep02/ep02_ch02_french_excavation.jpg"
    figureCaption="FIG 2.1 // 1880s MONSOON EXCAVATION COLLAPSE"
    fillerTop="French planners underestimated the tropical hydrology of the Chagres River and the geological instability of Panama's clay ridges."
    fillerBottom="Within eight years, bankrupt finances, yellow fever, and ceaseless landslides forced the French syndicate to abandon the trench."
    stampText="CATASTROPHE"
    stampFrame={220}
  />
);

/** Beat 4 (World B): Monsoon Mudslides & 20,000+ Lives Lost — Crimson Impact Shake */
const Beat04MudslidesDisaster: React.FC = () => {
  const frame = useCurrentFrame();
  const decay = Math.exp(-frame / 10);
  const sx = decay * Math.sin(frame * 2.5) * 18;
  const sy = decay * Math.cos(frame * 3.1) * 14;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: EDITORIAL.obsidian }}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) scale(${1 + decay * 0.03})` }}>
        <CinemaMediaPlate
          imageSrc="media/ep02/ep02_ch02_french_excavation.jpg"
          preset="tension-push"
          darken={0.22}
          lightBeam="crimson"
          gradeFilter="saturate(0.62) contrast(1.18)"
          seed="ep02-ch02-b04"
        />
      </AbsoluteFill>
      <CinemaMinimalHud
        leftText="CONTINENTAL DIVIDE // VOLCANIC CLAY"
        rightText="MONSOON MUDSLIDES & MALARIA"
        accent={EDITORIAL.signalCrimson}
      />
      <div style={{ position: "absolute", left: 96, top: 150 }}>
        <EditorialHeroStat
          eyebrow="HUMAN TOLL (1881–1889)"
          value="20,000+ LIVES"
          subline="Liquid mudslides buried steam shovels overnight while tropical fevers ravaged camps."
          accent={EDITORIAL.signalCrimson}
          delayFrames={14}
        />
      </div>
      <div style={{ position: "absolute", left: 710, top: 390, pointerEvents: "none" }}>
        <ScribbleCircle
          width={430}
          height={290}
          color={EDITORIAL.signalCrimson}
          strokeWidth={10}
          delay={48}
          durationSteps={9}
          seed="ep02-mudslide-ring"
        />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 5 (World A): 1904 U.S. Lock Pivot Broadsheet — Stevens & Goethals */
const Beat05AmericanLockPivot: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="ISTHMIAN CANAL COMMISSION"
    issueCode="REVISION // 1904–1906"
    headline="TEARING UP THE TRENCH"
    leadBefore="Chief engineers John Stevens and George Goethals abandoned the sea-level dream, choosing to"
    leadHighlight="dam the river and climb over the mountains"
    leadAfter="with monumental stepped concrete locks."
    highlightStartFrame={32}
    photoSrc="media/ep02/ep02_ch02_gatun_dam.jpg"
    figureCaption="FIG 2.2 // REVISED ELEVATED LOCK MASTERPLAN"
    fillerTop="Sanitation campaigns led by Dr. William Gorgas eradicated yellow fever vectors across the canal zone prior to full-scale concrete work."
    fillerBottom="By replacing an endless deep trench with Gatun Lake, excavation volume dropped dramatically while taming the wild Chagres River."
    stampText="LOCK PIVOT"
    stampFrame={148}
  />
);

/** Beat 6 (World B): Erecting the Massive Earthen Gatun Dam */
const Beat06GatunDamTrap: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch02_gatun_dam.jpg"
      preset="dolly-in"
      darken={0.22}
      lightBeam="bone"
      gradeFilter="saturate(0.65) contrast(1.14)"
      seed="ep02-ch02-b06"
    />
    <CinemaMinimalHud
      leftText="CHAGRES RIVER IMPOUNDMENT"
      rightText="GATUN DAM · 2.4 KM CREST"
      accent={EDITORIAL.oxidizedBrass}
    />
    <BlueprintCaliperCallout
      x1={380}
      y1={640}
      x2={1220}
      y2={495}
      label="EARTHEN DAM CREST: 2.4 KM"
      sublabel="TRAPPING THE RAGING CHAGRES RIVER AT +26M"
      color={EDITORIAL.boneWhite}
      delayFrames={24}
    />
  </AbsoluteFill>
);

/** Beat 7 (World B Signature): DepthLayeredHero — "200M m³" BEHIND 1907 Bucyrus Steam Shovel Cutout over EMPTY Culebra Cut */
const Beat07SteamShovelDepth: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep02/ep02_env_culebra_cut_empty.jpg"
      fgCutoutSrc="media/ep02/ep02_cutout_steam_shovel.png"
      giantBackText="200M m³"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.88}
      giantFontSize={360}
      giantTopPx={142}
      topHeadline="BLASTING CULEBRA CUT"
      topEyebrow="1907 BUCYRUS 95-TON STEAM SHOVELS"
      topAccentColor={EDITORIAL.oxidizedBrass}
      fgWidthPx={1040}
      fgBottomPx={-22}
      bgDarken={0.44}
      cameraDirection="push-in"
    />
    <CinemaMinimalHud
      leftText="CONTINENTAL DIVIDE EXCAVATION"
      rightText="200 MILLION CUBIC METERS"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 8 (World B): Culebra Cut Conquered — Ready to Climb Over Mountains */
const Beat08CulebraConquered: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_env_culebra_cut_empty.jpg"
      preset="pan-left"
      darken={0.26}
      lightBeam="brass"
      gradeFilter="saturate(0.62) contrast(1.14)"
      seed="ep02-ch02-b08"
    />
    <CinemaMinimalHud
      leftText="GAILLARD / CULEBRA CUT"
      rightText="12.6 KM CARVED THROUGH BASALT"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 210 }}>
      <EditorialHeroStat
        eyebrow="CONQUERING THE DIVIDE"
        value="CLIMB OVER"
        subline="Locks transformed Panama's mountains from an obstacle into a gravity staircase."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={14}
      />
    </div>
  </AbsoluteFill>
);

export const Ep02Chapter02: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp02Chapter("ch02");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.5, dur: 48 },
    { from: 342, file: "audio/sfx/whoosh.wav", vol: 0.45, dur: 30 },
    { from: 634, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
    { from: 981, file: "audio/sfx/seismic_impact.wav", vol: 0.58, dur: 54 },
    { from: 1313, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
    { from: 1580, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 1857, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 2157, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Exact sum: 360+310+365+350+285+295+318+250 - (7*18) = 2533 - 126 = 2407f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={360}>
          <Beat01CapeHornMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16, rise: 12 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={310}>
          <Beat02IsthmusShortcut />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={365}>
          <Beat03FrenchGamblePrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={350}>
          <Beat04MudslidesDisaster />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={285}>
          <Beat05AmericanLockPivot />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={295}>
          <Beat06GatunDamTrap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={318}>
          <Beat07SteamShovelDepth />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={250}>
          <Beat08CulebraConquered />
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
