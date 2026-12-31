import timelineRaw from "../../data/ep28_timeline.json";
import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";

export interface Ep28WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep28SubBeatSpec {
  id: string;
  startFrame: number;
  endFrame?: number;
  durationFrames: number;
}

export interface Ep28BeatSpec extends BeatSpec {
  subBeats?: Ep28SubBeatSpec[];
}

export interface Ep28ChapterData {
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
  beats: Ep28BeatSpec[];
  words: Ep28WordEvent[];
}

export interface Ep28VerticalData {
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
  beats: Ep28BeatSpec[];
  words: Ep28WordEvent[];
}

export const EP28_TIMELINE = timelineRaw as unknown as {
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
  chapters: Ep28ChapterData[];
  teasers: Record<string, never>;
  shorts: {
    short1: Ep28VerticalData;
    short2: Ep28VerticalData;
  };
};

export function getEp28Chapter(id: string): Ep28ChapterData {
  const found = EP28_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep28 chapter: ${id}`);
  }
  return found;
}

export function getEp28Short(id: "short1" | "short2"): Ep28VerticalData {
  return EP28_TIMELINE.shorts[id];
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

export function splitBeatsToFive(beats: Ep28BeatSpec[]): Ep28BeatSpec[] {
  if (beats.length >= 5) return beats;
  let longestIdx = 0;
  for (let i = 1; i < beats.length; i++) {
    if (beats[i].durationFrames > beats[longestIdx].durationFrames) longestIdx = i;
  }
  const out: Ep28BeatSpec[] = [];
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
