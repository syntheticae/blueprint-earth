import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";
import type {
  BlueprintMapArc,
  BlueprintMapPin,
  StagedChartSeries,
} from "../../components/v10";
import type { PrimarySourceProofCardProps } from "../../components/v9";

/**
 * Blueprint Earth EP44 — Why 10,000-Ton Trains Have Zero Steering
 * Timeline-independent domain constants, verified physics figures (100% aligned with
 * out/ep44_script.json), media manifest paths, StagedBlueprintChart datasets,
 * Tokaido Shinkansen / High-Speed Rail corridor map dataset, primary source proof specs,
 * and timeline types.
 */

export const EP44_TITLE = "Why 10,000-Ton Trains Have Zero Steering" as const;
export const EP44_THUMB_TEXT = "WELDED SOLID" as const;

export const EP44_META = {
  episode: "ep44",
  episodeCode: "EP44",
  title: EP44_TITLE,
  thumbText: EP44_THUMB_TEXT,
  openingArchetype: "LiveFootageKineticSlam",
  thumbnailFamily: "TactileEngineeringArtifact",
  bgmTrack: "audio/bpe_workshop/bgm_bpe_anchor.mp3",
  short1BgmTrack: "audio/bpe_workshop/bgm_bpe_anchor.mp3",
  short2BgmTrack: "audio/bpe_workshop/bgm_bpe_drive.mp3",
  specimenCode: "BPE-44",
  domain: "Rail Mechanical & Infrastructure Engineering",
} as const;

export const EP44_MEDIA = {
  // Architectural & documentary daylight plates (1920x1080)
  plateCanyonCurve: "media/ep44/plate_canyon_curve.jpg",
  plateShinkansenViaduct: "media/ep44/plate_shinkansen_viaduct.jpg",
  plateCwrTracks: "media/ep44/plate_cwr_tracks.jpg",
  // Transparent RGBA border-BFS photoreal 2.5D hardware cutouts
  cutoutWheelset: "media/ep44/wheelset_cutaway_cutout.png",
  cutoutBogie: "media/ep44/bogie_damper_cutout.png",
  cutoutPandrol: "media/ep44/pandrol_rail_cutout.png",
  cutoutShinkansen: "media/ep44/shinkansen_nose_cutout.png",
  cutoutLocomotive: "media/ep44/freight_loco_cutout.png",
  // 21 Landscape Single-Pass Moving B-Roll Clips (1920x1080, loopVideo={false})
  b01: "media/ep44/broll_01.mp4",
  b02: "media/ep44/broll_02.mp4",
  b03: "media/ep44/broll_03.mp4",
  b04: "media/ep44/broll_04.mp4",
  b05: "media/ep44/broll_05.mp4",
  b06: "media/ep44/broll_06.mp4",
  b07: "media/ep44/broll_07.mp4",
  b08: "media/ep44/broll_08.mp4",
  b09: "media/ep44/broll_09.mp4",
  b10: "media/ep44/broll_10.mp4",
  b11: "media/ep44/broll_11.mp4",
  b12: "media/ep44/broll_12.mp4",
  b13: "media/ep44/broll_13.mp4",
  b14: "media/ep44/broll_14.mp4",
  b15: "media/ep44/broll_15.mp4",
  b16: "media/ep44/broll_16.mp4",
  b17: "media/ep44/broll_17.mp4",
  b18: "media/ep44/broll_18.mp4",
  b19: "media/ep44/broll_19.mp4",
  b20: "media/ep44/broll_20.mp4",
  b21: "media/ep44/broll_21.mp4",
  // 3 Vertical Clips for 9:16 Shorts (1080x1920)
  bv01: "media/ep44/broll_v01.mp4",
  bv02: "media/ep44/broll_v02.mp4",
  bv03: "media/ep44/broll_v03.mp4",
} as const;

export function ep44PosterFor(mp4Path: string): string {
  return mp4Path.replace(/\.mp4$/i, "_poster.jpg");
}

export const EP44_SFX = {
  whoosh: "audio/sfx/whoosh.wav",
  click: "audio/sfx/caliper_click.wav",
  tick: "audio/sfx/hud_tick.wav",
  thud: "audio/sfx/sub_drop.wav",
  snap: "audio/sfx/breaker_snap.wav",
  blueprint: "audio/sfx/blueprint_unfold.wav",
  shutter: "audio/sfx/shutter-modern.wav",
  ping: "audio/sfx/sonar_ping.wav",
  clank: "audio/sfx/metal_clank.wav",
  impact: "audio/sfx/seismic_impact.wav",
} as const;

/**
 * Canonical railway engineering metrics verified 1:1 against out/ep44_script.json.
 * All display labels bind numbers and SI units with NBSP (\u00A0).
 */
export const EP44_FIGURES = {
  freightMassTon: 10000,
  freightMassLabel: "10,000\u00A0t",
  wheelLoadTon: 15,
  wheelLoadLabel: "15\u00A0t",
  taperFreightRatio: "1:20",
  taperHighSpeedRatio: "1:40",
  railCantRatio: "1:40",
  lateralShiftMm: 5,
  lateralShiftLabel: "5\u00A0mm",
  curveRadiusM: 1400,
  curveRadiusLabel: "1,400\u00A0m",
  contactAreaCm2: 1.3,
  contactAreaLabel: "1.3\u00A0cm²",
  contactStressMPa: 1100,
  contactStressLabel: "1,100\u00A0MPa",
  rollingDragRail: 0.001,
  rollingDragRubber: 0.01,
  drySteelFriction: 0.3,
  wetLeafFriction: 0.04,
  huntingCritKmh: 180,
  huntingCritLabel: "180\u00A0km/h",
  shinkansenYear: 1964,
  wickensYear: 1965,
  tgvCruiseKmh: 320,
  tgvCruiseLabel: "320\u00A0km/h",
  steelRecordKmh: 574.8,
  steelRecordLabel: "574.8\u00A0km/h",
  steelRecordYear: 2007,
  oldJointSpacingM: 12,
  steelAlphaPpm: 11.5,
  tempSwingC: 50,
  expansionCmPerKm: 58,
  expansionLabel: "58\u00A0cm / km",
  rntRangeLabel: "35–40°C",
  pandrolForceKN: 20,
  pandrolForceLabel: "20\u00A0kN",
  sleeperMassKg: 300,
  sleeperMassLabel: "300\u00A0kg",
  sunKinkTempC: 55,
  sunKinkLoadTon: 100,
  maxAdhesionGradePct: 4,
  pilatusGradePct: 48,
  aeroCeilingKmh: 400,
  aeroCeilingLabel: "400\u00A0km/h",
  usFreightSharePct: 40,
} as const;

/* ==========================================================================
 * StagedBlueprintChart Datasets (calloutText strictly <= 32 chars — Check #22!)
 * ========================================================================== */

import type { BlueprintBarRow } from "../../components/v11";

/** Ch03: Contact Patch Stress & Adhesion Collapse Curve */
export const EP44_ADHESION_BAR_ITEMS: BlueprintBarRow[] = [
  { label: "DRY STEEL RAIL", value: 0.3, displayValue: "μ = 0.30", tone: "cyan", unitNote: "BASELINE HAUL" },
  { label: "SAND-BLASTED GLAZE", value: 0.22, displayValue: "μ = 0.22", tone: "brass", unitNote: "QUARTZ RESTORED" },
  { label: "RAIN-WET STEEL", value: 0.16, displayValue: "μ = 0.16", tone: "brass", unitNote: "MODERATE DROP" },
  { label: "CRUSHED LEAF PECTIN", value: 0.04, displayValue: "μ = 0.04", tone: "crimson", unitNote: "> 7× SLICKER" },
];

/** Ch04: Klingel Hunting Lateral Amplitude vs Speed (Undamped 1:20 vs Yaw-Damped 1:40) */
export const EP44_HUNTING_CHART_SERIES: StagedChartSeries[] = [
  {
    name: "UNDAMPED 1:20 BOGIE",
    color: "#D91E36",
    revealStartFrame: 4,
    points: [
      { label: "60 km/h", value: 1.5, displayValue: "1.5 mm" },
      { label: "120 km/h", value: 2.2, displayValue: "2.2 mm" },
      { label: "180 km/h", value: 4.5, displayValue: "4.5 mm" },
      { label: "240 km/h", value: 14.0, displayValue: "14 mm" },
      { label: "320 km/h", value: 26.0, displayValue: "26 mm" },
      { label: "400 km/h", value: 30.0, displayValue: "30 mm" },
    ],
  },
  {
    name: "YAW-DAMPED 1:40 SHINKANSEN",
    color: "#38BDF8",
    revealStartFrame: 22,
    points: [
      { label: "60 km/h", value: 1.0, displayValue: "1.0 mm" },
      { label: "120 km/h", value: 1.2, displayValue: "1.2 mm" },
      { label: "180 km/h", value: 1.5, displayValue: "1.5 mm" },
      { label: "240 km/h", value: 2.0, displayValue: "2.0 mm" },
      { label: "320 km/h", value: 2.8, displayValue: "2.8 mm" },
      { label: "400 km/h", value: 3.6, displayValue: "3.6 mm" },
    ],
  },
];

/** Ch05: Continuous Welded Rail Internal Compressive Load vs Rail Temperature */
export const EP44_CWR_STRESS_SERIES: StagedChartSeries[] = [
  {
    name: "LOCKED RAIL COMPRESSION (t)",
    color: "#F5C84B",
    revealStartFrame: 4,
    points: [
      { label: "35°C RNT", value: 0, displayValue: "0 t" },
      { label: "42°C", value: 32, displayValue: "32 t" },
      { label: "48°C", value: 62, displayValue: "62 t" },
      { label: "55°C", value: 96, displayValue: "96 t" },
      { label: "60°C", value: 118, displayValue: "118 t" },
    ],
  },
];

/* ==========================================================================
 * Tokaido Shinkansen Corridor BlueprintMapCanvas (all pin tags <= 22 chars!)
 * Real WGS84 lon/lat coordinates along Tokyo -> Shin-Osaka (515 km)
 * ========================================================================== */

export const EP44_SHINKANSEN_MAP_PINS: BlueprintMapPin[] = [
  {
    name: "TOKYO STATION",
    lon: 139.77,
    lat: 35.68,
    tag: "1964 LAUNCH · 0\u00A0km",
    accent: true,
    labelSide: "top",
  },
  {
    name: "SHIZUOKA / FUJI",
    lon: 138.39,
    lat: 34.97,
    tag: "1:40 CONE · 285\u00A0km/h",
    accent: false,
    labelSide: "bottom",
  },
  {
    name: "NAGOYA CORRIDOR",
    lon: 136.88,
    lat: 35.17,
    tag: "YAW-DAMPED BOGIES",
    accent: false,
    labelSide: "top",
  },
  {
    name: "SHIN-OSAKA",
    lon: 135.5,
    lat: 34.73,
    tag: "515\u00A0km · 0 FATALITIES",
    accent: true,
    labelSide: "bottom",
  },
];

export const EP44_SHINKANSEN_MAP_ARCS: BlueprintMapArc[] = [
  { from: [139.77, 35.68], to: [138.39, 34.97], accent: false },
  { from: [138.39, 34.97], to: [136.88, 35.17], label: "2,500\u00A0m MIN R", accent: false },
  { from: [136.88, 35.17], to: [135.5, 34.73], accent: false },
];

/* ==========================================================================
 * Primary Source Proof Cards (AAR/EN 13715 & FRA 49 CFR §213.119)
 * ========================================================================== */

export const EP44_PROOF_AAR_CONICITY: Omit<PrimarySourceProofCardProps, "vertical"> = {
  sourceName: "AAR M-107/M-208 · EN 13715",
  dateLabel: "RAIL PROFILE STANDARD",
  headline: "Wheelset Tread Conicity & Flange Clearance",
  quoteLines: [
    "Machined 1:20 outward tread taper pairs with 1:40 inward rail cant.",
    "A 5\u00A0mm lateral shift steers a rigid axle cleanly around a 1,400\u00A0m bend.",
    "Safety flanges stay clear of the rail gauge face on standard mainline curves.",
  ],
  highlightPhrase: "1:20 outward tread taper",
  citation: "AAR Manual of Standards M-107 / European Standard EN 13715",
  pointerLabel: "AUTOMATIC SOLID-AXLE DIFFERENTIAL",
  companionStickerSrc: EP44_MEDIA.cutoutWheelset,
  theme: "blueprint",
};

export const EP44_PROOF_FRA_CWR: Omit<PrimarySourceProofCardProps, "vertical"> = {
  sourceName: "FRA 49 CFR §213.119",
  dateLabel: "TRACK SAFETY CODE",
  headline: "Continuous Welded Rail Neutral Temperature",
  quoteLines: [
    "Unbroken kilometer ribbons are tension-locked near 35–40°C neutral temp.",
    "20\u00A0kN Pandrol clips and 300\u00A0kg sleepers trap 58\u00A0cm/km thermal expansion.",
    "Ballast shoulder loss past 55°C triggers 100\u00A0t compressive sun kinks.",
  ],
  highlightPhrase: "35–40°C neutral temp",
  citation: "US Federal Railroad Administration 49 CFR §213.119 (CWR Plans)",
  pointerLabel: "TRAPS 58\u00A0cm/km AS INTERNAL STRESS",
  companionStickerSrc: EP44_MEDIA.cutoutPandrol,
  theme: "blueprint",
};

/* ==========================================================================
 * Timeline Type Definitions (consumed by Ch01-Ch06 + Shorts + Master)
 * ========================================================================== */

export interface Ep44WordEvent extends WordTiming {}

export interface Ep44SubBeatSpec {
  id: string;
  startFrame: number;
  durationFrames: number;
}

export interface Ep44BeatSpec extends BeatSpec {
  subBeats?: Ep44SubBeatSpec[];
}

export interface Ep44ChapterData {
  id: string;
  num: number;
  title: string;
  displayTitle: string;
  subtitle: string;
  musicMood: string;
  musicVariant?: string;
  wpm: number;
  narrationFile: string;
  bgmSrc?: string;
  bgmFile?: string;
  ambienceFile?: null;
  pauseWindowsSec?: Array<[number, number]>;
  durationSec: number;
  durationFrames: number;
  masterStartSec: number;
  masterStartFrame: number;
  alignmentEngine: string;
  maxInternalSilenceSec: number;
  beats: Ep44BeatSpec[];
  words: Ep44WordEvent[];
}

export interface Ep44VerticalData {
  id: string;
  title: string;
  musicMood: string;
  wpm: number;
  narrationFile: string;
  bgmSrc?: string;
  bgmFile?: string;
  ambienceFile?: null;
  pauseWindowsSec?: Array<[number, number]>;
  durationSec: number;
  durationFrames: number;
  alignmentEngine: string;
  maxInternalSilenceSec: number;
  beats: Ep44BeatSpec[];
  words: Ep44WordEvent[];
}

export interface Ep44Timeline {
  episodeCode: string;
  pipelineVersion: string;
  bgmMode?: string;
  bgmActs?: string[];
  openingArchetype: string;
  thumbnailArchetype: string;
  thumbnailFamily?: string;
  title: string;
  fps: number;
  totalDurationSec: number;
  totalFrames: number;
  chapters: Ep44ChapterData[];
  teasers: Record<string, never>;
  shorts: {
    short1: Ep44VerticalData;
    short2: Ep44VerticalData;
  };
}

export function createEp44TimelineHelpers(timelineRaw: unknown) {
  const timeline = timelineRaw as Ep44Timeline;
  return {
    timeline,
    getEp44Chapter(id: string): Ep44ChapterData {
      const found = timeline.chapters.find((c) => c.id === id);
      if (!found) {
        throw new Error(`Unknown Ep44 chapter: ${id}`);
      }
      return found;
    },
    getEp44Short(id: "short1" | "short2"): Ep44VerticalData {
      return timeline.shorts[id];
    },
  };
}

export function buildShotGrid(totalFrames: number, count: number): number[] {
  if (count <= 1) return [0];
  const step = totalFrames / count;
  return Array.from({ length: count }, (_, idx) => (idx === 0 ? 0 : Math.round(idx * step)));
}
