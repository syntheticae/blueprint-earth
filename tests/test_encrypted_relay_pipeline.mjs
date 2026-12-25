import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const { encryptFile, decryptFile, sha256File } = require("../scripts/artifact-crypto.js");
const { checkPathViolations, scanFiles } = require("../scripts/preflight-public-repo.js");
const { isLockStale, checkQueueCap, reconcileLockQueue, syncEpisodeSidecars } = require("../scripts/sync-to-laptop.js");
const { computeNextRotation, buildEpisodeSheetCluster } = require("../scripts/sync-sheet-episode.js");
const { buildNextPrompt } = require("../scripts/next-remote-prompt.js");

test("artifact-crypto AES-256-GCM streaming round-trip, wrong passphrase & tamper rejection", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "be-crypto-test-"));
  try {
    const srcFile = path.join(tmpDir, "sample.mp4");
    const encFile = path.join(tmpDir, "sample.mp4.enc");
    const decFile = path.join(tmpDir, "sample_dec.mp4");
    const payload = Buffer.alloc(192 * 1024);
    for (let i = 0; i < payload.length; i += 1) payload[i] = (i * 31 + 7) & 0xff;
    fs.writeFileSync(srcFile, payload);

    const pass = "UnitTest_StrongPassphrase_2026_AES256GCM";
    const encRes = await encryptFile(srcFile, encFile, pass);
    assert.equal(encRes.cipher, "AES-256-GCM");
    assert.equal(encRes.plainBytes, payload.length);
    assert.equal(encRes.encryptedBytes, payload.length + 52); // 8 magic + 16 salt + 12 iv + 16 tag
    assert.equal(await sha256File(srcFile), encRes.plainSha256);

    // Valid decrypt + SHA-256 match
    const decRes = await decryptFile(encFile, decFile, pass, { expectedSha256: encRes.plainSha256 });
    assert.equal(decRes.plainBytes, payload.length);
    assert.equal(decRes.plainSha256, encRes.plainSha256);
    assert.deepEqual(fs.readFileSync(decFile), payload);

    // Wrong passphrase must fail and leave zero .part file
    const badOut = path.join(tmpDir, "bad_pass.mp4");
    await assert.rejects(() => decryptFile(encFile, badOut, "WrongPassphrase_1234567890"));
    assert.equal(fs.existsSync(badOut), false);
    assert.equal(fs.existsSync(`${badOut}.part`), false);

    // Single flipped byte in ciphertext must fail GCM authTag verification
    const tamperedEnc = path.join(tmpDir, "tampered.mp4.enc");
    const rawEnc = fs.readFileSync(encFile);
    rawEnc[48] ^= 0x01;
    fs.writeFileSync(tamperedEnc, rawEnc);
    const tamperOut = path.join(tmpDir, "tampered_dec.mp4");
    await assert.rejects(() => decryptFile(tamperedEnc, tamperOut, pass));
    assert.equal(fs.existsSync(tamperOut), false);
    assert.equal(fs.existsSync(`${tamperOut}.part`), false);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("preflight-public-repo catches forbidden paths and leaked secrets cleanly", () => {
  const pathHits = checkPathViolations([
    ".env",
    ".env.local",
    ".env.example",
    "studio-brain/state/lock.json",
    "Final/Ep10_Master_16x9.mp4",
    "public/media/ep09/broll_01_tunnel_pov_4k.mp4",
    "public/audio/ep10/ch01.wav",
    "out/test.mp4.enc",
  ]);
  const hitRules = pathHits.map((h) => h.rule);
  assert.ok(hitRules.includes("env_secret_file"));
  assert.ok(hitRules.includes("private_brain_subdir"));
  assert.ok(hitRules.includes("final_rendered_mp4"));
  assert.ok(hitRules.includes("uncompressed_ep02plus_wav"));
  assert.ok(hitRules.includes("encrypted_or_partial_artifact"));
  // Allowed paths must NOT trigger violations
  assert.equal(pathHits.some((h) => h.file === ".env.example"), false);
  assert.equal(pathHits.some((h) => h.file === "public/media/ep09/broll_01_tunnel_pov_4k.mp4"), false);

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "be-preflight-test-"));
  try {
    const leaky = path.join(tmpDir, "leaky.txt");
    const fakeKey = "AI" + "za" + "12345678901234567890123456789012345";
    const fakeAlias = "blueprint" + "-vps";
    fs.writeFileSync(
      leaky,
      [
        "https://docs.google.com/spreadsheets/d/1234567890abcdefghij1234567890/edit",
        `key=${fakeKey}`,
        `host=${fakeAlias}`,
        "secret=SuperSecretSheetId999",
      ].join("\n"),
      "utf8",
    );
    const contentHits = scanFiles(["leaky.txt"], tmpDir, [{ label: "env_secret_sheet", literal: "SuperSecretSheetId999" }]);
    const rules = new Set(contentHits.map((h) => h.rule));
    assert.ok(rules.has("google_sheet_url"));
    assert.ok(rules.has("google_api_key"));
    assert.ok(rules.has("vps_ssh_alias"));
    assert.ok(rules.has("env_secret_sheet"));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("Smart Queue Cap, stale lock healing, refresh-queue reconciliation, and next prompt", () => {
  const now = "2026-12-20T12:00:00.000Z";
  assert.equal(isLockStale({ startedUtc: "2026-12-20T08:00:00.000Z" }, Date.parse(now)), true);
  assert.equal(isLockStale({ startedUtc: "2026-12-20T11:30:00.000Z" }, Date.parse(now)), false);

  const capBlocked = checkQueueCap({ maxParkedEpisodes: 3, parkedEpisodes: ["ep10", "ep11", "ep12"] });
  assert.equal(capBlocked.blocked, true);
  assert.equal(capBlocked.remainingSlots, 0);

  const rec = reconcileLockQueue(
    {
      schemaVersion: 1,
      maxParkedEpisodes: 3,
      activeSession: { episode: "ep10", startedUtc: "2026-12-20T07:00:00.000Z" },
      parkedEpisodes: ["ep10", "ep11"],
    },
    {
      schemaVersion: 1,
      runs: [
        { episode: "ep10", status: "parked_on_vps" },
        { episode: "ep11", status: "parked_on_vps" },
      ],
    },
    ["ep11"],
    now,
  );
  assert.equal(rec.healedStaleLock, true);
  assert.equal(rec.lock.activeSession, null);
  assert.deepEqual(rec.lock.parkedEpisodes, ["ep11"]);
  assert.equal(rec.pendingRuns.runs[0].status, "synced_to_laptop");
  assert.equal(rec.pendingRuns.runs[1].status, "parked_on_vps");

  assert.equal(
    computeNextRotation(
      ["LiveFootageKineticSlam", "MacroPortalZoom", "TelemetryCountdownHook", "SplitCompareReveal", "BlueprintUnfoldStage"],
      "LiveFootageKineticSlam",
    ),
    "MacroPortalZoom  →  TelemetryCountdownHook  →  SplitCompareReveal",
  );

  const nextInfo = buildNextPrompt(ROOT);
  assert.match(nextInfo.nextCode, /^EP\d{2,}$/);
  assert.ok(nextInfo.prompt.includes("studio-brain/runbook/cycle.md"));
  assert.ok(nextInfo.prompt.includes("--proof-only --keep-cloud"));
  assert.ok(nextInfo.prompt.includes("preflight-public-repo.js"));
});

test("syncEpisodeSidecars mirrors metadata and dual SRT files idempotently into Final/Episode XX without overwriting", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "be-sidecar-test-"));
  try {
    const brainEpDir = path.join(tmpDir, "brain", "episodes");
    const finalDir = path.join(tmpDir, "Final");
    const ep15Dir = path.join(finalDir, "Episode 15");
    fs.mkdirSync(brainEpDir, { recursive: true });
    fs.mkdirSync(ep15Dir, { recursive: true });

    fs.writeFileSync(path.join(brainEpDir, "Ep15_Metadata.json"), '{"primaryTitle":"Test"}\n', "utf8");
    fs.writeFileSync(path.join(brainEpDir, "Ep15_Master_16x9.en.srt"), "1\n00:00:00,000 --> 00:00:02,000\nHello\n", "utf8");
    fs.writeFileSync(path.join(brainEpDir, "Ep15_Master_16x9.id.srt"), "1\n00:00:00,000 --> 00:00:02,000\nHalo\n", "utf8");
    // Pre-existing edited EN SRT must NOT be overwritten
    fs.writeFileSync(path.join(ep15Dir, "Ep15_Master_16x9.en.srt"), "CUSTOM_EN\n", "utf8");

    const res1 = syncEpisodeSidecars("ep15", {
      brainDir: path.join(tmpDir, "brain"),
      finalDir,
      rootDir: tmpDir,
      runSrtFallback: false,
    });
    assert.deepEqual(res1.copied.sort(), ["Ep15_Master_16x9.id.srt", "Ep15_Metadata.json"]);
    assert.equal(fs.readFileSync(path.join(ep15Dir, "Ep15_Master_16x9.en.srt"), "utf8"), "CUSTOM_EN\n");
    assert.ok(fs.readFileSync(path.join(ep15Dir, "Ep15_Master_16x9.id.srt"), "utf8").includes("Halo"));

    const res2 = syncEpisodeSidecars("ep15", {
      brainDir: path.join(tmpDir, "brain"),
      finalDir,
      rootDir: tmpDir,
      runSrtFallback: false,
    });
    assert.deepEqual(res2.copied, []);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("buildEpisodeSheetCluster keeps legacy 3-row cluster for Ep14 and builds 4-row cluster for v9.1 Ep15", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "be-sheet-cluster-"));
  try {
    const legacy = buildEpisodeSheetCluster({
      epCode: "EP14",
      epCap: "Ep14",
      lastNo: 39,
      meta: { pipelineVersion: "v8.3", primaryTitle: "Deep Geothermal", openingArchetype: "LiveFootageKineticSlam" },
      regEntry: {},
      finalDir: tmpDir,
    });
    assert.equal(legacy.isV91Shorts, false);
    assert.equal(legacy.rows.length, 3);
    assert.deepEqual(legacy.rows.map((r) => r[1]), ["EP14", "EP14-T1", "EP14-T2"]);
    assert.equal(legacy.dashboardVerticalSummary, "2 Reels/Shorts");

    const v91 = buildEpisodeSheetCluster({
      epCode: "EP15",
      epCap: "Ep15",
      lastNo: 42,
      meta: {
        pipelineVersion: "v9.1",
        primaryTitle: "Why Ships Have A Giant Bulb Under The Front",
        openingArchetype: "MacroPortalZoom",
        short1Title: "How One Underwater Bulb Cuts Fuel 15%",
        short1Caption: "Standalone explainer 1",
        short2Title: "Why Freighters Cancel Their Own Waves",
        short2Caption: "Standalone explainer 2",
        productionTiming: {
          totalCycleMinutes: 165.7,
          cloudRenderMinutes: 20.6,
          criticFinalScore: 97,
        },
      },
      regEntry: {},
      finalDir: tmpDir,
    });
    assert.equal(v91.isV91Shorts, true);
    assert.equal(v91.rows.length, 4);
    assert.deepEqual(v91.rows.map((r) => r[1]), ["EP15", "EP15-T1", "EP15-S1", "EP15-S2"]);
    assert.deepEqual(v91.rows.map((r) => r[3]), [
      "16:9 Long-Form",
      "9:16 Funnel Teaser",
      "9:16 Explainer Short",
      "9:16 Explainer Short",
    ]);
    assert.equal(v91.dashboardVerticalSummary, "1 Teaser + 2 Shorts");
    assert.ok(String(v91.rows[0][12]).includes("Prod: 165.7m | Cloud 20.6m · Critic 97/100"));

    const ep17 = buildEpisodeSheetCluster({
      epCode: "EP17",
      epCap: "Ep17",
      lastNo: 45,
      meta: {
        pipelineVersion: "v9.2",
        primaryTitle: "Why Deep Tunnels Never Collapse",
        openingArchetype: "BlueprintUnfoldStage",
        short1Title: "How Tunnels Hold Back 300m of Rock",
        short1Caption: "Standalone explainer 1",
        short2Title: "Why Concrete Rings Crack Less Than Steel",
        short2Caption: "Standalone explainer 2",
      },
      regEntry: {},
      finalDir: tmpDir,
    });
    assert.equal(ep17.isV91Shorts, true);
    assert.equal(ep17.rows.length, 3);
    assert.deepEqual(ep17.rows.map((r) => r[0]), [46, 47, 48]);
    assert.deepEqual(ep17.rows.map((r) => r[1]), ["EP17", "EP17-S1", "EP17-S2"]);
    assert.equal(ep17.dashboardVerticalSummary, "2 Standalone Shorts");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
