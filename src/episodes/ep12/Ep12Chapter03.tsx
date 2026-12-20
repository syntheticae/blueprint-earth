import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { BlueprintLogoMark, DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  AeroelasticFlutterSim,
  AnnotatedCutawayOverlay,
  architecturalSplitPush,
  blueprintFoldReveal,
  BrollMontageReel,
  directionalMaskSweep,
  GuidedCameraTour,
  shutterIrisWipe,
} from "../../components/v6";
import {
  computeSubShots,
  computeTransitionDurations,
  computeTransitionTriggerFrames,
} from "../../lib/autoBeatTimeline";
import { Ep12AudioBed } from "./Ep12AudioBed";
import { getEp12Chapter, splitBeatAtSubMid } from "./ep12Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

type SimpleWord = { word: string; startSec: number; endSec: number };

/** Beat 1 (v8 BrollMontageReel — 5 distinct 4K storm & bridge shots @ ~4.2s/shot showing heavy open trusses) */
const Beat01OpenTrussMontage: React.FC = () => (
  <BrollMontageReel
    clips={[
      {
        videoSrc: "media/ep12/broll_03_storm_ocean_waves_4k.mp4",
        imageSrc: "media/ep12/empty_strait_storm_sky.jpg",
        preset: "tension-push",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "LATERAL & LIFT LOADS",
        stamp: "HURRICANE ATTACK",
        accent: EDITORIAL.signalCrimson,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_04_akashi_kaikyo_night_4k.mp4",
        imageSrc: "media/ep12/ep12_thumb_hero.jpg",
        preset: "pan-right",
        darken: 0.32,
        leftScrim: true,
        eyebrow: "AKASHI KAIKYO TRUSS",
        stamp: "14M STEEL GRID",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_08_nasa_wind_tunnel_hd.mp4",
        imageSrc: "media/ep12/tour_twin_box_deck_windtunnel.jpg",
        preset: "slow-dolly",
        darken: 0.36,
        leftScrim: true,
        eyebrow: "POST-TACOMA ERA",
        stamp: "WIND FLOWS THROUGH",
        accent: "#38BDF8",
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_01_red_bridge_fog_4k.mp4",
        imageSrc: "media/ep12/empty_coastal_fog_horizon.jpg",
        preset: "dolly-in",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "WEIGHT PENALTY",
        stamp: "MASSIVE STEEL DRAG",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_07_golden_gate_clouds_4k.mp4",
        imageSrc: "media/ep12/ep12_thumb_hero.jpg",
        preset: "pan-right",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "1966 BREAKTHROUGH",
        stamp: "SLIMMER WING DECK",
        accent: "#38BDF8",
        weight: 1.0,
      },
    ]}
  />
);

/** Beat 2 (v8 GuidedCameraTour #2: 6 word-synced macro stops @ ~4.4s/stop across twin-box wind-tunnel plate) */
const Beat02SevernToTwinBoxTour: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const shots = computeSubShots(dur, { targetShotFrames: 130, words, beatStartSec });
  const stopAt = (idx: number, fallbackFrac: number) =>
    shots[idx]?.startFrame ?? Math.round(dur * fallbackFrac);

  return (
    <GuidedCameraTour
      imageSrc="media/ep12/tour_twin_box_deck_windtunnel.jpg"
      darken={0.28}
      stops={[
        {
          startFrame: 0,
          focusX: 960,
          focusY: 540,
          zoom: 1.04,
          eyebrow: "1966 SEVERN BREAKTHROUGH",
          metric: "AIRCRAFT WING DECK",
          pointerX: 460,
          pointerY: 620,
          accent: "#38BDF8",
        },
        {
          startFrame: stopAt(1, 0.17),
          focusX: 340,
          focusY: 670,
          zoom: 1.54,
          eyebrow: "TAPERED NOSE CONE",
          metric: "-66% WIND DRAG",
          pointerX: 290,
          pointerY: 690,
          accent: EDITORIAL.oxidizedBrass,
        },
        {
          startFrame: stopAt(2, 0.34),
          focusX: 1580,
          focusY: 670,
          zoom: 1.52,
          eyebrow: "TRAILING EDGE FAIRING",
          metric: "CLEAN WAKE EXIT",
          pointerX: 1600,
          pointerY: 680,
          accent: "#38BDF8",
        },
        {
          startFrame: stopAt(3, 0.51),
          focusX: 960,
          focusY: 690,
          zoom: 1.56,
          eyebrow: "PAST 2,000 METERS",
          metric: "9-METER AIR SLOT",
          pointerX: 960,
          pointerY: 740,
          accent: EDITORIAL.oxidizedBrass,
        },
        {
          startFrame: stopAt(4, 0.68),
          focusX: 960,
          focusY: 520,
          zoom: 1.44,
          eyebrow: "STEEL CROSS-BEAMS",
          metric: "LOCKED TWIN BOXES",
          pointerX: 960,
          pointerY: 540,
          accent: EDITORIAL.oxidizedBrass,
        },
        {
          startFrame: stopAt(5, 0.84),
          focusX: 960,
          focusY: 280,
          zoom: 1.46,
          eyebrow: "1915 CANAKKALE SPAN",
          metric: "2,023M STABLE",
          pointerX: 960,
          pointerY: 250,
          accent: "#38BDF8",
        },
      ]}
    />
  );
};

/** Beat 3A (v8 BrollMontageReel — 3 distinct cuts @ ~4.7s/shot introducing Canakkale's split highway gap) */
const Beat03ASplitDeckMontage: React.FC = () => (
  <BrollMontageReel
    clips={[
      {
        videoSrc: "media/ep12/broll_06_bosphorus_turkey_night_4k.mp4",
        imageSrc: "media/ep12/ep12_thumb_hero.jpg",
        preset: "dolly-in",
        darken: 0.32,
        leftScrim: true,
        eyebrow: "1915 CANAKKALE // TURKEY",
        stamp: "2,023M WORLD RECORD",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
      {
        imageSrc: "media/ep12/tour_twin_box_deck_windtunnel.jpg",
        preset: "tension-push",
        darken: 0.32,
        leftScrim: true,
        eyebrow: "TWIN-BOX ARCHITECTURE",
        stamp: "9-METER CENTER GAP",
        accent: "#38BDF8",
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_08_nasa_wind_tunnel_hd.mp4",
        imageSrc: "media/ep12/tour_twin_box_deck_windtunnel.jpg",
        preset: "slow-dolly",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "PRESSURE EQUALIZER",
        stamp: "VORTICES CANCEL OUT",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
    ]}
  />
);

/** Beat 3B (v8 AnnotatedCutawayOverlay + AeroelasticFlutterSim compare mode — Tacoma 68 vs Twin-Box 300+) */
const Beat03BTwinBoxSlotFlutterSim: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const frame = useCurrentFrame();
  const shots = computeSubShots(dur, { targetShotFrames: 135, words, beatStartSec });
  const idx = Math.max(0, shots.findIndex((s) => frame >= s.startFrame && frame < s.endFrame));
  const badges = ["68 KM/H SOLID WALL", "9M CENTRAL AIR SLOT", "VORTICES EQUALIZE", "> 300 KM/H STABLE"];
  return (
    <AnnotatedCutawayOverlay
      imageSrc="media/ep12/tour_twin_box_deck_windtunnel.jpg"
      videoSrc="media/ep12/broll_06_bosphorus_turkey_night_4k.mp4"
      preset="slow-dolly"
      darken={0.68}
      eyebrow="WIND TUNNEL BREAKTHROUGH // 1915 CANAKKALE"
      headline="THE 9-METER WIND KILLER"
      metricBadge={badges[Math.min(idx, badges.length - 1)]}
      accent={EDITORIAL.oxidizedBrass}
    >
      <div style={{ position: "absolute", left: 72, right: 72, top: 235 }}>
        <AeroelasticFlutterSim mode="compare" width={1776} height={580} bare={false} />
      </div>
    </AnnotatedCutawayOverlay>
  );
};

/** Beat 4 (DepthLayeredHero #2/3 on EMPTY coastal fog plate + raised Twin-Box Girder occluding '300 KM/H'!) */
const Beat04TwinBoxHeroBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep12/empty_coastal_fog_horizon.jpg"
    fgCutoutSrc="media/ep12/twin_box_girder_section_cutout.png"
    giantBackText="300 KM/H"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={295}
    giantTopPx={220}
    topHeadline="4.5× TACOMA'S FATAL WIND"
    topEyebrow="TWIN-BOX AERODYNAMIC DECK • 9M VENTED CENTER"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={820}
    fgBottomPx={245}
    bgDarken={0.34}
    cameraDirection="push-in"
  />
);

export const Ep12Chapter03: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp12Chapter("ch03");
  const frame = useCurrentFrame();
  const beats = splitBeatAtSubMid(ch.beats, 2, 0.45);
  const durs = computeTransitionDurations(beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01OpenTrussMontage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02SevernToTwinBoxTour dur={durs[1]} beatStartSec={beats[1].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03ASplitDeckMontage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat03BTwinBoxSlotFlutterSim dur={durs[3]} beatStartSec={beats[3].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "X" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat04TwinBoxHeroBridge />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 20 : undefined} />

      {standalone && (
        <Ep12AudioBed
          narrationFile={ch.narrationFile}
          bgmFile={ch.bgmFile}
          sequenceDurations={durs}
          transitionFrames={TRANSITION_FRAMES}
          transitionTriggers={triggers}
        />
      )}
      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
