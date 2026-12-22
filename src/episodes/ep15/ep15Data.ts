import timelineRaw from "../../data/ep15_timeline.json";
import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";
import type { ProgressMilestone } from "../../components/v9";

export interface Ep15WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep15SubBeatSpec {
  id: string;
  startFrame: number;
  endFrame?: number;
  durationFrames: number;
}

export interface Ep15BeatSpec extends BeatSpec {
  subBeats?: Ep15SubBeatSpec[];
}

export interface Ep15ChapterData {
  id: string;
  num: string;
  title: string;
  displayTitle: string;
  subtitle: string;
  narrationFile: string;
  bgmFile: string;
  ambienceFile?: string | null;
  pauseWindowsSec?: Array<[number, number]>;
  durationSec: number;
  durationFrames: number;
  masterStartSec: number;
  masterStartFrame: number;
  alignmentEngine: string;
  maxInternalSilenceSec: number;
  beats: Ep15BeatSpec[];
  words: Ep15WordEvent[];
}

export interface Ep15VerticalData {
  id: string;
  title: string;
  narrationFile: string;
  bgmFile: string;
  ambienceFile?: string | null;
  pauseWindowsSec?: Array<[number, number]>;
  durationSec: number;
  durationFrames: number;
  alignmentEngine: string;
  maxInternalSilenceSec: number;
  beats: Ep15BeatSpec[];
  words: Ep15WordEvent[];
}

export const EP15_TIMELINE = timelineRaw as unknown as {
  episodeCode: string;
  pipelineVersion: string;
  openingArchetype: string;
  thumbnailArchetype: string;
  title: string;
  fps: number;
  totalDurationSec: number;
  totalFrames: number;
  chapters: Ep15ChapterData[];
  teasers: {
    teaser1: Ep15VerticalData;
  };
  shorts: {
    short1: Ep15VerticalData;
    short2: Ep15VerticalData;
  };
};

/** Recurring 220-Meter Mega-Dam Vertical Engineering Spine for `SpatialProgressAnchor`. */
export const EP15_DAM_SPINE_MILESTONES: ProgressMilestone[] = [
  {
    id: "crest",
    label: "SPILLWAY CREST",
    value: "0 M ELEV",
    positionPct: 5,
    detail: "12.5m inclined flood tunnels • 160 km/h plunge",
  },
  {
    id: "aerator",
    label: "AERATOR RAMP",
    value: "-45 M DROP",
    positionPct: 28,
    detail: "6–8% entrained air shield cuts cavitation >95%",
  },
  {
    id: "cooling_core",
    label: "COOLING GRID",
    value: "-110 M CORE",
    positionPct: 52,
    detail: "215 columns • 937 km chilled steel cooling loops",
  },
  {
    id: "flip_bucket",
    label: "FLIP BUCKET",
    value: "-165 M TOE",
    positionPct: 76,
    detail: "50,000 m³/s ski-jump • 75 GW kinetic dissipation",
  },
  {
    id: "drainage",
    label: "DRAIN GALLERY",
    value: "-220 M BASE",
    positionPct: 96,
    detail: "22 bar hydrostatic head • vertical uplift bleed",
  },
];

export function getEp15Chapter(id: string): Ep15ChapterData {
  const found = EP15_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep15 chapter: ${id}`);
  }
  return found;
}

export function getEp15Teaser(id: "teaser1"): Ep15VerticalData {
  return EP15_TIMELINE.teasers[id];
}

export function getEp15Short(id: "short1" | "short2"): Ep15VerticalData {
  return EP15_TIMELINE.shorts[id];
}

/**
 * Splits a macro beat at its closest acoustic clause-snapped `subBeats[]` boundary
 * so 4-beat chapters unlock 5 TransitionSeries beats (>= 4 distinct zero-blur transitions).
 */
export function splitBeatAtSubMid(
  beats: Ep15BeatSpec[],
  beatIndex: number,
  targetFraction = 0.48,
): Ep15BeatSpec[] {
  const target = beats[beatIndex];
  if (!target) {
    return beats;
  }
  const idealOffset = Math.round(target.durationFrames * targetFraction);
  let splitOffset = idealOffset;
  if (target.subBeats && target.subBeats.length >= 2) {
    let bestDist = Infinity;
    for (const sub of target.subBeats) {
      const localStart = sub.startFrame >= target.startFrame ? sub.startFrame - target.startFrame : sub.startFrame;
      if (localStart <= 90 || target.durationFrames - localStart <= 90) {
        continue;
      }
      const dist = Math.abs(localStart - idealOffset);
      if (dist < bestDist) {
        bestDist = dist;
        splitOffset = localStart;
      }
    }
  }
  const splitAbs = target.startFrame + splitOffset;
  const firstHalf: Ep15BeatSpec = {
    ...target,
    id: `${target.id}_a`,
    endFrame: splitAbs,
    durationFrames: splitOffset,
  };
  const secondHalf: Ep15BeatSpec = {
    ...target,
    id: `${target.id}_b`,
    startFrame: splitAbs,
    durationFrames: Math.max(90, target.endFrame - splitAbs),
  };
  return [...beats.slice(0, beatIndex), firstHalf, secondHalf, ...beats.slice(beatIndex + 1)];
}

export function buildShotGrid(totalFrames: number, count: number): number[] {
  if (count <= 1) return [0];
  const step = totalFrames / count;
  return Array.from({ length: count }, (_, idx) => (idx === 0 ? 0 : Math.round(idx * step)));
}

export function toLocalWordFrame(
  absWordFrame: number,
  beatStartFrame: number,
  beatDurationFrames: number,
  fallbackFraction: number,
): number {
  const local = absWordFrame - beatStartFrame;
  if (local >= 24 && local <= beatDurationFrames - 36) {
    return local;
  }
  return Math.max(24, Math.min(beatDurationFrames - 36, Math.round(beatDurationFrames * fallbackFraction)));
}

/**
 * Mathematically clamps every shot start frame inside a MultiAngleShotDirector beat
 * so NO single shot ever exceeds `maxGap` (default 186f = 6.2s, strictly < 7.5s ceiling!)
 * and NO shot blinks shorter than `minGap` (default 84f = 2.8s).
 */
export function clampShotStarts(
  rawStarts: number[],
  totalFrames: number,
  maxGap = 186,
  minGap = 84,
): number[] {
  const n = rawStarts.length;
  if (n <= 1) return [0];
  const out = [...rawStarts];
  out[0] = 0;

  for (let i = 1; i < n; i++) {
    const lo = out[i - 1] + minGap;
    const hi = out[i - 1] + maxGap;
    out[i] = Math.max(lo, Math.min(hi, Math.round(out[i])));
  }

  if (totalFrames - out[n - 1] > maxGap) {
    out[n - 1] = Math.max(out[n - 2] + minGap, totalFrames - maxGap);
  }
  if (totalFrames - out[n - 1] < minGap) {
    out[n - 1] = Math.max(0, totalFrames - minGap);
  }
  for (let i = n - 2; i >= 1; i--) {
    if (out[i + 1] - out[i] > maxGap) {
      out[i] = Math.max(out[i - 1] + minGap, out[i + 1] - maxGap);
    }
    if (out[i + 1] - out[i] < minGap) {
      out[i] = Math.max(out[i - 1] + Math.min(minGap, 60), out[i + 1] - minGap);
    }
  }
  return out;
}
