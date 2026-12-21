"""Bundle Ep14 standalone entry (`src/episodes/ep14/entry.ts`) and render:
  - Full 1280x720 Bespoke Daylight Thumbnail (PNG) + 320px Mobile Pill QA
  - Frame-0 luma spread checks (Ch01, Teaser 1, Teaser 2 — gate >= 6)
  - Complete beat-by-beat chapter contact sheet (24 tiles across all 6 chapters, sampling every sim, tour, metaphor, split-screen & workbench!)
  - Complete 2-phase teaser contact sheet (12 vertical tiles across Teaser 1 & Teaser 2, including BOTH v8.3 stacked vertical sims!)
"""

from __future__ import annotations

import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
BUNDLE_DIR = ROOT / "out" / "ep14_preview_bundle"
STILLS_DIR = ROOT / "out" / "stills_ep14"
THUMB_OUT = ROOT / "Final" / "Ep14_Thumbnail_A_EditorialCollage.png"
TIMELINE_PATH = ROOT / "src" / "data" / "ep14_timeline.json"
NPX = "npx.cmd" if sys.platform == "win32" else "npx"
GL_FLAG = "--gl=angle" if sys.platform == "win32" else "--gl=swangle"


def run_cmd(cmd: list[str], label: str) -> None:
    proc = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        print(f"FAILED [{label}]:\n{proc.stdout}\n{proc.stderr}", file=sys.stderr)
        sys.exit(proc.returncode)


def render_still(comp_id: str, out_path: Path, frame: int, fmt: str = "jpeg") -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        NPX,
        "remotion",
        "still",
        str(BUNDLE_DIR),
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
        draw.text((x + 10, y + tile_h + 6), label, fill=(242, 237, 228))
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


def beat_mid(beat: dict, frac: float = 0.55) -> int:
    return int(beat["startFrame"] + beat["durationFrames"] * frac)


def main() -> None:
    only_tags: set[str] | None = None
    if "--only" in sys.argv:
        idx = sys.argv.index("--only")
        if idx + 1 < len(sys.argv):
            only_tags = {t.strip() for t in sys.argv[idx + 1].split(",") if t.strip()}

    STILLS_DIR.mkdir(parents=True, exist_ok=True)
    THUMB_OUT.parent.mkdir(parents=True, exist_ok=True)
    timeline = json.loads(TIMELINE_PATH.read_text(encoding="utf-8"))

    run_cmd([NPX, "tsc", "--noEmit"], "tsc --noEmit")
    run_cmd(
        [NPX, "remotion", "bundle", "src/episodes/ep14/entry.ts", "--out-dir", str(BUNDLE_DIR)],
        "remotion bundle ep14",
    )

    total_s = int(round(timeline["totalDurationSec"]))
    dur_lbl = f"{total_s // 60}:{total_s % 60:02d}"
    mobile_qa = STILLS_DIR / "thumb_mobile_320_qa.png"
    if not only_tags or "thumbnail" in only_tags:
        render_still("Ep14ThumbnailA", THUMB_OUT, 0, fmt="png")
        make_mobile_thumb_qa(THUMB_OUT, mobile_qa, dur_lbl)

    ch_map = {c["id"]: c for c in timeline["chapters"]}
    chapter_specs = [
        ("Ep14Ch01", "ch01", [(0, 0.10), (0, 0.72), (1, 0.65), (3, 0.36)]),
        ("Ep14Ch02", "ch02", [(0, 0.28), (1, 0.42), (2, 0.14), (2, 0.42)]),
        ("Ep14Ch03", "ch03", [(0, 0.62), (1, 0.40), (2, 0.12), (2, 0.26)]),
        ("Ep14Ch04", "ch04", [(0, 0.35), (1, 0.22), (2, 0.48), (3, 0.36)]),
        ("Ep14Ch05", "ch05", [(0, 0.85), (1, 0.22), (2, 0.60), (3, 0.75)]),
        ("Ep14Ch06", "ch06", [(0, 0.45), (1, 0.14), (2, 0.38), (3, 0.50)]),
    ]
    ch_jobs: list[tuple[str, str, Path, int, str]] = []
    for comp, cid, picks in chapter_specs:
        beats = ch_map[cid]["beats"]
        for idx_p, (b_idx, frac) in enumerate(picks, start=1):
            b = beats[b_idx]
            fr = beat_mid(b, frac)
            tag = f"{cid}_p{idx_p}_b{b_idx + 1:02d}_{b['role']}"
            ch_jobs.append((f"{comp} · {tag} @{fr}", comp, STILLS_DIR / f"{tag}.jpg", fr, tag))

    ts_specs = [
        ("Ep14Teaser1Vertical", "teaser1", [(0, 0.14), (0, 0.82), (1, 0.50), (2, 0.14), (2, 0.65), (3, 0.30)]),
        ("Ep14Teaser2Vertical", "teaser2", [(0, 0.16), (0, 0.72), (1, 0.38), (1, 0.65), (2, 0.20), (3, 0.50)]),
    ]
    ts_jobs: list[tuple[str, str, Path, int, str]] = []
    for comp, tid, picks in ts_specs:
        beats = timeline["teasers"][tid]["beats"]
        for slot_i, (b_idx, frac) in enumerate(picks, start=1):
            b = beats[b_idx]
            fr = beat_mid(b, frac)
            tag = f"{tid}_s{slot_i:02d}_b{b_idx + 1}_{b['role']}"
            ts_jobs.append((f"{tid.upper()} B{b_idx + 1} ({int(frac*100)}%) @{fr}", comp, STILLS_DIR / f"{tag}.jpg", fr, tag))

    f0_jobs = [
        ("Ep14Ch01_f0", "Ep14Ch01", STILLS_DIR / "frame0_ch01.jpg", 0, "frame0_ch01"),
        ("Ep14T1_f0", "Ep14Teaser1Vertical", STILLS_DIR / "frame0_teaser1.jpg", 0, "frame0_teaser1"),
        ("Ep14T2_f0", "Ep14Teaser2Vertical", STILLS_DIR / "frame0_teaser2.jpg", 0, "frame0_teaser2"),
    ]

    all_jobs = ch_jobs + ts_jobs + f0_jobs
    to_run = [j for j in all_jobs if not only_tags or j[4] in only_tags]

    with ThreadPoolExecutor(max_workers=4) as ex:
        futs = [ex.submit(render_still, comp, out_p, fr, "jpeg") for _, comp, out_p, fr, _ in to_run]
        for fut in futs:
            fut.result()

    make_grid([(lbl, p) for lbl, _, p, _, _ in ch_jobs], cols=4, tile_w=480, tile_h=270, out_path=STILLS_DIR / "chapters_grid.png")
    make_grid([(lbl, p) for lbl, _, p, _, _ in ts_jobs], cols=6, tile_w=270, tile_h=480, out_path=STILLS_DIR / "teasers_grid.png")

    luma_report = {lbl: measure_luma_spread(p) for lbl, _, p, _, _ in f0_jobs}
    print(
        json.dumps(
            {
                "thumbnail": str(THUMB_OUT),
                "mobileThumbQa": str(mobile_qa),
                "chaptersGrid": str(STILLS_DIR / "chapters_grid.png"),
                "teasersGrid": str(STILLS_DIR / "teasers_grid.png"),
                "frame0Luma": luma_report,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
