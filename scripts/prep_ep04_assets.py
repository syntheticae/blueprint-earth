"""Install Ep04 (Stealth Bombers) cinema plates, extract spill-suppressed RGBA cutouts, QA split grid & pre-baked blur BGs."""

from __future__ import annotations

import json
import shutil
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ART = Path(r"C:\Users\afa\.gemini\antigravity\brain\b109287b-f2ad-41b8-b2df-670567954959")
ROOT = Path(__file__).resolve().parent.parent
PUB_EP04 = ROOT / "public" / "media" / "ep04"
OUT = ROOT / "out" / "qa_ep04_cutouts"


def extract_chroma_cutout(src: Path, dst_png: Path, qa_jpg: Path, pad: int = 12) -> tuple[int, int]:
    im = Image.open(src).convert("RGB")
    arr = np.asarray(im, dtype=np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    max_rb = np.maximum(r, b)
    green_excess = g - max_rb

    # Smooth alpha matte across bright chroma green (#00FF00)
    alpha = np.clip((48.0 - green_excess) / 34.0, 0.0, 1.0)
    alpha[(g > 175) & (green_excess > 60)] = 0.0

    # Spill suppression: clamp green channel on semi-transparent / metallic edges
    spill_mask = green_excess > 5.0
    g_clean = np.where(spill_mask, np.minimum(g, max_rb + 3.0), g)

    # Soft feather 0.6px on alpha mask to prevent jagged edges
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
    im.save(dst, quality=88)


def main() -> None:
    PUB_EP04.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)

    plates = {
        "ep04_fullbleed_stealth_hero.jpg": ART / "ep04_fullbleed_stealth_hero_1797673119276.jpg",
        "night_runway_empty.jpg": ART / "night_runway_empty_1797673133565.jpg",
        "hangar_bay_empty.jpg": ART / "hangar_bay_empty_1797673143255.jpg",
        "empty_twilight_sky.jpg": ART / "empty_twilight_sky_1797673150769.jpg",
        "desk_blueprint_stealth.jpg": ART / "desk_blueprint_stealth_1797673169117.jpg",
        "stealth_radar_dome_night.jpg": ART / "stealth_radar_dome_night_1797673114130.jpg",
        "archival_yb49_desert.jpg": ART / "archival_yb49_desert_1797673150243.jpg",
        "cockpit_gold_canopy_macro.jpg": ART / "cockpit_gold_canopy_macro_1797673247282.jpg",
        "ram_hangar_maintenance.jpg": ART / "ram_hangar_maintenance_1797673274126.jpg",
        "b21_raider_hangar.jpg": ART / "b21_raider_hangar_1797673298579.jpg",
    }

    for name, src in plates.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing plate source: {src}")
        shutil.copy2(src, PUB_EP04 / name)

    cutouts = {
        "b2_bomber_cutout.png": ART / "b2_bomber_chroma_1797673114844.jpg",
        "f117_faceted_cutout.png": ART / "f117_faceted_chroma_1797673445696.jpg",
        "ram_honeycomb_cutout.png": ART / "ram_honeycomb_chroma_1797673466977.jpg",
        "sduct_turbine_cutout.png": ART / "sduct_turbine_chroma_1797673148695.jpg",
        "b2_dorsal_cutout.png": ART / "b2_dorsal_chroma_1797673113025.jpg",
        "avionics_fbw_cutout.png": ART / "avionics_fbw_chroma_1797673491027.jpg",
        "b21_raider_cutout.png": ART / "b21_raider_chroma_1797673136159.jpg",
    }

    sizes: dict[str, tuple[int, int]] = {}
    qa_tiles: list[Path] = []
    for name, src in cutouts.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing cutout source: {src}")
        qa_path = OUT / f"qa_{Path(name).stem}.jpg"
        sizes[name] = extract_chroma_cutout(src, PUB_EP04 / name, qa_path)
        qa_tiles.append(qa_path)

    # Build combined 4x2 QA contact sheet on 50/50 dark obsidian / warm cream splits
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
    qa_grid_path = OUT / "qa_ep04_cutouts_grid.jpg"
    grid.save(qa_grid_path, quality=92)

    # Pre-bake static blurred background plates (zero runtime CSS blur)
    blur_pairs = [
        ("desk_blueprint_stealth.jpg", "desk_blueprint_stealth_blur.jpg", 6.0),
        ("stealth_radar_dome_night.jpg", "stealth_radar_dome_blur.jpg", 6.5),
        ("ram_hangar_maintenance.jpg", "ram_hangar_blur.jpg", 6.5),
        ("b21_raider_hangar.jpg", "b21_raider_blur.jpg", 6.5),
    ]
    for src_name, dst_name, rad in blur_pairs:
        bake_blur(PUB_EP04 / src_name, PUB_EP04 / dst_name, rad)

    print(
        json.dumps(
            {
                "platesCopied": len(plates),
                "cutoutsExtracted": sizes,
                "blurPlates": [d for _, d, _ in blur_pairs],
                "qaGrid": str(qa_grid_path),
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
