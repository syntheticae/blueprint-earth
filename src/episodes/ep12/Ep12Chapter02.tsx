import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { BlueprintLogoMark, DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  AnnotatedCutawayOverlay,
  blueprintFoldReveal,
  BrollMontageReel,
  directionalMaskSweep,
  GuidedCameraTour,
  matchCutZoom,
  shutterIrisWipe,
  VisualMetaphorStage,
} from "../../components/v6";
import {
  computeSubShots,
  computeTransitionDurations,
  computeTransitionTriggerFrames,
} from "../../lib/autoBeatTimeline";
import { Ep12AudioBed } from "./Ep12AudioBed";
import { WireSpinDehumidSim } from "./Ep12Sims";
import { Ep12WorkbenchDissection } from "./Ep12WorkbenchDissection";
import { getEp12Chapter, splitBeatAtSubMid } from "./ep12Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

type SimpleWord = { word: string; startSec: number; endSec: number };

/** Beat 1 (v8 GuidedCameraTour #1: 6 word-synced macro stops @ ~4.4s/stop across tour_main_cable_catwalk.jpg) */
const Beat01MainCableCameraTour: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const shots = computeSubShots(dur, { targetShotFrames: 132, words, beatStartSec });
  const stopAt = (idx: number, fallbackFrac: number) =>
    shots[idx]?.startFrame ?? Math.round(dur * fallbackFrac);

  return (
    <GuidedCameraTour
      imageSrc="media/ep12/tour_main_cable_catwalk.jpg"
      darken={0.28}
      stops={[
        {
          startFrame: 0,
          focusX: 960,
          focusY: 540,
          zoom: 1.04,
          eyebrow: "AKASHI KAIKYO // MAIN CABLE",
          metric: "200,000-TON LOAD",
          pointerX: 660,
          pointerY: 420,
          accent: EDITORIAL.oxidizedBrass,
        },
        {
          startFrame: stopAt(1, 0.17),
          focusX: 480,
          focusY: 370,
          zoom: 1.52,
          eyebrow: "STEEL CYLINDER DIAMETER",
          metric: "1.12 METERS WIDE",
          pointerX: 430,
          pointerY: 350,
          accent: EDITORIAL.oxidizedBrass,
        },
        {
          startFrame: stopAt(2, 0.34),
          focusX: 690,
          focusY: 560,
          zoom: 1.48,
          eyebrow: "BOLTED CABLE BANDS",
          metric: "VERTICAL HANGERS",
          pointerX: 680,
          pointerY: 590,
          accent: "#38BDF8",
        },
        {
          startFrame: stopAt(3, 0.51),
          focusX: 1180,
          focusY: 460,
          zoom: 1.44,
          eyebrow: "CATWALK MAINTENANCE LINE",
          metric: "300M ABOVE STRAIT",
          pointerX: 1180,
          pointerY: 470,
          accent: EDITORIAL.oxidizedBrass,
        },
        {
          startFrame: stopAt(4, 0.68),
          focusX: 1470,
          focusY: 310,
          zoom: 1.46,
          eyebrow: "TOWER SADDLE PEAK",
          metric: "283M STEEL PYLON",
          pointerX: 1485,
          pointerY: 260,
          accent: EDITORIAL.signalCrimson,
        },
        {
          startFrame: stopAt(5, 0.84),
          focusX: 880,
          focusY: 500,
          zoom: 1.18,
          eyebrow: "UNBROKEN TENSION ARCH",
          metric: "ZERO MID-SPAN PIERS",
          pointerX: 880,
          pointerY: 480,
          accent: "#38BDF8",
        },
      ]}
    />
  );
};

/** Beat 2 (Ep12WorkbenchDissection #1/2: Cable Cross-Section Cutout with Critic-verified arrows & staggered subShot entry) */
const Beat02SolidBarFailWorkbench: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const shots = computeSubShots(dur, { targetShotFrames: 140, words, beatStartSec });
  const d0 = 14;
  const d1 = shots[1]?.startFrame ?? 130;
  const d2 = shots[2]?.startFrame ?? 265;
  return (
    <Ep12WorkbenchDissection
      specimenSrc="media/ep12/cable_cross_section_cutout.png"
      specimenWidthPx={460}
      specimenBottomPx={110}
      eyebrow="PARALLEL WIRE ARCHITECTURE // ZERO BRITTLE SNAP"
      title="WHY SOLID BARS FAIL"
      callouts={[
        {
          label: "36,830 PARALLEL WIRES",
          sub: "5MM GALVANIZED STEEL STRANDS",
          x: 110,
          y: 310,
          arrowFrom: { x: 275, y: 44 },
          arrowTo: { x: 700, y: 315 },
          delay: d0,
        },
        {
          label: "AIRTIGHT NEOPRENE WRAP",
          sub: "BLOCKS CRACK PROPAGATION",
          x: 110,
          y: 740,
          arrowFrom: { x: 355, y: 10 },
          arrowTo: { x: 645, y: 35 },
          delay: d1,
        },
        {
          label: "1.12 METER DIAMETER",
          sub: "FLEXES OVER TOWER SADDLES",
          x: 1300,
          y: 380,
          arrowFrom: { x: -16, y: 42 },
          arrowTo: { x: -135, y: 205 },
          delay: d2,
        },
      ]}
    />
  );
};

/** Beat 3 (v8 VisualMetaphorStage #1: Earth Globe Wrapped in 7.5x Steel Wire Loops with phased badge!) */
const Beat03EarthWireMetaphor: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const frame = useCurrentFrame();
  const shots = computeSubShots(dur, { targetShotFrames: 145, words, beatStartSec });
  const idx = Math.max(0, shots.findIndex((s) => frame >= s.startFrame && frame < s.endFrame));
  const badges = ["300,000 KM TOTAL", "36,830 × 5MM WIRES", "7.5× EARTH EQUATOR", "1,991M SPAN BACKBONE"];
  return (
    <VisualMetaphorStage
      bgImageSrc="media/ep12/empty_strait_storm_sky.jpg"
      eyebrow="AKASHI KAIKYO // WIRE LENGTH SCALE"
      headline="7.5 TIMES AROUND EARTH"
      relationBadge={badges[Math.min(idx, badges.length - 1)]}
      mode="scale-tower"
      accent={EDITORIAL.oxidizedBrass}
      leftObject={{
        cutoutSrc: "media/ep12/cable_cross_section_cutout.png",
        label: "ONE 1.12M MAIN CABLE",
        metric: "36,830 × 5MM WIRES",
        widthPx: 330,
      }}
      rightObject={{
        cutoutSrc: "media/ep12/earth_globe_wire_cutout.png",
        label: "PLANET EARTH EQUATOR",
        metric: "7.5 FULL ORBITS",
        widthPx: 370,
      }}
    />
  );
};

/** Beat 4A (v8 BrollMontageReel — 3 distinct 4K shots @ ~4.6s/shot setting up cold-drawn wire & salt spray!) */
const Beat04AColdDrawnMontage: React.FC = () => (
  <BrollMontageReel
    clips={[
      {
        videoSrc: "media/ep12/broll_04_akashi_kaikyo_night_4k.mp4",
        imageSrc: "media/ep12/tour_main_cable_catwalk.jpg",
        preset: "dolly-in",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "METALLURGY BREAKTHROUGH",
        stamp: "COLD-DRAWN STEEL",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_02_mega_red_pylon_4k.mp4",
        imageSrc: "media/ep12/ep12_thumb_hero.jpg",
        preset: "pan-right",
        darken: 0.34,
        leftScrim: true,
        eyebrow: "1915 CANAKKALE WIRE",
        stamp: "1,960 MPA STRENGTH",
        accent: "#38BDF8",
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_03_storm_ocean_waves_4k.mp4",
        imageSrc: "media/ep12/empty_strait_storm_sky.jpg",
        preset: "tension-push",
        darken: 0.36,
        leftScrim: true,
        eyebrow: "OCEAN SALT CORROSION",
        stamp: "THE HIDDEN ENEMY",
        accent: EDITORIAL.signalCrimson,
        weight: 1.0,
      },
    ]}
  />
);

/** Beat 4B (v8 AnnotatedCutawayOverlay + WireSpinDehumidSim: <40% Dry-Air Purge with computeSubShots phased readout) */
const Beat04BDryAirPurgeSim: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const frame = useCurrentFrame();
  const shots = computeSubShots(dur, { targetShotFrames: 135, words, beatStartSec });
  const idx = Math.max(0, shots.findIndex((s) => frame >= s.startFrame && frame < s.endFrame));
  const badges = ["1,960 MPA WIRE CORE", "DRY-AIR INJECTION", "<40% HUMIDITY LOCK", "100-YEAR RUST ARMOR"];
  return (
    <AnnotatedCutawayOverlay
      imageSrc="media/ep12/tour_main_cable_catwalk.jpg"
      videoSrc="media/ep12/broll_04_akashi_kaikyo_night_4k.mp4"
      preset="slow-dolly"
      darken={0.64}
      eyebrow="METALLURGY & CORROSION ARMOR"
      headline="PRESSURIZED DRY-AIR CORE"
      metricBadge={badges[Math.min(idx, badges.length - 1)]}
      accent="#38BDF8"
    >
      <div style={{ position: "absolute", left: 110, right: 110, top: 245 }}>
        <WireSpinDehumidSim width={1700} height={560} bare={true} />
      </div>
    </AnnotatedCutawayOverlay>
  );
};

export const Ep12Chapter02: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp12Chapter("ch02");
  const frame = useCurrentFrame();
  const beats = splitBeatAtSubMid(ch.beats, 3, 0.46);
  const durs = computeTransitionDurations(beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01MainCableCameraTour dur={durs[0]} beatStartSec={beats[0].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02SolidBarFailWorkbench dur={durs[1]} beatStartSec={beats[1].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03EarthWireMetaphor dur={durs[2]} beatStartSec={beats[2].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04AColdDrawnMontage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat04BDryAirPurgeSim dur={durs[4]} beatStartSec={beats[4].startFrame / 30} words={ch.words} />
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
