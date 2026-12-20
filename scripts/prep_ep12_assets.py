"""Install Ep12 (How 2-Kilometer Suspension Bridges Don't Snap in Hurricanes) crisp Full-HD 1920x1080
pre-graded plates, zero-halo RGBA cutouts (with exact alpha bounding box metrics for zero-miss arrows),
QA grids & pre-baked blur BGs.
"""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
PUB_EP12 = ROOT / "public" / "media" / "ep12"
OUT = ROOT / "out" / "qa_ep12_cutouts"


def pregrade_plate_1080p(
    src: Path,
    dst: Path,
    contrast: float = 1.10,
    saturation: float = 0.86,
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
) -> dict[str, object]:
    """Extract spill-suppressed RGBA cutout (handles interior green slots/struts cleanly!) & return aspect/bbox metrics."""
    im = Image.open(src).convert("RGB")
    arr = np.asarray(im, dtype=np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    max_rb = np.maximum(r, b)
    green_excess = g - max_rb

    # Smooth alpha matte across pure chroma green (#00FF00), including open slots/cross-struts
    alpha = np.clip((46.0 - green_excess) / 34.0, 0.0, 1.0)
    alpha[(g > 170) & (green_excess > 58)] = 0.0

    # Gentle 1px morphological erode + subtle AA blur to guarantee zero green halo fringe
    a_img = Image.fromarray(np.clip(alpha * 255.0, 0, 255).astype(np.uint8), mode="L")
    a_img = a_img.filter(ImageFilter.MinFilter(size=3)).filter(ImageFilter.GaussianBlur(radius=0.6))
    a_arr = np.array(a_img, dtype=np.uint8, copy=True)
    a_arr[a_arr < 20] = 0

    # Neutral spill suppression on galvanized steel, crimson pylon & dark navy globe edges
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

    out_arr = np.asarray(out_im, dtype=np.float32)
    fg = out_arr[:, :, 3] > 30
    fg_ge = (out_arr[:, :, 1] - np.maximum(out_arr[:, :, 0], out_arr[:, :, 2]))[fg]
    halo_pct = round(float(np.mean(fg_ge > 18.0) * 100.0), 3) if fg_ge.size else 0.0

    w, h = out_im.size
    bg = Image.new("RGBA", (w + 80, h + 80), (9, 13, 20, 255))
    cream = Image.new("RGBA", ((w + 80) // 2, h + 80), (242, 237, 228, 255))
    bg.paste(cream, ((w + 80) // 2, 0))
    bg.alpha_composite(out_im, (40, 40))
    qa_jpg.parent.mkdir(parents=True, exist_ok=True)
    bg.convert("RGB").save(qa_jpg, quality=92)
    return {
        "width": w,
        "height": h,
        "aspectHOverW": round(h / float(w), 3),
        "haloPct": halo_pct,
    }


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
    ap = argparse.ArgumentParser(description="Prepare Ep12 1080p plates, zero-halo RGBA cutouts, and blur plates")
    ap.add_argument("--art-dir", default=os.environ.get("BLUEPRINT_ART_DIR", ""), help="Directory containing generated source images")
    args = ap.parse_args()
    if not args.art_dir:
        raise SystemExit("Pass --art-dir <artifact_dir> or set BLUEPRINT_ART_DIR")
    art = Path(args.art_dir)

    PUB_EP12.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)

    plates: dict[str, tuple[str, float, float, float]] = {
        "ep12_thumb_hero.jpg": ("ep12_thumb_hero", 1.08, 0.92, 1.00),
        "archival_tacoma_1940_plate.jpg": ("archival_tacoma_1940_plate", 1.14, 0.10, 0.96),
        "empty_strait_storm_sky.jpg": ("empty_strait_storm_sky", 1.10, 0.85, 0.98),
        "empty_coastal_fog_horizon.jpg": ("empty_coastal_fog_horizon", 1.10, 0.84, 0.98),
        "empty_twilight_strait_open.jpg": ("empty_twilight_strait_open", 1.10, 0.88, 0.98),
        "desk_bridge_blueprint.jpg": ("desk_bridge_blueprint", 1.08, 0.92, 0.98),
        "tour_main_cable_catwalk.jpg": ("tour_main_cable_catwalk", 1.10, 0.86, 0.99),
        "tour_twin_box_deck_windtunnel.jpg": ("tour_twin_box_deck_windtunnel", 1.10, 0.86, 0.99),
        "tour_subsea_caisson_tower.jpg": ("tour_subsea_caisson_tower", 1.10, 0.86, 0.99),
        "tour_carbon_cable_sensors.jpg": ("tour_carbon_cable_sensors", 1.10, 0.88, 1.00),
        "plate_anchorage_chamber_dark.jpg": ("plate_anchorage_chamber_dark", 1.10, 0.88, 0.99),
        "plate_expansion_finger_joint.jpg": ("plate_expansion_finger_joint", 1.10, 0.86, 0.99),
    }

    plate_sizes: dict[str, tuple[int, int]] = {}
    plate_paths: list[tuple[str, Path]] = []
    for name, (prefix, c, s, b) in plates.items():
        src = _find_latest(art, prefix)
        dst = PUB_EP12 / name
        plate_sizes[name] = pregrade_plate_1080p(src, dst, contrast=c, saturation=s, brightness=b)
        plate_paths.append((name, dst))

    p_cols, p_rows = 4, 3
    ptw, pth = 480, 270
    p_grid = Image.new("RGB", (p_cols * ptw, p_rows * pth), (9, 13, 20))
    for i, (_, pp) in enumerate(plate_paths):
        im = Image.open(pp).convert("RGB").resize((ptw - 8, pth - 8), Image.Resampling.LANCZOS)
        r, c = divmod(i, p_cols)
        p_grid.paste(im, (c * ptw + 4, r * pth + 4))
    plates_grid_path = OUT / "qa_ep12_plates_grid.jpg"
    p_grid.save(plates_grid_path, quality=92)

    cutouts: dict[str, str] = {
        "cable_cross_section_cutout.png": "cable_cross_section_chroma",
        "splay_saddle_anchorage_cutout.png": "splay_saddle_anchorage_chroma",
        "twin_box_girder_section_cutout.png": "twin_box_girder_section_chroma",
        "bridge_pylon_tower_cutout.png": "bridge_pylon_tower_chroma",
        "tmd_tower_damper_cutout.png": "tmd_tower_damper_chroma",
        "earth_globe_wire_cutout.png": "earth_globe_wire_chroma",
        "jumbo_jet_747_cutout.png": "jumbo_jet_747_chroma",
        "seismic_fault_block_cutout.png": "seismic_fault_block_chroma",
    }

    cutout_metrics: dict[str, dict[str, object]] = {}
    qa_tiles: list[Path] = []
    for name, prefix in cutouts.items():
        src = _find_latest(art, prefix)
        qa_path = OUT / f"qa_{Path(name).stem}.jpg"
        cutout_metrics[name] = extract_chroma_cutout(src, PUB_EP12 / name, qa_path)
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
    qa_grid_path = OUT / "qa_ep12_cutouts_grid.jpg"
    grid.save(qa_grid_path, quality=92)

    blur_pairs = [
        ("desk_bridge_blueprint.jpg", "desk_bridge_blueprint_blur.jpg", 6.0),
        ("plate_anchorage_chamber_dark.jpg", "plate_anchorage_chamber_dark_blur.jpg", 6.5),
        ("tour_subsea_caisson_tower.jpg", "tour_subsea_caisson_tower_blur.jpg", 6.5),
    ]
    for src_name, dst_name, rad in blur_pairs:
        bake_blur(PUB_EP12 / src_name, PUB_EP12 / dst_name, rad)

    print(
        json.dumps(
            {
                "platesPregraded": plate_sizes,
                "cutoutsExtracted": cutout_metrics,
                "blurPlates": [d for _, d, _ in blur_pairs],
                "platesQaGrid": str(plates_grid_path),
                "cutoutsQaGrid": str(qa_grid_path),
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
