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


def make_safe_zone_qa(logo_p: Path, yt_p: Path, fb_p: Path, qa_out: Path) -> None:
    # Overlay YouTube mobile-safe 1546x423 rectangle + 64px/128px circle avatar readability test
    yt = Image.open(yt_p).convert("RGB")
    draw_yt = ImageDraw.Draw(yt)
    # Center 1546x423 box on 2560x1440 -> x: 507..2053, y: 508..931
    draw_yt.rectangle([507, 508, 2053, 931], outline=(217, 30, 54), width=6)
    yt_small = yt.resize((1280, 720), Image.Resampling.LANCZOS)

    fb = Image.open(fb_p).convert("RGB")
    draw_fb = ImageDraw.Draw(fb)
    # Simulated FB desktop bottom-left avatar overlay zone
    draw_fb.ellipse([48, 360, 290, 602], outline=(217, 30, 54), width=6)
    fb_small = fb.resize((1280, 487), Image.Resampling.LANCZOS)

    logo = Image.open(logo_p).convert("RGB")
    logo_256 = logo.resize((256, 256), Image.Resampling.LANCZOS)
    logo_96 = logo.resize((96, 96), Image.Resampling.LANCZOS)
    logo_48 = logo.resize((48, 48), Image.Resampling.LANCZOS)

    canvas = Image.new("RGB", (1280, 1540), (14, 17, 24))
    canvas.paste(yt_small, (0, 0))
    canvas.paste(fb_small, (0, 736))
    canvas.paste(logo_256, (60, 1250))
    canvas.paste(logo_96, (360, 1330))
    canvas.paste(logo_48, (500, 1354))
    qa_out.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(qa_out, quality=92)


def main() -> None:
    logo = BRAND_DIR / "BlueprintEarth_Logo_1x1.png"
    yt = BRAND_DIR / "BlueprintEarth_Banner_YouTube_2560x1440.png"
    fb = BRAND_DIR / "BlueprintEarth_Banner_Facebook_1640x624.png"

    render_still("BlueprintLogo1x1", logo)
    render_still("BlueprintBannerYouTube", yt)
    render_still("BlueprintBannerFacebook", fb)

    qa = OUT / "brand_qa_preview.jpg"
    make_safe_zone_qa(logo, yt, fb, qa)
    print(json.dumps({
        "logo": str(logo),
        "youtubeBanner": str(yt),
        "facebookBanner": str(fb),
        "qaPreview": str(qa),
    }, indent=2))


if __name__ == "__main__":
    main()
