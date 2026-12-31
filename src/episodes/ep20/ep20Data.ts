import timelineRaw from "../../data/ep20_timeline.json";
import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";

export interface Ep20WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep20SubBeatSpec {
  id: string;
  startFrame: number;
  endFrame?: number;
  durationFrames: number;
}

export interface Ep20BeatSpec extends BeatSpec {
  subBeats?: Ep20SubBeatSpec[];
}

export interface Ep20ChapterData {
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
  beats: Ep20BeatSpec[];
  words: Ep20WordEvent[];
}

export interface Ep20VerticalData {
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
  beats: Ep20BeatSpec[];
  words: Ep20WordEvent[];
}

export const EP20_TIMELINE = timelineRaw as unknown as {
  episodeCode: string;
  pipelineVersion: string;
  bgmMode?: string;
  bgmActs?: string[];
  openingArchetype: string;
  thumbnailArchetype: string;
  title: string;
  fps: number;
  totalDurationSec: number;
  totalFrames: number;
  chapters: Ep20ChapterData[];
  teasers: Record<string, never>;
  shorts: {
    short1: Ep20VerticalData;
    short2: Ep20VerticalData;
  };
};

export function getEp20Chapter(id: string): Ep20ChapterData {
  const found = EP20_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep20 chapter: ${id}`);
  }
  return found;
}

export function getEp20Short(id: "short1" | "short2"): Ep20VerticalData {
  return EP20_TIMELINE.shorts[id];
}

export function buildShotGrid(totalFrames: number, count: number): number[] {
  if (count <= 1) return [0];
  const step = totalFrames / count;
  return Array.from({ length: count }, (_, idx) => (idx === 0 ? 0 : Math.round(idx * step)));
}
