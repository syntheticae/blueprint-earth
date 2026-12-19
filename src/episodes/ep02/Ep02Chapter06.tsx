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
import { ScribbleCircle } from "../../components/remocn/scribble-circle";
import {
  CAPE_HORN_DETOUR_WAYPOINTS,
  CAPE_HORN_MARKERS,
  getEp02Chapter,
} from "./ep02Data";
import { EditorialArchivalQuote } from "./PanamaDeskSpecimenAnatomy";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): Receding Gatun Lake Drought Shoreline + Ch06 Editorial Title */
const Beat01RainwaterVulnerabilityOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [205, 250], [1, 0], CLAMP);
  const lineW = interpolate(frame, [14, 50], [0, 350], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep02/ep02_ch06_low_water_shore.jpg"
        preset="dolly-in"
        darken={0.28}
        lightBeam="crimson"
        gradeFilter="saturate(0.62) contrast(1.15)"
        seed="ep02-ch06-b01"
      />
      <CinemaMinimalHud
        leftText="CHAPTER 06 // CLIMATE VULNERABILITY"
        rightText="WATERSHED DEPENDENCY AUDIT"
        accent={EDITORIAL.signalCrimson}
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
            color: EDITORIAL.paperWarm,
            backgroundColor: EDITORIAL.collageRed,
            display: "inline-block",
            padding: "4px 12px",
            marginBottom: 14,
          }}
        >
          CHAPTER 06 // THE FUTURE
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 90,
            fontWeight: 700,
            lineHeight: 0.94,
            color: EDITORIAL.boneWhite,
            textTransform: "uppercase",
            textShadow: "0 12px 42px rgba(0,0,0,0.92)",
          }}
        >
          THE RAINWATER
          <br />
          ACHILLES HEEL
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.signalCrimson, marginTop: 18 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World B): 200M Liters Flushed Out to Sea + Drinking Water for 50%+ of Panama */
const Beat02FreshwaterOutflow: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch02_gatun_dam.jpg"
      preset="pan-left"
      darken={0.26}
      lightBeam="bone"
      gradeFilter="saturate(0.58) contrast(1.15)"
      seed="ep02-ch06-b02"
    />
    <CinemaMinimalHud
      leftText="FRESHWATER DISCHARGE"
      rightText="50%+ OF PANAMA'S DRINKING WATER"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 165 }}>
      <EditorialHeroStat
        eyebrow="LOST PERMANENTLY TO SEA PER CROSSING"
        value="200M LITERS"
        subline="Every transit drains fresh lake water shared with millions of Panamanian citizens."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={14}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (World B): A Century of Monsoons -> 2023 El Nino Strikes */
const Beat03ElNinoOnset: React.FC = () => {
  const frame = useCurrentFrame();
  const isCrisis = frame >= 165;
  const accent = isCrisis ? EDITORIAL.signalCrimson : EDITORIAL.oxidizedBrass;

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep02/ep02_env_gatun_mist.jpg"
        preset="tension-push"
        darken={0.3}
        lightBeam={isCrisis ? "crimson" : "bone"}
        gradeFilter="saturate(0.54) contrast(1.16)"
        seed="ep02-ch06-b03"
      />
      <CinemaMinimalHud
        leftText="WATERSHED HYDROLOGY"
        rightText={isCrisis ? "2023–2024 EL NIÑO DROUGHT" : "100 YEARS OF TROPICAL MONSOONS"}
        accent={accent}
      />
      <div style={{ position: "absolute", left: 96, top: 180 }}>
        <EditorialHeroStat
          eyebrow={isCrisis ? "DRIEST SEASON ON RECORD" : "HISTORIC EQUILIBRIUM"}
          value={isCrisis ? "EL NIÑO 2023" : "MONSOON FED"}
          subline={
            isCrisis
              ? "Rainfall collapsed across the Chagres watershed, draining Gatun Lake."
              : "For a full century, tropical storms refilled the elevated lake automatically."
          }
          accent={accent}
          delayFrames={12}
        />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 4 (World B Archival Voiceover #1): Hydrologist Field Interview Quote — Drowned Stumps Exposed */
const Beat04ArchivalDropQuote: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch06_low_water_shore.jpg"
      preset="tension-push"
      darken={0.46}
      lightBeam="crimson"
      gradeFilter="saturate(0.55) contrast(1.18)"
      seed="ep02-ch06-b04"
    />
    <CinemaMinimalHud
      leftText="ARCHIVAL FIELD INTERVIEW // CANAL HYDROLOGY"
      rightText="GATUN LEVEL: -2.0+ METERS"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: 70 }}>
      <EditorialArchivalQuote
        badge="FIELD RECORDING // GATUN WATERSHED"
        quote="Watching Gatun Lake drop more than two meters below normal exposed drowned forest stumps unseen for decades."
        attribution="PANAMA CANAL HYDROLOGY OPERATIONS ARCHIVE"
        accent={EDITORIAL.signalCrimson}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (World B Archival Voiceover #2): 38 -> 24 Slots & 100+ Ships Stacked Offshore + Impact Shake */
const Beat05DroughtQueueCrisis: React.FC = () => {
  const frame = useCurrentFrame();
  const decay = Math.exp(-frame / 10);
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
          seed="ep02-ch06-b05"
        />
      </AbsoluteFill>
      <CinemaMinimalHud
        leftText="DAILY TRANSIT CAPACITY SLASHED"
        rightText="38 → 24 SHIPS/DAY (-37%)"
        accent={EDITORIAL.signalCrimson}
      />
      <div style={{ position: "absolute", left: 96, top: 145 }}>
        <EditorialHeroStat
          eyebrow="VESSELS QUEUED OFF BOTH COASTS"
          value="100+ SHIPS"
          subline="Daily transit slots cut by more than a third to preserve Panama's drinking water."
          accent={EDITORIAL.signalCrimson}
          delayFrames={12}
        />
      </div>
      <div style={{ position: "absolute", left: 860, top: 470, pointerEvents: "none" }}>
        <ScribbleCircle
          width={480}
          height={295}
          color={EDITORIAL.signalCrimson}
          strokeWidth={10}
          delay={44}
          durationSteps={9}
          seed="ep02-queue-ring"
        />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 6 (World A): Archival Broadsheet — Slot Auctions & Cape Horn Detours + Tugboat Cutout */
const Beat06SupplyChainShockPrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="MARITIME TRADE CHRONICLE"
    issueCode="SUPPLY SHOCK // 2023–2024"
    headline="MILLION-DOLLAR SLOT AUCTIONS"
    leadBefore="Global carriers paid record premiums or detoured around South America, proving supply chains"
    leadHighlight="hinge on a single tropical cloudburst"
    leadAfter="over Panama's mountain watershed."
    highlightStartFrame={34}
    photoSrc="media/ep02/ep02_ch06_drought_queue.jpg"
    figureCaption="FIG 6.1 // PACIFIC ANCHORAGE BACKLOG"
    fillerTop="Priority transit slot auctions briefly exceeded $4 million per crossing as liquefied natural gas tankers sought faster passage."
    fillerBottom="Bulk vessels rerouting around Cape Horn added up to two weeks of ocean voyage time and hundreds of tons of bunker fuel."
    cutoutSrc="media/ep02/ep02_cutout_tugboat_drought.png"
    stampText="GLOBAL CHOKEPOINT"
    stampFrame={165}
  />
);

/** Beat 7 (World B): MapLibre Global Detour Crisis + Rio Indio Watershed Solution */
const Beat07DetourAndRioIndioMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={CAPE_HORN_DETOUR_WAYPOINTS}
      markers={CAPE_HORN_MARKERS}
      center={[-74, -6]}
      zoom={1.95}
      lineColor={EDITORIAL.boneWhite}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <CinemaMinimalHud
      leftText="RIO INDIO WATERSHED PROJECT"
      rightText="NEXT-CENTURY RESERVOIR DEFENSE"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 88, bottom: 162 }}>
      <EditorialHeroStat
        eyebrow="FUTURE DAM & RESERVOIR"
        value="RIO INDIO"
        subline="Multi-billion-dollar reservoir engineered to buffer dry decades ahead."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={20}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 8 (World A/B Hybrid): Pre-Baked Blurred Queue + Taped Archival Polaroids — 5% of Global Trade */
const Beat08GlobalTradePolaroids: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch06_drought_queue_blur.jpg"
      preset="dolly-in"
      darken={0.48}
      lightBeam="brass"
      gradeFilter="saturate(0.46) contrast(1.12)"
      seed="ep02-ch06-b08"
    />
    <CinemaMinimalHud
      leftText="CENTURY-OLD GRAVITY MACHINE"
      rightText="~5% OF ALL GLOBAL SEABORNE TRADE"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", top: 108, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <EditorialHeroStat
        eyebrow="OVER 110 YEARS OF CONTINUOUS OPERATION"
        value="5% WORLD TRADE"
        subline="Quietly lifting civilization's cargo across mountains on pure rainwater."
        accent={EDITORIAL.oxidizedBrass}
        align="center"
        delayFrames={10}
      />
    </div>
    <ArchivalPolaroidCard
      imageSrc="media/ep02/ep02_ch05_water_basins.jpg"
      caption="WATER-SAVING BASINS"
      tag="60% REUSED"
      enterFrame={22}
      rotateDeg={-3.1}
      width={450}
      height={265}
      monochrome={false}
      seed="ep02-ch06-pol1"
      style={{ left: 255, bottom: 136 }}
    />
    <ArchivalPolaroidCard
      imageSrc="media/ep02/ep02_ch02_gatun_dam.jpg"
      caption="RIO INDIO EXPANSION"
      tag="FUTURE"
      enterFrame={64}
      rotateDeg={2.8}
      width={450}
      height={265}
      monochrome
      seed="ep02-ch06-pol2"
      style={{ right: 255, bottom: 144 }}
    />
  </AbsoluteFill>
);

/** Beat 9 (World B Signature Outro): DepthLayeredHero — "BLUEPRINT" BEHIND Container Ship over EMPTY Gatun Mist */
const Beat09BlueprintOutro: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep02/ep02_env_gatun_mist.jpg"
    fgCutoutSrc="media/ep02/ep02_cutout_container_ship.png"
    giantBackText="BLUEPRINT"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={350}
    giantTopPx={162}
    topHeadline="BLUEPRINT EARTH"
    topEyebrow="SUBSCRIBE FOR THE NEXT HIDDEN SYSTEM"
    topAccentColor={EDITORIAL.signalCrimson}
    fgWidthPx={1160}
    fgBottomPx={-22}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep02Chapter06: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp02Chapter("ch06");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.5, dur: 48 },
    { from: 302, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 674, file: "audio/sfx/cinema_riser.wav", vol: 0.48, dur: 66 },
    { from: 991, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 1338, file: "audio/sfx/seismic_impact.wav", vol: 0.6, dur: 54 },
    { from: 1715, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
    { from: 2052, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 2374, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 2701, file: "audio/sfx/chapter_sting.wav", vol: 0.54, dur: 48 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 18, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Exact sum: 320+390+335+365+395+355+340+345+345 - (8*18) = 3190 - 144 = 3046f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={320}>
          <Beat01RainwaterVulnerabilityOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={390}>
          <Beat02FreshwaterOutflow />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={335}>
          <Beat03ElNinoOnset />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={365}>
          <Beat04ArchivalDropQuote />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 18 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={395}>
          <Beat05DroughtQueueCrisis />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={355}>
          <Beat06SupplyChainShockPrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={340}>
          <Beat07DetourAndRioIndioMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={345}>
          <Beat08GlobalTradePolaroids />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={345}>
          <Beat09BlueprintOutro />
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
