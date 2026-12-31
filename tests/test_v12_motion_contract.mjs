import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  clampCalloutBox,
  computeCalloutElbow,
  computeCameraAtFrame,
  computeCameraTelemetry,
  projectCadPoint3D,
} from "../src/components/v10/calloutMath.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const V10_DIR = path.join(ROOT, "src", "components", "v10");
const V11_DIR = path.join(ROOT, "src", "components", "v11");

test("computeCalloutElbow anchors from card center so right-edge cards never fold off-screen", () => {
  // Right-side JEZERNICA card (lx=1475, boxW=326 -> center=1638 > tx=1585): MUST route from LEFT edge (1475 -> 1457), NOT 1819!
  const rightCard = computeCalloutElbow(1475, 326, 1585, 18);
  assert.equal(rightCard.anchorRight, false);
  assert.equal(rightCard.anchorX, 1475);
  assert.equal(rightCard.elbowX, 1457);

  // Left-side intake card (lx=82, boxW=326 -> center=245 < tx=615): routes from RIGHT edge (408 -> 426)
  const leftCard = computeCalloutElbow(82, 326, 615, 18);
  assert.equal(leftCard.anchorRight, true);
  assert.equal(leftCard.anchorX, 408);
  assert.equal(leftCard.elbowX, 426);
});

test("v12.4 projectCadPoint3D, computeCameraAtFrame, computeCameraTelemetry & clampCalloutBox are exact and deterministic", () => {
  // Camera on +Z looking at origin -> origin projects cleanly to exact viewport center
  const center16x9 = projectCadPoint3D({
    point3D: [0, 0, 0],
    cameraFrom: [0, 0, 10],
    target: [0, 0, 0],
    fov: 36,
    width: 1920,
    height: 1080,
  });
  assert.equal(center16x9.visible, true);
  assert.ok(Math.abs(center16x9.tx - 960) < 0.5, `Expected tx=960, got ${center16x9.tx}`);
  assert.ok(Math.abs(center16x9.ty - 540) < 0.5, `Expected ty=540, got ${center16x9.ty}`);

  const center9x16 = projectCadPoint3D({
    point3D: [0, 0, 0],
    cameraFrom: [0, 0, 16],
    target: [0, 0, 0],
    fov: 38,
    width: 1080,
    height: 1920,
  });
  assert.equal(center9x16.visible, true);
  assert.ok(Math.abs(center9x16.tx - 540) < 0.5);
  assert.ok(Math.abs(center9x16.ty - 960) < 0.5);

  // Positive +X/+Y moves right & up in screen coordinates
  const upperRight = projectCadPoint3D({
    point3D: [2, 1.5, 0],
    cameraFrom: [0, 0, 10],
    target: [0, 0, 0],
    fov: 36,
    width: 1920,
    height: 1080,
  });
  assert.ok(upperRight.tx > 960 && upperRight.ty < 540);

  // Group transform rotation tracks moving 3D parts deterministically across frames
  const rot0 = projectCadPoint3D({
    point3D: [2, 0, 0],
    cameraFrom: [0, 0, 10],
    target: [0, 0, 0],
    groupTransform: { rotation: [0, 0, 0] },
  });
  const rot90 = projectCadPoint3D({
    point3D: [2, 0, 0],
    cameraFrom: [0, 0, 10],
    target: [0, 0, 0],
    groupTransform: { rotation: [0, Math.PI / 2, 0] },
  });
  assert.ok(rot0.tx > 1100 && Math.abs(rot90.tx - 960) < 1.0);

  // Camera lerp endpoints & telemetry
  assert.deepEqual(computeCameraAtFrame([0, 1, 10], [2, 3, 8], 0, 100), [0, 1, 10]);
  assert.deepEqual(computeCameraAtFrame([0, 1, 10], [2, 3, 8], 99, 100), [2, 3, 8]);
  const tel = computeCameraTelemetry([0, 1, 10], [0, 0, 0]);
  assert.ok(tel.label.includes("AZ") && tel.label.includes("EL") && tel.elevationDeg > 5);

  // 9:16 right-rail safe clamp (lx + boxW <= 905)
  const clampedV = clampCalloutBox(720, 100, 320, 62, true);
  assert.ok(clampedV.lx + 320 <= 905, `9:16 callout must clear right rail <= 905, got ${clampedV.lx + 320}`);
  assert.ok(clampedV.ly >= 340, `9:16 callout must clear top header >= 340, got ${clampedV.ly}`);

  const clampedH = clampCalloutBox(1700, 40, 360, 62, false);
  assert.ok(clampedH.lx + 360 <= 1864 && clampedH.ly >= 172);
});

test("CadCalloutOverlay is exported from v10/index.ts with continuous kinetic pulse, anchor3D projection, and swangle safety", () => {
  const idx = fs.readFileSync(path.join(V10_DIR, "index.ts"), "utf-8");
  assert.ok(idx.includes("CadCalloutOverlay"), "v10/index.ts must export CadCalloutOverlay");
  assert.ok(idx.includes("computeCalloutElbow"), "v10/index.ts must export computeCalloutElbow");
  assert.ok(idx.includes("projectCadPoint3D"), "v10/index.ts must export projectCadPoint3D");

  const src = fs.readFileSync(path.join(V10_DIR, "CadCalloutOverlay.tsx"), "utf-8");
  assert.ok(src.includes("computeCalloutElbow"), "CadCalloutOverlay must use computeCalloutElbow");
  assert.ok(src.includes("projectCadPoint3D") && src.includes("anchor3D?:"), "CadCalloutOverlay must support dynamic anchor3D projection");
  assert.ok(src.includes("clampCalloutBox"), "CadCalloutOverlay must clamp label cards inside safe bounds");
  assert.ok(src.includes("strokeDashoffset"), "CadCalloutOverlay must animate marching-ants leader strokeDashoffset");
  assert.equal(/filter:\s*.*blur\(/i.test(src), false, "CadCalloutOverlay must not use CSS blur()");
  assert.equal(/\bMath\.random\s*\(/.test(src), false, "CadCalloutOverlay must be deterministic");

  const cadModel = fs.readFileSync(path.join(V10_DIR, "CadModel3D.tsx"), "utf-8");
  assert.ok(cadModel.includes("showTelemetry") && cadModel.includes("computeCameraTelemetry"), "CadModel3D must expose optional live showTelemetry stamp");
});

test("v12 living blueprint motion adds documentary camera drift on BlueprintMechanismBeat/BlueprintCompareBeat and continuous flow on ForceVector/BlueprintSpecCard", () => {
  const bm = fs.readFileSync(path.join(V10_DIR, "BlueprintMechanismBeat.tsx"), "utf-8");
  assert.ok(bm.includes("useCurrentFrame") && bm.includes("disableCameraDrift"), "BlueprintMechanismBeat must support continuous documentary camera drift");

  const kit = fs.readFileSync(path.join(V11_DIR, "TactileDiagramKit.tsx"), "utf-8");
  assert.ok(kit.includes("disableCameraDrift"), "BlueprintCompareBeat must support continuous documentary camera drift");
  assert.ok(kit.includes("shimmerX") || kit.includes("ruleShimmer"), "BlueprintSpecCard must animate subtle post-reveal divider shimmer");

  const fv = fs.readFileSync(path.join(V10_DIR, "ForceVector.tsx"), "utf-8");
  assert.ok(fv.includes("pulsePhase") || fv.includes("flowBead"), "ForceVector must animate continuous traveling flow pulse after initial draw-on");
});

test("v12.3/v12.4 CAD kinetic text reveals and BlueprintBarChart obey swangle safety, SI unit caps, and Channel Firewall vs NBE", () => {
  const txtSrc = fs.readFileSync(path.join(V11_DIR, "BlueprintTextReveal.tsx"), "utf-8");
  assert.ok(txtSrc.includes("export const BlueprintHeadlineReveal"), "BlueprintTextReveal must export BlueprintHeadlineReveal");
  assert.ok(txtSrc.includes("export const TelemetryLabelType"), "BlueprintTextReveal must export TelemetryLabelType");
  assert.ok(txtSrc.includes("formatBlueprintCaps") && txtSrc.includes('textWrap: "balance"'), "BlueprintTextReveal must preserve SI unit caps and balance wraps");
  assert.equal(/filter:\s*.*blur\(/i.test(txtSrc), false, "BlueprintTextReveal must not use CSS blur()");
  assert.equal(/Fraunces|#FAFAF7/i.test(txtSrc), false, "BlueprintTextReveal must never leak NBE serif/cream tokens");

  const bm = fs.readFileSync(path.join(V10_DIR, "BlueprintMechanismBeat.tsx"), "utf-8");
  assert.ok(bm.includes("BlueprintHeadlineReveal") && bm.includes("TelemetryLabelType"), "BlueprintMechanismBeat must wire CAD header reveal");

  const kit = fs.readFileSync(path.join(V11_DIR, "TactileDiagramKit.tsx"), "utf-8");
  assert.ok(kit.includes("export const BlueprintBarChart"), "TactileDiagramKit must export BlueprintBarChart");
  assert.ok(kit.includes("BlueprintHeadlineReveal") && kit.includes("TelemetryLabelType"), "TactileDiagramKit must wire CAD kinetic text into compare/charts");
});
