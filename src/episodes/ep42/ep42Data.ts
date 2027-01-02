import timelineRaw from "../../data/ep42_timeline.json";
import type { BeatSpec, WordTiming } from "../../lib/autoBeatTimeline";

/**
 * Blueprint Earth EP42 — Polar Icebreaker Hull Physics & Double-Acting Ships
 * Shared canonical domain constants, primary sources, timeline loaders, and media paths.
 */

export const EP42_META = {
  episode: "ep42",
  episodeCode: "EP42",
  title: "30,000-Ton Icebreakers Don't Slice Ice",
  thumbText: "IT CLIMBS UP",
  openingArchetype: "SplitCompareReveal",
  thumbnailFamily: "MacroStructuralCutaway",
  bgmTrack: "audio/bpe_workshop/bgm_bpe_drive.mp3",
  specimenCode: "BPE-42",
} as const;

export const EP42_MEDIA = {
  plateArcticChannel: "media/ep42/plate_01_arctic_icebreaker.jpg",
  cutoutSpoonBow: "media/ep42/cutout_spoon_bow.png",
  cutoutHeelingBubbler: "media/ep42/cutout_heeling_bubbler.png",
  cutoutAzipodThruster: "media/ep42/cutout_azipod_thruster.png",
  // 21 Landscape Single-Pass Clips (6.2s, 1920x1080, loopVideo={false})
  b01GreenlandBoat: "media/ep42/broll_01.mp4",
  b02SharpBowSpray: "media/ep42/broll_02.mp4",
  b03SymBowSlowmo: "media/ep42/broll_03.mp4",
  b04CrackedIcePlates: "media/ep42/broll_04.mp4",
  b05BrokenSlabsTop: "media/ep42/broll_05.mp4",
  b06PolarShipGlacier: "media/ep42/broll_06.mp4",
  b07AerialGreenland: "media/ep42/broll_07.mp4",
  b08AerialIceFloe: "media/ep42/broll_08.mp4",
  b09GlacierField: "media/ep42/broll_09.mp4",
  b10ArcticIceRidge: "media/ep42/broll_10.mp4",
  b11BlowingSnow: "media/ep42/broll_11.mp4",
  b12IcySlushWaves: "media/ep42/broll_12.mp4",
  b13AirBubblesBlue: "media/ep42/broll_13.mp4",
  b14SnowstormShip: "media/ep42/broll_14.mp4",
  b15WinterSwells: "media/ep42/broll_15.mp4",
  b16OverheadCargo: "media/ep42/broll_16.mp4",
  b17TankerHull: "media/ep42/broll_17.mp4",
  b18RedTankerWaves: "media/ep42/broll_18.mp4",
  b19ShipyardCranes: "media/ep42/broll_19.mp4",
  b20SteelSparks: "media/ep42/broll_20.mp4",
  b21PolarHorizon: "media/ep42/broll_21.mp4",
  // 3 Native Portrait Clips (5.6s, 1080x1920)
  v01IceWaterline: "media/ep42/broll_v01_v.mp4",
  v02GiantShipBow: "media/ep42/broll_v02_v.mp4",
  v03GoldenIceberg: "media/ep42/broll_v03_v.mp4",
} as const;

export const EP42_SFX = {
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

export interface Ep42WordEvent extends WordTiming {
  startFrame?: number;
  endFrame?: number;
}

export interface Ep42SubBeatSpec {
  id: string;
  startFrame: number;
  endFrame?: number;
  durationFrames: number;
}

export interface Ep42BeatSpec extends BeatSpec {
  subBeats?: Ep42SubBeatSpec[];
}

export interface Ep42ChapterData {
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
  beats: Ep42BeatSpec[];
  words: Ep42WordEvent[];
}

export interface Ep42VerticalData {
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
  beats: Ep42BeatSpec[];
  words: Ep42WordEvent[];
}

export const EP42_TIMELINE = timelineRaw as unknown as {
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
  chapters: Ep42ChapterData[];
  teasers: Record<string, never>;
  shorts: {
    short1: Ep42VerticalData;
    short2: Ep42VerticalData;
  };
};

export function getEp42Chapter(id: string): Ep42ChapterData {
  const found = EP42_TIMELINE.chapters.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown Ep42 chapter: ${id}`);
  }
  return found;
}

export function getEp42Short(id: "short1" | "short2"): Ep42VerticalData {
  return EP42_TIMELINE.shorts[id];
}

export function buildShotGrid(totalFrames: number, count: number): number[] {
  if (count <= 1) return [0];
  const step = totalFrames / count;
  return Array.from({ length: count }, (_, idx) => (idx === 0 ? 0 : Math.round(idx * step)));
}
