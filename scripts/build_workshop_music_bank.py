#!/usr/bin/env python3
"""Blueprint Earth v12 — $0 Real Instrumental Workshop Music Bank Builder.

Builds the curated 3-track full-groove Curious Field Engineer instrumental bank in
`public/audio/bpe_workshop/` (`Planeteer Reaction`, `Driving Concern`, `Arpent`) with
vocal-pocket mastering EQ (-3 dB @ 1.6 kHz, 2-pass linear -16 LUFS, 48 kHz stereo
128 kbps MP3, zero baked outro fade-out, <= 12 MB total) and SHA-256 `manifest.json`
(`version: "v12"`). Permanently deletes & bans 7 mismatched legacy tracks.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import subprocess
import tempfile
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
BANK_DIR = ROOT_DIR / "public" / "audio" / "bpe_workshop"
MANIFEST_PATH = BANK_DIR / "manifest.json"
USER_AGENT = "BlueprintEarthMusicBank/12.0 (+https://youtube.com/@itsBlueprintEarth)"
CC0_LICENSE = "CC0 1.0 Universal (Public Domain Dedication — https://creativecommons.org/publicdomain/zero/1.0/)"
MAX_BANK_BYTES = 12 * 1024 * 1024  # 12 MB public-repo budget for full-groove bank

BANNED_BPE_BGM_FILES: tuple[str, ...] = (
    "bgm_curious_workshop.mp3",
    "bgm_curious_workshop_b.mp3",
    "bgm_blueprint_focus.mp3",
    "bgm_blueprint_focus_b.mp3",
    "bgm_tension_probe_b.mp3",
    "bgm_discovery_lift.mp3",
    "bgm_discovery_lift_b.mp3",
)

BANNED_BPE_BGM_TITLES: tuple[str, ...] = (
    "Limit 70",
    "From Page to Practice",
    "Chronos",
    "Screen Saver",
    "Hidden Truth",
    "Meditating Beat",
    "Horizon Flare",
)

BANNED_TRACKS_MANIFEST: list[dict[str, str]] = [
    {
        "file": "bgm_blueprint_focus.mp3",
        "title": "Chronos",
        "artist": "Alexander Nakarada (FreePD CC0)",
        "reason": "Permanently banned (v12 / EP19): 90s Eurodance synth rave clashes with engineering documentary tone.",
    },
    {
        "file": "bgm_tension_probe_b.mp3",
        "title": "Hidden Truth",
        "artist": "Rafael Krux (FreePD CC0)",
        "reason": "Permanently banned (v12 / EP19): melodramatic true-crime thriller underscore clashes with BPE tone.",
    },
    {
        "file": "bgm_curious_workshop.mp3",
        "title": "Limit 70",
        "artist": "Kevin MacLeod (FreePD CC0)",
        "reason": "Permanently banned (v12 / EP19): arcade chiptune bleeps clash with BPE documentary identity.",
    },
    {
        "file": "bgm_blueprint_focus_b.mp3",
        "title": "Screen Saver",
        "artist": "Kevin MacLeod (FreePD CC0)",
        "reason": "Permanently banned (v12 / EP19): generic elevator Muzak drains narrative momentum.",
    },
    {
        "file": "bgm_discovery_lift.mp3",
        "title": "Meditating Beat",
        "artist": "Kevin MacLeod (FreePD CC0)",
        "reason": "Permanently banned (v12 / EP19): spa/yoga ambient mismatches engineering payoffs.",
    },
    {
        "file": "bgm_curious_workshop_b.mp3",
        "title": "From Page to Practice",
        "artist": "Bryan Teoh (FreePD CC0)",
        "reason": "Permanently banned (v12): thin acoustic filler retired during user curation.",
    },
    {
        "file": "bgm_discovery_lift_b.mp3",
        "title": "Horizon Flare",
        "artist": "Alexander Nakarada (FreePD CC0)",
        "reason": "Permanently banned (v12): dramatic swells retired during user curation.",
    },
]

# Deterministic 3-episode single-track cross-episode rotation (v12.3 / EP21+: 1 continuous track per episode).
BPE_SINGLE_TRACK_CYCLE: tuple[str, ...] = (
    "bgm_bpe_anchor.mp3",
    "bgm_bpe_drive.mp3",
    "bgm_bpe_resolve.mp3",
)

# Legacy v12 (EP19-EP20) 2-act rotation pairs retained for historical backward compatibility.
BPE_ROTATION_CYCLES: tuple[tuple[str, str], ...] = (
    ("bgm_bpe_drive.mp3", "bgm_bpe_anchor.mp3"),
    ("bgm_bpe_anchor.mp3", "bgm_bpe_resolve.mp3"),
    ("bgm_bpe_resolve.mp3", "bgm_bpe_drive.mp3"),
)

CURATED_CC0_SLOTS: list[dict[str, Any]] = [
    {
        "id": "bpe_anchor",
        "file": "bgm_bpe_anchor.mp3",
        "mood": "anchor",
        "variant": "a",
        "rank": 1,
        "sourceName": "Planeteer Reaction.mp3",
        "title": "Planeteer Reaction",
        "artist": "Bryan Teoh (FreePD CC0)",
        "bpm": 116,
        "startSec": 0.5,
        "durationSec": 239.5,
        "loopStartSec": 6.0,
    },
    {
        "id": "bpe_drive",
        "file": "bgm_bpe_drive.mp3",
        "mood": "drive",
        "variant": "a",
        "rank": 2,
        "sourceName": "Driving Concern.mp3",
        "title": "Driving Concern",
        "artist": "Kevin MacLeod (FreePD CC0)",
        "bpm": 116,
        "startSec": 1.5,
        "durationSec": 186.5,
        "loopStartSec": 6.0,
    },
    {
        "id": "bpe_resolve",
        "file": "bgm_bpe_resolve.mp3",
        "mood": "resolve",
        "variant": "a",
        "rank": 3,
        "sourceName": "Arpent.mp3",
        "title": "Arpent",
        "artist": "Kevin MacLeod (FreePD CC0)",
        "bpm": 120,
        "startSec": 0.5,
        "durationSec": 155.5,
        "loopStartSec": 4.0,
    },
]

CC0_MIRROR_BASES = (
    "https://raw.githubusercontent.com/SoundSafari/CC0-1.0-Music/main/freepd.com/",
    "https://archive.org/download/abook-music-freepd-cc0/",
)


def _download_cc0_source(source_name: str, dst_path: Path, cache_dir: Path | None = None) -> tuple[Path, str]:
    primary_url = CC0_MIRROR_BASES[0] + urllib.parse.quote(source_name)
    if cache_dir is not None:
        cached = cache_dir / source_name
        if cached.exists() and cached.stat().st_size > 10_000:
            dst_path.write_bytes(cached.read_bytes())
            return dst_path, primary_url

    last_err: Exception | None = None
    for base in CC0_MIRROR_BASES:
        url = base + urllib.parse.quote(source_name)
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=45) as resp:
                data = resp.read()
            if len(data) < 10_000:
                raise RuntimeError(f"Downloaded payload too small ({len(data)} bytes)")
            dst_path.write_bytes(data)
            return dst_path, url
        except Exception as exc:
            last_err = exc
    raise RuntimeError(f"Failed downloading CC0 source '{source_name}': {last_err}")


def _probe_duration_and_lra(audio_path: Path) -> tuple[float, float | None, float | None]:
    p = subprocess.run(
        ["ffprobe", "-v", "error", "-print_format", "json", "-show_format", str(audio_path)],
        capture_output=True,
        text=True,
        check=True,
    )
    dur = float(json.loads(p.stdout)["format"]["duration"])
    e = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", str(audio_path), "-af", "ebur128=framelog=quiet", "-f", "null", "-"],
        capture_output=True,
        text=True,
        check=False,
    )
    mi = re.findall(r"I:\s*(-?[0-9.]+)\s*LUFS", e.stderr or "")
    ml = re.findall(r"LRA:\s*([0-9.]+)\s*LU", e.stderr or "")
    return round(dur, 2), (float(mi[-1]) if mi else None), (float(ml[-1]) if ml else None)


def master_track_for_bank(
    src_audio: Path,
    dst_mp3: Path,
    *,
    duration_sec: float | None = None,
    start_sec: float = 0.0,
    bitrate: str = "128k",
    bake_edge_fades: bool = False,
) -> dict[str, Any]:
    """Trim to clean full-groove length (no outro fade hole), carve vocal pocket (-3 dB @ 1.6 kHz), 2-pass linear -16 LUFS."""
    dst_mp3.parent.mkdir(parents=True, exist_ok=True)
    p = subprocess.run(
        ["ffprobe", "-v", "error", "-print_format", "json", "-show_format", str(src_audio)],
        capture_output=True,
        text=True,
        check=True,
    )
    src_dur = float(json.loads(p.stdout)["format"]["duration"])
    target_dur = float(duration_sec) if duration_sec is not None else max(30.0, src_dur - start_sec - 4.0)
    eff_start = start_sec if (src_dur - start_sec) >= min(target_dur, 30.0) else 0.0
    eff_dur = min(target_dur, max(30.0, src_dur - eff_start - 0.5))

    edge_fades = (
        f"afade=t=in:st=0:d=0.6,afade=t=out:st={max(1.0, eff_dur - 2.2):.2f}:d=2.2,"
        if bake_edge_fades
        else f"afade=t=in:st=0:d=0.05,afade=t=out:st={max(0.5, eff_dur - 0.05):.2f}:d=0.05,"
    )
    pre_af = (
        f"atrim=start={eff_start:.2f}:duration={eff_dur:.2f},asetpts=PTS-STARTPTS,"
        "highpass=f=38,"
        "equalizer=f=110:width_type=q:w=0.8:g=1.0,"
        "equalizer=f=1600:width_type=q:w=0.9:g=-3.0,"
        "equalizer=f=3000:width_type=q:w=1.0:g=-1.2,"
        f"{edge_fades.rstrip(',')}"
    )
    # Pass 1: measure loudnorm stats for accurate 2-pass linear normalization at -16.0 LUFS
    p1 = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-nostats", "-i", str(src_audio),
            "-vn", "-af", f"{pre_af},loudnorm=I=-16:TP=-2.0:LRA=8:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    m_json = re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr or "", re.S)
    if m_json:
        st = json.loads(m_json[-1])
        ln_filter = (
            f"loudnorm=I=-16:TP=-2.0:LRA=8:linear=true"
            f":measured_I={st['input_i']}:measured_TP={st['input_tp']}"
            f":measured_LRA={st['input_lra']}:measured_thresh={st['input_thresh']}"
            f":offset={st['target_offset']}"
        )
    else:
        ln_filter = "loudnorm=I=-16:TP=-2.0:LRA=8"

    af = f"{pre_af},{ln_filter},aformat=sample_fmts=s16:sample_rates=48000:channel_layouts=stereo"
    cmd = [
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-i", str(src_audio),
        "-vn", "-map_metadata", "-1",
        "-af", af,
        "-ar", "48000", "-ac", "2",
        "-c:a", "libmp3lame", "-b:a", bitrate,
        str(dst_mp3),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg bank master failed for {src_audio.name}: {res.stderr[-500:]}")

    out_dur, out_lufs, out_lra = _probe_duration_and_lra(dst_mp3)
    raw = dst_mp3.read_bytes()
    return {
        "durationSec": out_dur,
        "integratedLufs": out_lufs,
        "lraLu": out_lra,
        "bytes": len(raw),
        "sha256": hashlib.sha256(raw).hexdigest(),
    }


def build_cc0_curated_bank(
    bank_dir: Path = BANK_DIR,
    cache_dir: Path | None = None,
    duration_sec: float | None = None,
    bitrate: str = "128k",
) -> dict[str, Any]:
    bank_dir.mkdir(parents=True, exist_ok=True)
    # Remove permanently banned & retired legacy files so only the 3 curated v12 tracks remain on disk
    for stale in (*BANNED_BPE_BGM_FILES, "bgm_tension_probe.mp3"):
        (bank_dir / stale).unlink(missing_ok=True)

    tracks: list[dict[str, Any]] = []
    with tempfile.TemporaryDirectory() as td:
        for slot in CURATED_CC0_SLOTS:
            raw_dl = Path(td) / slot["sourceName"]
            _, source_url = _download_cc0_source(slot["sourceName"], raw_dl, cache_dir=cache_dir)
            out_mp3 = bank_dir / slot["file"]
            slot_dur = duration_sec if duration_sec is not None else float(slot["durationSec"])
            meta = master_track_for_bank(
                raw_dl,
                out_mp3,
                duration_sec=slot_dur,
                start_sec=float(slot.get("startSec", 0.0)),
                bitrate=bitrate,
                bake_edge_fades=False,
            )
            tracks.append({
                "id": slot["id"],
                "file": slot["file"],
                "mood": slot["mood"],
                "variant": slot["variant"],
                "rank": slot["rank"],
                "title": slot["title"],
                "artist": slot["artist"],
                "bpm": slot["bpm"],
                "loopStartSec": float(slot.get("loopStartSec", 6.0)),
                "durationSec": meta["durationSec"],
                "integratedLufs": meta["integratedLufs"],
                "lraLu": meta["lraLu"],
                "bytes": meta["bytes"],
                "license": CC0_LICENSE,
                "sourceUrlOrGenerator": source_url,
                "sha256": meta["sha256"],
            })

    total_bytes = sum(int(t["bytes"]) for t in tracks)
    if total_bytes > MAX_BANK_BYTES:
        raise RuntimeError(f"Workshop bank exceeded {MAX_BANK_BYTES} bytes cap ({total_bytes} bytes)")

    manifest = {
        "version": "v12",
        "sourceMode": "cc0-curated",
        "totalBytes": total_bytes,
        "maxBytes": MAX_BANK_BYTES,
        "rotationCycles": [list(pair) for pair in BPE_ROTATION_CYCLES],
        "bannedTracks": BANNED_TRACKS_MANIFEST,
        "tracks": tracks,
    }
    (bank_dir / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    return manifest


def build_from_import_dir(
    input_dir: Path,
    bank_dir: Path = BANK_DIR,
    duration_sec: float = 86.0,
    bitrate: str = "128k",
    license_label: str = "User-supplied licensed instrumental (keep private if non-CC0)",
) -> dict[str, Any]:
    """Master user-supplied MP3/WAV tracks matched by slot id or target filename (e.g. workshop_a.mp3)."""
    if not input_dir.exists():
        raise FileNotFoundError(f"Missing import dir: {input_dir}")
    bank_dir.mkdir(parents=True, exist_ok=True)
    tracks: list[dict[str, Any]] = []
    for slot in CURATED_CC0_SLOTS:
        candidates = [
            input_dir / slot["file"],
            input_dir / f"{slot['mood']}_{slot['variant']}.mp3",
            input_dir / f"{slot['mood']}_{slot['variant']}.wav",
            input_dir / f"{slot['id']}.mp3",
            input_dir / f"{slot['id']}.wav",
        ]
        src = next((c for c in candidates if c.exists()), None)
        if src is None:
            continue
        out_mp3 = bank_dir / slot["file"]
        meta = master_track_for_bank(src, out_mp3, duration_sec=duration_sec, start_sec=0.0, bitrate=bitrate)
        tracks.append({
            "id": slot["id"],
            "file": slot["file"],
            "mood": slot["mood"],
            "variant": slot["variant"],
            "title": src.stem,
            "artist": "Custom Import",
            "bpm": slot["bpm"],
            "durationSec": meta["durationSec"],
            "integratedLufs": meta["integratedLufs"],
            "lraLu": meta["lraLu"],
            "bytes": meta["bytes"],
            "license": license_label,
            "sourceUrlOrGenerator": f"import-dir:{src.name}",
            "sha256": meta["sha256"],
        })
    if len(tracks) < 3:
        raise RuntimeError(f"import-dir matched only {len(tracks)} slot(s); need >= 3 (anchor/drive/resolve)")
    total_bytes = sum(int(t["bytes"]) for t in tracks)
    manifest = {
        "version": "v12",
        "sourceMode": "import-dir",
        "totalBytes": total_bytes,
        "maxBytes": MAX_BANK_BYTES,
        "rotationCycles": [list(pair) for pair in BPE_ROTATION_CYCLES],
        "bannedTracks": BANNED_TRACKS_MANIFEST,
        "tracks": tracks,
    }
    (bank_dir / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    return manifest


def main() -> None:
    ap = argparse.ArgumentParser(description="Blueprint Earth v12 $0 Real Instrumental Workshop Music Bank Builder")
    ap.add_argument("--mode", choices=["cc0-curated", "import-dir"], default="cc0-curated")
    ap.add_argument("--cache-dir", type=Path, default=None, help="Optional local cache dir containing FreePD MP3s")
    ap.add_argument("--input-dir", type=Path, default=None, help="Source dir for --mode import-dir")
    ap.add_argument("--bank-dir", type=Path, default=BANK_DIR)
    ap.add_argument("--duration-sec", type=float, default=None, help="Optional override duration (defaults to per-slot full groove length)")
    ap.add_argument("--bitrate", default="128k")
    args = ap.parse_args()

    if args.mode == "cc0-curated":
        manifest = build_cc0_curated_bank(
            bank_dir=args.bank_dir,
            cache_dir=args.cache_dir,
            duration_sec=args.duration_sec,
            bitrate=args.bitrate,
        )
    else:
        if not args.input_dir:
            raise SystemExit("--input-dir is required with --mode import-dir")
        manifest = build_from_import_dir(
            input_dir=args.input_dir,
            bank_dir=args.bank_dir,
            duration_sec=args.duration_sec,
            bitrate=args.bitrate,
        )
    print(json.dumps({
        "version": manifest["version"],
        "sourceMode": manifest["sourceMode"],
        "trackCount": len(manifest["tracks"]),
        "totalMB": round(manifest["totalBytes"] / (1024 * 1024), 2),
        "tracks": [
            {"id": t["id"], "file": t["file"], "title": t["title"], "lufs": t["integratedLufs"], "lra": t["lraLu"], "mb": round(t["bytes"] / (1024 * 1024), 2)}
            for t in manifest["tracks"]
        ],
    }, indent=2))


if __name__ == "__main__":
    main()
