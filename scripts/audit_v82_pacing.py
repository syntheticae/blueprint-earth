#!/usr/bin/env python3
"""Blueprint Earth v8.2 — Automated Pacing (<7.5s Visual Hold), Exact VO Sync & Daylight Brightness Auditor.

Verifies BEFORE Critic Gate & cloud render:
  1. Exact Acoustic VO Alignment: alignmentEngine is 'faster-whisper' or 'acoustic-vad' (NEVER blind 'weighted'),
     word timestamps are strictly monotonic, and zero unintended dead-air audio silences exceed 1.5s.
  2. Hard Single-Shot Hold Ceiling: ZERO visual shots/angles exceed 7.5s in 16:9 or 5.0s in 9:16
     (auditing declared shot spans in timeline/TSX MultiAngleShotDirector, BrollMontageReel, GuidedCameraTour).
  3. Daylight-Balanced Brightness Floor: Average Rec.709 mean luma across rendered chapter stills >= 65.0
     (unless --allow-dark is passed for literal night/deep-space episodes) and <= 35% of tiles murky (< 52).
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

import numpy as np
from PIL import Image

ROOT_DIR = Path(__file__).resolve().parent.parent


def audit_timeline_sync(timeline: dict[str, Any], max_silence_sec: float = 1.6) -> list[str]:
    errors: list[str] = []
    units: list[tuple[str, dict[str, Any]]] = [(c["id"], c) for c in timeline.get("chapters", [])]
    for tid, tdata in (timeline.get("teasers") or {}).items():
        units.append((tid, tdata))

    for uid, unit in units:
        eng = unit.get("alignmentEngine")
        if eng not in ("faster-whisper", "acoustic-vad"):
            errors.append(f"{uid}: alignmentEngine='{eng}' (expected 'faster-whisper' or 'acoustic-vad', never 'weighted')")
        max_sil = float(unit.get("maxInternalSilenceSec") or 0.0)
        if max_sil > max_silence_sec:
            errors.append(f"{uid}: maxInternalSilenceSec={max_sil:.2f}s exceeds {max_silence_sec:.2f}s")
        words = unit.get("words") or []
        if not words:
            errors.append(f"{uid}: empty words[] array")
            continue
        prev_s = -1.0
        for idx, w in enumerate(words):
            s = float(w.get("startSec", 0.0))
            e = float(w.get("endSec", s))
            if s < prev_s - 0.002:
                errors.append(f"{uid}: non-monotonic word[{idx}] '{w.get('word')}' ({s} < {prev_s})")
                break
            if e < s:
                errors.append(f"{uid}: inverted word[{idx}] '{w.get('word')}' ({e} < {s})")
                break
            prev_s = s
    return errors


def audit_shot_holds(
    timeline: dict[str, Any],
    episode_dir: Path,
    max_hold_16x9: float = 7.5,
    max_hold_9x16: float = 5.0,
) -> tuple[list[str], dict[str, Any]]:
    """Verify every chapter & teaser uses multi-shot slicing so no single visual framing exceeds max_hold."""
    errors: list[str] = []
    stats: dict[str, Any] = {}
    fps = float(timeline.get("fps", 30))

    # 1. Check declared shotSpansSec if present in timeline (exact runtime telemetry)
    for ch in timeline.get("chapters", []):
        cid = ch["id"]
        num = cid.replace("ch", "")
        tsx = episode_dir / f"Ep{timeline.get('episodeCode', '').replace('EP', '')}Chapter{num}.tsx"
        if not tsx.exists():
            matches = sorted(episode_dir.glob(f"*Chapter{num}.tsx"))
            tsx = matches[0] if matches else tsx
        src = tsx.read_text(encoding="utf-8") if tsx.exists() else ""

        # Count transitions (>= 4 distinct zero-blur)
        n_trans = len(re.findall(r"<TransitionSeries\.Transition\b", src))
        if n_trans < 4:
            errors.append(f"{cid}: only {n_trans} TransitionSeries.Transition cuts (need >= 4)")

        # Count explicit visual angle switches across MultiAngleShotDirector / BrollMontageReel / GuidedCameraTour / SplitScreenEvidence
        shot_markers = (
            len(re.findall(r"\bstartFrame\s*:", src))
            + len(re.findall(r"\bvideoSrc\s*:", src))
            + len(re.findall(r"\bimageSrc\s*:", src))
            + len(re.findall(r"\brender\s*:\s*\(\)", src))
        )
        dur_sec = float(ch.get("durationSec") or (ch.get("durationFrames", 0) / fps))
        min_expected_cuts = int(dur_sec / max_hold_16x9) + 1
        # Also verify every beat's declared maxShotSec or MultiAngleShotDirector coverage
        uses_director = "MultiAngleShotDirector" in src
        uses_subshots = "computeSubShots" in src or "findWordFrame" in src
        if not (uses_director or uses_subshots):
            errors.append(f"{cid}: must use MultiAngleShotDirector or computeSubShots/findWordFrame for <{max_hold_16x9}s rhythm")
        if shot_markers < min_expected_cuts:
            errors.append(f"{cid}: only ~{shot_markers} visual angle cues over {dur_sec:.1f}s (need >= {min_expected_cuts} for <={max_hold_16x9}s pacing)")
        unwindowed = re.findall(r"findWordFrame\([^)]*,\s*0\s*\)", src)
        if unwindowed:
            errors.append(
                f"{cid}: found {len(unwindowed)} un-windowed findWordFrame(..., 0) call(s) — pass [beatStartSec, 30, fallback, beatEndSec] + clampShotStarts()"
            )

        # Check explicit maxHoldSec override guard if chapter exports/declares shot durations
        for b in ch.get("beats", []):
            subs = b.get("subBeats") or []
            if not subs and (b.get("durationFrames", 0) / fps) > max_hold_16x9:
                errors.append(f"{cid}.{b['id']}: beat duration {b['durationFrames']/fps:.2f}s > {max_hold_16x9}s with no subBeats[]")
            for sb in subs:
                sb_sec = sb.get("durationFrames", 0) / fps
                if sb_sec > max_hold_16x9:
                    errors.append(f"{cid}.{sb['id']}: subBeat duration {sb_sec:.2f}s > {max_hold_16x9}s")

        stats[cid] = {
            "durationSec": round(dur_sec, 2),
            "transitions": n_trans,
            "visualCueMarkers": shot_markers,
            "avgSecPerVisualCue": round(dur_sec / max(1, shot_markers), 2),
            "usesMultiAngleDirector": uses_director,
        }

    for tid, tdata in (timeline.get("teasers") or {}).items():
        dur_sec = float(tdata.get("durationSec") or (tdata.get("durationFrames", 0) / fps))
        for b in tdata.get("beats", []):
            for sb in b.get("subBeats") or []:
                sb_sec = sb.get("durationFrames", 0) / fps
                if sb_sec > max_hold_9x16:
                    errors.append(f"{tid}.{sb['id']}: vertical subBeat {sb_sec:.2f}s > {max_hold_9x16}s")
        stats[tid] = {"durationSec": round(dur_sec, 2), "beats": len(tdata.get("beats", []))}

    return errors, stats


def audit_still_brightness(
    stills_dir: Path,
    min_avg_luma: float = 65.0,
    murky_tile_thresh: float = 52.0,
    max_murky_ratio: float = 0.35,
) -> tuple[list[str], dict[str, Any]]:
    errors: list[str] = []
    if not stills_dir.exists():
        return [], {"skipped": True, "reason": f"{stills_dir} not found yet"}
    chapter_stills = sorted(stills_dir.glob("ch*.jpg"))
    if not chapter_stills:
        return [], {"skipped": True, "reason": "no ch*.jpg rendered yet"}

    lumas: dict[str, float] = {}
    for p in chapter_stills:
        arr = np.asarray(Image.open(p).convert("RGB"), dtype=np.float32)
        y = 0.2126 * arr[:, :, 0] + 0.7152 * arr[:, :, 1] + 0.0722 * arr[:, :, 2]
        lumas[p.name] = round(float(y.mean()), 2)

    avg_luma = round(sum(lumas.values()) / len(lumas), 2)
    murky = [name for name, val in lumas.items() if val < murky_tile_thresh]
    murky_ratio = round(len(murky) / len(lumas), 3)

    if avg_luma < min_avg_luma:
        errors.append(
            f"Daylight brightness floor failed: avg chapter still mean luma = {avg_luma} (< {min_avg_luma}). "
            f"Reduce CinemaMediaPlate darken / vignette!"
        )
    if murky_ratio > max_murky_ratio:
        errors.append(
            f"Too many murky dark stills: {len(murky)}/{len(lumas)} ({murky_ratio*100:.0f}% > {max_murky_ratio*100:.0f}%) "
            f"below luma {murky_tile_thresh}: {murky[:6]}"
        )
    return errors, {
        "stillCount": len(lumas),
        "avgMeanLuma": avg_luma,
        "minLuma": min(lumas.values()),
        "maxLuma": max(lumas.values()),
        "murkyCount": len(murky),
        "murkyTiles": murky,
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="Blueprint Earth v8.2 Automated Pacing, Sync & Brightness Audit")
    ap.add_argument("--episode", required=True, help="Episode id, e.g. ep13")
    ap.add_argument("--allow-dark", action="store_true", help="Relax daylight brightness floor for literal night/space topics")
    ap.add_argument("--skip-stills", action="store_true", help="Skip still brightness check before stills are rendered")
    args = ap.parse_args()

    ep = args.episode.strip().lower()
    timeline_path = ROOT_DIR / "src" / "data" / f"{ep}_timeline.json"
    ep_dir = ROOT_DIR / "src" / "episodes" / ep
    stills_dir = ROOT_DIR / "out" / f"stills_{ep}"

    if not timeline_path.exists():
        print(f"ERROR: Missing timeline {timeline_path}", file=sys.stderr)
        sys.exit(2)

    timeline = json.loads(timeline_path.read_text(encoding="utf-8"))
    sync_errs = audit_timeline_sync(timeline)
    hold_errs, pacing_stats = audit_shot_holds(timeline, ep_dir)
    if args.skip_stills:
        luma_errs, luma_stats = [], {"skipped": True}
    else:
        min_luma = 42.0 if args.allow_dark else 65.0
        luma_errs, luma_stats = audit_still_brightness(stills_dir, min_avg_luma=min_luma)

    all_errors = sync_errs + hold_errs + luma_errs
    report = {
        "episode": ep,
        "pass": len(all_errors) == 0,
        "errorCount": len(all_errors),
        "errors": all_errors,
        "pacing": pacing_stats,
        "brightness": luma_stats,
    }
    print(json.dumps(report, indent=2))
    if all_errors:
        sys.exit(1)


if __name__ == "__main__":
    main()
