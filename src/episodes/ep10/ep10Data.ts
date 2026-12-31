import timeline from "../../data/ep10_timeline.json";
import type { BeatSpec } from "../../lib/autoBeatTimeline";

export type Ep10ChapterTimeline = (typeof timeline.chapters)[number];
export type Ep10TeaserTimeline = typeof timeline.teasers.teaser1;

export function getEp10Chapter(id: string): Ep10ChapterTimeline {
  const found = timeline.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Missing chapter ${id} in ep10_timeline.json`);
  }
  return found;
}

export function getEp10Teaser(id: "teaser1" | "teaser2"): Ep10TeaserTimeline {
  return timeline.teasers[id];
}

export function getEp10Beats(ch: { beats: BeatSpec[] }): BeatSpec[] {
  return ch.beats;
}
