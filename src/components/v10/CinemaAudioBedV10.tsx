import React from "react";
import { Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { clampFoleyCue, type SceneFoleyCue } from "./foleyMath";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type CinemaAudioBedV10Props = {
  narrationFile: string;
  /** Optional in v12 `bgmMode="master"` (master_v5_singlepass.py mixes continuous qsin BGM seamlessly). */
  bgmFile?: string;
  /** v12: `"master"` renders dry VO+SFX chapters/Shorts; `"legacy"` (default) preserves EP01-EP18 embedded BGM. */
  bgmMode?: "legacy" | "master";
  /** Visual reveal pause windows (v11/v12 music blooms inside master BGM; never double-ducked here). */
  pauseWindowsSec?: Array<[number, number]>;
  /** Optional explicit 0.4-0.8s dramatic pre-twist silence drops (ducks BGM to 0.08x). */
  dramaticSilenceWindowsSec?: Array<[number, number]>;
  transitionTriggers?: number[];
  macroSfxFiles?: string[];
  /** Pass `null` on Ch02-Ch06 in v12 so chapters flow cleanly without booming inter-chapter stings. */
  openingSting?: string | null;
  baseBgmVolume?: number;
  sceneFoleyCues?: SceneFoleyCue[];
};

/**
 * Blueprint Earth v10/v11/v12 — Anti-Leak Audible Workshop Audio Bed.
 * Intentionally forbids infinite ambient loops (zero Ep15-style continuous water leaks).
 * v12 adds `bgmMode="master"` so Remotion renders dry VO+foley chapters while
 * `scripts/master_v5_singlepass.py` mixes one continuous equal-power `qsin` BGM bed across acts.
 */
export const CinemaAudioBedV10: React.FC<CinemaAudioBedV10Props> = ({
  narrationFile,
  bgmFile,
  bgmMode = "legacy",
  pauseWindowsSec: _pauseWindowsSec = [],
  dramaticSilenceWindowsSec = [],
  transitionTriggers = [],
  macroSfxFiles = [
    "audio/sfx/blueprint_unfold.wav",
    "audio/sfx/caliper_click.wav",
    "audio/sfx/breaker_snap.wav",
    "audio/sfx/chalk_draw.wav",
  ],
  openingSting = "audio/sfx/blueprint_unfold.wav",
  baseBgmVolume = 0.42,
  sceneFoleyCues = [],
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  void _pauseWindowsSec;

  const sparseTriggers: number[] = [];
  for (const tr of [...transitionTriggers].sort((a, b) => a - b)) {
    if (!sparseTriggers.length || tr - sparseTriggers[sparseTriggers.length - 1] >= fps * 6) {
      sparseTriggers.push(tr);
    }
  }

  const getBgmVol = (frame: number): number => {
    const sec = frame / fps;
    let gain = 1.0;
    for (const [s0, s1] of dramaticSilenceWindowsSec) {
      const ramp = 0.18;
      if (sec >= s0 - ramp && sec <= s1 + ramp) {
        if (sec < s0) {
          gain = Math.min(gain, interpolate(sec, [s0 - ramp, s0], [1.0, 0.08], CLAMP));
        } else if (sec > s1) {
          gain = Math.min(gain, interpolate(sec, [s1, s1 + ramp], [0.08, 1.0], CLAMP));
        } else {
          gain = Math.min(gain, 0.08);
        }
      }
    }
    return Number((baseBgmVolume * gain).toFixed(4));
  };

  const normalizedCues = sceneFoleyCues
    .map((cue) => clampFoleyCue(cue, durationInFrames))
    .filter((cue): cue is NonNullable<typeof cue> => cue !== null);

  return (
    <>
      <Audio src={staticFile(narrationFile)} volume={1.0} />
      {bgmMode !== "master" && bgmFile && <Audio src={staticFile(bgmFile)} volume={getBgmVol} />}
      {openingSting && (
        <Sequence from={0} durationInFrames={42}>
          <Audio
            src={staticFile(openingSting)}
            volume={(localFrame) =>
              Number(
                (
                  0.26 *
                  Math.min(
                    interpolate(localFrame, [0, 2], [0, 1], CLAMP),
                    interpolate(localFrame, [38, 42], [1, 0], CLAMP),
                  )
                ).toFixed(4),
              )
            }
          />
        </Sequence>
      )}
      {sparseTriggers.map((tr, idx) => (
        <Sequence key={`v10-sfx-${idx}`} from={tr} durationInFrames={36}>
          <Audio
            src={staticFile(macroSfxFiles[idx % macroSfxFiles.length])}
            volume={(localFrame) =>
              Number(
                (
                  0.22 *
                  Math.min(
                    interpolate(localFrame, [0, 2], [0, 1], CLAMP),
                    interpolate(localFrame, [32, 36], [1, 0], CLAMP),
                  )
                ).toFixed(4),
              )
            }
          />
        </Sequence>
      ))}
      {normalizedCues.map((cue, idx) => (
        <Sequence key={`v10-foley-${idx}`} from={cue.startFrame} durationInFrames={cue.durationFrames}>
          <Audio
            src={staticFile(cue.file)}
            volume={(localFrame) => {
              const fadeIn = interpolate(localFrame, [0, cue.fadeFrames], [0, 1], CLAMP);
              const fadeOut = interpolate(
                localFrame,
                [cue.durationFrames - cue.fadeFrames, cue.durationFrames],
                [1, 0],
                CLAMP,
              );
              return Number((cue.volume * Math.min(fadeIn, fadeOut)).toFixed(4));
            }}
          />
        </Sequence>
      ))}
    </>
  );
};
