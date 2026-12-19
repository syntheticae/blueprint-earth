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
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  ContinuousCameraStage,
  directionalMaskSweep,
  FlowStream,
  hardBeatFlashCut,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep06WorkbenchDissection } from "./Ep06WorkbenchDissection";
import { NonlinearWaveFocusSim } from "./NonlinearWaveFocusSim";
import { getEp06Chapter } from "./ep06Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving Seamless-Loop Dark Ocean Swells — Linear Sine-Wave Myth */
const Beat01DarkSwellsParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep06/broll_02_dark_ocean_swells.mp4"
      imageSrc="media/ep06/empty_ocean_trough.jpg"
      preset="dolly-in"
      darken={0.36}
      lightBeam="bone"
      particles={false}
      seed="ep06-ch02-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 02 // THE WAVE THAT STEALS ENERGY"
      rightText="LINEAR BELL-CURVE PARADOX"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 155 }}>
      <EditorialHeroStat
        eyebrow="CLASSICAL OCEAN ASSUMPTION"
        value="LINEAR MATH"
        subline="Treating storm seas as polite, independent sine waves completely misses steep nonlinear wave collapse."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): ContinuousCameraStage Gliding Across Hydrodynamic Wave Basin & Steepness Threshold */
const Beat02WaveTankStage: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <ContinuousCameraStage
      worldWidth={3500}
      worldHeight={1680}
      keyframes={[
        { frame: 0, fx: 1120, fy: 800, zoom: 1.04 },
        { frame: Math.round(durationInFrames * 0.5), fx: 1600, fy: 810, zoom: 0.74 },
        { frame: durationInFrames, fx: 2240, fy: 800, zoom: 1.04 },
      ]}
    >
      {/* Left Anchor: Hydrodynamic Wave Basin Laboratory Plate */}
      <div style={{ position: "absolute", left: 480, top: 430, width: 1020, height: 650, border: `2px solid ${EDITORIAL.oxidizedBrass}`, overflow: "hidden" }}>
        <Img src={staticFile("media/ep06/wave_tank_lab.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 22, backgroundColor: "rgba(9,13,20,0.88)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.oxidizedBrass }}>
          HYDRODYNAMIC WAVE TANK // NONLINEAR REGIME
        </div>
      </div>

      {/* Connecting Energy Flow */}
      <svg width="3500" height="1680" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1500 755 L 1840 755" color={EDITORIAL.signalCrimson} width={5} speedPxPerFrame={5} />
      </svg>

      {/* Right Upper Node: Where Linear Superposition Breaks */}
      <div style={{ position: "absolute", left: 1840, top: 430, width: 880, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.mutedStone}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.mutedStone }}>GENTLE RIPPLES · LINEAR</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 78, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>WAVES IGNORE NEIGHBORS</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.mutedStone, marginTop: 8 }}>Low-amplitude swells pass cleanly through one another with predictable Gaussian heights.</div>
      </div>

      {/* Right Lower Node: Nonlinear Schrödinger Coupling */}
      <div style={{ position: "absolute", left: 1840, top: 755, width: 880, backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `5px solid ${EDITORIAL.signalCrimson}`, padding: "26px 34px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: EDITORIAL.crimsonText }}>STEEP OPEN-OCEAN SWELLS · NONLINEAR</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 82, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>VIOLENT ENERGY COUPLING</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.paperWarm, marginTop: 8 }}>Once steepness crosses the Benjamin-Feir threshold, one crest siphons momentum from adjacent waves.</div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 3 (SIGNATURE SIMULATOR 1A): Benjamin-Feir Modulational Instability — 5 Swells Collapse into 30m Wall */
const Beat03BenjaminFeirSim: React.FC = () => (
  <AbsoluteFill>
    <NonlinearWaveFocusSim mode="benjamin-feir" />
    <CinemaMinimalHud
      leftText="NONLINEAR FLUID PHYSICS // BENJAMIN-FEIR INSTABILITY"
      rightText="5 NORMAL SWELLS → 1 MONSTER 30M WALL"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): Oceanographic Directional Wave-Rider Buoy Specimen on Walnut Chart Table */
const Beat04WaveBuoyWorkbench: React.FC = () => (
  <Ep06WorkbenchDissection
    specimenSrc="media/ep06/wave_buoy_cutout.png"
    specimenWidthPx={410}
    eyebrow="THE ENERGY VAMPIRE EFFECT"
    title="DIRECTIONAL WAVE-RIDER BUOY"
    callouts={[
      { x: 110, y: 290, label: "3-AXIS ACCELEROMETER", sub: "TRACKS SUDDEN VERTICAL HEAVE", delay: 16, arrowFrom: { x: 270, y: 22 }, arrowTo: { x: 842, y: 66 } },
      { x: 1320, y: 315, label: "FLANKING TROUGH DROP", sub: "DEEP HOLES DRAINED BY CREST", delay: 42, arrowFrom: { x: -16, y: 22 }, arrowTo: { x: -285, y: 186 } },
      { x: 1320, y: 635, label: "< 120-SECOND LIFESPAN", sub: "SPIKES & DISSOLVES BACK TO SEA", delay: 68, arrowFrom: { x: -16, y: 12 }, arrowTo: { x: -295, y: 45 } },
    ]}
  />
);

/** Beat 5 (SIGNATURE SIMULATOR 1B): Opposing 2.5 m/s Agulhas Current Hydrodynamic Caustic Wave Lens */
const Beat05AgulhasCausticSim: React.FC = () => (
  <AbsoluteFill>
    <NonlinearWaveFocusSim mode="agulhas-caustic" />
    <CinemaMinimalHud
      leftText="SOUTH AFRICA WILD COAST // SHIP GRAVEYARD"
      rightText="AGULHAS CURRENT CAUSTIC FOCUSING"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Ocean Trough + 300m Container Ship Cutout */
const Beat06ContainerShipBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep06/empty_ocean_trough.jpg"
    fgCutoutSrc="media/ep06/container_ship_cutout.png"
    giantBackText="100 T/M²"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={360}
    giantTopPx={185}
    topHeadline="WHEN WATER MEETS STEEL"
    topEyebrow="30-METER WALL VS 100,000-TON CARGO HULL"
    topAccentColor={EDITORIAL.signalCrimson}
    fgWidthPx={1040}
    fgBottomPx={38}
    bgDarken={0.34}
    cameraDirection="push-in"
  />
);

export const Ep06Chapter02: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp06Chapter("ch02");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whoosh.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01DarkSwellsParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02WaveTankStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03BenjaminFeirSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04WaveBuoyWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05AgulhasCausticSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06ContainerShipBridge />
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
