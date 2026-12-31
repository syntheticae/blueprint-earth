"""Install Ep03 (ASML EUV) cinema plates, extract spill-suppressed RGBA cutouts, QA split grid & pre-baked blur BGs."""

from __future__ import annotations

import json
import shutil
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ART = Path(r"C:\Users\afa\.gemini\antigravity\brain\bea9a394-e4b9-4fd8-8c0d-1527e4d1c6b6")
ROOT = Path(__file__).resolve().parent.parent
PUB_EP03 = ROOT / "public" / "media" / "ep03"
OUT = ROOT / "out" / "qa_ep03_cutouts"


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
    spill_mask = green_excess > 6.0
    g_clean = np.where(spill_mask, np.minimum(g, max_rb + 4.0), g)

    # Soft feather 0.6px on alpha mask to prevent jagged edges
    alpha_im = Image.fromarray((alpha * 255.0).astype(np.uint8), mode="L").filter(
        ImageFilter.GaussianBlur(radius=0.6)
    )
    a_arr = np.array(alpha_im, dtype=np.uint8, copy=True)
    a_arr[a_arr < 16] = 0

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
    PUB_EP03.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)

    plates = {
        "euv_cleanroom_closed.jpg": ART / "euv_cleanroom_closed_1797655157704.jpg",
        "euv_internal_xray_blueprint.jpg": ART / "euv_internal_xray_blueprint_1797655220966.jpg",
        "cleanroom_corridor_empty.jpg": ART / "cleanroom_corridor_empty_1797655167400.jpg",
        "vacuum_chamber_dark_empty.jpg": ART / "vacuum_chamber_dark_empty_1797655176434.jpg",
        "desk_blueprint_euv.jpg": ART / "desk_blueprint_euv_1797655253028.jpg",
        "silicon_wafer_macro.jpg": ART / "silicon_wafer_macro_1797655158522.jpg",
        "tin_plasma_chamber.jpg": ART / "tin_plasma_chamber_1797655170363.jpg",
        "zeiss_mirror_cleanroom.jpg": ART / "zeiss_mirror_cleanroom_1797655181801.jpg",
        "cargo_747_tarmac_night.jpg": ART / "cargo_747_tarmac_night_1797655196311.jpg",
        "empty_night_sky_clouds.jpg": ART / "empty_night_sky_clouds_1797655211728.jpg",
        "high_na_cleanroom_bay.jpg": ART / "high_na_cleanroom_bay_1797655230658.jpg",
    }

    for name, src in plates.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing plate source: {src}")
        shutil.copy2(src, PUB_EP03 / name)

    cutouts = {
        "euv_scanner_cutout.png": ART / "euv_scanner_chroma_1797655150683.jpg",
        "silicon_wafer_cutout.png": ART / "silicon_wafer_chroma_1797655165717.jpg",
        "photomask_reticle_cutout.png": ART / "photomask_reticle_chroma_1797655177514.jpg",
        "co2_laser_source_cutout.png": ART / "co2_laser_source_chroma_1797655191099.jpg",
        "zeiss_bragg_mirror_cutout.png": ART / "zeiss_bragg_mirror_chroma_1797655152518.jpg",
        "wafer_stage_cutout.png": ART / "wafer_stage_chroma_1797655169258.jpg",
        "cargo_747_cutout.png": ART / "cargo_747_chroma_1797655187539.jpg",
        "high_na_optics_cutout.png": ART / "high_na_optics_chroma_1797655200667.jpg",
    }

    sizes: dict[str, tuple[int, int]] = {}
    qa_tiles: list[Path] = []
    for name, src in cutouts.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing cutout source: {src}")
        qa_path = OUT / f"qa_{Path(name).stem}.jpg"
        sizes[name] = extract_chroma_cutout(src, PUB_EP03 / name, qa_path)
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
    qa_grid_path = OUT / "qa_ep03_cutouts_grid.jpg"
    grid.save(qa_grid_path, quality=92)

    # Pre-bake static blurred background plates (v5 zero-live-CSS-blur standard)
    blur_pairs = [
        ("desk_blueprint_euv.jpg", "desk_blueprint_euv_blur.jpg", 6.0),
        ("silicon_wafer_macro.jpg", "silicon_wafer_blur.jpg", 6.5),
        ("cargo_747_tarmac_night.jpg", "cargo_747_blur.jpg", 6.5),
        ("high_na_cleanroom_bay.jpg", "high_na_blur.jpg", 6.5),
    ]
    for src_name, dst_name, rad in blur_pairs:
        bake_blur(PUB_EP03 / src_name, PUB_EP03 / dst_name, rad)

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
