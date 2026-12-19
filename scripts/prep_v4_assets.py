"""Install v4 Ep01 Ch02-Ch06 plates, extract spill-suppressed RGBA cutouts, and pre-bake blurred BGs (v4 speed upgrade)."""

from __future__ import annotations

import shutil
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

ART = Path(r"C:\Users\afa\.gemini\antigravity\brain\c9108eea-a045-4abe-b25b-398a3f42a589")
ROOT = Path(__file__).resolve().parent.parent
PUB_V3 = ROOT / "public" / "media" / "ep01_v3"
PUB_V4 = ROOT / "public" / "media" / "ep01_v4"
PUB_V1 = ROOT / "public" / "media" / "ep01"
OUT = ROOT / "out"


def extract_chroma_cutout(src: Path, dst_png: Path, qa_jpg: Path, pad: int = 10) -> tuple[int, int]:
    im = Image.open(src).convert("RGB")
    arr = np.asarray(im, dtype=np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    max_rb = np.maximum(r, b)
    green_excess = g - max_rb

    # Smooth alpha matte across bright chroma green (#00FF00)
    alpha = np.clip((48.0 - green_excess) / 34.0, 0.0, 1.0)
    # Force pure bright green pixels fully transparent
    alpha[(g > 180) & (green_excess > 65)] = 0.0

    # Spill suppression: clamp green channel on semi-transparent / metallic edges
    spill_mask = green_excess > 8.0
    g_clean = np.where(spill_mask, np.minimum(g, max_rb + 6.0), g)

    # Soft feather 0.8px on alpha mask to prevent jagged edges
    alpha_im = Image.fromarray((alpha * 255.0).astype(np.uint8), mode="L").filter(
        ImageFilter.GaussianBlur(radius=0.6)
    )
    a_arr = np.array(alpha_im, dtype=np.uint8, copy=True)
    a_arr[a_arr < 14] = 0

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


def bake_blur(src: Path, dst: Path, radius: float = 7.0) -> None:
    dst.parent.mkdir(parents=True, exist_ok=True)
    im = Image.open(src).convert("RGB").filter(ImageFilter.GaussianBlur(radius=radius))
    im.save(dst, quality=88)


def main() -> None:
    PUB_V4.mkdir(parents=True, exist_ok=True)

    plates = {
        "ch02_sonar_bathymetry.jpg": ART / "ch02_sonar_bathymetry_1797638103192.jpg",
        "ch03_silica_glass_fiber.jpg": ART / "ch03_silica_glass_fiber_1797638104635.jpg",
        "ch03_double_armored_cable.jpg": ART / "ch03_double_armored_cable_1797638100028.jpg",
        "ch04_power_feed_station.jpg": ART / "ch04_power_feed_station_v2_1797638164221.jpg",
        "ch05_anchor_drag_seabed.jpg": ART / "ch05_anchor_drag_seabed_1797638152610.jpg",
        "ch05_subsea_landslide.jpg": ART / "ch05_subsea_landslide_1797638158917.jpg",
        "ch06_ship_cleanroom_splice.jpg": ART / "ch06_ship_cleanroom_splice_1797638153803.jpg",
        "ch06_hyperscale_corridor.jpg": ART / "ch06_hyperscale_corridor_1797638204387.jpg",
    }
    for name, src in plates.items():
        shutil.copy2(src, PUB_V4 / name)
        print("COPIED:", name)

    rep_sz = extract_chroma_cutout(
        ART / "ch04_repeater_cutout_chroma_1797638106423.jpg",
        PUB_V4 / "repeater_cutout.png",
        OUT / "qa_repeater_cutout.jpg",
    )
    grap_sz = extract_chroma_cutout(
        ART / "ch06_grapnel_cutout_chroma_1797638191489.jpg",
        PUB_V4 / "grapnel_cutout.png",
        OUT / "qa_grapnel_cutout.jpg",
    )
    print("CUTOUTS:", {"repeater": rep_sz, "grapnel": grap_sz})

    # Pre-bake static blurred backgrounds (v4 zero-live-CSS-blur speedup!)
    bake_blur(PUB_V3 / "desk_blueprint_cable.jpg", PUB_V3 / "desk_blueprint_cable_blur.jpg", 6.0)
    bake_blur(PUB_V1 / "shot05_financial_datacenter.jpg", PUB_V4 / "shot05_vault_blur.jpg", 6.5)
    bake_blur(PUB_V4 / "ch04_power_feed_station.jpg", PUB_V4 / "ch04_power_feed_blur.jpg", 6.5)
    bake_blur(PUB_V4 / "ch05_anchor_drag_seabed.jpg", PUB_V4 / "ch05_anchor_blur.jpg", 6.5)
    bake_blur(PUB_V4 / "ch06_hyperscale_corridor.jpg", PUB_V4 / "ch06_hyperscale_blur.jpg", 6.5)
    print("PRE-BAKED BLUR PLATES READY")


if __name__ == "__main__":
    main()
