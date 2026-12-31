#!/usr/bin/env node
"use strict";

/**
 * Blueprint Earth — Idempotent Production Hub Google Sheets Sync CLI.
 *
 * Reads BLUEPRINT_SHEET_ID strictly from untracked `.env` / environment and
 * uses `gsheets readonly` / `gsheets mutate` to append a newly synced episode's
 * 3-row cluster (Master + 2 Teasers) into `Content Library`, insert its live
 * formula row into `Dashboard`, update `Next Rotation`, and mark matching
 * `Topic Pipeline` target `Completed`.
 *
 * Safe to re-run: skips automatically if `EPXX` already exists in `Content Library`.
 */

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { loadDotEnvInto } = require("./artifact-crypto");

const ROOT = path.resolve(__dirname, "..");

function resolveGsheetsCandidates() {
  if (process.platform !== "win32") return ["gsheets"];
  const candidates = [];
  const shimsDir = path.join(os.homedir(), ".gemini", "antigravity", "plugin_cli_shims");
  if (fs.existsSync(shimsDir)) {
    const shims = [];
    for (const d of fs.readdirSync(shimsDir, { withFileTypes: true })) {
      if (!d.isDirectory() || !d.name.startsWith("agy-plugin-cli-")) continue;
      const cmdPath = path.join(shimsDir, d.name, "gsheets.cmd");
      if (fs.existsSync(cmdPath)) {
        shims.push({ cmdPath, mtimeMs: fs.statSync(cmdPath).mtimeMs });
      }
    }
    shims.sort((a, b) => b.mtimeMs - a.mtimeMs);
    for (const s of shims) candidates.push(s.cmdPath);
  }
  candidates.push("gsheets");
  return candidates;
}

function runGsheets(args) {
  const opts = { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] };
  const candidates = resolveGsheetsCandidates();
  let lastErr = null;
  for (const bin of candidates) {
    try {
      if (process.platform === "win32") {
        return execFileSync("cmd.exe", ["/d", "/s", "/c", bin, ...args], opts).trim();
      }
      return execFileSync(bin, args, opts).trim();
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error("No working gsheets CLI shim found");
}

function episodeFinalDir(ep, baseFinalDir = path.join(ROOT, "Final")) {
  const m = String(ep || "").trim().match(/(\d+)/);
  return m ? path.join(baseFinalDir, `Episode ${m[1].padStart(2, "0")}`) : baseFinalDir;
}

function resolveEpisodeFile(ep, filename, baseFinalDir = path.join(ROOT, "Final")) {
  const sub = path.join(episodeFinalDir(ep, baseFinalDir), filename);
  if (fs.existsSync(sub)) return sub;
  return path.join(baseFinalDir, filename);
}

function ffprobeDurationMin(mp4Path, fallbackSec = 0) {
  if (!fs.existsSync(mp4Path)) return Number((fallbackSec / 60).toFixed(2));
  try {
    const out = execFileSync(
      "ffprobe",
      ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", mp4Path],
      { encoding: "utf8" },
    ).trim();
    const sec = Number(out);
    if (Number.isFinite(sec) && sec > 0) return Number((sec / 60).toFixed(2));
  } catch {
    // Fallback to metadata duration
  }
  return Number((fallbackSec / 60).toFixed(2));
}

function computeNextRotation(archetypes, currentArchetype) {
  const pool = archetypes && archetypes.length > 0
    ? archetypes
    : ["LiveFootageKineticSlam", "MacroPortalZoom", "TelemetryCountdownHook", "SplitCompareReveal", "BlueprintUnfoldStage"];
  const idx = pool.indexOf(currentArchetype);
  const start = idx >= 0 ? (idx + 1) % pool.length : 0;
  return [0, 1, 2].map((o) => pool[(start + o) % pool.length]).join("  →  ");
}

function buildEpisodeSheetCluster({ epCode, epCap, lastNo, meta = {}, regEntry = {}, finalDir }) {
  const safeFinalDir = finalDir || path.join(ROOT, "Final");
  const masterMin = ffprobeDurationMin(resolveEpisodeFile(epCode, `${epCap}_Master_16x9.mp4`, safeFinalDir), Number(meta.durationSec || 600));
  const hasShortFiles =
    fs.existsSync(resolveEpisodeFile(epCode, `${epCap}_Short1_9x16.mp4`, safeFinalDir)) ||
    fs.existsSync(resolveEpisodeFile(epCode, `${epCap}_Short2_9x16.mp4`, safeFinalDir));
  const hasShortMeta = Boolean(meta.short1Title || meta.short1Caption || meta.short2Title || meta.short2Caption);
  const isV91Shorts = hasShortFiles || hasShortMeta;

  const pipelineVer = meta.pipelineVersion || regEntry.pipelineVersion || (isV91Shorts ? "v9.1" : "v7.4");
  const opening = meta.openingArchetype || regEntry.openingArchetype || "MacroPortalZoom";
  const title = meta.primaryTitle || regEntry.title || `${epCode} Documentary`;
  const thumbFile = `${epCap}_Thumbnail_A_EditorialCollage.png`;
  const timing = meta.productionTiming || regEntry.productionTiming || null;
  const timingParts = [];
  if (timing && Number.isFinite(Number(timing.totalCycleMinutes))) {
    const cloudBit = Number.isFinite(Number(timing.cloudRenderMinutes))
      ? ` | Cloud ${Number(timing.cloudRenderMinutes).toFixed(1)}m`
      : "";
    timingParts.push(`Prod: ${Number(timing.totalCycleMinutes).toFixed(1)}m${cloudBit}`);
  }
  if (timing && Number.isFinite(Number(timing.criticFinalScore))) {
    timingParts.push(`Critic ${timing.criticFinalScore}/100`);
  }
  const timingSuffix = timingParts.length > 0 ? ` [${timingParts.join(" · ")}]` : "";
  const notes = `${pipelineVer} Encrypted Relay Flagship (${opening}, Critic >= 90/100, synced via VPS Parking Relay + SHA-256 & ffprobe verified).${timingSuffix}`;

  if (isV91Shorts) {
    const epNum = Number((epCode.match(/\d+/) || [0])[0]);
    const hasTeaser1File = fs.existsSync(resolveEpisodeFile(epCode, `${epCap}_Teaser1_9x16.mp4`, safeFinalDir));
    const includeTeaser1 = hasTeaser1File || (epNum > 0 && epNum <= 16 && !hasShortFiles);
    const t1Min = includeTeaser1 ? ffprobeDurationMin(resolveEpisodeFile(epCode, `${epCap}_Teaser1_9x16.mp4`, safeFinalDir), 38) : null;
    const short1Min = ffprobeDurationMin(resolveEpisodeFile(epCode, `${epCap}_Short1_9x16.mp4`, safeFinalDir), 60);
    const short2Min = ffprobeDurationMin(resolveEpisodeFile(epCode, `${epCap}_Short2_9x16.mp4`, safeFinalDir), 60);
    let nextNo = lastNo + 1;
    const rows = [
      [
        nextNo++, epCode, `${epCap}_Master_16x9.mp4`, "16:9 Long-Form", masterMin,
        "YouTube & FB Video", title, meta.facebookLongCaption || meta.youtubeDescription || "",
        thumbFile, "Siap Upload", "Siap Upload", "", notes,
      ],
    ];
    if (includeTeaser1) {
      rows.push([
        nextNo++, `${epCode}-T1`, `${epCap}_Teaser1_9x16.mp4`, "9:16 Funnel Teaser", t1Min,
        "YT Shorts, IG & FB Reels", `${title} — Launch Teaser`, meta.facebookReelsCaption1 || "",
        thumbFile, "Siap Upload", "Siap Upload", "", `${pipelineVer} Launch Funnel Teaser (link Related Video to Master).`,
      ]);
    }
    rows.push(
      [
        nextNo++, `${epCode}-S1`, `${epCap}_Short1_9x16.mp4`, "9:16 Explainer Short", short1Min,
        "YT Shorts, IG & FB Reels", meta.short1Title || `${title} — Short 1`, meta.short1Caption || "",
        thumbFile, "Siap Upload", "Siap Upload", "", `${pipelineVer} Standalone Explainer Short 1 (seamless loop, 0 promo outro).`,
      ],
      [
        nextNo++, `${epCode}-S2`, `${epCap}_Short2_9x16.mp4`, "9:16 Explainer Short", short2Min,
        "YT Shorts, IG & FB Reels", meta.short2Title || `${title} — Short 2`, meta.short2Caption || "",
        thumbFile, "Siap Upload", "Siap Upload", "", `${pipelineVer} Standalone Explainer Short 2 (seamless loop, 0 promo outro).`,
      ],
    );
    return {
      rows,
      isV91Shorts: true,
      pipelineVer,
      opening,
      dashboardVerticalSummary: includeTeaser1 ? "1 Teaser + 2 Shorts" : "2 Standalone Shorts",
      masterMin,
      t1Min,
      short1Min,
      short2Min,
    };
  }

  const t1Min = ffprobeDurationMin(resolveEpisodeFile(epCode, `${epCap}_Teaser1_9x16.mp4`, safeFinalDir), 54);
  const t2Min = ffprobeDurationMin(resolveEpisodeFile(epCode, `${epCap}_Teaser2_9x16.mp4`, safeFinalDir), 54);
  const rows = [
    [
      lastNo + 1, epCode, `${epCap}_Master_16x9.mp4`, "16:9 Long-Form", masterMin,
      "YouTube & FB Video", title, meta.facebookLongCaption || meta.youtubeDescription || "",
      thumbFile, "Siap Upload", "Siap Upload", "", notes,
    ],
    [
      lastNo + 2, `${epCode}-T1`, `${epCap}_Teaser1_9x16.mp4`, "9:16 Teaser", t1Min,
      "YT Shorts, IG & FB Reels", `${title} — Teaser 1`, meta.facebookReelsCaption1 || "",
      thumbFile, "Siap Upload", "Siap Upload", "", `${pipelineVer} Full-HD Teaser 1 (VPS Relay verified).`,
    ],
    [
      lastNo + 3, `${epCode}-T2`, `${epCap}_Teaser2_9x16.mp4`, "9:16 Teaser", t2Min,
      "YT Shorts, IG & FB Reels", `${title} — Teaser 2`, meta.facebookReelsCaption2 || "",
      thumbFile, "Siap Upload", "Siap Upload", "", `${pipelineVer} Full-HD Teaser 2 (VPS Relay verified).`,
    ],
  ];
  return {
    rows,
    isV91Shorts: false,
    pipelineVer,
    opening,
    dashboardVerticalSummary: "2 Reels/Shorts",
    masterMin,
    t1Min,
    t2Min,
  };
}

function syncEpisodeToSheet(episodeId, options = {}) {
  const dryRun = Boolean(options.dryRun);
  const envCopy = { ...process.env };
  loadDotEnvInto(envCopy, ROOT);
  const sid = (envCopy.BLUEPRINT_SHEET_ID || "").trim();
  if (!sid) {
    throw new Error("BLUEPRINT_SHEET_ID is not set in environment or untracked .env");
  }

  const epLower = episodeId.trim().toLowerCase();
  const epCode = epLower.toUpperCase();
  const epCap = epLower.charAt(0).toUpperCase() + epLower.slice(1);

  const metaCandidates = [
    path.join(episodeFinalDir(epLower), `${epCap}_Metadata.json`),
    path.join(ROOT, "Final", `${epCap}_Metadata.json`),
    path.join(ROOT, "studio-brain", "episodes", `${epCap}_Metadata.json`),
  ];
  const metaPath = metaCandidates.find((p) => fs.existsSync(p));
  if (!metaPath) {
    throw new Error(`Metadata file not found for ${epCode} in Final/Episode XX/, Final/, or studio-brain/episodes/`);
  }
  const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));

  const regPath = path.join(ROOT, "data", "episode_registry.json");
  const reg = fs.existsSync(regPath) ? JSON.parse(fs.readFileSync(regPath, "utf8")) : { openingArchetypes: [], episodes: [] };
  const regEntry = (reg.episodes || []).find((e) => e.id === epLower) || {};

  // Check idempotency in Content Library!A1:B150
  const libRaw = JSON.parse(runGsheets(["readonly", "read", sid, "'Content Library'!A1:B150", "--json"]));
  const existingCodes = new Set(libRaw.map((row) => String(row[1] || "").trim().toUpperCase()));
  if (existingCodes.has(epCode)) {
    console.log(`[sync-sheet] ${epCode} already exists in Content Library — skipping (idempotent).`);
    return { synced: false, reason: "already_exists", episode: epCode };
  }

  // Find last populated row & master/vertical style template indices in Content Library
  let lastRow = 3;
  let lastNo = 0;
  let lastMasterRowIdx = 3;
  for (let i = 3; i < libRaw.length; i += 1) {
    const code = String(libRaw[i]?.[1] || "").trim().toUpperCase();
    if (code) {
      lastRow = i + 1; // 1-indexed
      if (/^EP\d+$/.test(code)) lastMasterRowIdx = i; // 0-indexed
      const n = Number(libRaw[i]?.[0]);
      if (Number.isFinite(n) && n > lastNo) lastNo = n;
    }
  }
  const lastVerticalRowIdx = Math.max(3, lastRow - 1); // 0-indexed
  const startRow = lastRow + 1;
  const cluster = buildEpisodeSheetCluster({
    epCode,
    epCap,
    lastNo,
    meta,
    regEntry,
    finalDir: path.join(ROOT, "Final"),
  });
  const { rows, pipelineVer, opening, dashboardVerticalSummary } = cluster;
  const endRow = startRow + rows.length - 1;

  // Inspect Dashboard dynamically to find last EP catalog row + Next Rotation row
  const dashRaw = JSON.parse(runGsheets(["readonly", "read", sid, "Dashboard!A1:J40", "--value-render-option", "FORMULA", "--json"]));
  let lastEpRow = 10;
  let nextRotRow = null;
  for (let i = 0; i < dashRaw.length; i += 1) {
    const colB = String(dashRaw[i]?.[1] || "").trim().toUpperCase();
    const colF = String(dashRaw[i]?.[5] || "").trim();
    if (/^EP\d+$/.test(colB)) lastEpRow = i + 1;
    if (colF === "Next Rotation") nextRotRow = i + 1;
  }
  const insertDashRowIdx = lastEpRow; // 0-indexed insert directly after lastEpRow -> new 1-indexed row = lastEpRow + 1
  const newDashRowNum = lastEpRow + 1;
  const shiftedNextRotRow = nextRotRow ? nextRotRow + 1 : null;

  // Inspect Topic Pipeline for matching target episode row
  const pipeRaw = JSON.parse(runGsheets(["readonly", "read", sid, "'Topic Pipeline'!A1:I40", "--json"]));
  let pipeMatchRow = null;
  for (let i = 4; i < pipeRaw.length; i += 1) {
    if (String(pipeRaw[i]?.[1] || "").trim().toUpperCase() === epCode) {
      pipeMatchRow = i + 1;
      break;
    }
  }

  if (dryRun) {
    console.log(
      JSON.stringify(
        {
          dryRun: true,
          episode: epCode,
          contentLibraryRange: `'Content Library'!A${startRow}:M${endRow}`,
          dashboardInsertRow: newDashRowNum,
          dashboardVerticalSummary,
          nextRotation: computeNextRotation(reg.openingArchetypes, opening),
          topicPipelineRow: pipeMatchRow,
        },
        null,
        2,
      ),
    );
    return { synced: false, dryRun: true, episode: epCode };
  }

  const rawPayload = {
    requests: [
      {
        insertDimension: {
          range: { sheetId: 100, dimension: "ROWS", startIndex: insertDashRowIdx, endIndex: insertDashRowIdx + 1 },
          inheritFromBefore: true,
        },
      },
      {
        copyPaste: {
          source: { sheetId: 0, startRowIndex: lastMasterRowIdx, endRowIndex: lastMasterRowIdx + 1, startColumnIndex: 0, endColumnIndex: 13 },
          destination: { sheetId: 0, startRowIndex: startRow - 1, endRowIndex: startRow, startColumnIndex: 0, endColumnIndex: 13 },
          pasteType: "PASTE_FORMAT",
        },
      },
      {
        copyPaste: {
          source: { sheetId: 0, startRowIndex: lastMasterRowIdx, endRowIndex: lastMasterRowIdx + 1, startColumnIndex: 0, endColumnIndex: 13 },
          destination: { sheetId: 0, startRowIndex: startRow - 1, endRowIndex: startRow, startColumnIndex: 0, endColumnIndex: 13 },
          pasteType: "PASTE_DATA_VALIDATION",
        },
      },
      {
        copyPaste: {
          source: { sheetId: 0, startRowIndex: lastVerticalRowIdx, endRowIndex: lastVerticalRowIdx + 1, startColumnIndex: 0, endColumnIndex: 13 },
          destination: { sheetId: 0, startRowIndex: startRow, endRowIndex: endRow, startColumnIndex: 0, endColumnIndex: 13 },
          pasteType: "PASTE_FORMAT",
        },
      },
      {
        copyPaste: {
          source: { sheetId: 0, startRowIndex: lastVerticalRowIdx, endRowIndex: lastVerticalRowIdx + 1, startColumnIndex: 0, endColumnIndex: 13 },
          destination: { sheetId: 0, startRowIndex: startRow, endRowIndex: endRow, startColumnIndex: 0, endColumnIndex: 13 },
          pasteType: "PASTE_DATA_VALIDATION",
        },
      },
    ],
  };

  const batchOps = [
    { op: "write", range: `'Content Library'!A${startRow}:M${endRow}`, data: rows },
    { op: "write", range: "Dashboard!H5:H5", data: [[`${pipelineVer} Encrypted Relay`]] },
    {
      op: "write",
      range: `Dashboard!B${newDashRowNum}:I${newDashRowNum}`,
      data: [[
        epCode,
        `='Content Library'!G${startRow}`,
        `${pipelineVer} Cloud`,
        opening,
        `='Content Library'!E${startRow}`,
        `='Content Library'!J${startRow}`,
        `='Content Library'!K${startRow}`,
        dashboardVerticalSummary,
      ]],
    },
  ];
  if (shiftedNextRotRow) {
    batchOps.push({
      op: "write",
      range: `Dashboard!G${shiftedNextRotRow}:G${shiftedNextRotRow}`,
      data: [[computeNextRotation(reg.openingArchetypes, opening)]],
    });
  }
  if (pipeMatchRow) {
    batchOps.push({
      op: "write",
      range: `'Topic Pipeline'!H${pipeMatchRow}:H${pipeMatchRow}`,
      data: [["Completed"]],
    });
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "be-sheet-"));
  try {
    const rawFile = path.join(tmpDir, "raw.json");
    const batchFile = path.join(tmpDir, "batch.json");
    fs.writeFileSync(rawFile, JSON.stringify(rawPayload, null, 2), "utf8");
    fs.writeFileSync(batchFile, JSON.stringify(batchOps, null, 2), "utf8");
    runGsheets(["mutate", "raw-batch", sid, "-f", rawFile]);
    runGsheets(["mutate", "batch", sid, "-f", batchFile]);
    console.log(`[sync-sheet] Synced ${epCode} -> Content Library rows ${startRow}-${endRow}, Dashboard row ${newDashRowNum}.`);
    return { synced: true, episode: epCode, startRow, dashboardRow: newDashRowNum };
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function main() {
  const epIdx = process.argv.indexOf("--episode");
  if (epIdx < 0 || !process.argv[epIdx + 1]) {
    throw new Error("Usage: node scripts/sync-sheet-episode.js --episode <epXX> [--dry-run]");
  }
  const dryRun = process.argv.includes("--dry-run");
  syncEpisodeToSheet(process.argv[epIdx + 1], { dryRun });
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    console.error(`[sync-sheet] ERROR: ${err.message}`);
    process.exit(1);
  }
}

module.exports = { syncEpisodeToSheet, computeNextRotation, buildEpisodeSheetCluster };
