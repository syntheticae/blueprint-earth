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
  matchCutZoom,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep10WorkbenchDissection } from "./Ep10WorkbenchDissection";
import { RegolithDustTrapSim } from "./RegolithDustTrapSim";
import { getEp10Chapter } from "./ep10Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1: Chapter 03 Opener over NASA LRO Lunar Terrain Flyover HD B-Roll (preset='slow-dolly') */
const Beat01RegolithOrigin: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep10/broll_02_nasa_lro_lunar_flyover_hd.mp4"
      imageSrc="media/ep10/empty_lunar_regolith_macro.jpg"
      preset="slow-dolly"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep10-ch03-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 03 // RAZOR-SHARP ELECTROSTATIC MOON DUST"
      rightText="ZERO WIND · ZERO WATER EROSION"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="MICROMETEORITE-SHATTERED VOLCANIC GLASS"
        value="20-MICRON SHARDS"
        subline="Lunar regolith has never felt wind or rain — every microscopic grain is a jagged blade of volcanic glass ready to pit optics and abrade solar glass opaque."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Grounded Jagged Volcanic Regolith Shard on Aerospace Workbench */
const Beat02VolcanicGlassWorkbench: React.FC = () => (
  <Ep10WorkbenchDissection
    specimenSrc="media/ep10/regolith_shard_macro_cutout.png"
    specimenWidthPx={560}
    specimenBottomPx={160}
    eyebrow="HYPERVELOCITY MICROMETEORITE SHATTER // ZERO EROSION"
    title="20-MICRON VOLCANIC GLASS"
    callouts={[
      {
        x: 96,
        y: 268,
        label: "NO WIND OR WATER ROUNDING",
        sub: "NEEDLE-SHARP FRACTURED SILICATE HOOKS",
        delay: 14,
        arrowFrom: { x: 260, y: 58 },
        arrowTo: { x: 699, y: 253 },
      },
      {
        x: 96,
        y: 585,
        label: "1969 APOLLO 12 SANDBLAST",
        sub: "1,000 M/S PLUME HIT SURVEYOR 3 AT 163M",
        delay: 42,
        arrowFrom: { x: 435, y: 24 },
        arrowTo: { x: 664, y: 96 },
      },
      {
        x: 1320,
        y: 495,
        label: "SCRATCHES GLASS OPAQUE",
        sub: "BRUSHING GRINDS SHARDS DEEPER",
        delay: 64,
        arrowFrom: { x: -24, y: 24 },
        arrowTo: { x: -140, y: 91 },
      },
    ]}
  />
);

/** Beat 3 (Mechanism Sim): Electrostatic UV Photoionization & Terminator Dust Levitation Simulator */
const Beat03ElectrostaticLevitationSim: React.FC = () => (
  <RegolithDustTrapSim mode="electrostatic-levitation" />
);

/** Beat 4 (Human Analogy): Dust-Coated Solar Panel Macro Plate + Radiator Thermal Fouling Stat */
const Beat04DustFoulingSolarPlate: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep10/surveyor_dust_sandblast_plate.jpg"
      preset="dolly-in"
      darken={0.48}
      lightBeam="bone"
      particles={false}
      seed="ep10-ch03-b04"
    />
    <CinemaMinimalHud
      leftText="APOLLO SURFACE EXPERIENCE // ABRASIVE ADHESION"
      rightText="SLIPS INTO SEALS · TRAPS INFRARED HEAT"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 170 }}>
      <EditorialHeroStat
        eyebrow="WHY BRUSHING MAKES IT WORSE"
        value="ZERO WIPING"
        subline="Barbed glassy hooks grind deeper into fabrics and scar anti-reflective solar glass opaque, slashing electrical output while insulating sunlit thermal radiators."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Apollo 12 1,000 m/s Plume Sandblast & Electrodynamic Dust Shield (EDS) Sim */
const Beat05PlumeSandblastEdsSim: React.FC = () => (
  <ContinuousCameraStage
    worldWidth={1920}
    worldHeight={1080}
    showBlueprintGrid={false}
    keyframes={[
      { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
      { frame: 200, fx: 968, fy: 536, zoom: 1.022 },
      { frame: 440, fx: 952, fy: 542, zoom: 1.012 },
    ]}
  >
    <RegolithDustTrapSim mode="plume-sandblast-eds" />
  </ContinuousCameraStage>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Regolith Macro + Apollo Wire-Mesh Wheel Cutout (1x use) */
const Beat06PolarSearchBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep10/empty_lunar_regolith_macro.jpg"
    fgCutoutSrc="media/ep10/apollo_dust_wheel_cutout.png"
    giantBackText="1,000M/S"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={300}
    giantTopPx={195}
    topHeadline="CHASING ETERNAL SUNLIGHT"
    topEyebrow="NEXT: THE LUNAR SOUTH POLE WORKAROUND"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={560}
    fgBottomPx={62}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep10Chapter03: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp10Chapter("ch03");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/whoosh.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01RegolithOrigin />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02VolcanicGlassWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03ElectrostaticLevitationSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04DustFoulingSolarPlate />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05PlumeSandblastEdsSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06PolarSearchBridge />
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
