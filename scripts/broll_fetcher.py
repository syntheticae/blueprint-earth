"""Blueprint Earth v6 — 100% Free Commercial-Safe Autonomous Moving B-Roll Fetcher.

Approved $0 video sources ONLY (Unsplash is intentionally excluded — photos-only):
  Tier 1 (Free API keys in untracked .env):
    - Pixabay Videos API (`PIXABAY_API_KEY`, active)
    - Pexels Videos API (`PEXELS_API_KEY`, optional when available)
  Tier 2 (Zero-key Public Domain / CC0):
    - NASA Image & Video Library (`images-api.nasa.gov`)
    - Wikimedia Commons (`commons.wikimedia.org`, strictly Public Domain / CC0)
    - Internet Archive (`archive.org`, Public Domain industrial/archival reels)

Usage (100% non-interactive for autonomous agents):
  1) Search & build candidate contact sheet:
     py scripts/broll_fetcher.py --mode search --episode ep04 --queries "hydroelectric dam" "tokyo flood tunnel"
  2) Trim, pre-grade & enforce <= 18 MB episode budget:
     py scripts/broll_fetcher.py --mode trim --episode ep04 --selections out/broll_candidates/ep04/selections.json
"""

from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
USER_AGENT = "BlueprintEarthBrollFetcher/6.0 (+https://youtube.com/@itsBlueprintEarth)"
MAX_EPISODE_MB = 45.0
MIN_SOURCE_WIDTH_LANDSCAPE = 1280
MIN_SOURCE_HEIGHT_LANDSCAPE = 720
MIN_SEARCH_HEIGHT_STOCK = 1080
MIN_SOURCE_HEIGHT_VERTICAL = 1080
DEFAULT_MAX_RAW_DOWNLOAD_BYTES = 260 * 1024 * 1024  # 260 MB safety cap per raw 4K/1080p upstream clip


def load_env_file(env_path: Path | None = None) -> dict[str, str]:
    merged = dict(os.environ)
    path = env_path or (ROOT_DIR / ".env")
    if path.exists():
        for raw in path.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            if k and k not in merged:
                merged[k] = v
    return merged


def _fetch_json(url: str, headers: dict[str, str] | None = None, timeout: int = 20) -> Any:
    hdrs = {"User-Agent": USER_AGENT}
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, headers=hdrs)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def _download_file(
    url: str,
    dst: Path,
    timeout: int = 90,
    max_bytes: int | None = DEFAULT_MAX_RAW_DOWNLOAD_BYTES,
) -> Path:
    dst.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    tmp = dst.with_suffix(dst.suffix + ".part")
    written = 0
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            cl = resp.headers.get("Content-Length") if resp.headers else None
            if max_bytes is not None and cl and str(cl).isdigit() and int(cl) > max_bytes:
                raise ValueError(f"Upstream clip Content-Length {int(cl)} exceeds safety cap {max_bytes} bytes")
            with open(tmp, "wb") as fh:
                while True:
                    chunk = resp.read(262144)
                    if not chunk:
                        break
                    written += len(chunk)
                    if max_bytes is not None and written > max_bytes:
                        raise ValueError(f"Upstream clip stream exceeded safety cap {max_bytes} bytes")
                    fh.write(chunk)
        os.replace(tmp, dst)
    except Exception:
        tmp.unlink(missing_ok=True)
        raise
    return dst


def build_raw_cache_path(raw_dir: Path, idx: int, out_name: str, video_url: str) -> Path:
    """Key raw cache filename by SHA-256 of video_url and preserve authentic container extension."""
    url_hash = hashlib.sha256(video_url.encode("utf-8")).hexdigest()[:12]
    parsed_ext = Path(urllib.parse.urlparse(video_url).path).suffix.lower()
    ext = parsed_ext if parsed_ext in {".mp4", ".webm", ".ogv", ".mov", ".mkv"} else ".mp4"
    return raw_dir / f"raw_{idx:02d}_{Path(out_name).stem}_{url_hash}{ext}"


def is_wikimedia_license_allowed(license_name: str) -> bool:
    low = (license_name or "").strip().lower()
    if not low:
        return False
    if "not public domain" in low or "non-public" in low or "non public" in low:
        return False
    return ("public domain" in low) or ("cc0" in low) or (low == "pd")


AI_SLOP_TAGS = (
    "ai generated",
    "ai-generated",
    "ai art",
    "midjourney",
    "stable diffusion",
    "sora",
    "synthetic",
    "generative ai",
    "ai video",
    "green screen",
    "chroma key",
    "cgi",
    "3d animation",
    "hud",
    "hologram",
    "neon",
    "abstract",
)


def is_pixabay_ai_slop(tags: str, title: str = "") -> bool:
    """Reject Pixabay AI-generated / green-screen / neon-CGI stock clips before candidate review."""
    blob = f"{tags or ''} {title or ''}".lower()
    return any(tok in blob for tok in AI_SLOP_TAGS)


def fetch_pixabay_video_by_id(video_id: str | int, api_key: str) -> dict[str, Any] | None:
    """Resolve a fresh HD/4K Pixabay video URL by numeric ID (or 'pixabay_12345' id)."""
    num = re.sub(r"^pixabay_", "", str(video_id).strip())
    if not num.isdigit() or not api_key:
        return None
    url = f"https://pixabay.com/api/videos/?key={api_key}&id={num}"
    data = _fetch_json(url)
    hits = data.get("hits") or []
    if not hits:
        return None
    hit = hits[0]
    vids = hit.get("videos") or {}
    chosen = vids.get("large") or vids.get("medium") or {}
    v_url = chosen.get("url")
    if not v_url:
        return None
    return {
        "id": f"pixabay_{hit.get('id')}",
        "source": "pixabay",
        "license": "Pixabay Content License (Free Commercial / No Attribution Required)",
        "title": str(hit.get("tags") or ""),
        "durationSec": float(hit.get("duration") or 0),
        "width": int(chosen.get("width") or 0),
        "height": int(chosen.get("height") or 0),
        "videoUrl": v_url,
        "sourceUrl": hit.get("pageURL") or f"https://pixabay.com/videos/id-{num}/",
    }


def _search_pixabay(query: str, limit: int, api_key: str) -> list[dict[str, Any]]:
    q = urllib.parse.quote_plus(query)
    url = f"https://pixabay.com/api/videos/?key={api_key}&q={q}&per_page={max(6, min(limit * 3, 25))}&safesearch=true"
    data = _fetch_json(url)
    out: list[dict[str, Any]] = []
    for hit in (data.get("hits") or []):
        tags = str(hit.get("tags") or "")
        if is_pixabay_ai_slop(tags):
            continue
        vids = hit.get("videos") or {}
        # Enforce true >= 1080p Full HD / 4K on Pixabay stock searches (zero 720p upscales)
        chosen = vids.get("large") or vids.get("medium") or {}
        v_url = chosen.get("url")
        w = int(chosen.get("width") or 0)
        h = int(chosen.get("height") or 0)
        if not v_url or h < MIN_SEARCH_HEIGHT_STOCK or (w >= h and w < 1920):
            continue
        out.append({
            "id": f"pixabay_{hit.get('id')}",
            "source": "pixabay",
            "license": "Pixabay Content License (Free Commercial / No Attribution Required)",
            "title": tags or query,
            "query": query,
            "durationSec": float(hit.get("duration") or 0),
            "width": w,
            "height": h,
            "videoUrl": v_url,
            "thumbUrl": chosen.get("thumbnail") or "",
            "sourceUrl": hit.get("pageURL") or "https://pixabay.com/videos/",
        })
    out.sort(key=lambda c: (c["height"] >= 1080, c["width"] * c["height"]), reverse=True)
    return out[:limit]


def _search_pexels(query: str, limit: int, api_key: str) -> list[dict[str, Any]]:
    q = urllib.parse.quote_plus(query)
    url = f"https://api.pexels.com/videos/search?query={q}&per_page={max(6, min(limit * 3, 20))}"
    data = _fetch_json(url, headers={"Authorization": api_key})
    out: list[dict[str, Any]] = []
    for vid in (data.get("videos") or []):
        files = [
            f for f in (vid.get("video_files") or [])
            if f.get("file_type") == "video/mp4"
            and f.get("link")
            and int(f.get("height") or 0) >= MIN_SEARCH_HEIGHT_STOCK
            and (int(f.get("width") or 0) < int(f.get("height") or 0) or int(f.get("width") or 0) >= 1920)
        ]
        if not files:
            continue
        # Prefer native 1080p/4K (width >= 1920) closest to 1920-3840
        files.sort(key=lambda f: (int(f.get("height") or 0) < 1080, abs(int(f.get("width") or 0) - 1920)))
        best = files[0]
        out.append({
            "id": f"pexels_{vid.get('id')}",
            "source": "pexels",
            "license": "Pexels License (Free Commercial / No Attribution Required)",
            "title": query,
            "query": query,
            "durationSec": float(vid.get("duration") or 0),
            "width": int(best.get("width") or 0),
            "height": int(best.get("height") or 0),
            "videoUrl": best["link"],
            "thumbUrl": vid.get("image") or "",
            "sourceUrl": vid.get("url") or "https://www.pexels.com/videos/",
        })
    out.sort(key=lambda c: (c["height"] >= 1080, c["width"] * c["height"]), reverse=True)
    return out[:limit]


def _search_nasa(query: str, limit: int) -> list[dict[str, Any]]:
    q = urllib.parse.quote_plus(query)
    url = f"https://images-api.nasa.gov/search?media_type=video&q={q}&page_size={max(3, min(limit * 2, 10))}"
    data = _fetch_json(url)
    out: list[dict[str, Any]] = []
    for item in (data.get("collection", {}).get("items") or []):
        if len(out) >= limit:
            break
        meta = (item.get("data") or [{}])[0]
        href = item.get("href")
        if not href:
            continue
        try:
            assets = _fetch_json(href, timeout=15)
        except Exception:
            continue
        mp4s = [a for a in (assets if isinstance(assets, list) else []) if isinstance(a, str) and a.lower().endswith(".mp4")]
        if not mp4s:
            continue
        # Always pick Full HD / original master (`~orig` or `~large`), never blurry `~mobile`/`~preview`
        preferred = (
            next((m for m in mp4s if "~orig" in m.lower()), None)
            or next((m for m in mp4s if "~large" in m.lower()), None)
            or next((m for m in mp4s if "~medium" in m.lower()), None)
            or mp4s[0]
        )
        thumb = next((l.get("href", "") for l in (item.get("links") or []) if l.get("rel") == "preview"), "")
        nasa_id = meta.get("nasa_id") or "nasa"
        out.append({
            "id": f"nasa_{re.sub(r'[^A-Za-z0-9_-]+', '_', str(nasa_id))}",
            "source": "nasa",
            "license": "Public Domain (NASA)",
            "title": meta.get("title") or query,
            "query": query,
            "durationSec": 0.0,
            "width": 1920,
            "height": 1080,
            "videoUrl": preferred,
            "thumbUrl": thumb,
            "sourceUrl": f"https://images.nasa.gov/details/{nasa_id}",
        })
    return out


def _search_wikimedia(query: str, limit: int) -> list[dict[str, Any]]:
    params = urllib.parse.urlencode({
        "action": "query",
        "format": "json",
        "generator": "search",
        "gsrnamespace": "6",
        "gsrsearch": f"{query} filetype:video",
        "gsrlimit": str(max(4, limit * 2)),
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
    })
    data = _fetch_json(f"https://commons.wikimedia.org/w/api.php?{params}")
    pages = (data.get("query") or {}).get("pages") or {}
    out: list[dict[str, Any]] = []
    for pid, page in pages.items():
        if len(out) >= limit:
            break
        ii = (page.get("imageinfo") or [{}])[0]
        v_url = ii.get("url") or ""
        mime = (ii.get("mime") or "").lower()
        if not v_url or not (mime.startswith("video/") or v_url.lower().endswith((".webm", ".mp4", ".ogv"))):
            continue
        ext = ii.get("extmetadata") or {}
        lic = (ext.get("LicenseShortName") or {}).get("value") or (ext.get("UsageTerms") or {}).get("value") or ""
        if not is_wikimedia_license_allowed(lic):
            continue
        w = int(ii.get("width") or 0)
        h = int(ii.get("height") or 0)
        if (w and w < MIN_SOURCE_WIDTH_LANDSCAPE) or (h and h < MIN_SOURCE_HEIGHT_LANDSCAPE):
            continue
        out.append({
            "id": f"wikimedia_{pid}",
            "source": "wikimedia",
            "license": f"Wikimedia Commons ({lic})",
            "title": page.get("title") or query,
            "query": query,
            "durationSec": float(ii.get("duration") or 0),
            "width": w,
            "height": h,
            "videoUrl": v_url,
            "thumbUrl": ii.get("thumburl") or "",
            "sourceUrl": ii.get("descriptionurl") or v_url,
        })
    return out


def _search_internet_archive(query: str, limit: int) -> list[dict[str, Any]]:
    params = urllib.parse.urlencode({
        "q": f"({query}) AND mediatype:(movies) AND licenseurl:(*publicdomain* OR *zero*)",
        "fl[]": ["identifier", "title"],
        "rows": str(max(3, limit * 2)),
        "output": "json",
    }, doseq=True)
    data = _fetch_json(f"https://archive.org/advancedsearch.php?{params}")
    docs = (data.get("response") or {}).get("docs") or []
    out: list[dict[str, Any]] = []
    for doc in docs:
        if len(out) >= limit:
            break
        ident = doc.get("identifier")
        if not ident:
            continue
        try:
            meta = _fetch_json(f"https://archive.org/metadata/{ident}/files", timeout=15)
        except Exception:
            continue
        files = meta.get("result") if isinstance(meta, dict) else []
        mp4s = [f for f in (files or []) if str(f.get("name", "")).lower().endswith(".mp4")]
        mp4s = [
            f for f in mp4s
            if (int(f.get("width") or 0) == 0 or int(f.get("width") or 0) >= MIN_SOURCE_WIDTH_LANDSCAPE)
            and (int(f.get("height") or 0) == 0 or int(f.get("height") or 0) >= MIN_SOURCE_HEIGHT_LANDSCAPE)
        ]
        mp4s.sort(key=lambda f: int(f.get("width") or 0) * int(f.get("height") or 0), reverse=True)
        mp4 = mp4s[0] if mp4s else None
        if not mp4:
            continue
        fname = urllib.parse.quote(mp4["name"])
        out.append({
            "id": f"ia_{re.sub(r'[^A-Za-z0-9_-]+', '_', ident)}",
            "source": "internet_archive",
            "license": "Public Domain (Internet Archive)",
            "title": doc.get("title") or ident,
            "query": query,
            "durationSec": float(mp4.get("length") or 0) if str(mp4.get("length") or "").replace(".", "", 1).isdigit() else 0.0,
            "width": int(mp4.get("width") or 1280),
            "height": int(mp4.get("height") or 720),
            "videoUrl": f"https://archive.org/download/{ident}/{fname}",
            "thumbUrl": f"https://archive.org/services/img/{ident}",
            "sourceUrl": f"https://archive.org/details/{ident}",
        })
    return out


def _redact_secrets(msg: str, cfg: dict[str, str]) -> str:
    """Scrub API keys from warning/error text before logging to stderr."""
    clean = msg
    for k in ("PIXABAY_API_KEY", "PEXELS_API_KEY", "GEMINI_API_KEYS"):
        raw = cfg.get(k, "")
        for part in (p.strip() for p in raw.split(",") if len(p.strip()) >= 6):
            clean = clean.replace(part, "***REDACTED***")
    clean = re.sub(r"([?&]key=)[^&\s\"']+", r"\1***REDACTED***", clean)
    return clean


def _probe_video_duration(src: Path) -> float | None:
    try:
        out = subprocess.check_output(
            [
                "ffprobe", "-v", "error", "-show_entries", "format=duration",
                "-of", "default=noprint_wrappers=1:nokey=1", str(src),
            ],
            text=True,
            stderr=subprocess.DEVNULL,
        ).strip()
        return float(out) if out else None
    except Exception:
        return None


def search_all_sources(
    query: str,
    limit: int = 4,
    env: dict[str, str] | None = None,
) -> list[dict[str, Any]]:
    """Query approved free video tiers with resilient fallback (never Unsplash)."""
    cfg = env if env is not None else load_env_file()
    candidates: list[dict[str, Any]] = []
    errors: list[str] = []

    tiers: list[tuple[str, Any]] = []
    if cfg.get("PIXABAY_API_KEY"):
        tiers.append(("pixabay", lambda: _search_pixabay(query, limit, cfg["PIXABAY_API_KEY"])))
    if cfg.get("PEXELS_API_KEY"):
        tiers.append(("pexels", lambda: _search_pexels(query, limit, cfg["PEXELS_API_KEY"])))
    tiers.append(("nasa", lambda: _search_nasa(query, max(2, limit // 2))))
    tiers.append(("wikimedia", lambda: _search_wikimedia(query, max(2, limit // 2))))
    tiers.append(("internet_archive", lambda: _search_internet_archive(query, max(2, limit // 2))))

    for name, fn in tiers:
        try:
            rows = fn()
            candidates.extend(rows)
        except Exception as exc:
            errors.append(f"{name}: {_redact_secrets(str(exc), cfg)}")
        if len(candidates) >= limit * 2:
            break

    if errors:
        print(f"[broll_fetcher] partial source warnings for '{query}': {errors}", file=sys.stderr)
    return candidates


def enforce_episode_budget(clips: list[Path], max_mb: float = MAX_EPISODE_MB) -> None:
    total_bytes = sum(p.stat().st_size for p in clips if p.exists())
    total_mb = total_bytes / (1024 * 1024)
    if total_mb > max_mb:
        raise ValueError(
            f"Episode B-roll budget exceeded: {total_mb:.2f} MB > {max_mb:.1f} MB cap "
            f"across {len(clips)} clip(s). Trim shorter or raise CRF."
        )


def _probe_video_stream(src: Path) -> dict[str, int]:
    try:
        raw = subprocess.check_output(
            [
                "ffprobe", "-v", "error", "-select_streams", "v:0",
                "-show_entries", "stream=width,height,bit_rate",
                "-of", "json", str(src),
            ],
            text=True,
            stderr=subprocess.DEVNULL,
        )
        streams = (json.loads(raw).get("streams") or [{}])
        st = streams[0] if streams else {}
        return {
            "width": int(st.get("width") or 0),
            "height": int(st.get("height") or 0),
            "bitrateKbps": int(round(int(st.get("bit_rate") or 0) / 1000)),
        }
    except Exception:
        return {"width": 0, "height": 0, "bitrateKbps": 0}


def analyze_clip_visual_health(
    video_path: Path,
    jump_threshold: float = 14.0,
    allow_dark: bool = False,
) -> dict[str, Any]:
    """Measure strobe flashes, meanLuma, chroma-green ratio (>0.18 fail), darkFrameWarn (<45), and highSatNeonRatio."""
    strobe_flashes = 0
    max_luma_jump = 0.0
    mean_luma = 0.0
    try:
        proc = subprocess.run(
            [
                "ffmpeg", "-hide_banner", "-v", "info",
                "-i", str(video_path),
                "-vf", "scale=160:-1,signalstats,metadata=mode=print:key=lavfi.signalstats.YAVG",
                "-f", "null", "-",
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        vals = [float(m) for m in re.findall(r"lavfi\.signalstats\.YAVG=([0-9]+(?:\.[0-9]+)?)", proc.stderr or "")]
        if len(vals) >= 2:
            diffs = [abs(vals[i] - vals[i - 1]) for i in range(1, len(vals))]
            strobe_flashes = int(sum(1 for d in diffs if d >= jump_threshold))
            max_luma_jump = round(max(diffs), 2)
            mean_luma = round(sum(vals) / len(vals), 2)
        elif vals:
            mean_luma = round(vals[0], 2)
    except Exception:
        pass

    green_ratio = 0.0
    neon_ratio = 0.0
    try:
        import numpy as np
        from PIL import Image

        dur = _probe_video_duration(video_path) or 3.0
        stamps = [round(dur * f, 2) for f in (0.15, 0.50, 0.85)]
        with tempfile.TemporaryDirectory(prefix="bhealth_") as td:
            td_p = Path(td)
            for idx_s, ts in enumerate(stamps):
                fp = td_p / f"f{idx_s}.jpg"
                subprocess.run(
                    [
                        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                        "-ss", f"{ts:.2f}", "-i", str(video_path),
                        "-frames:v", "1", "-vf", "scale=160:-1", str(fp),
                    ],
                    check=False,
                )
                if not fp.exists():
                    continue
                arr = np.asarray(Image.open(fp).convert("RGB"), dtype=np.float32)
                r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
                px = float(max(1, r.size))
                # Chroma-green screen detection (G dominant and bright)
                g_mask = (g > 135.0) & (g > r * 1.38) & (g > b * 1.38)
                green_ratio = max(green_ratio, float(np.sum(g_mask)) / px)
                # Saturated neon-cyan / neon-magenta CGI glow detection
                cmax = np.maximum(np.maximum(r, g), b)
                cmin = np.minimum(np.minimum(r, g), b)
                chroma = cmax - cmin
                v = cmax / 255.0
                s = np.where(cmax > 1e-6, chroma / np.maximum(cmax, 1e-6), 0.0)
                hue = np.zeros_like(cmax)
                nz = chroma > 1e-6
                hue = np.where(nz & (cmax == r), (60.0 * ((g - b) / np.maximum(chroma, 1e-6))) % 360.0, hue)
                hue = np.where(nz & (cmax == g), (60.0 * ((b - r) / np.maximum(chroma, 1e-6)) + 120.0) % 360.0, hue)
                hue = np.where(nz & (cmax == b), (60.0 * ((r - g) / np.maximum(chroma, 1e-6)) + 240.0) % 360.0, hue)
                n_mask = (s > 0.80) & (v > 0.78) & (((hue >= 170.0) & (hue <= 210.0)) | ((hue >= 285.0) & (hue <= 340.0)))
                neon_ratio = max(neon_ratio, float(np.sum(n_mask)) / px)
    except Exception:
        pass

    green_fail = green_ratio > 0.18
    dark_warn = (mean_luma > 0.0) and (mean_luma < 45.0) and (not allow_dark)
    neon_warn = neon_ratio > 0.08
    return {
        "strobeFlashes": strobe_flashes,
        "maxLumaJump": max_luma_jump,
        "meanLuma": mean_luma,
        "greenScreenRatio": round(green_ratio, 4),
        "greenScreenFail": green_fail,
        "darkFrameWarn": dark_warn,
        "highSatNeonRatio": round(neon_ratio, 4),
        "neonCgiWarn": neon_warn,
    }


def detect_strobe_flash_metrics(video_path: Path, jump_threshold: float = 14.0) -> dict[str, Any]:
    """Backward-compatible wrapper around analyze_clip_visual_health()."""
    return analyze_clip_visual_health(video_path, jump_threshold=jump_threshold)


GRADE_PRESETS: dict[str, str] = {
    "daylight": "eq=contrast=1.04:brightness=0.03:saturation=0.96",
    "balanced": "eq=contrast=1.06:brightness=0.015:saturation=0.90",
    "moody": "eq=contrast=1.10:saturation=0.72",
}


def detect_letterbox_crop(
    src_path: Path,
    sample_sec: float = 1.0,
    duration_sec: float = 3.0,
    min_bar_px: int = 24,
) -> str | None:
    """Detect persistent black letterbox/pillarbox bars via ffmpeg `cropdetect`."""
    info = _probe_video_stream(src_path)
    src_w, src_h = info["width"], info["height"]
    if src_w < 160 or src_h < 120:
        return None
    try:
        proc = subprocess.run(
            [
                "ffmpeg", "-hide_banner", "-v", "info",
                "-ss", f"{max(0.0, sample_sec):.2f}",
                "-t", f"{max(0.5, min(6.0, duration_sec)):.2f}",
                "-i", str(src_path),
                "-vf", "fps=2,cropdetect=24:16:0",
                "-an", "-f", "null", "-",
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        matches = re.findall(r"crop=(\d+):(\d+):(\d+):(\d+)", proc.stderr or "")
        if not matches:
            return None
        # Use the most common detected crop box across sampled frames
        from collections import Counter

        (cw_s, ch_s, cx_s, cy_s), _ = Counter(matches).most_common(1)[0]
        cw, ch, cx, cy = int(cw_s), int(ch_s), int(cx_s), int(cy_s)
        # Guard against dark scenes over-cropping away genuine frame area
        if cw < int(src_w * 0.72) or ch < int(src_h * 0.65):
            return None
        bar_x = src_w - cw
        bar_y = src_h - ch
        if bar_x >= min_bar_px or bar_y >= min_bar_px:
            return f"crop={cw}:{ch}:{cx}:{cy}"
        return None
    except Exception:
        return None


def validate_and_clamp_clip_window(
    src: Path,
    start_sec: float,
    duration_sec: float,
    slow_mo: float = 1.0,
    seamless_loop: bool = False,
    loop_fade_sec: float = 0.5,
) -> tuple[float, float, bool]:
    """Fail fast on corrupt/unreadable raw clips and clamp startSec safely inside actual duration."""
    info = _probe_video_stream(src)
    src_dur = _probe_video_duration(src)
    if info["width"] <= 0 or info["height"] <= 0 or src_dur is None or src_dur < 1.2:
        raise ValueError(
            f"Corrupt or unreadable raw video {src.name} "
            f"(dims={info['width']}x{info['height']}, duration={src_dur})"
        )

    clamped_dur = max(2.5, min(9.0, float(duration_sec)))
    safe_start = max(0.0, float(start_sec))
    fade = max(0.25, min(1.0, float(loop_fade_sec)))
    speed = max(0.25, min(1.0, float(slow_mo)))

    needed_plain = clamped_dur * speed
    if src_dur < needed_plain + 0.05:
        max_possible = round((src_dur - 0.1) / speed, 2)
        if max_possible < 1.5:
            raise ValueError(f"Source clip {src.name} too short ({src_dur:.2f}s) for trim")
        clamped_dur = max(1.5, min(clamped_dur, max_possible))
        needed_plain = clamped_dur * speed

    needed_loop = (clamped_dur + fade) * speed
    can_loop = bool(seamless_loop and clamped_dur > fade * 2.5 and src_dur >= needed_loop + 0.05)
    needed = needed_loop if can_loop else needed_plain

    if safe_start + needed + 0.05 > src_dur:
        clamped_start = max(0.0, round(src_dur - needed - 0.12, 2))
        print(
            f"[broll_fetcher] clamped startSec for {src.name}: {safe_start:.2f}s -> {clamped_start:.2f}s "
            f"(source duration={src_dur:.2f}s, needed={needed:.2f}s)",
            file=sys.stderr,
        )
        safe_start = clamped_start

    return safe_start, clamped_dur, can_loop


def trim_and_grade_clip(
    src: Path,
    dst: Path,
    start_sec: float = 0.0,
    duration_sec: float = 6.5,
    vertical: bool = False,
    crf: int = 21,
    seamless_loop: bool = False,
    loop_fade_sec: float = 0.5,
    strict_hd: bool = True,
    slow_mo: float = 1.0,
    crop_x: float = 0.5,
    grade: str = "balanced",
    auto_cropdetect: bool = True,
    maxrate: str = "4.5M",
    allow_dark: bool = False,
) -> dict[str, Any]:
    """Trim clip to crisp Full-HD 1080p muted 30fps CFR H.264 with pre-baked LUT, focal cropX, visual health gate & safeStaggerSec."""
    dst.parent.mkdir(parents=True, exist_ok=True)
    src_info = _probe_video_stream(src)
    src_w, src_h = src_info["width"], src_info["height"]
    if strict_hd and src_w > 0 and src_h > 0:
        if vertical:
            if src_h < MIN_SOURCE_HEIGHT_VERTICAL and src_w < MIN_SOURCE_HEIGHT_VERTICAL:
                raise ValueError(
                    f"Source clip {src.name} is too low-res for sharp 9:16 HD ({src_w}x{src_h}; "
                    f"need height >= {MIN_SOURCE_HEIGHT_VERTICAL}p or 4K/portrait HD source)."
                )
        else:
            if src_w < MIN_SOURCE_WIDTH_LANDSCAPE or src_h < MIN_SOURCE_HEIGHT_LANDSCAPE:
                raise ValueError(
                    f"Source clip {src.name} is below HD floor ({src_w}x{src_h}; "
                    f"need >= {MIN_SOURCE_WIDTH_LANDSCAPE}x{MIN_SOURCE_HEIGHT_LANDSCAPE}, prefer 1920x1080+)."
                )

    fade = max(0.25, min(1.0, float(loop_fade_sec)))
    speed = max(0.25, min(1.0, float(slow_mo)))
    cx = max(0.0, min(1.0, float(crop_x)))
    safe_start, clamped_dur, use_seamless = validate_and_clamp_clip_window(
        src,
        start_sec=start_sec,
        duration_sec=duration_sec,
        slow_mo=speed,
        seamless_loop=seamless_loop,
        loop_fade_sec=fade,
    )
    grade_key = grade if grade in GRADE_PRESETS else "balanced"
    eq_filter = GRADE_PRESETS[grade_key]
    pts_filter = f"setpts={(1.0 / speed):.4f}*PTS," if speed < 0.999 else ""
    # v12.4: Disable auto_cropdetect when sourceHeight < 1080 to avoid double-degrading 720p PD clips
    auto_crop = (
        detect_letterbox_crop(src, sample_sec=safe_start + 0.5, duration_sec=min(4.0, clamped_dur))
        if (auto_cropdetect and src_h >= 1080)
        else None
    )
    pre_crop = f"{auto_crop}," if auto_crop else ""
    if vertical:
        scale_crop = (
            f"{pre_crop}scale=1080:1920:flags=lanczos:force_original_aspect_ratio=increase,"
            f"crop=1080:1920:(iw-1080)*{cx:.3f}:(ih-1920)/2"
        )
    else:
        scale_crop = f"{pre_crop}scale=1920:1080:flags=lanczos:force_original_aspect_ratio=increase,crop=1920:1080"
    base_grade = (
        f"{pts_filter}{scale_crop},unsharp=5:5:0.35:3:3:0.0,fps=30,"
        f"{eq_filter},format=yuv420p"
    )
    color_tags = "setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv"
    rate_flags = ["-maxrate", maxrate, "-bufsize", "9M"] if maxrate else []

    if use_seamless:
        # Crossfade-wrap [0..fade] onto [clamped_dur..clamped_dur+fade] so frame(D) === frame(0)
        offset = round(clamped_dur - fade, 3)
        read_dur = round(clamped_dur + fade, 3)
        input_read_dur = round(read_dur * speed + 0.25, 2)
        fc = (
            f"[0:v]{base_grade},split[s1][s2];"
            f"[s1]trim=start={fade:.3f}:end={read_dur:.3f},setpts=PTS-STARTPTS[body];"
            f"[s2]trim=start=0:end={fade:.3f},setpts=PTS-STARTPTS[head];"
            f"[body][head]xfade=transition=fade:duration={fade:.3f}:offset={offset:.3f},"
            f"fps=30,format=yuv420p,{color_tags}[outv]"
        )
        cmd = [
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-ss", f"{safe_start:.2f}",
            "-i", str(src),
            "-t", f"{input_read_dur:.2f}",
            "-an",
            "-filter_complex", fc,
            "-map", "[outv]",
            "-t", f"{clamped_dur:.2f}",
            "-c:v", "libx264", "-preset", "medium", "-crf", str(crf),
            *rate_flags,
            "-profile:v", "high", "-pix_fmt", "yuv420p",
            "-r", "30", "-fps_mode", "cfr",
            "-movflags", "+faststart",
            str(dst),
        ]
    else:
        vf = f"{base_grade},{color_tags}"
        cmd = [
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-ss", f"{safe_start:.2f}",
            "-i", str(src),
            "-t", f"{round(clamped_dur * speed + 0.15, 2):.2f}",
            "-an",
            "-vf", vf,
            "-t", f"{clamped_dur:.2f}",
            "-c:v", "libx264", "-preset", "medium", "-crf", str(crf),
            *rate_flags,
            "-profile:v", "high", "-pix_fmt", "yuv420p",
            "-r", "30", "-fps_mode", "cfr",
            "-movflags", "+faststart",
            str(dst),
        ]
    subprocess.run(cmd, check=True)
    out_info = _probe_video_stream(dst)
    health = analyze_clip_visual_health(dst, allow_dark=allow_dark)
    if health.get("greenScreenFail"):
        dst.unlink(missing_ok=True)
        raise ValueError(
            f"Chroma-green stock clip rejected: {dst.name} "
            f"(greenScreenRatio={health['greenScreenRatio']:.2f} > 0.18)"
        )
    safe_stagger = round(max(0.0, min(2.5, clamped_dur - 4.0)), 2) if not vertical else 0.0
    return {
        "file": str(dst.relative_to(ROOT_DIR)).replace("\\", "/") if dst.is_relative_to(ROOT_DIR) else str(dst),
        "startSec": round(safe_start, 2),
        "durationSec": round(clamped_dur, 2),
        "safeStaggerSec": safe_stagger,
        "vertical": vertical,
        "width": out_info["width"] or (1080 if vertical else 1920),
        "height": out_info["height"] or (1920 if vertical else 1080),
        "sourceWidth": src_w,
        "sourceHeight": src_h,
        "bitrateKbps": out_info["bitrateKbps"],
        "crf": crf,
        "grade": grade_key,
        "slowMo": round(speed, 2),
        "cropX": round(cx, 2),
        "autoCrop": auto_crop,
        "seamlessLoop": use_seamless,
        "strobeFlashes": health["strobeFlashes"],
        "maxLumaJump": health["maxLumaJump"],
        "meanLuma": health.get("meanLuma", 0.0),
        "greenScreenRatio": health.get("greenScreenRatio", 0.0),
        "darkFrameWarn": health.get("darkFrameWarn", False),
        "highSatNeonRatio": health.get("highSatNeonRatio", 0.0),
        "neonCgiWarn": health.get("neonCgiWarn", False),
        "sizeBytes": dst.stat().st_size,
    }


def _build_vertical_crop_qa(vertical_clips: list[Path], out_path: Path) -> Path | None:
    """Extract 3 sample frames per vertical clip so 9:16 focal framing is visually verified before render."""
    if not vertical_clips:
        return None
    try:
        from PIL import Image, ImageDraw
    except ImportError:
        return None
    tile_w, tile_h, label_h = 240, 426, 26
    rows = len(vertical_clips)
    canvas = Image.new("RGB", (3 * tile_w, rows * (tile_h + label_h)), (9, 13, 20))
    draw = ImageDraw.Draw(canvas)
    with tempfile.TemporaryDirectory(prefix="vqa_") as tmp:
        tmp_dir = Path(tmp)
        for r, clip in enumerate(vertical_clips):
            dur = _probe_video_duration(clip) or 4.0
            stamps = [round(dur * f, 2) for f in (0.15, 0.50, 0.85)]
            for c, ts in enumerate(stamps):
                frame_png = tmp_dir / f"r{r}_c{c}.jpg"
                subprocess.run(
                    [
                        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                        "-ss", f"{ts:.2f}", "-i", str(clip),
                        "-frames:v", "1", "-vf", f"scale={tile_w}:{tile_h}", str(frame_png),
                    ],
                    check=False,
                )
                x = c * tile_w
                y = r * (tile_h + label_h)
                if frame_png.exists():
                    im = Image.open(frame_png).convert("RGB")
                    canvas.paste(im, (x, y))
                draw.rectangle([x, y + tile_h, x + tile_w, y + tile_h + label_h], fill=(14, 42, 77))
                draw.text((x + 6, y + tile_h + 6), f"{clip.stem[:20]} @{ts:.1f}s", fill=(242, 237, 228))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out_path, quality=90)
    return out_path


def _build_landscape_trim_qa(
    landscape_clips: list[Path],
    out_path: Path,
    clip_meta_by_name: dict[str, dict[str, Any]] | None = None,
) -> Path | None:
    """Extract 3 sample frames (15%/50%/85%) per landscape clip into landscape_trim_qa.jpg for Pass-1 visual audit."""
    if not landscape_clips:
        return None
    try:
        from PIL import Image, ImageDraw
    except ImportError:
        return None
    tile_w, tile_h, label_h = 320, 180, 26
    rows = len(landscape_clips)
    canvas = Image.new("RGB", (3 * tile_w, rows * (tile_h + label_h)), (9, 13, 20))
    draw = ImageDraw.Draw(canvas)
    meta_map = clip_meta_by_name or {}
    with tempfile.TemporaryDirectory(prefix="lqa_") as tmp:
        tmp_dir = Path(tmp)
        for r, clip in enumerate(landscape_clips):
            dur = _probe_video_duration(clip) or 6.0
            stamps = [round(dur * f, 2) for f in (0.15, 0.50, 0.85)]
            rmeta = meta_map.get(clip.name) or {}
            flags = []
            if rmeta.get("darkFrameWarn"):
                flags.append("DARK")
            if rmeta.get("neonCgiWarn"):
                flags.append("NEON")
            flag_str = f" [{' '.join(flags)}]" if flags else ""
            bar_col = (120, 32, 42) if flags else (14, 42, 77)
            for c, ts in enumerate(stamps):
                frame_jpg = tmp_dir / f"r{r}_c{c}.jpg"
                subprocess.run(
                    [
                        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                        "-ss", f"{ts:.2f}", "-i", str(clip),
                        "-frames:v", "1", "-vf", f"scale={tile_w}:{tile_h}", str(frame_jpg),
                    ],
                    check=False,
                )
                x = c * tile_w
                y = r * (tile_h + label_h)
                if frame_jpg.exists():
                    im = Image.open(frame_jpg).convert("RGB")
                    canvas.paste(im, (x, y))
                draw.rectangle([x, y + tile_h, x + tile_w, y + tile_h + label_h], fill=bar_col)
                lbl = f"{clip.stem[:24]} @{ts:.1f}s{flag_str if c == 0 else ''}"
                draw.text((x + 6, y + tile_h + 6), lbl[:44], fill=(242, 237, 228))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out_path, quality=88)
    return out_path


def _build_contact_sheet(
    candidates: list[dict[str, Any]],
    out_dir: Path,
    page_size: int = 12,
) -> list[Path]:
    """Paginate ALL candidate thumbnails into sheet.png, sheet_p2.png, ... (removes legacy 12-clip truncation)."""
    try:
        from PIL import Image, ImageDraw
    except ImportError:
        return []
    thumbs_dir = out_dir / "thumbs"
    thumbs_dir.mkdir(parents=True, exist_ok=True)
    tiles: list[tuple[str, Image.Image]] = []
    for idx, c in enumerate(candidates):
        t_url = c.get("thumbUrl")
        if not t_url:
            continue
        t_path = thumbs_dir / f"{idx:02d}_{c['id']}.jpg"
        try:
            _download_file(t_url, t_path, timeout=20)
            im = Image.open(t_path).convert("RGB").resize((360, 202))
            tiles.append((f"{c['id']} ({c['source']})", im))
        except Exception:
            continue
    if not tiles:
        return []
    cols = 3
    per_page = max(3, int(page_size))
    sheets: list[Path] = []
    for page_idx in range(0, len(tiles), per_page):
        chunk = tiles[page_idx : page_idx + per_page]
        rows = (len(chunk) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * 360, rows * 230), (14, 22, 36))
        draw = ImageDraw.Draw(sheet)
        for idx, (label, im) in enumerate(chunk):
            r, col = divmod(idx, cols)
            x, y = col * 360, r * 230
            sheet.paste(im, (x, y))
            draw.rectangle([x, y + 202, x + 360, y + 230], fill=(14, 42, 77))
            draw.text((x + 8, y + 208), label[:46], fill=(242, 237, 228))
        page_num = (page_idx // per_page) + 1
        sheet_path = out_dir / ("sheet.png" if page_num == 1 else f"sheet_p{page_num}.png")
        sheet.save(sheet_path)
        sheets.append(sheet_path)
    return sheets


def run_search_mode(episode: str, queries: list[str], per_query: int) -> Path:
    out_dir = ROOT_DIR / "out" / "broll_candidates" / episode
    out_dir.mkdir(parents=True, exist_ok=True)
    env = load_env_file()
    all_rows: list[dict[str, Any]] = []
    seen: set[str] = set()
    for q in queries:
        for row in search_all_sources(q, limit=per_query, env=env):
            if row["id"] not in seen:
                seen.add(row["id"])
                all_rows.append(row)
    cand_path = out_dir / "candidates.json"
    cand_path.write_text(json.dumps({"episode": episode, "queries": queries, "candidates": all_rows}, indent=2), encoding="utf-8")
    sheets = _build_contact_sheet(all_rows, out_dir)
    print(
        json.dumps(
            {
                "candidatesFile": str(cand_path),
                "count": len(all_rows),
                "contactSheet": str(sheets[0]) if sheets else None,
                "contactSheets": [str(s) for s in sheets],
            },
            indent=2,
        )
    )
    return cand_path


def run_trim_mode(
    episode: str,
    selections_path: Path,
    max_mb: float = MAX_EPISODE_MB,
    default_seamless_loop: bool = False,
    default_slow_mo: float = 1.0,
    default_crop_x: float = 0.5,
    only_clips: set[str] | None = None,
    max_clip_mb: float = 4.2,
    default_grade: str = "balanced",
    auto_cropdetect: bool = True,
    workers: int = 1,
    default_crf: int = 18,
    default_maxrate: str | None = None,
) -> Path:
    span_start = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    selections = json.loads(selections_path.read_text(encoding="utf-8"))
    if isinstance(selections, dict):
        selections = selections.get("selections", [])
    raw_dir = ROOT_DIR / "out" / "broll_raw" / episode
    media_dir = ROOT_DIR / "public" / "media" / episode
    manifest_path = media_dir / "broll_manifest.json"
    prior_by_name: dict[str, dict[str, Any]] = {}
    if only_clips and manifest_path.exists():
        try:
            prior_data = json.loads(manifest_path.read_text(encoding="utf-8"))
            for row in prior_data.get("clips", []):
                prior_by_name[Path(row["file"]).name] = row
        except Exception:
            prior_by_name = {}

    # Strict --only-clip: NEVER download or trim clips outside `only_clips`!
    prepared: list[tuple[int, dict[str, Any], str, Path | None, str]] = []
    for idx, sel in enumerate(selections, start=1):
        out_name = sel.get("outName") or f"broll_{idx:02d}.mp4"
        if not out_name.endswith(".mp4"):
            out_name += ".mp4"
        if only_clips and out_name not in only_clips:
            if (media_dir / out_name).exists() and out_name in prior_by_name:
                prepared.append((idx, sel, out_name, None, "reuse"))
            else:
                prepared.append((idx, sel, out_name, None, "skip"))
            continue
        raw_path = build_raw_cache_path(raw_dir, idx, out_name, sel["videoUrl"])
        if not raw_path.exists():
            _download_file(sel["videoUrl"], raw_path)
        prepared.append((idx, sel, out_name, raw_path, "trim"))

    trimmed_names = {out_name for _, _, out_name, _, mode in prepared if mode == "trim"}
    existing_other = [
        p for p in (media_dir.glob("broll_*.mp4") if media_dir.exists() else [])
        if p.name not in trimmed_names
    ]

    # Stage trims atomically inside temp dir; cap oversized individual clips before bumping sibling CRFs
    with tempfile.TemporaryDirectory(prefix=f"broll_stage_{episode}_") as stage_tmp:
        stage_dir = Path(stage_tmp)
        staged_paths: list[Path] = []
        manifest_clips: list[dict[str, Any]] = []

        def _process_one(item: tuple[int, dict[str, Any], str, Path | None, str], attempt_crf_bump: int, override_maxrate: str | None = None) -> tuple[Path | None, dict[str, Any] | None]:
            idx, sel, out_name, raw_path, mode = item
            if mode == "skip":
                return None, None
            if mode == "reuse":
                return None, prior_by_name[out_name]
            assert raw_path is not None
            dst_stage = stage_dir / out_name
            base_crf = min(24, int(sel.get("crf", default_crf)) + attempt_crf_bump)
            clip_cap = float(sel.get("maxClipMB", max_clip_mb))
            clip_grade = str(sel.get("grade", default_grade))
            clip_dur = float(sel.get("durationSec", 6.5))
            clip_mr = override_maxrate or sel.get("maxrate") or default_maxrate
            is_vertical_req = bool(sel.get("vertical", False)) or out_name.lower().endswith("_v.mp4")
            trim_kw: dict[str, Any] = {
                "src": raw_path,
                "dst": dst_stage,
                "start_sec": float(sel.get("startSec", 0.0)),
                "duration_sec": clip_dur,
                "vertical": is_vertical_req,
                "crf": base_crf,
                "seamless_loop": bool(sel.get("seamlessLoop", default_seamless_loop)),
                "slow_mo": float(sel.get("slowMo", default_slow_mo)),
                "crop_x": float(sel.get("cropX", default_crop_x)),
                "grade": clip_grade,
                "auto_cropdetect": auto_cropdetect,
            }
            if clip_mr:
                trim_kw["maxrate"] = str(clip_mr)
            if sel.get("allowDark"):
                trim_kw["allow_dark"] = True
            try:
                meta = trim_and_grade_clip(**trim_kw)
            except TypeError as exc:
                msg = str(exc)
                if ("maxrate" in msg and "maxrate" in trim_kw) or ("allow_dark" in msg and "allow_dark" in trim_kw):
                    trim_kw.pop("maxrate", None)
                    trim_kw.pop("allow_dark", None)
                    meta = trim_and_grade_clip(**trim_kw)
                else:
                    raise
            # v11.3 smooth per-clip budget guard: step gently (+2, +4, 24) and never re-encode clips already at crf >= 24
            for fallback_crf in (min(22, base_crf + 2), min(24, base_crf + 4), 24):
                if clip_cap > 0 and meta.get("sizeBytes", 0) / (1024 * 1024) > clip_cap and meta.get("crf", base_crf) < fallback_crf:
                    trim_kw["crf"] = fallback_crf
                    meta = trim_and_grade_clip(**trim_kw)
            if is_vertical_req and int(meta.get("height") or 0) <= int(meta.get("width") or 0):
                raise ValueError(
                    f"Portrait B-roll invariant failed for {out_name}: trimmed {meta.get('width')}x{meta.get('height')} (must be height > width)"
                )
            final_rel = f"public/media/{episode}/{out_name}"
            dur_val = float(meta.get("durationSec") or clip_dur)
            is_v = bool(meta.get("vertical", is_vertical_req))
            row = {
                **meta,
                "safeStaggerSec": meta.get(
                    "safeStaggerSec",
                    round(max(0.0, min(2.5, dur_val - 4.0)), 2) if not is_v else 0.0,
                ),
                "file": final_rel,
                "id": sel.get("id", f"clip_{idx:02d}"),
                "source": sel.get("source", "unknown"),
                "license": sel.get("license", "Free Commercial / Public Domain"),
                "sourceUrl": sel.get("sourceUrl", ""),
                "query": sel.get("query", ""),
            }
            return dst_stage, row

        max_workers = max(1, int(workers))
        staged_by_name: dict[str, Path] = {}
        rows_by_name: dict[str, dict[str, Any]] = {}
        item_by_name = {out_name: it for it in prepared for out_name in (it[2],)}

        def _run_batch(items: list[tuple[int, dict[str, Any], str, Path | None, str]], crf_bump: int, override_mr: str | None = None) -> None:
            if max_workers > 1 and len(items) > 1:
                with ThreadPoolExecutor(max_workers=max_workers) as pool:
                    batch_res = list(pool.map(lambda it: _process_one(it, crf_bump, override_mr), items))
            else:
                batch_res = [_process_one(it, crf_bump, override_mr) for it in items]
            for st_path, row in batch_res:
                if row is not None:
                    rname = Path(row["file"]).name
                    rows_by_name[rname] = row
                    if st_path is not None:
                        staged_by_name[rname] = st_path

        _run_batch(prepared, 0)
        base_mr_val = float(re.sub(r"[^0-9.]", "", str(default_maxrate or "4.5M")) or "4.5")
        retry_steps = [
            (2, f"{min(base_mr_val * 0.85, 3.2):.1f}M"),
            (3, f"{min(base_mr_val * 0.72, 2.5):.1f}M"),
        ]
        for retry_bump, retry_mr in retry_steps:
            staged_paths = list(staged_by_name.values())
            try:
                enforce_episode_budget(existing_other + staged_paths, max_mb=max_mb)
                break
            except ValueError as exc:
                per_clip = sorted(
                    ((n, round(p.stat().st_size / (1024 * 1024), 2), rows_by_name.get(n, {}).get("crf", 21)) for n, p in staged_by_name.items()),
                    key=lambda x: x[1],
                    reverse=True,
                )
                print(f"[broll_fetcher] budget retry +{retry_bump} maxrate={retry_mr} ({exc}); top clips MB: {per_clip[:6]}", file=sys.stderr)
                # Re-encode only clips exceeding fair share per clip
                fair_mb = max(1.6, (max_mb * 0.92) / max(1, len(staged_by_name)))
                reencode_items = [
                    item_by_name[n]
                    for n, mb, _ in per_clip
                    if mb > fair_mb and n in item_by_name and item_by_name[n][4] == "trim"
                ]
                if not reencode_items:
                    raise
                _run_batch(reencode_items, retry_bump, retry_mr)

        staged_paths = list(staged_by_name.values())
        enforce_episode_budget(existing_other + staged_paths, max_mb=max_mb)
        manifest_clips = list(rows_by_name.values())

        # Preserve any existing prior manifest rows not in current selections when running strict --only-clip
        if only_clips and prior_by_name:
            included_names = {Path(c["file"]).name for c in manifest_clips}
            for pname, prow in prior_by_name.items():
                if pname not in included_names and (media_dir / pname).exists():
                    manifest_clips.append(prow)

        # Only promote staged clips + manifest once entire combined episode budget passes
        media_dir.mkdir(parents=True, exist_ok=True)
        for sp in staged_paths:
            target = media_dir / sp.name
            shutil.move(str(sp), str(target))

        all_ep_clips = [media_dir / Path(c["file"]).name for c in manifest_clips]
        # Auto-emit frame-0 *_poster.jpg fallback JPEGs for every trimmed clip (v12.6 Ep42 upgrade)
        for clip_p in all_ep_clips:
            if not clip_p.exists():
                continue
            poster_p = clip_p.with_name(f"{clip_p.stem}_poster.jpg")
            if clip_p.name in trimmed_names or not poster_p.exists():
                subprocess.run(
                    [
                        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                        "-ss", "0.20", "-i", str(clip_p),
                        "-frames:v", "1", "-q:v", "4", str(poster_p),
                    ],
                    check=False,
                )
        vertical_clips = [media_dir / Path(c["file"]).name for c in manifest_clips if c.get("vertical")]
        landscape_clips = [media_dir / Path(c["file"]).name for c in manifest_clips if not c.get("vertical")]
        meta_by_name = {Path(c["file"]).name: c for c in manifest_clips}
        qa_base = ROOT_DIR / "out" / "broll_candidates" / episode
        vqa_path = _build_vertical_crop_qa(vertical_clips, qa_base / "vertical_crop_qa.jpg")
        lqa_path = _build_landscape_trim_qa(landscape_clips, qa_base / "landscape_trim_qa.jpg", clip_meta_by_name=meta_by_name)

        total_mb = round(sum(p.stat().st_size for p in all_ep_clips if p.exists()) / (1024 * 1024), 2)
        manifest_path.write_text(
            json.dumps({"episode": episode, "totalMB": total_mb, "maxMB": max_mb, "clips": manifest_clips}, indent=2),
            encoding="utf-8",
        )

        try:
            from episode_timer import record_span  # noqa: E402

            span_end = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            record_span(
                episode,
                "broll_trim",
                "compute",
                span_start,
                span_end,
                meta={"clipCount": len(manifest_clips), "totalMB": total_mb},
            )
        except Exception:
            pass

        print(
            json.dumps(
                {
                    "manifest": str(manifest_path),
                    "clipCount": len(manifest_clips),
                    "totalMB": total_mb,
                    "verticalCropQa": str(vqa_path) if vqa_path else None,
                    "landscapeTrimQa": str(lqa_path) if lqa_path else None,
                },
                indent=2,
            )
        )
        return manifest_path


def main() -> None:
    ap = argparse.ArgumentParser(description="Blueprint Earth v9.2 Free Autonomous B-Roll Fetcher")
    ap.add_argument("--mode", choices=["search", "trim"], required=True)
    ap.add_argument("--episode", required=True)
    ap.add_argument("--queries", nargs="+", default=[])
    ap.add_argument("--per-query", type=int, default=3)
    ap.add_argument("--selections", default="")
    ap.add_argument("--max-mb", type=float, default=MAX_EPISODE_MB)
    ap.add_argument("--max-clip-mb", type=float, default=4.2, help="Per-clip MB cap so 1 high-entropy clip never bumps sibling CRFs")
    ap.add_argument("--seamless-loop", action="store_true", help="Opt-in ONLY for static textures/clouds; avoid on moving camera B-roll")
    ap.add_argument("--slow-mo", type=float, default=1.0, help="Optional slow-motion speed factor (0.25-1.0) to tame fast motion/strobe lamps")
    ap.add_argument("--crop-x", type=float, default=0.5, help="Default horizontal focal crop offset (0.0 left .. 0.5 center .. 1.0 right) for vertical 9:16 trims")
    ap.add_argument("--grade", choices=["daylight", "balanced", "moody"], default="balanced", help="Pre-baked color LUT preset (daylight/balanced/moody)")
    ap.add_argument("--only-clip", default="", help="Comma-separated outName(s) to trim incrementally while reusing unchanged clips")
    ap.add_argument("--no-cropdetect", action="store_true", help="Disable automatic ffmpeg cropdetect letterbox stripping")
    ap.add_argument("--crf", type=int, default=21, help="Base H.264 CRF for single-pass trims (default 21)")
    ap.add_argument("--maxrate", default="", help="Optional VBV maxrate override (e.g. 3.0M or 4.5M)")
    ap.add_argument("--workers", type=int, default=3, help="Parallel FFmpeg trim workers (default 3)")
    args = ap.parse_args()
    if args.mode == "search":
        if not args.queries:
            raise SystemExit("--queries required for --mode search")
        run_search_mode(args.episode, args.queries, args.per_query)
    else:
        if not args.selections:
            raise SystemExit("--selections required for --mode trim")
        only_set = {c.strip() for c in args.only_clip.split(",") if c.strip()} or None
        run_trim_mode(
            args.episode,
            Path(args.selections),
            max_mb=args.max_mb,
            default_seamless_loop=args.seamless_loop,
            default_slow_mo=args.slow_mo,
            default_crop_x=args.crop_x,
            only_clips=only_set,
            max_clip_mb=args.max_clip_mb,
            default_grade=args.grade,
            auto_cropdetect=not args.no_cropdetect,
            workers=args.workers,
            default_crf=args.crf,
            default_maxrate=(args.maxrate.strip() or None),
        )


if __name__ == "__main__":
    main()
