import React from "react";
import { Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type CinemaAudioBedV9Props = {
  narrationFile: string;
  bgmFile: string;
  /** Optional real-world CC0 ambience loop relative to public/ (e.g. "audio/cc0_bank/amb_wind_room.mp3"). */
  ambienceFile?: string;
  /** Pause/reveal windows in seconds where BGM ducks cleanly to near-silence (dramatic breath!). */
  pauseWindowsSec?: Array<[number, number]>;
  transitionTriggers?: number[];
  macroSfxFiles?: string[];
  openingSting?: string;
  baseBgmVolume?: number;
  ambienceVolume?: number;
};

/**
 * Blueprint Earth v9.0 — Dynamic Breathing Cinema Audio Bed.
 *
 * Replaces flat 0.27 volume beds + repetitive 4-second synthetic pings with:
 *   - Frame-accurate BGM ducking down to `0.03` during `pauseWindowsSec` reveal breaths
 *   - Subtle CC0 real-world ambience bed (looped)
 *   - Sparse, intentional transition SFX (`>= 6s` apart) for natural `LRA 3.8–5.5 LU` dynamics
 */
export const CinemaAudioBedV9: React.FC<CinemaAudioBedV9Props> = ({
  narrationFile,
  bgmFile,
  ambienceFile,
  pauseWindowsSec = [],
  transitionTriggers = [],
  macroSfxFiles = [
    "audio/sfx/chapter_sting.wav",
    "audio/sfx/sub_drop.wav",
    "audio/sfx/metal_clank.wav",
    "audio/sfx/whoosh.wav",
  ],
  openingSting = "audio/sfx/chapter_sting.wav",
  baseBgmVolume = 0.28,
  ambienceVolume = 0.14,
}) => {
  const { fps } = useVideoConfig();

  // Enforce >= 6s spacing between macro SFX so audio never sounds busy/robotic
  const sparseTriggers: number[] = [];
  for (const tr of [...transitionTriggers].sort((a, b) => a - b)) {
    if (!sparseTriggers.length || tr - sparseTriggers[sparseTriggers.length - 1] >= fps * 6) {
      sparseTriggers.push(tr);
    }
  }

  const getBgmVol = (frame: number): number => {
    const sec = frame / fps;
    let duck = 1.0;
    for (const [p0, p1] of pauseWindowsSec) {
      const ramp = 0.35;
      if (sec >= p0 - ramp && sec <= p1 + ramp) {
        if (sec < p0) {
          duck = Math.min(duck, interpolate(sec, [p0 - ramp, p0], [1.0, 0.12], CLAMP));
        } else if (sec > p1) {
          duck = Math.min(duck, interpolate(sec, [p1, p1 + ramp], [0.12, 1.0], CLAMP));
        } else {
          duck = Math.min(duck, 0.12);
        }
      }
    }
    return Number((baseBgmVolume * duck).toFixed(4));
  };

  return (
    <>
      <Audio src={staticFile(narrationFile)} volume={1.0} />
      <Audio src={staticFile(bgmFile)} volume={getBgmVol} />
      {ambienceFile && (
        <Audio src={staticFile(ambienceFile)} volume={ambienceVolume} loop />
      )}
      <Sequence from={0} durationInFrames={46}>
        <Audio src={staticFile(openingSting)} volume={0.42} />
      </Sequence>
      {sparseTriggers.map((tr, idx) => (
        <Sequence key={`v9-sfx-${idx}`} from={tr} durationInFrames={42}>
          <Audio src={staticFile(macroSfxFiles[idx % macroSfxFiles.length])} volume={0.38} />
        </Sequence>
      ))}
    </>
  );
};
