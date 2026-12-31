import timelineRaw from "../../data/ep36_timeline.json";
import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";

export interface Ep36WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep36SubBeatSpec {
  id: string;
  startFrame: number;
  endFrame?: number;
  durationFrames: number;
}

export interface Ep36BeatSpec extends BeatSpec {
  subBeats?: Ep36SubBeatSpec[];
}

export interface Ep36ChapterData {
  id: string;
  num: number;
  title: string;
  displayTitle: string;
  subtitle: string;
  musicMood: string;
  musicVariant?: string;
  wpm: number;
  narrationFile: string;
  bgmSrc?: string;
  bgmFile?: string;
  ambienceFile?: null;
  pauseWindowsSec?: Array<[number, number]>;
  durationSec: number;
  durationFrames: number;
  masterStartSec: number;
  masterStartFrame: number;
  alignmentEngine: string;
  maxInternalSilenceSec: number;
  beats: Ep36BeatSpec[];
  words: Ep36WordEvent[];
}

export interface Ep36VerticalData {
  id: string;
  title: string;
  musicMood: string;
  wpm: number;
  narrationFile: string;
  bgmSrc?: string;
  bgmFile?: string;
  ambienceFile?: null;
  pauseWindowsSec?: Array<[number, number]>;
  durationSec: number;
  durationFrames: number;
  alignmentEngine: string;
  maxInternalSilenceSec: number;
  beats: Ep36BeatSpec[];
  words: Ep36WordEvent[];
}

export const EP36_TIMELINE = timelineRaw as unknown as {
  episodeCode: string;
  pipelineVersion: string;
  bgmMode?: string;
  bgmActs?: string[];
  openingArchetype: string;
  thumbnailArchetype: string;
  thumbnailFamily?: string;
  title: string;
  fps: number;
  totalDurationSec: number;
  totalFrames: number;
  chapters: Ep36ChapterData[];
  teasers: Record<string, never>;
  shorts: {
    short1: Ep36VerticalData;
    short2: Ep36VerticalData;
  };
};

export function getEp36Chapter(id: string): Ep36ChapterData {
  const found = EP36_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep36 chapter: ${id}`);
  }
  return found;
}

export function getEp36Short(id: "short1" | "short2"): Ep36VerticalData {
  return EP36_TIMELINE.shorts[id];
}

export function buildShotGrid(totalFrames: number, count: number): number[] {
  if (count <= 1) return [0];
  const step = totalFrames / count;
  return Array.from({ length: count }, (_, idx) => (idx === 0 ? 0 : Math.round(idx * step)));
}
