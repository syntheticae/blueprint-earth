import timelineRaw from "../../data/ep16_timeline.json";
import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";
import type { ProgressMilestone } from "../../components/v9";

export interface Ep16WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep16SubBeatSpec {
  id: string;
  startFrame: number;
  endFrame?: number;
  durationFrames: number;
}

export interface Ep16BeatSpec extends BeatSpec {
  subBeats?: Ep16SubBeatSpec[];
}

export interface Ep16ChapterData {
  id: string;
  num: number;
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
  beats: Ep16BeatSpec[];
  words: Ep16WordEvent[];
}

export interface Ep16VerticalData {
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
  beats: Ep16BeatSpec[];
  words: Ep16WordEvent[];
}

export const EP16_TIMELINE = timelineRaw as unknown as {
  episodeCode: string;
  pipelineVersion: string;
  openingArchetype: string;
  thumbnailArchetype: string;
  title: string;
  fps: number;
  totalDurationSec: number;
  totalFrames: number;
  chapters: Ep16ChapterData[];
  teasers: {
    teaser1: Ep16VerticalData;
  };
  shorts: {
    short1: Ep16VerticalData;
    short2: Ep16VerticalData;
  };
};

/** Recurring 5-Stage Black Start Continental Recovery Spine for `SpatialProgressAnchor`. */
export const EP16_GRID_SPINE_MILESTONES: ProgressMilestone[] = [
  {
    id: "dead_bus",
    label: "DEAD BUS 0 HZ",
    value: "STAGE 01",
    positionPct: 5,
    detail: "Total collapse below 59.3 Hz • 0 V across continent",
  },
  {
    id: "matchstick",
    label: "HYDRO MATCHSTICK",
    value: "STAGE 02",
    positionPct: 28,
    detail: "125V station battery opens sluice -> 50 MW 60 Hz spin",
  },
  {
    id: "cranking",
    label: "CRANKING PATH",
    value: "STAGE 03",
    positionPct: 52,
    detail: "Isolated 345 kV line delivers 40 MW to wake steam giant",
  },
  {
    id: "sync_lock",
    label: "PHASE SYNC 10°",
    value: "STAGE 04",
    positionPct: 76,
    detail: "5 MW cold-load slices + synchroscope lock under 0.46 ms",
  },
  {
    id: "synthetic_inertia",
    label: "GRID-FORMING",
    value: "STAGE 05",
    positionPct: 96,
    detail: "100-ton condensers + 250 ms battery synthetic inertia",
  },
];

export function getEp16Chapter(id: string): Ep16ChapterData {
  const found = EP16_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep16 chapter: ${id}`);
  }
  return found;
}

export function getEp16Teaser(id: "teaser1"): Ep16VerticalData {
  return EP16_TIMELINE.teasers[id];
}

export function getEp16Short(id: "short1" | "short2"): Ep16VerticalData {
  return EP16_TIMELINE.shorts[id];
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
 * and NO shot blinks shorter than `minGap` (default 72f = 2.4s).
 */
export function clampShotStarts(
  rawStarts: number[],
  totalFrames: number,
  maxGap = 186,
  minGap = 72,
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
