#!/usr/bin/env python3
"""Blueprint Earth v9.0 — Zero-Key CC0 / Public Domain Documentary Audio & Foley Fetcher.

Searches and caches compact 48kHz stereo real-world ambience loops and foley hits
strictly verified as CC0 or Public Domain into `public/audio/cc0_bank/` (<= 8 MB cap):
  1. Wikimedia Commons Audio API (zero-key, strict CC0 / PD license verification)
  2. Internet Archive Public Domain Audio (zero-key)
  3. Freesound API v2 (optional `FREESOUND_API_KEY` in untracked `.env`, CC0 filter)

Usage:
  py scripts/audio_cc0_fetcher.py --mode search --query "ocean wind ambience"
  py scripts/audio_cc0_fetcher.py --mode fetch --preset documentary-starter
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
BANK_DIR = ROOT_DIR / "public" / "audio" / "cc0_bank"
MANIFEST_PATH = BANK_DIR / "cc0_audio_manifest.json"
USER_AGENT = "BlueprintEarthCC0Audio/9.0 (+https://youtube.com/@itsBlueprintEarth)"
MAX_BANK_BYTES = 8 * 1024 * 1024  # 8 MB hard public-repo budget
MAX_RAW_DOWNLOAD_BYTES = 40 * 1024 * 1024

DOCUMENTARY_STARTER_PRESETS: list[dict[str, Any]] = [
    {"id": "amb_wind_room", "query": "wind ambience recording", "kind": "ambience", "maxSec": 12.0},
    {"id": "amb_industrial_hum", "query": "industrial turbine machine hum", "kind": "ambience", "maxSec": 12.0},
    {"id": "amb_ocean_deep", "query": "ocean waves ambience", "kind": "ambience", "maxSec": 12.0},
    {"id": "foley_metal_latch", "query": "metal clang hit", "kind": "foley", "maxSec": 2.4},
    {"id": "foley_paper_turn", "query": "paper page turn", "kind": "foley", "maxSec": 1.6},
    {"id": "foley_camera_click", "query": "camera shutter click", "kind": "foley", "maxSec": 1.2},
]


def is_cc0_or_pd_license(license_name: str) -> bool:
    """Strictly allow CC0 / Public Domain audio only; reject CC-BY, NC, ND, SA, or unknown."""
    low = (license_name or "").strip().lower()
    if not low:
        return False
    reject_tokens = ("non-commercial", "noncommercial", "nc", "nd", "no-deriv", "not public domain", "copyrighted", "all rights reserved")
    if any(tok in low for tok in reject_tokens):
        return False
    if "cc0" in low or "zero" in low and "creative commons" in low:
        return True
    if "public domain" in low or "publicdomain" in low or low in ("pd", "pd-usgov", "pdm"):
        return True
    if re.search(r"\bpd[-_]", low):
        return True
    return False


def _load_env_key(name: str) -> str:
    val = os.getenv(name, "").strip()
    if val:
        return val
    env_path = ROOT_DIR / ".env"
    if env_path.exists():
        for raw in env_path.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            if k.strip() == name:
                return v.strip().strip('"').strip("'")
    return ""


def _fetch_json(url: str, headers: dict[str, str] | None = None, timeout: int = 20) -> Any:
    hdrs = {"User-Agent": USER_AGENT}
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, headers=hdrs)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def search_wikimedia_cc0_audio(query: str, limit: int = 8) -> list[dict[str, Any]]:
    q = urllib.parse.quote_plus(f"{query} filetype:audio")
    url = (
        "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search"
        f"&gsrnamespace=6&gsrlimit={max(6, min(limit * 3, 25))}&gsrsearch={q}"
        "&prop=imageinfo&iiprop=url|extmetadata|mime|size"
    )
    try:
        data = _fetch_json(url)
    except Exception:
        return []
    pages = (data.get("query") or {}).get("pages") or {}
    out: list[dict[str, Any]] = []
    for p in pages.values():
        infos = p.get("imageinfo") or []
        if not infos:
            continue
        ii = infos[0]
        mime = str(ii.get("mime") or "")
        if not mime.startswith("audio/") and mime not in ("application/ogg",):
            continue
        meta = ii.get("extmetadata") or {}
        lic = str((meta.get("LicenseShortName") or {}).get("value") or "")
        if not is_cc0_or_pd_license(lic):
            continue
        dl_url = str(ii.get("url") or "")
        if not dl_url:
            continue
        out.append({
            "source": "wikimedia_commons",
            "title": str(p.get("title") or query),
            "license": lic,
            "audioUrl": dl_url,
            "sizeBytes": int(ii.get("size") or 0),
        })
        if len(out) >= limit:
            break
    return out


def search_internet_archive_pd_audio(query: str, limit: int = 6) -> list[dict[str, Any]]:
    q = urllib.parse.quote_plus(f'({query}) AND mediatype:audio AND (licenseurl:*publicdomain* OR licenseurl:*zero*)')
    url = (
        f"https://archive.org/advancedsearch.php?q={q}"
        f"&fl[]=identifier,title,licenseurl&rows={max(4, limit * 2)}&output=json"
    )
    try:
        data = _fetch_json(url)
    except Exception:
        return []
    docs = (data.get("response") or {}).get("docs") or []
    out: list[dict[str, Any]] = []
    for d in docs:
        ident = str(d.get("identifier") or "")
        lic_url = str(d.get("licenseurl") or "")
        if not ident or not is_cc0_or_pd_license(lic_url.replace("zero/1.0", "cc0")):
            continue
        out.append({
            "source": "internet_archive",
            "title": str(d.get("title") or ident),
            "license": lic_url,
            "identifier": ident,
            "audioUrl": f"https://archive.org/metadata/{ident}",
        })
        if len(out) >= limit:
            break
    return out


def search_freesound_cc0(query: str, limit: int = 6, api_key: str | None = None) -> list[dict[str, Any]]:
    key = (api_key or _load_env_key("FREESOUND_API_KEY")).strip()
    if not key:
        return []
    q = urllib.parse.quote_plus(query)
    flt = urllib.parse.quote_plus('license:"Creative Commons 0" duration:[0.5 TO 30]')
    url = (
        f"https://freesound.org/apiv2/search/text/?query={q}&filter={flt}"
        f"&fields=id,name,license,duration,previews,url&page_size={max(4, limit)}&token={key}"
    )
    try:
        data = _fetch_json(url)
    except Exception:
        return []
    out: list[dict[str, Any]] = []
    for r in data.get("results") or []:
        lic = str(r.get("license") or "")
        if not is_cc0_or_pd_license(lic.replace("zero/1.0", "cc0")):
            continue
        previews = r.get("previews") or {}
        dl_url = previews.get("preview-hq-mp3") or previews.get("preview-lq-mp3")
        if not dl_url:
            continue
        out.append({
            "source": "freesound",
            "title": str(r.get("name") or query),
            "license": "CC0",
            "durationSec": float(r.get("duration") or 0.0),
            "audioUrl": dl_url,
            "sourceUrl": str(r.get("url") or ""),
        })
        if len(out) >= limit:
            break
    return out


def _download_bytes(url: str, dst: Path) -> Path:
    dst.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    written = 0
    tmp = dst.with_suffix(dst.suffix + ".part")
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            with open(tmp, "wb") as fh:
                while True:
                    chunk = resp.read(131072)
                    if not chunk:
                        break
                    written += len(chunk)
                    if written > MAX_RAW_DOWNLOAD_BYTES:
                        raise ValueError("Raw CC0 audio exceeded 40 MB safety cap")
                    fh.write(chunk)
        os.replace(tmp, dst)
    except Exception:
        tmp.unlink(missing_ok=True)
        raise
    return dst


def resolve_internet_archive_audio_url(identifier: str) -> str | None:
    """Resolve a direct downloadable audio file URL from an Internet Archive item identifier."""
    meta_url = f"https://archive.org/metadata/{urllib.parse.quote(identifier)}"
    try:
        meta = _fetch_json(meta_url, timeout=20)
    except Exception:
        return None
    files = meta.get("files") or []
    preferred_exts = (".mp3", ".ogg", ".oga", ".wav", ".flac")
    best: tuple[int, int, str] | None = None
    for f in files:
        name = str(f.get("name") or "")
        low = name.lower()
        if not any(low.endswith(ext) for ext in preferred_exts):
            continue
        if low.endswith("_vbr.mp3") and any(str(x.get("name") or "").lower().endswith(".mp3") for x in files):
            pass
        size = int(f.get("size") or 0)
        if size <= 1024 or size > MAX_RAW_DOWNLOAD_BYTES:
            continue
        ext_rank = next((i for i, e in enumerate(preferred_exts) if low.endswith(e)), 99)
        cand_tuple = (ext_rank, size, name)
        if best is None or cand_tuple < best:
            best = cand_tuple
    if not best:
        return None
    encoded_name = urllib.parse.quote(best[2])
    return f"https://archive.org/download/{urllib.parse.quote(identifier)}/{encoded_name}"


def normalize_cc0_clip(
    src_path: Path,
    dst_mp3: Path,
    max_sec: float = 12.0,
    kind: str = "ambience",
) -> dict[str, Any]:
    """Trim & normalize CC0 audio to compact 48kHz stereo 160kbps MP3 (gentle fades, -18 LUFS)."""
    dst_mp3.parent.mkdir(parents=True, exist_ok=True)
    fade_out = 0.6 if kind == "ambience" else 0.12
    # Convert to s16 PCM via aformat before libmp3lame to avoid Ubuntu 24.04 psymodel NaN assertions
    af = (
        f"atrim=0:{max_sec:.2f},asetpts=PTS-STARTPTS,"
        f"highpass=f=45,afade=t=in:st=0:d=0.05,afade=t=out:st={max(0.05, max_sec - fade_out):.2f}:d={fade_out:.2f},"
        "loudnorm=I=-18:TP=-2.0:LRA=11,"
        "aformat=sample_fmts=s16:sample_rates=48000:channel_layouts=stereo"
    )
    cmd = [
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-i", str(src_path),
        "-af", af,
        "-ar", "48000", "-ac", "2",
        "-c:a", "libmp3lame", "-b:a", "160k",
        str(dst_mp3),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if res.returncode != 0:
        # Safe fallback using dynaudnorm if loudnorm fails on very short/quiet input
        af_fb = (
            f"atrim=0:{max_sec:.2f},asetpts=PTS-STARTPTS,"
            f"highpass=f=45,afade=t=in:st=0:d=0.05,afade=t=out:st={max(0.05, max_sec - fade_out):.2f}:d={fade_out:.2f},"
            "dynaudnorm,aformat=sample_fmts=s16:sample_rates=48000:channel_layouts=stereo"
        )
        cmd_fb = [
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-i", str(src_path),
            "-af", af_fb,
            "-ar", "48000", "-ac", "2",
            "-c:a", "libmp3lame", "-b:a", "160k",
            str(dst_mp3),
        ]
        res = subprocess.run(cmd_fb, capture_output=True, text=True, check=False)
        if res.returncode != 0:
            raise RuntimeError(f"FFmpeg CC0 audio normalize failed: {res.stderr[-500:]}")
    raw_bytes = dst_mp3.read_bytes()
    return {
        "bytes": len(raw_bytes),
        "sha256": hashlib.sha256(raw_bytes).hexdigest(),
    }


def search_all_cc0(query: str, limit: int = 8) -> list[dict[str, Any]]:
    hits: list[dict[str, Any]] = []
    hits.extend(search_freesound_cc0(query, limit=limit))
    hits.extend(search_wikimedia_cc0_audio(query, limit=limit))
    hits.extend(search_internet_archive_pd_audio(query, limit=max(2, limit // 2)))
    return hits[:limit]


def fetch_preset_bank(
    bank_dir: Path = BANK_DIR,
    manifest_path: Path = MANIFEST_PATH,
    presets: list[dict[str, Any]] | None = None,
) -> dict[str, Any]:
    bank_dir.mkdir(parents=True, exist_ok=True)
    tmp_dir = ROOT_DIR / "out" / "cc0_audio_tmp"
    tmp_dir.mkdir(parents=True, exist_ok=True)
    targets = presets if presets is not None else DOCUMENTARY_STARTER_PRESETS
    existing = json.loads(manifest_path.read_text(encoding="utf-8")) if manifest_path.exists() else {"schemaVersion": 1, "clips": []}
    clips: list[dict[str, Any]] = list(existing.get("clips") or [])
    known_ids = {c.get("id") for c in clips}
    total_bytes = sum(int(c.get("bytes") or 0) for c in clips)

    fetched: list[str] = []
    skipped: list[str] = []
    for p in targets:
        cid = str(p["id"])
        if cid in known_ids:
            skipped.append(f"{cid}:already_cached")
            continue
        cands = search_all_cc0(str(p["query"]), limit=6)
        if not cands:
            skipped.append(f"{cid}:no_cc0_match")
            continue
        chosen_cand: dict[str, Any] | None = None
        dl_url: str | None = None
        for cand in cands:
            if cand["source"] == "internet_archive":
                ident = str(cand.get("identifier") or "")
                resolved = resolve_internet_archive_audio_url(ident) if ident else None
                if resolved:
                    chosen_cand = cand
                    dl_url = resolved
                    break
            else:
                chosen_cand = cand
                dl_url = str(cand.get("audioUrl") or "")
                if dl_url:
                    break
        if not chosen_cand or not dl_url:
            skipped.append(f"{cid}:no_downloadable_audio")
            continue
        raw_path = tmp_dir / f"{cid}.raw"
        dst_mp3 = bank_dir / f"{cid}.mp3"
        try:
            _download_bytes(dl_url, raw_path)
            meta = normalize_cc0_clip(raw_path, dst_mp3, max_sec=float(p.get("maxSec", 10.0)), kind=str(p.get("kind", "ambience")))
            if total_bytes + meta["bytes"] > MAX_BANK_BYTES:
                dst_mp3.unlink(missing_ok=True)
                skipped.append(f"{cid}:bank_cap_exceeded")
                continue
            total_bytes += meta["bytes"]
            clips.append({
                "id": cid,
                "file": f"audio/cc0_bank/{dst_mp3.name}",
                "kind": str(p.get("kind", "ambience")),
                "source": chosen_cand["source"],
                "license": chosen_cand["license"],
                "title": chosen_cand["title"],
                "sourceUrl": chosen_cand.get("sourceUrl") or dl_url,
                "bytes": meta["bytes"],
                "sha256": meta["sha256"],
            })
            known_ids.add(cid)
            fetched.append(cid)
        except Exception as exc:
            dst_mp3.unlink(missing_ok=True)
            skipped.append(f"{cid}:error:{exc}")
        finally:
            raw_path.unlink(missing_ok=True)

    payload = {
        "schemaVersion": 1,
        "totalBytes": total_bytes,
        "maxBytes": MAX_BANK_BYTES,
        "clips": clips,
    }
    manifest_path.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    return {"fetched": fetched, "skipped": skipped, "totalClips": len(clips), "totalBytes": total_bytes, "manifest": str(manifest_path)}


def main() -> None:
    ap = argparse.ArgumentParser(description="Blueprint Earth v9.0 CC0 / PD Audio Fetcher")
    ap.add_argument("--mode", choices=["search", "fetch"], required=True)
    ap.add_argument("--query", default="wind ambience")
    ap.add_argument("--preset", choices=["documentary-starter"], default="documentary-starter")
    ap.add_argument("--limit", type=int, default=6)
    args = ap.parse_args()

    if args.mode == "search":
        hits = search_all_cc0(args.query, limit=args.limit)
        print(json.dumps({"query": args.query, "count": len(hits), "hits": hits}, indent=2))
    else:
        res = fetch_preset_bank()
        print(json.dumps(res, indent=2))


if __name__ == "__main__":
    main()
