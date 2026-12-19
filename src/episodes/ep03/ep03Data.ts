import timeline from "../../data/ep03_timeline.json";

export type Ep03ChapterTimeline = (typeof timeline.chapters)[number];
export type Ep03TeaserTimeline = typeof timeline.teasers.teaser1;

export function getEp03Chapter(id: string): Ep03ChapterTimeline {
  const found = timeline.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Missing chapter ${id} in ep03_timeline.json`);
  }
  return found;
}

export function getEp03Teaser(id: "teaser1" | "teaser2"): Ep03TeaserTimeline {
  return timeline.teasers[id];
}

/** MapLibre coordinates for ASML's European Precision Optics Triangle (Ch04/Ch05) */
export const ASML_EUROPE_ROUTE: [number, number][] = [
  [5.402, 51.419], // Veldhoven, Netherlands (ASML HQ)
  [9.067, 48.826], // Ditzingen, Germany (TRUMPF CO2 Laser)
  [10.099, 48.785], // Oberkochen, Germany (Carl Zeiss SMT Mirrors)
];

/** MapLibre coordinates for ASML Global 747 Air-Freight Logistics Corridor (Ch05/Teaser 2) */
export const ASML_GLOBAL_LOGISTICS_ROUTE: [number, number][] = [
  [5.402, 51.419], // Veldhoven, Netherlands (ASML)
  [55.27, 25.2], // Dubai Air-Cargo Refuel Corridor
  [120.968, 24.814], // Hsinchu, Taiwan (TSMC Fab)
  [127.112, 36.992], // Pyeongtaek, South Korea (Samsung Fab)
];

/** MapLibre coordinates for US -> Europe Laser Source Supply Chain (Ch03) */
export const ASML_TRANSATLANTIC_SOURCE_ROUTE: [number, number][] = [
  [-117.161, 32.715], // San Diego, USA (Cymer EUV Source)
  [-45.0, 44.0], // North Atlantic Air Corridor
  [5.402, 51.419], // Veldhoven, Netherlands (ASML Integration)
  [10.099, 48.785], // Oberkochen, Germany (Zeiss Optics)
];
