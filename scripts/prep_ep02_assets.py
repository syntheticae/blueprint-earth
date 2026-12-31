"""Install Ep02 photoreal plates, extract spill-suppressed RGBA cutouts, build QA contact sheets, and pre-bake *_blur.jpg."""

from __future__ import annotations

import json
import shutil
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ART = Path(r"C:\Users\afa\.gemini\antigravity\brain\ed9b91c7-cb76-44ab-b976-b90921780c14")
ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public" / "media" / "ep02"
QA_DIR = ROOT / "out" / "qa_ep02_cutouts"


def chroma_green_to_rgba(
    src_path: Path,
    dst_path: Path,
    green_dominance_lo: float = 24.0,
    green_dominance_hi: float = 72.0,
    min_green: float = 90.0,
    erode_px: int = 1,
    padding: int = 16,
) -> dict:
    """Convert bright #00FF00 chroma-green studio shot into razor-sharp RGBA PNG with spill suppression."""
    im = Image.open(src_path).convert("RGB")
    arr = np.asarray(im, dtype=np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    max_rb = np.maximum(r, b)
    g_dom = g - max_rb

    is_green_region = (g >= min_green) & (g_dom > green_dominance_lo)
    bg_weight = np.clip(
        (g_dom - green_dominance_lo) / max(1.0, green_dominance_hi - green_dominance_lo),
        0.0,
        1.0,
    )
    alpha = np.where(is_green_region, 1.0 - bg_weight, 1.0)

    a_img = Image.fromarray(np.clip(alpha * 255.0, 0, 255).astype(np.uint8), mode="L")
    if erode_px > 0:
        a_img = a_img.filter(ImageFilter.MinFilter(size=3))
    a_img = a_img.filter(ImageFilter.GaussianBlur(radius=0.6))
    alpha_clean = np.asarray(a_img, dtype=np.float32) / 255.0
    alpha_clean = np.clip((alpha_clean - 0.08) / 0.88, 0.0, 1.0)

    # Strong neutral spill suppression for zero green fringe on dark obsidian AND warm cream!
    spill_mask = g > max_rb
    g_despilled = np.where(spill_mask & (alpha_clean < 0.995), max_rb, g)
    g_despilled = np.where(
        g_despilled > max_rb + 12.0,
        max_rb + (g_despilled - max_rb - 12.0) * 0.20,
        g_despilled,
    )

    rgba = np.dstack([
        np.clip(r, 0, 255),
        np.clip(g_despilled, 0, 255),
        np.clip(b, 0, 255),
        np.clip(alpha_clean * 255.0, 0, 255),
    ]).astype(np.uint8)

    ys, xs = np.where(rgba[:, :, 3] > 18)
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
    return {"name": dst_path.name, "size": list(out_im.size), "kb": round(dst_path.stat().st_size / 1024, 1)}


def build_split_qa(rgba_png: Path, qa_jpg: Path, label: str) -> Path:
    """50/50 Dark Obsidian (#090D14) + Warm Archival Cream (#F2EDE4) matte verification card."""
    fg = Image.open(rgba_png).convert("RGBA")
    canvas_w, canvas_h = 960, 540
    bg = Image.new("RGBA", (canvas_w, canvas_h), (9, 13, 20, 255))
    cream = Image.new("RGBA", (canvas_w // 2, canvas_h), (242, 237, 228, 255))
    bg.paste(cream, (canvas_w // 2, 0))

    scale = min((canvas_w - 80) / fg.width, (canvas_h - 90) / fg.height)
    nw, nh = max(1, int(fg.width * scale)), max(1, int(fg.height * scale))
    fg_res = fg.resize((nw, nh), Image.Resampling.LANCZOS)
    bg.alpha_composite(fg_res, ((canvas_w - nw) // 2, (canvas_h - nh) // 2 + 12))

    draw = ImageDraw.Draw(bg)
    draw.rectangle([12, 12, 390, 42], fill=(14, 42, 77, 235))
    draw.text((22, 20), label, fill=(242, 237, 228, 255))

    qa_jpg.parent.mkdir(parents=True, exist_ok=True)
    bg.convert("RGB").save(qa_jpg, quality=92)
    return qa_jpg


def make_grid(items: list[tuple[Path, str]], cols: int, tw: int, th: int, out_path: Path) -> None:
    rows = (len(items) + cols - 1) // cols
    canvas = Image.new("RGB", (cols * tw, rows * th), (12, 16, 24))
    draw = ImageDraw.Draw(canvas)
    for idx, (p, label) in enumerate(items):
        im = Image.open(p).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
        r, c = divmod(idx, cols)
        x, y = c * tw, r * th
        canvas.paste(im, (x, y))
        draw.rectangle([x + 8, y + 8, x + 310, y + 34], fill=(14, 42, 77))
        draw.text((x + 14, y + 14), label, fill=(242, 237, 228))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out_path, quality=90)


def bake_blur(src: Path, dst: Path, radius: float = 6.5) -> None:
    im = Image.open(src).convert("RGB").filter(ImageFilter.GaussianBlur(radius=radius))
    im.save(dst, quality=88)


def main() -> None:
    PUB.mkdir(parents=True, exist_ok=True)
    QA_DIR.mkdir(parents=True, exist_ok=True)

    plates = {
        "ep02_env_gatun_mist.jpg": ART / "gatun_lake_misty_dawn_1797655160062.jpg",
        "ep02_env_culebra_cut_empty.jpg": ART / "culebra_cut_empty_channel_1797655173668.jpg",
        "ep02_env_concrete_wall_empty.jpg": ART / "panama_canal_lock_canyon_1797655171151.jpg",
        "ep02_desk_blueprint_panama.jpg": ART / "canal_locks_drafting_workbench_1797655168207.jpg",
        "ep02_ch01_canal_aerial.jpg": ART / "panama_canal_container_ship_dusk_1797655188345.jpg",
        "ep02_ch02_french_excavation.jpg": ART / "panama_1880s_mudslide_excavation_v2_1797655265302.jpg",
        "ep02_ch02_gatun_dam.jpg": ART / "monumental_tropical_spillway_dam_1797655213038.jpg",
        "ep02_ch03_culvert_tunnel.jpg": ART / "hydraulic_culvert_tunnel_1797655210069.jpg",
        "ep02_ch04_panamax_clearance.jpg": ART / "panamax_lock_clearance_v2_1797655261226.jpg",
        "ep02_ch04_control_board.jpg": ART / "canal_lock_control_console_1914_1797655258043.jpg",
        "ep02_ch05_water_basins.jpg": ART / "neopanamax_agua_clara_locks_aerial_v2_1797655271159.jpg",
        "ep02_ch06_drought_queue.jpg": ART / "panama_canal_ship_traffic_jam_1797655303793.jpg",
        "ep02_ch06_low_water_shore.jpg": ART / "gatun_lake_drought_shoreline_1797655306385.jpg",
    }

    plate_items: list[tuple[Path, str]] = []
    for name, src in plates.items():
        dst = PUB / name
        shutil.copy2(src, dst)
        plate_items.append((dst, name))

    cutouts = {
        "ep02_cutout_container_ship.png": ART / "neopanamax_ship_chromakey_1797655314692.jpg",
        "ep02_cutout_water_pump.png": ART / "centrifugal_water_pump_chromakey_1797655315633.jpg",
        "ep02_cutout_miter_gate.png": ART / "panama_canal_lock_gate_cutaway_1797655332877.jpg",
        "ep02_cutout_steam_shovel.png": ART / "bucyrus_1907_steam_shovel_cutout_1797655352786.jpg",
        "ep02_cutout_electric_mule.png": ART / "panama_canal_mule_cutout_1797655369587.jpg",
        "ep02_cutout_rolling_gate.png": ART / "neopanamax_lock_gate_cutout_1797655369359.jpg",
        "ep02_cutout_tugboat_drought.png": ART / "panama_canal_tugboat_chromakey_1797655382597.jpg",
    }

    cutout_infos = []
    qa_items: list[tuple[Path, str]] = []
    for name, src in cutouts.items():
        dst = PUB / name
        info = chroma_green_to_rgba(src, dst)
        qa_path = build_split_qa(dst, QA_DIR / f"qa_{dst.stem}.jpg", name)
        qa_items.append((qa_path, name))
        cutout_infos.append(info)

    # Pre-baked static blurred BGs (v5 zero-live-CSS-blur standard)
    bake_blur(PUB / "ep02_desk_blueprint_panama.jpg", PUB / "ep02_desk_blueprint_panama_blur.jpg", 6.0)
    bake_blur(PUB / "ep02_ch01_canal_aerial.jpg", PUB / "ep02_ch01_canal_aerial_blur.jpg", 6.5)
    bake_blur(PUB / "ep02_ch04_control_board.jpg", PUB / "ep02_ch04_control_board_blur.jpg", 6.5)
    bake_blur(PUB / "ep02_ch06_drought_queue.jpg", PUB / "ep02_ch06_drought_queue_blur.jpg", 6.5)

    make_grid(qa_items, cols=2, tw=960, th=540, out_path=QA_DIR / "all_cutouts_qa.jpg")
    make_grid(plate_items, cols=4, tw=640, th=360, out_path=QA_DIR / "all_plates_qa.jpg")

    print(json.dumps({
        "platesInstalled": len(plates),
        "cutouts": cutout_infos,
        "cutoutsQaGrid": str(QA_DIR / "all_cutouts_qa.jpg"),
        "platesQaGrid": str(QA_DIR / "all_plates_qa.jpg"),
    }, indent=2))


if __name__ == "__main__":
    main()
