import timeline from "../../data/ep06_timeline.json";
import type { BeatSpec } from "../../lib/autoBeatTimeline";

export type Ep06ChapterTimeline = (typeof timeline.chapters)[number];
export type Ep06TeaserTimeline = typeof timeline.teasers.teaser1;

export function getEp06Chapter(id: string): Ep06ChapterTimeline {
  const found = timeline.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Missing chapter ${id} in ep06_timeline.json`);
  }
  return found;
}

export function getEp06Teaser(id: "teaser1" | "teaser2"): Ep06TeaserTimeline {
  return timeline.teasers[id];
}

export function getEp06Beats(ch: { beats: BeatSpec[] }): BeatSpec[] {
  return ch.beats;
}

/** MapLibre coordinates for North Sea Draupner E Platform (Jan 1, 1995) Storm Sector (Ch01 Beat 5) */
export const DRAUPNER_NORTH_SEA_ROUTE: [number, number][] = [
  [-2.09, 57.15], // Aberdeen, Scotland (North Sea Marine Hub)
  [2.47, 58.19], // Draupner E Platform (58°11'19"N, 2°28'00"E — Jan 1, 1995 25.6m Rogue Wave)
  [3.21, 56.55], // Ekofisk Complex (Southern Norwegian Sector)
  [5.73, 58.97], // Stavanger, Norway (Offshore Operations Control)
];

export const DRAUPNER_NORTH_SEA_MARKERS = [
  {
    name: "DRAUPNER E · 25.6M WAVE (1995)",
    coords: [2.47, 58.19] as [number, number],
    role: "choke" as const,
    anchor: "bottom-right" as const,
    offset: [-0.8, -1.25] as [number, number],
  },
  {
    name: "ABERDEEN",
    coords: [-2.09, 57.15] as [number, number],
    role: "hub" as const,
    anchor: "right" as const,
    offset: [-1.1, 0] as [number, number],
  },
  {
    name: "EKOFISK SECTOR",
    coords: [3.21, 56.55] as [number, number],
    role: "hub" as const,
    anchor: "top" as const,
    offset: [0, 1.25] as [number, number],
  },
  {
    name: "STAVANGER · NORWAY",
    coords: [5.73, 58.97] as [number, number],
    role: "hub" as const,
    anchor: "left" as const,
    offset: [1.3, 0.2] as [number, number],
  },
];
