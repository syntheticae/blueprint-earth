import assert from "node:assert/strict";
import test from "node:test";
import {
  computeMicroSfxFrames,
  computeSubShots,
  computeTransitionDurations,
  findWordFrame,
} from "../src/lib/autoBeatTimeline.ts";

test("computeTransitionDurations exact sum for 1-beat chapter", () => {
  const beats = [{ id: "b1", role: "paradox", startFrame: 0, endFrame: 300, durationFrames: 300 }];
  const res = computeTransitionDurations(beats, 12, 300);
  assert.deepEqual(res, [300]);
});

test("computeTransitionDurations exact overlap compensation for 5-beat chapter", () => {
  const beats = [
    { id: "b1", role: "paradox", startFrame: 0, endFrame: 320, durationFrames: 320 },
    { id: "b2", role: "naive_fail", startFrame: 320, endFrame: 680, durationFrames: 360 },
    { id: "b3", role: "mechanism", startFrame: 680, endFrame: 1120, durationFrames: 440 },
    { id: "b4", role: "analogy", startFrame: 1120, endFrame: 1450, durationFrames: 330 },
    { id: "b5", role: "bridge", startFrame: 1450, endFrame: 1800, durationFrames: 350 },
  ];
  const t = 14;
  const total = 1800;
  const durs = computeTransitionDurations(beats, t, total);
  assert.equal(durs.length, 5);
  const effectiveTotal = durs.reduce((a, b) => a + b, 0) - (durs.length - 1) * t;
  assert.equal(effectiveTotal, total);
  for (const d of durs) {
    assert.ok(d > t, `Beat duration ${d} must exceed transitionFrames ${t}`);
  }
});

test("computeTransitionDurations handles zero transitionFrames and 6 uneven beats", () => {
  const beats = [
    { id: "b1", role: "a", startFrame: 0, endFrame: 100, durationFrames: 100 },
    { id: "b2", role: "b", startFrame: 100, endFrame: 210, durationFrames: 110 },
    { id: "b3", role: "c", startFrame: 210, endFrame: 350, durationFrames: 140 },
    { id: "b4", role: "d", startFrame: 350, endFrame: 470, durationFrames: 120 },
    { id: "b5", role: "e", startFrame: 470, endFrame: 590, durationFrames: 120 },
    { id: "b6", role: "f", startFrame: 590, endFrame: 700, durationFrames: 110 },
  ];
  const durs = computeTransitionDurations(beats, 0, 700);
  assert.equal(durs.reduce((a, b) => a + b, 0), 700);
});

test("computeTransitionDurations converges multi-pass drift cleanly across many short beats", () => {
  const beats = [
    ...Array.from({ length: 8 }, (_, i) => ({
      id: `s${i}`,
      role: "short",
      startFrame: i * 10,
      endFrame: (i + 1) * 10,
      durationFrames: 1,
    })),
    { id: "l1", role: "long", startFrame: 80, endFrame: 120, durationFrames: 2 },
    { id: "l2", role: "long", startFrame: 120, endFrame: 160, durationFrames: 2 },
  ];
  const t = 40;
  const feasibleTotal = 60;
  const durs = computeTransitionDurations(beats, t, feasibleTotal);
  const effectiveTotal = durs.reduce((a, b) => a + b, 0) - (durs.length - 1) * t;
  assert.equal(effectiveTotal, feasibleTotal);
  for (const d of durs) {
    assert.ok(d > t, `Expected ${d} > ${t}`);
  }
});

test("v8 computeSubShots slices an 18s beat into contiguous 3-5s clause-snapped sub-shots", () => {
  const words = [
    { word: "Inside", startSec: 10.0, endSec: 10.4 },
    { word: "the", startSec: 10.4, endSec: 10.6 },
    { word: "core,", startSec: 13.8, endSec: 14.3 },
    { word: "heat", startSec: 14.4, endSec: 14.8 },
    { word: "spikes.", startSec: 18.0, endSec: 18.6 },
    { word: "Blades", startSec: 18.7, endSec: 19.2 },
    { word: "survive,", startSec: 22.8, endSec: 23.4 },
    { word: "barely.", startSec: 27.4, endSec: 28.0 },
  ];
  const shots = computeSubShots(540, { words, beatStartSec: 10.0, targetShotFrames: 120, minShotFrames: 75 });
  assert.ok(shots.length >= 4, `Expected >=4 sub-shots for 18s beat, got ${shots.length}`);
  assert.equal(shots[0].startFrame, 0);
  assert.equal(shots[shots.length - 1].endFrame, 540);
  for (let i = 0; i < shots.length; i++) {
    assert.ok(shots[i].durationFrames >= 75, `Sub-shot ${i} shorter than minShotFrames`);
    if (i > 0) {
      assert.equal(shots[i].startFrame, shots[i - 1].endFrame, "Sub-shots must be contiguous");
    }
  }
});

test("v8 findWordFrame and computeMicroSfxFrames schedule word-synced and 4s micro-SFX cues", () => {
  const words = [
    { word: "Hanging", startSec: 20.0, endSec: 20.5 },
    { word: "a", startSec: 20.5, endSec: 20.7 },
    { word: "city", startSec: 20.7, endSec: 21.1 },
    { word: "bus,", startSec: 21.1, endSec: 21.6 },
  ];
  assert.equal(findWordFrame(words, "bus", 20.0, 30), 33);
  assert.equal(findWordFrame(words, "nonexistent", 20.0, 30, 42), 42);

  const cues = computeMicroSfxFrames([540, 480], 16, { targetIntervalFrames: 125, minGuardFrames: 48 });
  assert.ok(cues.length >= 6, `Expected >=6 rhythmic micro-SFX cues across two long beats, got ${cues.length}`);
  for (const cue of cues) {
    assert.ok(cue.file.startsWith("audio/sfx/"), `Invalid micro-SFX file: ${cue.file}`);
    assert.ok(cue.volume > 0 && cue.volume <= 0.5);
  }
});

test("v8.2 findWordFrame matches multi-word phrases and respects maxSec window", () => {
  const words = [
    { word: "At", startSec: 1.0, endSec: 1.2 },
    { word: "six", startSec: 1.2, endSec: 1.5 },
    { word: "hundred", startSec: 1.5, endSec: 2.0 },
    { word: "kilometers", startSec: 2.0, endSec: 2.6 },
    { word: "later,", startSec: 12.0, endSec: 12.5 },
    { word: "exact", startSec: 12.5, endSec: 13.0 },
    { word: "zero", startSec: 13.0, endSec: 13.5 },
  ];
  // Multi-word phrase match relative to beatStartSec=1.0 -> 1.2 - 1.0 = 0.2s = 6f
  assert.equal(findWordFrame(words, "six hundred", 1.0, 30, 99, 10.0), 6);
  // Phrase past maxSec returns fallback instead of stealing later beat timestamp
  assert.equal(findWordFrame(words, "exact zero", 1.0, 30, 77, 10.0), 77);
  // Phrase inside beat window [11.0, 15.0] matches cleanly -> (12.5 - 11.0) * 30 = 45f
  assert.equal(findWordFrame(words, "exact zero", 11.0, 30, 77, 15.0), 45);
});
