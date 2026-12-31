import timelineRaw from "../../data/ep18_timeline.json";
import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";

export interface Ep18WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep18SubBeatSpec {
  id: string;
  startFrame: number;
  endFrame?: number;
  durationFrames: number;
}

export interface Ep18BeatSpec extends BeatSpec {
  subBeats?: Ep18SubBeatSpec[];
}

export interface Ep18ChapterData {
  id: string;
  num: number;
  title: string;
  displayTitle: string;
  subtitle: string;
  musicMood: string;
  musicVariant?: string;
  wpm: number;
  narrationFile: string;
  bgmFile: string;
  ambienceFile?: null;
  pauseWindowsSec?: Array<[number, number]>;
  durationSec: number;
  durationFrames: number;
  masterStartSec: number;
  masterStartFrame: number;
  alignmentEngine: string;
  maxInternalSilenceSec: number;
  beats: Ep18BeatSpec[];
  words: Ep18WordEvent[];
}

export interface Ep18VerticalData {
  id: string;
  title: string;
  musicMood: string;
  wpm: number;
  narrationFile: string;
  bgmFile: string;
  ambienceFile?: null;
  pauseWindowsSec?: Array<[number, number]>;
  durationSec: number;
  durationFrames: number;
  alignmentEngine: string;
  maxInternalSilenceSec: number;
  beats: Ep18BeatSpec[];
  words: Ep18WordEvent[];
}

export const EP18_TIMELINE = timelineRaw as unknown as {
  episodeCode: string;
  pipelineVersion: string;
  openingArchetype: string;
  thumbnailArchetype: string;
  title: string;
  fps: number;
  totalDurationSec: number;
  totalFrames: number;
  chapters: Ep18ChapterData[];
  teasers: Record<string, never>;
  shorts: {
    short1: Ep18VerticalData;
    short2: Ep18VerticalData;
  };
};

export function getEp18Chapter(id: string): Ep18ChapterData {
  const found = EP18_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep18 chapter: ${id}`);
  }
  return found;
}

export function getEp18Short(id: "short1" | "short2"): Ep18VerticalData {
  return EP18_TIMELINE.shorts[id];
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

export function clampShotStarts(
  rawStarts: number[],
  totalFrames: number,
  maxGap = 186,
  minGap = 64,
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
      out[i] = Math.max(out[i - 1] + Math.min(minGap, 56), out[i + 1] - minGap);
    }
  }
  return out;
}
