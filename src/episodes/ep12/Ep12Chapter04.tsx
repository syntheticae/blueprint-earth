import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { BlueprintLogoMark, DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  AnnotatedCutawayOverlay,
  architecturalSplitPush,
  blueprintFoldReveal,
  CatenaryTensionLoadSim,
  directionalMaskSweep,
  GuidedCameraTour,
  matchCutZoom,
  VisualMetaphorStage,
} from "../../components/v6";
import {
  computeSubShots,
  computeTransitionDurations,
  computeTransitionTriggerFrames,
} from "../../lib/autoBeatTimeline";
import { Ep12AudioBed } from "./Ep12AudioBed";
import { Ep12WorkbenchDissection } from "./Ep12WorkbenchDissection";
import { getEp12Chapter, splitBeatAtSubMid } from "./ep12Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

type SimpleWord = { word: string; startSec: number; endSec: number };

/** Beat 1 (v8 AnnotatedCutawayOverlay + CatenaryTensionLoadSim catenary-load mode with 13 hangers + phased metric) */
const Beat01DardanellesCatenaryLoad: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const frame = useCurrentFrame();
  const shots = computeSubShots(dur, { targetShotFrames: 155, words, beatStartSec });
  const idx = Math.max(0, shots.findIndex((s) => frame >= s.startFrame && frame < s.endFrame));
  const badges = [
    "2,023 M MAIN SPAN",
    "VERTICAL HANGERS",
    "GRAVITY TO TENSION",
    "TOWER COMPRESSION",
    "120,000T SIDE PULL",
  ];
  return (
    <AnnotatedCutawayOverlay
      imageSrc="media/ep12/ep12_thumb_hero.jpg"
      videoSrc="media/ep12/broll_05_bridge_traffic_drone_4k.mp4"
      preset="slow-dolly"
      darken={0.62}
      eyebrow="DARDANELLES STRAIT // EUROPE — ASIA"
      headline="GRAVITY TO HORIZONTAL PULL"
      metricBadge={badges[Math.min(idx, badges.length - 1)]}
      accent={EDITORIAL.oxidizedBrass}
    >
      <div style={{ position: "absolute", left: 100, right: 100, top: 240 }}>
        <CatenaryTensionLoadSim mode="catenary-load" width={1720} height={560} bare={true} />
      </div>
    </AnnotatedCutawayOverlay>
  );
};

/** Beat 2 (v8 VisualMetaphorStage #2: 120,000 Tons Horizontal Pull = 600 Loaded Boeing 747s with phased readout!) */
const Beat02JumboJetTensionMetaphor: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const frame = useCurrentFrame();
  const shots = computeSubShots(dur, { targetShotFrames: 145, words, beatStartSec });
  const idx = Math.max(0, shots.findIndex((s) => frame >= s.startFrame && frame < s.endFrame));
  const badges = ["120,000 METRIC TONS", "600 LOADED 747 JETS", "24/7 FULL THROTTLE", "SHORELINE ANCHORAGE"];
  return (
    <VisualMetaphorStage
      bgImageSrc="media/ep12/plate_anchorage_chamber_dark_blur.jpg"
      eyebrow="SHORELINE HORIZONTAL CABLE PULL"
      headline="600 JUMBO JETS PULLING SIDEWAYS"
      relationBadge={badges[Math.min(idx, badges.length - 1)]}
      mode="balance-beam"
      accent={EDITORIAL.oxidizedBrass}
      leftObject={{
        cutoutSrc: "media/ep12/splay_saddle_anchorage_cutout.png",
        label: "TWIN MAIN CABLES",
        metric: "120,000 TONS PULL",
        widthPx: 410,
      }}
      rightObject={{
        cutoutSrc: "media/ep12/jumbo_jet_747_cutout.png",
        label: "600 LOADED 747 JETS",
        metric: "FULL THROTTLE 24/7",
        widthPx: 460,
      }}
    />
  );
};

/** Beat 3A (v8 GuidedCameraTour — 3 macro stops @ ~4.3s/stop descending inside the concrete gravity anchorage vault!) */
const Beat03AAnchorageVaultTour: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const shots = computeSubShots(dur, { targetShotFrames: 130, words, beatStartSec });
  const stopAt = (idx: number, fallbackFrac: number) =>
    shots[idx]?.startFrame ?? Math.round(dur * fallbackFrac);

  return (
    <GuidedCameraTour
      imageSrc="media/ep12/plate_anchorage_chamber_dark.jpg"
      darken={0.28}
      stops={[
        {
          startFrame: 0,
          focusX: 960,
          focusY: 540,
          zoom: 1.05,
          eyebrow: "CONCRETE GRAVITY ANCHORAGE",
          metric: "350,000-TON MONOLITH",
          pointerX: 960,
          pointerY: 540,
          accent: EDITORIAL.oxidizedBrass,
        },
        {
          startFrame: stopAt(1, 0.34),
          focusX: 640,
          focusY: 420,
          zoom: 1.5,
          eyebrow: "UPPER CABLE TUNNEL",
          metric: "120,000T INTAKE",
          pointerX: 640,
          pointerY: 420,
          accent: "#38BDF8",
        },
        {
          startFrame: stopAt(2, 0.67),
          focusX: 1280,
          focusY: 660,
          zoom: 1.48,
          eyebrow: "DEEP BEDROCK TIE-DOWN",
          metric: "ZERO SLIPPAGE",
          pointerX: 1280,
          pointerY: 660,
          accent: EDITORIAL.oxidizedBrass,
        },
      ]}
    />
  );
};

/** Beat 3B (Ep12WorkbenchDissection #2/2 — MAX CAP! Fixed MAIN CABLE INTAKE arrow + staggered subShot entry) */
const Beat03BAnchorageSplayWorkbench: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const shots = computeSubShots(dur, { targetShotFrames: 130, words, beatStartSec });
  const d0 = 14;
  const d1 = shots[1]?.startFrame ?? 120;
  const d2 = shots[2]?.startFrame ?? 235;
  return (
    <Ep12WorkbenchDissection
      specimenSrc="media/ep12/splay_saddle_anchorage_cutout.png"
      specimenWidthPx={760}
      specimenBottomPx={150}
      eyebrow="350,000-TON CONCRETE GRAVITY ANCHORAGE"
      title="INSIDE THE SPLAY VAULT"
      callouts={[
        {
          label: "MAIN CABLE INTAKE",
          sub: "120,000T HORIZONTAL TENSION",
          x: 96,
          y: 300,
          arrowFrom: { x: 245, y: 42 },
          arrowTo: { x: 520, y: 335 },
          delay: d0,
        },
        {
          label: "CAST-STEEL SPLAY SADDLE",
          sub: "FANS CABLE INTO INDIVIDUAL STRANDS",
          x: 820,
          y: 215,
          arrowFrom: { x: 135, y: 66 },
          arrowTo: { x: 130, y: 355 },
          delay: d1,
        },
        {
          label: "BEDROCK ANCHOR EYEBARS",
          sub: "350,000-TON CONCRETE MONOLITH",
          x: 1390,
          y: 310,
          arrowFrom: { x: -20, y: 52 },
          arrowTo: { x: -130, y: 290 },
          delay: d2,
        },
      ]}
    />
  );
};

/** Beat 4 (v8 AnnotatedCutawayOverlay + CatenaryTensionLoadSim earth-curvature mode: +10.1 CM Tower Tilt!) */
const Beat04EarthCurvatureReveal: React.FC<{ dur: number; beatStartSec: number; words: SimpleWord[] }> = ({
  dur,
  beatStartSec,
  words,
}) => {
  const frame = useCurrentFrame();
  const shots = computeSubShots(dur, { targetShotFrames: 140, words, beatStartSec });
  const idx = Math.max(0, shots.findIndex((s) => frame >= s.startFrame && frame < s.endFrame));
  const badges = ["318-METER PYLONS", "PLUMB VERTICAL AXIS", "EARTH CURVES BELOW", "+10.1 CM WIDER AT TOP"];
  return (
    <AnnotatedCutawayOverlay
      imageSrc="media/ep12/plate_anchorage_chamber_dark.jpg"
      videoSrc="media/ep12/broll_02_mega_red_pylon_4k.mp4"
      preset="slow-dolly"
      darken={0.68}
      eyebrow="PLANETARY GEOMETRY // 318-METER PYLONS"
      headline="EARTH'S CURVATURE IN STEEL"
      metricBadge={badges[Math.min(idx, badges.length - 1)]}
      accent="#38BDF8"
    >
      <div style={{ position: "absolute", left: 100, right: 100, top: 230 }}>
        <CatenaryTensionLoadSim mode="earth-curvature" width={1720} height={580} bare={true} />
      </div>
    </AnnotatedCutawayOverlay>
  );
};

export const Ep12Chapter04: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp12Chapter("ch04");
  const frame = useCurrentFrame();
  const beats = splitBeatAtSubMid(ch.beats, 2, 0.46);
  const durs = computeTransitionDurations(beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01DardanellesCatenaryLoad dur={durs[0]} beatStartSec={beats[0].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02JumboJetTensionMetaphor dur={durs[1]} beatStartSec={beats[1].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03AAnchorageVaultTour dur={durs[2]} beatStartSec={beats[2].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat03BAnchorageSplayWorkbench dur={durs[3]} beatStartSec={beats[3].startFrame / 30} words={ch.words} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 44%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat04EarthCurvatureReveal dur={durs[4]} beatStartSec={beats[4].startFrame / 30} words={ch.words} />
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
