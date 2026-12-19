"""Bundle Ep04 standalone entry (without touching src/Root.tsx) and render full Concept A thumbnail + QA still grids."""

from __future__ import annotations

import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
TIMELINE_PATH = ROOT / "src" / "data" / "ep04_timeline.json"
BUNDLE_DIR = ROOT / "out" / "ep04_preview_bundle"
STILLS_DIR = ROOT / "out" / "stills_ep04"
THUMB_OUT = ROOT / "Final" / "Ep04_Thumbnail_A_EditorialCollage.png"
MOBILE_THUMB_QA = STILLS_DIR / "thumb_mobile_320_qa.png"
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


def make_mobile_pill_qa(thumb_path: Path, out_path: Path) -> None:
    """Create 320x180 simulated mobile YouTube card with bottom-right 140x44px (scaled 35x11px) duration pill."""
    im = Image.open(thumb_path).convert("RGB")
    # Also draw the exact 140x44px YouTube duration pill on a copy at 1280x720, then scale cleanly to 320x180
    overlay = im.copy()
    dr = ImageDraw.Draw(overlay, "RGBA")
    # YouTube bottom-right badge sits ~12px from right/bottom, 140x44px at 1280x720
    x1, y1 = 1280 - 12, 720 - 12
    x0, y0 = x1 - 140, y1 - 44
    dr.rounded_rectangle([x0, y0, x1, y1], radius=8, fill=(0, 0, 0, 215))
    dr.text((x0 + 34, y0 + 14), "09:42", fill=(255, 255, 255, 255))
    mobile = overlay.resize((320, 180), Image.Resampling.LANCZOS)
    # Place 1280x720 annotated + 320x180 mobile preview side-by-side on dark slate canvas
    sheet = Image.new("RGB", (1280, 930), (12, 16, 24))
    sheet.paste(overlay, (0, 0))
    sheet.paste(mobile, (480, 735))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, optimize=True)


def _beat_mid(beats: list[dict], idx: int, frac: float = 0.55) -> int:
    b = beats[min(idx, len(beats) - 1)]
    return int(round(b["startFrame"] + (b["endFrame"] - b["startFrame"]) * frac))


def main() -> None:
    STILLS_DIR.mkdir(parents=True, exist_ok=True)
    THUMB_OUT.parent.mkdir(parents=True, exist_ok=True)

    timeline = json.loads(TIMELINE_PATH.read_text(encoding="utf-8"))
    ch_map = {c["id"]: c for c in timeline["chapters"]}
    ts_map = timeline["teasers"]

    # 1. Verify TypeScript cleanly before bundling (allow unrelated parallel sibling episodes mid-edit)
    tsc_proc = subprocess.run([NPX, "tsc", "--noEmit"], cwd=ROOT, capture_output=True, text=True, check=False)
    if tsc_proc.returncode != 0:
        bad_lines = [
            ln for ln in (tsc_proc.stdout + "\n" + tsc_proc.stderr).splitlines()
            if ln.strip() and "src/episodes/ep05/" not in ln.replace("\\", "/") and "src/episodes/ep06/" not in ln.replace("\\", "/")
        ]
        if bad_lines:
            print("FAILED [tsc --noEmit (ep04/shared)]:\n" + "\n".join(bad_lines), file=sys.stderr)
            sys.exit(tsc_proc.returncode)
        print("NOTE: ep04 & shared TS passed with 0 errors (ignoring in-progress sibling ep05/ep06 files).")

    # 2. Bundle Ep04 standalone entry (zero edits to src/Root.tsx)
    run_cmd(
        [NPX, "remotion", "bundle", "src/episodes/ep04/entry.ts", "--out-dir", str(BUNDLE_DIR)],
        "remotion bundle ep04",
    )

    # 3. Render Full-Resolution 1280x720 Concept A Theme-First Thumbnail (PNG) + 320px Mobile Pill QA
    render_still("Ep04Thumbnail", THUMB_OUT, 0, fmt="png")
    make_mobile_pill_qa(THUMB_OUT, MOBILE_THUMB_QA)

    # 4. Render 3 signature diagnostic beats per chapter across ALL 6 chapters (18 stills -> 3x6 grid)
    #    Explicitly includes Ch01 Frame 36 (opening LiveFootageKineticSlam), simulators, cutouts, ContinuousCameraStage, MapLibre, and DepthLayeredHero!
    chapter_picks = [
        # Ch01: Opening LiveFootageKineticSlam + RCS Shrinkage HUD + Grounded B-2 / DepthLayered Outro
        ("Ep04Ch01", "ch01_b01_kinetic_broll", 36),
        ("Ep04Ch01", "ch01_b03_rcs_sim", _beat_mid(ch_map["ch01"]["beats"], 2, 0.72)),
        ("Ep04Ch01", "ch01_b06_depth_b2", _beat_mid(ch_map["ch01"]["beats"], 5, 0.52)),
        # Ch02: Ufimtsev Dossier + Radar Deflection Sim + ContinuousCameraStage Edge-Alignment / F-117
        ("Ep04Ch02", "ch02_b01_ufimtsev", _beat_mid(ch_map["ch02"]["beats"], 0, 0.52)),
        ("Ep04Ch02", "ch02_b03_deflection_sim", _beat_mid(ch_map["ch02"]["beats"], 2, 0.55)),
        ("Ep04Ch02", "ch02_b05_f117_grounded", _beat_mid(ch_map["ch02"]["beats"], 4, 0.55)),
        # Ch03: RAM Hysteresis Sim + Grounded Honeycomb Workbench + Gold Canopy Macro
        ("Ep04Ch03", "ch03_b03_ram_sim", _beat_mid(ch_map["ch03"]["beats"], 2, 0.55)),
        ("Ep04Ch03", "ch03_b04_honeycomb_bench", _beat_mid(ch_map["ch03"]["beats"], 3, 0.58)),
        ("Ep04Ch03", "ch03_b06_gold_canopy", _beat_mid(ch_map["ch03"]["beats"], 5, 0.55)),
        # Ch04: S-Duct Absorption Sim + Grounded S-Duct Cutaway + Thermal Exhaust Sim
        ("Ep04Ch04", "ch04_b03_sduct_sim", _beat_mid(ch_map["ch04"]["beats"], 2, 0.68)),
        ("Ep04Ch04", "ch04_b04_sduct_bench", _beat_mid(ch_map["ch04"]["beats"], 3, 0.55)),
        ("Ep04Ch04", "ch04_b05_thermal_sim", _beat_mid(ch_map["ch04"]["beats"], 4, 0.62)),
        # Ch05: Archival YB-49 + ContinuousCameraStage Tailless FBW + Grounded Avionics Cutout
        ("Ep04Ch05", "ch05_b02_yb49", _beat_mid(ch_map["ch05"]["beats"], 1, 0.52)),
        ("Ep04Ch05", "ch05_b03_tailless_stage", _beat_mid(ch_map["ch05"]["beats"], 2, 0.45)),
        ("Ep04Ch05", "ch05_b05_avionics_grounded", _beat_mid(ch_map["ch05"]["beats"], 4, 0.55)),
        # Ch06: MapLibre SAM Corridor + B-21 Raider Hangar + DepthLayered B-21 Outro
        ("Ep04Ch06", "ch06_b04_sam_map", _beat_mid(ch_map["ch06"]["beats"], 3, 0.55)),
        ("Ep04Ch06", "ch06_b05_b21_hangar", _beat_mid(ch_map["ch06"]["beats"], 4, 0.55)),
        ("Ep04Ch06", "ch06_b06_b21_outro", _beat_mid(ch_map["ch06"]["beats"], 5, 0.52)),
    ]
    ch_jobs = [(comp, STILLS_DIR / f"{tag}.jpg", fr) for comp, tag, fr in chapter_picks]
    ch_paths = [p for _, p, _ in ch_jobs]

    # 5. Render ALL 6 beats of Teaser 1 + ALL 6 beats of Teaser 2 (12 stills -> 6x2 grid, starting cleanly on Beat 1!)
    t1b = ts_map["teaser1"]["beats"]
    t2b = ts_map["teaser2"]["beats"]
    teaser_picks = [
        ("Ep04Teaser1Vertical", "t1_b01_kinetic", 28),
        ("Ep04Teaser1Vertical", "t1_b02_rcs", _beat_mid(t1b, 1, 0.68)),
        ("Ep04Teaser1Vertical", "t1_b03_deflect", _beat_mid(t1b, 2, 0.58)),
        ("Ep04Teaser1Vertical", "t1_b04_ram", _beat_mid(t1b, 3, 0.55)),
        ("Ep04Teaser1Vertical", "t1_b05_sduct", _beat_mid(t1b, 4, 0.62)),
        ("Ep04Teaser1Vertical", "t1_b06_outro", _beat_mid(t1b, 5, 0.55)),
        ("Ep04Teaser2Vertical", "t2_b01_kinetic", 28),
        ("Ep04Teaser2Vertical", "t2_b02_deflect", _beat_mid(t2b, 1, 0.58)),
        ("Ep04Teaser2Vertical", "t2_b03_fbw", _beat_mid(t2b, 2, 0.45)),
        ("Ep04Teaser2Vertical", "t2_b04_thermal", _beat_mid(t2b, 3, 0.62)),
        ("Ep04Teaser2Vertical", "t2_b05_avionics", _beat_mid(t2b, 4, 0.55)),
        ("Ep04Teaser2Vertical", "t2_b06_outro", _beat_mid(t2b, 5, 0.55)),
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
                "mobileThumbQa": str(MOBILE_THUMB_QA),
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
