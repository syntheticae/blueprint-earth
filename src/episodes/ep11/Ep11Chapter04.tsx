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
  blueprintFoldReveal,
  ContinuousCameraStage,
  directionalMaskSweep,
  hardBeatFlashCut,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { BladeFilmCoolingSim } from "./BladeFilmCoolingSim";
import { Ep11WorkbenchDissection } from "./Ep11WorkbenchDissection";
import { getEp11Chapter } from "./ep11Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1: Chapter 04 Opener on Precision Laser-Drilled Hollow Turbine Blade Cleanroom Plate */
const Beat01HollowPinpointSecrets: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep11/laser_cooling_drilling_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep11-ch04-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 04 // THE INVISIBLE AIR BLANKET"
      rightText="300–400 LASER-DRILLED 0.3 MM FILM-COOLING VENTS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="HIDDEN INSIDE EVERY HIGH-PRESSURE BLADE"
        value="400 MICRO-HOLES"
        subline="Hold a modern turbine blade in your hand and two secrets stand out immediately: it is unexpectedly hollow, and its surface is pierced by hundreds of 0.3-millimeter cooling ports."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Moving 4K Flight Deck — Why Liquid Coolant Fails at 11,000 RPM */
const Beat02WhyNoLiquidCoolant: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep11/broll_07_cockpit_flight_deck_4k.mp4"
      imageSrc="media/ep11/laser_cooling_drilling_plate.jpg"
      preset="slow-dolly"
      darken={0.48}
      lightBeam="bone"
      particles={false}
      seed="ep11-ch04-b02"
    />
    <CinemaMinimalHud
      leftText="COOLANT CONSTRAINT // 35,000 FT & 11,000 RPM ROTOR"
      rightText="LIQUID BOILS & LEAKS — PRESSURIZED AIR IS FREE"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 170 }}>
      <EditorialHeroStat
        eyebrow="600°C AIR IS 1,100°C COOLER THAN FLAME"
        value="COMPRESSOR BLEED"
        subline="Pumping liquid coolant into an 11,000-RPM rotor causes violent boiling, seal failure, and crushing plumbing weight—so engineers siphon 600-degree pressurized compressor air straight through the blade."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): BoundaryLayerCoolingFlow — 600°C Bleed Air Forming 0.5mm Laminar Curtain */
const Beat03FilmCoolingCurtainSim: React.FC = () => (
  <BladeFilmCoolingSim mode="film-cooling-curtain" />
);

/** Beat 4 (Human Analogy): Grounded Cutaway Serpentine Cooling Blade on Workbench (1/1 max uses) */
const Beat04SerpentineBladeWorkbench: React.FC = () => (
  <Ep11WorkbenchDissection
    specimenSrc="media/ep11/cutaway_serpentine_blade_cutout.png"
    specimenWidthPx={365}
    specimenBottomPx={90}
    eyebrow="INTERNAL HEAT EXCHANGER // 1 MM HOLLOW SINGLE-CRYSTAL WALLS"
    title="SERPENTINE COOLING MAZE"
    callouts={[
      {
        x: 96,
        y: 255,
        label: "0.3 MM LASER & EDM HOLES",
        sub: "ANGLED DOWNSTREAM FOR LAMINAR AIR CURTAIN",
        delay: 14,
        arrowFrom: { x: 250, y: 58 },
        arrowTo: { x: 804, y: 126 },
      },
      {
        x: 96,
        y: 565,
        label: "INTERNAL TRIP-STRIP RIBS",
        sub: "STIR TURBULENT HEAT SCRUBBING INSIDE PASSAGES",
        delay: 40,
        arrowFrom: { x: 250, y: 58 },
        arrowTo: { x: 824, y: 51 },
      },
      {
        x: 1315,
        y: 450,
        label: "0.5 MM COOL AIR FILM",
        sub: "SEPARATES 1,700°C FLAME FROM METAL SKIN",
        delay: 64,
        arrowFrom: { x: -24, y: 24 },
        arrowTo: { x: -225, y: 76 },
      },
    ]}
  />
);

/** Beat 5 (Stakes): Volcanic Ash & Desert Dust Clogging 0.3mm Cooling Holes -> Meltdown in Minutes */
const Beat05VolcanicAshClogStakes: React.FC = () => (
  <ContinuousCameraStage
    worldWidth={1920}
    worldHeight={1080}
    showBlueprintGrid={false}
    keyframes={[
      { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
      { frame: 180, fx: 952, fy: 536, zoom: 1.022 },
      { frame: 400, fx: 968, fy: 542, zoom: 1.012 },
    ]}
  >
    <BladeFilmCoolingSim mode="volcanic-ash-clog" />
  </ContinuousCameraStage>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Vacuum Foundry Plate + TBC Ceramic Blade Cutout (1/2 max uses) */
const Beat06CeramicShieldBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep11/empty_foundry_vacuum_dark.jpg"
    fgCutoutSrc="media/ep11/tbc_ceramic_blade_cutout.png"
    giantBackText="400 JETS"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={270}
    giantTopPx={152}
    topHeadline="ONE FINAL ARMOR LAYER"
    topEyebrow="BARELY TWICE AS THICK AS A HUMAN HAIR"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={245}
    fgBottomPx={-18}
    bgDarken={0.34}
    cameraDirection="push-in"
  />
);

export const Ep11Chapter04: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp11Chapter("ch04");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/whoosh.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01HollowPinpointSecrets />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02WhyNoLiquidCoolant />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03FilmCoolingCurtainSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04SerpentineBladeWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05VolcanicAshClogStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06CeramicShieldBridge />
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
