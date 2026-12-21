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

export type WordTiming = {
  word: string;
  startSec: number;
  endSec: number;
};

export type SubShotSpec = {
  index: number;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
  progressStart: number;
  progressEnd: number;
};

export type SubShotOptions = {
  /** Target sub-shot duration in frames (default: 120 = 4.0s @ 30fps; use ~90 = 3.0s for 9:16). */
  targetShotFrames?: number;
  /** Minimum sub-shot duration in frames (default: 75 = 2.5s). */
  minShotFrames?: number;
  /** Maximum sub-shot duration in frames before forcing a cut (default: 155 = 5.17s). */
  maxShotFrames?: number;
  /** Optional word timestamps from timeline.json to snap cuts to clause/sentence pauses. */
  words?: WordTiming[];
  /** Absolute beat start in seconds (required when snapping to chapter-level `words`). */
  beatStartSec?: number;
  fps?: number;
};

/**
 * Blueprint Earth v8 — Word-Synced Sub-Shot Auto-Cutter.
 *
 * Prevents "17-second static slide syndrome" by slicing every macro narrative beat
 * into contiguous 3–5 second visual sub-shots, snapping boundaries onto sentence/clause
 * punctuation inside `words[]` whenever available.
 */
export function computeSubShots(
  beatDurationFrames: number,
  options: SubShotOptions = {},
): SubShotSpec[] {
  const total = Math.max(1, Math.round(beatDurationFrames));
  const target = Math.max(30, Math.round(options.targetShotFrames ?? 120));
  const minDur = Math.max(24, Math.min(target, Math.round(options.minShotFrames ?? 75)));
  const maxDur = Math.max(target, Math.round(options.maxShotFrames ?? 155));
  const fps = options.fps ?? 30;
  const beatStartSec = options.beatStartSec ?? 0;

  if (total <= maxDur) {
    return [
      {
        index: 0,
        startFrame: 0,
        endFrame: total,
        durationFrames: total,
        progressStart: 0,
        progressEnd: 1,
      },
    ];
  }

  const desiredCount = Math.max(2, Math.round(total / target));
  const count = Math.min(desiredCount, Math.max(1, Math.floor(total / minDur)));
  if (count <= 1) {
    return [
      {
        index: 0,
        startFrame: 0,
        endFrame: total,
        durationFrames: total,
        progressStart: 0,
        progressEnd: 1,
      },
    ];
  }

  // Candidate clause/sentence boundaries (local frames inside this beat)
  const clauseFrames: number[] = [];
  if (options.words && options.words.length > 0) {
    const beatEndSec = beatStartSec + total / fps;
    for (const w of options.words) {
      if (w.endSec <= beatStartSec + minDur / fps || w.endSec >= beatEndSec - minDur / fps) {
        continue;
      }
      const trimmed = w.word.trim();
      if (/[.,;:!?—]$/.test(trimmed)) {
        clauseFrames.push(Math.round((w.endSec - beatStartSec) * fps));
      }
    }
  }

  const boundaries: number[] = [0];
  for (let i = 1; i < count; i++) {
    const ideal = Math.round((total * i) / count);
    const prev = boundaries[i - 1];
    const remaining = count - i;
    const low = prev + minDur;
    const high = total - remaining * minDur;
    let chosen = Math.max(low, Math.min(high, ideal));

    if (clauseFrames.length > 0) {
      let bestFrame = chosen;
      let bestDist = Math.round(target * 0.42);
      for (const cf of clauseFrames) {
        if (cf < low || cf > high) {
          continue;
        }
        const dist = Math.abs(cf - ideal);
        if (dist < bestDist) {
          bestDist = dist;
          bestFrame = cf;
        }
      }
      chosen = bestFrame;
    }
    boundaries.push(chosen);
  }
  boundaries.push(total);

  return boundaries.slice(0, -1).map((startFrame, index) => {
    const endFrame = boundaries[index + 1];
    return {
      index,
      startFrame,
      endFrame,
      durationFrames: endFrame - startFrame,
      progressStart: Number((startFrame / total).toFixed(4)),
      progressEnd: Number((endFrame / total).toFixed(4)),
    };
  });
}

/**
 * Finds the exact local frame inside a beat where the narrator speaks `keyword`.
 * Enables millisecond-accurate kinetic typography slams and visual metaphor triggers.
 */
export function findWordFrame(
  words: WordTiming[],
  keyword: string,
  beatStartSec: number,
  fps = 30,
  fallbackFrame = 18,
  maxSec?: number,
): number {
  const norm = (s: string) => s.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  const parts = keyword
    .trim()
    .split(/\s+/)
    .map(norm)
    .filter(Boolean);
  if (parts.length === 0 || !words || words.length === 0) {
    return fallbackFrame;
  }

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (w.endSec < beatStartSec) {
      continue;
    }
    if (maxSec !== undefined && w.startSec > maxSec) {
      break;
    }
    if (parts.length === 1) {
      const clean = norm(w.word);
      const needle = parts[0];
      if (clean === needle || (needle.length >= 4 && clean.includes(needle))) {
        return Math.max(0, Math.round((w.startSec - beatStartSec) * fps));
      }
    } else if (i + parts.length <= words.length) {
      let allMatch = true;
      for (let k = 0; k < parts.length; k++) {
        const clean = norm(words[i + k].word);
        const needle = parts[k];
        if (!(clean === needle || (needle.length >= 4 && clean.includes(needle)))) {
          allMatch = false;
          break;
        }
      }
      if (allMatch) {
        return Math.max(0, Math.round((w.startSec - beatStartSec) * fps));
      }
    }
  }
  return fallbackFrame;
}

export type MicroSfxCue = {
  frame: number;
  file: string;
  volume: number;
  kind: "tick" | "pop" | "paper_snap" | "metal_clank" | "sub_drop" | "short_riser";
};

const DEFAULT_MICRO_SFX_CYCLE: Array<{ file: string; kind: MicroSfxCue["kind"]; volume: number }> = [
  { file: "audio/sfx/micro_pop.wav", kind: "pop", volume: 0.34 },
  { file: "audio/sfx/micro_tick.wav", kind: "tick", volume: 0.30 },
  { file: "audio/sfx/paper_snap.wav", kind: "paper_snap", volume: 0.34 },
  { file: "audio/sfx/sub_drop.wav", kind: "sub_drop", volume: 0.42 },
  { file: "audio/sfx/metal_clank.wav", kind: "metal_clank", volume: 0.30 },
];

/**
 * Blueprint Earth v8 — Rhythmic Micro-SFX Cue Scheduler.
 *
 * Places subtle tactile micro-SFX every ~4 seconds inside long beats (safely buffered
 * away from macro transition SFX) so viewer ears stay continuously engaged.
 */
export function computeMicroSfxFrames(
  sequenceDurations: number[],
  transitionFrames: number,
  options: { targetIntervalFrames?: number; minGuardFrames?: number } = {},
): MicroSfxCue[] {
  const interval = Math.max(60, Math.round(options.targetIntervalFrames ?? 125));
  const guard = Math.max(24, Math.round(options.minGuardFrames ?? 48));
  const cues: MicroSfxCue[] = [];
  let beatStart = 0;
  let cycleIdx = 0;

  for (let i = 0; i < sequenceDurations.length; i++) {
    const dur = sequenceDurations[i];
    const usableEnd = dur - (i < sequenceDurations.length - 1 ? transitionFrames + guard : guard);
    for (let local = interval; local < usableEnd; local += interval) {
      const spec = DEFAULT_MICRO_SFX_CYCLE[cycleIdx % DEFAULT_MICRO_SFX_CYCLE.length];
      cues.push({
        frame: Math.max(0, beatStart + local),
        file: spec.file,
        volume: spec.volume,
        kind: spec.kind,
      });
      cycleIdx += 1;
    }
    beatStart += Math.max(0, dur - transitionFrames);
  }
  return cues;
}

