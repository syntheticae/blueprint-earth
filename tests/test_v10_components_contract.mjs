import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { clampFoleyCue } from "../src/components/v10/foleyMath.ts";
import { computeReuseStartSec } from "../src/components/v10/calloutMath.ts";
import { estimateBlueprintTextWidth, formatBlueprintCaps } from "../src/components/v10/siText.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const V10_DIR = path.join(ROOT, "src", "components", "v10");

const REQUIRED_V10_EXPORTS = [
  "formatBlueprintCaps",
  "estimateBlueprintTextWidth",
  "SvgLabelPill",
  "SvgHaloText",
  "projectCadPoint3D",
  "computeCameraAtFrame",
  "computeCameraTelemetry",
  "clampCalloutBox",
  "computeReuseStartSec",
  "BlueprintPaper",
  "DrawOnPath",
  "DimensionLine",
  "ForceVector",
  "CalloutTag",
  "MechanismPanel",
  "CadModel3D",
  "CadBlueprintEdges",
  "CinemaAudioBedV10",
  "clampFoleyCue",
  "SpecimenSpine",
  "BlueprintMechanismBeat",
  "DraftingDeskCompareBeat",
  "RealWorldProofBeat",
  "ShortsParadoxHookV10",
  "Blueprint3DCutawayStage",
  "Blueprint3DFieldStage",
];

test("v10 kit exports all required primitives, SpecimenSpine, 3-World templates, and ShortsParadoxHookV10", () => {
  const idx = fs.readFileSync(path.join(V10_DIR, "index.ts"), "utf-8");
  for (const sym of REQUIRED_V10_EXPORTS) {
    assert.ok(idx.includes(sym), `v10/index.ts missing export ${sym}`);
  }
});

test("CinemaAudioBedV10 forbids ambienceFile and infinite Audio loop props", () => {
  const src = fs.readFileSync(path.join(V10_DIR, "CinemaAudioBedV10.tsx"), "utf-8");
  assert.equal(/\bambienceFile\b/.test(src), false, "CinemaAudioBedV10 must not accept ambienceFile");
  assert.equal(/<Audio\b[^>]*\bloop\b/s.test(src), false, "CinemaAudioBedV10 must not render looping <Audio>");
});

test("clampFoleyCue bounds oversized duration, loud volume, tiny fade, and past-end cues", () => {
  const clamped = clampFoleyCue(
    { startFrame: 30, durationFrames: 400, file: "audio/sfx/chalk_draw.wav", volume: 0.9, fadeFrames: 2 },
    300,
  );
  assert.deepEqual(clamped, {
    startFrame: 30,
    durationFrames: 120,
    file: "audio/sfx/chalk_draw.wav",
    volume: 0.16,
    fadeFrames: 10,
  });

  const tailTrimmed = clampFoleyCue(
    { startFrame: 290, durationFrames: 40, file: "audio/sfx/breaker_snap.wav", volume: 0.12, fadeFrames: 12 },
    300,
  );
  assert.equal(tailTrimmed.durationFrames, 10);
  assert.equal(tailTrimmed.fadeFrames, 5);

  assert.equal(clampFoleyCue({ startFrame: 305, durationFrames: 20, file: "a.wav" }, 300), null);
  assert.equal(clampFoleyCue({ startFrame: 10, durationFrames: 0, file: "a.wav" }, 300), null);
});

test("all v10 components satisfy --gl=swangle, zero-blur, zero-feTurbulence, and determinism guardrails", () => {
  const files = fs.readdirSync(V10_DIR).filter((f) => f.endsWith(".tsx"));
  assert.ok(files.length >= 10, "Expected at least 10 v10 TSX component files");
  for (const fname of files) {
    const src = fs.readFileSync(path.join(V10_DIR, fname), "utf-8");
    assert.equal(/filter:\s*.*blur\(/i.test(src), false, `${fname} must not use CSS blur()`);
    assert.equal(/<feTurbulence\b/.test(src), false, `${fname} must not use <feTurbulence>`);
    assert.equal(/<ContactShadows\b/.test(src), false, `${fname} must not use <ContactShadows>`);
    assert.equal(/<Environment\b/.test(src), false, `${fname} must not use <Environment>`);
    assert.equal(/<MeshTransmissionMaterial\b/.test(src), false, `${fname} must not use <MeshTransmissionMaterial>`);
    assert.equal(/\buseFrame\s*\(/.test(src), false, `${fname} must not use useFrame()`);
    assert.equal(/\bMath\.random\s*\(/.test(src), false, `${fname} must not use Math.random()`);
  }
  const cadSrc = fs.readFileSync(path.join(V10_DIR, "CadModel3D.tsx"), "utf-8");
  assert.ok(cadSrc.includes("dpr={1}"), "CadModel3D must pin dpr={1}");
  assert.ok(cadSrc.includes("localClippingEnabled"), "CadModel3D must configure localClippingEnabled");
  assert.ok(cadSrc.includes('from "@remotion/three"') && cadSrc.includes("<ThreeCanvas"), "CadModel3D must use Remotion <ThreeCanvas> for --gl=swangle");
  assert.equal(/<Canvas\b/.test(cadSrc), false, "CadModel3D must never use raw R3F <Canvas>");
});

test("ShortsParadoxHookV10 enforces SAFE_9X16, X-ray wipe, vector lock, and micro-foley hits", () => {
  const src = fs.readFileSync(path.join(V10_DIR, "ShortsParadoxHookV10.tsx"), "utf-8");
  assert.ok(src.includes("SAFE_9X16"), "ShortsParadoxHookV10 must respect SAFE_9X16");
  assert.ok(src.includes("clipPath"), "ShortsParadoxHookV10 must include animated X-ray clipPath wipe");
  assert.ok(src.includes("breaker_snap.wav") && src.includes("sub_drop.wav"), "ShortsParadoxHookV10 must include micro-foley hits");
  assert.ok(src.includes("ForceVector") && src.includes("CalloutTag"), "ShortsParadoxHookV10 must lock onto contradiction with ForceVector & CalloutTag");
  assert.ok(src.includes("targetX > 500") || src.includes("boxOnLeft"), "ShortsParadoxHookV10 must place CalloutTag on safe side to prevent right-rail clipping");

  const bmSrc = fs.readFileSync(path.join(V10_DIR, "BlueprintMechanismBeat.tsx"), "utf-8");
  assert.ok(bmSrc.includes("overlays?:"), "BlueprintMechanismBeat must expose full-frame overlays slot for CalloutTag");
});

test("v12.4 formatBlueprintCaps preserves canonical SI units, Greek symbols, isotopes & equations while uppercasing prose", () => {
  assert.equal(formatBlueprintCaps("Weak gravity lifts it to 10.23 MHz"), "WEAK GRAVITY LIFTS IT TO 10.23 MHz");
  assert.equal(formatBlueprintCaps("Detuned −4.57 mHz in cleanroom"), "DETUNED −4.57 mHz IN CLEANROOM");
  assert.equal(formatBlueprintCaps("Inside the 6.835 GHz vapor core"), "INSIDE THE 6.835 GHz VAPOR CORE");
  assert.equal(formatBlueprintCaps("Net +38.64 μs / day = 11.4 km drift"), "NET +38.64 μs / DAY = 11.4 km DRIFT");
  assert.equal(formatBlueprintCaps("±2 ns quantum pendulum · 67–85 ms flight"), "±2 ns QUANTUM PENDULUM · 67–85 ms FLIGHT");
  assert.equal(formatBlueprintCaps("0.06 g gravity well · ±45 ns (±14 m)"), "0.06 g GRAVITY WELL · ±45 ns (±14 m)");
  assert.equal(formatBlueprintCaps("c = 299,792,458 m/s · 30 cm / ns"), "c = 299,792,458 m/s · 30 cm / ns");
  assert.equal(formatBlueprintCaps("Δt = F · e ≤ 0.02 · sin(E) live"), "Δt = F · e ≤ 0.02 · sin(E) LIVE");
  assert.equal(formatBlueprintCaps("Rb-87 core · H2O plume · 300°C"), "Rb-87 CORE · H2O PLUME · 300°C");
  assert.equal(formatBlueprintCaps("200 m tower · 20 cm wall · 14,000 km/h"), "200 m TOWER · 20 cm WALL · 14,000 km/h");
  assert.equal(formatBlueprintCaps("2,000 MW output · 120 kPa · 95 dB · 10⁻⁹ s"), "2,000 MW OUTPUT · 120 kPa · 95 dB · 10⁻⁹ s");
  assert.equal(formatBlueprintCaps("12 pm bar pressure at 3 bar"), "12 PM BAR PRESSURE AT 3 bar");
  assert.equal(formatBlueprintCaps("10.22999999543 MHz vs 4.57 mHz"), "10.22999999543 MHz VS 4.57 mHz");
  assert.equal(formatBlueprintCaps("56,000 hp · 200 t/s · 200 m³/s"), "56,000 hp · 200 t/s · 200 m³/s");
  assert.equal(formatBlueprintCaps("Discharge volume (million m³) · 5 atm · 100 km²"), "DISCHARGE VOLUME (MILLION m³) · 5 atm · 100 km²");
  assert.equal(formatBlueprintCaps("3 nm InGaN/GaN · 160 lm/W · 10¹⁰ cm⁻² · Mg-H · 10⁸ Ω·cm"), "3 nm InGaN/GaN · 160 lm/W · 10¹⁰ cm⁻² · Mg-H · 10⁸ Ω·cm");
  assert.equal(formatBlueprintCaps("20 nm AlN buffer on Al2O3 vs ZnSe/GaAs gap"), "20 nm AlN BUFFER ON Al2O3 VS ZnSe/GaAs GAP");
  assert.equal(formatBlueprintCaps("Why Mg-GaN & Mg + H under YAG:Ce dome blocked p-GaN (+h / e-)"), "WHY Mg-GaN & Mg + H UNDER YAG:Ce DOME BLOCKED p-GaN (+h / e-)");
  assert.equal(formatBlueprintCaps("80 mil HDPE · 10⁻⁷ cm/s clay · 0.3 L/day · pH 5.5 · 900 kg/m³"), "80 mil HDPE · 10⁻⁷ cm/s CLAY · 0.3 L/day · pH 5.5 · 900 kg/m³");
  assert.equal(formatBlueprintCaps("Bare 60 cm clay (1 ha area) · 890 ha site"), "BARE 60 cm CLAY (1 ha AREA) · 890 ha SITE");
  assert.equal(formatBlueprintCaps("50% CH4 / 45% CO2 / trace H2S & VOCs vs O2 runaway"), "50% CH4 / 45% CO2 / TRACE H2S & VOCs VS O2 RUNAWAY");
  assert.equal(formatBlueprintCaps("12 GHz Ku-band · λ/2 = 12.5 mm · +33 dBi · cos(θ) = 0.50 · 20.8 ps · SiGe 10 Gbps"), "12 GHz Ku-band · λ/2 = 12.5 mm · +33 dBi · cos(θ) = 0.50 · 20.8 ps · SiGe 10 Gbps");
  assert.equal(formatBlueprintCaps("50 mm/h rain fade · 270 kHz Doppler · 500 Mbps Ka-band"), "50 mm/h RAIN FADE · 270 kHz DOPPLER · 500 Mbps Ka-band");

  const tactileSrc = fs.readFileSync(path.join(ROOT, "src", "components", "v11", "TactileDiagramKit.tsx"), "utf-8");
  assert.ok(tactileSrc.includes("fontFamily: V10_FONTS.body") && tactileSrc.includes("color: V10_COLORS.line"), "BlueprintSpecCard direct-grid must set default white body typography");

  assert.ok(estimateBlueprintTextWidth("10.23 MHz", 20, "mono") > estimateBlueprintTextWidth("10.23 MHz", 20, "condensed"));
  assert.equal(estimateBlueprintTextWidth("", 20, "mono"), 0);
});

test("v12.4 SvgPrimitives, BlueprintPaper parallax, startFromSec/trimBefore, and high-contrast crimson defaults are wired", () => {
  const svgSrc = fs.readFileSync(path.join(V10_DIR, "SvgPrimitives.tsx"), "utf-8");
  assert.ok(svgSrc.includes("export const SvgLabelPill") && svgSrc.includes("export const SvgHaloText"), "SvgPrimitives must export SvgLabelPill & SvgHaloText");
  assert.ok(svgSrc.includes('paintOrder="stroke"'), "SvgHaloText must apply paintOrder='stroke'");
  assert.ok(svgSrc.includes("V10_COLORS.crimsonPillBg"), "SvgLabelPill must use Signal Crimson pill background");

  const paperSrc = fs.readFileSync(path.join(V10_DIR, "BlueprintPaper.tsx"), "utf-8");
  assert.ok(paperSrc.includes("driftFactor") && paperSrc.includes("backgroundPosition"), "BlueprintPaper must support subtle driftFactor grid parallax");

  const proofSrc = fs.readFileSync(path.join(V10_DIR, "RealWorldProofBeat.tsx"), "utf-8");
  const rigSrc = fs.readFileSync(path.join(ROOT, "src", "components", "CinemaCameraRig.tsx"), "utf-8");
  assert.ok(proofSrc.includes("startFromSec?: number") && proofSrc.includes("startFromSec={startFromSec}"), "RealWorldProofBeat must forward startFromSec");
  assert.ok(rigSrc.includes("startFromSec?: number") && rigSrc.includes("trimBefore={trimBeforeFrames}"), "CinemaMediaPlate must map startFromSec to @remotion/media trimBefore");

  assert.equal(computeReuseStartSec(0, 4.0, 7.0), 0);
  const secondStart = computeReuseStartSec(1, 4.0, 7.0);
  assert.ok(secondStart >= 1.5 && secondStart + 4.0 <= 6.85, `Expected safe staggered offset, got ${secondStart}`);
  assert.equal(computeReuseStartSec(1, 6.8, 7.0), 0, "Insufficient headroom must safely clamp to 0 without freezing EOF");

  // Active v10 components must never regress to CSS textTransform: uppercase or naked crimsonText on blue
  for (const fname of [
    "CadCalloutOverlay.tsx",
    "CadModel3D.tsx",
    "ForceVector.tsx",
    "DimensionLine.tsx",
    "SpecimenSpine.tsx",
    "RealWorldProofBeat.tsx",
    "CalloutTag.tsx",
    "MechanismPanel.tsx",
    "ShortsParadoxHookV10.tsx",
  ]) {
    const src = fs.readFileSync(path.join(V10_DIR, fname), "utf-8");
    assert.equal(/textTransform:\s*["']uppercase["']/.test(src), false, `${fname} must use formatBlueprintCaps instead of CSS uppercase`);
    assert.equal(/\bcrimsonText\b/.test(src), false, `${fname} must use crimsonPillBg + white ink instead of naked crimsonText`);
  }

  assert.equal(formatBlueprintCaps("hy-100 Ni-Cr-Mo hull · 3.0 MPa · 20 kt"), "HY-100 Ni-Cr-Mo HULL · 3.0 MPa · 20 kt");
  assert.equal(formatBlueprintCaps("Ni-Al-Cu pump-jet · 95 dB · 0.8 kPa"), "Ni-Al-Cu PUMP-JET · 95 dB · 0.8 kPa");
  assert.equal(formatBlueprintCaps("Al₂O₃ porcelain · 180 MN·m torque · 420 kN·m"), "Al₂O₃ PORCELAIN · 180 MN·m TORQUE · 420 kN·m");
  assert.equal(formatBlueprintCaps("100 Ω·m damp clay vs 3,000 Ω·m granite · 13 kΩ · 10 MΩ · 5 mΩ · 6 kV/m"), "100 Ω·m DAMP CLAY VS 3,000 Ω·m GRANITE · 13 kΩ · 10 MΩ · 5 mΩ · 6 kV/m");
  assert.equal(formatBlueprintCaps("30 t fighter · 260 km/h · 29 m/s² · 100 MW · 121 MJ · 350 kN · 40 bar · 250°C · 1 ms · 6,400 rpm · E = ½ · I · ω²"), "30 t FIGHTER · 260 km/h · 29 m/s² · 100 MW · 121 MJ · 350 kN · 40 bar · 250°C · 1 ms · 6,400 rpm · E = ½ · I · ω²");
  assert.equal(formatBlueprintCaps("coriolis shift (pm) · 0.01 nm · 100 aF · 0.1 fF · 1 mbar · 10 °/h · 90 °/s · SF6 · C4F8 · He-Ne"), "CORIOLIS SHIFT (pm) · 0.01 nm · 100 aF · 0.1 fF · 1 mbar · 10 °/h · 90 °/s · SF6 · C4F8 · He-Ne");
  assert.equal(formatBlueprintCaps("10 bar = 1.0 N/mm² · 15 L/min diver · 0.25 °C/bar chill"), "10 bar = 1.0 N/mm² · 15 L/min DIVER · 0.25 °C/bar CHILL");
  assert.equal(formatBlueprintCaps("200-bar tank drains < 3 min"), "200-bar TANK DRAINS < 3 min");
  assert.equal(formatBlueprintCaps("100\u00A0m street rig → 300+\u00A0m towers"), "100\u00A0m STREET RIG → 300+\u00A0m TOWERS");
  assert.equal(formatBlueprintCaps("300+ m cities · 10+ MN·m · 80+ t · 200+ bar"), "300+ m CITIES · 10+ MN·m · 80+ t · 200+ bar");

  const bpPrimSrc = fs.readFileSync(path.join(ROOT, "src", "components", "BlueprintPrimitives.tsx"), "utf-8");
  assert.ok(
    bpPrimSrc.includes("formatBlueprintCaps(w.word)"),
    "DocumentarySubtitles karaoke9x16 must use formatBlueprintCaps(w.word) instead of destructive CSS uppercase",
  );

  const tactileSrc = fs.readFileSync(path.join(ROOT, "src", "components", "v11", "TactileDiagramKit.tsx"), "utf-8");
  assert.ok(
    tactileSrc.includes("isNearVertical") && tactileSrc.includes("horizBow") && tactileSrc.includes("labelX"),
    "BlueprintMapCanvas must bow near-vertical arcs horizontally and offset their flow pills",
  );
  assert.ok(
    tactileSrc.includes("resolvedLabelY") && tactileSrc.includes("bestClearance"),
    "StagedBlueprintChart must resolve crossing-curve label sides dynamically and dock callouts by max clearance",
  );
});

test("v12.5 tokens.ts exposes obsidian-lab high-contrast BlueprintTone while keeping NBE firewall", () => {
  const tokSrc = fs.readFileSync(path.join(V10_DIR, "tokens.ts"), "utf-8");
  assert.ok(tokSrc.includes('"obsidian-lab"'), "BlueprintTone & V10_BLUEPRINT_TONES must define obsidian-lab");
  assert.ok(tokSrc.includes("#121A26") && tokSrc.includes("#090E16"), "obsidian-lab must define #121A26 -> #090E16 graphite lab stops");
  assert.equal(/#FAFAF7\b/i.test(tokSrc), false, "Blueprint tokens must never leak NBE warm cream paper (#FAFAF7)");
});

test("v12.6 active shared component dirs forbid raw CSS textTransform uppercase (use SI-safe formatBlueprintCaps)", () => {
  const activeDirs = [
    path.join(ROOT, "src", "components", "v10"),
    path.join(ROOT, "src", "components", "v11"),
    path.join(ROOT, "src", "components", "v6"),
  ];
  const exemptFiles = new Set(["BpeV10Showcase.tsx"]);
  for (const dir of activeDirs) {
    for (const fname of fs.readdirSync(dir).filter((f) => f.endsWith(".tsx") && !exemptFiles.has(f))) {
      const src = fs.readFileSync(path.join(dir, fname), "utf-8");
      assert.equal(
        /textTransform:\s*["']uppercase["']/.test(src),
        false,
        `${path.relative(ROOT, path.join(dir, fname))} must use formatBlueprintCaps instead of raw CSS textTransform: "uppercase"`,
      );
    }
  }
  for (const coreFile of ["BlueprintPrimitives.tsx", "DepthLayeredHero.tsx"]) {
    const p = path.join(ROOT, "src", "components", coreFile);
    const src = fs.readFileSync(p, "utf-8");
    assert.equal(
      /textTransform:\s*["']uppercase["']/.test(src),
      false,
      `src/components/${coreFile} must use formatBlueprintCaps instead of raw CSS textTransform: "uppercase"`,
    );
  }
});


