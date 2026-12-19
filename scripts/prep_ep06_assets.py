"""Install Ep06 (30-Meter Rogue Waves) pre-graded cinema plates, spill-suppressed RGBA cutouts, QA split grid & pre-baked blur BGs.

v7 Flagship Asset Standard:
  - Pre-bake restrained marine editorial contrast/saturation directly into plates (ZERO runtime CSS gradeFilter!).
  - Pre-bake static `*_blur.jpg` background plates (ZERO live CSS blur() during renders!).
  - Extract spill-suppressed RGBA PNG cutouts from flat #00FF00 chroma-green studio photos with 50/50 dark/cream QA sheet.
"""

from __future__ import annotations

import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

ART = Path(r"C:\Users\afa\.gemini\antigravity\brain\fb6af367-2ef0-46e5-ac5e-a36656ecdaaf")
ROOT = Path(__file__).resolve().parent.parent
PUB_EP06 = ROOT / "public" / "media" / "ep06"
OUT = ROOT / "out" / "qa_ep06_cutouts"


def pregrade_plate(
    src: Path,
    dst: Path,
    contrast: float = 1.10,
    saturation: float = 0.80,
    brightness: float = 0.98,
    max_width: int = 1920,
) -> tuple[int, int]:
    """Pre-bake restrained editorial documentary color grade into JPEG (zero runtime CSS filter)."""
    im = Image.open(src).convert("RGB")
    if im.width > max_width:
        nh = int(round(im.height * (max_width / im.width)))
        im = im.resize((max_width, nh), Image.Resampling.LANCZOS)
    im = ImageEnhance.Color(im).enhance(saturation)
    im = ImageEnhance.Contrast(im).enhance(contrast)
    im = ImageEnhance.Brightness(im).enhance(brightness)
    dst.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, quality=92, optimize=True)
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

    # Spill suppression on metallic/steel edges so zero green halo leaks on dark obsidian or warm cream
    spill_mask = green_excess > 5.0
    g_clean = np.where(spill_mask, np.minimum(g, max_rb + 3.0), g)

    # 0.6px anti-alias feather on alpha channel
    alpha_im = Image.fromarray((alpha * 255.0).astype(np.uint8), mode="L").filter(
        ImageFilter.GaussianBlur(radius=0.6)
    )
    a_arr = np.array(alpha_im, dtype=np.uint8, copy=True)
    a_arr[a_arr < 18] = 0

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

    # Cap cutout width to 1280px for ultra-fast swangle compositing while remaining razor-sharp
    if out_im.width > 1280:
        nh = int(round(out_im.height * (1280 / out_im.width)))
        out_im = out_im.resize((1280, nh), Image.Resampling.LANCZOS)

    dst_png.parent.mkdir(parents=True, exist_ok=True)
    out_im.save(dst_png, optimize=True)

    # 50/50 dark obsidian + warm cream QA verification split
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
    im.save(dst, quality=88, optimize=True)


def main() -> None:
    PUB_EP06.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)

    plates: dict[str, tuple[Path, float, float, float]] = {
        "ep06_thumb_hero.jpg": (ART / "ep06_thumb_hero_1797683976950.jpg", 1.12, 0.88, 1.00),
        "empty_storm_horizon.jpg": (ART / "empty_storm_horizon_1797683922024.jpg", 1.12, 0.76, 0.96),
        "empty_ocean_trough.jpg": (ART / "empty_ocean_trough_1797683920498.jpg", 1.12, 0.78, 0.96),
        "empty_drydock_hall.jpg": (ART / "empty_drydock_hall_jpg_1797683917917.jpg", 1.12, 0.74, 0.94),
        "empty_night_ocean.jpg": (ART / "empty_night_ocean_1797684049569.jpg", 1.10, 0.80, 1.02),
        "desk_marine_blueprint.jpg": (ART / "desk_marine_blueprint_jpg_1797683982711.jpg", 1.08, 0.90, 0.96),
        "wave_tank_lab.jpg": (ART / "wave_tank_lab_1797683973089.jpg", 1.12, 0.78, 0.96),
        "storm_bridge_view.jpg": (ART / "storm_bridge_view_jpg_1797683976046.jpg", 1.12, 0.78, 0.98),
        "drydock_bow_plate.jpg": (ART / "drydock_bow_plate_1797684033606.jpg", 1.12, 0.80, 0.96),
        "shipyard_welding_steel.jpg": (ART / "shipyard_welding_steel_jpg_1797684047622.jpg", 1.14, 0.76, 0.96),
        "storm_clouds_orbital.jpg": (ART / "storm_clouds_orbital_jpg_1797684058816.jpg", 1.12, 0.84, 0.98),
    }

    plate_sizes: dict[str, tuple[int, int]] = {}
    for name, (src, c, s, b) in plates.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing plate source: {src}")
        plate_sizes[name] = pregrade_plate(src, PUB_EP06 / name, contrast=c, saturation=s, brightness=b)

    cutouts: dict[str, Path] = {
        "draupner_rig_cutout.png": ART / "draupner_rig_chroma_1797684114867.jpg",
        "laser_sensor_cutout.png": ART / "laser_sensor_chroma_jpg_1797684152832.jpg",
        "wave_buoy_cutout.png": ART / "wave_buoy_chroma_1797684171899.jpg",
        "container_ship_cutout.png": ART / "container_ship_chroma_1797684227769.jpg",
        "fractured_keel_cutout.png": ART / "fractured_keel_chroma_1797684280205.jpg",
        "bulbous_bow_cutout.png": ART / "bulbous_bow_chroma_1797684280501.jpg",
        "xband_radar_cutout.png": ART / "xband_radar_chroma_1797684276328.jpg",
        "sar_satellite_cutout.png": ART / "sar_satellite_chroma_jpg_1797684303347.jpg",
    }

    cutout_sizes: dict[str, tuple[int, int]] = {}
    qa_tiles: list[Path] = []
    for name, src in cutouts.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing cutout source: {src}")
        qa_path = OUT / f"qa_{Path(name).stem}.jpg"
        cutout_sizes[name] = extract_chroma_cutout(src, PUB_EP06 / name, qa_path)
        qa_tiles.append(qa_path)

    # 4x2 QA contact sheet on 50/50 dark obsidian / warm cream splits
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
    qa_grid_path = OUT / "qa_ep06_cutouts_grid.jpg"
    grid.save(qa_grid_path, quality=92)

    # Pre-baked static blurred background plates (zero runtime CSS blur)
    blur_pairs = [
        ("desk_marine_blueprint.jpg", "desk_marine_blueprint_blur.jpg", 6.0),
        ("wave_tank_lab.jpg", "wave_tank_lab_blur.jpg", 6.5),
        ("drydock_bow_plate.jpg", "drydock_bow_plate_blur.jpg", 6.5),
    ]
    for src_name, dst_name, rad in blur_pairs:
        bake_blur(PUB_EP06 / src_name, PUB_EP06 / dst_name, rad)

    print(
        json.dumps(
            {
                "platesPregraded": plate_sizes,
                "cutoutsExtracted": cutout_sizes,
                "blurPlates": [d for _, d, _ in blur_pairs],
                "qaGrid": str(qa_grid_path),
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
