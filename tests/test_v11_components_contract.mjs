import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { buildGeneralPrompt, buildNextPrompt } from "../scripts/next-remote-prompt.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const V10_DIR = path.join(ROOT, "src", "components", "v10");
const V11_DIR = path.join(ROOT, "src", "components", "v11");
const V9_DIR = path.join(ROOT, "src", "components", "v9");

const REQUIRED_V11_EXPORTS = [
  "BrollStickerCallout",
  "BrollFloatingChart",
  "BrollMarkerHighlight",
  "BrollKineticStatPill",
  "BlueprintMapCanvas",
  "BlueprintSplitFlap",
  "BlueprintMarkerAnnotate",
  "StagedBlueprintChart",
  "BlueprintCompareBeat",
  "BlueprintSpecCard",
  "BlueprintBarChart",
  "BlueprintVersusBeat",
  "BlueprintHeadlineReveal",
  "TelemetryLabelType",
];

test("v11 kit exports all B-roll overlays and tactile diagrams and re-exports via v10/index.ts", () => {
  const v11Idx = fs.readFileSync(path.join(V11_DIR, "index.ts"), "utf-8");
  const v10Idx = fs.readFileSync(path.join(V10_DIR, "index.ts"), "utf-8");
  for (const sym of REQUIRED_V11_EXPORTS) {
    assert.ok(v11Idx.includes(sym), `v11/index.ts missing export ${sym}`);
    assert.ok(v10Idx.includes(sym), `v10/index.ts missing v11 re-export ${sym}`);
  }
});

test("all v11 TSX components satisfy --gl=swangle, zero-blur, zero-feTurbulence, zero-multiply, and determinism", () => {
  const files = fs.readdirSync(V11_DIR).filter((f) => f.endsWith(".tsx"));
  assert.ok(files.length >= 2, "Expected v11 TSX component modules");
  for (const fname of files) {
    const src = fs.readFileSync(path.join(V11_DIR, fname), "utf-8");
    assert.equal(/filter:\s*.*blur\(/i.test(src), false, `${fname} must not use CSS blur()`);
    assert.equal(/<feTurbulence\b/.test(src), false, `${fname} must not use <feTurbulence>`);
    assert.equal(/mixBlendMode:\s*["']multiply["']/.test(src), false, `${fname} must not use mixBlendMode: multiply`);
    assert.equal(/\buseFrame\s*\(/.test(src), false, `${fname} must not use useFrame()`);
    assert.equal(/\bMath\.random\s*\(/.test(src), false, `${fname} must not use Math.random()`);
    assert.equal(/if\s*\([^)]*frame\s*<[^)]*\)\s*return\s+null;[\s\S]{0,600}\buseMemo\s*\(/.test(src), false, `${fname} must never call useMemo after an early return (React #310)`);
  }
  const mapSrc = fs.readFileSync(path.join(V11_DIR, "TactileDiagramKit.tsx"), "utf-8");
  assert.ok(mapSrc.includes("merge(topo") && mapSrc.includes("mesh(topo"), "BlueprintMapCanvas must merge world polygons into 2 fast SVG paths");
});

test("CinemaAudioBedV10 raises default baseBgmVolume >= 0.35 and removes 0.1 pause double-duck", () => {
  const src = fs.readFileSync(path.join(V10_DIR, "CinemaAudioBedV10.tsx"), "utf-8");
  const m = src.match(/baseBgmVolume\s*=\s*([0-9.]+)/);
  assert.ok(m, "CinemaAudioBedV10 must define default baseBgmVolume");
  assert.ok(Number(m[1]) >= 0.35, `Expected default baseBgmVolume >= 0.35, got ${m[1]}`);
  assert.ok(src.includes("dramaticSilenceWindowsSec"), "CinemaAudioBedV10 must expose dramaticSilenceWindowsSec");
  assert.equal(/for\s*\(\s*const\s*\[[^\]]+\]\s*of\s+pauseWindowsSec\s*\)/.test(src), false, "CinemaAudioBedV10 must not double-duck pauseWindowsSec");
});

test("CinemaAudioBedV10 supports v12 bgmMode='master' (dry chapters/Shorts) and nullable openingSting while preserving legacy default", () => {
  const src = fs.readFileSync(path.join(V10_DIR, "CinemaAudioBedV10.tsx"), "utf-8");
  assert.ok(src.includes('bgmMode?: "legacy" | "master"'), "CinemaAudioBedV10 must expose bgmMode prop");
  assert.ok(src.includes('bgmMode = "legacy"'), "CinemaAudioBedV10 must default bgmMode to legacy for EP01-EP18");
  assert.ok(src.includes("bgmFile?: string"), "CinemaAudioBedV10 must allow optional bgmFile when bgmMode='master'");
  assert.ok(src.includes("openingSting?: string | null"), "CinemaAudioBedV10 must allow openingSting={null} to silence inter-chapter stings");
  assert.ok(src.includes('bgmMode !== "master"'), "CinemaAudioBedV10 must skip mounting per-chapter BGM audio in master mode");
});

test("v11 layout guards exist in ForceVector, Blueprint3DFieldStage, RealWorldProofBeat, and ShortsParadoxHookV10", () => {
  const fv = fs.readFileSync(path.join(V10_DIR, "ForceVector.tsx"), "utf-8");
  assert.ok(fv.includes('labelPlacement = "above"'), "ForceVector must default labelPlacement to 'above'");

  const field = fs.readFileSync(path.join(V9_DIR, "Blueprint3DFieldStage.tsx"), "utf-8");
  assert.ok(field.includes("stackFormula") && field.includes("> 34"), "Blueprint3DFieldStage must include >34 char title+formula collision guard");

  const proof = fs.readFileSync(path.join(V10_DIR, "RealWorldProofBeat.tsx"), "utf-8");
  assert.ok(proof.includes("children?: React.ReactNode") && proof.includes("{children}"), "RealWorldProofBeat must expose children overlay slot");

  const hook = fs.readFileSync(path.join(V10_DIR, "ShortsParadoxHookV10.tsx"), "utf-8");
  assert.ok(hook.includes("stickerSrc?:") && hook.includes("metricBadge?:"), "ShortsParadoxHookV10 must expose stickerSrc and metricBadge");

  const paper = fs.readFileSync(path.join(V10_DIR, "BlueprintPaper.tsx"), "utf-8");
  assert.ok(paper.includes("V10_BLUEPRINT_TONES") && paper.includes("tone?:"), "BlueprintPaper must expose 3-tone Blueprint Family surface");
});

test("v11.3 defaults enforce bright architectural cyanotype blue, crimson pill badges, non-looping B-roll, and borderless direct-on-grid charts/cards", () => {
  const tokensSrc = fs.readFileSync(path.join(V10_DIR, "tokens.ts"), "utf-8");
  assert.ok(tokensSrc.includes('center: "#1456A6"'), "cyanotype tone must use bright architectural blue #1456A6");
  assert.ok(tokensSrc.includes('center: "#1A67B8"'), "lit-drafting tone must use luminous cyanotype blue #1A67B8");
  assert.ok(tokensSrc.includes('crimsonPillBg: "#D91E36"'), "tokens must expose high-contrast crimsonPillBg");

  const proofSrc = fs.readFileSync(path.join(V10_DIR, "RealWorldProofBeat.tsx"), "utf-8");
  assert.ok(proofSrc.includes("loopVideo = false"), "RealWorldProofBeat must default loopVideo=false for single-pass B-roll");

  const dlSrc = fs.readFileSync(path.join(V10_DIR, "DimensionLine.tsx"), "utf-8");
  assert.ok(dlSrc.includes('side?: "auto" | "left" | "right" | "above" | "below"'), "DimensionLine must expose explicit side prop");

  const kitSrc = fs.readFileSync(path.join(V11_DIR, "TactileDiagramKit.tsx"), "utf-8");
  assert.ok(kitSrc.includes("framed = false"), "StagedBlueprintChart must default framed=false (borderless)");
  assert.ok(kitSrc.includes('surface = "direct-grid"'), "BlueprintSpecCard must default surface='direct-grid'");
  assert.ok(kitSrc.includes("placedBoxes") && kitSrc.includes("labelSide?:"), "BlueprintMapCanvas must include greedy 2D pin collision solver and labelSide override");
  assert.ok(kitSrc.includes("revealStartFrame = 0") && kitSrc.includes("staggerFrames = 8"), "BlueprintSpecCard must support progressive staggered line-by-line reveal");
});

test("next-remote-prompt.js emits clean plain-text English v12 episode & general prompts with bgmActs rotation and zero markdown symbols", () => {
  const { prompt, nextBgmActs, slateEntry } = buildNextPrompt(ROOT);
  const general = buildGeneralPrompt();
  const registry = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "episode_registry.json"), "utf8"));
  const slate = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "curated_slate.json"), "utf8"));
  const completed = (registry.episodes || []).filter((e) => e.status === "completed");
  const latestEp = completed[completed.length - 1];
  const latestNum = Number(String(latestEp?.id || "ep0").replace(/^ep/i, ""));
  const expectedNextId = `ep${String(latestNum + 1).padStart(2, "0")}`;
  const expectedSlate = (slate.queue || []).find((q) => q.episode === expectedNextId);

  assert.ok(Array.isArray(nextBgmActs) && nextBgmActs.length === 1, "v12.3 nextBgmActs must emit strictly 1 single rotated track per episode");
  if (Array.isArray(latestEp?.bgmActs) && latestEp.bgmActs.length > 0) {
    assert.notEqual(
      nextBgmActs[0],
      latestEp.bgmActs[0],
      `nextBgmActs[0] must rotate away from ${latestEp.id} Act-1 opener (${latestEp.bgmActs[0]})`,
    );
  }
  if (expectedSlate) {
    assert.ok(
      slateEntry && slateEntry.episode === expectedNextId,
      `buildNextPrompt must return curated ${expectedNextId} slateEntry`,
    );
    assert.ok(
      prompt.includes(expectedSlate.title),
      `${expectedNextId.toUpperCase()} prompt must lock its curated title from data/curated_slate.json`,
    );
  }
  assert.ok(
    general.includes("data/curated_slate.json"),
    "general prompt must instruct reading data/curated_slate.json",
  );
  for (const [name, text] of [
    ["episode", prompt],
    ["general", general],
  ]) {
    assert.ok(text.includes("Blueprint Earth v12.3") || text.includes("v12.3 Bright Architectural Cyanotype"), `${name} prompt must reference v12.3`);
    assert.ok(text.includes("188 WPM") && text.includes("176 WPM") && text.includes('bgmMode="master"') && text.includes("0.88 to 1.10x"), `${name} prompt must reference v12.3 two-sided VO tempo lock and bgmMode=master`);
    assert.ok(text.includes("strictly 1 single continuous") && text.includes("bgmActCount strictly 1"), `${name} prompt must enforce single-track BGM per episode`);
    assert.ok(text.includes("bpe-scriptwriter") && text.includes("bpe-script-reviewer"), `${name} prompt must reference both script skills`);
    assert.ok(text.includes("bpe-thumbnail-art") && text.includes("qa_thumbnail.py") && text.includes("Gate A"), `${name} prompt must reference Nano Banana bpe-thumbnail-art, qa_thumbnail.py, and Gate A`);
    assert.ok(text.includes("BlueprintCompareBeat") && text.includes("StagedBlueprintChart") && text.includes("CadCalloutOverlay") && text.includes("BlueprintHeadlineReveal") && text.includes("BlueprintBarChart"), `${name} prompt must reference v12.3 components`);
    assert.equal(text.includes("**"), false, `${name} prompt must contain zero ** markdown symbols`);
    assert.equal(text.includes("##"), false, `${name} prompt must contain zero ## markdown headings`);
    assert.equal(text.includes("`"), false, `${name} prompt must contain zero backticks`);
  }
  assert.equal(/\bEP18\b|\bep18\b|\bEP20\b|\bep20\b|\bEP21\b|\bep21\b/.test(general), false, "general prompt must be episode-agnostic (no hardcoded EP18/EP20/EP21)");
});

test("v12.4 structural visual safety: SI-unit caps, Signal Crimson pills, descender-safe SplitFlap, corner-badge x-slash, BlueprintVersusBeat & craft elevations", () => {
  const v11Files = fs.readdirSync(V11_DIR).filter((f) => f.endsWith(".tsx"));
  for (const fname of v11Files) {
    const src = fs.readFileSync(path.join(V11_DIR, fname), "utf-8");
    assert.equal(/textTransform:\s*["']uppercase["']/.test(src), false, `${fname} must use formatBlueprintCaps instead of CSS uppercase`);
    assert.equal(/\bcrimsonText\b/.test(src), false, `${fname} must use crimsonPillBg + white ink instead of naked crimsonText`);
  }

  const kitSrc = fs.readFileSync(path.join(V11_DIR, "TactileDiagramKit.tsx"), "utf-8");
  assert.ok(kitSrc.includes('data-map-pin-crimson-pill="true"') && kitSrc.includes("V10_COLORS.crimsonPillBg"), "BlueprintMapCanvas must render accent pin tags inside high-contrast crimson pills");
  assert.ok(kitSrc.includes("fontSize * 1.62") && kitSrc.includes("paddingBottom: descenderPad") && kitSrc.includes("lineHeight: 1.18"), "BlueprintSplitFlap must enforce descender-safe 1.62x height and bottom padding");
  assert.ok(kitSrc.includes('placement?: "corner-badge" | "full"') && kitSrc.includes('kind === "x-slash" ? "corner-badge" : "full"'), "BlueprintMarkerAnnotate must default x-slash to safe corner-badge placement");
  assert.ok(kitSrc.includes("statBadge?: string") && kitSrc.includes("debunked?: boolean"), "BlueprintSpecCard must expose statBadge and debunked corner-badge props");
  assert.ok(kitSrc.includes("bpe-staged-area-") && kitSrc.includes("linearGradient"), "StagedBlueprintChart must render translucent progressive area gradient fill");
  assert.ok(kitSrc.includes('data-caliper-tick="true"'), "BlueprintBarChart must render leading-edge CAD caliper registration tick");
  assert.ok(kitSrc.includes("export const BlueprintVersusBeat") && kitSrc.includes('data-blueprint-versus-beat="true"'), "TactileDiagramKit must export BlueprintVersusBeat composite");

  const txtSrc = fs.readFileSync(path.join(V11_DIR, "BlueprintTextReveal.tsx"), "utf-8");
  assert.ok(txtSrc.includes('textWrap: "balance"') && txtSrc.includes("formatted.length > 36") && txtSrc.includes("fontSize * 0.9"), "BlueprintHeadlineReveal must enforce balanced wrapping and >36-char 0.90x auto-fit");

  const openSrc = fs.readFileSync(path.join(ROOT, "src", "components", "v6", "OpeningArchetypes.tsx"), "utf-8");
  assert.equal(/textTransform:\s*["']uppercase["']/.test(openSrc), false, "OpeningArchetypes must use formatBlueprintCaps instead of CSS uppercase");
  assert.ok(openSrc.includes("startFromSec?: number") && openSrc.includes("leftStartFromSec?: number"), "OpeningArchetypes must forward startFromSec to CinemaMediaPlate");

  const proofCardSrc = fs.readFileSync(path.join(V9_DIR, "PrimarySourceProofCard.tsx"), "utf-8");
  assert.ok(proofCardSrc.includes("isBlueprint ? FONTS.condensed : FONTS.serif") && proofCardSrc.includes("companionStickerSrc?: string"), "PrimarySourceProofCard blueprint theme must use condensed typography, crimson pills, and companionStickerSrc");
  assert.equal(/textTransform:\s*["']uppercase["']/.test(proofCardSrc), false, "PrimarySourceProofCard must use formatBlueprintCaps instead of CSS uppercase");
});
