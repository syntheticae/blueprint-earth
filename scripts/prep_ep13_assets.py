"""Install Ep13 (How 600 km/h Maglev Trains Float Without Touching the Track) crisp Full-HD 1920x1080
daylight-balanced plates, zero-halo RGBA cutouts (with exact alpha bounding box metrics for zero-miss arrows),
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
PUB_EP13 = ROOT / "public" / "media" / "ep13"
OUT = ROOT / "out" / "qa_ep13_cutouts"


def pregrade_plate_1080p(
    src: Path,
    dst: Path,
    contrast: float = 1.06,
    saturation: float = 0.96,
    brightness: float = 1.02,
    target_w: int = 1920,
    target_h: int = 1080,
) -> tuple[int, int, float]:
    """Pre-bake bright daylight-balanced documentary color grade and exact 1920x1080 cover framing (quality=94)."""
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
    im = im.filter(ImageFilter.UnsharpMask(radius=1.1, percent=60, threshold=3))
    dst.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, quality=94, optimize=True, subsampling=0)
    arr = np.asarray(im, dtype=np.float32)
    luma = round(float((0.2126 * arr[:, :, 0] + 0.7152 * arr[:, :, 1] + 0.0722 * arr[:, :, 2]).mean()), 2)
    return im.size[0], im.size[1], luma


def extract_chroma_cutout(
    src: Path,
    dst_png: Path,
    qa_jpg: Path,
    pad: int = 14,
) -> dict[str, object]:
    """Extract spill-suppressed RGBA cutout (handles interior green holes/loops cleanly!) & return aspect/bbox metrics."""
    im = Image.open(src).convert("RGB")
    arr = np.asarray(im, dtype=np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    max_rb = np.maximum(r, b)
    green_excess = g - max_rb

    alpha = np.clip((46.0 - green_excess) / 34.0, 0.0, 1.0)
    alpha[(g > 170) & (green_excess > 58)] = 0.0

    a_img = Image.fromarray(np.clip(alpha * 255.0, 0, 255).astype(np.uint8), mode="L")
    a_img = a_img.filter(ImageFilter.MinFilter(size=3)).filter(ImageFilter.GaussianBlur(radius=0.6))
    a_arr = np.array(a_img, dtype=np.uint8, copy=True)
    a_arr[a_arr < 20] = 0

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
    bg = Image.new("RGBA", (w + 80, h + 80), (14, 42, 77, 255))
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
    ap = argparse.ArgumentParser(description="Prepare Ep13 daylight 1080p plates, zero-halo RGBA cutouts, and blur plates")
    ap.add_argument("--art-dir", default=os.environ.get("BLUEPRINT_ART_DIR", ""), help="Directory containing generated source images")
    args = ap.parse_args()
    if not args.art_dir:
        raise SystemExit("Pass --art-dir <artifact_dir> or set BLUEPRINT_ART_DIR")
    art = Path(args.art_dir)

    PUB_EP13.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)

    plates: dict[str, tuple[str, float, float, float]] = {
        "ep13_thumb_hero.jpg": ("ep13_thumb_hero", 1.06, 0.98, 1.02),
        "empty_alpine_daylight_sky.jpg": ("empty_alpine_daylight_sky", 1.05, 0.96, 1.02),
        "empty_fuji_dawn_horizon.jpg": ("empty_fuji_dawn_horizon", 1.06, 0.96, 1.02),
        "empty_viaduct_blue_sky.jpg": ("empty_viaduct_blue_sky", 1.06, 0.96, 1.02),
        "desk_maglev_blueprint.jpg": ("desk_maglev_blueprint", 1.04, 0.96, 1.01),
        "plate_shinkansen_rail_sunlit.jpg": ("plate_shinkansen_rail_sunlit", 1.06, 0.95, 1.02),
        "tour_scmaglev_bogie_cryo.jpg": ("tour_scmaglev_bogie_cryo", 1.06, 0.96, 1.02),
        "tour_figure8_guideway_wall.jpg": ("tour_figure8_guideway_wall", 1.06, 0.96, 1.02),
        "tour_l0_duckbill_nose.jpg": ("tour_l0_duckbill_nose", 1.06, 0.96, 1.02),
        "tour_chuo_alps_tunnel_hood.jpg": ("tour_chuo_alps_tunnel_hood", 1.06, 0.96, 1.02),
        "plate_cryo_cleanroom_bright.jpg": ("plate_cryo_cleanroom_bright", 1.05, 0.96, 1.01),
        "plate_tunnel_portal_daylight.jpg": ("plate_tunnel_portal_daylight", 1.06, 0.96, 1.02),
    }

    report: dict[str, object] = {"plates": {}, "cutouts": {}}
    for out_name, (prefix, contrast, sat, bright) in plates.items():
        src = _find_latest(art, prefix)
        w, h, luma = pregrade_plate_1080p(src, PUB_EP13 / out_name, contrast=contrast, saturation=sat, brightness=bright)
        report["plates"][out_name] = {"src": src.name, "size": f"{w}x{h}", "meanLuma": luma}

    cutouts: dict[str, str] = {
        "maglev_nose_cutout.png": "maglev_nose_chroma",
        "superconducting_bogie_cutout.png": "superconducting_bogie_chroma",
        "figure8_coil_cutout.png": "figure8_coil_chroma",
        "liquid_helium_cryostat_cutout.png": "liquid_helium_cryostat_chroma",
        "boeing_737_takeoff_cutout.png": "boeing_737_takeoff_chroma",
        "l0_duckbill_profile_cutout.png": "l0_duckbill_profile_chroma",
        "copper_coil_melt_cutout.png": "copper_coil_melt_chroma",
        "retractable_landing_wheel_cutout.png": "retractable_landing_wheel_chroma",
    }

    qa_tiles: list[Path] = []
    for out_name, prefix in cutouts.items():
        src = _find_latest(art, prefix)
        qa_path = OUT / out_name.replace(".png", "_qa.jpg")
        metrics = extract_chroma_cutout(src, PUB_EP13 / out_name, qa_path)
        report["cutouts"][out_name] = metrics
        qa_tiles.append(qa_path)

    # Pre-baked subtle blur BGs for workbench & cleanroom card depths
    for base in ("desk_maglev_blueprint.jpg", "empty_alpine_daylight_sky.jpg", "empty_fuji_dawn_horizon.jpg"):
        bake_blur(PUB_EP13 / base, PUB_EP13 / base.replace(".jpg", "_blur.jpg"), radius=6.5)

    # Composite 4x2 cutout QA grid
    cols, rows = 4, 2
    cw, ch = 460, 300
    grid = Image.new("RGB", (cols * cw, rows * ch), (14, 20, 30))
    for i, p in enumerate(qa_tiles):
        r, c = divmod(i, cols)
        im = Image.open(p).convert("RGB")
        im.thumbnail((cw - 12, ch - 12), Image.Resampling.LANCZOS)
        ox = c * cw + (cw - im.width) // 2
        oy = r * ch + (ch - im.height) // 2
        grid.paste(im, (ox, oy))
    grid.save(OUT / "ep13_cutouts_qa_grid.jpg", quality=92)
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
