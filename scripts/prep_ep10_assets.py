"""Install Ep10 (Why Solar Won't Work on the Moon) crisp Full-HD 1920x1080 pre-graded plates,
spill-suppressed RGBA cutouts, QA grids & pre-baked blur BGs.

v7.4 Anti-Buriq Flagship Asset Standard:
  - EVERY photographic plate enforced at crisp native 1920x1080 (Lanczos crop/scale, JPEG quality=94, pre-graded — ZERO runtime CSS gradeFilter!).
  - Pre-bake static `*_blur.jpg` background plates (ZERO live CSS blur() during renders!).
  - Extract spill-suppressed RGBA PNG cutouts from flat #00FF00 chroma-green studio photos with 50/50 dark/cream QA sheet.
"""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
PUB_EP10 = ROOT / "public" / "media" / "ep10"
OUT = ROOT / "out" / "qa_ep10_cutouts"


def pregrade_plate_1080p(
    src: Path,
    dst: Path,
    contrast: float = 1.10,
    saturation: float = 0.84,
    brightness: float = 0.99,
    target_w: int = 1920,
    target_h: int = 1080,
) -> tuple[int, int]:
    """Pre-bake restrained documentary color grade and exact Full-HD 1920x1080 cover framing (quality=94)."""
    im = Image.open(src).convert("RGB")
    src_ratio = im.width / float(im.height)
    tgt_ratio = target_w / float(target_h)
    if src_ratio > tgt_ratio:
        new_h = target_h
        new_w = int(round(new_h * src_ratio))
    else:
        new_w = target_w
        new_h = int(round(new_w / src_ratio))
    im = im.resize((new_w, new_h), Image.Resampling.LANCZOS)
    x0 = max(0, (new_w - target_w) // 2)
    y0 = max(0, (new_h - target_h) // 2)
    im = im.crop((x0, y0, x0 + target_w, y0 + target_h))

    im = ImageEnhance.Color(im).enhance(saturation)
    im = ImageEnhance.Contrast(im).enhance(contrast)
    im = ImageEnhance.Brightness(im).enhance(brightness)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.1, percent=65, threshold=3))
    dst.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, quality=94, optimize=True, subsampling=0)
    return im.size


def extract_chroma_cutout(
    src: Path,
    dst_png: Path,
    qa_jpg: Path,
    pad: int = 14,
) -> tuple[int, int]:
    im = Image.open(src).convert("RGB")
    arr = np.asarray(im, dtype=np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    max_rb = np.maximum(r, b)
    green_excess = g - max_rb

    # Smooth alpha matte across pure chroma green (#00FF00)
    alpha = np.clip((46.0 - green_excess) / 34.0, 0.0, 1.0)
    alpha[(g > 170) & (green_excess > 58)] = 0.0

    # Gentle 1px morphological erode + subtle AA blur to guarantee zero green halo fringe
    a_img = Image.fromarray(np.clip(alpha * 255.0, 0, 255).astype(np.uint8), mode="L")
    a_img = a_img.filter(ImageFilter.MinFilter(size=3)).filter(ImageFilter.GaussianBlur(radius=0.6))
    a_arr = np.array(a_img, dtype=np.uint8, copy=True)
    a_arr[a_arr < 20] = 0

    # Aggressive neutral spill suppression on brushed titanium/steel/mesh/ceramic edges
    spill_mask = green_excess > 3.0
    g_clean = np.where(spill_mask, np.minimum(g, max_rb + 1.5), g)

    rgba = np.dstack([
        np.clip(r, 0, 255).astype(np.uint8),
        np.clip(g_clean, 0, 255).astype(np.uint8),
        np.clip(b, 0, 255).astype(np.uint8),
        a_arr,
    ])
    out_im = Image.fromarray(rgba, mode="RGBA")
    bbox = out_im.getbbox()
    if bbox:
        x0 = max(0, bbox[0] - pad)
        y0 = max(0, bbox[1] - pad)
        x1 = min(out_im.width, bbox[2] + pad)
        y1 = min(out_im.height, bbox[3] + pad)
        out_im = out_im.crop((x0, y0, x1, y1))

    if out_im.width > 1280:
        nh = int(round(out_im.height * (1280 / out_im.width)))
        out_im = out_im.resize((1280, nh), Image.Resampling.LANCZOS)

    dst_png.parent.mkdir(parents=True, exist_ok=True)
    out_im.save(dst_png, optimize=True)

    w, h = out_im.size
    bg = Image.new("RGBA", (w + 80, h + 80), (9, 13, 20, 255))
    cream = Image.new("RGBA", ((w + 80) // 2, h + 80), (242, 237, 228, 255))
    bg.paste(cream, ((w + 80) // 2, 0))
    bg.alpha_composite(out_im, (40, 40))
    qa_jpg.parent.mkdir(parents=True, exist_ok=True)
    bg.convert("RGB").save(qa_jpg, quality=92)
    return out_im.size


def bake_blur(src: Path, dst: Path, radius: float = 6.5) -> None:
    dst.parent.mkdir(parents=True, exist_ok=True)
    im = Image.open(src).convert("RGB").filter(ImageFilter.GaussianBlur(radius=radius))
    im.save(dst, quality=92, optimize=True)


def _find_latest(art_dir: Path, prefix: str) -> Path:
    matches = sorted(art_dir.glob(f"{prefix}*.jpg")) + sorted(art_dir.glob(f"{prefix}*.png"))
    if not matches:
        raise FileNotFoundError(f"Missing generated asset matching '{prefix}*' in {art_dir}")
    return matches[-1]


def main() -> None:
    ap = argparse.ArgumentParser(description="Prepare Ep10 1080p plates, zero-halo RGBA cutouts, and blur plates")
    ap.add_argument("--art-dir", default=os.environ.get("BLUEPRINT_ART_DIR", ""), help="Directory containing generated source images")
    args = ap.parse_args()
    if not args.art_dir:
        raise SystemExit("Pass --art-dir <artifact_dir> or set BLUEPRINT_ART_DIR")
    art = Path(args.art_dir)

    PUB_EP10.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)

    plates: dict[str, tuple[str, float, float, float]] = {
        "ep10_thumb_hero.jpg": ("ep10_thumb_hero", 1.10, 0.92, 1.00),
        "empty_lunar_plains_night.jpg": ("empty_lunar_plains_night", 1.12, 0.85, 1.00),
        "empty_shackleton_crater_rim.jpg": ("empty_shackleton_crater_rim", 1.12, 0.88, 1.00),
        "empty_lunar_regolith_macro.jpg": ("empty_lunar_regolith_macro", 1.12, 0.85, 1.00),
        "empty_cislunar_orbit_dark.jpg": ("empty_cislunar_orbit_dark", 1.12, 0.85, 1.00),
        "desk_lunar_blueprint.jpg": ("desk_lunar_blueprint", 1.08, 0.92, 0.98),
        "lunar_lander_freeze_plate.jpg": ("lunar_lander_freeze_plate", 1.12, 0.88, 1.00),
        "battery_bank_cleanroom_plate.jpg": ("battery_bank_cleanroom_plate", 1.10, 0.86, 1.00),
        "surveyor_dust_sandblast_plate.jpg": ("surveyor_dust_sandblast_plate", 1.12, 0.88, 1.00),
        "shackleton_vertical_solar_plate.jpg": ("shackleton_vertical_solar_plate", 1.10, 0.90, 1.00),
        "lunar_fission_radiator_plate.jpg": ("lunar_fission_radiator_plate", 1.12, 0.90, 1.02),
    }

    plate_sizes: dict[str, tuple[int, int]] = {}
    plate_paths: list[tuple[str, Path]] = []
    for name, (prefix, c, s, b) in plates.items():
        src = _find_latest(art, prefix)
        dst = PUB_EP10 / name
        plate_sizes[name] = pregrade_plate_1080p(src, dst, contrast=c, saturation=s, brightness=b)
        plate_paths.append((name, dst))

    p_cols, p_rows = 4, 3
    ptw, pth = 480, 270
    p_grid = Image.new("RGB", (p_cols * ptw, p_rows * pth), (9, 13, 20))
    for i, (_, pp) in enumerate(plate_paths):
        im = Image.open(pp).convert("RGB").resize((ptw - 8, pth - 8), Image.Resampling.LANCZOS)
        r, c = divmod(i, p_cols)
        p_grid.paste(im, (c * ptw + 4, r * pth + 4))
    plates_grid_path = OUT / "qa_ep10_plates_grid.jpg"
    p_grid.save(plates_grid_path, quality=92)

    cutouts: dict[str, str] = {
        "solar_cell_frosted_cutout.png": "solar_cell_frosted_chroma",
        "space_battery_pack_cutout.png": "space_battery_pack_chroma",
        "regolith_shard_macro_cutout.png": "regolith_shard_macro_chroma",
        "apollo_dust_wheel_cutout.png": "apollo_dust_wheel_chroma",
        "vertical_solar_mast_cutout.png": "vertical_solar_mast_chroma",
        "kilopower_core_cutout.png": "kilopower_core_chroma",
        "stirling_convertor_cutout.png": "stirling_convertor_chroma",
        "vacuum_radiator_wing_cutout.png": "vacuum_radiator_wing_chroma",
    }

    cutout_sizes: dict[str, tuple[int, int]] = {}
    qa_tiles: list[Path] = []
    for name, prefix in cutouts.items():
        src = _find_latest(art, prefix)
        qa_path = OUT / f"qa_{Path(name).stem}.jpg"
        cutout_sizes[name] = extract_chroma_cutout(src, PUB_EP10 / name, qa_path)
        qa_tiles.append(qa_path)

    cols, rows = 4, 2
    tw, th = 560, 420
    grid = Image.new("RGB", (cols * tw, rows * th), (9, 13, 20))
    for i, qp in enumerate(qa_tiles):
        im = Image.open(qp).convert("RGB")
        im.thumbnail((tw - 16, th - 16), Image.Resampling.LANCZOS)
        r, c = divmod(i, cols)
        ox = c * tw + (tw - im.width) // 2
        oy = r * th + (th - im.height) // 2
        grid.paste(im, (ox, oy))
    qa_grid_path = OUT / "qa_ep10_cutouts_grid.jpg"
    grid.save(qa_grid_path, quality=92)

    blur_pairs = [
        ("desk_lunar_blueprint.jpg", "desk_lunar_blueprint_blur.jpg", 6.0),
        ("battery_bank_cleanroom_plate.jpg", "battery_bank_cleanroom_plate_blur.jpg", 6.5),
        ("lunar_fission_radiator_plate.jpg", "lunar_fission_radiator_plate_blur.jpg", 6.5),
    ]
    for src_name, dst_name, rad in blur_pairs:
        bake_blur(PUB_EP10 / src_name, PUB_EP10 / dst_name, rad)

    print(
        json.dumps(
            {
                "platesPregraded": plate_sizes,
                "cutoutsExtracted": cutout_sizes,
                "blurPlates": [d for _, d, _ in blur_pairs],
                "platesQaGrid": str(plates_grid_path),
                "cutoutsQaGrid": str(qa_grid_path),
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
