import timeline from "../../data/ep05_timeline.json";
import type { BeatSpec } from "../../lib/autoBeatTimeline";

export type Ep05ChapterTimeline = (typeof timeline.chapters)[number];
export type Ep05TeaserTimeline = typeof timeline.teasers.teaser1;

export function getEp05Chapter(id: string): Ep05ChapterTimeline {
  const found = timeline.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Missing chapter ${id} in ep05_timeline.json`);
  }
  return found;
}

export function getEp05Teaser(id: "teaser1" | "teaser2"): Ep05TeaserTimeline {
  return timeline.teasers[id];
}

export function getEp05Beats(ch: { beats: BeatSpec[] }): BeatSpec[] {
  return ch.beats;
}

/** MapLibre coordinates for US Pulsed-Power & Global Fusion Engineering Corridor (Ch03 Beat 5) */
export const FUSION_PULSED_CORRIDOR: [number, number][] = [
  [-106.54, 35.05], // Albuquerque, New Mexico (Sandia Z Pulsed Power Facility)
  [-121.71, 37.69], // Livermore, California (LLNL NIF Inertial Fusion)
  [-122.2, 47.98], // Everett, Washington (Pulsed Magnetic Fusion Hub)
  [5.77, 43.7], // Cadarache, France (ITER Steady-State Tokamak Benchmark)
];

export const FUSION_CORRIDOR_MARKERS = [
  { name: "ALBUQUERQUE · SANDIA Z", coords: [-106.54, 35.05] as [number, number], role: "choke" as const, anchor: "top-left" as const, offset: [0.9, 0.9] as [number, number] },
  { name: "LIVERMORE · NIF", coords: [-121.71, 37.69] as [number, number], role: "hub" as const, anchor: "right" as const, offset: [-1.1, 0.2] as [number, number] },
  { name: "EVERETT · PULSED", coords: [-122.2, 47.98] as [number, number], role: "hub" as const, anchor: "bottom" as const, offset: [0, -1.1] as [number, number] },
  { name: "CADARACHE · ITER", coords: [5.77, 43.7] as [number, number], role: "hub" as const, anchor: "bottom" as const, offset: [0, -1.1] as [number, number] },
];
