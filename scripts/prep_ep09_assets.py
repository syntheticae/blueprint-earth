"""Install Ep09 (Channel Tunnel) crisp Full-HD 1920x1080 pre-graded plates, spill-suppressed RGBA cutouts, QA grids & pre-baked blur BGs.

v7.3 Anti-Buriq Flagship Asset Standard:
  - EVERY photographic plate enforced at crisp native 1920x1080 (Lanczos crop/scale, JPEG quality=94, pre-graded — ZERO runtime CSS gradeFilter!).
  - Pre-bake static `*_blur.jpg` background plates (ZERO live CSS blur() during renders!).
  - Extract spill-suppressed RGBA PNG cutouts from flat #00FF00 chroma-green studio photos with 50/50 dark/cream QA sheet.
"""

from __future__ import annotations

import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

ART = Path(r"C:\Users\afa\.gemini\antigravity\brain\0bd138be-20a4-4999-a4ea-d8cf2e977421")
ROOT = Path(__file__).resolve().parent.parent
PUB_EP09 = ROOT / "public" / "media" / "ep09"
OUT = ROOT / "out" / "qa_ep09_cutouts"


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

    # Gentle 1px morphological erode + subtle AA blur to guarantee zero green halo fringe
    a_img = Image.fromarray(np.clip(alpha * 255.0, 0, 255).astype(np.uint8), mode="L")
    a_img = a_img.filter(ImageFilter.MinFilter(size=3)).filter(ImageFilter.GaussianBlur(radius=0.6))
    a_arr = np.array(a_img, dtype=np.uint8, copy=True)
    a_arr[a_arr < 20] = 0

    # Aggressive neutral spill suppression on brushed stainless/steel/concrete/ceramic edges
    spill_mask = green_excess > 4.0
    g_clean = np.where(spill_mask, np.minimum(g, max_rb + 2.0), g)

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
    PUB_EP09.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)

    plates: dict[str, tuple[Path, float, float, float]] = {
        "ep09_thumb_hero.jpg": (ART / "ep09_thumb_hero_1797724547805.jpg", 1.12, 0.88, 1.00),
        "empty_subsea_tunnel_bore.jpg": (ART / "empty_subsea_tunnel_bore_1797724541057.jpg", 1.10, 0.82, 0.96),
        "empty_dover_strait_sea.jpg": (ART / "empty_dover_strait_sea_jpg_1797724537703.jpg", 1.12, 0.82, 0.98),
        "empty_chalk_marl_cavern.jpg": (ART / "empty_chalk_marl_cavern_jpg_1797724544137.jpg", 1.12, 0.82, 0.96),
        "empty_service_tunnel_corridor.jpg": (ART / "empty_service_tunnel_corridor_1797724617639.jpg", 1.10, 0.82, 0.98),
        "desk_chunnel_blueprint.jpg": (ART / "desk_chunnel_blueprint_jpg_1797724621129.jpg", 1.08, 0.90, 0.96),
        "dover_cliffs_strait_plate.jpg": (ART / "dover_cliffs_strait_plate_jpg_1797724617268.jpg", 1.12, 0.84, 0.98),
        "tbm_breakthrough_chamber_plate.jpg": (ART / "tbm_breakthrough_chamber_plate_1797724638290.jpg", 1.12, 0.84, 0.98),
        "piston_relief_duct_plate.jpg": (ART / "piston_relief_duct_plate_1797724677220.jpg", 1.12, 0.84, 0.98),
        "cooling_chiller_plant_plate.jpg": (ART / "cooling_chiller_plant_plate_1797724676007.jpg", 1.12, 0.84, 0.98),
        "crossover_cavern_plate.jpg": (ART / "crossover_cavern_plate_v2_1797724707099.jpg", 1.12, 0.84, 0.98),
    }

    plate_sizes: dict[str, tuple[int, int]] = {}
    plate_paths: list[tuple[str, Path]] = []
    for name, (src, c, s, b) in plates.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing plate source: {src}")
        dst = PUB_EP09 / name
        plate_sizes[name] = pregrade_plate_1080p(src, dst, contrast=c, saturation=s, brightness=b)
        plate_paths.append((name, dst))

    # Build 4x3 plates QA contact sheet
    p_cols, p_rows = 4, 3
    ptw, pth = 480, 270
    p_grid = Image.new("RGB", (p_cols * ptw, p_rows * pth), (9, 13, 20))
    for i, (name, pp) in enumerate(plate_paths):
        im = Image.open(pp).convert("RGB").resize((ptw - 8, pth - 8), Image.Resampling.LANCZOS)
        r, c = divmod(i, p_cols)
        p_grid.paste(im, (c * ptw + 4, r * pth + 4))
    plates_grid_path = OUT / "qa_ep09_plates_grid.jpg"
    p_grid.save(plates_grid_path, quality=92)

    cutouts: dict[str, Path] = {
        "highspeed_train_cutout.png": ART / "highspeed_train_chroma_1797724681763.jpg",
        "tbm_cutterhead_cutout.png": ART / "tbm_cutterhead_chroma_1797724742642.jpg",
        "chalk_marl_core_cutout.png": ART / "chalk_marl_core_chroma_1797724746964.jpg",
        "concrete_keystone_ring_cutout.png": ART / "concrete_keystone_ring_chroma_v2_1797724768024.jpg",
        "blast_door_cutout.png": ART / "blast_door_chroma_1797724764860.jpg",
        "chilled_pipe_manifold_cutout.png": ART / "chilled_pipe_manifold_chroma_1797724780053.jpg",
        "catenary_pantograph_cutout.png": ART / "catenary_pantograph_chroma_1797724782596.jpg",
        "drainage_pump_cutout.png": ART / "drainage_pump_chroma_1797724781493.jpg",
    }

    cutout_sizes: dict[str, tuple[int, int]] = {}
    qa_tiles: list[Path] = []
    for name, src in cutouts.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing cutout source: {src}")
        qa_path = OUT / f"qa_{Path(name).stem}.jpg"
        cutout_sizes[name] = extract_chroma_cutout(src, PUB_EP09 / name, qa_path)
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
    qa_grid_path = OUT / "qa_ep09_cutouts_grid.jpg"
    grid.save(qa_grid_path, quality=92)

    blur_pairs = [
        ("desk_chunnel_blueprint.jpg", "desk_chunnel_blueprint_blur.jpg", 6.0),
        ("tbm_breakthrough_chamber_plate.jpg", "tbm_breakthrough_chamber_plate_blur.jpg", 6.5),
        ("cooling_chiller_plant_plate.jpg", "cooling_chiller_plant_plate_blur.jpg", 6.5),
    ]
    for src_name, dst_name, rad in blur_pairs:
        bake_blur(PUB_EP09 / src_name, PUB_EP09 / dst_name, rad)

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
