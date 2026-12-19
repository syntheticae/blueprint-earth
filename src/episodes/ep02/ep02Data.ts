import timeline from "../../data/ep02_timeline.json";
import type { MapFlyoverMarker } from "../../components/MapLibreCableFlyover";

export type Ep02ChapterTimeline = (typeof timeline.chapters)[number];
export type Ep02TeaserTimeline = typeof timeline.teasers.teaser1;

export function getEp02Chapter(id: string): Ep02ChapterTimeline {
  const found = timeline.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Missing chapter ${id} in ep02_timeline.json`);
  }
  return found;
}

export function getEp02Teaser(id: "teaser1" | "teaser2"): Ep02TeaserTimeline {
  return timeline.teasers[id];
}

/** Real geographic waypoints across the 82km Panama Canal Isthmus (Atlantic -> Pacific) */
export const PANAMA_CANAL_WAYPOINTS: [number, number][] = [
  [-79.92, 9.38], // Colon / Atlantic Entrance
  [-79.92, 9.27], // Gatun / Agua Clara Locks
  [-79.82, 9.15], // Gatun Lake (+26m)
  [-79.66, 9.05], // Culebra Cut (Continental Divide)
  [-79.60, 8.99], // Miraflores / Cocoli Locks
  [-79.55, 8.91], // Panama City / Pacific Entrance
];

/** Non-colliding MapLibre label anchors & offsets along the tight NW->SE Panama corridor */
export const PANAMA_CANAL_MARKERS: MapFlyoverMarker[] = [
  { name: "COLON (ATLANTIC)", coords: [-79.92, 9.38], role: "hub", anchor: "bottom", offset: [0, -1.2] },
  { name: "GATUN LOCKS (+26M)", coords: [-79.92, 9.27], role: "choke", anchor: "right", offset: [-1.4, 0.2] },
  { name: "CULEBRA CUT", coords: [-79.66, 9.05], role: "choke", anchor: "left", offset: [1.3, -0.3] },
  { name: "PANAMA CITY (PACIFIC)", coords: [-79.55, 8.91], role: "hub", anchor: "top", offset: [0, 1.3] },
];

/** Dense 15-waypoint maritime-only offshore route curving smoothly around Cape Horn (New York -> San Francisco) */
export const CAPE_HORN_DETOUR_WAYPOINTS: [number, number][] = [
  [-74.0, 40.7],   // New York Harbor
  [-65.0, 31.5],   // Sargasso Sea offshore
  [-54.0, 19.0],   // East of Lesser Antilles
  [-42.0, 6.5],    // Mid-Equatorial Atlantic offshore
  [-32.5, -5.5],   // Offshore Cape Sao Roque / Recife
  [-36.5, -18.5],  // Offshore Bahia / Brazil
  [-45.0, -31.5],  // Offshore Rio Grande do Sul
  [-56.5, -43.5],  // Offshore Argentine Shelf
  [-63.0, -54.8],  // East of Tierra del Fuego
  [-67.2, -57.2],  // Cape Horn Open Passage (offshore!)
  [-76.5, -49.5],  // Offshore Southern Chile
  [-76.0, -31.0],  // Offshore Valparaiso
  [-82.5, -11.5],  // Offshore Peru / Humboldt Current
  [-94.5, 8.5],    // Eastern Tropical Pacific offshore
  [-113.5, 22.0],  // Offshore Baja California
  [-122.4, 37.7],  // San Francisco Golden Gate
];

export const CAPE_HORN_MARKERS: MapFlyoverMarker[] = [
  { name: "NEW YORK", coords: [-74.0, 40.7], role: "hub", anchor: "left", offset: [1.1, 0] },
  { name: "PANAMA SHORTCUT", coords: [-79.75, 9.12], role: "choke", anchor: "right", offset: [-1.2, -0.2] },
  { name: "CAPE HORN (21,000 KM)", coords: [-67.2, -57.2], role: "choke", anchor: "top", offset: [0, 1.2] },
  { name: "SAN FRANCISCO", coords: [-122.4, 37.7], role: "hub", anchor: "right", offset: [-1.2, 0] },
];
