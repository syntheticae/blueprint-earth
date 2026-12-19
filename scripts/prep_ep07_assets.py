"""Install Ep07 (1-Kilometer Skyscraper) crisp Full-HD 1920x1080 pre-graded plates, spill-suppressed RGBA cutouts, QA grid & pre-baked blur BGs.

v7.1 Anti-Buriq Flagship Asset Standard:
  - EVERY photographic plate enforced at crisp native 1920x1080 (Lanczos crop/scale, JPEG quality=94, pre-graded — ZERO runtime CSS gradeFilter!).
  - Pre-bake static `*_blur.jpg` background plates (ZERO live CSS blur() during renders!).
  - Extract spill-suppressed RGBA PNG cutouts from flat #00FF00 chroma-green studio photos with 50/50 dark/cream QA sheet.
"""

from __future__ import annotations

import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

ART = Path(r"C:\Users\afa\.gemini\antigravity\brain\fa49280a-194f-4b4a-8522-8956376e2ac3")
ROOT = Path(__file__).resolve().parent.parent
PUB_EP07 = ROOT / "public" / "media" / "ep07"
OUT = ROOT / "out" / "qa_ep07_cutouts"


def pregrade_plate_1080p(
    src: Path,
    dst: Path,
    contrast: float = 1.10,
    saturation: float = 0.80,
    brightness: float = 0.98,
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
    # Gentle sharpening pass for razor-crisp architectural mullions at 1080p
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

    # Spill suppression on metallic/glass edges so zero green halo leaks on dark obsidian or warm cream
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

    # Clean bottom-edge fringe specks on tall architectural specimens (e.g. jeddah_needle_cutout)
    if dst_png.name == "jeddah_needle_cutout.png":
        arr_c = np.array(out_im, dtype=np.uint8, copy=True)
        h_c = arr_c.shape[0]
        # Trim lowest 14px wispy white fringe and apply smooth 22px soft alpha foot feather
        trim_px = min(14, h_c // 20)
        arr_c = arr_c[: h_c - trim_px, :, :]
        fade_h = min(28, arr_c.shape[0] // 10)
        ramp = np.linspace(1.0, 0.0, fade_h, dtype=np.float32)[:, None]
        arr_c[-fade_h:, :, 3] = np.round(arr_c[-fade_h:, :, 3].astype(np.float32) * ramp).astype(np.uint8)
        out_im = Image.fromarray(arr_c, mode="RGBA")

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
    im.save(dst, quality=92, optimize=True)


def main() -> None:
    PUB_EP07.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)

    plates: dict[str, tuple[Path, float, float, float]] = {
        "ep07_thumb_hero.jpg": (ART / "ep07_thumb_hero_1797690837365.jpg", 1.12, 0.88, 1.00),
        "empty_desert_sky_horizon.jpg": (ART / "empty_desert_sky_horizon_1797690845659.jpg", 1.12, 0.78, 0.96),
        "empty_wind_tunnel_chamber.jpg": (ART / "empty_wind_tunnel_chamber_1797690859060.jpg", 1.12, 0.76, 0.96),
        "empty_elevator_shaft_void.jpg": (ART / "empty_elevator_shaft_void_1797690932139.jpg", 1.12, 0.78, 0.98),
        "empty_concrete_plaza_night.jpg": (ART / "empty_concrete_plaza_night_1797690897493.jpg", 1.12, 0.78, 0.96),
        "desk_structural_blueprint.jpg": (ART / "desk_structural_blueprint_1797690845025.jpg", 1.08, 0.90, 0.96),
        "burj_vs_clouds_plate.jpg": (ART / "burj_vs_clouds_plate_1797690857273.jpg", 1.12, 0.80, 0.96),
        "wind_tunnel_smoke_plate.jpg": (ART / "wind_tunnel_smoke_plate_1797690868244.jpg", 1.12, 0.80, 0.96),
        "concrete_night_pour_plate.jpg": (ART / "concrete_night_pour_plate_1797690880263.jpg", 1.12, 0.82, 0.96),
        "high_altitude_core_plate.jpg": (ART / "high_altitude_core_plate_1797690890895.jpg", 1.12, 0.78, 0.98),
        "red_sea_jeddah_dusk_plate.jpg": (ART / "red_sea_jeddah_dusk_plate_1797690917255.jpg", 1.12, 0.84, 0.98),
    }

    plate_sizes: dict[str, tuple[int, int]] = {}
    for name, (src, c, s, b) in plates.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing plate source: {src}")
        plate_sizes[name] = pregrade_plate_1080p(src, PUB_EP07 / name, contrast=c, saturation=s, brightness=b)

    cutouts: dict[str, Path] = {
        "jeddah_needle_cutout.png": ART / "jeddah_needle_chroma_1797690849292.jpg",
        "anemometer_sensor_cutout.png": ART / "anemometer_sensor_chroma_1797690858636.jpg",
        "tmd_pendulum_cutout.png": ART / "tmd_pendulum_chroma_1797690911819.jpg",
        "ultrarope_ribbon_cutout.png": ART / "ultrarope_ribbon_chroma_1797690884909.jpg",
        "steel_cable_fray_cutout.png": ART / "steel_cable_fray_chroma_1797690841124.jpg",
        "highpressure_pump_cutout.png": ART / "highpressure_pump_chroma_1797690851730.jpg",
        "drilled_pile_core_cutout.png": ART / "drilled_pile_core_chroma_1797690861100.jpg",
        "refuge_airlock_valve_cutout.png": ART / "refuge_airlock_valve_chroma_1797690872976.jpg",
    }

    cutout_sizes: dict[str, tuple[int, int]] = {}
    qa_tiles: list[Path] = []
    for name, src in cutouts.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing cutout source: {src}")
        qa_path = OUT / f"qa_{Path(name).stem}.jpg"
        cutout_sizes[name] = extract_chroma_cutout(src, PUB_EP07 / name, qa_path)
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
    qa_grid_path = OUT / "qa_ep07_cutouts_grid.jpg"
    grid.save(qa_grid_path, quality=92)

    # Pre-baked static blurred background plates (zero runtime CSS blur)
    blur_pairs = [
        ("desk_structural_blueprint.jpg", "desk_structural_blueprint_blur.jpg", 6.0),
        ("wind_tunnel_smoke_plate.jpg", "wind_tunnel_smoke_plate_blur.jpg", 6.5),
        ("concrete_night_pour_plate.jpg", "concrete_night_pour_plate_blur.jpg", 6.5),
    ]
    for src_name, dst_name, rad in blur_pairs:
        bake_blur(PUB_EP07 / src_name, PUB_EP07 / dst_name, rad)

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
