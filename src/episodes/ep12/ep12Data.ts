import timelineRaw from "../../data/ep12_timeline.json";
import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";

export interface Ep12WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep12SubBeatSpec {
  id: string;
  startFrame: number;
  durationFrames: number;
}

export interface Ep12BeatSpec extends BeatSpec {
  subBeats?: Ep12SubBeatSpec[];
}

export interface Ep12ChapterData {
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
  beats: Ep12BeatSpec[];
  words: Ep12WordEvent[];
}

export interface Ep12TeaserData {
  id: string;
  title: string;
  narrationFile: string;
  bgmFile: string;
  durationSec: number;
  durationFrames: number;
  beats: Ep12BeatSpec[];
  words: Ep12WordEvent[];
}

export const EP12_TIMELINE = timelineRaw as unknown as {
  episodeCode: string;
  pipelineVersion: string;
  openingArchetype: string;
  title: string;
  fps: number;
  totalDurationSec: number;
  totalFrames: number;
  chapters: Ep12ChapterData[];
  teasers: {
    teaser1: Ep12TeaserData;
    teaser2: Ep12TeaserData;
  };
};

export function getEp12Chapter(id: string): Ep12ChapterData {
  const found = EP12_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep12 chapter: ${id}`);
  }
  return found;
}

export function getEp12Teaser(id: "teaser1" | "teaser2"): Ep12TeaserData {
  return EP12_TIMELINE.teasers[id];
}

/**
 * Splits a long macro beat (e.g., 28-31s) at its closest clause-snapped `subBeats[]` boundary
 * so chapters with 4 audio beats cleanly unlock 5 TransitionSeries beats (>= 4 distinct zero-blur
 * transitions) and eliminate 30-second single-state holds without touching audio timing.
 */
export function splitBeatAtSubMid(
  beats: Ep12BeatSpec[],
  beatIndex: number,
  targetFraction = 0.45,
): Ep12BeatSpec[] {
  const target = beats[beatIndex];
  if (!target) {
    return beats;
  }
  const idealOffset = Math.round(target.durationFrames * targetFraction);
  let splitOffset = idealOffset;
  if (target.subBeats && target.subBeats.length >= 2) {
    let bestDist = Infinity;
    for (const sub of target.subBeats) {
      if (sub.startFrame <= 90 || target.durationFrames - sub.startFrame <= 90) {
        continue;
      }
      const dist = Math.abs(sub.startFrame - idealOffset);
      if (dist < bestDist) {
        bestDist = dist;
        splitOffset = sub.startFrame;
      }
    }
  }
  const splitAbs = target.startFrame + splitOffset;
  const firstHalf: Ep12BeatSpec = {
    ...target,
    id: `${target.id}_a`,
    endFrame: splitAbs,
    durationFrames: splitOffset,
  };
  const secondHalf: Ep12BeatSpec = {
    ...target,
    id: `${target.id}_b`,
    startFrame: splitAbs,
    durationFrames: Math.max(90, target.endFrame - splitAbs),
  };
  return [...beats.slice(0, beatIndex), firstHalf, secondHalf, ...beats.slice(beatIndex + 1)];
}

