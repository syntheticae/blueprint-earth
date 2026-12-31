import timelineRaw from "../../data/ep29_timeline.json";
import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";

export interface Ep29WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep29SubBeatSpec {
  id: string;
  startFrame: number;
  endFrame?: number;
  durationFrames: number;
}

export interface Ep29BeatSpec extends BeatSpec {
  subBeats?: Ep29SubBeatSpec[];
}

export interface Ep29ChapterData {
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
  beats: Ep29BeatSpec[];
  words: Ep29WordEvent[];
}

export interface Ep29VerticalData {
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
  beats: Ep29BeatSpec[];
  words: Ep29WordEvent[];
}

export const EP29_TIMELINE = timelineRaw as unknown as {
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
  chapters: Ep29ChapterData[];
  teasers: Record<string, never>;
  shorts: {
    short1: Ep29VerticalData;
    short2: Ep29VerticalData;
  };
};

export function getEp29Chapter(id: string): Ep29ChapterData {
  const found = EP29_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep29 chapter: ${id}`);
  }
  return found;
}

export function getEp29Short(id: "short1" | "short2"): Ep29VerticalData {
  return EP29_TIMELINE.shorts[id];
}

export function buildShotGrid(totalFrames: number, count: number): number[] {
  if (count <= 1) return [0];
  const step = totalFrames / count;
  return Array.from({ length: count }, (_, idx) => (idx === 0 ? 0 : Math.round(idx * step)));
}

export function splitBeatsToFive(beats: Ep29BeatSpec[]): Ep29BeatSpec[] {
  if (beats.length >= 5) return beats;
  let longestIdx = 0;
  for (let i = 1; i < beats.length; i++) {
    if (beats[i].durationFrames > beats[longestIdx].durationFrames) longestIdx = i;
  }
  const out: Ep29BeatSpec[] = [];
  beats.forEach((b, idx) => {
    if (idx !== longestIdx) {
      out.push(b);
    } else {
      const half = Math.round(b.durationFrames / 2);
      out.push({ ...b, id: `${b.id}_a`, durationFrames: half });
      out.push({ ...b, id: `${b.id}_b`, startFrame: b.startFrame + half, durationFrames: b.durationFrames - half });
    }
  });
  return out;
}
