#!/usr/bin/env node
/**
 * Blueprint Earth v11.3 — Single-Browser Fast Batch Stills Renderer.
 *
 * Opens ONE headless Chromium instance via @remotion/renderer (`openBrowser`),
 * caches `selectComposition()` per composition ID, and renders 40+ QA stills
 * in ~45-90s instead of spawning 39 separate Chromium cold boots (~15-20m).
 *
 * Usage:
 *   node scripts/render_stills_fast.mjs --bundle out/ep18_preview_bundle --jobs out/stills_ep18/jobs.json --gl angle --concurrency 2
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { openBrowser, selectComposition, renderStill } from "@remotion/renderer";

const DEFAULT_CONCURRENCY = Math.min(4, Math.max(1, os.cpus().length || 2));

function parseArgs(argv) {
  const out = {
    bundle: "",
    jobs: "",
    gl: process.platform === "win32" ? "angle" : "swangle",
    concurrency: DEFAULT_CONCURRENCY,
  };
  for (let i = 2; i < argv.length; i++) {
    const k = argv[i];
    if (k === "--bundle") out.bundle = argv[++i];
    else if (k === "--jobs") out.jobs = argv[++i];
    else if (k === "--gl") out.gl = argv[++i];
    else if (k === "--concurrency") out.concurrency = Math.max(1, Number(argv[++i]) || DEFAULT_CONCURRENCY);
  }
  if (!out.bundle || !out.jobs) {
    throw new Error("Required flags: --bundle <dir> --jobs <jobs.json>");
  }
  return out;
}

async function runPool(items, concurrency, worker) {
  let cursor = 0;
  const runners = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (cursor < items.length) {
      const idx = cursor++;
      await worker(items[idx], idx);
    }
  });
  await Promise.all(runners);
}

async function main() {
  const args = parseArgs(process.argv);
  const serveUrl = path.resolve(args.bundle);
  const jobs = JSON.parse(fs.readFileSync(path.resolve(args.jobs), "utf8"));
  if (!Array.isArray(jobs) || jobs.length === 0) {
    console.log(JSON.stringify({ renderedCount: 0, elapsedSec: 0, avgMsPerStill: 0 }));
    return;
  }

  const t0 = Date.now();
  const browser = await openBrowser("chrome", {
    chromiumOptions: { gl: args.gl },
  });

  try {
    const compCache = new Map();
    const uniqueIds = [...new Set(jobs.map((j) => j.compId))];
    await runPool(uniqueIds, Math.min(args.concurrency, uniqueIds.length), async (id) => {
      const comp = await selectComposition({
        serveUrl,
        id,
        puppeteerInstance: browser,
        chromiumOptions: { gl: args.gl },
      });
      compCache.set(id, comp);
    });

    await runPool(jobs, args.concurrency, async (job) => {
      const outPath = path.resolve(job.outPath);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      const comp = compCache.get(job.compId);
      const safeFrame = Math.max(0, Math.min(comp.durationInFrames - 1, Math.round(Number(job.frame) || 0)));
      await renderStill({
        serveUrl,
        composition: comp,
        frame: safeFrame,
        output: outPath,
        imageFormat: job.fmt || "jpeg",
        jpegQuality: job.fmt === "png" ? undefined : Number(job.jpegQuality) || 90,
        puppeteerInstance: browser,
        chromiumOptions: { gl: args.gl },
      });
    });

    const elapsedMs = Date.now() - t0;
    console.log(
      JSON.stringify({
        renderedCount: jobs.length,
        uniqueCompositions: uniqueIds.length,
        concurrency: args.concurrency,
        elapsedSec: Number((elapsedMs / 1000).toFixed(2)),
        avgMsPerStill: Math.round(elapsedMs / jobs.length),
      }),
    );
  } finally {
    await browser.close({ silent: false });
  }
}

main().catch((err) => {
  console.error("render_stills_fast failed:", err && err.stack ? err.stack : err);
  process.exit(1);
});
