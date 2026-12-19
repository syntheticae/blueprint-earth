"""Bundle Ep03 preview entry (without touching src/Root.tsx) and render full Concept A thumbnail + QA still grids."""

from __future__ import annotations

import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BUNDLE_DIR = ROOT / "out" / "ep03_preview_bundle"
STILLS_DIR = ROOT / "out" / "stills_ep03"
THUMB_OUT = ROOT / "Final" / "Ep03_Thumbnail_A_EditorialCollage.png"
NPX = "npx.cmd" if sys.platform == "win32" else "npx"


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
        "--gl=angle",
        f"--image-format={fmt}",
    ]
    run_cmd(cmd, f"{comp_id}@{frame}")


def make_grid(paths: list[Path], cols: int, tile_w: int, tile_h: int, out_path: Path) -> None:
    rows = (len(paths) + cols - 1) // cols
    canvas = Image.new("RGB", (cols * tile_w, rows * tile_h), (9, 13, 20))
    for i, p in enumerate(paths):
        im = Image.open(p).convert("RGB").resize((tile_w, tile_h), Image.Resampling.LANCZOS)
        r, c = divmod(i, cols)
        canvas.paste(im, (c * tile_w, r * tile_h))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out_path, optimize=True)


def main() -> None:
    STILLS_DIR.mkdir(parents=True, exist_ok=True)
    THUMB_OUT.parent.mkdir(parents=True, exist_ok=True)

    # 1. Verify TypeScript cleanly before bundling
    run_cmd([NPX, "tsc", "--noEmit"], "tsc --noEmit")

    # 2. Bundle Ep03 standalone preview entry (zero edits to src/Root.tsx)
    run_cmd(
        [NPX, "remotion", "bundle", "src/episodes/ep03/_preview_entry.ts", "--out-dir", str(BUNDLE_DIR)],
        "remotion bundle ep03",
    )

    # 3. Render Full-Resolution 1280x720 Concept A Editorial Collage Thumbnail (PNG)
    render_still("Ep03Thumbnail", THUMB_OUT, 0, fmt="png")

    # 4. Render 3 signature diagnostic beats per chapter across ALL 6 chapters (18 stills -> 3x6 grid)
    chapter_picks = [
        # Ch01: Loupe X-Ray + MapLibre + DepthLayered ASML
        ("Ep03Ch01", "ch01_b04_xray_loupe", 930),
        ("Ep03Ch01", "ch01_b07_brass_split", 1960),
        ("Ep03Ch01", "ch01_b08_asml_depth", 2320),
        # Ch02: Newsprint + Wafer Workbench + Vacuum Reticle Depth
        ("Ep03Ch02", "ch02_b02_newsprint", 440),
        ("Ep03Ch02", "ch02_b03_wafer_bench", 740),
        ("Ep03Ch02", "ch02_b07_vacuum_reticle", 2100),
        # Ch03: Collector Workbench + Brass Split Tin Plasma + 500kC Explosion
        ("Ep03Ch03", "ch03_b05_co2_bench", 1290),
        ("Ep03Ch03", "ch03_b06_xray_tin_split", 1680),
        ("Ep03Ch03", "ch03_b07_500kc_plasma", 1960),
        # Ch04: Europe Map + Zeiss Workbench + Brass Loupe Bragg + 0.1mm Depth
        ("Ep03Ch04", "ch04_b02_europe_map", 390),
        ("Ep03Ch04", "ch04_b04_zeiss_bench", 990),
        ("Ep03Ch04", "ch04_b08_01mm_depth", 2320),
        # Ch05: Tarmac 747 + 3x747 Depth + Maglev 7G Workbench
        ("Ep03Ch05", "ch05_b04_tarmac_40crates", 1040),
        ("Ep03Ch05", "ch05_b05_3x747_depth", 1420),
        ("Ep03Ch05", "ch05_b06_stage_bench", 1780),
        # Ch06: High-NA Barrel Workbench + Export Control Print + 2nm Outro Depth
        ("Ep03Ch06", "ch06_b04_highna_bench", 1090),
        ("Ep03Ch06", "ch06_b05_export_print", 1450),
        ("Ep03Ch06", "ch06_b07_2nm_outro", 2120),
    ]
    ch_jobs = [(comp, STILLS_DIR / f"{tag}.jpg", fr) for comp, tag, fr in chapter_picks]
    ch_paths = [p for _, p, _ in ch_jobs]

    # 5. Render 6 diagnostic vertical stills for Teaser 1 + 6 for Teaser 2 (12 stills -> 6x2 grid)
    teaser_picks = [
        ("Ep03Teaser1Vertical", "t1_v01_print", 150),
        ("Ep03Teaser1Vertical", "t1_v02_map", 300),
        ("Ep03Teaser1Vertical", "t1_v03_loupe", 520),
        ("Ep03Teaser1Vertical", "t1_v04_plasma", 740),
        ("Ep03Teaser1Vertical", "t1_v05_zeiss_bench", 940),
        ("Ep03Teaser1Vertical", "t1_v07_outro", 1310),
        ("Ep03Teaser2Vertical", "t2_v01_print", 150),
        ("Ep03Teaser2Vertical", "t2_v02_map", 310),
        ("Ep03Teaser2Vertical", "t2_v03_tarmac", 520),
        ("Ep03Teaser2Vertical", "t2_v04_3x747", 770),
        ("Ep03Teaser2Vertical", "t2_v05_split", 1010),
        ("Ep03Teaser2Vertical", "t2_v06_7g_stage", 1240),
    ]
    ts_jobs = [(comp, STILLS_DIR / f"{tag}.jpg", fr) for comp, tag, fr in teaser_picks]
    ts_paths = [p for _, p, _ in ts_jobs]

    with ThreadPoolExecutor(max_workers=2) as pool:
        list(pool.map(lambda j: render_still(j[0], j[1], j[2], fmt="jpeg"), ch_jobs + ts_jobs))

    chapters_grid = STILLS_DIR / "chapters_grid.png"
    teasers_grid = STILLS_DIR / "teasers_grid.png"
    make_grid(ch_paths, cols=3, tile_w=640, tile_h=360, out_path=chapters_grid)
    make_grid(ts_paths, cols=6, tile_w=360, tile_h=640, out_path=teasers_grid)

    print(
        json.dumps(
            {
                "thumbnail": str(THUMB_OUT),
                "chaptersGrid": str(chapters_grid),
                "teasersGrid": str(teasers_grid),
                "chapterStills": len(ch_paths),
                "teaserStills": len(ts_paths),
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
