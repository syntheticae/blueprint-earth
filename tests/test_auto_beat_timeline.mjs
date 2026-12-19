import assert from "node:assert/strict";
import test from "node:test";
import { computeTransitionDurations } from "../src/lib/autoBeatTimeline.ts";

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
  const total = 30; // targetSum = 30 + 9*40 = 390; minDur = 41 -> 10*41 = 410 (impossible), try feasible total=60 -> targetSum=420 >= 410!
  const feasibleTotal = 60;
  const durs = computeTransitionDurations(beats, t, feasibleTotal);
  const effectiveTotal = durs.reduce((a, b) => a + b, 0) - (durs.length - 1) * t;
  assert.equal(effectiveTotal, feasibleTotal);
  for (const d of durs) {
    assert.ok(d > t, `Expected ${d} > ${t}`);
  }
});
