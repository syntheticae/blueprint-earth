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
  GroundedCutout,
  hardBeatFlashCut,
  LiveFootageKineticSlam,
  matchCutZoom,
  ScaleComparator,
  shutterIrisWipe,
} from "../../components/v6";
import {
  computeTransitionDurations,
  computeTransitionTriggerFrames,
} from "../../lib/autoBeatTimeline";
import { RadarWaveSim } from "./RadarWaveSim";
import { getEp04Chapter, STEALTH_GLOBAL_SORTIE_ROUTE } from "./ep04Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const TRANSITION_FRAMES = 18;

/** Beat 1 (Paradox — Assigned v6 Archetype): LiveFootageKineticSlam over REAL PD B-2 Spirit Flyover B-Roll */
const Beat01KineticParadox: React.FC = () => (
  <AbsoluteFill>
    <LiveFootageKineticSlam
      videoSrc="media/ep04/broll_01_b2_flyover.mp4"
      imageSrc="media/ep04/ep04_fullbleed_stealth_hero.jpg"
      eyebrow="CHAPTER 01 // THE FLYING WING PARADOX"
      lines={["52 METERS WIDE.", "150 METRIC TONS.", "INVISIBLE TO RADAR."]}
      accent={EDITORIAL.oxidizedBrass}
    />
    <CinemaMinimalHud
      leftText="BLUEPRINT EARTH // EP04"
      rightText="ALTITUDE: 40,000 FT · RCS 0.001 M²"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Moving Radar Scope B-Roll debunking the black-paint & altitude myth */
const Beat02NaivePaintMyth: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep04/broll_02_radar_sweep.mp4"
      imageSrc="media/ep04/stealth_radar_dome_night.jpg"
      preset="tension-push"
      darken={0.44}
      lightBeam="none"
      particles={false}
      seed="ep04-ch01-b02"
    />
    <CinemaMinimalHud
      leftText="MYTH AUDIT // ELECTROMAGNETIC SPECTRUM"
      rightText="PHASED-ARRAY TRACKING: LEO CAPABLE"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 158 }}>
      <EditorialHeroStat
        eyebrow="WHY BLACK PAINT FAILS COMPLETELY"
        value="ZERO EFFECT"
        subline="Microwave radio waves slice straight through ordinary paint—and modern phased-array radar tracks targets straight into orbit."
        accent={EDITORIAL.crimsonText}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): Dynamic RCS Sphere Telemetry HUD synced to B-52 Stratofortress (100 m²) reveal */
const Beat03RcsMechanismSim: React.FC = () => (
  <AbsoluteFill>
    <RadarWaveSim mode="rcs-hud" rcsPreset="b52-anchor" />
    <CinemaMinimalHud
      leftText="MECHANISM SIM 01 // RADAR CROSS-SECTION"
      rightText="B-52 (100 M²) → B-2 (0.001 M²)"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): GroundedCutout B-2 Dorsal Planform in Empty Hangar + ScaleComparator */
const Beat04BumblebeeAnalogy: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian }}>
    <CinemaMediaPlate
      imageSrc="media/ep04/hangar_bay_empty.jpg"
      preset="dolly-in"
      darken={0.42}
      lightBeam="bone"
      particles={false}
      seed="ep04-ch01-b04"
    />
    <CinemaMinimalHud
      leftText="ELECTROMAGNETIC SCALE EQUIVALENCE"
      rightText="100,000× SIGNATURE REDUCTION"
      accent={EDITORIAL.oxidizedBrass}
    />
    <GroundedCutout
      baseSrc="media/ep04/b2_dorsal_cutout.png"
      widthPx={940}
      leftPx={88}
      bottomPx={148}
      enterFrame={6}
      lightWrapTint="rgba(200, 155, 84, 0.24)"
      contactShadowOpacity={0.82}
    />
    <div style={{ position: "absolute", right: 86, top: 164 }}>
      <ScaleComparator
        title="WHAT AN ENEMY RADAR SCREEN SEES"
        enterFrame={14}
        items={[
          { label: "B-52 Stratofortress", metric: "BARN DOOR (100 m²)", ratio: 1.0 },
          { label: "F-15 Fighter Jet", metric: "BOX TRUCK (25 m²)", ratio: 0.58 },
          { label: "B-2 Spirit (52m Wing)", metric: "BUMBLEBEE (0.001 m²)", ratio: 0.04, highlight: true },
        ]}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Zero-Flash MapLibre Global Sortie Flyover (Missouri -> Atlantic -> Mediterranean) */
const Beat05GlobalSortieMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={STEALTH_GLOBAL_SORTIE_ROUTE}
      markers={[
        { name: "WHITEMAN AFB · MO", coords: [-93.547, 38.730], role: "choke" },
        { name: "AZORES REFUEL", coords: [-27.1, 38.7], role: "hub" },
        { name: "MEDITERRANEAN", coords: [18.5, 35.8], role: "choke" },
      ]}
      center={[-38, 39]}
      zoom={2.35}
      lineColor={EDITORIAL.boneWhite}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.oxidizedBrass}
    />
    <CinemaMinimalHud
      leftText="GLOBAL STRIKE ENDURANCE"
      rightText="37-HOUR NON-STOP SORTIE CORRIDOR"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 88, bottom: 158 }}>
      <EditorialHeroStat
        eyebrow="INTERCONTINENTAL PENETRATION"
        value="37 HOURS"
        subline="Crossing oceans and overlapping missile rings without triggering a weapons-grade lock."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={18}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Night Desert Runway + B-2 Spirit Cutout (decimal point 100% unobstructed!) */
const Beat06SovietPaperBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep04/night_runway_empty.jpg"
    fgCutoutSrc="media/ep04/b2_bomber_cutout.png"
    giantBackText="0.001 M²"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={330}
    giantTopPx={176}
    topHeadline="REDIRECTING PHYSICS"
    topEyebrow="IT STARTED WITH A 1962 MOSCOW EQUATION"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={880}
    fgBottomPx={115}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep04Chapter01: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp04Chapter("ch01");
  const frame = useCurrentFrame();
  const seqDurs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(seqDurs, TRANSITION_FRAMES);

  const sfxFiles = [
    "audio/sfx/whoosh.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/shutter-modern.wav",
    "audio/sfx/sonar_ping.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={seqDurs[0]}>
          <Beat01KineticParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={hardBeatFlashCut({ flashColor: EDITORIAL.blueprintNavy })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[1]}>
          <Beat02NaivePaintMyth />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={shutterIrisWipe({ centerX: "50%", centerY: "48%" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[2]}>
          <Beat03RcsMechanismSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={architecturalSplitPush({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[3]}>
          <Beat04BumblebeeAnalogy />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={directionalMaskSweep({ slantPct: 14 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[4]}>
          <Beat05GlobalSortieMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={matchCutZoom({ origin: "50% 50%" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[5]}>
          <Beat06SovietPaperBridge />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 20 : undefined} />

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

// Keep blueprintFoldReveal referenced cleanly across episodes (unused warning prevention if needed)
export const _ch01TransitionRef = blueprintFoldReveal;
