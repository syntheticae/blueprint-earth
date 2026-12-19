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
  BlueprintCaliperCallout,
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
  MacroPortalZoom,
  matchCutZoom,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep05WorkbenchDissection } from "./Ep05WorkbenchDissection";
import { getEp05Chapter } from "./ep05Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Opening Archetype: MacroPortalZoom + Moving HD B-Roll on 0-5s, ZERO cream newsprint!) */
const Beat01MacroPortalColdOpen: React.FC = () => (
  <AbsoluteFill>
    <MacroPortalZoom
      videoSrc="media/ep05/broll_01_plasma_electrode.mp4"
      imageSrc="media/ep05/ep05_thumb_hero.jpg"
      metricBadge="CHAPTER 01 // 100 BILLIONTHS OF A SECOND"
      headline="THE 100-NANOSECOND STAR"
    />
    <CinemaMinimalHud
      leftText="BLUEPRINT EARTH // EP05"
      rightText="NEW MEXICO DESERT · PULSED FUSION FACILITY"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): 23,000-Ton Steady Tokamak Cathedral Contrast */
const Beat02TokamakContrast: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep05/tokamak_giant_hall.jpg"
      preset="dolly-out"
      darken={0.32}
      lightBeam="bone"
      particles={false}
      seed="ep05-ch01-b02"
    />
    <CinemaMinimalHud
      leftText="CONVENTIONAL APPROACH // STEADY TOKAMAK"
      rightText="HOLDING FRAGILE PLASMA FOR MINUTES"
      accent={EDITORIAL.mutedStone}
    />
    <div style={{ position: "absolute", left: 96, top: 155 }}>
      <EditorialHeroStat
        eyebrow="STEADY-STATE SUPERCONDUCTING DONUT"
        value="23,000 TONS"
        subline="Decades of engineering spent trying to cradle low-density plasma gently inside skyscraper magnets."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Intro): Photoreal 5mm MagLIF Liner Specimen on Physicist's Walnut Workbench */
const Beat03LinerWorkbench: React.FC = () => (
  <Ep05WorkbenchDissection
    specimenSrc="media/ep05/liner_target_cutout.png"
    specimenWidthPx={620}
    eyebrow="PULSED MAGNETIC FUSION TARGET"
    title="PENCIL-ERASER SCALE"
    callouts={[
      { x: 135, y: 315, label: "5 MM BERYLLIUM LINER", sub: "HOLLOW CYLINDER TARGET", delay: 18, arrowFrom: { x: 265, y: 22 }, arrowTo: { x: 730, y: 95 } },
      { x: 1325, y: 345, label: "26–60 MILLION AMPS", sub: "AXIAL CURRENT INJECTION", delay: 44, arrowFrom: { x: -16, y: 22 }, arrowTo: { x: -285, y: 80 } },
      { x: 1320, y: 635, label: "COAXIAL VACUUM PUCK", sub: "MACHINED BRASS & STEEL", delay: 72, arrowFrom: { x: -16, y: 12 }, arrowTo: { x: -175, y: 28 } },
    ]}
  />
);

/** Beat 4 (Human Analogy): 80-290 TW Outshining Earth's Entire Power Grid (Moving NASA Solar Plasma B-Roll!) */
const Beat04TerawattGridShock: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep05/broll_06_nasa_solar_plasma.mp4"
      imageSrc="media/ep05/plasma_pinch_core_macro.jpg"
      preset="tension-push"
      darken={0.34}
      lightBeam="brass"
      particles={false}
      seed="ep05-ch01-b04"
    />
    <CinemaMinimalHud
      leftText="INSTANTANEOUS PEAK OUTPUT"
      rightText="10× EARTH'S ENTIRE ELECTRICAL GRID"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 152 }}>
      <EditorialHeroStat
        eyebrow="FOCUSED INTO A FINGERNAIL-SIZED CORE"
        value="290 TW"
        subline="More instantaneous electrical power than every power plant on Earth combined—lasting 100 nanoseconds."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
    <BlueprintCaliperCallout
      x1={560}
      y1={752}
      x2={1360}
      y2={752}
      label="0.0000001 SECONDS"
      sublabel="100 BILLIONTHS OF A SECOND PEAK PULSE"
      color={EDITORIAL.boneWhite}
      delayFrames={36}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes): ContinuousCameraStage Gliding Across 100M°C Solar-Core Scale & Mach 200 Implosion */
const Beat05SpatialStakesStage: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <ContinuousCameraStage
      worldWidth={3400}
      worldHeight={1650}
      keyframes={[
        { frame: 0, fx: 1120, fy: 780, zoom: 1.02 },
        { frame: Math.round(durationInFrames * 0.35), fx: 1700, fy: 800, zoom: 0.78 },
        { frame: Math.round(durationInFrames * 0.65), fx: 1700, fy: 800, zoom: 0.78 },
        { frame: durationInFrames, fx: 2180, fy: 780, zoom: 1.04 },
      ]}
    >
      {/* Left Anchor: Macro Pinched Plasma Photography */}
      <div style={{ position: "absolute", left: 540, top: 440, width: 920, height: 640, border: `2px solid ${EDITORIAL.oxidizedBrass}`, overflow: "hidden" }}>
        <Img src={staticFile("media/ep05/plasma_pinch_core_macro.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>

      {/* Connecting Blueprint Data Trace */}
      <svg width="3400" height="1650" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1460 760 L 1820 760" color={EDITORIAL.signalCrimson} width={5} speedPxPerFrame={5} />
      </svg>

      {/* Right Upper Telemetry Node: Mach 200 Crush */}
      <div style={{ position: "absolute", left: 1820, top: 440, width: 840, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.signalCrimson}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.crimsonText }}>IMPLOSION VELOCITY</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 94, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.92 }}>MACH 200+</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.mutedStone, marginTop: 8 }}>Over 70–100 km/s radial magnetic collapse before any chamber wall can react.</div>
      </div>

      {/* Right Lower Anchor: 6× Hotter Than the Sun's Core */}
      <div style={{ position: "absolute", left: 1820, top: 760, width: 840, backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `5px solid ${EDITORIAL.oxidizedBrass}`, padding: "28px 34px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 3.5, color: EDITORIAL.oxidizedBrass }}>CORE FUSION TEMPERATURE</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 112, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.9 }}>100,000,000°C</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 22, color: EDITORIAL.paperWarm, marginTop: 10 }}>
          More than 6× hotter than the 15-million-degree core of the Sun.
        </div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Vacuum Chamber + Wire Array Cutout */
const Beat06BlueprintBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep05/vacuum_chamber_empty.jpg"
    fgCutoutSrc="media/ep05/wire_array_cutout.png"
    giantBackText="60 MA"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={410}
    giantTopPx={185}
    topHeadline="OPENING THE BLUEPRINT"
    topEyebrow="CRUSHING PLASMA WITHOUT VAPORIZING THE LAB"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={490}
    fgBottomPx={42}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep05Chapter01: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp05Chapter("ch01");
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
          <Beat01MacroPortalColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02TokamakContrast />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03LinerWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04TerawattGridShock />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05SpatialStakesStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06BlueprintBridge />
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
