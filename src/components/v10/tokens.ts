import { FONTS, EDITORIAL } from "../../design/tokens";

export const V10_COLORS = {
  paper: "#1456A6", // v11.2 bright classic architectural cyanotype blue
  paperEdge: "#0E4185",
  fillTint: "#1F6CC2",
  fillTintOpacity: 0.62,
  line: "#F8FAFD",
  lineMuted: "rgba(248, 250, 253, 0.74)",
  gridMinor: "rgba(255, 255, 255, 0.085)",
  gridMajor: "rgba(255, 255, 255, 0.19)",
  crimson: "#D92626", // stress / failure ONLY
  crimsonText: "#FF5C5C", // legacy coral-red token
  crimsonPillBg: "#D91E36", // v11.3 high-contrast Signal Crimson pill bg over cyanotype blue (zero red-on-blue vibration)
  crimsonPillText: "#FFFFFF", // crisp white text inside Signal Crimson pill badges
  crimsonGlow: "rgba(217, 38, 38, 0.30)",
  brass: "#F5C84B", // v11.2 vivid architectural drafting gold highlight on cyanotype blue
  boxBg: "rgba(11, 49, 102, 0.86)",
  deskPaper: EDITORIAL.boneWhite, // #F4F1EA — legacy World 2 drafting desk
  deskPaperEdge: "#E7E1D4",
  deskInk: EDITORIAL.paperInk, // #111318
  deskMuted: EDITORIAL.paperMuted, // #545049
  deskGrid: "rgba(20, 86, 166, 0.10)",
} as const;

export type BlueprintTone = "cyanotype" | "deep-lab" | "lit-drafting" | "obsidian-lab";

/**
 * Blueprint Earth v12.5 — Architectural Cyanotype + High-Contrast Obsidian Lab 4-Tone Blueprint Family.
 * Calibrated directly to classic cyanotype blueprints (#1456A6 / #1A67B8) plus high-contrast graphite obsidian (#121A26)
 * so frames break monotonous blue-slide rhythm while maintaining 100% firewall away from NBE cream paper:
 *  - cyanotype: classic #1456A6 -> #0E4185 architectural drafting blue (diagrams, maps, primary charts)
 *  - lit-drafting: brighter #1A67B8 -> #125096 luminous cerulean cyanotype (comparisons & reveals)
 *  - deep-lab: deeper #0F3E7E -> #0A2D60 royal blueprint (3D CAD cutaways & peak stress tension)
 *  - obsidian-lab: dark #121A26 -> #090E16 technical graphite lab with cyan blueprint hairlines (high-contrast stress/CAD/thermal reveals)
 */
export const V10_BLUEPRINT_TONES: Record<
  BlueprintTone,
  { center: string; edge: string; gridMajor: string; gridMinor: string }
> = {
  cyanotype: {
    center: "#1456A6",
    edge: "#0E4185",
    gridMajor: "rgba(255, 255, 255, 0.19)",
    gridMinor: "rgba(255, 255, 255, 0.085)",
  },
  "deep-lab": {
    center: "#0F3E7E",
    edge: "#0A2D60",
    gridMajor: "rgba(255, 255, 255, 0.16)",
    gridMinor: "rgba(255, 255, 255, 0.07)",
  },
  "lit-drafting": {
    center: "#1A67B8",
    edge: "#125096",
    gridMajor: "rgba(255, 255, 255, 0.22)",
    gridMinor: "rgba(255, 255, 255, 0.095)",
  },
  "obsidian-lab": {
    center: "#121A26",
    edge: "#090E16",
    gridMajor: "rgba(96, 178, 255, 0.16)",
    gridMinor: "rgba(96, 178, 255, 0.065)",
  },
};

export const V10_STROKE = {
  hairline: 1.5,
  standard: 2.5,
  hero: 4,
} as const;

export const V10_GRID = {
  minorPx: 24,
  majorPx: 120,
} as const;

export const V10_FONTS = {
  display: FONTS.display,
  condensed: FONTS.condensed,
  body: FONTS.body,
  mono: FONTS.mono,
} as const;

export const V10_WORLD_LIMITS = {
  maxPlateReuse: 3,
  minWorld1Ratio: 0.4,
  minWorld2Ratio: 0.15,
  maxStaticPhotoRatio: 0.3,
  maxFoleyFrames: 120,
  maxFoleyVolume: 0.16,
  minFoleyFadeFrames: 10,
} as const;
