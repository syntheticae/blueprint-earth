import timeline from "../../data/ep08_timeline.json";
import type { BeatSpec } from "../../lib/autoBeatTimeline";

export type Ep08ChapterTimeline = (typeof timeline.chapters)[number];
export type Ep08TeaserTimeline = typeof timeline.teasers.teaser1;

export function getEp08Chapter(id: string): Ep08ChapterTimeline {
  const found = timeline.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Missing chapter ${id} in ep08_timeline.json`);
  }
  return found;
}

export function getEp08Teaser(id: "teaser1" | "teaser2"): Ep08TeaserTimeline {
  return timeline.teasers[id];
}

export function getEp08Beats(ch: { beats: BeatSpec[] }): BeatSpec[] {
  return ch.beats;
}

/**
 * MapLibre mount-once corridor for Northern Virginia "Data Center Alley" (Loudoun County / Ashburn)
 * linked across Dominion 500 kV transmission backbones to North Anna Nuclear Generating Station (Ch05 Beat 2).
 */
export const NOVA_GRID_ROUTE: [number, number][] = [
  [-77.7905, 38.0608], // North Anna Nuclear Station (1.9 GW Baseload)
  [-77.5900, 38.4800], // Dominion 500 kV Transmission Spine
  [-77.5300, 38.7900], // Prince William High-Voltage Tie Corridor
  [-77.4875, 39.0438], // Ashburn · Loudoun County Data Center Alley (3.5+ GW)
];

export const NOVA_GRID_MARKERS = [
  {
    name: "ASHBURN · DATA CENTER ALLEY (3.5+ GW)",
    coords: [-77.4875, 39.0438] as [number, number],
    role: "choke" as const,
    anchor: "left" as const,
    offset: [1.15, -0.35] as [number, number],
  },
  {
    name: "500 KV TRANSMISSION CORRIDOR",
    coords: [-77.5300, 38.7900] as [number, number],
    role: "hub" as const,
    anchor: "left" as const,
    offset: [1.15, 0.1] as [number, number],
  },
  {
    name: "DOMINION SUBSTATION SPINE",
    coords: [-77.5900, 38.4800] as [number, number],
    role: "hub" as const,
    anchor: "right" as const,
    offset: [-1.15, 0.1] as [number, number],
  },
  {
    name: "NORTH ANNA NUCLEAR (1.9 GW)",
    coords: [-77.7905, 38.0608] as [number, number],
    role: "choke" as const,
    anchor: "left" as const,
    offset: [1.15, 0.15] as [number, number],
  },
];

/** v7.2 BlueprintUnfoldStage CAD vector schematics (16:9 & 9:16 coordinate systems) */
export const EP08_CAD_SCHEMATIC_16X9 = [
  // Primary 120 kW rack elevation + diagonal structural X-bracing + 6 GPU liquid cold-plate trays
  "M 1180 180 L 1780 180 L 1780 860 L 1180 860 Z M 1180 180 L 1780 860 M 1780 180 L 1180 860 M 1230 250 L 1730 250 M 1230 350 L 1730 350 M 1230 450 L 1730 450 M 1230 550 L 1730 550 M 1230 650 L 1730 650 M 1230 750 L 1730 750 M 1480 180 L 1480 860",
  // Twin vertical CDU liquid supply/return headers + precision reticle rings + 500kV busbar lead-in
  "M 1118 210 L 1118 830 L 1180 830 M 1842 210 L 1842 830 L 1780 830 M 1118 350 L 1180 350 M 1780 550 L 1842 550 M 1480 112 L 1480 180 M 96 780 L 1118 780 M 1480 460 A 60 60 0 1 0 1480 580 A 60 60 0 1 0 1480 460",
];

export const EP08_CAD_SCHEMATIC_9X16_LIQUID = [
  // Vertical 120 kW liquid-cooled AI rack elevation with diagonal truss bracing + 6 GPU trays (respecting SAFE_9X16 <= 905px)
  "M 140 590 L 820 590 L 820 1310 L 140 1310 Z M 140 590 L 820 1310 M 820 590 L 140 1310 M 190 695 L 770 695 M 190 820 L 770 820 M 190 945 L 770 945 M 190 1070 L 770 1070 M 190 1195 L 770 1195 M 480 590 L 480 1310",
  // Twin vertical CDU supply/return risers + central manifold target reticle
  "M 96 635 L 96 1270 L 140 1270 M 864 635 L 864 1270 L 820 1270 M 96 820 L 140 820 M 820 1070 L 864 1070 M 480 520 L 480 590 M 480 885 A 65 65 0 1 0 480 1015 A 65 65 0 1 0 480 885",
];

export const EP08_CAD_SCHEMATIC_9X16_GRID = [
  // Vertical 500kV substation transmission tower + sine-wave grid shock schematic
  "M 500 560 L 320 1300 L 680 1300 Z M 240 760 L 760 760 M 200 940 L 800 940 M 350 1120 L 650 1120",
  // Step-down high-voltage pulse waveform
  "M 96 1220 L 290 1220 L 330 1040 L 420 1040 L 455 1260 L 560 1260 L 595 1030 L 720 1030 L 760 1220 L 910 1220",
];
