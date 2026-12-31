#!/usr/bin/env node
"use strict";

/**
 * Blueprint Earth v12.6 — Lean Remote Antigravity (Neon XHigh) Prompt Generator.
 * Thin delta pointer to AGENTS.md, studio-brain/runbook/cycle.md, and .agents/skills/*.
 */

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { checkQueueCap } = require("./sync-to-laptop");

const ROOT = path.resolve(__dirname, "..");
const BPE_SINGLE_TRACK_ROTATION = ["bgm_bpe_anchor.mp3", "bgm_bpe_drive.mp3", "bgm_bpe_resolve.mp3"];

function computeNextBgmActs(lastEp) {
  const prevActs = Array.isArray(lastEp && lastEp.bgmActs) ? lastEp.bgmActs : [];
  const prevOpener = prevActs.length ? path.basename(String(prevActs[0])).toLowerCase() : "";
  const idx = prevOpener ? BPE_SINGLE_TRACK_ROTATION.findIndex((t) => t.toLowerCase() === prevOpener) : -1;
  return [BPE_SINGLE_TRACK_ROTATION[idx >= 0 ? (idx + 1) % BPE_SINGLE_TRACK_ROTATION.length : 1]];
}

function buildCoreDirectives({ epToken, compPrefix, bgmTrackLabel, bootstrapLine, topicLine }) {
  return [
    `Follow studio-brain/runbook/cycle.md, AGENTS.md, blueprint-earth-pipeline, bpe-thumbnail-art, bpe-scriptwriter, bpe-script-reviewer, bpe-visual-critic, and references/v12-cinema-audio-motion.md strictly (<= 75m Wave 0-5 parallel target).`,
    `Wave 0: ${bootstrapLine}`,
    `Wave 1 (3 Parallel Lanes): ${topicLine} Run concurrently: (A) bpe-scriptwriter -> strict audit_script_craft.py + episode_audio_builder.py --lint-only -> bpe-script-reviewer (cap 2 passes, delta R2) -> 14-call Zubenelgenubi TTS (188 WPM chapters 0.88 to 1.10x, 176 WPM Shorts 90-115w / 30-38s w/ <=11w hook & 1A linked-below micro-bridge, 2 mid-video open loops Ch02-Ch04, bgmMode="master", strictly 1 single continuous track ${bgmTrackLabel}, bgmActCount strictly 1, EN-only .en.srt); (B) bpe-thumbnail-art 2 orthogonal Nano Banana candidates (zero jargon labels) -> qa_thumbnail.py --compare EpXX_GateA_Sheet.jpg -> Gate A PASS before --install; (C) broll_fetcher.py --mode trim --workers 3 (<= 45 MB Pass 1, landscape_trim_qa.jpg) + plates/cutouts.`,
    `Wave 2-3: Author disjoint v12.3 Bright Architectural Cyanotype TSX in parallel (BlueprintCompareBeat, StagedBlueprintChart, CadCalloutOverlay, BlueprintHeadlineReveal, BlueprintBarChart, BlueprintVersusBeat, formatBlueprintCaps, startFromSec). Pass < 2s audit_v82_pacing.py --episode ${epToken} --pre-still + tsc + tests BEFORE render_episode_stills.py (3 JPEG grids) and VISUAL-ONLY bpe-visual-critic >= 90/100 (max 4 spot zooms, --changed-only --diff-grid polish_delta_grid.jpg if R2 needed).`,
    `Wave 4-5: Wire <${compPrefix}Compositions /> into src/Root.tsx, pass node scripts/preflight-public-repo.js (0 leaks), push main, and run python3 scripts/cloud_dispatch.py --episode ${epToken} (3-min ghost-queue guard). Pre-draft metadata (incl. 1-line debate pinnedComment)/dedup/registry during cloud wait, pull proofs via pull_cloud_artifacts.py --proof-only --keep-cloud, run episode_timer.py finish --apply, log 4-Pillar Self-Critique, set qaApproved true, release activeSession, and push both repos.`,
  ].join("\n\n");
}

function buildGeneralPrompt() {
  return [
    `Run the full autonomous flagship production cycle for the next sequential Blueprint Earth v12.6 episode (Bright Architectural Cyanotype + obsidian-lab + Parallel Wave Engine) in this Remote session.`,
    buildCoreDirectives({
      epToken: "<epXX>",
      compPrefix: "EpXX",
      bgmTrackLabel: "rotated across bgm_bpe_anchor.mp3, bgm_bpe_drive.mp3, bgm_bpe_resolve.mp3",
      bootstrapLine: `Pull origin/main + studio-brain, run bash scripts/bootstrap_remote_env.sh, enforce studio-brain/state/lock.json Smart Queue Cap + stale lock heal (> 3h), claim activeSession, start episode_timer.py, and read data/episode_registry.json, data/curated_slate.json, and latest row in studio-brain/state/evolution-log.md to fix 100 percent of N-1 defects and ship >= 1 craft elevation.`,
      topicLine: `Check data/curated_slate.json + topic_scout_v2.py + title.py (<= 40-44c mobile-safe title, <= 2 figures, 0-3 word non-jargon thumb, 0 percent overlap, rotated openingArchetype, thumbnailFamily, text-zone, and single BGM track).`,
    }),
  ].join("\n\n");
}

function buildNextPrompt(rootDir = ROOT) {
  const reg = JSON.parse(fs.readFileSync(path.join(rootDir, "data", "episode_registry.json"), "utf8"));
  const slatePath = path.join(rootDir, "data", "curated_slate.json");
  const lockPath = path.join(rootDir, "studio-brain", "state", "lock.json");
  const evoPath = path.join(rootDir, ".agents", "skills", "blueprint-earth-pipeline", "references", "evolution-log.md");
  const slate = fs.existsSync(slatePath) ? JSON.parse(fs.readFileSync(slatePath, "utf8")) : { queue: [] };
  const lock = fs.existsSync(lockPath)
    ? JSON.parse(fs.readFileSync(lockPath, "utf8"))
    : { maxParkedEpisodes: 10, parkedEpisodes: [], activeSession: null };

  const completed = (reg.episodes || []).filter((e) => e.status === "completed");
  const lastEp = completed[completed.length - 1] || { id: "ep00", openingArchetype: "" };
  const nextNum = String((Number((lastEp.id || "ep00").replace(/\D+/g, "")) || 0) + 1).padStart(2, "0");
  const nextId = `ep${nextNum}`;
  const nextCode = `EP${nextNum}`;
  const slateEntry = (slate.queue || []).find((q) => String(q.episode || "").toLowerCase() === nextId) || null;
  const pool = reg.openingArchetypes || [
    "LiveFootageKineticSlam", "MacroPortalZoom", "TelemetryCountdownHook", "SplitCompareReveal", "BlueprintUnfoldStage",
  ];
  const prevIdx = pool.indexOf(lastEp.openingArchetype);
  const nextArchetype = pool[prevIdx >= 0 ? (prevIdx + 1) % pool.length : 0];
  const nextBgmActs = computeNextBgmActs(lastEp);

  let latestRow = "(read evolution-log.md)";
  if (fs.existsSync(evoPath)) {
    const rows = fs.readFileSync(evoPath, "utf8").split(/\r?\n/).filter((ln) => ln.trim().startsWith("| **"));
    if (rows.length > 0) latestRow = rows[rows.length - 1].trim();
  }

  const cap = checkQueueCap(lock);
  const warnBanner = cap.blocked
    ? `WARNING: SMART QUEUE CAP REACHED (${cap.parkedCount}/${cap.maxParkedEpisodes} parked: ${lock.parkedEpisodes.join(", ")}). Run BlueprintEarth_Sync.bat [1] on laptop before starting!\n\n`
    : "";

  const topicLine = slateEntry && slateEntry.mode === "curated"
    ? `Curated ${nextCode} from data/curated_slate.json — Domain: ${slateEntry.domain}, Title: "${slateEntry.title}", Thumb: "${slateEntry.thumbnailHook}", Evidence: ${slateEntry.primarySourceHint}, Sim: ${slateEntry.simConcept}; confirm via topic_scout_v2.py + title.py, lock openingArchetype=${nextArchetype} & BGM=${nextBgmActs[0]}.`
    : `Run topic_scout_v2.py + title.py against data/episode_registry.json for a distinct high-RPM topic, lock openingArchetype=${nextArchetype} & BGM=${nextBgmActs[0]}.`;

  const prompt = [
    `Run the full autonomous flagship production cycle for Blueprint Earth v12.6 (Bright Architectural Cyanotype + obsidian-lab + Parallel Wave Engine) ${nextCode} (${nextId}) in this Remote session.`,
    buildCoreDirectives({
      epToken: nextId,
      compPrefix: `Ep${nextNum}`,
      bgmTrackLabel: `${nextBgmActs[0]} across Ch01-Ch06`,
      bootstrapLine: `Pull origin/main + studio-brain, run bash scripts/bootstrap_remote_env.sh, check lock.json (${cap.parkedCount}/${cap.maxParkedEpisodes} parked, heal > 3h), claim activeSession, start episode_timer.py --episode ${nextId}, and inherit 100 percent of ${lastEp.id.toUpperCase()} lessons from studio-brain/state/evolution-log.md plus >= 1 craft elevation.`,
      topicLine,
    }),
  ].join("\n\n");

  return { nextId, nextCode, nextArchetype, nextBgmActs, slateEntry, cap, latestRow, warnBanner, prompt };
}

function main() {
  const copy = process.argv.includes("--copy");
  const general = process.argv.includes("--general");
  if (general) {
    const prompt = buildGeneralPrompt();
    console.log(prompt);
    if (copy && process.platform === "win32") {
      execFileSync("clip", [], { input: prompt, encoding: "utf8" });
      console.log(`\n[next-remote-prompt] Copied evergreen general BPE v12.6 prompt to Windows clipboard!`);
    }
    return;
  }
  const info = buildNextPrompt(ROOT);
  if (info.warnBanner) console.warn(info.warnBanner);
  console.log(info.prompt);
  if (copy && process.platform === "win32") {
    execFileSync("clip", [], { input: info.prompt, encoding: "utf8" });
    console.log(`\n[next-remote-prompt] Copied ${info.nextCode} (${info.nextArchetype} / ${info.nextBgmActs.join(" -> ")}) prompt to Windows clipboard!`);
  }
}

if (require.main === module) main();
module.exports = { buildNextPrompt, buildGeneralPrompt, computeNextBgmActs };
