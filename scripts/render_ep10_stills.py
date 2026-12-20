"""Bundle Ep10 standalone entry (`src/episodes/ep10/entry.ts`) without touching `src/Root.tsx`
and render full 1280x720 Concept A thumbnail + mobile 320px pill-clearance QA + Frame-0 luma spread check
+ beat-by-beat chapter & teaser contact sheets.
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
BUNDLE_DIR = ROOT / "out" / "ep10_preview_bundle"
STILLS_DIR = ROOT / "out" / "stills_ep10"
THUMB_OUT = ROOT / "Final" / "Ep10_Thumbnail_A_EditorialCollage.png"
TIMELINE_PATH = ROOT / "src" / "data" / "ep10_timeline.json"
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
    """Measure Rec.709 luma statistics (std & p95-p05 spread on 0..255 scale) to verify Frame-0 visibility >= 6."""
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
    """Create 320px YouTube mobile feed simulation with exact bottom-right 140x44px duration pill."""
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

    # 1. Verify TypeScript cleanly before bundling
    run_cmd([NPX, "tsc", "--noEmit"], "tsc --noEmit")

    # 2. Bundle Ep10 standalone committed entry (`src/episodes/ep10/entry.ts`)
    run_cmd(
        [NPX, "remotion", "bundle", "src/episodes/ep10/entry.ts", "--out-dir", str(BUNDLE_DIR)],
        "remotion bundle ep10",
    )

    # 3. Render Full-Resolution 1280x720 Bespoke Thumbnail (PNG) + 320px Mobile Pill QA
    total_s = int(round(timeline["totalDurationSec"]))
    dur_lbl = f"{total_s // 60}:{total_s % 60:02d}"
    mobile_qa = STILLS_DIR / "thumb_mobile_320_qa.png"
    if not only_tags or "thumbnail" in only_tags:
        render_still("Ep10Thumbnail", THUMB_OUT, 0, fmt="png")
        make_mobile_thumb_qa(THUMB_OUT, mobile_qa, dur_lbl)

    # 4. Render 4 signature diagnostic beats per chapter across ALL 6 chapters (24 stills -> 4x6 grid)
    ch_map = {c["id"]: c for c in timeline["chapters"]}
    chapter_specs = [
        ("Ep10Ch01", "ch01", [(0, 0.25), (2, 0.62), (3, 0.58), (5, 0.55)]),
        ("Ep10Ch02", "ch02", [(1, 0.55), (2, 0.66), (3, 0.62), (5, 0.55)]),
        ("Ep10Ch03", "ch03", [(1, 0.62), (2, 0.66), (4, 0.66), (5, 0.55)]),
        ("Ep10Ch04", "ch04", [(1, 0.64), (2, 0.62), (4, 0.62), (5, 0.55)]),
        ("Ep10Ch05", "ch05", [(2, 0.66), (3, 0.62), (4, 0.62), (5, 0.55)]),
        ("Ep10Ch06", "ch06", [(1, 0.55), (2, 0.66), (3, 0.60), (5, 0.55)]),
    ]
    ch_jobs: list[tuple[str, str, Path, int, str]] = []
    for comp, cid, picks in chapter_specs:
        beats = ch_map[cid]["beats"]
        for b_idx, frac in picks:
            b = beats[b_idx]
            fr = beat_mid(b, frac)
            tag = f"{cid}_b{b_idx + 1:02d}_{b['role']}"
            ch_jobs.append((f"{comp} · {tag} @{fr}", comp, STILLS_DIR / f"{tag}.jpg", fr, tag))

    # 5. Render ALL 6 beats for Teaser 1 + ALL 6 beats for Teaser 2 (12 vertical stills -> 6x2 grid)
    ts_jobs: list[tuple[str, str, Path, int, str]] = []
    for comp, tid in [("Ep10Teaser1Vertical", "teaser1"), ("Ep10Teaser2Vertical", "teaser2")]:
        beats = timeline["teasers"][tid]["beats"]
        for b_idx, b in enumerate(beats):
            frac = 0.25 if b_idx == 0 else 0.68
            fr = beat_mid(b, frac)
            tag = f"{tid}_v{b_idx + 1:02d}_{b['role']}"
            ts_jobs.append((f"{tid.upper()} B{b_idx + 1} @{fr}", comp, STILLS_DIR / f"{tag}.jpg", fr, tag))

    # 6. Frame-0 luma spread diagnostic stills for Ch01 + Teaser 1 + Teaser 2 (v7.4 gate: spread >= 6)
    f0_jobs = [
        ("Ep10Ch01 @0", "Ep10Ch01", STILLS_DIR / "frame0_ch01.jpg", 0, "frame0_ch01"),
        ("Ep10Teaser1Vertical @0", "Ep10Teaser1Vertical", STILLS_DIR / "frame0_teaser1.jpg", 0, "frame0_teaser1"),
        ("Ep10Teaser2Vertical @0", "Ep10Teaser2Vertical", STILLS_DIR / "frame0_teaser2.jpg", 0, "frame0_teaser2"),
    ]

    all_jobs = ch_jobs + ts_jobs + f0_jobs
    to_render = [j for j in all_jobs if (not only_tags) or (j[4] in only_tags)]
    with ThreadPoolExecutor(max_workers=2) as pool:
        list(pool.map(lambda j: render_still(j[1], j[2], j[3], fmt="jpeg"), to_render))

    chapters_grid = STILLS_DIR / "chapters_grid.png"
    teasers_grid = STILLS_DIR / "teasers_grid.png"
    make_grid([(lbl, p) for lbl, _, p, _, _ in ch_jobs], cols=4, tile_w=480, tile_h=270, out_path=chapters_grid)
    make_grid([(lbl, p) for lbl, _, p, _, _ in ts_jobs], cols=6, tile_w=320, tile_h=568, out_path=teasers_grid)

    f0_luma = {tag: measure_luma_spread(p) for _, _, p, _, tag in f0_jobs if p.exists()}

    print(
        json.dumps(
            {
                "thumbnail": str(THUMB_OUT),
                "mobileThumbQa": str(mobile_qa),
                "chaptersGrid": str(chapters_grid),
                "teasersGrid": str(teasers_grid),
                "chapterStills": len(ch_jobs),
                "teaserStills": len(ts_jobs),
                "frame0Luma": f0_luma,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
