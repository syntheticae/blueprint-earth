import timelineRaw from "../../data/ep23_timeline.json";
import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";

export interface Ep23WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep23SubBeatSpec {
  id: string;
  startFrame: number;
  endFrame?: number;
  durationFrames: number;
}

export interface Ep23BeatSpec extends BeatSpec {
  subBeats?: Ep23SubBeatSpec[];
}

export interface Ep23ChapterData {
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
  beats: Ep23BeatSpec[];
  words: Ep23WordEvent[];
}

export interface Ep23VerticalData {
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
  beats: Ep23BeatSpec[];
  words: Ep23WordEvent[];
}

export const EP23_TIMELINE = timelineRaw as unknown as {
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
  chapters: Ep23ChapterData[];
  teasers: Record<string, never>;
  shorts: {
    short1: Ep23VerticalData;
    short2: Ep23VerticalData;
  };
};

export function getEp23Chapter(id: string): Ep23ChapterData {
  const found = EP23_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep23 chapter: ${id}`);
  }
  return found;
}

export function getEp23Short(id: "short1" | "short2"): Ep23VerticalData {
  return EP23_TIMELINE.shorts[id];
}

export function buildShotGrid(totalFrames: number, count: number): number[] {
  if (count <= 1) return [0];
  const step = totalFrames / count;
  return Array.from({ length: count }, (_, idx) => (idx === 0 ? 0 : Math.round(idx * step)));
}
