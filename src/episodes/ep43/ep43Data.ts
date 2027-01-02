import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";
import type {
  BlueprintMapArc,
  BlueprintMapPin,
  StagedChartSeries,
} from "../../components/v10";
import type { PrimarySourceProofCardProps } from "../../components/v9";

/**
 * Blueprint Earth EP43 — How 200m Tower Cranes Build Themselves
 * Timeline-independent domain constants, verified physics figures (100% aligned with
 * out/ep43_script.json), media manifest paths, StagedBlueprintChart datasets,
 * NYC Midtown Wind Corridor map dataset, primary source proof specs, and timeline types.
 */

export const EP43_TITLE = "How 200m Tower Cranes Build Themselves" as const;
export const EP43_THUMB_TEXT = "UNBOLTED MID-AIR" as const;

export const EP43_META = {
  episode: "ep43",
  episodeCode: "EP43",
  title: EP43_TITLE,
  thumbText: EP43_THUMB_TEXT,
  openingArchetype: "BlueprintUnfoldStage",
  thumbnailFamily: "MonumentalScaleContrast",
  bgmTrack: "audio/bpe_workshop/bgm_bpe_resolve.mp3",
  short1BgmTrack: "audio/bpe_workshop/bgm_bpe_resolve.mp3",
  short2BgmTrack: "audio/bpe_workshop/bgm_bpe_anchor.mp3",
  specimenCode: "BPE-43",
  domain: "Structural & Heavy Machinery Engineering",
} as const;

export const EP43_MEDIA = {
  // Architectural & documentary key plates (1920x1080)
  plateCraneSkyline: "media/ep43/plate_01_crane_skyline.jpg",
  plateOne57Storm: "media/ep43/plate_02_one57_storm.jpg",
  plateRooftopDerrick: "media/ep43/plate_03_rooftop_derrick.jpg",
  // Transparent RGBA photoreal 2.5D hardware cutouts
  cutoutClimbingCollar: "media/ep43/cutout_climbing_collar.png",
  cutoutSlewingRing: "media/ep43/cutout_slewing_ring.png",
  cutoutCounterjibBallast: "media/ep43/cutout_counterjib_ballast.png",
  cutoutMastSection: "media/ep43/cutout_mast_section.png",
  cutoutHookBlock: "media/ep43/cutout_hook_block.png",
  // 21 Landscape Single-Pass Moving B-Roll Clips (1920x1080, loopVideo={false})
  b01: "media/ep43/broll_01.mp4",
  b02: "media/ep43/broll_02.mp4",
  b03: "media/ep43/broll_03.mp4",
  b04: "media/ep43/broll_04.mp4",
  b05: "media/ep43/broll_05.mp4",
  b06: "media/ep43/broll_06.mp4",
  b07: "media/ep43/broll_07.mp4",
  b08: "media/ep43/broll_08.mp4",
  b09: "media/ep43/broll_09.mp4",
  b10: "media/ep43/broll_10.mp4",
  b11: "media/ep43/broll_11.mp4",
  b12: "media/ep43/broll_12.mp4",
  b13: "media/ep43/broll_13.mp4",
  b14: "media/ep43/broll_14.mp4",
  b15: "media/ep43/broll_15.mp4",
  b16: "media/ep43/broll_16.mp4",
  b17: "media/ep43/broll_17.mp4",
  b18: "media/ep43/broll_18.mp4",
  b19: "media/ep43/broll_19.mp4",
  b20: "media/ep43/broll_20.mp4",
  b21: "media/ep43/broll_21.mp4",
  // 3 Native Portrait Clips for 9:16 Shorts (1080x1920)
  b22v: "media/ep43/broll_22_v.mp4",
  b23v: "media/ep43/broll_23_v.mp4",
  b24v: "media/ep43/broll_24_v.mp4",
} as const;

export function ep43PosterFor(mp4Path: string): string {
  return mp4Path.replace(/\.mp4$/i, "_poster.jpg");
}

export const EP43_SFX = {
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
 * Canonical engineering metrics verified 1:1 against out/ep43_script.json.
 * All display labels bind numeric values and SI units with NBSP (\u00A0).
 */
export const EP43_FIGURES = {
  craneUpperMassTon: 80,
  craneUpperMassLabel: "80\u00A0t",
  cargoHeliMaxTon: 20,
  cargoHeliMaxLabel: "20\u00A0t",
  streetCraneCeilingM: 100,
  streetCraneCeilingLabel: "100\u00A0m",
  towerHeightM: 200,
  towerHeightLabel: "200\u00A0m",
  mastWidthM: 2,
  mastWidthLabel: "2\u00A0m",
  jibLengthM: 70,
  jibLengthLabel: "70\u00A0m",
  baseOverturningTorqueMNm: 10,
  baseOverturningTorqueLabel: "10+\u00A0MN·m",
  footingSideM: 8,
  footingDepthM: 2.5,
  footingDimsLabel: "8×8×2.5\u00A0m",
  footingVolumeM3: 160,
  footingVolumeLabel: "160\u00A0m³",
  footingMassTon: 400,
  footingMassLabel: "400\u00A0t",
  counterweightTon: 20,
  counterweightLabel: "20\u00A0t",
  preloadMomentMNm: -1.5,
  preloadMomentLabel: "−1.5\u00A0MN·m",
  fullLiftMomentMNm: 3.0,
  fullLiftMomentLabel: "3.0\u00A0MN·m",
  balancedSwingRangeLabel: "±1.5\u00A0MN·m",
  freeStandingLimitM: 60,
  freeStandingLimitLabel: "60\u00A0m",
  tieInSpacingM: 40,
  tieInSpacingLabel: "40\u00A0m",
  balanceBlockTon: 4,
  balanceBlockLabel: "4\u00A0t",
  balanceRadiusM: 38,
  balanceRadiusLabel: "38\u00A0m",
  balanceMomentMNm: 1.5,
  cornerPinsRemoved: 4,
  taperedPinsLocked: 8,
  hydraulicPressureBar: 300,
  hydraulicPressureLabel: "300\u00A0bar",
  ramDiameterCm: 20,
  ramDiameterLabel: "20\u00A0cm",
  ramThrustTon: 96,
  ramThrustLabel: "96\u00A0t",
  jackLiftStepM: 3.5,
  jackLiftStepLabel: "3.5\u00A0m",
  afternoonCycles: 5,
  afternoonClimbExactM: 17.5,
  afternoonClimbLabel: "17.5\u00A0m (~18\u00A0m)",
  slewingRingDiameterM: 2,
  slewingRingDiameterLabel: "2\u00A0m",
  hurricaneWindKmh: 150,
  hurricaneWindLabel: "150\u00A0km/h",
  freeSlewTorqueReductionPct: 75,
  freeSlewTorqueDropLabel: "−75%",
  one57Floors: 74,
  one57HeightM: 300,
  one57HeightLabel: "300\u00A0m",
  one57Date: "OCT 29, 2012",
  internalTrunkM: 25,
  internalTrunkLabel: "25\u00A0m",
  recoveryDerrickTon: 15,
  recoveryDerrickLabel: "15\u00A0t",
  portableHoistTon: 2,
  portableHoistLabel: "2\u00A0t",
  tunedMassDamperTon: 800,
  tunedMassDamperLabel: "800\u00A0t",
} as const;

export interface Ep43ChartDataset {
  title: string;
  subtitle: string;
  maxValue: number;
  calloutText: string;
  calloutFrame: number;
  series: StagedChartSeries[];
}

/**
 * StagedBlueprintChart Dataset 1: Hurricane Wind Force Square Law (F ∝ v²).
 * calloutText = 28 chars (strictly <= 32c v12.6 guard).
 */
export const EP43_WIND_FORCE_CHART: Ep43ChartDataset = {
  title: "WIND FORCE SQUARE LAW: LOCKED BRAKE vs FREE-SLEW (%)",
  subtitle: "F ∝ v² QUADRUPLES FORCE ON DOUBLED GUSTS · FREE-SLEW CUTS LOAD 75%",
  maxValue: 100,
  calloutText: "FREE-SLEW CUTS WIND LOAD 75%",
  calloutFrame: 34,
  series: [
    {
      name: "LOCKED BRAKE BROADSIDE (%)",
      color: "#D91E36",
      revealStartFrame: 3,
      revealDurationFrames: 40,
      points: [
        { label: "50\u00A0km/h", value: 11, displayValue: "11%" },
        { label: "75\u00A0km/h", value: 25, displayValue: "25%" },
        { label: "100\u00A0km/h", value: 44, displayValue: "44%" },
        { label: "150\u00A0km/h", value: 100, displayValue: "100%" },
      ],
    },
    {
      name: "FREE-SLEW WEATHERVANE (%)",
      color: "#38BDF8",
      revealStartFrame: 12,
      revealDurationFrames: 40,
      points: [
        { label: "50\u00A0km/h", value: 3, displayValue: "3%" },
        { label: "75\u00A0km/h", value: 6, displayValue: "6%" },
        { label: "100\u00A0km/h", value: 11, displayValue: "11%" },
        { label: "150\u00A0km/h", value: 25, displayValue: "25%" },
      ],
    },
  ],
};

/**
 * StagedBlueprintChart Dataset 2: Counterweight Backward Pre-Load Moment Reduction.
 * Plots absolute bending load |M| (MN·m) as lift swings 0 -> 3.0 MN·m so
 * pre-load visibly sweeps −1.5 -> 0.0 -> +1.5 MN·m (half peak stress vs 0 -> +3.0 MN·m).
 * calloutText = 27 chars (strictly <= 32c v12.6 guard).
 */
export const EP43_PRELOAD_MOMENT_CHART: Ep43ChartDataset = {
  title: "PEAK MAST BENDING LOAD |M|: ZERO-BALANCE vs PRE-LOAD (MN·m)",
  subtitle: "20\u00A0t BALLAST SWINGS −1.5 -> +1.5\u00A0MN·m vs 0 -> +3.0\u00A0MN·m",
  maxValue: 3.5,
  calloutText: "PEAK MAST STRESS CUT BY 50%",
  calloutFrame: 34,
  series: [
    {
      name: "NAIVE ZERO-BALANCE |M|",
      color: "#D91E36",
      revealStartFrame: 3,
      revealDurationFrames: 40,
      points: [
        { label: "EMPTY", value: 0.05, displayValue: "0.0\u00A0MN·m" },
        { label: "50% LIFT", value: 1.5, displayValue: "+1.5\u00A0MN·m" },
        { label: "75% LIFT", value: 2.25, displayValue: "+2.3\u00A0MN·m" },
        { label: "FULL LIFT", value: 3.0, displayValue: "+3.0\u00A0MN·m" },
      ],
    },
    {
      name: "20\u00A0t COUNTER-PRELOAD |M|",
      color: "#38BDF8",
      revealStartFrame: 12,
      revealDurationFrames: 40,
      points: [
        { label: "EMPTY", value: 1.5, displayValue: "−1.5\u00A0MN·m" },
        { label: "50% LIFT", value: 0.05, displayValue: "0.0\u00A0MN·m" },
        { label: "75% LIFT", value: 0.75, displayValue: "+0.8\u00A0MN·m" },
        { label: "FULL LIFT", value: 1.5, displayValue: "+1.5\u00A0MN·m" },
      ],
    },
  ],
};

export interface Ep43MapDataset {
  eyebrow: string;
  title: string;
  center: [number, number];
  scale: number;
  pins: BlueprintMapPin[];
  arcs: BlueprintMapArc[];
}

/**
 * BlueprintMapCanvas NYC Midtown High-Rise Corridor Map Dataset.
 * Calibrated with d3-geo Natural Earth projection so all 4 pins maintain >= 20%
 * canvas separation with zero label collision AND every pin tag is <= 22 chars.
 */
export const EP43_NYC_MIDTOWN_MAP: Ep43MapDataset = {
  eyebrow: "OCT 29, 2012 · HURRICANE SANDY · 74-FLOOR URBAN ENVELOPE",
  title: "MANHATTAN MIDTOWN HIGH-RISE WIND CORRIDOR",
  center: [-73.85, 40.7],
  scale: 11500,
  pins: [
    {
      name: "HUDSON YARDS",
      lon: -76.05,
      lat: 40.78,
      tag: "WEST WIND FUNNEL",
      accent: false,
      labelSide: "left",
      revealFrame: 4,
    },
    {
      name: "ONE57 · 57TH ST",
      lon: -73.98,
      lat: 41.78,
      tag: "OCT 2012 · 300\u00A0m FLIP",
      accent: true,
      labelSide: "right",
      revealFrame: 12,
    },
    {
      name: "MIDTOWN CORE",
      lon: -73.98,
      lat: 39.62,
      tag: "NO FREE-SLEW CIRCLE",
      accent: false,
      labelSide: "left",
      revealFrame: 20,
    },
    {
      name: "EAST RIVER CHANNEL",
      lon: -71.35,
      lat: 40.78,
      tag: "150\u00A0km/h SANDY GUSTS",
      accent: false,
      labelSide: "right",
      revealFrame: 28,
    },
  ],
  arcs: [
    {
      from: [-71.35, 40.78],
      to: [-73.98, 41.78],
      label: "150\u00A0km/h SANDY GUSTS",
      startFrame: 14,
      durationFrames: 34,
      accent: true,
    },
    {
      from: [-76.05, 40.78],
      to: [-73.98, 39.62],
      label: "CANYON WIND FUNNEL",
      startFrame: 24,
      durationFrames: 34,
      accent: false,
    },
  ],
};

/**
 * PrimarySourceProofCard datasets for Chapter 04 & Chapter 06 evidence beats.
 */
export const EP43_PROOF_CARDS: {
  en14439Wind: PrimarySourceProofCardProps;
  one57Sandy: PrimarySourceProofCardProps;
} = {
  en14439Wind: {
    theme: "blueprint",
    sourceName: "EN 14439 & FEM 1.001 · TOWER CRANE WIND STANDARDS",
    dateLabel: "STRUCTURAL WIND CODE · OUT-OF-SERVICE PROTOCOL",
    headline: "FREE-SLEW WEATHERVANING CUTS STORM TORQUE 75%",
    citation: "EN 14439 / FEM 1.001 (Top-Slewing Crane Out-of-Service Wind Action & Cross-Roller Load Path)",
    quoteLines: [
      "Wind drag scales with speed squared (F ∝ v²): doubling gust speed quadruples force.",
      "Clamping slewing brakes in 150\u00A0km/h winds turns a 70\u00A0m boom into a rigid sail.",
      "Releasing brakes lets the boom weathervane downwind, cutting lateral torque ~75%.",
    ],
    highlightPhrase: "cutting lateral torque ~75%",
    companionStickerSrc: EP43_MEDIA.cutoutSlewingRing,
    pointerLabel: "2\u00A0m CROSS-ROLLER RING",
  },
  one57Sandy: {
    theme: "blueprint",
    sourceName: "NYC DOB & OSHA ENGINEERING REPORT · ONE57 TOWER",
    dateLabel: "OCT 29, 2012 · HURRICANE SANDY · WEST 57TH ST",
    headline: "74-FLOOR LUFFING CRANE FLIPPED OVER COUNTERWEIGHT",
    citation: "One57 Supertall Construction Site (74 Floors · 300\u00A0m Elevation · Midtown Manhattan)",
    quoteLines: [
      "Packed Midtown towers left zero clearance for a full 360° free-slew wind circle.",
      "The steep luffing-jib boom could not lower flat before Hurricane Sandy struck.",
      "Updrafts caught underneath and flipped the steel boom backward over its counterweight.",
    ],
    highlightPhrase: "flipped the steel boom backward",
    companionStickerSrc: EP43_MEDIA.cutoutCounterjibBallast,
    pointerLabel: "300\u00A0m MIDTOWN CORRIDOR",
  },
};

/* ==========================================================================
 * Timeline Type Contracts & Deterministic Shot-Grid Helper
 * (Timeline JSON binds in Wave 2 once TTS generates src/data/ep43_timeline.json)
 * ========================================================================== */
export interface Ep43WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep43SubBeatSpec {
  id: string;
  startFrame: number;
  endFrame?: number;
  durationFrames: number;
}

export interface Ep43BeatSpec extends BeatSpec {
  subBeats?: Ep43SubBeatSpec[];
}

export interface Ep43ChapterData {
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
  beats: Ep43BeatSpec[];
  words: Ep43WordEvent[];
}

export interface Ep43VerticalData {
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
  beats: Ep43BeatSpec[];
  words: Ep43WordEvent[];
}

export interface Ep43Timeline {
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
  chapters: Ep43ChapterData[];
  teasers: Record<string, never>;
  shorts: {
    short1: Ep43VerticalData;
    short2: Ep43VerticalData;
  };
}

export function createEp43TimelineHelpers(timelineRaw: unknown) {
  const timeline = timelineRaw as Ep43Timeline;
  return {
    timeline,
    getEp43Chapter(id: string): Ep43ChapterData {
      const found = timeline.chapters.find((c) => c.id === id);
      if (!found) {
        throw new Error(`Unknown Ep43 chapter: ${id}`);
      }
      return found;
    },
    getEp43Short(id: "short1" | "short2"): Ep43VerticalData {
      return timeline.shorts[id];
    },
  };
}

export function buildShotGrid(totalFrames: number, count: number): number[] {
  if (count <= 1) return [0];
  const step = totalFrames / count;
  return Array.from({ length: count }, (_, idx) => (idx === 0 ? 0 : Math.round(idx * step)));
}
