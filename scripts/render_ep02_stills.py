"""Bundle Ep02 via temporary preview entry (never touching src/Root.tsx) and render full thumbnail + beat still QA grids."""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
PREVIEW_ENTRY = ROOT / "src" / "episodes" / "ep02" / "_preview_entry.ts"
BUNDLE_DIR = ROOT / "out" / "ep02_preview_bundle"
STILLS_DIR = ROOT / "out" / "stills_ep02"
FINAL_THUMB = ROOT / "Final" / "Ep02_Thumbnail_A_EditorialCollage.png"
NPX = "npx.cmd" if sys.platform == "win32" else "npx"

PREVIEW_SRC = """import { registerRoot } from "remotion";
import { Ep02Compositions } from "./compositions";

registerRoot(Ep02Compositions);
"""


def run_cmd(cmd: list[str], label: str) -> None:
    proc = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        print(f"FAILED {label}:\n{proc.stdout}\n{proc.stderr}", file=sys.stderr)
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
        "--gl=angle",
        f"--image-format={fmt}",
        "--timeout=60000",
    ]
    run_cmd(cmd, f"still {comp_id}@{frame}")


def make_grid(items: list[tuple[Path, str]], cols: int, tile_w: int, tile_h: int, out_path: Path) -> None:
    rows = (len(items) + cols - 1) // cols
    canvas = Image.new("RGB", (cols * tile_w, rows * tile_h), (9, 13, 20))
    draw = ImageDraw.Draw(canvas)
    for idx, (p, tag) in enumerate(items):
        im = Image.open(p).convert("RGB").resize((tile_w, tile_h), Image.Resampling.LANCZOS)
        r, c = divmod(idx, cols)
        x, y = c * tile_w, r * tile_h
        canvas.paste(im, (x, y))
        draw.rectangle([x + 6, y + tile_h - 24, x + 215, y + tile_h - 4], fill=(14, 42, 77))
        draw.text((x + 12, y + tile_h - 20), tag, fill=(242, 237, 228))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out_path, optimize=True)


def main() -> None:
    STILLS_DIR.mkdir(parents=True, exist_ok=True)
    FINAL_THUMB.parent.mkdir(parents=True, exist_ok=True)

    grid_only = "--grid-only" in sys.argv
    if not grid_only:
        PREVIEW_ENTRY.write_text(PREVIEW_SRC, encoding="utf-8")
        try:
            run_cmd(
                [NPX, "remotion", "bundle", str(PREVIEW_ENTRY), "--out-dir", str(BUNDLE_DIR)],
                "remotion bundle ep02 preview",
            )
        finally:
            PREVIEW_ENTRY.unlink(missing_ok=True)

        # 1. Full-resolution 1280x720 PNG Official Concept A Thumbnail
        render_still("Ep02ThumbnailA", FINAL_THUMB, frame=0, fmt="png")

    # 2. Comprehensive 18-still Chapters QA Grid (3 signature stills across EVERY chapter Ch01..Ch06)
    chapter_picks = [
        ("Ep02Ch01", "ch01_b02_pump_print", 405),
        ("Ep02Ch01", "ch01_b04_ship_depth", 875),
        ("Ep02Ch01", "ch01_b07_lock_stepper", 1780),
        ("Ep02Ch02", "ch02_b01_capehorn_map", 195),
        ("Ep02Ch02", "ch02_b04_mudslide", 1150),
        ("Ep02Ch02", "ch02_b07_shovel_depth", 2025),
        ("Ep02Ch03", "ch03_b03_culvert_caliper", 745),
        ("Ep02Ch03", "ch03_b05_hydraulics_step", 1440),
        ("Ep02Ch03", "ch03_b07_miter_desk", 2045),
        ("Ep02Ch04", "ch04_b02_60cm_caliper", 495),
        ("Ep02Ch04", "ch04_b04_mules_depth", 1120),
        ("Ep02Ch04", "ch04_b06_brass_board", 1785),
        ("Ep02Ch05", "ch05_b04_1914_2016_wipe", 1215),
        ("Ep02Ch05", "ch05_b06_rolling_gate", 1815),
        ("Ep02Ch05", "ch05_b07_water_basins", 2190),
        ("Ep02Ch06", "ch06_b04_archival_quote", 1180),
        ("Ep02Ch06", "ch06_b05_drought_queue", 1540),
        ("Ep02Ch06", "ch06_b09_blueprint_outro", 2880),
    ]
    ch_items: list[tuple[Path, str]] = []
    for comp, tag, fr in chapter_picks:
        out_p = STILLS_DIR / f"{tag}.jpg"
        if not grid_only:
            render_still(comp, out_p, fr, fmt="jpeg")
        ch_items.append((out_p, f"{tag} @{fr}"))

    # 3. Comprehensive 12-still Vertical Teasers QA Grid (6 beats Teaser 1 + 6 beats Teaser 2)
    teaser_picks = [
        ("Ep02Teaser1Vertical", "t1_v01_pump_print", 220),
        ("Ep02Teaser1Vertical", "t1_v02_gatun_dam", 375),
        ("Ep02Teaser1Vertical", "t1_v03_culverts", 605),
        ("Ep02Teaser1Vertical", "t1_v04_lock_stepper", 895),
        ("Ep02Teaser1Vertical", "t1_v06_miter_desk", 1265),
        ("Ep02Teaser1Vertical", "t1_v07_ship_outro", 1405),
        ("Ep02Teaser2Vertical", "t2_v01_200m_print", 185),
        ("Ep02Teaser2Vertical", "t2_v02_drought_shore", 380),
        ("Ep02Teaser2Vertical", "t2_v03_ships_queue", 605),
        ("Ep02Teaser2Vertical", "t2_v04_neo_wipe", 875),
        ("Ep02Teaser2Vertical", "t2_v05_panama_map", 1060),
        ("Ep02Teaser2Vertical", "t2_v06_tug_outro", 1245),
    ]
    t_items: list[tuple[Path, str]] = []
    for comp, tag, fr in teaser_picks:
        out_p = STILLS_DIR / f"{tag}.jpg"
        if not grid_only:
            render_still(comp, out_p, fr, fmt="jpeg")
        t_items.append((out_p, f"{tag} @{fr}"))

    chapters_grid = STILLS_DIR / "chapters_grid.png"
    teasers_grid = STILLS_DIR / "teasers_grid.png"
    make_grid(ch_items, cols=3, tile_w=640, tile_h=360, out_path=chapters_grid)
    make_grid(t_items, cols=4, tile_w=360, tile_h=640, out_path=teasers_grid)

    print(
        json.dumps(
            {
                "thumbnail": str(FINAL_THUMB),
                "chaptersGrid": str(chapters_grid),
                "teasersGrid": str(teasers_grid),
                "totalStills": 1 + len(ch_items) + len(t_items),
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
