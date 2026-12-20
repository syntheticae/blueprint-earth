import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("v6Transitions exports 6 zero-blur GPU transitions with zero CSS blur()", () => {
  const filePath = path.join(ROOT, "src", "components", "v6", "v6Transitions.tsx");
  assert.ok(fs.existsSync(filePath), "src/components/v6/v6Transitions.tsx must exist");
  const src = fs.readFileSync(filePath, "utf-8");
  for (const name of [
    "matchCutZoom",
    "shutterIrisWipe",
    "architecturalSplitPush",
    "hardBeatFlashCut",
    "blueprintFoldReveal",
    "directionalMaskSweep",
  ]) {
    assert.ok(src.includes(`export function ${name}`), `Missing transition export: ${name}`);
  }
  assert.equal(/filter:\s*.*blur\(/i.test(src), false, "v6Transitions MUST NOT use CSS blur()");
});

test("OpeningArchetypes matches episode_registry.json and bans cream default bg", () => {
  const reg = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "episode_registry.json"), "utf-8"));
  const filePath = path.join(ROOT, "src", "components", "v6", "OpeningArchetypes.tsx");
  assert.ok(fs.existsSync(filePath), "src/components/v6/OpeningArchetypes.tsx must exist");
  const src = fs.readFileSync(filePath, "utf-8");
  for (const arch of reg.openingArchetypes) {
    assert.ok(src.includes(`export const ${arch}`), `Missing opening component: ${arch}`);
  }
  assert.equal(/backgroundColor:\s*["']#F2EDE4["']/i.test(src), false, "OpeningArchetypes must never default to cream background");
});

test("ContinuousCameraStage keyframe interpolation helper clamps and holds accurately", async () => {
  const { interpolateCameraKeyframes } = await import("../src/components/v6/cameraMath.ts");
  const keyframes = [
    { frame: 0, fx: 400, fy: 300, zoom: 1.0 },
    { frame: 30, fx: 1000, fy: 500, zoom: 1.5 },
    { frame: 60, fx: 1000, fy: 500, zoom: 1.5 },
    { frame: 90, fx: 1600, fy: 700, zoom: 1.2 },
  ];
  assert.deepEqual(interpolateCameraKeyframes(0, keyframes), { fx: 400, fy: 300, zoom: 1.0 });
  assert.deepEqual(interpolateCameraKeyframes(45, keyframes), { fx: 1000, fy: 500, zoom: 1.5 });
  assert.deepEqual(interpolateCameraKeyframes(120, keyframes), { fx: 1600, fy: 700, zoom: 1.2 });
});

test("CinemaMediaPlate defaults gradeFilter to undefined for zero-cost pre-graded plates", () => {
  const src = fs.readFileSync(path.join(ROOT, "src", "components", "CinemaCameraRig.tsx"), "utf-8");
  assert.equal(src.includes('gradeFilter = "contrast(1.06) saturate(1.08)"'), false, "Remove default CSS gradeFilter overhead");
});

test("OpeningArchetypes respects SAFE_9X16 right-rail margin on vertical layouts", () => {
  const src = fs.readFileSync(path.join(ROOT, "src", "components", "v6", "OpeningArchetypes.tsx"), "utf-8");
  assert.ok(src.includes("SAFE_9X16"), "OpeningArchetypes must import and apply SAFE_9X16 right margin");
  assert.equal(src.includes("right: vertical ? 110"), false, "Must not encroach on 175px Reels/Shorts right rail");
  // v7.2 BlueprintUnfoldStage vertical safe-zone + Frame-0 live footage check
  assert.ok(src.includes("schematicPaths?: string[]"), "BlueprintUnfoldStage must support multi-path schematics");
  assert.ok(src.includes("interpolate(unfold, [0, 1], [0.64, 0.94]"), "BlueprintUnfoldStage must reveal live B-roll from Frame 0 with high luma spread");
  assert.ok(src.includes("subline?: string"), "v7.3 LiveFootageKineticSlam must support architectural subline");
});

test("v7.2+ MechanismSimKit exports ThermalGradientTube, LiveTelemetryWaveform, GeologicalStrataCrossSection, PressureWaveTube & CinemaCameraRig adds slow-dolly", () => {
  const kitSrc = fs.readFileSync(path.join(ROOT, "src", "components", "v6", "MechanismSimKit.tsx"), "utf-8");
  const idxSrc = fs.readFileSync(path.join(ROOT, "src", "components", "v6", "index.ts"), "utf-8");
  const rigSrc = fs.readFileSync(path.join(ROOT, "src", "components", "CinemaCameraRig.tsx"), "utf-8");
  assert.ok(kitSrc.includes("export const ThermalGradientTube"), "Missing ThermalGradientTube primitive");
  assert.ok(kitSrc.includes('gradientUnits="userSpaceOnUse"'), "ThermalGradientTube must use userSpaceOnUse so straight horizontal/vertical pipes render");
  assert.ok(kitSrc.includes("export const LiveTelemetryWaveform"), "Missing LiveTelemetryWaveform primitive");
  assert.ok(kitSrc.includes("export const GeologicalStrataCrossSection"), "Missing v7.3 GeologicalStrataCrossSection primitive");
  assert.ok(kitSrc.includes("export const PressureWaveTube"), "Missing v7.3 PressureWaveTube primitive");
  assert.ok(kitSrc.includes("export const OrbitalIlluminationArc"), "Missing v7.4 OrbitalIlluminationArc primitive");
  assert.ok(kitSrc.includes("export const VacuumRadiatorFinArray"), "Missing v7.4 VacuumRadiatorFinArray primitive");
  assert.ok(kitSrc.includes("export const GrainBoundaryCreepSim"), "Missing v7.5 GrainBoundaryCreepSim primitive");
  assert.ok(kitSrc.includes("export const BoundaryLayerCoolingFlow"), "Missing v7.5 BoundaryLayerCoolingFlow primitive");
  assert.ok(
    idxSrc.includes("ThermalGradientTube") &&
      idxSrc.includes("LiveTelemetryWaveform") &&
      idxSrc.includes("GeologicalStrataCrossSection") &&
      idxSrc.includes("PressureWaveTube") &&
      idxSrc.includes("OrbitalIlluminationArc") &&
      idxSrc.includes("VacuumRadiatorFinArray") &&
      idxSrc.includes("GrainBoundaryCreepSim") &&
      idxSrc.includes("BoundaryLayerCoolingFlow"),
    "v6/index.ts must export v7.2-v7.5 primitives",
  );
  assert.ok(rigSrc.includes('"slow-dolly"'), "CinemaCameraRig must support slow-dolly archival preset");
  assert.ok(rigSrc.includes("leftScrim?: boolean"), "v8 CinemaMediaPlate must support leftScrim over bright daytime B-roll");
});

test("v8 visual-first cinema kit exports BrollMontageReel, KineticPhraseSlam, GuidedCameraTour, VisualMetaphorStage & AnnotatedCutawayOverlay with zero CSS blur()", () => {
  const v8Dir = path.join(ROOT, "src", "components", "v8");
  const idxV8 = fs.readFileSync(path.join(v8Dir, "index.ts"), "utf-8");
  const idxV6 = fs.readFileSync(path.join(ROOT, "src", "components", "v6", "index.ts"), "utf-8");
  for (const name of [
    "BrollMontageReel",
    "KineticPhraseSlam",
    "GuidedCameraTour",
    "VisualMetaphorStage",
    "AnnotatedCutawayOverlay",
  ]) {
    const compPath = path.join(v8Dir, `${name}.tsx`);
    assert.ok(fs.existsSync(compPath), `Missing v8 component: ${compPath}`);
    const src = fs.readFileSync(compPath, "utf-8");
    assert.ok(src.includes(`export const ${name}`), `Missing export ${name}`);
    assert.equal(/filter:\s*.*blur\(/i.test(src), false, `${name} MUST NOT use per-frame CSS blur()`);
    assert.ok(idxV8.includes(name) && idxV6.includes(name), `${name} must be exported from v8/index.ts and v6/index.ts`);
  }
  const kitSrc = fs.readFileSync(path.join(ROOT, "src", "components", "v6", "MechanismSimKit.tsx"), "utf-8");
  assert.ok(
    kitSrc.includes("const panelW = compact ? 276 : 316;"),
    "BoundaryLayerCoolingFlow panelW must preserve widened non-overflowing telemetry box",
  );
  assert.ok(
    kitSrc.includes("export const AeroelasticFlutterSim") &&
      kitSrc.includes("export const CatenaryTensionLoadSim") &&
      idxV6.includes("AeroelasticFlutterSim") &&
      idxV6.includes("CatenaryTensionLoadSim"),
    "v8 bridge structural simulators must be exported from MechanismSimKit and v6/index.ts",
  );
  // Regression guards from Ep12 Critic Round-1 SVG geometry & safe-zone audit
  assert.ok(kitSrc.includes("const horizonBaseY = height - 80;"), "earth-curvature horizon must stay strictly above footer pill");
  assert.ok(kitSrc.includes("const leftTeethY = [-62, -30, 2, 34];"), "thermal-breathe comb teeth must be staggered/interleaved without overlapping");
  assert.ok(kitSrc.includes("const mainHangerTs =") && kitSrc.includes("const sideHangerTs ="), "catenary-load must render vertical suspender hangers");

  const dlhSrc = fs.readFileSync(path.join(ROOT, "src", "components", "DepthLayeredHero.tsx"), "utf-8");
  assert.ok(dlhSrc.includes("topOffsetPx?: number"), "DepthLayeredHero must support vertical topOffsetPx safe margin");

  const t1Src = fs.readFileSync(path.join(ROOT, "src", "episodes", "ep12", "Ep12Teaser1Vertical.tsx"), "utf-8");
  const t2Src = fs.readFileSync(path.join(ROOT, "src", "episodes", "ep12", "Ep12Teaser2Vertical.tsx"), "utf-8");
  assert.ok(t1Src.includes("SAFE_9X16.right") && t2Src.includes("SAFE_9X16.right"), "Ep12 vertical teasers must enforce SAFE_9X16 right rail");
  assert.equal(t1Src.includes("right: 152") || t2Src.includes("right: 152"), false, "Ep12 vertical teasers must not encroach on 175px right rail");
  assert.ok(t2Src.includes("topOffsetPx={182}"), "Ep12Teaser2Vertical DepthLayeredHero must clear Reels/Shorts top safe zone");

  for (let i = 1; i <= 6; i++) {
    const chSrc = fs.readFileSync(path.join(ROOT, "src", "episodes", "ep12", `Ep12Chapter0${i}.tsx`), "utf-8");
    const transitions = (chSrc.match(/<TransitionSeries\.Transition/g) || []).length;
    assert.ok(transitions >= 4, `Ep12Chapter0${i} must have >= 4 distinct zero-blur transitions (got ${transitions})`);
  }
});


