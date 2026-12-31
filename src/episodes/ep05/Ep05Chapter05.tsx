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
import {
  ArchivalQuoteCard,
  BlueprintLogoMark,
  DocumentarySubtitles,
} from "../../components/BlueprintPrimitives";
import {
  CinemaMediaPlate,
  CinemaMinimalHud,
  EditorialHeroStat,
} from "../../components/CinemaCameraRig";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  directionalMaskSweep,
  hardBeatFlashCut,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep05WorkbenchDissection } from "./Ep05WorkbenchDissection";
import { MagneticPinchSim } from "./MagneticPinchSim";
import { getEp05Chapter } from "./ep05Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving Electric Arc B-Roll — Rayleigh-Taylor Instability Enemy */
const Beat01RayleighTaylorThreat: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep05/broll_02_electric_arc.mp4"
      imageSrc="media/ep05/z_machine_highbay_wide.jpg"
      preset="tension-push"
      darken={0.36}
      lightBeam="crimson"
      particles={false}
      seed="ep05-ch05-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 05 // THE MAGNETIZED LINER TRICK"
      rightText="RAYLEIGH-TAYLOR FLUID INSTABILITY"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 152 }}>
      <EditorialHeroStat
        eyebrow="ACCELERATING HEAVY PLASMA INTO LIGHT FUEL"
        value="INSTABILITY"
        subline="Microscopic shell ripples erupt into jagged sausage necks and kinks that punch holes through the implosion."
        accent={EDITORIAL.crimsonText}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail / Hardware Specimen): Helmholtz Axial Seed Magnetic Coil Pair on Walnut Workbench */
const Beat02HelmholtzCoilBench: React.FC = () => (
  <Ep05WorkbenchDissection
    specimenSrc="media/ep05/helmholtz_coil_cutout.png"
    specimenWidthPx={680}
    eyebrow="MAGLIF THERMAL INSULATION HARDWARE"
    title="AXIAL SEED HELMHOLTZ COILS"
    callouts={[
      { x: 115, y: 300, label: "10–30 TESLA SEED FIELD", sub: "MAGNETIZES D-T FUEL FIRST", delay: 16, arrowFrom: { x: 295, y: 22 }, arrowTo: { x: 675, y: 185 } },
      { x: 1320, y: 325, label: "COPPER CRYOGENIC WINDING", sub: "SURROUNDS 5MM LINER AXIS", delay: 44, arrowFrom: { x: -16, y: 20 }, arrowTo: { x: -250, y: 95 } },
      { x: 1320, y: 635, label: "FLUX COMPRESSION TRAP", sub: "AMPLIFIES PAST 10,000 TESLA", delay: 72, arrowFrom: { x: -16, y: 12 }, arrowTo: { x: -235, y: -25 } },
    ]}
  />
);

/** Beat 3 (SIGNATURE SIMULATOR 3): MagLIF 3-Stage Instability Suppression vs Rayleigh-Taylor Breakup */
const Beat03MagLifSimulator: React.FC = () => (
  <AbsoluteFill>
    <MagneticPinchSim mode="maglif-instability" />
    <CinemaMinimalHud
      leftText="MAGLIF 3-STAGE CHOREOGRAPHY"
      rightText="20T SEED + MULTI-KJ LASER + 10,000T THERMOS"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy — Archival Physicist Voice!): High-Bay Earthquake & Water Tank Blue Arcs */
const Beat04ArchivalHighBayShot: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep05/z_machine_highbay_wide.jpg"
      preset="dolly-in"
      darken={0.48}
      lightBeam="bone"
      particles={false}
      seed="ep05-ch05-b04"
    />
    <CinemaMinimalHud
      leftText="RECORDED FACILITY BRIEFING // SANDIA Z-BAY"
      rightText="ACOUSTIC SHOCKWAVE & DEIONIZED WATER FLASH"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: 42 }}>
      <ArchivalQuoteCard
        badge="ARCHIVAL AUDIO // PULSED-POWER OPERATIONS"
        quote="When the machine fires, the entire high bay jumps like a minor earthquake... and when we crack the vacuum chamber open afterward, the solid steel hardware at the center looks like it was chewed up by lightning."
        attribution="PULSED-POWER FUSION PHYSICIST · HIGH-BAY SHOT LOG"
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (Stakes): DepthLayeredHero on EMPTY Desert High Bay + Real Forensic Twisted Vaporized Debris Cutout */
const Beat05VaporizedDebrisHero: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep05/desert_highbay_empty.jpg"
    fgCutoutSrc="media/ep05/vaporized_debris_cutout.png"
    giantBackText="BLASTED"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={360}
    giantTopPx={185}
    topHeadline="ONE SHOT · TOTAL DESTRUCTION"
    topEyebrow="SOLID STAINLESS STEEL WARPED IN 100 NANOSECONDS"
    topAccentColor={EDITORIAL.signalCrimson}
    fgWidthPx={780}
    fgBottomPx={52}
    bgDarken={0.34}
    cameraDirection="push-in"
  />
);

/** Beat 6 (Bridge): Oil-Tank High Bay — Proven Physics vs Commercial Power Plant Frontier */
const Beat06CommercialBridge: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep05/capacitor_bank_oil_tank.jpg"
      preset="dolly-out"
      darken={0.42}
      lightBeam="brass"
      particles={false}
      seed="ep05-ch05-b06"
    />
    <CinemaMinimalHud
      leftText="THE BILLION-DOLLAR FRONTIER"
      rightText="FROM LAB TITAN TO CONTINUOUS GRID POWER"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 158 }}>
      <EditorialHeroStat
        eyebrow="PHYSICS PROVEN · ENGINEERING NEXT"
        value="1 SHOT → GRID"
        subline="How do you turn a lightning blast that destroys its own core into a tireless commercial power plant?"
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

export const Ep05Chapter05: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp05Chapter("ch05");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/shutter-modern.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whip.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01RayleighTaylorThreat />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02HelmholtzCoilBench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03MagLifSimulator />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04ArchivalHighBayShot />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05VaporizedDebrisHero />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "X" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06CommercialBridge />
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
            <Sequence key={i} from={tr} durationInFrames={42}>
              <Audio src={staticFile(sfxFiles[i % sfxFiles.length])} volume={0.46} />
            </Sequence>
          ))}
        </>
      )}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
