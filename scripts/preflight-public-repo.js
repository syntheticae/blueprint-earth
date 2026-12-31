#!/usr/bin/env node
"use strict";

/**
 * Blueprint Earth — Public-Repo Zero-Leak Preflight Security Gate.
 *
 * Runs locally before `git push` and as the first gate inside GitHub Actions
 * `.github/workflows/render-episode.yml`. Enforces 0 leaks of `.env`, private
 * spreadsheet IDs, API keys, passphrases, VPS hostnames/paths, private brain
 * repo files, or large rendered MP4s in the PUBLIC repository.
 *
 * Usage:
 *   node scripts/preflight-public-repo.js            # scans all git-tracked files
 *   node scripts/preflight-public-repo.js --staged   # scans staged files only
 */

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { loadDotEnvInto } = require("./artifact-crypto");

const ROOT = path.resolve(__dirname, "..");
const MAX_TRACKED_FILE_BYTES = 50 * 1024 * 1024; // 50 MB hard ceiling

const BINARY_EXTS = new Set([
  ".png", ".jpg", ".jpeg", ".webp", ".gif", ".ico", ".bmp",
  ".mp4", ".mov", ".mkv", ".webm", ".mp3", ".m4a", ".wav", ".ogg",
  ".zip", ".gz", ".tar", ".pdf", ".woff", ".woff2", ".ttf", ".otf",
]);

const FORBIDDEN_PATH_RULES = [
  { label: "env_secret_file", test: (p) => /(^|\/)\.env($|\.)/i.test(p) && !/(^|\/)\.env\.example$/i.test(p) },
  { label: "private_brain_subdir", test: (p) => /^studio-brain(\/|$)/i.test(p) },
  { label: "sync_state_dir", test: (p) => /^\.sync-state(\/|$)/i.test(p) },
  { label: "render_out_dir", test: (p) => /^out(\/|$)/i.test(p) },
  { label: "final_rendered_mp4", test: (p) => /^Final\/.+\.mp4$/i.test(p) },
  { label: "untracked_video_outside_media", test: (p) => /\.mp4$/i.test(p) && !/^public\/media\//i.test(p) },
  { label: "encrypted_or_partial_artifact", test: (p) => /\.(enc|part)$/i.test(p) },
  { label: "uncompressed_ep02plus_wav", test: (p) => /^public\/audio\/ep(0[2-9]|[1-9][0-9])\/.+\.wav$/i.test(p) },
];

// Build sensitive patterns dynamically so this file never triggers self-matches
const FORBIDDEN_CONTENT_RULES = [
  { label: "google_sheet_url", regex: new RegExp("docs\\.google\\.com/spreadsheets/d/[A-Za-z0-9_-]{20,}", "g") },
  { label: "google_api_key", regex: new RegExp("AI" + "za[0-9A-Za-z_-]{35}", "g") },
  { label: "github_token", regex: new RegExp("(gh" + "p_|gh" + "o_|github_pat_)[0-9A-Za-z_]{20,}", "g") },
  { label: "vps_ssh_alias", regex: new RegExp("blueprint" + "-vps", "gi") },
  { label: "vps_worker_dir", regex: new RegExp("/srv/[a-z0-9_-]+" + "-worker", "gi") },
  { label: "raw_ssh_ipv4_target", regex: new RegExp("\\b(?:ssh|scp)\\s+[a-z0-9._-]+@\\d{1,3}(?:\\.\\d{1,3}){3}\\b", "gi") },
  { label: "private_key_block", regex: new RegExp("-----BEGIN [A-Z ]*PRIVATE" + " KEY-----", "g") },
];

function checkPathViolations(relPaths) {
  const hits = [];
  for (const raw of relPaths) {
    const norm = raw.replace(/\\/g, "/");
    for (const rule of FORBIDDEN_PATH_RULES) {
      if (rule.test(norm)) {
        hits.push({ file: norm, line: 0, rule: rule.label, detail: `Forbidden tracked path: ${norm}` });
      }
    }
  }
  return hits;
}

function collectDynamicSecrets(rootDir) {
  const envCopy = { ...process.env };
  loadDotEnvInto(envCopy, rootDir);
  const secrets = [];
  for (const key of ["BLUEPRINT_SHEET_ID", "ARTIFACT_PASSPHRASE", "PIXABAY_API_KEY", "PEXELS_API_KEY", "BLUEPRINT_VPS_HOST"]) {
    const val = (envCopy[key] || "").trim();
    if (val && val.length >= 10 && !val.startsWith("your-")) {
      secrets.push({ label: `env_secret_${key.toLowerCase()}`, literal: val });
    }
  }
  const geminiRaw = (envCopy.GEMINI_API_KEYS || "").trim();
  for (const tok of geminiRaw.split(",")) {
    const v = tok.trim();
    if (v && v.length >= 16 && !v.startsWith("key")) {
      secrets.push({ label: "env_secret_gemini_key", literal: v });
    }
  }
  return secrets;
}

function scanFiles(relPaths, rootDir = ROOT, extraSecrets = []) {
  const violations = [...checkPathViolations(relPaths)];
  const selfNorm = "scripts/preflight-public-repo.js";
  const testGovNorm = "tests/test_v6_governance.py";
  const testRelayNorm = "tests/test_encrypted_relay_pipeline.mjs";

  for (const raw of relPaths) {
    const norm = raw.replace(/\\/g, "/");
    const abs = path.join(rootDir, norm);
    if (!fs.existsSync(abs)) continue;
    const stat = fs.statSync(abs);
    if (!stat.isFile()) continue;

    if (stat.size > MAX_TRACKED_FILE_BYTES) {
      violations.push({
        file: norm,
        line: 0,
        rule: "oversized_file",
        detail: `Tracked file exceeds 50 MB (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`,
      });
    }

    const ext = path.extname(norm).toLowerCase();
    if (BINARY_EXTS.has(ext) || stat.size > 4 * 1024 * 1024) continue;

    let text;
    try {
      text = fs.readFileSync(abs, "utf8");
    } catch {
      continue;
    }

    const lines = text.split(/\r?\n/);
    const skipStaticRegex = norm === selfNorm || norm === testGovNorm || norm === testRelayNorm;

    for (let i = 0; i < lines.length; i += 1) {
      const ln = lines[i];
      if (!skipStaticRegex) {
        for (const rule of FORBIDDEN_CONTENT_RULES) {
          rule.regex.lastIndex = 0;
          if (rule.regex.test(ln)) {
            violations.push({
              file: norm,
              line: i + 1,
              rule: rule.label,
              detail: `Matched forbidden pattern '${rule.label}'`,
            });
          }
        }
      }
      for (const sec of extraSecrets) {
        if (ln.includes(sec.literal)) {
          violations.push({
            file: norm,
            line: i + 1,
            rule: sec.label,
            detail: `Literal local secret value (${sec.label}) leaked in tracked file`,
          });
        }
      }
    }
  }
  return violations;
}

function listGitFiles(rootDir, stagedOnly) {
  const args = stagedOnly
    ? ["diff", "--cached", "--name-only", "--diff-filter=ACMR"]
    : ["ls-files"];
  const out = execFileSync("git", args, { cwd: rootDir, encoding: "utf8" });
  return out
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function measureTrackedEpisodeMediaBytes(relPaths, rootDir = ROOT) {
  let total = 0;
  for (const raw of relPaths) {
    const norm = raw.replace(/\\/g, "/");
    if (!/^public\/(?:audio|media)\/ep\d{2,}\//i.test(norm)) continue;
    const abs = path.join(rootDir, norm);
    try {
      const stat = fs.statSync(abs);
      if (stat.isFile()) total += stat.size;
    } catch {
      // ignore missing paths in dry scans
    }
  }
  return total;
}

const TRACKED_MEDIA_WARN_BYTES = 500 * 1024 * 1024; // 500 MB soft ceiling for fast Remote VM clones

function main() {
  const stagedOnly = process.argv.includes("--staged");
  const jsonOut = process.argv.includes("--json");
  const files = listGitFiles(ROOT, stagedOnly);
  const secrets = collectDynamicSecrets(ROOT);
  const violations = scanFiles(files, ROOT, secrets);
  const mediaBytes = stagedOnly ? 0 : measureTrackedEpisodeMediaBytes(files, ROOT);
  const trackedEpisodeMediaMB = Number((mediaBytes / (1024 * 1024)).toFixed(1));

  const summary = {
    ok: violations.length === 0,
    mode: stagedOnly ? "staged" : "tracked",
    scannedFiles: files.length,
    violationCount: violations.length,
    trackedEpisodeMediaMB,
    violations,
  };

  if (jsonOut) {
    console.log(JSON.stringify(summary, null, 2));
  } else if (summary.ok) {
    console.log(`[preflight-public-repo] PASS (${summary.mode}, ${summary.scannedFiles} files scanned, 0 leaks)`);
    if (!stagedOnly && mediaBytes > TRACKED_MEDIA_WARN_BYTES) {
      console.warn(
        `[preflight-public-repo] WARN: tracked episode media is ${trackedEpisodeMediaMB} MB (> 500 MB soft cap). ` +
          "Run `python3 scripts/prune_archived_episode_media.py --keep-latest 2 --apply` to keep Remote VM clones fast.",
      );
    }
  } else {
    console.error(`[preflight-public-repo] FAIL (${summary.violationCount} violation(s) found):`);
    for (const v of violations) {
      console.error(`  - ${v.file}:${v.line} [${v.rule}] ${v.detail}`);
    }
  }
  process.exit(summary.ok ? 0 : 1);
}

if (require.main === module) {
  main();
}

module.exports = {
  FORBIDDEN_PATH_RULES,
  FORBIDDEN_CONTENT_RULES,
  TRACKED_MEDIA_WARN_BYTES,
  checkPathViolations,
  collectDynamicSecrets,
  measureTrackedEpisodeMediaBytes,
  scanFiles,
};
