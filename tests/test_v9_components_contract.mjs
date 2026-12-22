import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const V9_DIR = path.join(ROOT, "src", "components", "v9");

const REQUIRED_V9_EXPORTS = [
  "SpatialProgressAnchor",
  "StudioLightCanvas",
  "VisualMultiplicationStage",
  "PrimarySourceProofCard",
  "CircularMagnifierLoupe",
  "PeriodicElementTile",
  "CleanSpectrumChart",
  "LogScaleRuler",
  "ScientificEvidenceOverlay",
  "Blueprint3DFieldStage",
  "Blueprint3DCutawayStage",
  "BespokeThumbnailV2",
  "THUMBNAIL_V2_ARCHETYPES",
  "CinemaAudioBedV9",
];

test("v9 cinema & 3D kit exports all required components from v9/index.ts and v6/index.ts", () => {
  const idxV9 = fs.readFileSync(path.join(V9_DIR, "index.ts"), "utf-8");
  const idxV6 = fs.readFileSync(path.join(ROOT, "src", "components", "v6", "index.ts"), "utf-8");
  for (const sym of REQUIRED_V9_EXPORTS) {
    assert.ok(idxV9.includes(sym), `v9/index.ts missing export ${sym}`);
    assert.ok(idxV6.includes(sym), `v6/index.ts must re-export ${sym}`);
  }
});

test("all v9 components obey zero-blur, zero-feTurbulence, and --gl=swangle single-pass 3D guardrails", () => {
  const files = fs.readdirSync(V9_DIR).filter((f) => f.endsWith(".tsx"));
  assert.ok(files.length >= 8, "Expected at least 8 v9 component files");
  for (const fname of files) {
    const src = fs.readFileSync(path.join(V9_DIR, fname), "utf-8");
    assert.equal(/filter:\s*.*blur\(/i.test(src), false, `${fname} MUST NOT use per-frame CSS blur()`);
    assert.equal(/<feTurbulence\b/.test(src), false, `${fname} MUST NOT use slow CPU SVG <feTurbulence>`);
    assert.equal(/<ContactShadows\b/.test(src), false, `${fname} MUST NOT mount <ContactShadows> (slow in swangle)`);
    assert.equal(/<MeshTransmissionMaterial\b/.test(src), false, `${fname} MUST NOT mount <MeshTransmissionMaterial>`);
    assert.equal(/\buseFrame\s*\(/.test(src), false, `${fname} MUST drive motion from useCurrentFrame(), not useFrame()`);
  }
});

test("BespokeThumbnailV2 defines 3 rotating archetypes and DocumentarySubtitles supports mode='none'", () => {
  const thumbSrc = fs.readFileSync(path.join(V9_DIR, "BespokeThumbnailV2.tsx"), "utf-8");
  for (const arch of ["VisualParadoxSplit", "XRayGlowCutaway", "ImpossibleScaleArrow"]) {
    assert.ok(thumbSrc.includes(`"${arch}"`), `Missing thumbnail archetype ${arch}`);
  }
  assert.ok(thumbSrc.includes("fitText"), "BespokeThumbnailV2 should auto-fit headline via @remotion/layout-utils");

  const bpSrc = fs.readFileSync(path.join(ROOT, "src", "components", "BlueprintPrimitives.tsx"), "utf-8");
  assert.ok(bpSrc.includes('"none"'), "DocumentarySubtitles must support mode='none' for clean 16:9 v9 masters");
  assert.ok(bpSrc.includes('if (mode === "none" || !words.length) return null;'));
});
