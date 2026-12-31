"""Install Ep08 (Gigawatt AI Data Centers) crisp Full-HD 1920x1080 pre-graded plates, spill-suppressed RGBA cutouts, QA grid & pre-baked blur BGs.

v7.2 Anti-Buriq Flagship Asset Standard:
  - EVERY photographic plate enforced at crisp native 1920x1080 (Lanczos crop/scale, JPEG quality=94, pre-graded — ZERO runtime CSS gradeFilter!).
  - Pre-bake static `*_blur.jpg` background plates (ZERO live CSS blur() during renders!).
  - Extract spill-suppressed RGBA PNG cutouts from flat #00FF00 chroma-green studio photos with 50/50 dark/cream QA sheet.
"""

from __future__ import annotations

import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

ART = Path(r"C:\Users\afa\.gemini\antigravity\brain\0fd52ad4-a441-4012-bda9-88069741d413")
ROOT = Path(__file__).resolve().parent.parent
PUB_EP08 = ROOT / "public" / "media" / "ep08"
OUT = ROOT / "out" / "qa_ep08_cutouts"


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

    # Spill suppression on brushed stainless/copper/glass edges
    spill_mask = green_excess > 5.0
    g_clean = np.where(spill_mask, np.minimum(g, max_rb + 3.0), g)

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


def main() -> None:
    PUB_EP08.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)

    plates: dict[str, tuple[Path, float, float, float]] = {
        "ep08_thumb_hero.jpg": (ART / "ep08_thumb_hero_1797712705882.jpg", 1.12, 0.88, 1.00),
        "empty_cleanroom_aisle.jpg": (ART / "empty_cleanroom_aisle_1797712722336.jpg", 1.10, 0.82, 0.96),
        "empty_thermal_chamber.jpg": (ART / "empty_thermal_chamber_1797712705172.jpg", 1.12, 0.80, 0.96),
        "empty_coolant_hall.jpg": (ART / "empty_coolant_hall_1797712767524.jpg", 1.10, 0.80, 0.96),
        "empty_substation_dusk.jpg": (ART / "empty_substation_dusk_1797712701285.jpg", 1.12, 0.82, 0.98),
        "desk_cleanroom_blueprint.jpg": (ART / "desk_cleanroom_blueprint_1797712773876.jpg", 1.08, 0.90, 0.96),
        "hot_aisle_thermal_plate.jpg": (ART / "hot_aisle_thermal_plate_1797712772472.jpg", 1.12, 0.80, 0.96),
        "cd_manifold_plate.jpg": (ART / "cd_manifold_plate_1797712806946.jpg", 1.12, 0.86, 0.98),
        "gpu_cluster_aisle_plate.jpg": (ART / "gpu_cluster_aisle_plate_1797712855201.jpg", 1.12, 0.82, 0.96),
        "nuclear_substation_plate.jpg": (ART / "nuclear_substation_plate_1797712844847.jpg", 1.12, 0.84, 0.98),
        "cooling_towers_plate.jpg": (ART / "cooling_towers_plate_1797712845126.jpg", 1.12, 0.84, 0.98),
    }

    plate_sizes: dict[str, tuple[int, int]] = {}
    for name, (src, c, s, b) in plates.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing plate source: {src}")
        plate_sizes[name] = pregrade_plate_1080p(src, PUB_EP08 / name, contrast=c, saturation=s, brightness=b)

    cutouts: dict[str, Path] = {
        "liquid_rack_cutout.png": ART / "liquid_rack_chroma_1797712846715.jpg",
        "coldplate_copper_cutout.png": ART / "coldplate_copper_chroma_1797712892774.jpg",
        "server_fan_cutout.png": ART / "server_fan_chroma_1797712891370.jpg",
        "quick_disconnect_cutout.png": ART / "quick_disconnect_chroma_1797712890332.jpg",
        "immersion_tank_cutout.png": ART / "immersion_tank_chroma_1797712931297.jpg",
        "copper_busbar_cutout.png": ART / "copper_busbar_chroma_1797712930574.jpg",
        "flywheel_ups_cutout.png": ART / "flywheel_ups_chroma_1797712935712.jpg",
        "transformer_500kv_cutout.png": ART / "transformer_500kv_chroma_1797712929070.jpg",
    }

    cutout_sizes: dict[str, tuple[int, int]] = {}
    qa_tiles: list[Path] = []
    for name, src in cutouts.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing cutout source: {src}")
        qa_path = OUT / f"qa_{Path(name).stem}.jpg"
        cutout_sizes[name] = extract_chroma_cutout(src, PUB_EP08 / name, qa_path)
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
    qa_grid_path = OUT / "qa_ep08_cutouts_grid.jpg"
    grid.save(qa_grid_path, quality=92)

    blur_pairs = [
        ("desk_cleanroom_blueprint.jpg", "desk_cleanroom_blueprint_blur.jpg", 6.0),
        ("hot_aisle_thermal_plate.jpg", "hot_aisle_thermal_plate_blur.jpg", 6.5),
        ("nuclear_substation_plate.jpg", "nuclear_substation_plate_blur.jpg", 6.5),
    ]
    for src_name, dst_name, rad in blur_pairs:
        bake_blur(PUB_EP08 / src_name, PUB_EP08 / dst_name, rad)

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
