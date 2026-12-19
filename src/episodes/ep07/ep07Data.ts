import timeline from "../../data/ep07_timeline.json";
import type { BeatSpec } from "../../lib/autoBeatTimeline";

export type Ep07ChapterTimeline = (typeof timeline.chapters)[number];
export type Ep07TeaserTimeline = typeof timeline.teasers.teaser1;

export function getEp07Chapter(id: string): Ep07ChapterTimeline {
  const found = timeline.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Missing chapter ${id} in ep07_timeline.json`);
  }
  return found;
}

export function getEp07Teaser(id: "teaser1" | "teaser2"): Ep07TeaserTimeline {
  return timeline.teasers[id];
}

export function getEp07Beats(ch: { beats: BeatSpec[] }): BeatSpec[] {
  return ch.beats;
}

/** MapLibre coordinates for Jeddah Red Sea Coastline & Obhur Creek 1,000m Tower Site (Ch01 Beat 5) */
export const JEDDAH_RED_SEA_ROUTE: [number, number][] = [
  [39.1728, 21.4858], // Jeddah Seaport & Historic Corniche
  [39.1460, 21.6796], // King Abdulaziz Int'l Hub
  [39.0829, 21.7341], // Jeddah Tower 1,000m Site (Obhur Creek, 21°44'03"N, 39°04'58"E)
  [38.7800, 21.8400], // Red Sea Coastal Wind Corridor
];

export const JEDDAH_RED_SEA_MARKERS = [
  {
    name: "JEDDAH TOWER · 1,000M SITE",
    coords: [39.0829, 21.7341] as [number, number],
    role: "choke" as const,
    anchor: "bottom-left" as const,
    offset: [1.1, -1.1] as [number, number],
  },
  {
    name: "JEDDAH SEAPORT",
    coords: [39.1728, 21.4858] as [number, number],
    role: "hub" as const,
    anchor: "left" as const,
    offset: [1.2, 0.2] as [number, number],
  },
  {
    name: "KING ABDULAZIZ HUB",
    coords: [39.1460, 21.6796] as [number, number],
    role: "hub" as const,
    anchor: "left" as const,
    offset: [1.2, 0.35] as [number, number],
  },
  {
    name: "RED SEA WIND CORRIDOR",
    coords: [38.7800, 21.8400] as [number, number],
    role: "hub" as const,
    anchor: "bottom" as const,
    offset: [0, -1.2] as [number, number],
  },
];
