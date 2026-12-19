"""Render 16 diagnostic stills covering all 11 beats of Ep01Ch01 v2, 4 beats of Teaser 1 v2, and Ep01Thumbnail."""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STILLS = ROOT / "out" / "stills_v2"
FINAL = ROOT / "Final"
NPX = "npx.cmd" if sys.platform == "win32" else "npx"


def run(cmd: list[str]) -> None:
    proc = subprocess.run(cmd, cwd=ROOT, check=False)
    if proc.returncode != 0:
        sys.exit(proc.returncode)


def main() -> None:
    STILLS.mkdir(parents=True, exist_ok=True)
    FINAL.mkdir(parents=True, exist_ok=True)

    # 1. New Cinema Thumbnail (1280x720)
    thumb = FINAL / "Ep01_Thumbnail_16x9.png"
    run([NPX, "remotion", "still", "out/shared_bundle", "Ep01Thumbnail", str(thumb), "--frame=0", "--gl=angle", "--image-format=png"])

    # 2. All 11 Chapter 1 Beats (picked mid-beat when typography/callouts are settled)
    ch1_frames = [
        ("b01_abyss_title", 75),
        ("b02_satellite_myth", 412),
        ("b03_maplibre_global", 620),
        ("b04_ten_trillion", 810),
        ("b05_rov_sweep", 1040),
        ("b06_ocean_plunge", 1255),
        ("b07_titanic_800atm", 1470),
        ("b08_sub_crush", 1630),
        ("b09_garden_hose", 1830),
        ("b10_cable_3d", 2030),
        ("b11_ship_lockup", 2185),
    ]
    out_paths = [str(thumb)]
    for tag, fr in ch1_frames:
        dst = STILLS / f"ch01_{tag}.jpg"
        run([NPX, "remotion", "still", "out/shared_bundle", "Ep01Ch01", str(dst), f"--frame={fr}", "--gl=angle", "--image-format=jpeg"])
        out_paths.append(str(dst))

    # 3. 4 Key Teaser 1 Vertical Beats
    t1_frames = [
        ("v01_sat", 160),
        ("v02_map", 275),
        ("v04_hose", 540),
        ("v07_3d", 1080),
    ]
    for tag, fr in t1_frames:
        dst = STILLS / f"t1_{tag}.jpg"
        run([NPX, "remotion", "still", "out/shared_bundle", "Ep01Teaser1Vertical", str(dst), f"--frame={fr}", "--gl=angle", "--image-format=jpeg"])
        out_paths.append(str(dst))

    print(json.dumps({"rendered": len(out_paths), "paths": out_paths}, indent=2))


if __name__ == "__main__":
    main()
