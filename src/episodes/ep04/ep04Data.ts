import timeline from "../../data/ep04_timeline.json";
import type { BeatSpec } from "../../lib/autoBeatTimeline";

export type Ep04ChapterRecord = (typeof timeline.chapters)[number] & {
  beats: BeatSpec[];
};
export type Ep04TeaserRecord = (typeof timeline.teasers)["teaser1"] & {
  beats: BeatSpec[];
};

export function getEp04Chapter(id: string): Ep04ChapterRecord {
  const found = timeline.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown EP04 chapter: ${id}`);
  }
  return found as Ep04ChapterRecord;
}

export function getEp04Teaser(id: "teaser1" | "teaser2"): Ep04TeaserRecord {
  return timeline.teasers[id] as Ep04TeaserRecord;
}

/** 37-hour non-stop global stealth sortie corridor: Whiteman AFB Missouri -> North Atlantic -> Azores -> Europe/Mediterranean */
export const STEALTH_GLOBAL_SORTIE_ROUTE: [number, number][] = [
  [-93.547, 38.730], // Whiteman AFB, Missouri
  [-62.0, 44.5],     // North Atlantic Tanker Track
  [-27.1, 38.7],     // Lajes / Azores Mid-Atlantic
  [-5.35, 36.14],    // Strait of Gibraltar
  [18.5, 35.8],      // Central Mediterranean Corridor
];

/** Overlapping air-defense corridor penetrated via 10x fourth-root RCS range shrinkage */
export const SAM_CORRIDOR_ROUTE: [number, number][] = [
  [12.5, 45.2],   // Entry Holding Point
  [21.4, 47.6],   // Northern Radar Gap
  [29.8, 49.4],   // S-Band / VHF Node Gap
  [38.6, 51.2],   // Deep Interior Corridor
];
