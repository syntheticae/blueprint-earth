import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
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
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { MapLibreCableFlyover } from "../../components/MapLibreCableFlyover";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  ContinuousCameraStage,
  directionalMaskSweep,
  FlowStream,
  matchCutZoom,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { ChalkMarlStrataSim } from "./ChalkMarlStrataSim";
import { DOVER_STRAIT_MARKERS, DOVER_STRAIT_ROUTE, getEp09Chapter } from "./ep09Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving 4K Strait Surface Over Fractured Seabed Geology */
const Beat01FracturedRockFirehose: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep09/broll_02_strait_cargo_4k.mp4"
      imageSrc="media/ep09/dover_cliffs_strait_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep09-ch02-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 02 // THE 25-METER CHALK MARL CORRIDOR"
      rightText="ONE CRACK = VERTICAL OCEAN FIREHOSE"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="UNDERSEA EXCAVATION NIGHTMARE"
        value="FRACTURED ROCK"
        subline="Solid granite is not an undersea engineer's worst enemy—fissured chalk is. One connected crack to the seabed turns the entire English Channel into a high-pressure firehose."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail — Single Mount-Once MapLibre Flyover for Ep09): Strait of Dover Folkestone -> Sangatte */
const Beat02StraitOfDoverMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={DOVER_STRAIT_ROUTE}
      markers={DOVER_STRAIT_MARKERS}
      center={[1.38, 51.03]}
      zoom={9.3}
      lineColor={EDITORIAL.oxidizedBrass}
      coreColor={EDITORIAL.boneWhite}
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <CinemaMinimalHud
      leftText="STRAIT OF DOVER // 51.02°N, 1.51°E"
      rightText="FOLKESTONE UK ↔ SANGATTE FRANCE"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 84, bottom: 162 }}>
      <EditorialHeroStat
        eyebrow="GEOLOGICAL VISE BENEATH THE STRAIT"
        value="FLOOD OR CRUSH"
        subline="Climb into porous Upper Chalk and seawater drowns the heading in seconds; sink into Gault Clay and swelling ground crushes precast concrete flat."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={16}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (SIGNATURE v7.3 SIMULATOR #1A): GeologicalStrataCrossSection — 25m Impermeable Chalk Marl Corridor */
const Beat03ChalkMarlStrataSim: React.FC = () => (
  <AbsoluteFill>
    <ChalkMarlStrataSim mode="seabed-strata-corridor" />
    <CinemaMinimalHud
      leftText="CRETACEOUS STRATIGRAPHY // 95 MILLION YEARS OLD"
      rightText="25–30M WATERPROOF CHALK MARL RIBBON"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (SIGNATURE v7.3 SIMULATOR #1B): 3D Winding Bedsheet Alignment & Offshore Borehole Survey */
const Beat04WindingProfileSim: React.FC = () => (
  <AbsoluteFill>
    <ChalkMarlStrataSim mode="3d-winding-profile" />
    <CinemaMinimalHud
      leftText="3D ACOUSTIC SEISMIC & JACK-UP BOREHOLES"
      rightText="CURVING TO STAY INSIDE 25 METERS"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes): ContinuousCameraStage Gliding Across French Sangatte Faulted Chalk & 11-Bar Seawater Load */
const Beat05SangatteFaultStage: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <ContinuousCameraStage
      worldWidth={3500}
      worldHeight={1680}
      keyframes={[
        { frame: 0, fx: 1090, fy: 800, zoom: 1.04 },
        { frame: Math.round(durationInFrames * 0.5), fx: 1620, fy: 810, zoom: 0.74 },
        { frame: durationInFrames, fx: 2250, fy: 800, zoom: 1.04 },
      ]}
    >
      <div style={{ position: "absolute", left: 480, top: 430, width: 1020, height: 650, border: `2px solid ${EDITORIAL.signalCrimson}`, overflow: "hidden" }}>
        <Img src={staticFile("media/ep09/tbm_breakthrough_chamber_plate.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 22, backgroundColor: "rgba(9,13,20,0.88)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.crimsonText }}>
          FRENCH COASTAL FAULT ZONE // SANGATTE SHAFT ACCESS
        </div>
      </div>

      <svg width="3500" height="1680" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1500 755 L 1840 755" color={EDITORIAL.signalCrimson} width={5.5} speedPxPerFrame={5.6} />
      </svg>

      <div style={{ position: "absolute", left: 1840, top: 430, width: 880, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.signalCrimson}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.crimsonText }}>SANGATTE COASTAL FAULTS</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>11 BARS OF SEAWATER</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.mutedStone, marginTop: 8 }}>Ancient tectonic fractures shattered French coastal chalk—pressurizing groundwater hard enough to hurl a steel hatch like a cannonball.</div>
      </div>

      <div style={{ position: "absolute", left: 1840, top: 755, width: 880, backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `5px solid ${EDITORIAL.oxidizedBrass}`, padding: "26px 34px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: EDITORIAL.oxidizedBrass }}>COMBINED EXCAVATION TASK</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>153 KM OF SUBSEA BORES</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.paperWarm, marginTop: 8 }}>Carving three parallel tunnels simultaneously from England and France demanded eleven custom-built underground factories.</div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Chalk Marl Cavern + Chalk Marl Core Specimen Cutout */
const Beat06ChalkMarlCoreBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep09/empty_chalk_marl_cavern.jpg"
    fgCutoutSrc="media/ep09/chalk_marl_core_cutout.png"
    giantBackText="25M"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={410}
    giantTopPx={185}
    topHeadline="153 KM OF BORES NEXT"
    topEyebrow="ELEVEN 1,100-TON UNDERGROUND FACTORIES"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={560}
    fgBottomPx={24}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep09Chapter02: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp09Chapter("ch02");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/whip.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01FracturedRockFirehose />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 16 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02StraitOfDoverMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe({ centerX: "58%", centerY: "48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03ChalkMarlStrataSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04WindingProfileSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "X" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05SangatteFaultStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06ChalkMarlCoreBridge />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 20 : undefined} />

      {standalone && (
        <>
          <Audio src={staticFile(ch.narrationFile)} volume={1.0} />
          <Audio src={staticFile(ch.bgmFile)} volume={0.28} />
          <Sequence from={0} durationInFrames={46}>
            <Audio src={staticFile("audio/sfx/chapter_sting.wav")} volume={0.5} />
          </Sequence>
          {triggers.map((tr, i) => (
            <Sequence key={i} from={tr} durationInFrames={36}>
              <Audio src={staticFile(sfxFiles[i % sfxFiles.length])} volume={0.46} />
            </Sequence>
          ))}
        </>
      )}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
