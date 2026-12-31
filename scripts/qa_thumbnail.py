#!/usr/bin/env python3
"""Blueprint Earth v12.2 — Direct Nano Banana Thumbnail Normalizer & QA Gate.

Normalizes any generated image to exact 1280x720 PNG, generates 320x180 & 160x90
mobile feed previews plus a 140x44 bottom-right YouTube timestamp safe-zone overlay,
and optionally installs atomically to:
  Final/Episode XX/EpXX_Thumbnail_A_EditorialCollage.png

Usage:
  py scripts/qa_thumbnail.py --episode ep21 --src path/to/gen.png --label OptA
  py scripts/qa_thumbnail.py --episode ep21 --src path/to/winner.png --install
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Any

import numpy as np
from PIL import Image, ImageDraw

ROOT_DIR = Path(__file__).resolve().parent.parent
TITLE_PY = ROOT_DIR / ".agents" / "skills" / "blueprint-earth-pipeline" / "scripts" / "title.py"
TARGET_W, TARGET_H = 1280, 720


def draw_dashed_rect(
    draw: ImageDraw.ImageDraw,
    box: tuple[int, int, int, int],
    color: tuple[int, int, int, int],
    width: int = 3,
    dash: int = 10,
    gap: int = 6,
) -> None:
    x0, y0, x1, y1 = box
    step = dash + gap
    for x in range(x0, x1, step):
        draw.line([(x, y0), (min(x + dash, x1), y0)], fill=color, width=width)
        draw.line([(x, y1), (min(x + dash, x1), y1)], fill=color, width=width)
    for y in range(y0, y1, step):
        draw.line([(x0, y), (x0, min(y + dash, y1))], fill=color, width=width)
        draw.line([(x1, y), (x1, min(y + dash, y1))], fill=color, width=width)


def normalize_16x9(src: Path) -> Image.Image:
    im = Image.open(src).convert("RGB")
    w, h = im.size
    target_ratio = TARGET_W / TARGET_H
    cur_ratio = w / h
    if abs(cur_ratio - target_ratio) > 0.01:
        if cur_ratio > target_ratio:
            new_w = round(h * target_ratio)
            left = (w - new_w) // 2
            im = im.crop((left, 0, left + new_w, h))
        else:
            new_h = round(w / target_ratio)
            top = (h - new_h) // 2
            im = im.crop((0, top, w, top + new_h))
    if im.size != (TARGET_W, TARGET_H):
        im = im.resize((TARGET_W, TARGET_H), Image.Resampling.LANCZOS)
    return im


def check_title_thumb_pair(title: str, thumb: str) -> dict[str, Any]:
    """Run title.py --json to enforce <= 58 chars, <= 3 thumb words, and 0% overlap."""
    t_clean = (title or "").strip()
    th_clean = (thumb or "").strip()
    if not t_clean:
        return {"checked": False, "pass": True, "errors": [], "warnings": []}
    errors: list[str] = []
    warnings: list[str] = []
    raw_report: dict[str, Any] = {}
    if TITLE_PY.exists():
        cmd = [sys.executable, str(TITLE_PY), "--json", "--title", t_clean]
        if th_clean:
            cmd.extend(["--thumb", th_clean])
        proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
        txt = (proc.stdout or "").strip()
        if txt.startswith("["):
            try:
                rows = json.loads(txt)
                if rows and isinstance(rows[0], dict):
                    raw_report = rows[0]
            except Exception:
                raw_report = {}
    if len(t_clean) > 58:
        errors.append(f"Title length {len(t_clean)} > 58 char Blueprint Earth cap")
    th_words = re.findall(r"[A-Za-z0-9']+", th_clean)
    if th_clean and len(th_words) > 3:
        errors.append(f"Thumbnail copy '{th_clean}' has {len(th_words)} words (> 3 word cap)")
    for kind, msg in (raw_report.get("issues") or []):
        if kind == "duplicate":
            errors.append(f"Title/thumb overlap violation: {msg}")
        elif kind in ("length", "thumb-length"):
            errors.append(f"Packaging violation ({kind}): {msg}")
        else:
            warnings.append(f"{kind}: {msg}")
    return {
        "checked": True,
        "pass": len(errors) == 0,
        "title": t_clean,
        "thumb": th_clean,
        "score": raw_report.get("score"),
        "errors": errors,
        "warnings": warnings,
    }


def analyze_thumbnail_image(im: Image.Image) -> dict[str, Any]:
    """<0.3s deterministic PIL/NumPy preflight checks for safe-zone clutter & Channel Firewall/sci-fi neon slop."""
    rgb = np.asarray(im.convert("RGB"), dtype=np.float32)
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    total_px = float(max(1, r.size))

    # 1. Bottom-right 140x44 YouTube duration pill Sobel edge density
    gray = 0.2126 * r + 0.7152 * g + 0.0722 * b
    crop = gray[676:720, 1140:1280]
    if crop.shape[0] >= 3 and crop.shape[1] >= 3:
        gx = (
            -crop[:-2, :-2] + crop[:-2, 2:]
            - 2.0 * crop[1:-1, :-2] + 2.0 * crop[1:-1, 2:]
            - crop[2:, :-2] + crop[2:, 2:]
        ) / 4.0
        gy = (
            -crop[:-2, :-2] - 2.0 * crop[:-2, 1:-1] - crop[:-2, 2:]
            + crop[2:, :-2] + 2.0 * crop[2:, 1:-1] + crop[2:, 2:]
        ) / 4.0
        mag = np.hypot(gx, gy)
        safe_edge_ratio = float(np.mean(mag > 28.0))
        safe_mean_grad = float(np.mean(mag))
    else:
        safe_edge_ratio = 0.0
        safe_mean_grad = 0.0
    safe_zone_busy = (safe_edge_ratio > 0.14) or (safe_mean_grad > 22.0)

    # 2. NBE cream-ledger paper firewall (>35% bright warm off-white pixels)
    cmax = np.maximum(np.maximum(r, g), b)
    cmin = np.minimum(np.minimum(r, g), b)
    chroma = cmax - cmin
    cream_mask = (r > 235.0) & (g > 230.0) & (b > 215.0) & (chroma < 35.0)
    cream_ratio = float(np.sum(cream_mask)) / total_px

    # 3. Flat navy blueprint firewall (>45% cyanotype/navy pixels)
    navy_mask = (b > r * 1.40) & (b > g * 1.12) & (b > 55.0) & (r < 95.0)
    navy_ratio = float(np.sum(navy_mask)) / total_px

    # 4. Bright neon-cyan / neon-magenta laser slop (>2.5% saturated neon glow pixels)
    v = cmax / 255.0
    s = np.where(cmax > 1e-6, chroma / np.maximum(cmax, 1e-6), 0.0)
    hue = np.zeros_like(cmax)
    nz = chroma > 1e-6
    r_dom = nz & (cmax == r)
    g_dom = nz & (cmax == g)
    b_dom = nz & (cmax == b)
    hue = np.where(r_dom, (60.0 * ((g - b) / np.maximum(chroma, 1e-6))) % 360.0, hue)
    hue = np.where(g_dom, (60.0 * ((b - r) / np.maximum(chroma, 1e-6)) + 120.0) % 360.0, hue)
    hue = np.where(b_dom, (60.0 * ((r - g) / np.maximum(chroma, 1e-6)) + 240.0) % 360.0, hue)
    neon_mask = (s > 0.78) & (v > 0.82) & (((hue >= 175.0) & (hue <= 205.0)) | ((hue >= 295.0) & (hue <= 335.0)))
    neon_ratio = float(np.sum(neon_mask)) / total_px

    warnings: list[str] = []
    if safe_zone_busy:
        warnings.append(
            f"Bottom-right 140x44 safe-zone looks cluttered (edgeRatio={safe_edge_ratio*100:.1f}%, meanGrad={safe_mean_grad:.1f}) — verify YouTube duration pill clearance"
        )
    if cream_ratio > 0.35:
        warnings.append(
            f"NBE Channel Firewall warning: cream/off-white paper area {cream_ratio*100:.1f}% > 35% cap"
        )
    if navy_ratio > 0.45:
        warnings.append(
            f"Blueprint Thumbnail Firewall warning: flat navy-blue area {navy_ratio*100:.1f}% > 45% cap (use real documentary photography)"
        )
    if neon_ratio > 0.025:
        warnings.append(
            f"Sci-Fi Neon Laser warning: bright neon-cyan/magenta pixels {neon_ratio*100:.2f}% > 2.5% (replace glowing beams with physical hardware materiality)"
        )

    return {
        "safeZoneBusy": safe_zone_busy,
        "safeZoneEdgeRatio": round(safe_edge_ratio, 4),
        "safeZoneMeanGrad": round(safe_mean_grad, 2),
        "creamPaperRatio": round(cream_ratio, 4),
        "navyBlueprintRatio": round(navy_ratio, 4),
        "neonLaserRatio": round(neon_ratio, 4),
        "warnings": warnings,
    }


def _discover_prev_shipped_thumbs(episode: str, root_dir: Path, limit: int = 3) -> list[tuple[str, Path]]:
    ep_num = int("".join(ch for ch in episode if ch.isdigit()) or "0")
    final_dir = root_dir / "Final"
    if not final_dir.exists():
        return []
    found: list[tuple[int, str, Path]] = []
    for p in final_dir.glob("Episode */Ep*_Thumbnail_A_EditorialCollage.png"):
        m = re.search(r"Ep(\d+)", p.name, re.IGNORECASE)
        n = int(m.group(1)) if m else 0
        if n > 0 and (ep_num == 0 or n < ep_num):
            found.append((n, f"EP{n:02d}", p))
    found.sort(key=lambda t: t[0])
    return [(lbl, path) for _, lbl, path in found[-limit:]]


def _draw_safe_overlay_scaled(im: Image.Image) -> Image.Image:
    w, h = im.size
    sx, sy = w / float(TARGET_W), h / float(TARGET_H)
    safe = im.convert("RGBA")
    ov = Image.new("RGBA", safe.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    b1 = (int(round(1040 * sx)), int(round(610 * sy)), w - 1, h - 1)
    b2 = (int(round(1140 * sx)), int(round(676 * sy)), w - 1, h - 1)
    d.rectangle(b1, fill=(217, 30, 54, 48))
    draw_dashed_rect(d, b1, (255, 255, 255, 190), width=1, dash=6, gap=5)
    d.rectangle(b2, fill=(217, 30, 54, 108))
    draw_dashed_rect(d, b2, (255, 212, 59, 255), width=2, dash=6, gap=4)
    return Image.alpha_composite(safe, ov).convert("RGB")


def run_qa(
    episode: str,
    src: Path,
    *,
    label: str = "",
    out_dir: Path | None = None,
    install: bool = False,
    root_dir: Path | None = None,
    title: str = "",
    thumb: str = "",
) -> dict[str, Any]:
    span_start = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    base_root = root_dir if root_dir is not None else ROOT_DIR
    ep = episode.strip().lower()
    ep_cap = ep[:1].upper() + ep[1:]
    label_part = f"_{label.strip()}" if label.strip() else ""
    qa_dir = out_dir if out_dir else base_root / "out" / f"thumb_qa_{ep}"
    qa_dir.mkdir(parents=True, exist_ok=True)

    im = normalize_16x9(src)
    preflight = analyze_thumbnail_image(im)
    title_check = check_title_thumb_pair(title, thumb)

    full_path = qa_dir / f"{ep_cap}_Thumb{label_part}_1280x720.png"
    p320 = qa_dir / f"{ep_cap}_thumb{label_part}_320x180.png"
    p160 = qa_dir / f"{ep_cap}_thumb{label_part}_160x90.png"
    psafe = qa_dir / f"{ep_cap}_thumb{label_part}_safe_check.png"

    im.save(full_path, format="PNG")
    im.resize((320, 180), Image.Resampling.LANCZOS).save(p320, format="PNG")
    im.resize((160, 90), Image.Resampling.LANCZOS).save(p160, format="PNG")

    safe = im.convert("RGBA")
    ov = Image.new("RGBA", safe.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    d.rectangle([1040, 610, 1280, 720], fill=(217, 30, 54, 52))
    draw_dashed_rect(d, (1040, 610, 1278, 718), (255, 255, 255, 190), width=2, dash=10, gap=8)
    d.rectangle([1140, 676, 1280, 720], fill=(217, 30, 54, 96))
    draw_dashed_rect(d, (1140, 676, 1278, 718), (255, 212, 59, 255), width=4, dash=10, gap=6)
    d.text((1144, 658), "140x44", fill=(255, 212, 59, 255))
    Image.alpha_composite(safe, ov).convert("RGB").save(psafe, format="PNG")

    installed: list[str] = []
    if install:
        ep_num = int("".join(ch for ch in ep if ch.isdigit()) or "0")
        ep_dir = base_root / "Final" / f"Episode {ep_num:02d}" if ep_num > 0 else base_root / "Final"
        ep_dir.mkdir(parents=True, exist_ok=True)
        dst = ep_dir / f"{ep_cap}_Thumbnail_A_EditorialCollage.png"
        tmp = dst.with_suffix(dst.suffix + ".tmp")
        shutil.copy2(full_path, tmp)
        tmp.replace(dst)
        installed.append(str(dst))

    try:
        from episode_timer import record_span  # noqa: E402

        span_end = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        record_span(ep, "gate_a_thumb", "compute", span_start, span_end, meta={"label": label or "single", "install": install})
    except Exception:
        pass

    return {
        "ok": title_check["pass"],
        "size": [im.width, im.height],
        "files": {
            "full": str(full_path),
            "320x180": str(p320),
            "160x90": str(p160),
            "safeCheck": str(psafe),
        },
        "preflight": preflight,
        "titleCheck": title_check,
        "installed": installed,
    }


def build_gate_a_sheet(
    episode: str,
    opt_a: Path,
    opt_b: Path,
    *,
    prev_thumbs: list[Path] | None = None,
    out_dir: Path | None = None,
    root_dir: Path | None = None,
    title: str = "",
    thumb: str = "",
) -> dict[str, Any]:
    """Normalize OptA & OptB, run deterministic preflight, and assemble ONE ~250-350 KB EpXX_GateA_Sheet.jpg."""
    span_start = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    base_root = root_dir if root_dir is not None else ROOT_DIR
    ep = episode.strip().lower()
    ep_cap = ep[:1].upper() + ep[1:]
    qa_dir = out_dir if out_dir else base_root / "out" / f"thumb_qa_{ep}"
    qa_dir.mkdir(parents=True, exist_ok=True)

    res_a = run_qa(ep, opt_a, label="OptA", out_dir=qa_dir, root_dir=base_root, title=title, thumb=thumb)
    res_b = run_qa(ep, opt_b, label="OptB", out_dir=qa_dir, root_dir=base_root, title=title, thumb=thumb)

    im_a = Image.open(res_a["files"]["full"]).convert("RGB")
    im_b = Image.open(res_b["files"]["full"]).convert("RGB")
    im_a_640 = _draw_safe_overlay_scaled(im_a.resize((640, 360), Image.Resampling.LANCZOS))
    im_b_640 = _draw_safe_overlay_scaled(im_b.resize((640, 360), Image.Resampling.LANCZOS))
    im_a_160 = im_a.resize((160, 90), Image.Resampling.LANCZOS)
    im_b_160 = im_b.resize((160, 90), Image.Resampling.LANCZOS)

    prev_items: list[tuple[str, Path]] = []
    if prev_thumbs:
        for idx, pt in enumerate(prev_thumbs[:3], start=1):
            if pt.exists():
                prev_items.append((pt.stem[:20], pt))
    else:
        prev_items = _discover_prev_shipped_thumbs(ep, base_root, limit=3)

    sheet_w = 1280
    header_h = 56
    main_h = 360
    cap_h = 34
    mobile_h = 112
    prev_h = 248 if prev_items else 0
    sheet_h = header_h + main_h + cap_h + mobile_h + prev_h

    canvas = Image.new("RGB", (sheet_w, sheet_h), (12, 18, 28))
    draw = ImageDraw.Draw(canvas)

    # Top header banner
    draw.rectangle([0, 0, sheet_w, header_h], fill=(14, 42, 77))
    t_lbl = f"{ep.upper()} GATE-A AUDIT SHEET"
    if title:
        t_lbl += f"  |  TITLE ({len(title)}c): {title[:64]}"
    if thumb:
        t_lbl += f"  |  THUMB: \"{thumb}\""
    draw.text((16, 12), t_lbl, fill=(242, 237, 228))
    tc = res_a["titleCheck"]
    status_txt = "TITLE/THUMB: OK (0% OVERLAP)" if tc["pass"] else f"TITLE/THUMB FAIL: {'; '.join(tc['errors'])[:85]}"
    draw.text((16, 32), status_txt, fill=(130, 235, 160) if tc["pass"] else (255, 120, 120))

    # Middle: OptA vs OptB at 640x360 with scaled 140x44 safe-zone overlay
    y_main = header_h
    canvas.paste(im_a_640, (0, y_main))
    canvas.paste(im_b_640, (640, y_main))
    draw.line([(640, y_main), (640, y_main + main_h + cap_h + mobile_h)], fill=(245, 200, 75), width=2)

    y_cap = y_main + main_h
    for x0, lbl, res in ((0, "OptA", res_a), (640, "OptB", res_b)):
        pf = res["preflight"]
        n_warn = len(pf["warnings"])
        bar_col = (24, 58, 98) if n_warn == 0 else (120, 32, 42)
        draw.rectangle([x0, y_cap, x0 + 639, y_cap + cap_h], fill=bar_col)
        summary = (
            f"{lbl}  |  140x44 edge={pf['safeZoneEdgeRatio']*100:.0f}%  "
            f"neon={pf['neonLaserRatio']*100:.1f}%  cream={pf['creamPaperRatio']*100:.0f}%  "
            f"navy={pf['navyBlueprintRatio']*100:.0f}%  warns={n_warn}"
        )
        draw.text((x0 + 12, y_cap + 10), summary, fill=(248, 250, 253))

    # 160x90 true mobile previews + preflight warning details
    y_mob = y_cap + cap_h
    for x0, lbl, im160, res in ((0, "OptA", im_a_160, res_a), (640, "OptB", im_b_160, res_b)):
        canvas.paste(im160, (x0 + 14, y_mob + 11))
        draw.text((x0 + 188, y_mob + 14), f"{lbl} @ 160x90 Mobile Feed", fill=(245, 200, 75))
        warns = res["preflight"]["warnings"]
        if not warns:
            draw.text((x0 + 188, y_mob + 38), "Preflight: CLEAN (0 firewall/safe-zone warnings)", fill=(130, 235, 160))
        else:
            for wi, wtxt in enumerate(warns[:3]):
                draw.text((x0 + 188, y_mob + 36 + wi * 20), f"! {wtxt[:68]}", fill=(255, 150, 150))

    # Bottom strip: last 3 shipped thumbnails for anti-repeat comparison
    if prev_items:
        y_prev = y_mob + mobile_h
        draw.rectangle([0, y_prev, sheet_w, y_prev + 28], fill=(18, 30, 48))
        draw.text((16, y_prev + 7), "PREVIOUS SHIPPED THUMBNAILS (CHECK VETO #4 ANTI-REPEAT & CHANNEL FIREWALL)", fill=(210, 222, 238))
        slot_w = 384
        slot_h = 216
        gap = (sheet_w - len(prev_items) * slot_w) // max(1, len(prev_items) + 1)
        for idx, (plbl, ppath) in enumerate(prev_items):
            px = gap + idx * (slot_w + gap)
            py = y_prev + 30
            pim = normalize_16x9(ppath).resize((slot_w, slot_h), Image.Resampling.LANCZOS)
            canvas.paste(pim, (px, py))
            draw.rectangle([px, py, px + 96, py + 24], fill=(10, 14, 22))
            draw.text((px + 8, py + 5), plbl, fill=(245, 200, 75))

    sheet_path = qa_dir / f"{ep_cap}_GateA_Sheet.jpg"
    canvas.save(sheet_path, format="JPEG", quality=88, optimize=True)

    try:
        from episode_timer import record_span  # noqa: E402

        span_end = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        record_span(ep, "gate_a_thumb", "compute", span_start, span_end, meta={"mode": "compare", "sheetBytes": sheet_path.stat().st_size})
    except Exception:
        pass

    return {
        "ok": res_a["titleCheck"]["pass"],
        "episode": ep,
        "gateASheet": str(sheet_path),
        "gateASheetKB": round(sheet_path.stat().st_size / 1024.0, 1),
        "sheetSize": [sheet_w, sheet_h],
        "prevThumbsIncluded": [lbl for lbl, _ in prev_items],
        "titleCheck": res_a["titleCheck"],
        "optA": res_a,
        "optB": res_b,
    }


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(description="Normalize & QA Blueprint Earth 16:9 YouTube Thumbnails")
    ap.add_argument("--episode", required=True, help="Episode id, e.g. ep23")
    ap.add_argument("--src", type=Path, default=None, help="Source generated image path (single-candidate mode)")
    ap.add_argument("--compare", nargs=2, type=Path, metavar=("OPT_A", "OPT_B"), default=None, help="Generate ONE EpXX_GateA_Sheet.jpg comparing OptA & OptB + last 3 shipped thumbs")
    ap.add_argument("--prev-thumbs", nargs="*", type=Path, default=None, help="Optional explicit paths to last 3 shipped thumbnails")
    ap.add_argument("--title", default="", help="Video title to validate via title.py (<= 58 chars, 0% overlap)")
    ap.add_argument("--thumb", default="", help="Thumbnail text copy (0-3 words) to validate via title.py")
    ap.add_argument("--label", default="", help="Optional label suffix, e.g. OptA")
    ap.add_argument("--out-dir", type=Path, default=None, help="Output directory for QA images")
    ap.add_argument("--install", action="store_true", help="Copy normalized PNG to Final/Episode XX/EpXX_Thumbnail_A_EditorialCollage.png")
    args = ap.parse_args(argv)

    if args.compare:
        result = build_gate_a_sheet(
            args.episode,
            args.compare[0],
            args.compare[1],
            prev_thumbs=args.prev_thumbs,
            out_dir=args.out_dir,
            title=args.title,
            thumb=args.thumb,
        )
    elif args.src is not None:
        result = run_qa(
            args.episode,
            args.src,
            label=args.label,
            out_dir=args.out_dir,
            install=args.install,
            title=args.title,
            thumb=args.thumb,
        )
    else:
        ap.error("Provide either --src <png> or --compare <OptA> <OptB>")
        return

    print(json.dumps(result, indent=2))
    if not result.get("ok", True):
        sys.exit(1)


if __name__ == "__main__":
    main()
