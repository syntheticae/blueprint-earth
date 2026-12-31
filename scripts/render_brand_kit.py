"""Render Blueprint Earth Brand Identity Kit (1:1 Logo, YouTube 2560x1440 Banner, Facebook 1640x624 Cover) + QA sheet."""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
BRAND_DIR = ROOT / "Final" / "Brand"
OUT = ROOT / "out"
NPX = "npx.cmd" if sys.platform == "win32" else "npx"


def render_still(comp_id: str, out_png: Path) -> None:
    out_png.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        NPX, "remotion", "still", "out/shared_bundle", comp_id, str(out_png),
        "--frame=0", "--gl=angle", "--image-format=png",
    ]
    proc = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        print(f"FAILED {comp_id}:", proc.stderr, file=sys.stderr)
        sys.exit(proc.returncode)


def _circle_crop(img: Image.Image, size: int) -> Image.Image:
    im = img.resize((size, size), Image.Resampling.LANCZOS).convert("RGBA")
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, size - 1, size - 1], fill=255)
    im.putalpha(mask)
    return im


def make_safe_zone_qa(logo_a: Path, logo_b: Path, yt_p: Path, fb_p: Path, qa_out: Path) -> None:
    yt = Image.open(yt_p).convert("RGB")
    draw_yt = ImageDraw.Draw(yt)
    draw_yt.rectangle([507, 508, 2053, 931], outline=(217, 30, 54), width=6)
    yt_small = yt.resize((1280, 720), Image.Resampling.LANCZOS)

    fb = Image.open(fb_p).convert("RGB")
    draw_fb = ImageDraw.Draw(fb)
    draw_fb.ellipse([48, 360, 290, 602], outline=(217, 30, 54), width=6)
    fb_small = fb.resize((1280, 487), Image.Resampling.LANCZOS)

    la = Image.open(logo_a).convert("RGB")
    lb = Image.open(logo_b).convert("RGB")

    # Bottom QA strip: Left half Dark UI (#0F0F0F), Right half Light UI (#FFFFFF) with circular crops
    canvas = Image.new("RGB", (1280, 1760), (15, 15, 15))
    canvas.paste(yt_small, (0, 0))
    canvas.paste(fb_small, (0, 736))

    # Draw light-mode test background on right half of bottom section
    ImageDraw.Draw(canvas).rectangle([640, 1236, 1280, 1760], fill=(255, 255, 255))

    # Row 1 (y=1266): Option A (Navy Tile) on Dark (left) and Light (right)
    for base_x in (40, 680):
        canvas.paste(la.resize((210, 210), Image.Resampling.LANCZOS), (base_x, 1266))
        c140 = _circle_crop(la, 140)
        canvas.paste(c140, (base_x + 240, 1301), c140)
        c64 = _circle_crop(la, 64)
        canvas.paste(c64, (base_x + 410, 1339), c64)
        c40 = _circle_crop(la, 40)
        canvas.paste(c40, (base_x + 500, 1351), c40)

    # Row 2 (y=1510): Option B (Cream Paper Twin) on Dark (left) and Light (right)
    for base_x in (40, 680):
        canvas.paste(lb.resize((210, 210), Image.Resampling.LANCZOS), (base_x, 1510))
        c140 = _circle_crop(lb, 140)
        canvas.paste(c140, (base_x + 240, 1545), c140)
        c64 = _circle_crop(lb, 64)
        canvas.paste(c64, (base_x + 410, 1583), c64)
        c40 = _circle_crop(lb, 40)
        canvas.paste(c40, (base_x + 500, 1595), c40)

    qa_out.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(qa_out, quality=92)


def main() -> None:
    logo_a = BRAND_DIR / "BlueprintEarth_Logo_1x1.png"
    logo_b = BRAND_DIR / "BlueprintEarth_Logo_1x1_Paper.png"
    yt = BRAND_DIR / "BlueprintEarth_Banner_YouTube_2560x1440.png"
    fb = BRAND_DIR / "BlueprintEarth_Banner_Facebook_1640x624.png"

    render_still("BlueprintLogo1x1", logo_a)
    render_still("BlueprintLogo1x1Paper", logo_b)
    render_still("BlueprintBannerYouTube", yt)
    render_still("BlueprintBannerFacebook", fb)

    qa = OUT / "brand_qa_preview.jpg"
    make_safe_zone_qa(logo_a, logo_b, yt, fb, qa)
    print(json.dumps({
        "logoNavyTile": str(logo_a),
        "logoPaperTwin": str(logo_b),
        "youtubeBanner": str(yt),
        "facebookBanner": str(fb),
        "qaPreview": str(qa),
    }, indent=2))


if __name__ == "__main__":
    main()
