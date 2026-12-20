import timelineRaw from "../../data/ep11_timeline.json";
import type { BeatSpec } from "../../lib/autoBeatTimeline";

export interface Ep11WordEvent {
  word: string;
  startSec: number;
  endSec: number;
}

export interface Ep11ChapterData {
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
  beats: BeatSpec[];
  words: Ep11WordEvent[];
}

export interface Ep11TeaserData {
  id: string;
  title: string;
  narrationFile: string;
  bgmFile: string;
  durationSec: number;
  durationFrames: number;
  beats: BeatSpec[];
  words: Ep11WordEvent[];
}

export const EP11_TIMELINE = timelineRaw as unknown as {
  episodeCode: string;
  pipelineVersion: string;
  openingArchetype: string;
  title: string;
  fps: number;
  totalDurationSec: number;
  totalFrames: number;
  chapters: Ep11ChapterData[];
  teasers: {
    teaser1: Ep11TeaserData;
    teaser2: Ep11TeaserData;
  };
};

export function getEp11Chapter(id: string): Ep11ChapterData {
  const found = EP11_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep11 chapter: ${id}`);
  }
  return found;
}

export function getEp11Teaser(id: "teaser1" | "teaser2"): Ep11TeaserData {
  return EP11_TIMELINE.teasers[id];
}
