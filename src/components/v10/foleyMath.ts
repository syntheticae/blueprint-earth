export type SceneFoleyCue = {
  startFrame: number;
  durationFrames: number;
  file: string;
  volume?: number;
  fadeFrames?: number;
};

export type NormalizedFoleyCue = {
  startFrame: number;
  durationFrames: number;
  file: string;
  volume: number;
  fadeFrames: number;
};

export const MAX_FOLEY_FRAMES = 120;
export const MAX_FOLEY_VOLUME = 0.16;
export const MIN_FOLEY_FADE_FRAMES = 10;

/**
 * Pure zero-JSX clamp enforcing Blueprint Earth v10 anti-leak short-foley bounds.
 * Returns null if the cue falls outside the composition or has non-positive duration.
 */
export function clampFoleyCue(
  cue: SceneFoleyCue,
  compositionDurationFrames: number = Number.POSITIVE_INFINITY,
): NormalizedFoleyCue | null {
  const safeStart = Math.max(0, Math.round(cue.startFrame));
  if (!Number.isFinite(safeStart) || safeStart >= compositionDurationFrames) {
    return null;
  }
  const rawDur = Math.round(cue.durationFrames);
  if (!Number.isFinite(rawDur) || rawDur <= 0) {
    return null;
  }
  const maxRemaining = Number.isFinite(compositionDurationFrames)
    ? Math.max(0, Math.floor(compositionDurationFrames - safeStart))
    : MAX_FOLEY_FRAMES;
  const clampedDur = Math.min(rawDur, MAX_FOLEY_FRAMES, maxRemaining);
  if (clampedDur <= 0) {
    return null;
  }
  const rawVol = typeof cue.volume === "number" && Number.isFinite(cue.volume) ? cue.volume : 0.12;
  const clampedVol = Math.max(0, Math.min(MAX_FOLEY_VOLUME, Number(rawVol.toFixed(4))));
  const requestedFade = typeof cue.fadeFrames === "number" && Number.isFinite(cue.fadeFrames)
    ? Math.round(cue.fadeFrames)
    : MIN_FOLEY_FADE_FRAMES;
  const clampedFade = Math.min(Math.max(requestedFade, MIN_FOLEY_FADE_FRAMES), Math.floor(clampedDur / 2));

  return {
    startFrame: safeStart,
    durationFrames: clampedDur,
    file: cue.file,
    volume: clampedVol,
    fadeFrames: Math.max(1, clampedFade),
  };
}
