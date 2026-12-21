import timelineRaw from "../../data/ep14_timeline.json";
import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";

export interface Ep14WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep14SubBeatSpec {
  id: string;
  startFrame: number;
  endFrame?: number;
  durationFrames: number;
}

export interface Ep14BeatSpec extends BeatSpec {
  subBeats?: Ep14SubBeatSpec[];
}

export interface Ep14ChapterData {
  id: string;
  num: string;
  title: string;
  displayTitle: string;
  subtitle: string;
  narrationFile: string;
  bgmFile: string;
  durationSec: number;
  durationFrames: number;
  masterStartSec: number;
  masterStartFrame: number;
  alignmentEngine: string;
  maxInternalSilenceSec: number;
  beats: Ep14BeatSpec[];
  words: Ep14WordEvent[];
}

export interface Ep14TeaserData {
  id: string;
  title: string;
  narrationFile: string;
  bgmFile: string;
  durationSec: number;
  durationFrames: number;
  alignmentEngine: string;
  maxInternalSilenceSec: number;
  beats: Ep14BeatSpec[];
  words: Ep14WordEvent[];
}

export const EP14_TIMELINE = timelineRaw as unknown as {
  episodeCode: string;
  pipelineVersion: string;
  openingArchetype: string;
  title: string;
  fps: number;
  totalDurationSec: number;
  totalFrames: number;
  chapters: Ep14ChapterData[];
  teasers: {
    teaser1: Ep14TeaserData;
    teaser2: Ep14TeaserData;
  };
};

export function getEp14Chapter(id: string): Ep14ChapterData {
  const found = EP14_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep14 chapter: ${id}`);
  }
  return found;
}

export function getEp14Teaser(id: "teaser1" | "teaser2"): Ep14TeaserData {
  return EP14_TIMELINE.teasers[id];
}

/**
 * Splits a long macro beat at its closest acoustic clause-snapped `subBeats[]` boundary
 * so 4-beat chapters unlock 5 TransitionSeries beats (>= 4 distinct zero-blur transitions)
 * while keeping every beat cleanly sliced into <= 6.2s multi-angle shots.
 */
export function splitBeatAtSubMid(
  beats: Ep14BeatSpec[],
  beatIndex: number,
  targetFraction = 0.48,
): Ep14BeatSpec[] {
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
  const firstHalf: Ep14BeatSpec = {
    ...target,
    id: `${target.id}_a`,
    endFrame: splitAbs,
    durationFrames: splitOffset,
  };
  const secondHalf: Ep14BeatSpec = {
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
 * and NO shot blinks shorter than `minGap` (default 90f = 3.0s).
 */
export function clampShotStarts(
  rawStarts: number[],
  totalFrames: number,
  maxGap = 186,
  minGap = 90,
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
