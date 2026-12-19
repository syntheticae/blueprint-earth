"""Spill-suppressed chroma-key & tight-bbox RGBA PNG cutout extractor for Blueprint Earth v3."""
from __future__ import annotations

import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter


def chroma_green_to_rgba(
    src_path: Path,
    dst_path: Path,
    green_dominance_lo: float = 28.0,
    green_dominance_hi: float = 78.0,
    min_green: float = 95.0,
    erode_px: int = 1,
    padding: int = 18,
) -> dict:
    """Convert a bright chroma-green studio photo into a razor-sharp RGBA PNG with spill suppression."""
    im = Image.open(src_path).convert("RGB")
    arr = np.asarray(im, dtype=np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    max_rb = np.maximum(r, b)
    # Chroma-green dominance score: how strongly G exceeds max(R, B)
    g_dom = g - max_rb

    # Smooth alpha ramp (0 = pure green bg, 1 = solid foreground subject)
    is_green_region = (g >= min_green) & (g_dom > green_dominance_lo)
    bg_weight = np.clip((g_dom - green_dominance_lo) / max(1.0, green_dominance_hi - green_dominance_lo), 0.0, 1.0)
    alpha = np.where(is_green_region, 1.0 - bg_weight, 1.0)

    # Gentle morphological clean on alpha to eliminate 1px green halo fringe
    a_img = Image.fromarray(np.clip(alpha * 255.0, 0, 255).astype(np.uint8), mode="L")
    if erode_px > 0:
        a_img = a_img.filter(ImageFilter.MinFilter(size=3))
    a_img = a_img.filter(ImageFilter.GaussianBlur(radius=0.6))
    alpha_clean = np.asarray(a_img, dtype=np.float32) / 255.0
    # Crisp up core opaque pixels while keeping soft anti-aliased 1px edge
    alpha_clean = np.clip((alpha_clean - 0.08) / 0.88, 0.0, 1.0)

    # Neutral spill suppression: clamp green channel <= max(R, B) on semi-transparent / rim pixels
    spill_mask = g > max_rb
    g_despilled = np.where(spill_mask & (alpha_clean < 0.995), max_rb, g)
    # Even on opaque edge pixels with subtle green bounce, dampen excess green > max_rb + 18
    g_despilled = np.where(g_despilled > max_rb + 16.0, max_rb + (g_despilled - max_rb - 16.0) * 0.25, g_despilled)

    rgba = np.dstack([
        np.clip(r, 0, 255),
        np.clip(g_despilled, 0, 255),
        np.clip(b, 0, 255),
        np.clip(alpha_clean * 255.0, 0, 255),
    ]).astype(np.uint8)

    # Auto-crop tightly around opaque subject + clean padding
    ys, xs = np.where(rgba[:, :, 3] > 16)
    if len(xs) > 0 and len(ys) > 0:
        h, w = rgba.shape[:2]
        x0 = max(0, int(xs.min()) - padding)
        y0 = max(0, int(ys.min()) - padding)
        x1 = min(w, int(xs.max()) + padding + 1)
        y1 = min(h, int(ys.max()) + padding + 1)
        rgba = rgba[y0:y1, x0:x1]

    dst_path.parent.mkdir(parents=True, exist_ok=True)
    out_im = Image.fromarray(rgba, mode="RGBA")
    out_im.save(dst_path, optimize=True)
    return {"dst": str(dst_path), "size": list(out_im.size), "bytes": dst_path.stat().st_size}


def build_qa_preview(rgba_png: Path, qa_jpg: Path) -> None:
    """Composite transparent cutout over a dark/warm split backdrop to visually verify zero green fringe."""
    fg = Image.open(rgba_png).convert("RGBA")
    w, h = fg.size
    bg = Image.new("RGBA", (w + 80, h + 80), (14, 18, 28, 255))
    # Right half warm archival cream so we inspect alpha on BOTH dark AND light worlds!
    cream = Image.new("RGBA", ((w + 80) // 2, h + 80), (242, 237, 228, 255))
    bg.paste(cream, ((w + 80) // 2, 0))
    bg.alpha_composite(fg, (40, 40))
    qa_jpg.parent.mkdir(parents=True, exist_ok=True)
    bg.convert("RGB").save(qa_jpg, quality=92)


if __name__ == "__main__":
    # Usage: py scripts/prep_v3_cutouts.py src1 dst1 qa1 [src2 dst2 qa2 ...]
    args = sys.argv[1:]
    for i in range(0, len(args), 3):
        s, d, q = Path(args[i]), Path(args[i + 1]), Path(args[i + 2])
        info = chroma_green_to_rgba(s, d)
        build_qa_preview(d, q)
        print(info)
