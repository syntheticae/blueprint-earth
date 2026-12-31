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


def white_studio_to_rgba(
    src_path: Path,
    dst_path: Path,
    edge_thresh: float = 208.0,
    edge_sat_max: float = 18.0,
    interior_thresh: float = 228.0,
    interior_sat_max: float = 14.0,
    min_hole_area: int = 350,
    padding: int = 18,
    max_dim: int | None = 1024,
) -> dict:
    """Convert an opaque white-studio product render (e.g. Nano Banana JPG) into a de-haloed RGBA PNG.

    Uses exterior flood-fill (removes soft studio drop-shadows cleanly) plus large-area neutral-white
    interior pocket clearing (clears cutouts inside trusses/ring pontoons without eating tiny metallic
    specular highlights).
    """
    from collections import deque

    im = Image.open(src_path).convert("RGB")
    arr = np.asarray(im, dtype=np.float32)
    h, w = arr.shape[:2]
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    mn = np.minimum(np.minimum(r, g), b)
    mx = np.maximum(np.maximum(r, g), b)
    sat = mx - mn

    # 1. Exterior BFS flood fill (catches pure white + subtle grey studio floor shadow)
    ext_cand = (mn >= edge_thresh) & (sat <= edge_sat_max)
    bg = np.zeros((h, w), dtype=bool)
    q: deque[tuple[int, int]] = deque()
    for x in range(w):
        if ext_cand[0, x]:
            bg[0, x] = True
            q.append((0, x))
        if ext_cand[h - 1, x]:
            bg[h - 1, x] = True
            q.append((h - 1, x))
    for y in range(h):
        if ext_cand[y, 0] and not bg[y, 0]:
            bg[y, 0] = True
            q.append((y, 0))
        if ext_cand[y, w - 1] and not bg[y, w - 1]:
            bg[y, w - 1] = True
            q.append((y, w - 1))
    while q:
        y, x = q.popleft()
        for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= ny < h and 0 <= nx < w and not bg[ny, nx] and ext_cand[ny, nx]:
                bg[ny, nx] = True
                q.append((ny, nx))

    # 2. Clear enclosed large neutral-white studio pockets (preserve tiny metallic specular glints < min_hole_area)
    int_cand = (mn >= interior_thresh) & (sat <= interior_sat_max) & (~bg)
    visited = np.zeros((h, w), dtype=bool)
    ys_i, xs_i = np.where(int_cand)
    for sy, sx in zip(ys_i.tolist(), xs_i.tolist()):
        if visited[sy, sx]:
            continue
        comp: list[tuple[int, int]] = []
        cq: deque[tuple[int, int]] = deque([(sy, sx)])
        visited[sy, sx] = True
        while cq:
            cy, cx = cq.popleft()
            comp.append((cy, cx))
            for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
                if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and int_cand[ny, nx]:
                    visited[ny, nx] = True
                    cq.append((ny, nx))
        if len(comp) >= min_hole_area:
            for cy, cx in comp:
                bg[cy, cx] = True

    # 3. 1px fringe erosion + soft anti-aliased edge + white-halo un-premultiplication
    a_im = Image.fromarray(np.where(bg, 0, 255).astype(np.uint8), mode="L")
    a_im = a_im.filter(ImageFilter.MinFilter(size=3)).filter(ImageFilter.GaussianBlur(radius=0.7))
    a_arr = np.clip((np.asarray(a_im, dtype=np.float32) / 255.0 - 0.12) / 0.84, 0.0, 1.0)

    edge = (a_arr > 0.04) & (a_arr < 0.98)
    out_rgb = arr.copy()
    for c in range(3):
        ch = out_rgb[:, :, c]
        unmul = (ch - (1.0 - a_arr) * 255.0) / np.maximum(a_arr, 0.15)
        out_rgb[:, :, c] = np.where(edge, np.clip(unmul, 0, 255), ch)

    rgba = np.dstack([out_rgb, np.clip(a_arr * 255.0, 0, 255)]).astype(np.uint8)
    ys, xs = np.where(rgba[:, :, 3] > 20)
    if len(xs) > 0 and len(ys) > 0:
        x0 = max(0, int(xs.min()) - padding)
        y0 = max(0, int(ys.min()) - padding)
        x1 = min(w, int(xs.max()) + padding + 1)
        y1 = min(h, int(ys.max()) + padding + 1)
        rgba = rgba[y0:y1, x0:x1]
    out_im = Image.fromarray(rgba, mode="RGBA")
    if max_dim and max(out_im.size) > max_dim:
        out_im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
    dst_path.parent.mkdir(parents=True, exist_ok=True)
    out_im.save(dst_path, optimize=True)
    pct_trans = round(float((np.asarray(out_im)[:, :, 3] < 20).mean() * 100.0), 1)
    return {
        "dst": str(dst_path),
        "size": list(out_im.size),
        "bytes": dst_path.stat().st_size,
        "mode": "white-studio-auto-rgba",
        "transparentPct": pct_trans,
    }


def transparent_rgba_crop(
    src_path: Path,
    dst_path: Path,
    alpha_threshold: int = 16,
    padding: int = 18,
    max_dim: int | None = 1024,
) -> dict:
    """Fast-path tight alpha crop & sizing for native RGBA PNG cutouts, with automatic white-studio extraction."""
    im = Image.open(src_path).convert("RGBA")
    arr = np.asarray(im, dtype=np.uint8)
    # Guard: if caller passed an opaque JPG/PNG with white studio corners, auto-key to clean RGBA!
    if int(arr[:, :, 3].min()) >= 250:
        corners = [arr[0, 0, :3], arr[0, -1, :3], arr[-1, 0, :3], arr[-1, -1, :3]]
        white_corners = sum(1 for c in corners if int(c.min()) >= 225 and int(c.max()) - int(c.min()) <= 20)
        if white_corners >= 3:
            return white_studio_to_rgba(src_path, dst_path, padding=padding, max_dim=max_dim)
    ys, xs = np.where(arr[:, :, 3] > alpha_threshold)
    if len(xs) > 0 and len(ys) > 0:
        h, w = arr.shape[:2]
        x0 = max(0, int(xs.min()) - padding)
        y0 = max(0, int(ys.min()) - padding)
        x1 = min(w, int(xs.max()) + padding + 1)
        y1 = min(h, int(ys.max()) + padding + 1)
        arr = arr[y0:y1, x0:x1]
    out_im = Image.fromarray(arr, mode="RGBA")
    if max_dim and max(out_im.size) > max_dim:
        out_im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
    dst_path.parent.mkdir(parents=True, exist_ok=True)
    out_im.save(dst_path, optimize=True)
    pct_trans = round(float((np.asarray(out_im)[:, :, 3] < 20).mean() * 100.0), 1)
    return {
        "dst": str(dst_path),
        "size": list(out_im.size),
        "bytes": dst_path.stat().st_size,
        "mode": "transparent-alpha",
        "transparentPct": pct_trans,
    }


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
    # Usage: py scripts/prep_v3_cutouts.py [--transparent-alpha] src1 dst1 qa1 [src2 dst2 qa2 ...]
    raw_args = sys.argv[1:]
    transparent_mode = "--transparent-alpha" in raw_args
    args = [a for a in raw_args if a != "--transparent-alpha"]
    for i in range(0, len(args), 3):
        s, d, q = Path(args[i]), Path(args[i + 1]), Path(args[i + 2])
        info = transparent_rgba_crop(s, d) if transparent_mode else chroma_green_to_rgba(s, d)
        build_qa_preview(d, q)
        print(info)
