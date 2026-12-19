"""Render pre-render visual QA still grids across Ch02, Ch03, Ch04, Ch05, Ch06, and Teaser 2 (MANDATORY QA gate)."""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "out" / "stills_v4"
NPX = "npx.cmd" if sys.platform == "win32" else "npx"


def run_still(comp_id: str, out_path: Path, frame: int) -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        NPX, "remotion", "still", "out/shared_bundle", comp_id, str(out_path),
        f"--frame={frame}", "--gl=angle", "--image-format=jpeg",
    ]
    proc = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        print(f"FAILED {comp_id}@{frame}:", proc.stderr, file=sys.stderr)
        sys.exit(proc.returncode)


def make_grid(paths: list[Path], cols: int, tile_w: int, tile_h: int, out_path: Path) -> None:
    rows = (len(paths) + cols - 1) // cols
    canvas = Image.new("RGB", (cols * tile_w, rows * tile_h), (10, 13, 20))
    for i, p in enumerate(paths):
        im = Image.open(p).convert("RGB").resize((tile_w, tile_h), Image.Resampling.LANCZOS)
        r, c = divmod(i, cols)
        canvas.paste(im, (c * tile_w, r * tile_h))
    canvas.save(out_path, quality=90)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)

    # 3 diagnostic signature stills per chapter (Ch02..Ch06 = 15 stills) + 6 stills for Teaser 2
    chapter_picks = [
        ("Ep01Ch02", "ch02_b02_newsprint", 480),
        ("Ep01Ch02", "ch02_b05_chokepoints", 1240),
        ("Ep01Ch02", "ch02_b07_indopacific_map", 1880),
        ("Ep01Ch03", "ch03_b02_silica", 440),
        ("Ep01Ch03", "ch03_b07_coastal_armor", 1840),
        ("Ep01Ch03", "ch03_b08_17mm_ship", 2280),
        ("Ep01Ch04", "ch04_b03_repeater_desk", 720),
        ("Ep01Ch04", "ch04_b04_edfa_depth", 1160),
        ("Ep01Ch04", "ch04_b06_15kv_pfe", 1850),
        ("Ep01Ch05", "ch05_b03_anchor_drag", 640),
        ("Ep01Ch05", "ch05_b05_taiwan_map", 1140),
        ("Ep01Ch05", "ch05_b08_49days_ship", 2240),
        ("Ep01Ch06", "ch06_b03_grapnel_depth", 740),
        ("Ep01Ch06", "ch06_b05_cleanroom_arc", 1260),
        ("Ep01Ch06", "ch06_b07_hyperscale", 1820),
    ]
    ch_paths: list[Path] = []
    for comp, tag, fr in chapter_picks:
        p = OUT / f"{tag}.jpg"
        run_still(comp, p, fr)
        ch_paths.append(p)

    t2_picks = [
        ("t2_v01_newsprint", 115),
        ("t2_v02_anchor", 250),
        ("t2_v03_taiwan_map", 480),
        ("t2_v04_landslide", 690),
        ("t2_v05_grapnel", 900),
        ("t2_v06_outro", 1165),
    ]
    t2_paths: list[Path] = []
    for tag, fr in t2_picks:
        p = OUT / f"{tag}.jpg"
        run_still("Ep01Teaser2Vertical", p, fr)
        t2_paths.append(p)

    make_grid(ch_paths, cols=3, tile_w=640, tile_h=360, out_path=OUT / "ch02_ch06_v4_grid.jpg")
    make_grid(t2_paths, cols=3, tile_w=405, tile_h=720, out_path=OUT / "t2_v4_grid.jpg")

    print(json.dumps({
        "ch02to06Grid": str(OUT / "ch02_ch06_v4_grid.jpg"),
        "t2Grid": str(OUT / "t2_v4_grid.jpg"),
        "totalStills": len(ch_paths) + len(t2_paths),
    }, indent=2))


if __name__ == "__main__":
    main()
