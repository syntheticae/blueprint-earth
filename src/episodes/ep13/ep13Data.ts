import timelineRaw from "../../data/ep13_timeline.json";
import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";

export interface Ep13WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep13SubBeatSpec {
  id: string;
  startFrame: number;
  endFrame?: number;
  durationFrames: number;
}

export interface Ep13BeatSpec extends BeatSpec {
  subBeats?: Ep13SubBeatSpec[];
}

export interface Ep13ChapterData {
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
  beats: Ep13BeatSpec[];
  words: Ep13WordEvent[];
}

export interface Ep13TeaserData {
  id: string;
  title: string;
  narrationFile: string;
  bgmFile: string;
  durationSec: number;
  durationFrames: number;
  alignmentEngine: string;
  maxInternalSilenceSec: number;
  beats: Ep13BeatSpec[];
  words: Ep13WordEvent[];
}

export const EP13_TIMELINE = timelineRaw as unknown as {
  episodeCode: string;
  pipelineVersion: string;
  openingArchetype: string;
  title: string;
  fps: number;
  totalDurationSec: number;
  totalFrames: number;
  chapters: Ep13ChapterData[];
  teasers: {
    teaser1: Ep13TeaserData;
    teaser2: Ep13TeaserData;
  };
};

export function getEp13Chapter(id: string): Ep13ChapterData {
  const found = EP13_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep13 chapter: ${id}`);
  }
  return found;
}

export function getEp13Teaser(id: "teaser1" | "teaser2"): Ep13TeaserData {
  return EP13_TIMELINE.teasers[id];
}

/**
 * Splits a long macro beat at its closest acoustic clause-snapped `subBeats[]` boundary
 * so chapters with 4 audio beats unlock 5 TransitionSeries beats (>= 4 distinct zero-blur
 * transitions) while keeping every beat cleanly sliced into <= 6.5s multi-angle shots.
 */
export function splitBeatAtSubMid(
  beats: Ep13BeatSpec[],
  beatIndex: number,
  targetFraction = 0.48,
): Ep13BeatSpec[] {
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
  const firstHalf: Ep13BeatSpec = {
    ...target,
    id: `${target.id}_a`,
    endFrame: splitAbs,
    durationFrames: splitOffset,
  };
  const secondHalf: Ep13BeatSpec = {
    ...target,
    id: `${target.id}_b`,
    startFrame: splitAbs,
    durationFrames: Math.max(90, target.endFrame - splitAbs),
  };
  return [...beats.slice(0, beatIndex), firstHalf, secondHalf, ...beats.slice(beatIndex + 1)];
}

/**
 * Helper computing evenly spaced local start frames for N visual shots inside a sequence duration,
 * optionally anchored by faster-whisper word search triggers via `findWordFrame`.
 */
export function buildShotGrid(totalFrames: number, count: number): number[] {
  if (count <= 1) return [0];
  const step = totalFrames / count;
  return Array.from({ length: count }, (_, idx) => (idx === 0 ? 0 : Math.round(idx * step)));
}

/** Convert an absolute chapter word frame (from findWordFrame) into a clamped beat-local frame. */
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
 * so NO single shot ever exceeds `maxGap` (default 195f = 6.5s, strictly < 7.5s ceiling!)
 * and NO shot blinks shorter than `minGap` (default 90f = 3.0s).
 */
export function clampShotStarts(
  rawStarts: number[],
  totalFrames: number,
  maxGap = 195,
  minGap = 90,
): number[] {
  const n = rawStarts.length;
  if (n <= 1) return [0];
  const out = [...rawStarts];
  out[0] = 0;

  // Forward pass: enforce [minGap, maxGap] spacing
  for (let i = 1; i < n; i++) {
    const lo = out[i - 1] + minGap;
    const hi = out[i - 1] + maxGap;
    out[i] = Math.max(lo, Math.min(hi, Math.round(out[i])));
  }

  // Backward pass: ensure trailing shot <= maxGap and >= minGap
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
