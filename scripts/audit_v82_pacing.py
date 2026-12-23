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
import subprocess
import sys
from pathlib import Path
from typing import Any

import numpy as np
from PIL import Image

ROOT_DIR = Path(__file__).resolve().parent.parent


PROMO_OUTRO_RX = re.compile(
    r"\b(watch the full|full episode|see the full|subscribe to blueprint earth|check out our channel)\b",
    re.IGNORECASE,
)


def _iter_vertical_units(timeline: dict[str, Any]) -> list[tuple[str, dict[str, Any], str]]:
    """Return `(unit_id, unit_data, kind)` for both `teasers` and `shorts` (dict or list)."""
    out: list[tuple[str, dict[str, Any], str]] = []
    for field, kind in (("teasers", "teaser"), ("shorts", "short")):
        raw = timeline.get(field)
        if isinstance(raw, dict):
            for uid, udata in raw.items():
                if isinstance(udata, dict):
                    out.append((str(uid), udata, kind))
        elif isinstance(raw, list):
            for idx, udata in enumerate(raw, start=1):
                if isinstance(udata, dict):
                    out.append((str(udata.get("id") or f"{kind}{idx}"), udata, kind))
    return out


def audit_timeline_sync(timeline: dict[str, Any], max_silence_sec: float = 1.6) -> list[str]:
    errors: list[str] = []
    units: list[tuple[str, dict[str, Any]]] = [(c["id"], c) for c in timeline.get("chapters", [])]
    for uid, udata, _kind in _iter_vertical_units(timeline):
        units.append((uid, udata))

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

    for tid, tdata, _kind in _iter_vertical_units(timeline):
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


# v9.0 Audit Helpers (Ep15+: anti-slideshow, clean 16:9 + dual SRT, 3D/visual diversity, audio LRA)

def parse_episode_number(ep: str) -> int:
    m = re.search(r"(\d+)", ep or "")
    return int(m.group(1)) if m else 0


def measure_audio_lra(audio_path: Path) -> float | None:
    """Measure EBU R128 Loudness Range (LRA in LU) using ffmpeg `ebur128`."""
    if not audio_path.exists():
        return None
    try:
        proc = subprocess.run(
            ["ffmpeg", "-hide_banner", "-i", str(audio_path), "-vn", "-af", "ebur128=framelog=quiet", "-f", "null", "-"],
            capture_output=True,
            text=True,
            check=False,
        )
        m = re.findall(r"LRA:\s*([0-9]+(?:\.[0-9]+)?)\s*LU", proc.stderr or "")
        return float(m[-1]) if m else None
    except Exception:
        return None


def audit_v9_craft(
    timeline: dict[str, Any],
    episode_dir: Path,
    final_dir: Path,
    max_match_cut_16x9: int = 2,
    max_phrase_slam_ratio: float = 0.35,
    max_broll_reuse: int = 2,
    min_hook_cuts_30s: int = 7,
    allow_missing_id_srt: bool = False,
) -> tuple[list[str], dict[str, Any]]:
    """Enforce Blueprint Earth v9.0 anti-slideshow, clean-16:9-SRT, 3D/editorial diversity & packaging bars."""
    errors: list[str] = []
    warnings: list[str] = []
    ep_code = str(timeline.get("episodeCode", "")).upper()
    ep_digits = ep_code.replace("EP", "")
    ep_cap = f"Ep{ep_digits}" if ep_digits else episode_dir.name.capitalize()

    ch_files = sorted(episode_dir.glob("*Chapter0[1-6].tsx"))
    ts_files = sorted(episode_dir.glob("*Teaser*Vertical.tsx"))
    short_files = sorted(episode_dir.glob("*Short*Vertical.tsx"))
    thumb_files = sorted(episode_dir.glob("*Thumbnail*.tsx"))

    all_ch_src = "\n".join(p.read_text(encoding="utf-8") for p in ch_files)
    total_match_cut_16x9 = 0
    total_phrase_slams = 0
    total_directed_shots = 0
    broll_counts: dict[str, int] = {}
    ch01_opening_shots = 0

    for idx, ch_path in enumerate(ch_files, start=1):
        src = ch_path.read_text(encoding="utf-8")
        mc_count = len(re.findall(r"<KineticMatchCutCard\b", src))
        ps_count = len(re.findall(r"<KineticPhraseSlam\b", src))
        shot_count = max(1, len(re.findall(r"\brender\s*:\s*\(\)", src)))
        total_match_cut_16x9 += mc_count
        total_phrase_slams += ps_count
        total_directed_shots += shot_count

        # 1. Clean 16:9 Cinema: zero burned-in DocumentarySubtitles unless mode="none"
        for m in re.finditer(r"<DocumentarySubtitles\b([^>]*)/>", src, re.S):
            attrs = m.group(1)
            if 'mode="none"' not in attrs and "mode='none'" not in attrs:
                errors.append(f"{ch_path.name}: burned-in <DocumentarySubtitles> forbidden in v9 16:9 (use mode='none' or omit; export .srt sidecars)")

        # 2. Track broll_*.mp4 clip reuse across 16:9 chapters
        for broll_name in re.findall(r"broll_[A-Za-z0-9_]+\.mp4", src):
            broll_counts[broll_name] = broll_counts.get(broll_name, 0) + 1

        # 3. Opening 30s visual velocity in Ch01 (beat 0+1 heuristic via render: () / Montage clips)
        if idx == 1 or "Chapter01" in ch_path.name:
            first_chunk = src.split("BEAT 03")[0] if "BEAT 03" in src else src[: len(src) // 2]
            ch01_opening_shots = (
                len(re.findall(r"\brender\s*:\s*\(\)", first_chunk))
                + len(re.findall(r"\bvideoSrc\s*:", first_chunk))
            )

    if total_match_cut_16x9 > max_match_cut_16x9:
        errors.append(
            f"v9 anti-slideshow violation: {total_match_cut_16x9} <KineticMatchCutCard> in 16:9 (cap <= {max_match_cut_16x9})"
        )

    phrase_ratio = total_phrase_slams / max(1, total_directed_shots)
    if phrase_ratio > max_phrase_slam_ratio:
        errors.append(
            f"v9 anti-text-spam violation: KineticPhraseSlam used on {total_phrase_slams}/{total_directed_shots} "
            f"shots ({phrase_ratio*100:.0f}% > {max_phrase_slam_ratio*100:.0f}% cap)"
        )

    overused_broll = {k: v for k, v in broll_counts.items() if v > max_broll_reuse}
    for clip_name, cnt in sorted(overused_broll.items()):
        errors.append(f"v9 B-roll repetition violation: {clip_name} used {cnt}x in 16:9 chapters (cap <= {max_broll_reuse}x)")

    if ch_files and ch01_opening_shots < min_hook_cuts_30s:
        errors.append(
            f"v9 Ch01 hook velocity too slow: only ~{ch01_opening_shots} visual cues in opening 30s (need >= {min_hook_cuts_30s})"
        )

    # 4. v9.1 Vertical suite guard: 1x Funnel Teaser + 2x Standalone Explainer Shorts (0 blank cards in opening 15s, 0 promo outro)
    if ch_files:
        if len(ts_files) < 1:
            errors.append("v9.1 vertical suite violation: missing *Teaser*Vertical.tsx (need >= 1 Launch Funnel Teaser)")
        if len(short_files) < 2:
            errors.append(f"v9.1 vertical suite violation: only {len(short_files)} *Short*Vertical.tsx (need >= 2 Standalone Explainer Shorts)")

    def _audit_vertical_tsx(v_path: Path, is_short: bool) -> dict[str, Any]:
        v_src = v_path.read_text(encoding="utf-8")
        mc_total = len(re.findall(r"<KineticMatchCutCard\b", v_src))
        # Split before BEAT 03 (approx first 15s of a 32-68s vertical)
        early = v_src.split("BEAT 03")[0] if "BEAT 03" in v_src else v_src[: len(v_src) // 2]
        mc_early = len(re.findall(r"<KineticMatchCutCard\b", early))
        early_shots = len(re.findall(r"\brender\s*:\s*\(\)", early))
        if mc_early > 0:
            errors.append(f"{v_path.name}: {mc_early} blank <KineticMatchCutCard> in opening 15s of Short (must be 0)")
        if mc_total > 1:
            errors.append(f"{v_path.name}: {mc_total} <KineticMatchCutCard> in Short (cap <= 1)")
        if early_shots < 4:
            errors.append(f"{v_path.name}: only {early_shots} visual shots in opening 12-15s of Short (need >= 4)")
        promo_hit = None
        if is_short:
            tail_src = v_src.split("BEAT 04")[-1] if "BEAT 04" in v_src else v_src[int(len(v_src) * 0.7):]
            m_promo = PROMO_OUTRO_RX.search(tail_src)
            if m_promo:
                promo_hit = m_promo.group(0)
                errors.append(f"{v_path.name}: forbidden dead-stop promo outro '{promo_hit}' in Standalone Explainer Short (use seamless loop)")
        info: dict[str, Any] = {"matchCutEarly": mc_early, "matchCutTotal": mc_total, "earlyShots": early_shots}
        if is_short:
            info["promoOutroHit"] = promo_hit
        return info

    teaser_stats: dict[str, Any] = {p.name: _audit_vertical_tsx(p, is_short=False) for p in ts_files}
    short_stats: dict[str, Any] = {p.name: _audit_vertical_tsx(p, is_short=True) for p in short_files}

    # Check timeline `shorts` duration window (42-75s) and final 25% spoken words for dead-stop promo outro
    fps = float(timeline.get("fps", 30))
    for sid, sdata, kind in _iter_vertical_units(timeline):
        if kind != "short":
            continue
        dur_sec = float(sdata.get("durationSec") or (float(sdata.get("durationFrames", 0)) / fps))
        if dur_sec > 0 and not (42.0 <= dur_sec <= 75.0):
            errors.append(f"v9.1 Short duration out of range: {sid}={dur_sec:.1f}s (target 50-68s, allowed 42-75s)")
        words = sdata.get("words") or []
        if words:
            tail_start = int(len(words) * 0.75)
            tail_text = " ".join(str(w.get("word", "")).strip() for w in words[tail_start:])
            m_promo = PROMO_OUTRO_RX.search(tail_text)
            if m_promo:
                errors.append(f"{sid}: forbidden spoken dead-stop promo outro '{m_promo.group(0)}' in final 25% of Short")
        short_stats.setdefault(sid, {})["durationSec"] = round(dur_sec, 2)

    # 5. Mandatory v9 visual storytelling & 3D CAD diversity across the episode
    has_anchor = "SpatialProgressAnchor" in all_ch_src
    has_3d = ("Blueprint3DFieldStage" in all_ch_src) or ("Blueprint3DCutawayStage" in all_ch_src)
    has_evidence = any(
        sym in all_ch_src
        for sym in (
            "PrimarySourceProofCard",
            "ScientificEvidenceOverlay",
            "CircularMagnifierLoupe",
            "PeriodicElementTile",
            "CleanSpectrumChart",
            "LogScaleRuler",
        )
    )
    has_studio_scale = ("StudioLightCanvas" in all_ch_src) or ("VisualMultiplicationStage" in all_ch_src)
    if ch_files:
        if not has_anchor:
            errors.append("v9 diversity violation: missing recurring <SpatialProgressAnchor> across episode chapters")
        if not has_3d:
            errors.append("v9 diversity violation: missing 3D CAD scene (<Blueprint3DFieldStage> or <Blueprint3DCutawayStage>)")
        if not has_evidence:
            errors.append("v9 diversity violation: missing <PrimarySourceProofCard> or scientific evidence overlay")
        if not has_studio_scale:
            errors.append("v9 diversity violation: missing <StudioLightCanvas> or <VisualMultiplicationStage>")

    # 6. Dual-language SRT sidecar check (supports Final/Episode XX/ and flat test fixtures)
    ep_num = int("".join(ch for ch in ep_cap if ch.isdigit()) or "0")
    sub_dir = final_dir / f"Episode {ep_num:02d}" if ep_num > 0 else final_dir
    en_sub, en_flat = sub_dir / f"{ep_cap}_Master_16x9.en.srt", final_dir / f"{ep_cap}_Master_16x9.en.srt"
    id_sub, id_flat = sub_dir / f"{ep_cap}_Master_16x9.id.srt", final_dir / f"{ep_cap}_Master_16x9.id.srt"
    en_srt = en_sub if en_sub.exists() else en_flat
    id_srt = id_sub if id_sub.exists() else id_flat
    if not en_srt.exists() or en_srt.stat().st_size < 20:
        errors.append(f"v9 SRT missing/empty: {en_srt} (run scripts/srt_exporter.py --episode {ep_cap.lower()})")
    if not id_srt.exists() or id_srt.stat().st_size < 20:
        msg = f"v9 Indonesian SRT missing/empty: {id_srt}"
        if allow_missing_id_srt:
            warnings.append(msg)
        else:
            errors.append(msg)

    # 7. Thumbnail v2 archetype check
    uses_thumb_v2 = any("BespokeThumbnailV2" in p.read_text(encoding="utf-8") for p in thumb_files)
    if thumb_files and not uses_thumb_v2:
        warnings.append("Thumbnail does not use <BespokeThumbnailV2> (0-4 word rotating v9 archetypes recommended)")

    return errors, {
        "matchCut16x9": total_match_cut_16x9,
        "phraseSlams16x9": total_phrase_slams,
        "directedShots16x9": total_directed_shots,
        "phraseSlamRatio": round(phrase_ratio, 3),
        "brollReuseCounts": broll_counts,
        "ch01OpeningShotCues": ch01_opening_shots,
        "teasers": teaser_stats,
        "shorts": short_stats,
        "diversity": {
            "spatialProgressAnchor": has_anchor,
            "blueprint3DStage": has_3d,
            "proofOrScientificEvidence": has_evidence,
            "studioLightOrMultiplication": has_studio_scale,
            "bespokeThumbnailV2": uses_thumb_v2,
        },
        "enSrtPresent": en_srt.exists() and en_srt.stat().st_size >= 20,
        "idSrtPresent": id_srt.exists() and id_srt.stat().st_size >= 20,
        "warnings": warnings,
    }


# v9.2 Pre-Still Static Quality Gate (<2s before rendering stills / invoking Critic)

DEV_JARGON_RX = re.compile(
    r"\b(SINGLE[- ]PASS\s+3D|dpr\s*=\s*\{?\s*1\s*\}?|swangle|MultiAngleShotDirector|KineticMatchCutCard|ThreeCanvas|Remotion)\b",
    re.IGNORECASE,
)

UI_STRING_PROP_RX = re.compile(
    r"\b(?:eyebrow|title|headline|subTag|label|formula|metricTag|pointerLabel|caption|phrase)\s*=\s*(?:\"([^\"]*)\"|'([^']*)'|\{\s*\"([^\"]*)\"\s*\}|\{\s*'([^']*)'\s*\})"
)

RAW_SUBSCRIPT_RX = re.compile(r"\b[A-Za-z]{1,4}_[A-Za-z0-9]{1,5}\b")

DARK_SIM_BG_RX = re.compile(
    r"backgroundColor\s*:\s*['\"]#(0[0-9A-Fa-f]{5}|1[0-1][0-9A-Fa-f]{4})['\"]"
)
LIGHT_OR_CYAN_SIM_BG_RX = re.compile(
    r"backgroundColor\s*:\s*['\"]#([Ff][0-9A-Fa-f]{5}|[Ee][0-9A-Fa-f]{5}|163[Cc]6[Bb]|1[4-9][3-9][0-9A-Fa-f]{3}|0[Ee]2[Aa]4[Dd])['\"]"
)


def _count_editorial_words(text: str) -> int:
    tokens = [t for t in re.split(r"[\s•·—–|/]+", (text or "").strip()) if re.search(r"[A-Za-z0-9]", t)]
    return len(tokens)


def _split_beat_blocks(tsx_src: str) -> dict[int, str]:
    """Extract `{beat_index_0based: source_slice}` from `{/* BEAT 01... */}` or `// BEAT 01` comments."""
    matches = list(re.finditer(r"(?:/\*|//)\s*BEAT\s+0?(\d+)\b", tsx_src, re.IGNORECASE))
    if not matches:
        return {}
    blocks: dict[int, str] = {}
    for i, m in enumerate(matches):
        b_idx = int(m.group(1)) - 1
        start = m.start()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(tsx_src)
        blocks[b_idx] = tsx_src[start:end]
    return blocks


def _count_block_shots(block_src: str) -> int:
    """Count distinct visual shots inside one beat slice (MultiAngleShotDirector + BrollMontageReel clips)."""
    renders = len(re.findall(r"\brender\s*:\s*\(\)", block_src))
    montage_blocks = re.findall(r"<BrollMontageReel\b[\s\S]*?/>", block_src)
    extra_montage = 0
    for mb in montage_blocks:
        clips_n = len(re.findall(r"\b(?:videoSrc|src)\s*:\s*['\"][^'\"]+['\"]", mb))
        if clips_n > 1:
            extra_montage += clips_n - 1
    if renders > 0:
        return renders + extra_montage
    montage_clips = len(re.findall(r"\b(?:videoSrc|src)\s*:\s*['\"][^'\"]+['\"]", block_src))
    if montage_clips > 0:
        return montage_clips
    return 1


def audit_pre_still_static(
    timeline: dict[str, Any],
    episode_dir: Path,
    *,
    allow_dark: bool = False,
    max_thumb_words: int = 4,
    max_hold_16x9: float = 7.5,
    max_hold_9x16: float = 5.0,
    min_hook_cuts_30s: int = 7,
    min_reveal_pauses_v92: int = 6,
) -> tuple[list[str], dict[str, Any]]:
    """Fast (<2s) static pre-still audit catching mechanical visual/pacing/copy defects before rendering stills."""
    errors: list[str] = []
    warnings: list[str] = []
    fps = float(timeline.get("fps", 30))
    ep_code = str(timeline.get("episodeCode", "")).upper()
    ep_num = parse_episode_number(ep_code or episode_dir.name)

    # 1. Thumbnail <= 4 words check (`BespokeThumbnailV2` headline + subTag)
    thumb_word_counts: dict[str, int] = {}
    for tp in sorted(episode_dir.glob("*Thumbnail*.tsx")):
        src = tp.read_text(encoding="utf-8")
        if "BespokeThumbnailV2" not in src:
            continue
        hl_m = re.search(r"\bheadline\s*=\s*(?:\"([^\"]*)\"|'([^']*)')", src)
        st_m = re.search(r"\bsubTag\s*=\s*(?:\"([^\"]*)\"|'([^']*)')", src)
        hl = (hl_m.group(1) or hl_m.group(2)) if hl_m else ""
        st = (st_m.group(1) or st_m.group(2)) if st_m else ""
        words_n = _count_editorial_words(hl) + _count_editorial_words(st)
        thumb_word_counts[tp.name] = words_n
        if words_n > max_thumb_words:
            errors.append(
                f"{tp.name}: BespokeThumbnailV2 has {words_n} words ('{hl}' + '{st}') > {max_thumb_words}-word cap"
            )

    # 2. Forbidden developer jargon & raw underscore subscripts in viewer-facing UI props
    dev_leaks: list[str] = []
    subscript_leaks: list[str] = []
    for tsx in sorted(episode_dir.glob("*.tsx")):
        src = tsx.read_text(encoding="utf-8")
        for m in UI_STRING_PROP_RX.finditer(src):
            val = next((g for g in m.groups() if g is not None), "")
            if not val:
                continue
            j_hit = DEV_JARGON_RX.search(val)
            if j_hit:
                dev_leaks.append(f"{tsx.name}: '{j_hit.group(0)}' in \"{val[:60]}\"")
            sub_hit = RAW_SUBSCRIPT_RX.search(val)
            if sub_hit and not val.lower().startswith(("media/", "audio/", "http")):
                subscript_leaks.append(f"{tsx.name}: raw subscript '{sub_hit.group(0)}' in \"{val[:60]}\"")
    for leak in dev_leaks:
        errors.append(f"v9.2 dev-jargon leak in viewer UI: {leak}")
    for leak in subscript_leaks:
        errors.append(f"v9.2 raw formula subscript in viewer UI (use Unicode subscript/plain label): {leak}")

    # 3. Per-beat exact shot hold ceiling + Ch01 0-30s actual shot velocity
    per_beat_breaches: list[str] = []
    ch01_30s_shots = 0
    for ch in timeline.get("chapters", []):
        cid = ch["id"]
        num = cid.replace("ch", "")
        matches = sorted(episode_dir.glob(f"*Chapter{num}.tsx"))
        if not matches:
            continue
        ch_src = matches[0].read_text(encoding="utf-8")
        blocks = _split_beat_blocks(ch_src)
        for b_idx, beat in enumerate(ch.get("beats", [])):
            if b_idx not in blocks:
                continue
            b_dur = float(beat.get("durationFrames", 0)) / fps
            shots_n = _count_block_shots(blocks[b_idx])
            avg_shot = b_dur / max(1, shots_n)
            if avg_shot > max_hold_16x9 + 0.05:
                per_beat_breaches.append(
                    f"{cid}.b{b_idx + 1:02d}: {b_dur:.1f}s / {shots_n} shot(s) = {avg_shot:.2f}s > {max_hold_16x9}s"
                )
            if cid == "ch01":
                b_start_sec = float(beat.get("startFrame", 0)) / fps
                b_end_sec = b_start_sec + b_dur
                if b_start_sec < 30.0:
                    overlap = min(30.0, b_end_sec) - b_start_sec
                    frac = min(1.0, max(0.0, overlap / max(0.1, b_dur)))
                    ch01_30s_shots += max(1, int(round(shots_n * frac)))

    for uid, udata, kind in _iter_vertical_units(timeline):
        cap_name = uid[:1].upper() + uid[1:]
        v_matches = sorted(episode_dir.glob(f"*{cap_name}Vertical.tsx"))
        if not v_matches:
            continue
        v_src = v_matches[0].read_text(encoding="utf-8")
        blocks = _split_beat_blocks(v_src)
        for b_idx, beat in enumerate(udata.get("beats", [])):
            if b_idx not in blocks:
                continue
            b_dur = float(beat.get("durationFrames", 0)) / fps
            shots_n = _count_block_shots(blocks[b_idx])
            avg_shot = b_dur / max(1, shots_n)
            if avg_shot > max_hold_9x16 + 0.05:
                per_beat_breaches.append(
                    f"{uid}.b{b_idx + 1:02d}: {b_dur:.1f}s / {shots_n} shot(s) = {avg_shot:.2f}s > {max_hold_9x16}s"
                )

    for breach in per_beat_breaches:
        errors.append(f"v9.2 per-beat shot hold ceiling exceeded: {breach}")
    if timeline.get("chapters") and ch01_30s_shots > 0 and ch01_30s_shots < min_hook_cuts_30s:
        errors.append(
            f"v9.2 Ch01 0-30s opening shot velocity too slow: ~{ch01_30s_shots} cuts in first 30s (need >= {min_hook_cuts_30s})"
        )

    # 4. Daylight-first custom simulator ratio guard (prevents murky first-pass dark-navy sims)
    sim_dark_hits = 0
    sim_bright_hits = 0
    for sim_file in sorted(episode_dir.glob("*Sim*.tsx")):
        s_src = sim_file.read_text(encoding="utf-8")
        sim_dark_hits += len(DARK_SIM_BG_RX.findall(s_src))
        sim_bright_hits += len(LIGHT_OR_CYAN_SIM_BG_RX.findall(s_src))
    total_sim_bgs = sim_dark_hits + sim_bright_hits
    if not allow_dark and total_sim_bgs > 0 and (sim_dark_hits / total_sim_bgs) > 0.50:
        errors.append(
            f"v9.2 dark-sim dominance: {sim_dark_hits}/{total_sim_bgs} custom sim canvases use dark background "
            f"(default to Museum Paper #F4F1EA/#F7F6F2 or bright Cyanotype #163C6B)"
        )

    # 5. Dramatic reveal breathing pauses (>= 1.6s) for true EBU R128 3-sec window LRA >= 4.0 LU
    reveal_pauses = 0
    for ch in timeline.get("chapters", []):
        for p in ch.get("pauses") or []:
            if float(p.get("durationSec", 0.0)) >= 1.55:
                reveal_pauses += 1
        for win in ch.get("pauseWindowsSec") or []:
            if isinstance(win, (list, tuple)) and len(win) == 2 and (float(win[1]) - float(win[0])) >= 1.8:
                reveal_pauses += 1
    if timeline.get("chapters") and reveal_pauses < min_reveal_pauses_v92:
        msg = (
            f"v9.2 dynamic audio breath check: only {reveal_pauses} reveal pause window(s) >= 1.6s across chapters "
            f"(need >= {min_reveal_pauses_v92} [[PAUSE:1.8..2.2]] holds for mixed-master LRA >= 4.0 LU)"
        )
        if ep_num >= 16:
            errors.append(msg)
        else:
            warnings.append(msg)

    return errors, {
        "thumbnailWordCounts": thumb_word_counts,
        "devJargonLeaks": dev_leaks,
        "rawSubscriptLeaks": subscript_leaks,
        "perBeatBreaches": per_beat_breaches,
        "ch01First30sCuts": ch01_30s_shots,
        "simBackgrounds": {"dark": sim_dark_hits, "brightOrCyan": sim_bright_hits},
        "revealPauseWindows": reveal_pauses,
        "warnings": warnings,
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="Blueprint Earth v8.2 / v9.0 / v9.2 Automated Pacing, Sync & Craft Audit")
    ap.add_argument("--episode", required=True, help="Episode id, e.g. ep15")
    ap.add_argument("--allow-dark", action="store_true", help="Relax daylight brightness floor for literal night/space topics")
    ap.add_argument("--skip-stills", action="store_true", help="Skip still brightness check before stills are rendered")
    ap.add_argument("--pre-still", action="store_true", help="Run fast (<2s) v9.2 pre-still static gate before rendering stills or invoking Critic")
    ap.add_argument("--v9", action="store_true", help="Force Blueprint Earth v9.0/v9.2 strict anti-slideshow/3D/SRT checks")
    ap.add_argument("--legacy-v82", action="store_true", help="Force legacy v8.2 mode even on ep15+")
    ap.add_argument("--check-audio", action="store_true", help="Verify chapter BGM/audio dynamic range LRA >= 3.4 LU")
    ap.add_argument("--allow-missing-id-srt", action="store_true", help="Downgrade missing .id.srt to warning (offline mode)")
    args = ap.parse_args()

    ep = args.episode.strip().lower()
    ep_num = parse_episode_number(ep)
    use_v9 = (args.v9 or args.pre_still or ep_num >= 15) and not args.legacy_v82
    timeline_path = ROOT_DIR / "src" / "data" / f"{ep}_timeline.json"
    ep_dir = ROOT_DIR / "src" / "episodes" / ep
    stills_dir = ROOT_DIR / "out" / f"stills_{ep}"
    final_dir = ROOT_DIR / "Final"

    if not timeline_path.exists():
        print(f"ERROR: Missing timeline {timeline_path}", file=sys.stderr)
        sys.exit(2)

    timeline = json.loads(timeline_path.read_text(encoding="utf-8"))
    sync_errs = audit_timeline_sync(timeline)
    hold_errs, pacing_stats = audit_shot_holds(timeline, ep_dir)
    if args.skip_stills or args.pre_still:
        luma_errs, luma_stats = [], {"skipped": True}
    else:
        min_luma = 42.0 if args.allow_dark else 65.0
        luma_errs, luma_stats = audit_still_brightness(stills_dir, min_avg_luma=min_luma)

    v9_errs: list[str] = []
    v9_stats: dict[str, Any] = {"enabled": False}
    pre_still_errs: list[str] = []
    pre_still_stats: dict[str, Any] = {"enabled": False}
    if use_v9:
        v9_errs, v9_stats = audit_v9_craft(
            timeline,
            ep_dir,
            final_dir,
            allow_missing_id_srt=args.allow_missing_id_srt,
        )
        v9_stats["enabled"] = True
        pre_still_errs, pre_still_stats = audit_pre_still_static(
            timeline,
            ep_dir,
            allow_dark=args.allow_dark,
        )
        pre_still_stats["enabled"] = True

    audio_errs: list[str] = []
    audio_stats: dict[str, Any] = {"checked": False}
    if args.check_audio:
        bgm_files = sorted((ROOT_DIR / "public" / "audio" / ep).glob("*_bgm.mp3"))
        lras = {p.name: measure_audio_lra(p) for p in bgm_files}
        valid_lras = [v for v in lras.values() if v is not None]
        if valid_lras:
            avg_lra = round(sum(valid_lras) / len(valid_lras), 2)
            audio_stats = {"checked": True, "bgmLraByFile": lras, "avgLra": avg_lra}
            if avg_lra < 3.4:
                audio_errs.append(f"v9 audio dynamic range too flat: avg BGM LRA = {avg_lra} LU (< 3.4 LU)")

    all_errors = sync_errs + hold_errs + luma_errs + v9_errs + pre_still_errs + audio_errs
    report = {
        "episode": ep,
        "mode": "v9.2-pre-still" if args.pre_still else ("v9.2" if use_v9 else "v8.2"),
        "pass": len(all_errors) == 0,
        "errorCount": len(all_errors),
        "errors": all_errors,
        "pacing": pacing_stats,
        "brightness": luma_stats,
        "v9Craft": v9_stats,
        "preStillStatic": pre_still_stats,
        "audioLra": audio_stats,
    }
    print(json.dumps(report, indent=2))
    if all_errors:
        sys.exit(1)


if __name__ == "__main__":
    main()
