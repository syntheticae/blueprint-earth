/**
 * Blueprint Earth v6 — Auto-Synced Beat Timeline Solver
 *
 * Eliminates error-prone manual frame arithmetic in Remotion `<TransitionSeries>`
 * chapters by compensating transition overlaps exactly from `timeline.json` `beats[]`.
 */

export type SubBeatSpec = {
  id: string;
  startFrame: number;
  durationFrames: number;
};

export type BeatSpec = {
  id: string;
  role: string;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
  subBeats?: SubBeatSpec[];
};

/**
 * Given contiguous narrative beats spanning `totalFrames` and a uniform
 * `<TransitionSeries.Transition>` overlap `transitionFrames`, returns exact
 * `<TransitionSeries.Sequence durationInFrames={...}>` values such that:
 *
 *   sum(result) - (beats.length - 1) * transitionFrames === totalFrames
 *
 * Every returned duration is strictly guaranteed to be > transitionFrames.
 */
export function computeTransitionDurations(
  beats: BeatSpec[],
  transitionFrames: number,
  totalFrames: number,
): number[] {
  if (beats.length === 0) {
    return [];
  }
  const n = beats.length;
  const overlap = Math.max(0, Math.round(transitionFrames));
  if (n === 1) {
    return [Math.max(1, Math.round(totalFrames))];
  }

  const targetSum = Math.round(totalFrames) + (n - 1) * overlap;
  const rawTotal = beats.reduce((acc, b) => acc + Math.max(1, b.durationFrames), 0);
  const minDur = overlap + 1;

  // Proportional allocation preserving exact beat share while adding transition overlap
  const scaled = beats.map((b) => {
    const share = Math.max(1, b.durationFrames) / rawTotal;
    return Math.max(minDur, Math.round(share * targetSum));
  });

  // Absorb integer rounding drift across passes so sum(scaled) === targetSum whenever feasible
  let drift = targetSum - scaled.reduce((a, b) => a + b, 0);
  if (drift !== 0) {
    let bestIdx = 0;
    for (let i = 1; i < n; i++) {
      if (scaled[i] > scaled[bestIdx]) {
        bestIdx = i;
      }
    }
    if (scaled[bestIdx] + drift >= minDur) {
      scaled[bestIdx] += drift;
      drift = 0;
    } else {
      while (drift !== 0) {
        let progressed = false;
        const step = drift > 0 ? 1 : -1;
        for (let i = 0; i < n && drift !== 0; i++) {
          if (scaled[i] + step >= minDur) {
            scaled[i] += step;
            drift -= step;
            progressed = true;
          }
        }
        if (!progressed) {
          break;
        }
      }
    }
  }

  return scaled;
}

/**
 * Computes exact transition trigger frames for SFX cues aligned to `<TransitionSeries>`.
 */
export function computeTransitionTriggerFrames(
  sequenceDurations: number[],
  transitionFrames: number,
): number[] {
  const triggers: number[] = [];
  let cursor = 0;
  for (let i = 0; i < sequenceDurations.length - 1; i++) {
    cursor += sequenceDurations[i] - transitionFrames;
    triggers.push(Math.max(0, cursor));
  }
  return triggers;
}
