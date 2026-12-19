import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";

const { fontFamily: displayFont } = loadSpaceGrotesk("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});
const { fontFamily: monoFont } = loadJetBrainsMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});
const { fontFamily: condensedFont } = loadOswald("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});
const { fontFamily: serifFont } = loadPlayfair("normal", {
  weights: ["700", "900"],
  subsets: ["latin"],
});

export const FONTS = {
  display: displayFont,
  body: bodyFont,
  mono: monoFont,
  condensed: condensedFont,
  serif: serifFont,
} as const;

/** Strict v3 Editorial Palette — Max 1 base ink + 1 restrained accent per scene/thumbnail */
export const EDITORIAL = {
  // World A — Tactile Archival Print & Engineer's Desk (Official Channel Brand DNA)
  paperWarm: "#F2EDE4",
  blueprintNavy: "#0E2A4D",
  paperInk: "#111318",
  paperMuted: "#545049",
  paperRule: "rgba(17, 19, 24, 0.22)",
  markerAmber: "rgba(229, 198, 99, 0.72)",
  markerCrimson: "rgba(200, 30, 30, 0.22)",

  // World B — Moody Desaturated Deep-Ocean Cinema
  obsidian: "#090D14",
  boneWhite: "#F4F1EA",
  mutedStone: "#A8A49B",

  // Single Restrained Editorial Accents (pick ONE per scene/thumbnail — NEVER neon circus!)
  signalCrimson: "#C81E1E",
  /** High-contrast crimson strictly for small mono/eyebrow text on #090D14 dark obsidian (~5.4:1 contrast) */
  crimsonText: "#EB4A4A",
  collageRed: "#D91E36",
  oxidizedBrass: "#C89B54",
  steelBlue: "#64829E",
} as const;

export const BP_COLORS = {
  bg: "#0B1220",
  bgDeep: "#060B15",
  bgOcean: "#071426",
  landFill: "#132238",
  landStroke: "rgba(56, 189, 248, 0.34)",
  gridMajor: "rgba(56, 189, 248, 0.13)",
  gridMinor: "rgba(56, 189, 248, 0.045)",
  cyan: "#38BDF8",
  cyanSoft: "#7DD3FC",
  cyanGlow: "rgba(56, 189, 248, 0.32)",
  amber: "#F59E0B",
  amberSoft: "#FCD34D",
  crimson: "#EF4444",
  crimsonSoft: "#FCA5A5",
  emerald: "#10B981",
  ink: "#F8FAFC",
  slate: "#94A3B8",
  panel: "rgba(11, 18, 32, 0.88)",
  panelLight: "rgba(19, 34, 56, 0.78)",
  panelBorder: "rgba(56, 189, 248, 0.34)",
} as const;

export const SAFE_16X9 = {
  top: 56,
  bottom: 92,
  left: 72,
  right: 72,
  width: 1920,
  height: 1080,
} as const;

export const SAFE_9X16 = {
  top: 255,
  bottom: 430,
  left: 68,
  right: 175,
  cardWidth: 837,
  width: 1080,
  height: 1920,
} as const;
