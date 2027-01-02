import timelineRaw from "../../data/ep40_timeline.json";
import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";

export interface Ep40WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep40SubBeatSpec {
  id: string;
  startFrame: number;
  endFrame?: number;
  durationFrames: number;
}

export interface Ep40BeatSpec extends BeatSpec {
  subBeats?: Ep40SubBeatSpec[];
}

export interface Ep40ChapterData {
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
  beats: Ep40BeatSpec[];
  words: Ep40WordEvent[];
}

export interface Ep40VerticalData {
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
  beats: Ep40BeatSpec[];
  words: Ep40WordEvent[];
}

export const EP40_TIMELINE = timelineRaw as unknown as {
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
  chapters: Ep40ChapterData[];
  teasers: Record<string, never>;
  shorts: {
    short1: Ep40VerticalData;
    short2: Ep40VerticalData;
  };
};

export function getEp40Chapter(id: string): Ep40ChapterData {
  const found = EP40_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep40 chapter: ${id}`);
  }
  return found;
}

export function getEp40Short(id: "short1" | "short2"): Ep40VerticalData {
  return EP40_TIMELINE.shorts[id];
}

export function buildShotGrid(totalFrames: number, count: number): number[] {
  if (count <= 1) return [0];
  const step = totalFrames / count;
  return Array.from({ length: count }, (_, idx) => (idx === 0 ? 0 : Math.round(idx * step)));
}
