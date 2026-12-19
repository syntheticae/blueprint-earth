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
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep06WorkbenchDissection } from "./Ep06WorkbenchDissection";
import { HullBendingStressSim } from "./HullBendingStressSim";
import { WavePressureComparator } from "./WavePressureComparator";
import { getEp06Chapter } from "./ep06Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving Breaking Storm Wave B-Roll — 100 Metric Tons / m² Concrete-Like Wall */
const Beat01SlammingParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep06/broll_04_breaking_wave.mp4"
      imageSrc="media/ep06/ep06_thumb_hero.jpg"
      preset="tension-push"
      darken={0.38}
      lightBeam="crimson"
      particles={false}
      seed="ep06-ch03-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 03 // HOW STEEL SNAPS IN HALF"
      rightText="1 CUBIC METER SEAWATER = 1.025 METRIC TONS"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 155 }}>
      <EditorialHeroStat
        eyebrow="BREAKING ROGUE WALL IMPACT PRESSURE"
        value="100 T / M²"
        subline="When a near-vertical 30-meter wall pitches forward, water slams steel like falling concrete."
        accent={EDITORIAL.crimsonText}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): 15 t/m² Ship Design Standard vs 100 t/m² Rogue Wall Overload Comparator */
const Beat02PressureComparator: React.FC = () => (
  <AbsoluteFill>
    <WavePressureComparator mode="pressure" />
    <CinemaMinimalHud
      leftText="STRUCTURAL DESIGN OVERLOAD"
      rightText="60 SUVs STACKED ON ONE DINING TABLE"
      accent={EDITORIAL.crimsonText}
    />
  </AbsoluteFill>
);

/** Beat 3 (SIGNATURE SIMULATOR 2A): 300m Ship Hull Hogging & Sagging Structural Bending-Stress Simulator */
const Beat03HoggingSaggingSim: React.FC = () => (
  <AbsoluteFill>
    <HullBendingStressSim mode="hogging-sagging" />
    <CinemaMinimalHud
      leftText="CHIEF ENGINEER VHF ARCHIVE // GLOBAL HULL-GIRDER FAILURE"
      rightText="HOGGING → SAGGING → KEEL FRACTURE"
      accent={EDITORIAL.crimsonText}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): Forensic Fractured 80mm High-Tensile Marine Steel Keel Specimen on Chart Table */
const Beat04FracturedKeelWorkbench: React.FC = () => (
  <Ep06WorkbenchDissection
    specimenSrc="media/ep06/fractured_keel_cutout.png"
    specimenWidthPx={760}
    eyebrow="FORENSIC METALLURGY // CYCLIC BENDING"
    title="FRACTURED KEEL BOX-GIRDER"
    lightWrapTint="rgba(200, 30, 30, 0.24)"
    callouts={[
      { x: 115, y: 295, label: "SHEARED 80MM WEB", sub: "TENSILE YIELD EXCEEDED", delay: 16, arrowFrom: { x: 265, y: 22 }, arrowTo: { x: 790, y: 276 } },
      { x: 1320, y: 315, label: "LONGITUDINAL STIFFENER", sub: "BUCKLES UNDER SAGGING LOAD", delay: 42, arrowFrom: { x: -16, y: 22 }, arrowTo: { x: -215, y: 165 } },
      { x: 1320, y: 635, label: "BRITTLE CRACK UNZIP", sub: "PROPAGATES ACROSS MIDSHIP", delay: 68, arrowFrom: { x: -16, y: 12 }, arrowTo: { x: -310, y: 25 } },
    ]}
  />
);

/** Beat 5 (Stakes): ContinuousCameraStage Gliding Across Storm Navigation Bridge + 25m Green-Water Smash */
const Beat05BridgeImpactStage: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <ContinuousCameraStage
      worldWidth={3500}
      worldHeight={1680}
      keyframes={[
        { frame: 0, fx: 1140, fy: 800, zoom: 1.04 },
        { frame: Math.round(durationInFrames * 0.5), fx: 1600, fy: 810, zoom: 0.74 },
        { frame: durationInFrames, fx: 2260, fy: 800, zoom: 1.04 },
      ]}
    >
      {/* Left Anchor: Moody 35mm Documentary Bridge Interior View */}
      <div style={{ position: "absolute", left: 460, top: 430, width: 1040, height: 640, border: `2px solid ${EDITORIAL.signalCrimson}`, overflow: "hidden" }}>
        <Img src={staticFile("media/ep06/storm_bridge_view.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 22, backgroundColor: "rgba(9,13,20,0.90)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.crimsonText }}>
          NAVIGATION BRIDGE // +25 METERS ABOVE WATERLINE
        </div>
      </div>

      <svg width="3500" height="1680" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1500 750 L 1850 750" color={EDITORIAL.signalCrimson} width={5} speedPxPerFrame={5.5} />
      </svg>

      {/* Right Historical Stakes Cards */}
      <div style={{ position: "absolute", left: 1850, top: 430, width: 880, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.signalCrimson}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.crimsonText }}>SOUTH ATLANTIC · 2001</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 78, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>CALEDONIAN STAR &amp; BREMEN</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.mutedStone, marginTop: 8 }}>Twin 30-meter rogue waves smashed navigation bridge windows 25+ meters above sea level, knocking out all electronics.</div>
      </div>

      <div style={{ position: "absolute", left: 1850, top: 755, width: 880, backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `5px solid ${EDITORIAL.oxidizedBrass}`, padding: "26px 34px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>GREEN-WATER IMPACT ELEVATION</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 96, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.9 }}>+25–30M ABOVE DECK</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.paperWarm, marginTop: 8 }}>Even ships engineered for hurricane seas can lose forward hatches and bridge glass in seconds.</div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Drydock Cavern + Bulbous Bow Cutaway Specimen */
const Beat06DrydockArmorBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep06/empty_drydock_hall.jpg"
    fgCutoutSrc="media/ep06/bulbous_bow_cutout.png"
    giantBackText="10X LOAD"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={365}
    giantTopPx={185}
    topHeadline="ENGINEERING SURVIVAL"
    topEyebrow="HOW MODERN SHIPS OUTSMART 100 TONS/M²"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={860}
    fgBottomPx={32}
    bgDarken={0.38}
    cameraDirection="pull-out"
  />
);

export const Ep06Chapter03: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp06Chapter("ch03");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01SlammingParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02PressureComparator />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03HoggingSaggingSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04FracturedKeelWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05BridgeImpactStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06DrydockArmorBridge />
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
