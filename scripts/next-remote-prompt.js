#!/usr/bin/env node
"use strict";

/**
 * Blueprint Earth — Next-Episode Remote Antigravity (Neon XHigh) Prompt Generator.
 *
 * Reads `data/episode_registry.json`, `studio-brain/state/lock.json`, and
 * `evolution-log.md` to emit a clean, ready-to-paste prompt for manual Remote
 * Antigravity (model: Neon XHigh) sessions.
 *
 * Usage:
 *   node scripts/next-remote-prompt.js          # print prompt
 *   node scripts/next-remote-prompt.js --copy   # print + copy to Windows clipboard
 */

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { checkQueueCap } = require("./sync-to-laptop");

const ROOT = path.resolve(__dirname, "..");

function buildNextPrompt(rootDir = ROOT) {
  const regPath = path.join(rootDir, "data", "episode_registry.json");
  const lockPath = path.join(rootDir, "studio-brain", "state", "lock.json");
  const evoPath = path.join(rootDir, ".agents", "skills", "blueprint-earth-pipeline", "references", "evolution-log.md");

  const reg = JSON.parse(fs.readFileSync(regPath, "utf8"));
  const lock = fs.existsSync(lockPath)
    ? JSON.parse(fs.readFileSync(lockPath, "utf8"))
    : { maxParkedEpisodes: 10, parkedEpisodes: [], activeSession: null };

  const completed = (reg.episodes || []).filter((e) => e.status === "completed");
  const lastEp = completed[completed.length - 1] || { id: "ep00", openingArchetype: "" };
  const lastNum = Number((lastEp.id || "ep00").replace(/\D+/g, "")) || 0;
  const nextNum = String(lastNum + 1).padStart(2, "0");
  const nextId = `ep${nextNum}`;
  const nextCode = `EP${nextNum}`;

  const pool = reg.openingArchetypes || [
    "LiveFootageKineticSlam",
    "MacroPortalZoom",
    "TelemetryCountdownHook",
    "SplitCompareReveal",
    "BlueprintUnfoldStage",
  ];
  const prevIdx = pool.indexOf(lastEp.openingArchetype);
  const nextArchetype = pool[prevIdx >= 0 ? (prevIdx + 1) % pool.length : 0];

  let latestRow = "(read evolution-log.md)";
  if (fs.existsSync(evoPath)) {
    const rows = fs
      .readFileSync(evoPath, "utf8")
      .split(/\r?\n/)
      .filter((ln) => ln.trim().startsWith("| **"));
    if (rows.length > 0) latestRow = rows[rows.length - 1].trim();
  }

  const cap = checkQueueCap(lock);
  const warnBanner = cap.blocked
    ? `⚠️ SMART QUEUE CAP REACHED (${cap.parkedCount}/${cap.maxParkedEpisodes} parked: ${lock.parkedEpisodes.join(", ")}). Run BlueprintEarth_Sync.bat [1] on laptop before starting!\n\n`
    : "";

  const prompt = [
    `Jalankan siklus produksi flagship Blueprint Earth v9.1 **${nextCode}** (\`${nextId}\`) di sesi Remote (Neon XHigh) mengikuti \`studio-brain/runbook/cycle.md\` dan 100% aturan \`AGENTS.md\` + \`references/v9-cinema-standards.md\`:`,
    ``,
    `1. **Pre-Flight & Smart Queue Gate:** Pull \`syntheticae/blueprint-earth\` + \`studio-brain/\` (\`syntheticae/blueprint-earth-brain\`), cek \`studio-brain/state/lock.json\` (Smart Queue Cap \`${cap.parkedCount}/${cap.maxParkedEpisodes}\`), klaim \`activeSession\`, lalu warisi 100% pelajaran dari \`${lastEp.id.toUpperCase()}\` di \`evolution-log.md\`.`,
    `2. **Topik, Packaging & Rotasi Opening:** Jalankan \`scripts/topic_scout_v2.py\` (18 channel outlier + judul curiosity-gap 50-65 char via \`score_title_packaging()\`), kunci \`openingArchetype: ${nextArchetype}\` (prev: \`${lastEp.openingArchetype}\`), dan rotasi 3 arketipe \`BespokeThumbnailV2\` (0-4 kata, clear area pill 320px).`,
    `3. **Produksi v9.1 & Critic Gate:** Jalankan \`workflows/produce_episode.py\` (\`dispatch_cloud: false\`, \`min_critic_score: 90\`), kuota TTS <= 15 calls (12 ch + 1x Funnel Teaser 32-42s + 2x Standalone Explainer Shorts 50-68s independen/seamless-loop/0 promo outro), CC0 ambience bank (\`scripts/audio_cc0_fetcher.py\`, <= 8 MB), B-roll native CRF 18 <= 45 MB (auto cropdetect + anti-AI-slop + seamlessLoop), Clean 16:9 (\`DocumentarySubtitles mode="none"\` + ekspor \`.en.srt\` & \`.id.srt\`), lolos \`scripts/audit_v82_pacing.py --episode ${nextId} --v9\`, lalu inspeksi visual thumbnail 320px + beat grids.`,
    `4. **Preflight Zero-Leak & Encrypted Cloud Render:** Wire \`<Ep${nextNum}Compositions />\` ke \`src/Root.tsx\`, jalankan \`tsc\`, Node tests (termasuk \`tests/test_v9_components_contract.mjs\`), Python tests, dan WAJIB \`node scripts/preflight-public-repo.js\` (0 leaks). Push public repo, dispatch \`render-episode.yml\` dengan \`teasers=Ep${nextNum}Teaser1Vertical,Ep${nextNum}Short1Vertical,Ep${nextNum}Short2Vertical\` (AES-256-GCM + retention 1 hari + \`cleanup-chunks\`), dan catat \`runId\` di \`studio-brain/state/pending_runs.json\`.`,
    `5. **Remote Visual QA Ringan (\`--proof-only --keep-cloud\`):** Setelah cloud render hijau, tarik HANYA proof sheets (~5 MB) dengan \`pull_cloud_artifacts.py --proof-only --keep-cloud\`, audit 4 contact sheet \`4x3\` (Master + Teaser1 + Short1 + Short2) & \`manifest_*.json\` (termasuk \`loudnessLra >= 3.4\`), JANGAN tarik MP4 di sesi Remote.`,
    `6. **Handoff ke VPS Parking Relay:** Update \`episode_registry.json\`, \`evolution-log.md\` (4-Pillar Self-Critique), simpan \`Ep${nextNum}_Metadata.json\` (termasuk \`short1Title\`/\`short1Caption\`/\`short2Title\`/\`short2Caption\`), \`Ep${nextNum}_Master_16x9.en.srt\`, & \`Ep${nextNum}_Master_16x9.id.srt\` di \`studio-brain/episodes/\`, set \`qaApproved: true\` di \`pending_runs.json\`, kosongkan \`activeSession\` di \`lock.json\`, lalu push kedua repo.`,
  ].join("\n");

  return { nextId, nextCode, nextArchetype, cap, latestRow, warnBanner, prompt };
}

function main() {
  const copy = process.argv.includes("--copy");
  const info = buildNextPrompt(ROOT);
  if (info.warnBanner) {
    console.warn(info.warnBanner);
  }
  console.log(info.prompt);
  if (copy && process.platform === "win32") {
    execFileSync("clip", [], { input: info.prompt, encoding: "utf8" });
    console.log(`\n[next-remote-prompt] Copied ${info.nextCode} (${info.nextArchetype}) prompt to Windows clipboard!`);
  }
}

if (require.main === module) {
  main();
}

module.exports = { buildNextPrompt };
