"""Install Ep05 (Pulsed Magnetic Fusion) pre-graded cinema plates, spill-suppressed RGBA cutouts, QA split grid & pre-baked blur BGs.

v6 Hybrid Cinema Asset Standard:
  - Pre-bake editorial contrast/saturation directly into plates (ZERO runtime CSS gradeFilter!).
  - Pre-bake static `*_blur.jpg` background plates (ZERO live CSS blur() during renders!).
  - Extract spill-suppressed RGBA PNG cutouts from flat #00FF00 chroma-green studio photos with 50/50 dark/cream QA sheet.
"""

from __future__ import annotations

import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

ART = Path(r"C:\Users\afa\.gemini\antigravity\brain\65674b55-f9c6-40d3-9372-d6365325d414")
ROOT = Path(__file__).resolve().parent.parent
PUB_EP05 = ROOT / "public" / "media" / "ep05"
OUT = ROOT / "out" / "qa_ep05_cutouts"


def pregrade_plate(
    src: Path,
    dst: Path,
    contrast: float = 1.10,
    saturation: float = 0.78,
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
    preserve_fine_wires: bool = False,
) -> tuple[int, int]:
    im = Image.open(src).convert("RGB")
    arr = np.asarray(im, dtype=np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    max_rb = np.maximum(r, b)
    green_excess = g - max_rb

    if preserve_fine_wires:
        # Preserve sub-pixel metallic silver wires against pure #00FF00 background
        dist_pure_green = np.sqrt(r * r + (255.0 - g) * (255.0 - g) + b * b)
        alpha = np.clip((dist_pure_green - 22.0) / 56.0, 0.0, 1.0)
        alpha[(g > 235) & (r < 24) & (b < 24)] = 0.0
        # Strong neutral metallic spill removal on thin silver filaments
        g_clean = np.where(green_excess > 2.0, np.minimum(g, max_rb + 1.0), g)
        # Boost faint filament contrast slightly so hair-thin wires read crisply on dark obsidian
        lum = 0.33 * (r + g_clean + b)
        wire_boost = (alpha > 0.12) & (alpha < 0.92)
        r = np.where(wire_boost, np.clip(lum * 1.18 + 26.0, 0, 255), r)
        g_clean = np.where(wire_boost, np.clip(lum * 1.18 + 26.0, 0, 255), g_clean)
        b = np.where(wire_boost, np.clip(lum * 1.18 + 26.0, 0, 255), b)
        a_arr = np.clip(alpha * 255.0, 0, 255).astype(np.uint8)
        a_arr[a_arr < 14] = 0
    else:
        # Smooth alpha matte across bright chroma green (#00FF00)
        alpha = np.clip((46.0 - green_excess) / 34.0, 0.0, 1.0)
        alpha[(g > 170) & (green_excess > 58)] = 0.0

        # Spill suppression on metallic edges so zero green fringe leaks on obsidian or cream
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
    PUB_EP05.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)

    plates: dict[str, tuple[Path, float, float, float]] = {
        # filename: (src_path, contrast, saturation, brightness)
        "ep05_thumb_hero.jpg": (ART / "ep05_thumb_hero_1797673216516.jpg", 1.12, 0.88, 1.00),
        "z_machine_highbay_wide.jpg": (ART / "z_machine_highbay_wide_1797673130999.jpg", 1.12, 0.72, 0.96),
        "vacuum_chamber_empty.jpg": (ART / "vacuum_chamber_empty_1797673146536.jpg", 1.12, 0.74, 0.96),
        "desert_highbay_empty.jpg": (ART / "desert_highbay_empty_1797673161513.jpg", 1.12, 0.72, 0.95),
        "plasma_pinch_core_macro.jpg": (ART / "plasma_pinch_core_macro_1797673112328.jpg", 1.14, 0.86, 0.98),
        "capacitor_bank_oil_tank.jpg": (ART / "capacitor_bank_oil_tank_1797673132370.jpg", 1.12, 0.76, 0.96),
        "tokamak_giant_hall.jpg": (ART / "tokamak_giant_hall_1797673275300.jpg", 1.12, 0.72, 0.96),
        "desk_blueprint_fusion.jpg": (ART / "desk_blueprint_fusion_1797673162015.jpg", 1.08, 0.92, 0.98),
    }

    plate_sizes: dict[str, tuple[int, int]] = {}
    for name, (src, c, s, b) in plates.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing plate source: {src}")
        plate_sizes[name] = pregrade_plate(src, PUB_EP05 / name, contrast=c, saturation=s, brightness=b)

    cutouts: dict[str, Path] = {
        "liner_target_cutout.png": ART / "liner_target_chroma_1797673116105.jpg",
        "wire_array_cutout.png": ART / "wire_array_chroma_1797673131928.jpg",
        "marx_capacitor_cutout.png": ART / "marx_capacitor_chroma_1797673292576.jpg",
        "laser_switch_cutout.png": ART / "laser_switch_chroma_1797673309041.jpg",
        "mitl_disc_cutout.png": ART / "mitl_disc_chroma_1797673161825.jpg",
        "helmholtz_coil_cutout.png": ART / "helmholtz_coil_chroma_1797673124614.jpg",
        "vaporized_debris_cutout.png": ART / "vaporized_debris_chroma_1797673184139.jpg",
        "solidstate_brick_cutout.png": ART / "solidstate_brick_chroma_1797673200938.jpg",
    }

    cutout_sizes: dict[str, tuple[int, int]] = {}
    qa_tiles: list[Path] = []
    for name, src in cutouts.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing cutout source: {src}")
        qa_path = OUT / f"qa_{Path(name).stem}.jpg"
        cutout_sizes[name] = extract_chroma_cutout(
            src,
            PUB_EP05 / name,
            qa_path,
            preserve_fine_wires=(name == "wire_array_cutout.png"),
        )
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
    qa_grid_path = OUT / "qa_ep05_cutouts_grid.jpg"
    grid.save(qa_grid_path, quality=92)

    # Pre-baked static blurred background plates (zero runtime CSS blur)
    blur_pairs = [
        ("desk_blueprint_fusion.jpg", "desk_blueprint_fusion_blur.jpg", 6.0),
        ("z_machine_highbay_wide.jpg", "z_machine_highbay_blur.jpg", 6.5),
        ("capacitor_bank_oil_tank.jpg", "capacitor_bank_oil_blur.jpg", 6.5),
        ("tokamak_giant_hall.jpg", "tokamak_giant_hall_blur.jpg", 6.5),
    ]
    for src_name, dst_name, rad in blur_pairs:
        bake_blur(PUB_EP05 / src_name, PUB_EP05 / dst_name, rad)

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
