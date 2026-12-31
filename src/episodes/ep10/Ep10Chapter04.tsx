import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { BlueprintLogoMark, DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  CinemaMediaPlate,
  CinemaMinimalHud,
  EditorialHeroStat,
} from "../../components/CinemaCameraRig";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  architecturalSplitPush,
  ContinuousCameraStage,
  directionalMaskSweep,
  hardBeatFlashCut,
  matchCutZoom,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep10WorkbenchDissection } from "./Ep10WorkbenchDissection";
import { ShackletonRimSolarSim } from "./ShackletonRimSolarSim";
import { getEp10Chapter } from "./ep10Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1: Chapter 04 Opener over NASA SVS Earthrise / Lunar Horizon HD B-Roll (preset='slow-dolly') */
const Beat01SouthPoleTilt: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep10/broll_03_ia_earthrise_horizon_hd.mp4"
      imageSrc="media/ep10/empty_shackleton_crater_rim.jpg"
      preset="slow-dolly"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep10-ch04-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 04 // PEAKS OF ETERNAL LIGHT AT SHACKLETON CRATER"
      rightText="EARTH 23.5° TILT VS MOON 1.5° TILT"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="THE POLAR LIGHTHOUSE WORKAROUND"
        value="1.5° AXIAL TILT"
        subline="Unlike Earth's six-month polar winters, the Moon barely tilts at all — letting the sun skim permanently around high south-pole crater rims like a lighthouse beam."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): v7.4 OrbitalIlluminationArc Polar Grazing Geometry (21 km wide x 4.2 km deep crater) */
const Beat02ShackletonGrazingSim: React.FC = () => (
  <ShackletonRimSolarSim mode="polar-rim-grazing" />
);

/** Beat 3 (Mechanism): Grounded 16m Vertical Roll-Out Solar Mast Cutout on Aerospace Workbench */
const Beat03VerticalMastWorkbench: React.FC = () => (
  <Ep10WorkbenchDissection
    specimenSrc="media/ep10/vertical_solar_mast_cutout.png"
    specimenWidthPx={290}
    specimenBottomPx={92}
    eyebrow="NASA VERTICAL SOLAR ARRAY TECHNOLOGY // VSAT"
    title="16M TRACKING SOLAR MAST"
    callouts={[
      {
        x: 96,
        y: 255,
        label: "360° HORIZON TRACKING",
        sub: "FACES SIDEWAYS GRAZING SUN AT 0° ELEVATION",
        delay: 14,
        arrowFrom: { x: 260, y: 58 },
        arrowTo: { x: 784, y: 86 },
      },
      {
        x: 96,
        y: 565,
        label: "16-METER ELEVATION",
        sub: "LIFTS SAIL ABOVE BOULDERS & KICKED DUST",
        delay: 40,
        arrowFrom: { x: 260, y: 58 },
        arrowTo: { x: 784, y: 41 },
      },
      {
        x: 1295,
        y: 740,
        label: "SELF-LEVELING TRIPOD",
        sub: "ANCHORS ON 15° CRATER RIDGE SLOPES",
        delay: 64,
        arrowFrom: { x: -24, y: 24 },
        arrowTo: { x: -255, y: 141 },
      },
    ]}
  />
);

/** Beat 4 (Human Analogy): Full-Bleed Architectural Vertical Solar Towers Perched on Shackleton Rim */
const Beat04RidgeSkyscraperPlate: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep10/shackleton_vertical_solar_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep10-ch04-b04"
    />
    <CinemaMinimalHud
      leftText="SHACKLETON CONNECTING RIDGE // 88.7°S"
      rightText="SUNLIT RIDGE ABOVE -230°C ABYSS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="PERCHED ON A RAZOR-THIN CLIFF"
        value="86% ANNUAL SUN"
        subline="Catching golden grazing sunlight on a rocky ridge barely a few hundred meters wide — while staring straight down into an ancient ice-filled crater colder than Pluto."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (Stakes): LRO South Pole Altimetry & 100–160 Hour Winter Eclipse + Self-Shadowing Trap */
const Beat05WinterEclipseShadowSim: React.FC = () => (
  <ContinuousCameraStage
    worldWidth={1920}
    worldHeight={1080}
    showBlueprintGrid={false}
    keyframes={[
      { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
      { frame: 200, fx: 950, fy: 536, zoom: 1.022 },
      { frame: 440, fx: 968, fy: 542, zoom: 1.012 },
    ]}
  >
    <ShackletonRimSolarSim mode="vertical-tower-shadow" />
  </ContinuousCameraStage>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Shackleton Rim + Vertical Solar Mast Cutout (2x max) */
const Beat06StarInDrumBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep10/empty_shackleton_crater_rim.jpg"
    fgCutoutSrc="media/ep10/vertical_solar_mast_cutout.png"
    giantBackText="160 HRS"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={315}
    giantTopPx={175}
    topHeadline="A STAR IN A STEEL DRUM"
    topEyebrow="WHY EVEN POLAR PEAKS CANNOT RUN ALONE"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={230}
    fgBottomPx={12}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep10Chapter04: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp10Chapter("ch04");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01SouthPoleTilt />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02ShackletonGrazingSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03VerticalMastWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04RidgeSkyscraperPlate />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 45%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05WinterEclipseShadowSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06StarInDrumBridge />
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
