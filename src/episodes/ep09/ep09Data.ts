import timeline from "../../data/ep09_timeline.json";
import type { BeatSpec } from "../../lib/autoBeatTimeline";

export type Ep09ChapterTimeline = (typeof timeline.chapters)[number];
export type Ep09TeaserTimeline = typeof timeline.teasers.teaser1;

export function getEp09Chapter(id: string): Ep09ChapterTimeline {
  const found = timeline.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Missing chapter ${id} in ep09_timeline.json`);
  }
  return found;
}

export function getEp09Teaser(id: "teaser1" | "teaser2"): Ep09TeaserTimeline {
  return timeline.teasers[id];
}

export function getEp09Beats(ch: { beats: BeatSpec[] }): BeatSpec[] {
  return ch.beats;
}

/**
 * Mount-once MapLibre Strait of Dover corridor (Ch02 Beat 2):
 * Folkestone / Shakespeare Cliff (UK) -> Subsea -75m Chalk Marl Midpoint -> Sangatte / Coquelles (Calais, France).
 */
export const DOVER_STRAIT_ROUTE: [number, number][] = [
  [1.158, 51.095], // Folkestone Portal (UK)
  [1.265, 51.109], // Shakespeare Cliff Subsea Dive
  [1.425, 51.055], // Northern Chalk Marl Fold
  [1.545, 51.012], // Mid-Channel -75m Subsea Corridor
  [1.748, 50.946], // Sangatte Faulted Coastal Shaft (11 Bar)
  [1.825, 50.916], // Coquelles Terminal (Calais, France)
];

export const DOVER_STRAIT_MARKERS = [
  {
    name: "FOLKESTONE (UK)",
    coords: [1.158, 51.095] as [number, number],
    role: "hub" as const,
    anchor: "bottom" as const,
    offset: [0, -1.25] as [number, number],
  },
  {
    name: "MID-CHANNEL (-75M)",
    coords: [1.505, 51.022] as [number, number],
    role: "choke" as const,
    anchor: "left" as const,
    offset: [1.35, -0.35] as [number, number],
  },
  {
    name: "SANGATTE (11 BAR)",
    coords: [1.748, 50.946] as [number, number],
    role: "choke" as const,
    anchor: "right" as const,
    offset: [-1.35, 0.35] as [number, number],
  },
  {
    name: "CALAIS (FRANCE)",
    coords: [1.825, 50.916] as [number, number],
    role: "hub" as const,
    anchor: "left" as const,
    offset: [1.3, 0.15] as [number, number],
  },
];
