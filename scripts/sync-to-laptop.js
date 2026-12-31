#!/usr/bin/env node
"use strict";

/**
 * Blueprint Earth — Resumable, Lock-Safe Local Auto-Sync CLI (`scripts/sync-to-laptop.js`).
 *
 * Connects to the VPS staging parking lot (configured strictly via untracked `.env`:
 * `BLUEPRINT_VPS_HOST` & `BLUEPRINT_VPS_STAGING_DIR`), pulls parked decrypted MP4s via
 * resumable `.part` SSH byte-offset streaming, verifies SHA-256 + `ffprobe`, copies
 * Thumbnails & Metadata into `Final/`, runs idempotent Google Sheets sync, optionally
 * cleans VPS staging (`--clean-vps`), and reconciles `studio-brain/state/lock.json`
 * (`--refresh-queue`).
 *
 * Usage:
 *   node scripts/sync-to-laptop.js --clean-vps
 *   node scripts/sync-to-laptop.js --episode ep10 --clean-vps
 *   node scripts/sync-to-laptop.js --refresh-queue --dry-run
 */

const { execFileSync, spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { loadDotEnvInto, sha256File } = require("./artifact-crypto");
const { syncEpisodeToSheet } = require("./sync-sheet-episode");

const ROOT = path.resolve(__dirname, "..");
const BRAIN_DIR = path.join(ROOT, "studio-brain");
const FINAL_DIR = path.join(ROOT, "Final");

function episodeFinalDir(episodeId, baseFinalDir = FINAL_DIR) {
  const m = String(episodeId || "").trim().match(/(\d+)/);
  return m ? path.join(baseFinalDir, `Episode ${m[1].padStart(2, "0")}`) : baseFinalDir;
}
const STALE_LOCK_MS = 5 * 3600 * 1000;
const SYNC_LOCK_PATH = path.join(BRAIN_DIR, "state", ".sync.lock");
const SYNC_LOCK_STALE_MS = 30 * 60 * 1000;

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err && err.code === "EPERM";
  }
}

function acquireSyncProcessLock() {
  fs.mkdirSync(path.dirname(SYNC_LOCK_PATH), { recursive: true });
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const fd = fs.openSync(SYNC_LOCK_PATH, "wx");
      fs.writeFileSync(fd, JSON.stringify({ pid: process.pid, startedAt: new Date().toISOString() }), "utf8");
      fs.closeSync(fd);
      return true;
    } catch (err) {
      if (!err || err.code !== "EEXIST") throw err;
      let stale = false;
      try {
        const raw = JSON.parse(fs.readFileSync(SYNC_LOCK_PATH, "utf8"));
        const ageMs = Date.now() - Date.parse(raw.startedAt || 0);
        stale = !isPidAlive(Number(raw.pid)) || !Number.isFinite(ageMs) || ageMs > SYNC_LOCK_STALE_MS;
      } catch {
        stale = true;
      }
      if (!stale) return false;
      try { fs.unlinkSync(SYNC_LOCK_PATH); } catch {}
    }
  }
  return false;
}

function releaseSyncProcessLock() {
  try { fs.unlinkSync(SYNC_LOCK_PATH); } catch {}
}

function readJson(p) {
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

function writeJson(p, obj) {
  const tmp = `${p}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, p);
}

function isLockStale(activeSession, nowMs = Date.now(), staleMs = STALE_LOCK_MS) {
  if (!activeSession || !activeSession.startedUtc) return false;
  const ts = Date.parse(activeSession.startedUtc);
  if (!Number.isFinite(ts)) return true;
  return nowMs - ts > staleMs;
}

function checkQueueCap(lock) {
  const maxParked = Number(lock?.maxParkedEpisodes || 10);
  const parked = Array.isArray(lock?.parkedEpisodes) ? lock.parkedEpisodes : [];
  return {
    parkedCount: parked.length,
    maxParkedEpisodes: maxParked,
    blocked: parked.length >= maxParked,
    remainingSlots: Math.max(0, maxParked - parked.length),
  };
}

function reconcileLockQueue(lock, pendingRuns, vpsStagedEpisodes, nowIso = new Date().toISOString()) {
  const nextLock = {
    schemaVersion: lock?.schemaVersion || 1,
    maxParkedEpisodes: Number(lock?.maxParkedEpisodes || 10),
    activeSession: lock?.activeSession || null,
    parkedEpisodes: [...new Set((vpsStagedEpisodes || []).map((s) => String(s).trim().toLowerCase()).filter(Boolean))].sort(),
    lastRefreshUtc: nowIso,
    lastSyncUtc: lock?.lastSyncUtc || null,
  };
  let healedStaleLock = false;
  if (nextLock.activeSession && isLockStale(nextLock.activeSession, Date.parse(nowIso))) {
    nextLock.activeSession = null;
    healedStaleLock = true;
  }

  const stagedSet = new Set(nextLock.parkedEpisodes);
  const nextPending = {
    schemaVersion: pendingRuns?.schemaVersion || 1,
    runs: (pendingRuns?.runs || []).map((r) => {
      const copy = { ...r };
      if (copy.status === "parked_on_vps" && !stagedSet.has(String(copy.episode).toLowerCase())) {
        copy.status = "synced_to_laptop";
        copy.syncedUtc = copy.syncedUtc || nowIso;
      }
      return copy;
    }),
  };

  return { lock: nextLock, pendingRuns: nextPending, healedStaleLock };
}

function resolveVpsConfig() {
  const envCopy = { ...process.env };
  loadDotEnvInto(envCopy, ROOT);
  const host = (envCopy.BLUEPRINT_VPS_HOST || "").trim();
  const stagingDir = (envCopy.BLUEPRINT_VPS_STAGING_DIR || "/home/ubuntu/blueprint-staging").trim();
  if (!host) {
    throw new Error("BLUEPRINT_VPS_HOST is not configured in untracked .env");
  }
  return { host, stagingDir };
}

function sshExec(host, remoteScript) {
  return execFileSync("ssh", [host, remoteScript], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

function fetchVpsStagingState(host, stagingDir) {
  const safeDir = stagingDir.replace(/'/g, "'\\''");
  const script = `node -e "
    const fs = require('fs'), path = require('path');
    const root = '${safeDir}';
    fs.mkdirSync(root, { recursive: true });
    const st = fs.statfsSync(root);
    const freeGb = Number(((st.bavail * st.bsize) / (1024 ** 3)).toFixed(2));
    const episodes = [];
    for (const d of fs.readdirSync(root, { withFileTypes: true })) {
      if (!d.isDirectory()) continue;
      const mp = path.join(root, d.name, 'staging_manifest.json');
      if (fs.existsSync(mp)) {
        episodes.push(JSON.parse(fs.readFileSync(mp, 'utf8')));
      }
    }
    console.log(JSON.stringify({ freeGb, episodes }));
  "`;
  return JSON.parse(sshExec(host, script));
}

function verifyLocalFfprobe(mp4Path) {
  const out = execFileSync(
    "ffprobe",
    ["-v", "error", "-print_format", "json", "-show_format", "-show_streams", mp4Path],
    { encoding: "utf8" },
  );
  const data = JSON.parse(out);
  const v = (data.streams || []).find((s) => s.codec_type === "video");
  const a = (data.streams || []).find((s) => s.codec_type === "audio");
  const dur = Number(data.format?.duration || 0);
  if (!v || !a || !Number.isFinite(dur) || dur < 5) {
    throw new Error(`Local ffprobe check failed for ${mp4Path}`);
  }
  return { width: v.width, height: v.height, codec: v.codec_name, durationSec: Number(dur.toFixed(2)) };
}

const DEFAULT_SSH_STREAMS = Math.max(1, Math.min(8, Number(process.env.SYNC_SSH_STREAMS || 4) || 4));
const PARALLEL_MIN_BYTES = 4 * 1024 * 1024;
const MIN_CHUNK_BYTES = 1 * 1024 * 1024;
const WORKER_STALL_MS = 60 * 1000;
const SSH_FAST_OPTS = [
  "-o", "BatchMode=yes",
  "-o", "Compression=no",
  "-o", "ConnectTimeout=15",
  "-o", "ServerAliveInterval=15",
  "-o", "ServerAliveCountMax=3",
  "-o", "IPQoS=throughput",
  "-c", "aes128-gcm@openssh.com",
];

function sleepMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function writeRangesCheckpoint(rangesPath, totalBytes, ranges) {
  const tmp = `${rangesPath}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify({ totalBytes, ranges }, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, rangesPath);
}

function splitInterval(start, end, streams) {
  const span = end - start;
  if (span <= 0) return [];
  const count = Math.max(1, Math.min(streams, Math.floor(span / MIN_CHUNK_BYTES) || 1));
  const chunkSize = Math.ceil(span / count);
  const out = [];
  for (let i = 0; i < count; i += 1) {
    const s = start + i * chunkSize;
    if (s >= end) break;
    const e = Math.min(end, s + chunkSize);
    out.push({ start: s, end: e, done: 0 });
  }
  return out;
}

function planDownloadRanges(expectedBytes, existingLinearSize = 0, existingMeta = null, streams = DEFAULT_SSH_STREAMS) {
  const total = Math.max(0, Number(expectedBytes || 0));
  const maxStreams = Math.max(1, Math.min(8, Number(streams || DEFAULT_SSH_STREAMS) || 4));
  if (total <= 0) return [];

  if (existingMeta && Number(existingMeta.totalBytes) === total && Array.isArray(existingMeta.ranges) && existingMeta.ranges.length > 0) {
    const clean = [];
    let cursor = 0;
    let valid = true;
    for (const r of existingMeta.ranges) {
      const start = Number(r?.start);
      const end = Number(r?.end);
      const done = Number(r?.done || 0);
      if (!Number.isFinite(start) || !Number.isFinite(end) || start !== cursor || end <= start || end > total) {
        valid = false;
        break;
      }
      const len = end - start;
      clean.push({ start, end, done: Math.max(0, Math.min(len, Math.floor(done))) });
      cursor = end;
    }
    if (valid && cursor === total) return clean;
  }

  const lin = Math.max(0, Math.min(total, Number(existingLinearSize || 0)));
  if (lin >= total) {
    return [{ start: 0, end: total, done: total }];
  }
  if (lin > 0) {
    return [{ start: 0, end: lin, done: lin }, ...splitInterval(lin, total, maxStreams)];
  }
  return splitInterval(0, total, maxStreams);
}

async function downloadSingleSshStream({ host, remotePath, partPath, expectedBytes }) {
  let offset = 0;
  if (fs.existsSync(partPath)) {
    const partSize = fs.statSync(partPath).size;
    if (expectedBytes && partSize > expectedBytes) {
      fs.rmSync(partPath, { force: true });
      offset = 0;
    } else {
      offset = partSize;
    }
  }
  if (expectedBytes && offset >= expectedBytes) return;

  const safeRemote = remotePath.replace(/'/g, "'\\''");
  let retries = 0;
  while (!expectedBytes || offset < expectedBytes) {
    const cmd = `tail -c +${offset + 1} '${safeRemote}'`;
    const startOffset = offset;
    let attemptBytes = 0;
    try {
      await new Promise((resolve, reject) => {
        const child = spawn("ssh", [...SSH_FAST_OPTS, host, cmd], { stdio: ["ignore", "pipe", "pipe"] });
        const ws = fs.createWriteStream(partPath, { flags: offset > 0 ? "a" : "w" });
        let stderr = "";
        let lastLog = Date.now();
        let stallKilled = false;
        let stallTimer = setTimeout(() => {
          stallKilled = true;
          try { child.kill(); } catch {}
        }, WORKER_STALL_MS);

        child.stderr.on("data", (d) => {
          stderr += d.toString("utf8");
        });
        child.stdout.on("data", (chunk) => {
          clearTimeout(stallTimer);
          stallTimer = setTimeout(() => {
            stallKilled = true;
            try { child.kill(); } catch {}
          }, WORKER_STALL_MS);
          offset += chunk.length;
          attemptBytes += chunk.length;
          const now = Date.now();
          if (now - lastLog >= 2000) {
            lastLog = now;
            const pct = expectedBytes ? ` (${((offset / expectedBytes) * 100).toFixed(1)}%)` : "";
            process.stdout.write(`    -> ${(offset / 1e6).toFixed(1)} MB${pct}\n`);
          }
        });
        child.stdout.pipe(ws);

        let childDone = false;
        let wsDone = false;
        let exitCode = 0;
        const finish = () => {
          if (!childDone || !wsDone) return;
          clearTimeout(stallTimer);
          if (exitCode !== 0) {
            reject(new Error(stallKilled ? `SSH stream stalled (${Math.round(WORKER_STALL_MS / 1000)}s)` : `SSH transfer failed (code ${exitCode}): ${stderr.trim()}`));
          } else {
            resolve();
          }
        };

        child.on("error", (err) => {
          clearTimeout(stallTimer);
          ws.destroy();
          reject(err);
        });
        ws.on("error", (err) => {
          clearTimeout(stallTimer);
          try { child.kill(); } catch {}
          reject(err);
        });
        ws.on("finish", () => {
          wsDone = true;
          finish();
        });
        child.on("close", (code) => {
          childDone = true;
          exitCode = code ?? 1;
          finish();
        });
      });
      if (!expectedBytes || offset >= expectedBytes) break;
    } catch (err) {
      if (attemptBytes >= 65536 || offset > startOffset) retries = 0;
      else retries += 1;
      if (retries > 3) throw err;
      await sleepMs(Math.min(8000, 1500 * retries));
    }
  }
}

async function downloadParallelSshStream({ host, remotePath, partPath, rangesPath, expectedBytes, fileLabel }) {
  let existingMeta = null;
  let existingSize = 0;
  if (fs.existsSync(partPath)) {
    existingSize = fs.statSync(partPath).size;
    if (fs.existsSync(rangesPath)) {
      try {
        existingMeta = JSON.parse(fs.readFileSync(rangesPath, "utf8"));
      } catch {
        existingMeta = null;
      }
    }
    if (!existingMeta && existingSize > expectedBytes) {
      fs.rmSync(partPath, { force: true });
      existingSize = 0;
    }
  } else if (fs.existsSync(rangesPath)) {
    fs.rmSync(rangesPath, { force: true });
  }

  const ranges = planDownloadRanges(expectedBytes, existingSize, existingMeta, DEFAULT_SSH_STREAMS);
  const initialDone = ranges.reduce((sum, r) => sum + r.done, 0);
  const pendingRanges = ranges.filter((r) => r.done < r.end - r.start);

  if (pendingRanges.length === 0) {
    console.log(`  [pull] ${fileLabel} (resuming complete ${(expectedBytes / 1e6).toFixed(2)} MB, total ${(expectedBytes / 1e6).toFixed(2)} MB)...`);
    return;
  }

  console.log(
    `  [pull] ${fileLabel} (${initialDone > 0 ? `resuming from ${(initialDone / 1e6).toFixed(2)} MB` : "starting"}, ${pendingRanges.length}x parallel, total ${(expectedBytes / 1e6).toFixed(2)} MB)...`,
  );

  if (!fs.existsSync(partPath)) {
    fs.closeSync(fs.openSync(partPath, "w"));
  }
  writeRangesCheckpoint(rangesPath, expectedBytes, ranges);

  const safeRemote = remotePath.replace(/'/g, "'\\''");
  const fh = await fs.promises.open(partPath, "r+");
  let lastCheckpointAt = Date.now();
  const reportTimer = setInterval(() => {
    const doneNow = ranges.reduce((sum, r) => sum + r.done, 0);
    const pct = ((doneNow / expectedBytes) * 100).toFixed(1);
    process.stdout.write(`    -> ${(doneNow / 1e6).toFixed(1)} MB (${pct}%)\n`);
    if (Date.now() - lastCheckpointAt >= 4000) {
      lastCheckpointAt = Date.now();
      try { writeRangesCheckpoint(rangesPath, expectedBytes, ranges); } catch {}
    }
  }, 2000);

  let completed = false;
  try {
    const runWorker = async (range) => {
      const len = range.end - range.start;
      let retries = 0;
      while (range.done < len) {
        const offset = range.start + range.done;
        const remaining = range.end - offset;
        const cmd = `dd if='${safeRemote}' bs=65536 skip=${offset} count=${remaining} iflag=skip_bytes,count_bytes status=none`;
        const child = spawn("ssh", [...SSH_FAST_OPTS, host, cmd], { stdio: ["ignore", "pipe", "pipe"] });
        let stderr = "";
        let stallKilled = false;
        let attemptBytes = 0;
        let streamErr = null;
        child.stderr.on("data", (d) => {
          stderr += d.toString("utf8");
        });
        let stallTimer = setTimeout(() => {
          stallKilled = true;
          try { child.kill(); } catch {}
        }, WORKER_STALL_MS);
        const exitPromise = new Promise((resolve) => {
          child.once("close", (code) => resolve(code ?? 1));
          child.once("error", (err) => {
            streamErr = err;
            resolve(-1);
          });
        });

        try {
          for await (const chunk of child.stdout) {
            clearTimeout(stallTimer);
            stallTimer = setTimeout(() => {
              stallKilled = true;
              try { child.kill(); } catch {}
            }, WORKER_STALL_MS);
            const left = range.end - (range.start + range.done);
            if (left <= 0) break;
            const writeLen = Math.min(chunk.length, left);
            await fh.write(chunk, 0, writeLen, range.start + range.done);
            range.done += writeLen;
            attemptBytes += writeLen;
          }
        } catch (err) {
          streamErr = err;
          try { child.kill(); } catch {}
        } finally {
          clearTimeout(stallTimer);
        }

        const exitCode = await exitPromise;
        if (range.done >= len) break;

        if (attemptBytes >= 65536) retries = 0;
        else retries += 1;

        try { writeRangesCheckpoint(rangesPath, expectedBytes, ranges); } catch {}
        if (retries > 5) {
          const detail = stallKilled
            ? `stalled (${Math.round(WORKER_STALL_MS / 1000)}s)`
            : (streamErr ? streamErr.message : `exit ${exitCode}: ${stderr.trim()}`);
          throw new Error(`SSH parallel chunk [${range.start}-${range.end}] failed: ${detail}`);
        }
        await sleepMs(Math.min(10000, 1500 * retries));
      }
    };

    await Promise.all(pendingRanges.map((r) => runWorker(r)));
    completed = true;
  } finally {
    clearInterval(reportTimer);
    if (!completed) {
      try { writeRangesCheckpoint(rangesPath, expectedBytes, ranges); } catch {}
    }
    await fh.close();
  }
}

async function downloadResumableFile({ host, remotePath, destPath, expectedBytes, expectedSha256 }) {
  fs.mkdirSync(path.dirname(path.resolve(destPath)), { recursive: true });

  // Skip if final file already matches expected size + SHA-256
  if (fs.existsSync(destPath)) {
    const existingSize = fs.statSync(destPath).size;
    if ((!expectedBytes || existingSize === expectedBytes) && (!expectedSha256 || (await sha256File(destPath)) === expectedSha256)) {
      console.log(`  [skip] ${path.basename(destPath)} already present & SHA-256 verified.`);
      return { skipped: true };
    }
  }

  const partPath = `${destPath}.part`;
  const rangesPath = `${partPath}.ranges.json`;
  const useParallel = expectedBytes && expectedBytes >= PARALLEL_MIN_BYTES && DEFAULT_SSH_STREAMS > 1;

  if (useParallel) {
    await downloadParallelSshStream({
      host,
      remotePath,
      partPath,
      rangesPath,
      expectedBytes,
      fileLabel: path.basename(destPath),
    });
  } else {
    fs.rmSync(rangesPath, { force: true });
    const existingSize = fs.existsSync(partPath) ? fs.statSync(partPath).size : 0;
    console.log(
      `  [pull] ${path.basename(destPath)} (${existingSize > 0 ? `resuming from ${(existingSize / 1e6).toFixed(2)} MB` : "starting"}, total ${expectedBytes ? (expectedBytes / 1e6).toFixed(2) + " MB" : "?"})...`,
    );
    await downloadSingleSshStream({ host, remotePath, partPath, expectedBytes });
  }

  if (expectedSha256) {
    const actualSha = await sha256File(partPath);
    if (actualSha.toLowerCase() !== expectedSha256.toLowerCase()) {
      fs.rmSync(partPath, { force: true });
      fs.rmSync(rangesPath, { force: true });
      throw new Error(`SHA-256 mismatch on ${path.basename(destPath)}: expected ${expectedSha256}, got ${actualSha}`);
    }
  }
  if (destPath.toLowerCase().endsWith(".mp4")) {
    let probe;
    try {
      probe = verifyLocalFfprobe(partPath);
    } catch (err) {
      fs.rmSync(partPath, { force: true });
      fs.rmSync(rangesPath, { force: true });
      throw err;
    }
    console.log(`  [ok]   ${path.basename(destPath)} verified (SHA-256 + ffprobe ${probe.width}x${probe.height} ${probe.durationSec}s)`);
  }
  fs.rmSync(rangesPath, { force: true });
  fs.renameSync(partPath, destPath);
  return { skipped: false };
}

function normalizeRunForCompare(r) {
  return [
    String(r?.episode || "").toLowerCase(),
    String(r?.status || ""),
    String(r?.syncedUtc || ""),
    String(r?.sheetStatus || ""),
    String(r?.sheetPendingReason || ""),
  ];
}

function hasMaterialStateChange(prevLock, nextLock, prevPending, nextPending) {
  const prevParked = JSON.stringify([...new Set((prevLock?.parkedEpisodes || []).map((s) => String(s).trim().toLowerCase()).filter(Boolean))].sort());
  const nextParked = JSON.stringify([...new Set((nextLock?.parkedEpisodes || []).map((s) => String(s).trim().toLowerCase()).filter(Boolean))].sort());
  if (prevParked !== nextParked) return true;
  if (JSON.stringify(prevLock?.activeSession || null) !== JSON.stringify(nextLock?.activeSession || null)) return true;
  if (String(prevLock?.lastSyncUtc || "") !== String(nextLock?.lastSyncUtc || "")) return true;

  const prevRuns = (prevPending?.runs || []).map(normalizeRunForCompare);
  const nextRuns = (nextPending?.runs || []).map(normalizeRunForCompare);
  if (JSON.stringify(prevRuns) !== JSON.stringify(nextRuns)) return true;
  return false;
}

function abortStuckGitOperations(repoDir) {
  const gitDir = path.join(repoDir, ".git");
  if (fs.existsSync(path.join(gitDir, "rebase-merge")) || fs.existsSync(path.join(gitDir, "rebase-apply"))) {
    try { execFileSync("git", ["-C", repoDir, "rebase", "--abort"], { stdio: "pipe" }); } catch {}
  }
  if (fs.existsSync(path.join(gitDir, "MERGE_HEAD"))) {
    try { execFileSync("git", ["-C", repoDir, "merge", "--abort"], { stdio: "pipe" }); } catch {}
  }
}

function isStateOnlyDiff(repoDir) {
  const allowed = new Set(["state/lock.json", "state/pending_runs.json"]);
  const diffOut = execFileSync("git", ["-C", repoDir, "diff", "--name-only", "origin/main"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  const diffFiles = diffOut ? diffOut.split(/\r?\n/).map((s) => s.trim()).filter(Boolean) : [];
  if (diffFiles.some((f) => !allowed.has(f))) return false;

  const statusOut = execFileSync("git", ["-C", repoDir, "status", "--porcelain"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  const statusLines = statusOut ? statusOut.split(/\r?\n/).filter(Boolean) : [];
  for (const line of statusLines) {
    const filePath = line.slice(3).trim().split(" -> ").pop().replace(/^"|"$/g, "");
    if (filePath && !allowed.has(filePath)) return false;
  }
  return true;
}

function pullBrainRepo() {
  if (!fs.existsSync(path.join(BRAIN_DIR, ".git"))) {
    throw new Error(`Private brain repo not cloned at ${BRAIN_DIR}. Clone syntheticae/blueprint-earth-brain into studio-brain/.`);
  }
  abortStuckGitOperations(BRAIN_DIR);
  execFileSync("git", ["-C", BRAIN_DIR, "fetch", "origin", "main"], { stdio: "pipe" });
  try {
    execFileSync("git", ["-C", BRAIN_DIR, "pull", "--rebase", "--autostash", "origin", "main"], { stdio: "inherit" });
  } catch (err) {
    abortStuckGitOperations(BRAIN_DIR);
    if (isStateOnlyDiff(BRAIN_DIR)) {
      console.warn("[sync-to-laptop] WARN: Rebase conflict on state JSON only; resetting cleanly to origin/main.");
      execFileSync("git", ["-C", BRAIN_DIR, "reset", "--hard", "origin/main"], { stdio: "pipe" });
      return;
    }
    throw err;
  }
}

function syncEpisodeSidecars(episodeId, opts = {}) {
  const brainDir = opts.brainDir || BRAIN_DIR;
  const finalDir = opts.finalDir || FINAL_DIR;
  const rootDir = opts.rootDir || ROOT;
  const runSrtFallback = Boolean(opts.runSrtFallback);

  const ep = String(episodeId || "").trim().toLowerCase();
  const epCap = ep.charAt(0).toUpperCase() + ep.slice(1);
  const targetDir = opts.flat ? finalDir : episodeFinalDir(ep, finalDir);
  const candidates = [
    `${epCap}_Metadata.json`,
    `${epCap}_Master_16x9.en.srt`,
    `${epCap}_Master_16x9.id.srt`,
  ];

  fs.mkdirSync(targetDir, { recursive: true });
  const copied = [];
  for (const name of candidates) {
    const src = path.join(brainDir, "episodes", name);
    const dst = path.join(targetDir, name);
    if (fs.existsSync(src) && !fs.existsSync(dst)) {
      fs.copyFileSync(src, dst);
      copied.push(name);
      console.log(`  [meta] Copied ${name} from studio-brain.`);
    }
  }

  const epMatch = ep.match(/^ep(\d+)$/);
  const epNum = epMatch ? Number(epMatch[1]) : 0;
  const enSrtDst = path.join(targetDir, `${epCap}_Master_16x9.en.srt`);
  const timelinePath = path.join(rootDir, "src", "data", `${ep}_timeline.json`);
  const exporterScript = path.join(rootDir, "scripts", "srt_exporter.py");
  if (runSrtFallback && epNum >= 15 && !fs.existsSync(enSrtDst) && fs.existsSync(timelinePath) && fs.existsSync(exporterScript)) {
    const pyCandidates = process.platform === "win32" ? ["py", "python"] : ["python3", "python"];
    let exported = false;
    for (const pyBin of pyCandidates) {
      try {
        execFileSync(pyBin, [exporterScript, "--episode", ep, "--out-dir", targetDir], { stdio: "inherit" });
        exported = true;
        console.log(`  [srt]  Generated ${epCap}_Master_16x9.{en,id}.srt fallback from ${ep}_timeline.json.`);
        break;
      } catch {
        // Try next Python binary or warn non-fatally below
      }
    }
    if (!exported) {
      console.warn(`  [srt]  WARNING: Could not auto-export fallback SRT for ${epCap} (non-fatal).`);
    }
  }

  return { copied };
}

function pushBrainStateWithMerge(mutateFn, message, maxAttempts = 3) {
  const lockPath = path.join(BRAIN_DIR, "state", "lock.json");
  const pendingPath = path.join(BRAIN_DIR, "state", "pending_runs.json");
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    pullBrainRepo();
    const freshLock = readJson(lockPath);
    const freshPending = readJson(pendingPath);
    const updated = mutateFn(freshLock, freshPending);
    if (!updated) return false;

    writeJson(lockPath, updated.lock);
    writeJson(pendingPath, updated.pendingRuns);
    execFileSync("git", ["-C", BRAIN_DIR, "add", "state/lock.json", "state/pending_runs.json"], { stdio: "pipe" });
    const staged = execFileSync("git", ["-C", BRAIN_DIR, "diff", "--cached", "--name-only"], { encoding: "utf8" }).trim();
    if (!staged) return false;

    execFileSync("git", ["-C", BRAIN_DIR, "commit", "-m", message], { stdio: "inherit" });
    try {
      execFileSync("git", ["-C", BRAIN_DIR, "push", "origin", "main"], { stdio: "inherit" });
      return true;
    } catch (err) {
      if (attempt >= maxAttempts) throw err;
      console.warn(`[sync-to-laptop] WARN: Push rejected (attempt ${attempt}/${maxAttempts}); resetting to fresh origin/main and retrying merge.`);
      execFileSync("git", ["-C", BRAIN_DIR, "fetch", "origin", "main"], { stdio: "pipe" });
      execFileSync("git", ["-C", BRAIN_DIR, "reset", "--hard", "origin/main"], { stdio: "pipe" });
    }
  }
  return false;
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const cleanVps = args.includes("--clean-vps");
  const refreshOnly = args.includes("--refresh-queue");
  const skipSheet = args.includes("--skip-sheet");
  const strictSheet = args.includes("--strict-sheet");
  const epIdx = args.indexOf("--episode");
  const targetEp = epIdx >= 0 ? String(args[epIdx + 1] || "").trim().toLowerCase() : null;

  const { host, stagingDir } = resolveVpsConfig();
  pullBrainRepo();

  const lockPath = path.join(BRAIN_DIR, "state", "lock.json");
  const pendingPath = path.join(BRAIN_DIR, "state", "pending_runs.json");
  const lock = readJson(lockPath);
  const pending = readJson(pendingPath);

  const vpsState = fetchVpsStagingState(host, stagingDir);
  const stagedIds = vpsState.episodes.map((e) => String(e.episode).toLowerCase());
  const reconciled = reconcileLockQueue(lock, pending, stagedIds);

  if (dryRun) {
    const cap = checkQueueCap(reconciled.lock);
    console.log(
      JSON.stringify(
        {
          ok: true,
          mode: "dry-run",
          vpsFreeGb: vpsState.freeGb,
          stagedEpisodes: vpsState.episodes.map((e) => ({
            episode: e.episode,
            runId: e.runId,
            files: (e.files || []).map((f) => ({ name: f.canonicalName, mb: Number((f.bytes / 1e6).toFixed(2)) })),
          })),
          queueCap: cap,
          activeSession: reconciled.lock.activeSession,
          healedStaleLock: reconciled.healedStaleLock,
          cleanVps,
          skipSheet,
        },
        null,
        2,
      ),
    );
    return;
  }

  if (refreshOnly && !targetEp && vpsState.episodes.length === 0) {
    if (hasMaterialStateChange(lock, reconciled.lock, pending, reconciled.pendingRuns)) {
      pushBrainStateWithMerge((freshLock, freshPending) => {
        const next = reconcileLockQueue(freshLock, freshPending, stagedIds);
        return hasMaterialStateChange(freshLock, next.lock, freshPending, next.pendingRuns) ? next : null;
      }, "sync: refresh-queue reconciled lock.json");
      console.log(`[sync-to-laptop] Queue refreshed: 0 parked episodes (VPS free ${vpsState.freeGb} GB).`);
    } else {
      console.log(`[sync-to-laptop] Queue refreshed: 0 parked episodes (VPS free ${vpsState.freeGb} GB; state unchanged).`);
    }
    return;
  }

  // Pull latest public repo metadata/thumbnails cleanly if no uncommitted conflicts
  try {
    execFileSync("git", ["-C", ROOT, "pull", "--ff-only", "origin", "main"], { stdio: "pipe" });
  } catch {
    console.log("[sync-to-laptop] Skipping public repo git pull (local edits present).");
  }

  const toSync = targetEp
    ? vpsState.episodes.filter((e) => String(e.episode).toLowerCase() === targetEp)
    : vpsState.episodes;

  if (toSync.length === 0) {
    if (hasMaterialStateChange(lock, reconciled.lock, pending, reconciled.pendingRuns)) {
      pushBrainStateWithMerge((freshLock, freshPending) => {
        const next = reconcileLockQueue(freshLock, freshPending, stagedIds);
        return hasMaterialStateChange(freshLock, next.lock, freshPending, next.pendingRuns) ? next : null;
      }, "sync: refresh-queue (0 episodes pending)");
      console.log(`[sync-to-laptop] No parked episodes to sync (VPS free ${vpsState.freeGb} GB).`);
    } else {
      console.log(`[sync-to-laptop] No parked episodes to sync (VPS free ${vpsState.freeGb} GB; state unchanged).`);
    }
    return;
  }

  const remainingStaged = new Set(stagedIds);
  const cleanedEps = new Set();
  const syncedMap = new Map();
  let lastSyncUtc = null;
  for (const manifest of toSync) {
    const ep = String(manifest.episode).toLowerCase();
    const epCap = ep.charAt(0).toUpperCase() + ep.slice(1);
    console.log(`\n=== Syncing ${ep.toUpperCase()} (run ${manifest.runId}) ===`);

    for (const file of manifest.files || []) {
      const remoteMp4 = `${stagingDir}/${ep}/${file.canonicalName}`;
      await downloadResumableFile({
        host,
        remotePath: remoteMp4,
        destPath: path.join(episodeFinalDir(ep), file.canonicalName),
        expectedBytes: file.bytes,
        expectedSha256: file.sha256,
      });
      if (file.qaSheetName) {
        await downloadResumableFile({
          host,
          remotePath: `${stagingDir}/${ep}/${file.qaSheetName}`,
          destPath: path.join(ROOT, "out", `cloud_${ep}`, file.qaSheetName),
        });
      }
    }

    // Mirror metadata & dual-language SRT sidecars from studio-brain/episodes/ into Final/ if missing locally
    syncEpisodeSidecars(ep, { brainDir: BRAIN_DIR, finalDir: FINAL_DIR, rootDir: ROOT, runSrtFallback: true });

    let sheetPendingReason = null;
    if (!skipSheet) {
      try {
        syncEpisodeToSheet(ep);
      } catch (err) {
        if (strictSheet) throw err;
        const firstLine = String(err && err.message ? err.message : err).split(/\r?\n/)[0].trim();
        sheetPendingReason = firstLine.slice(0, 180);
        console.warn(`  [sheet] WARN: Sheet sync skipped (${sheetPendingReason}); continuing verified VPS cleanup.`);
      }
    }

    if (cleanVps) {
      const safeEpDir = `${stagingDir}/${ep}`.replace(/'/g, "'\\''");
      sshExec(host, `rm -rf '${safeEpDir}'`);
      remainingStaged.delete(ep);
      cleanedEps.add(ep);
      console.log(`  [vps]  Cleaned ${stagingDir}/${ep} after local SHA-256 + ffprobe verification.`);
    }

    const nowIso = new Date().toISOString();
    lastSyncUtc = nowIso;
    syncedMap.set(ep, {
      syncedUtc: nowIso,
      sheetStatus: sheetPendingReason ? "pending_cli" : (!skipSheet ? "synced" : null),
      sheetPendingReason,
    });
  }

  let finalParkedCount = remainingStaged.size;
  let finalMaxParked = Number(reconciled.lock.maxParkedEpisodes || 10);
  pushBrainStateWithMerge((freshLock, freshPending) => {
    const nowIso = new Date().toISOString();
    const mergedParked = new Set((freshLock?.parkedEpisodes || []).map((s) => String(s).trim().toLowerCase()).filter(Boolean));
    for (const s of remainingStaged) mergedParked.add(s);
    for (const c of cleanedEps) mergedParked.delete(c);
    const nextLock = {
      schemaVersion: freshLock?.schemaVersion || 1,
      maxParkedEpisodes: Number(freshLock?.maxParkedEpisodes || 10),
      activeSession: freshLock?.activeSession && !isLockStale(freshLock.activeSession, Date.parse(nowIso))
        ? freshLock.activeSession
        : null,
      parkedEpisodes: [...mergedParked].sort(),
      lastRefreshUtc: nowIso,
      lastSyncUtc: lastSyncUtc || freshLock?.lastSyncUtc || null,
    };
    const nextPending = {
      schemaVersion: freshPending?.schemaVersion || 1,
      runs: (freshPending?.runs || []).map((r) => {
        const copy = { ...r };
        const epKey = String(copy.episode || "").toLowerCase();
        if (syncedMap.has(epKey)) {
          const info = syncedMap.get(epKey);
          copy.status = "synced_to_laptop";
          copy.syncedUtc = info.syncedUtc;
          if (info.sheetStatus === "pending_cli") {
            copy.sheetStatus = "pending_cli";
            copy.sheetPendingReason = info.sheetPendingReason;
          } else if (info.sheetStatus === "synced") {
            copy.sheetStatus = "synced";
          }
        }
        return copy;
      }),
    };
    finalParkedCount = nextLock.parkedEpisodes.length;
    finalMaxParked = nextLock.maxParkedEpisodes;
    return { lock: nextLock, pendingRuns: nextPending };
  }, `sync: synced [${toSync.map((e) => e.episode).join(",")}] to laptop${cleanVps ? " + cleaned VPS" : ""}`);
  console.log(`\n[sync-to-laptop] DONE. Remaining VPS parked queue: ${finalParkedCount}/${finalMaxParked}`);
}

if (require.main === module) {
  const isDryRun = process.argv.includes("--dry-run");
  if (!isDryRun && !acquireSyncProcessLock()) {
    console.log("[sync-to-laptop] Another Blueprint Earth sync is already running; skipping safely.");
    process.exit(0);
  }
  main()
    .catch((err) => {
      console.error(`[sync-to-laptop] ERROR: ${err.message}`);
      process.exitCode = 1;
    })
    .finally(() => {
      if (!isDryRun) releaseSyncProcessLock();
    });
}

module.exports = { isLockStale, checkQueueCap, reconcileLockQueue, hasMaterialStateChange, syncEpisodeSidecars, episodeFinalDir, planDownloadRanges };
