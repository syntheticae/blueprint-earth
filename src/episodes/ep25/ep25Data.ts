import timelineRaw from "../../data/ep25_timeline.json";
import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";

export interface Ep25WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep25SubBeatSpec {
  id: string;
  startFrame: number;
  endFrame?: number;
  durationFrames: number;
}

export interface Ep25BeatSpec extends BeatSpec {
  subBeats?: Ep25SubBeatSpec[];
}

export interface Ep25ChapterData {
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
  beats: Ep25BeatSpec[];
  words: Ep25WordEvent[];
}

export interface Ep25VerticalData {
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
  beats: Ep25BeatSpec[];
  words: Ep25WordEvent[];
}

export const EP25_TIMELINE = timelineRaw as unknown as {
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
  chapters: Ep25ChapterData[];
  teasers: Record<string, never>;
  shorts: {
    short1: Ep25VerticalData;
    short2: Ep25VerticalData;
  };
};

export function getEp25Chapter(id: string): Ep25ChapterData {
  const found = EP25_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep25 chapter: ${id}`);
  }
  return found;
}

export function getEp25Short(id: "short1" | "short2"): Ep25VerticalData {
  return EP25_TIMELINE.shorts[id];
}

export function buildShotGrid(totalFrames: number, count: number): number[] {
  if (count <= 1) return [0];
  const step = totalFrames / count;
  return Array.from({ length: count }, (_, idx) => (idx === 0 ? 0 : Math.round(idx * step)));
}

export function buildWeightedGrid(totalFrames: number, weights: number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0) || 1;
  const starts: number[] = [0];
  let acc = 0;
  for (let i = 0; i < weights.length - 1; i++) {
    acc += weights[i];
    starts.push(Math.round((acc / sum) * totalFrames));
  }
  return starts;
}

export function splitBeatsToFive(beats: Ep25BeatSpec[]): Ep25BeatSpec[] {
  if (beats.length >= 5) return beats;
  let longestIdx = 0;
  for (let i = 1; i < beats.length; i++) {
    if (beats[i].durationFrames > beats[longestIdx].durationFrames) longestIdx = i;
  }
  const out: Ep25BeatSpec[] = [];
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
