"""Render Milestone v3 visual QA stills: both A/B Thumbnails (1280x720) + 11 Ch01 beats + 6 Teaser 1 beats."""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "out" / "stills_v3"
FINAL = ROOT / "Final"
NPX = "npx.cmd" if sys.platform == "win32" else "npx"


def run_still(comp_id: str, out_path: Path, frame: int, fmt: str = "jpeg") -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        NPX, "remotion", "still", "out/shared_bundle", comp_id, str(out_path),
        f"--frame={frame}", "--gl=angle", f"--image-format={fmt}",
    ]
    proc = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        print(f"FAILED {comp_id}@{frame}:", proc.stderr, file=sys.stderr)
        sys.exit(proc.returncode)


def make_grid(paths: list[Path], cols: int, tile_w: int, tile_h: int, out_path: Path) -> None:
    rows = (len(paths) + cols - 1) // cols
    canvas = Image.new("RGB", (cols * tile_w, rows * tile_h), (12, 14, 18))
    for i, p in enumerate(paths):
        im = Image.open(p).convert("RGB").resize((tile_w, tile_h), Image.Resampling.LANCZOS)
        r, c = divmod(i, cols)
        canvas.paste(im, (c * tile_w, r * tile_h))
    canvas.save(out_path, quality=92)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    FINAL.mkdir(parents=True, exist_ok=True)

    thumb_a = FINAL / "Ep01_Thumbnail_A_EditorialCollage.png"
    thumb_b = FINAL / "Ep01_Thumbnail_B_DepthLayered.png"
    run_still("Ep01ThumbnailA", thumb_a, 0, "png")
    run_still("Ep01ThumbnailB", thumb_b, 0, "png")

    ch01_picks = [
        ("b01_coldopen", 90),
        ("b02_newsprint", 408),
        ("b03_maplibre", 630),
        ("b04_polaroids", 824),
        ("b05_rov", 1043),
        ("b06_plunge", 1255),
        ("b07_titanic_depth", 1494),
        ("b08_crush", 1638),
        ("b09_gardenhose", 1834),
        ("b10_desk_anatomy", 2064),
        ("b11_ship_depth", 2186),
    ]
    ch01_paths: list[Path] = []
    for name, fr in ch01_picks:
        p = OUT / f"ch01_{name}.jpg"
        run_still("Ep01Ch01", p, fr, "jpeg")
        ch01_paths.append(p)

    t1_picks = [
        ("v01_newsprint", 175),
        ("v02_maplibre", 290),
        ("v03_polaroid", 415),
        ("v05_titanic_depth", 674),
        ("v07_desk_anatomy", 1003),
        ("v08_ship_depth", 1339),
    ]
    t1_paths: list[Path] = []
    for name, fr in t1_picks:
        p = OUT / f"t1_{name}.jpg"
        run_still("Ep01Teaser1Vertical", p, fr, "jpeg")
        t1_paths.append(p)

    make_grid(ch01_paths, cols=3, tile_w=640, tile_h=360, out_path=OUT / "ch01_v3_grid.jpg")
    make_grid(t1_paths, cols=3, tile_w=405, tile_h=720, out_path=OUT / "t1_v3_grid.jpg")

    print(json.dumps({
        "thumbA": str(thumb_a),
        "thumbB": str(thumb_b),
        "ch01Grid": str(OUT / "ch01_v3_grid.jpg"),
        "t1Grid": str(OUT / "t1_v3_grid.jpg"),
        "totalStills": 2 + len(ch01_paths) + len(t1_paths),
    }, indent=2))


if __name__ == "__main__":
    main()
