#!/usr/bin/env python3
"""Blueprint Earth v9.2 — Generic Fast Episode Stills, 320px Mobile Pill QA & Contact Grid Renderer.

Replaces writing per-episode render_epXX_stills.py boilerplate and adds:
  - `--reuse-bundle`: skip `remotion bundle` (~20s) when re-rendering stills without code rebuild, or
    rebuild cleanly only when TSX changed.
  - `--only tag1,tag2`: selectively re-render specific beats or `thumbnail` in seconds.
  - Automatic discovery of all chapters (`ch01..ch06`), `Teaser1`, and `Short1`/`Short2` (or legacy `Teaser2`)
    directly from `src/data/<ep>_timeline.json`.

Usage:
  python3 scripts/render_episode_stills.py --episode ep16
  python3 scripts/render_episode_stills.py --episode ep16 --reuse-bundle --only thumbnail,ch02_p2_b03
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Any

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
NPX = "npx.cmd" if sys.platform == "win32" else "npx"
GL_FLAG = "--gl=angle" if sys.platform == "win32" else "--gl=swangle"


def run_cmd(cmd: list[str], label: str) -> None:
    proc = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        print(f"FAILED [{label}]:\n{proc.stdout}\n{proc.stderr}", file=sys.stderr)
        sys.exit(proc.returncode)


def render_still(bundle_dir: Path, comp_id: str, out_path: Path, frame: int, fmt: str = "jpeg") -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        NPX,
        "remotion",
        "still",
        str(bundle_dir),
        comp_id,
        str(out_path),
        f"--frame={frame}",
        GL_FLAG,
        f"--image-format={fmt}",
    ]
    run_cmd(cmd, f"{comp_id}@{frame}")


def measure_luma_spread(img_path: Path) -> dict[str, float]:
    arr = np.asarray(Image.open(img_path).convert("RGB"), dtype=np.float32)
    luma = 0.2126 * arr[:, :, 0] + 0.7152 * arr[:, :, 1] + 0.0722 * arr[:, :, 2]
    return {
        "mean": round(float(luma.mean()), 2),
        "std": round(float(luma.std()), 2),
        "p95_p05": round(float(np.percentile(luma, 95) - np.percentile(luma, 5)), 2),
    }


def make_grid(paths: list[tuple[str, Path]], cols: int, tile_w: int, tile_h: int, out_path: Path) -> None:
    rows = (len(paths) + cols - 1) // cols
    label_h = 26
    canvas = Image.new("RGB", (cols * tile_w, rows * (tile_h + label_h)), (9, 13, 20))
    draw = ImageDraw.Draw(canvas)
    for i, (label, p) in enumerate(paths):
        im = Image.open(p).convert("RGB").resize((tile_w, tile_h), Image.Resampling.LANCZOS)
        r, c = divmod(i, cols)
        x = c * tile_w
        y = r * (tile_h + label_h)
        canvas.paste(im, (x, y))
        draw.rectangle([x, y + tile_h, x + tile_w, y + tile_h + label_h], fill=(14, 42, 77))
        draw.text((x + 10, y + tile_h + 6), label[:46], fill=(242, 237, 228))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out_path, optimize=True)


def make_mobile_thumb_qa(thumb_path: Path, out_path: Path, duration_label: str) -> None:
    full = Image.open(thumb_path).convert("RGB")
    draw_full = ImageDraw.Draw(full)
    x1, y1 = 1280 - 16 - 140, 720 - 16 - 44
    x2, y2 = 1280 - 16, 720 - 16
    draw_full.rounded_rectangle([x1, y1, x2, y2], radius=8, fill=(10, 10, 12), outline=(220, 60, 60), width=2)
    draw_full.text((x1 + 36, y1 + 14), duration_label, fill=(255, 255, 255))
    mobile = full.resize((320, 180), Image.Resampling.LANCZOS)
    sheet = Image.new("RGB", (1280, 940), (14, 18, 26))
    sheet.paste(full, (0, 0))
    sheet.paste(mobile, (480, 740))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, optimize=True)


def _sample_beats(beats: list[dict[str, Any]], target_count: int) -> list[tuple[int, float]]:
    """Deterministically spread `target_count` samples across all beats of a unit."""
    n = len(beats)
    if n == 0:
        return []
    if n >= target_count:
        idxs = [min(n - 1, int(round(i * (n - 1) / max(1, target_count - 1)))) for i in range(target_count)]
        return [(idx, 0.35 if idx > 0 else 0.14) for idx in idxs]
    picks: list[tuple[int, float]] = []
    for idx in range(n):
        picks.append((idx, 0.18 if idx == 0 else 0.32))
    extra = target_count - len(picks)
    for e in range(extra):
        b_idx = min(n - 1, (e + 1) % n)
        picks.append((b_idx, 0.72))
    picks.sort(key=lambda t: (t[0], t[1]))
    return picks


def build_still_plan(ep: str, timeline: dict[str, Any], stills_dir: Path) -> tuple[list[tuple[str, str, Path, int, str]], list[tuple[str, str, Path, int, str]], list[tuple[str, str, Path, int, str]]]:
    ep_low = ep.strip().lower()
    ep_cap = ep_low[:1].upper() + ep_low[1:]

    ch_jobs: list[tuple[str, str, Path, int, str]] = []
    for ch in timeline.get("chapters") or []:
        cid = ch["id"]
        num = cid.replace("ch", "")
        comp = f"{ep_cap}Ch{num}"
        beats = ch.get("beats") or []
        for idx_p, (b_idx, frac) in enumerate(_sample_beats(beats, 4), start=1):
            b = beats[b_idx]
            fr = int(b["startFrame"] + b["durationFrames"] * frac)
            tag = f"{cid}_p{idx_p}_b{b_idx + 1:02d}_{b.get('role', 'beat')}"
            ch_jobs.append((f"{comp} · {tag} @{fr}", comp, stills_dir / f"{tag}.jpg", fr, tag))

    ts_jobs: list[tuple[str, str, Path, int, str]] = []
    f0_jobs: list[tuple[str, str, Path, int, str]] = [
        (f"{ep_cap}Ch01_f0", f"{ep_cap}Ch01", stills_dir / "frame0_ch01.jpg", 0, "frame0_ch01"),
    ]
    for group in ("teasers", "shorts"):
        raw = timeline.get(group) or {}
        if not isinstance(raw, dict):
            continue
        for vid, vdata in raw.items():
            v_cap = vid[:1].upper() + vid[1:]
            comp = f"{ep_cap}{v_cap}Vertical"
            f0_jobs.append((f"{ep_cap}_{vid}_f0", comp, stills_dir / f"frame0_{vid}.jpg", 0, f"frame0_{vid}"))
            beats = vdata.get("beats") or []
            for slot_i, (b_idx, frac) in enumerate(_sample_beats(beats, 6), start=1):
                b = beats[b_idx]
                fr = int(b["startFrame"] + b["durationFrames"] * frac)
                tag = f"{vid}_s{slot_i:02d}_b{b_idx + 1}_{b.get('role', 'beat')}"
                ts_jobs.append((f"{vid.upper()} B{b_idx + 1} ({int(frac * 100)}%) @{fr}", comp, stills_dir / f"{tag}.jpg", fr, tag))

    return ch_jobs, ts_jobs, f0_jobs


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(description="Blueprint Earth v9.2 Generic Fast Stills & Mobile QA Renderer")
    ap.add_argument("--episode", required=True, help="Episode id, e.g. ep16")
    ap.add_argument("--only", default="", help="Comma-separated tag substrings to re-render (e.g. thumbnail,ch02_p2)")
    ap.add_argument("--reuse-bundle", action="store_true", help="Reuse existing out/<ep>_preview_bundle without re-bundling")
    ap.add_argument("--skip-tsc", action="store_true", help="Skip npx tsc --noEmit check")
    ap.add_argument("--workers", type=int, default=2, help="Parallel Remotion still workers (default 2)")
    args = ap.parse_args(argv)

    ep = args.episode.strip().lower()
    ep_cap = ep[:1].upper() + ep[1:]
    ep_num = int("".join(ch for ch in ep if ch.isdigit()) or "0")
    bundle_dir = ROOT / "out" / f"{ep}_preview_bundle"
    stills_dir = ROOT / "out" / f"stills_{ep}"
    thumb_dir = ROOT / "Final" / f"Episode {ep_num:02d}" if ep_num > 0 else ROOT / "Final"
    thumb_out = thumb_dir / f"{ep_cap}_Thumbnail_A_EditorialCollage.png"
    timeline_path = ROOT / "src" / "data" / f"{ep}_timeline.json"
    entry_path = ROOT / "src" / "episodes" / ep / "entry.ts"
    entry_arg = str(entry_path.relative_to(ROOT)) if entry_path.exists() else "src/index.ts"

    only_tags = {t.strip() for t in args.only.split(",") if t.strip()} or None
    stills_dir.mkdir(parents=True, exist_ok=True)
    thumb_out.parent.mkdir(parents=True, exist_ok=True)
    timeline = json.loads(timeline_path.read_text(encoding="utf-8"))

    if not args.skip_tsc:
        run_cmd([NPX, "tsc", "--noEmit"], "tsc --noEmit")

    if not (args.reuse_bundle and (bundle_dir / "index.html").exists()):
        run_cmd([NPX, "remotion", "bundle", entry_arg, "--out-dir", str(bundle_dir)], f"remotion bundle {ep}")

    total_s = int(round(float(timeline.get("totalDurationSec", 600))))
    dur_lbl = f"{total_s // 60}:{total_s % 60:02d}"
    mobile_qa = stills_dir / "thumb_mobile_320_qa.png"
    if not only_tags or any("thumb" in t.lower() for t in only_tags):
        render_still(bundle_dir, f"{ep_cap}ThumbnailA", thumb_out, 0, fmt="png")
        make_mobile_thumb_qa(thumb_out, mobile_qa, dur_lbl)

    ch_jobs, ts_jobs, f0_jobs = build_still_plan(ep, timeline, stills_dir)
    all_jobs = ch_jobs + ts_jobs + f0_jobs
    if only_tags:
        to_run = [j for j in all_jobs if any(t in j[4] for t in only_tags)]
    else:
        to_run = all_jobs

    if to_run:
        with ThreadPoolExecutor(max_workers=max(1, args.workers)) as ex:
            futs = [ex.submit(render_still, bundle_dir, comp, out_p, fr, "jpeg") for _, comp, out_p, fr, _ in to_run]
            for fut in futs:
                fut.result()

    if ch_jobs and all(p.exists() for _, _, p, _, _ in ch_jobs):
        make_grid([(lbl, p) for lbl, _, p, _, _ in ch_jobs], cols=4, tile_w=480, tile_h=270, out_path=stills_dir / "chapters_grid.png")
    if ts_jobs and all(p.exists() for _, _, p, _, _ in ts_jobs):
        cols = 6 if len(ts_jobs) >= 12 else min(4, len(ts_jobs))
        make_grid([(lbl, p) for lbl, _, p, _, _ in ts_jobs], cols=cols, tile_w=270, tile_h=480, out_path=stills_dir / "teasers_grid.png")

    luma_report = {lbl: measure_luma_spread(p) for lbl, _, p, _, _ in f0_jobs if p.exists()}
    print(
        json.dumps(
            {
                "episode": ep,
                "reusedBundle": bool(args.reuse_bundle and (bundle_dir / "index.html").exists()),
                "renderedCount": len(to_run),
                "thumbnail": str(thumb_out),
                "mobileThumbQa": str(mobile_qa),
                "chaptersGrid": str(stills_dir / "chapters_grid.png"),
                "teasersGrid": str(stills_dir / "teasers_grid.png"),
                "frame0Luma": luma_report,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
