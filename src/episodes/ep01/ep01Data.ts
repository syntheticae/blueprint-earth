import timeline from "../../data/ep01_timeline.json";
import type { MapMarker, MapRoute } from "../../components/WorldVectorMap";

export type ChapterTimeline = (typeof timeline.chapters)[number];
export type TeaserTimeline = typeof timeline.teasers.teaser1;

export function getEp01Chapter(id: string): ChapterTimeline {
  const found = timeline.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Missing chapter ${id} in ep01_timeline.json`);
  }
  return found;
}

export function getEp01Teaser(id: "teaser1" | "teaser2"): TeaserTimeline {
  return timeline.teasers[id];
}

export const GLOBAL_CABLE_ROUTES: MapRoute[] = [
  {
    id: "transatlantic_north",
    coords: [
      [-74.0, 40.7],
      [-45.0, 48.0],
      [-5.5, 50.1],
    ],
    color: "#38BDF8",
    width: 3.4,
  },
  {
    id: "transatlantic_south",
    coords: [
      [-75.9, 36.8],
      [-32.0, 38.5],
      [-9.1, 38.7],
    ],
    color: "#7DD3FC",
    width: 2.6,
  },
  {
    id: "europe_asia_suez",
    coords: [
      [-5.5, 50.1],
      [-5.6, 36.0],
      [5.3, 43.3],
      [32.5, 30.0],
      [43.4, 12.6],
      [72.8, 19.0],
      [103.8, 1.3],
      [120.8, 21.8],
      [139.7, 35.7],
    ],
    color: "#F59E0B",
    width: 3.6,
  },
  {
    id: "transpacific_north",
    coords: [
      [139.7, 35.7],
      [175.0, 42.0],
      [-155.0, 42.5],
      [-124.0, 45.5],
    ],
    color: "#38BDF8",
    width: 3.2,
  },
  {
    id: "transpacific_south",
    coords: [
      [151.2, -33.8],
      [-170.0, -10.0],
      [-118.4, 33.9],
    ],
    color: "#38BDF8",
    width: 2.5,
  },
  {
    id: "africa_west",
    coords: [
      [-9.1, 38.7],
      [-17.4, 14.7],
      [3.4, 6.4],
      [18.4, -33.9],
    ],
    color: "#10B981",
    width: 2.5,
  },
  {
    id: "americas_link",
    coords: [
      [-80.1, 25.8],
      [-60.0, 10.0],
      [-38.5, -3.7],
      [-43.2, -22.9],
    ],
    color: "#10B981",
    width: 2.5,
  },
];

export const GLOBAL_HUB_MARKERS: MapMarker[] = [
  { id: "nyc", lon: -74.0, lat: 40.7, label: "NEW YORK", color: "#38BDF8" },
  { id: "cornwall", lon: -5.5, lat: 50.1, label: "CORNWALL UK", color: "#38BDF8" },
  { id: "suez", lon: 32.5, lat: 30.0, label: "SUEZ CORRIDOR", color: "#EF4444", alert: true },
  { id: "sg", lon: 103.8, lat: 1.3, label: "SINGAPORE", color: "#F59E0B" },
  { id: "luzon", lon: 120.8, lat: 21.8, label: "LUZON STRAIT", color: "#EF4444", alert: true },
  { id: "tokyo", lon: 139.7, lat: 35.7, label: "TOKYO", color: "#38BDF8" },
];

export const CABLE_LAYERS = [
  { idx: "01", name: "POLYETHYLENE JACKET", spec: "Abrasion & seawater outer shield", color: "#38BDF8" },
  { idx: "02", name: "GALVANIZED STEEL ARMOR", spec: "High-tensile wires (stripped >2km)", color: "#94A3B8" },
  { idx: "03", name: "POLYCARBONATE INSULATION", spec: "Prevents 15kV high-voltage leakage", color: "#7DD3FC" },
  { idx: "04", name: "COPPER POWER VAULT", spec: "Carries 10–15kV DC + resists 800 ATM", color: "#F59E0B" },
  { idx: "05", name: "WATERPROOF GEL TUBE", spec: "Blocks saltwater migration on breach", color: "#0EA5E9" },
  { idx: "06", name: "SILICA GLASS FIBERS", spec: "Hair-thin cores moving 250+ Tbps", color: "#E0F2FE" },
];
