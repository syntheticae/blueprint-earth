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
import { MapLibreCableFlyover } from "../../components/MapLibreCableFlyover";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  directionalMaskSweep,
  hardBeatFlashCut,
  matchCutZoom,
  ScaleComparator,
  shutterIrisWipe,
} from "../../components/v6";
import {
  computeTransitionDurations,
  computeTransitionTriggerFrames,
} from "../../lib/autoBeatTimeline";
import { RadarWaveSim } from "./RadarWaveSim";
import { getEp04Chapter, SAM_CORRIDOR_ROUTE } from "./ep04Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const TRANSITION_FRAMES = 18;

/** Beat 1 (Paradox): Moving Radar Sweep B-Roll — Mie Resonance under 2-Meter VHF Radar */
const Beat01VhfResonanceParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep04/broll_02_radar_sweep.mp4"
      imageSrc="media/ep04/stealth_radar_dome_night.jpg"
      preset="tension-push"
      darken={0.46}
      lightBeam="none"
      particles={false}
      seed="ep04-ch06-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 06 // THE PHYSICS WAR THAT NEVER ENDS"
      rightText="VHF BAND (2M WAVE) · MIE RESONANCE"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 158 }}>
      <EditorialHeroStat
        eyebrow="THE TRUTH ABOUT STEALTH"
        value="NOT MAGIC"
        subline="Switch from 3-centimeter X-band fire control to 2-meter VHF waves, and the entire bomber resonates like a radio antenna."
        accent={EDITORIAL.crimsonText}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Diffraction Resolution Limit — Why VHF Cannot Guide a Missile */
const Beat02DiffractionTradeoff: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep04/stealth_radar_dome_blur.jpg"
      preset="dolly-in"
      darken={0.48}
      lightBeam="brass"
      particles={false}
      seed="ep04-ch06-b02"
    />
    <CinemaMinimalHud
      leftText="WAVE DIFFRACTION LIMIT"
      rightText="VHF BEAMWIDTH: ~500M FUZZY BLOB"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 154 }}>
      <EditorialHeroStat
        eyebrow="WHY VHF CAN'T LOCK A MISSILE"
        value="500 METERS"
        subline="Two-meter waves diffract into a wide, blurry beam—telling operators something is out there, without precision to guide a seeker."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
    <div style={{ position: "absolute", right: 92, bottom: 164 }}>
      <ScaleComparator
        title="RADAR BAND PRECISION TRADE-OFF"
        enterFrame={16}
        items={[
          { label: "X-Band Fire Control (3 cm)", metric: "PINPOINT (DEFLECTED)", ratio: 0.96, highlight: true },
          { label: "S-Band Search (10 cm)", metric: "MEDIUM TRACK", ratio: 0.56 },
          { label: "VHF Early Warning (2 m)", metric: "500m BLOB (NO LOCK)", ratio: 0.16 },
        ]}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): Fourth-Root Radar Range Equation Shrinkage (400 km -> 40 km) */
const Beat03FourthRootSim: React.FC = () => (
  <AbsoluteFill>
    <RadarWaveSim mode="rcs-hud" />
    <CinemaMinimalHud
      leftText="FOURTH-ROOT RADAR RANGE EQUATION"
      rightText="10,000× SMALLER RCS → 10× SHORTER DETECTION"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): MapLibre GL SAM Radar Gap Corridor Flyover (Mount Once!) */
const Beat04RadarGapCorridorMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={SAM_CORRIDOR_ROUTE}
      markers={[
        { name: "ENTRY VECTOR", coords: [12.5, 45.2], role: "hub" },
        { name: "SAM GAP ALPHA", coords: [21.4, 47.6], role: "choke" },
        { name: "SAM GAP BRAVO", coords: [29.8, 49.4], role: "choke" },
        { name: "INTERIOR CORRIDOR", coords: [38.6, 51.2], role: "hub" },
      ]}
      center={[25.5, 48.2]}
      zoom={4.4}
      lineColor={EDITORIAL.boneWhite}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.oxidizedBrass}
    />
    <CinemaMinimalHud
      leftText="AIR-DEFENSE CORRIDOR COLLAPSE"
      rightText="400 KM UMBRELLA → ISOLATED 40 KM ISLANDS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 88, bottom: 158 }}>
      <EditorialHeroStat
        eyebrow="PENETRATING OVERLAPPING RINGS"
        value="40 KM DOME"
        subline="Shrinking each enemy radar umbrella by 10× tears open dark navigable corridors straight through defended airspace."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={18}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Next-Gen B-21 Raider Hangar Plate — Broadband Stealth & LPI Arrays */
const Beat05B21RaiderFrontier: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep04/b21_raider_hangar.jpg"
      preset="dolly-in"
      darken={0.34}
      lightBeam="bone"
      particles={false}
      seed="ep04-ch06-b05"
    />
    <CinemaMinimalHud
      leftText="NEXT-GEN FRONTIER // B-21 RAIDER"
      rightText="BROADBAND COATINGS · LPI PASSIVE RADAR"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 150 }}>
      <EditorialHeroStat
        eyebrow="SIXTH-GENERATION STEALTH"
        value="B-21 RAIDER"
        subline="Fewer sawtooth seams, rapid-turnaround durable coatings, and Low-Probability-of-Intercept radar hidden inside cosmic noise."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge / Outro): Signature DepthLayeredHero on EMPTY Stratosphere Twilight Sky + B-21 Raider Cutout */
const Beat06BlueprintOutro: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep04/empty_twilight_sky.jpg"
    fgCutoutSrc="media/ep04/b21_raider_cutout.png"
    giantBackText="BLUEPRINT"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.90}
    giantFontSize={315}
    giantTopPx={335}
    topHeadline="INVISIBILITY IS JUST MATH"
    topEyebrow="SUBSCRIBE TO BLUEPRINT EARTH"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={1240}
    fgBottomPx={210}
    bgDarken={0.32}
    cameraDirection="pull-out"
  />
);

export const Ep04Chapter06: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp04Chapter("ch06");
  const frame = useCurrentFrame();
  const seqDurs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(seqDurs, TRANSITION_FRAMES);

  const sfxFiles = [
    "audio/sfx/sonar_ping.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/shutter-modern.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 18, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={seqDurs[0]}>
          <Beat01VhfResonanceParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={hardBeatFlashCut({ flashColor: EDITORIAL.blueprintNavy })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[1]}>
          <Beat02DiffractionTradeoff />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={architecturalSplitPush({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[2]}>
          <Beat03FourthRootSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={shutterIrisWipe({ centerX: "32%", centerY: "46%" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[3]}>
          <Beat04RadarGapCorridorMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={directionalMaskSweep({ slantPct: 14 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[4]}>
          <Beat05B21RaiderFrontier />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={matchCutZoom({ origin: "50% 50%" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[5]}>
          <Beat06BlueprintOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 22 : undefined} />

      {standalone && (
        <>
          <Audio src={staticFile(ch.narrationFile)} volume={1.0} />
          <Audio src={staticFile(ch.bgmFile)} volume={0.28} />
          <Sequence from={0} durationInFrames={48}>
            <Audio src={staticFile("audio/sfx/chapter_sting.wav")} volume={0.52} />
          </Sequence>
          {triggers.map((tFrame, idx) => (
            <Sequence key={idx} from={tFrame} durationInFrames={36}>
              <Audio src={staticFile(sfxFiles[idx % sfxFiles.length])} volume={0.46} />
            </Sequence>
          ))}
        </>
      )}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};

export const _ch06TransitionRef = blueprintFoldReveal;
