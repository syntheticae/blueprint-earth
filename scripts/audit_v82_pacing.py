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


def audit_timeline_sync(timeline: dict[str, Any], max_silence_sec: float = 1.6, exempt_intentional_pauses: bool = False) -> list[str]:
    errors: list[str] = []
    units: list[tuple[str, dict[str, Any]]] = [(c["id"], c) for c in timeline.get("chapters", [])]
    for uid, udata, _kind in _iter_vertical_units(timeline):
        units.append((uid, udata))

    for uid, unit in units:
        eng = unit.get("alignmentEngine")
        if eng not in ("faster-whisper", "acoustic-vad"):
            errors.append(f"{uid}: alignmentEngine='{eng}' (expected 'faster-whisper' or 'acoustic-vad', never 'weighted')")
        max_sil = float(unit.get("maxInternalSilenceSec") or 0.0)
        eff_max_sil = max_silence_sec
        if exempt_intentional_pauses:
            # Exempt ONLY explicitly declared pauses[] (never synthetic BGM fallback pauseWindowsSec)
            declared = [float(p.get("durationSec", 0.0)) for p in (unit.get("pauses") or [])]
            longest = max(declared) if declared else 0.0
            if longest >= 1.5:
                eff_max_sil = max(max_silence_sec, longest + 0.35)
        if max_sil > eff_max_sil:
            errors.append(f"{uid}: maxInternalSilenceSec={max_sil:.2f}s exceeds {eff_max_sil:.2f}s")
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
    exempt_world1_blueprint: bool = False,
) -> tuple[list[str], dict[str, Any]]:
    errors: list[str] = []
    if not stills_dir.exists():
        return [], {"skipped": True, "reason": f"{stills_dir} not found yet"}
    chapter_stills = sorted(stills_dir.glob("ch*.jpg"))
    if not chapter_stills:
        return [], {"skipped": True, "reason": "no ch*.jpg rendered yet"}

    lumas: dict[str, float] = {}
    blueprint_exempt: list[str] = []
    for p in chapter_stills:
        arr = np.asarray(Image.open(p).convert("RGB"), dtype=np.float32)
        mean_r, mean_g, mean_b = float(arr[:, :, 0].mean()), float(arr[:, :, 1].mean()), float(arr[:, :, 2].mean())
        y = 0.2126 * arr[:, :, 0] + 0.7152 * arr[:, :, 1] + 0.0722 * arr[:, :, 2]
        val = round(float(y.mean()), 2)
        lumas[p.name] = val
        # Detect approved Blueprint Family cyanotype/lit-drafting surfaces (distinct from murky neutral gray photos)
        if exempt_world1_blueprint and mean_b > mean_r * 1.40 and mean_b > mean_g * 1.12 and 14.0 <= val <= 118.0:
            blueprint_exempt.append(p.name)

    avg_luma = round(sum(lumas.values()) / len(lumas), 2)
    checked = {k: v for k, v in lumas.items() if k not in blueprint_exempt}
    murky = [name for name, val in checked.items() if val < murky_tile_thresh]
    murky_ratio = round(len(murky) / max(1, len(checked)), 3) if checked else 0.0

    if avg_luma < min_avg_luma:
        errors.append(
            f"Daylight brightness floor failed: avg chapter still mean luma = {avg_luma} (< {min_avg_luma}). "
            f"Reduce CinemaMediaPlate darken / vignette!"
        )
    if checked and murky_ratio > max_murky_ratio:
        errors.append(
            f"Too many murky dark stills: {len(murky)}/{len(checked)} ({murky_ratio*100:.0f}% > {max_murky_ratio*100:.0f}%) "
            f"below luma {murky_tile_thresh}: {murky[:6]}"
        )
    return errors, {
        "stillCount": len(lumas),
        "avgMeanLuma": avg_luma,
        "minLuma": min(lumas.values()),
        "maxLuma": max(lumas.values()),
        "blueprintExempt": blueprint_exempt,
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
    allow_missing_id_srt: bool = True,
    v10_aliases: bool = False,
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

    # 4. v9.1/v9.3 Vertical suite guard: >= 2 Standalone Explainer Shorts (Ep17+; optional legacy Teaser1, 0 blank cards in opening 15s, 0 promo outro)
    if ch_files:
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

    # Check timeline `shorts` duration window (v12.6 Ep37+: 25-46s target 30-38s; legacy: 42-75s)
    fps = float(timeline.get("fps", 30))
    ep_num_v9 = int(ep_digits) if ep_digits.isdigit() else 0
    pv_v9 = str(timeline.get("pipelineVersion") or "").lower()
    is_v126_short = (ep_num_v9 >= 37) or (pv_v9 == "v12.6")
    sh_min_sec, sh_max_sec = (25.0, 46.0) if is_v126_short else (42.0, 75.0)
    for sid, sdata, kind in _iter_vertical_units(timeline):
        if kind != "short":
            continue
        dur_sec = float(sdata.get("durationSec") or (float(sdata.get("durationFrames", 0)) / fps))
        if dur_sec > 0 and not (sh_min_sec <= dur_sec <= sh_max_sec):
            if is_v126_short:
                errors.append(f"v12.6 Short duration out of range: {sid}={dur_sec:.1f}s (target 30-38s, allowed 25-46s)")
            else:
                errors.append(f"v9.1 Short duration out of range: {sid}={dur_sec:.1f}s (target 50-68s, allowed 42-75s)")
        words = sdata.get("words") or []
        if words:
            tail_start = int(len(words) * 0.75)
            tail_text = " ".join(str(w.get("word", "")).strip() for w in words[tail_start:])
            m_promo = PROMO_OUTRO_RX.search(tail_text)
            if m_promo:
                errors.append(f"{sid}: forbidden spoken dead-stop promo outro '{m_promo.group(0)}' in final 25% of Short")
        short_stats.setdefault(sid, {})["durationSec"] = round(dur_sec, 2)

    # 5. Mandatory v9 visual storytelling & 3D CAD diversity across the episode (with v10 symbol aliases)
    has_anchor = ("SpatialProgressAnchor" in all_ch_src) or (v10_aliases and "SpecimenSpine" in all_ch_src)
    has_cad3d_wrapper = bool(re.search(r"<[A-Za-z0-9_]*Cad3D\b", all_ch_src)) and any(
        "CadModel3D" in f.read_text(encoding="utf-8") for f in episode_dir.glob("*Cad3D*.tsx")
    )
    has_3d = (
        ("Blueprint3DFieldStage" in all_ch_src)
        or ("Blueprint3DCutawayStage" in all_ch_src)
        or (v10_aliases and ("CadModel3D" in all_ch_src or has_cad3d_wrapper))
    )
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
    has_studio_scale = (
        ("StudioLightCanvas" in all_ch_src)
        or ("VisualMultiplicationStage" in all_ch_src)
        or (v10_aliases and ("DraftingDeskCompareBeat" in all_ch_src or "BlueprintCompareBeat" in all_ch_src or "BlueprintVersusBeat" in all_ch_src))
    )
    if ch_files:
        if not has_anchor:
            errors.append("v9 diversity violation: missing recurring <SpatialProgressAnchor> across episode chapters")
        if not has_3d:
            errors.append("v9 diversity violation: missing 3D CAD scene (<Blueprint3DFieldStage> or <Blueprint3DCutawayStage>)")
        if not has_evidence:
            errors.append("v9 diversity violation: missing <PrimarySourceProofCard> or scientific evidence overlay")
        if not has_studio_scale:
            errors.append("v9 diversity violation: missing <StudioLightCanvas> or <VisualMultiplicationStage>")

    # 6. English-only SRT sidecar check (supports Final/Episode XX/ and flat test fixtures; .id.srt retired)
    ep_num = int("".join(ch for ch in ep_cap if ch.isdigit()) or "0")
    sub_dir = final_dir / f"Episode {ep_num:02d}" if ep_num > 0 else final_dir
    en_sub, en_flat = sub_dir / f"{ep_cap}_Master_16x9.en.srt", final_dir / f"{ep_cap}_Master_16x9.en.srt"
    id_sub, id_flat = sub_dir / f"{ep_cap}_Master_16x9.id.srt", final_dir / f"{ep_cap}_Master_16x9.id.srt"
    en_srt = en_sub if en_sub.exists() else en_flat
    id_srt = id_sub if id_sub.exists() else id_flat
    if not en_srt.exists() or en_srt.stat().st_size < 20:
        errors.append(f"v9 SRT missing/empty: {en_srt} (run scripts/srt_exporter.py --episode {ep_cap.lower()})")

    # 7. Thumbnail check (v12.2 Direct Nano Banana PNG primary; legacy BespokeThumbnailV2 fallback for EP01-EP19)
    uses_thumb_v2 = any("BespokeThumbnailV2" in p.read_text(encoding="utf-8") for p in thumb_files)
    thumb_png_sub = sub_dir / f"{ep_cap}_Thumbnail_A_EditorialCollage.png"
    thumb_png_flat = final_dir / f"{ep_cap}_Thumbnail_A_EditorialCollage.png"
    nano_thumb_png = thumb_png_sub if thumb_png_sub.exists() else thumb_png_flat
    has_nano_thumb = nano_thumb_png.exists() and nano_thumb_png.stat().st_size >= 20_000
    if thumb_files:
        thumb_mode = "legacy-remotion-v2"
        if not uses_thumb_v2:
            warnings.append("Thumbnail does not use <BespokeThumbnailV2> (0-4 word rotating v9 archetypes recommended)")
    elif has_nano_thumb:
        thumb_mode = "nano-banana"
    else:
        thumb_mode = "missing"
        errors.append(
            f"Missing Nano Banana thumbnail PNG: {thumb_png_sub} (run scripts/qa_thumbnail.py --episode {ep_cap.lower()} --src <png> --install)"
        )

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
            "thumbnailMode": thumb_mode,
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
    allow_blueprint_navy: bool = False,
    v11_mode: bool = False,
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
        dark_matches = DARK_SIM_BG_RX.findall(s_src)
        if allow_blueprint_navy:
            dark_matches = [h for h in dark_matches if h.upper() not in ("0E2A4D", "0A1F3A")]
        sim_dark_hits += len(dark_matches)
        sim_bright_hits += len(LIGHT_OR_CYAN_SIM_BG_RX.findall(s_src))
    total_sim_bgs = sim_dark_hits + sim_bright_hits
    if not allow_dark and total_sim_bgs > 0 and (sim_dark_hits / total_sim_bgs) > 0.50:
        errors.append(
            f"v9.2 dark-sim dominance: {sim_dark_hits}/{total_sim_bgs} custom sim canvases use dark background "
            f"(default to Museum Paper #F4F1EA/#F7F6F2 or bright Cyanotype #163C6B)"
        )

    # 5. Dramatic reveal breathing pauses (v11: 0.9-1.55s crisp visual beats; v9.2/v10: >= 1.6s)
    reveal_pauses = 0
    overlong_pauses_v11: list[str] = []
    for ch in timeline.get("chapters", []):
        cid = ch.get("id", "ch?")
        for p in ch.get("pauses") or []:
            dur_p = float(p.get("durationSec", 0.0))
            if v11_mode:
                if 0.85 <= dur_p <= 1.55:
                    reveal_pauses += 1
                elif dur_p > 1.65:
                    overlong_pauses_v11.append(f"{cid}:{dur_p:.2f}s")
            elif dur_p >= 1.55:
                reveal_pauses += 1
        if not v11_mode:
            for win in ch.get("pauseWindowsSec") or []:
                if isinstance(win, (list, tuple)) and len(win) == 2 and (float(win[1]) - float(win[0])) >= 1.8:
                    reveal_pauses += 1
    if timeline.get("chapters") and reveal_pauses < min_reveal_pauses_v92:
        msg = (
            f"v11 visual beat pause check: only {reveal_pauses} crisp pause(s) in 0.9-1.5s across chapters "
            f"(need >= {min_reveal_pauses_v92} [[PAUSE:1.0..1.4]] visual beats)"
            if v11_mode
            else f"v9.2 dynamic audio breath check: only {reveal_pauses} reveal pause window(s) >= 1.6s across chapters "
            f"(need >= {min_reveal_pauses_v92} [[PAUSE:1.8..2.2]] holds for mixed-master LRA >= 4.0 LU)"
        )
        if ep_num >= 16 or v11_mode:
            errors.append(msg)
        else:
            warnings.append(msg)
    if v11_mode and overlong_pauses_v11:
        errors.append(
            f"v11 overlong narration pause (>1.65s forbidden; tighten to 1.0-1.5s crisp beats): {overlong_pauses_v11[:6]}"
        )

    # 6. v11.3 / v12.4 ForceVector right/left edge clip guard inside SVG viewBox
    enforce_v123_hard = ep_num >= 21
    enforce_v124_hard = ep_num >= 23
    fv_edge_clips: list[str] = []
    for tsx_f in sorted(episode_dir.glob("*.tsx")):
        tsrc = tsx_f.read_text(encoding="utf-8")
        if "<ForceVector" not in tsrc:
            continue
        vb_m = re.search(r'viewBox="0\s+0\s+(\d+)\s+(\d+)"', tsrc)
        vb_w = int(vb_m.group(1)) if vb_m else 1240
        for fvm in re.finditer(r"<ForceVector\b([^>]{0,500})/>", tsrc):
            attrs = fvm.group(1)
            mx1 = re.search(r"x1=\{\s*(\d+)\s*\}", attrs)
            mx2 = re.search(r"x2=\{\s*(\d+)\s*\}", attrs)
            mlbl = re.search(r'label="([^"]+)"', attrs)
            if mx1 and mx2 and mlbl:
                mid_x = (int(mx1.group(1)) + int(mx2.group(1))) / 2.0
                est_half_w = (len(mlbl.group(1)) * 12.5) / 2.0 + 16
                if mid_x + est_half_w > vb_w - 8 or mid_x - est_half_w < 8:
                    fv_edge_clips.append(f"{tsx_f.name}: ForceVector '{mlbl.group(1)}' mid_x={mid_x:.0f} nears viewBox 0..{vb_w}")
    for clip_msg in fv_edge_clips:
        msg = f"v12.4 ForceVector edge clip: {clip_msg}"
        if enforce_v124_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 7. v12.3 / v12.4 SVG <rect> + <text> badge width overflow linter (multi-line & <tspan> aware, condensed factor 0.54)
    import html as _html
    svg_box_overflows: list[str] = []
    rect_text_rx = re.compile(
        r'<rect\b[^>]*\bwidth=\{\s*(\d+)\s*\}[^>]*/>\s*<text\b([^>]*)>([\s\S]{1,400}?)</text>',
        re.S,
    )
    for tsx_f in sorted(episode_dir.glob("*.tsx")):
        tsrc = tsx_f.read_text(encoding="utf-8")
        if "<rect" not in tsrc or "<text" not in tsrc:
            continue
        for rm in rect_text_rx.finditer(tsrc):
            rw = int(rm.group(1))
            t_attrs = rm.group(2)
            raw_inner = rm.group(3)
            if rw < 60 or "{" in re.sub(r"<tspan\b[^>]*>|</tspan>", "", raw_inner):
                continue
            tspans = re.findall(r"<tspan\b[^>]*>([^<]+)</tspan>", raw_inner)
            if tspans:
                cand_lines = [_html.unescape(s.strip()) for s in tspans if s.strip()]
            else:
                cand_lines = [_html.unescape(ln.strip()) for ln in raw_inner.splitlines() if ln.strip()]
            if not cand_lines:
                continue
            t_body = max(cand_lines, key=len)
            fs_m = re.search(r"fontSize=\{\s*(\d+)\s*\}", t_attrs)
            fs = int(fs_m.group(1)) if fs_m else 16
            char_factor = 0.54 if "condensed" in t_attrs else 0.62
            est_w = len(t_body) * fs * char_factor
            if est_w > rw - 16:
                svg_box_overflows.append(
                    f"{tsx_f.name}: '{t_body[:38]}' (~{est_w:.0f}px @ {fs}px) > rect width={rw}"
                )
    for ov_msg in svg_box_overflows:
        msg = f"v12.4 SVG box-width overflow: {ov_msg}"
        if enforce_v124_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 8. v12.4 SI Unit Case Corruption Guard (μS / µS / numeric MHZ / GHZ / KHZ in viewer-facing UI props & SVG text)
    si_corruption_hits: list[str] = []
    si_bad_rx = re.compile(r"(?:[μµ]S\b|\b\d+(?:\.\d+)?\s*(?:MHZ|GHZ|KHZ|THZ)\b)")
    for tsx_f in sorted(episode_dir.glob("*.tsx")):
        tsrc = tsx_f.read_text(encoding="utf-8")
        for m in UI_STRING_PROP_RX.finditer(tsrc):
            val = next((g for g in m.groups() if g is not None), "")
            if not val:
                continue
            s_hit = si_bad_rx.search(val)
            if s_hit:
                si_corruption_hits.append(f"{tsx_f.name}: corrupted SI unit '{s_hit.group(0)}' in \"{val[:56]}\"")
        for tm in re.finditer(r"<text\b[^>]*>([^<{]{2,120})</text>", tsrc):
            tval = tm.group(1).strip()
            s_hit = si_bad_rx.search(tval)
            if s_hit:
                si_corruption_hits.append(f"{tsx_f.name}: corrupted SI unit '{s_hit.group(0)}' in SVG <text> \"{tval[:56]}\"")
    for si_msg in si_corruption_hits:
        msg = f"v12.4 SI-unit casing violation (use true lowercase μs/MHz/GHz/mHz): {si_msg}"
        if enforce_v123_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 9. v12.4 Low-Contrast Coral/Red Text on Blueprint Blue Cards Guard (allow inside dark #0A1F3A sim boxes)
    low_contrast_red_hits: list[str] = []
    coral_hex_rx = re.compile(r"(?:color\s*:\s*|fill\s*=\s*)['\"](#(?:FF8585|FF7878|FF5C5C|FF9898|EB4A4A|FF6B6B))['\"]", re.IGNORECASE)
    dark_box_ctx_rx = re.compile(r"(?:rgba\(\s*10\s*,\s*31\s*,\s*58|rgba\(\s*14\s*,\s*42\s*,\s*77|#0A1F3A|#0E2A4D|crimsonPillBg)", re.IGNORECASE)
    for tsx_f in sorted(episode_dir.glob("*.tsx")):
        tsrc = tsx_f.read_text(encoding="utf-8")
        is_sim_file = "Sim" in tsx_f.name or "Specimen" in tsx_f.name
        for cm in coral_hex_rx.finditer(tsrc):
            win_start = max(0, cm.start() - (1600 if is_sim_file else 420))
            ctx_before = tsrc[win_start : cm.start()]
            if is_sim_file and "<svg" in ctx_before:
                ctx_before = ctx_before[ctx_before.rfind("<svg") :]
            ctx_line = tsrc[max(0, cm.start() - 80) : min(len(tsrc), cm.end() + 80)]
            if "crimsonPillBg" in ctx_line or "#D91E36" in ctx_line.upper():
                continue
            if is_sim_file and dark_box_ctx_rx.search(ctx_before):
                continue
            low_contrast_red_hits.append(f"{tsx_f.name}: low-contrast red '{cm.group(1)}' on blue surface without crimsonPillBg (#D91E36 + #FFFFFF)")
    for lc_msg in low_contrast_red_hits:
        msg = f"v12.4 contrast violation: {lc_msg}"
        if enforce_v123_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 10. v12.4 Oversized BlueprintMarkerAnnotate x-slash Guard (width > 140 or height > 110 unless placement="corner-badge")
    xslash_hits: list[str] = []
    marker_tag_rx = re.compile(r"<BlueprintMarkerAnnotate\b([^>]*)/?>", re.S)
    for tsx_f in sorted(episode_dir.glob("*.tsx")):
        tsrc = tsx_f.read_text(encoding="utf-8")
        if "BlueprintMarkerAnnotate" not in tsrc:
            continue
        for mm in marker_tag_rx.finditer(tsrc):
            attrs = mm.group(1)
            if not re.search(r'\bkind\s*=\s*["\']x-slash["\']', attrs):
                continue
            if re.search(r'\bplacement\s*=\s*["\']corner-badge["\']', attrs):
                continue
            mw = re.search(r"\bwidth\s*=\s*\{\s*(\d+)\s*\}", attrs)
            mh = re.search(r"\bheight\s*=\s*\{\s*(\d+)\s*\}", attrs)
            w_val = int(mw.group(1)) if mw else 0
            h_val = int(mh.group(1)) if mh else 0
            if w_val > 140 or h_val > 110:
                xslash_hits.append(
                    f"{tsx_f.name}: BlueprintMarkerAnnotate x-slash {w_val}x{h_val} exceeds 140x110 safe corner cap (use placement='corner-badge' or <=92x74)"
                )
    for x_msg in xslash_hits:
        msg = f"v12.4 x-slash copy occlusion violation: {x_msg}"
        if enforce_v123_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 11. v12.4 CadCalloutOverlay Coordinate Bounds, Live anchor3D Rail & RevealFrame Guard + 16:9 Headline > 42 Chars Warning
    cad_callout_issues: list[str] = []
    headline_wrap_warnings: list[str] = []
    callout_arr_rx = re.compile(r"const\s+(\w*CALLOUT\w*)\s*[^=]*=\s*\[([\s\S]*?)\];", re.IGNORECASE)
    callout_obj_rx = re.compile(r"\{[^{}]*\bid\s*:\s*['\"]([^'\"]+)['\"][^{}]*\}", re.S)
    for tsx_f in sorted(episode_dir.glob("*.tsx")):
        tsrc = tsx_f.read_text(encoding="utf-8")
        if "Cad3D" in tsx_f.name or "CadCalloutOverlay" in tsrc:
            for am in callout_arr_rx.finditer(tsrc):
                var_name = am.group(1)
                body = am.group(2)
                objs = list(callout_obj_rx.finditer(body))
                if not objs:
                    continue
                parsed_items: list[tuple[str, int | None, int | None, int, int, int | None, bool]] = []
                for om in objs:
                    obj_s = om.group(0)
                    cid_l = om.group(1)
                    m_lx = re.search(r"\blx\s*:\s*(-?\d+)", obj_s)
                    m_ly = re.search(r"\bly\s*:\s*(-?\d+)", obj_s)
                    if not (m_lx and m_ly):
                        continue
                    m_tx = re.search(r"\btx\s*:\s*(-?\d+)", obj_s)
                    m_ty = re.search(r"\bty\s*:\s*(-?\d+)", obj_s)
                    m_rf = re.search(r"\brevealFrame\s*:\s*(\d+)", obj_s)
                    has_anchor3d = bool(re.search(r"\banchor3D\s*:\s*\[", obj_s))
                    parsed_items.append((
                        cid_l,
                        int(m_tx.group(1)) if m_tx else None,
                        int(m_ty.group(1)) if m_ty else None,
                        int(m_lx.group(1)),
                        int(m_ly.group(1)),
                        int(m_rf.group(1)) if m_rf else None,
                        has_anchor3d,
                    ))
                if not parsed_items:
                    continue
                is_vert = bool(re.search(r"VERT|9X16|PORTRAIT|SHORT", var_name, re.IGNORECASE)) or any(
                    ly > 1060 for (_, _, _, _, ly, _, _) in parsed_items
                )
                for cid_l, tx, ty, lx, ly, rf, has_a3d in parsed_items:
                    if is_vert:
                        max_lx = 360 if ep_num >= 28 else (500 if (has_a3d and ep_num >= 25) else 660)
                        if not (20 <= lx <= max_lx and 140 <= ly <= 1580):
                            cad_callout_issues.append(f"{tsx_f.name}.{var_name}[{cid_l}]: vertical callout lx={lx},ly={ly} outside safe 9:16 rail bounds (lx<={max_lx})")
                        if ep_num >= 29 and 660 < ly < 1190:
                            cad_callout_issues.append(
                                f"{tsx_f.name}.{var_name}[{cid_l}]: vertical callout ly={ly} sits inside 9:16 center 3D mesh collision band (keep ly<=660 upper rail or ly>=1190 lower rail)"
                            )
                        if tx is not None and ty is not None and not (0 <= tx <= 1080 and 0 <= ty <= 1920):
                            cad_callout_issues.append(f"{tsx_f.name}.{var_name}[{cid_l}]: vertical target tx={tx},ty={ty} outside 1080x1920")
                        if has_a3d and ep_num >= 25 and rf is not None and rf > 34:
                            cad_callout_issues.append(f"{tsx_f.name}.{var_name}[{cid_l}]: vertical anchor3D revealFrame={rf} > 34 risks mid-fade still capture")
                    else:
                        if not (20 <= lx <= 1620 and 40 <= ly <= 1010):
                            cad_callout_issues.append(f"{tsx_f.name}.{var_name}[{cid_l}]: landscape callout lx={lx},ly={ly} outside safe 16:9 rail bounds")
                        if tx is not None and ty is not None and not (0 <= tx <= 1920 and 0 <= ty <= 1080):
                            cad_callout_issues.append(f"{tsx_f.name}.{var_name}[{cid_l}]: landscape target tx={tx},ty={ty} outside 1920x1080")
                for i in range(len(parsed_items)):
                    for j in range(i + 1, len(parsed_items)):
                        id1, _, _, lx1, ly1, _, _ = parsed_items[i]
                        id2, _, _, lx2, ly2, _, _ = parsed_items[j]
                        if abs(lx1 - lx2) < 260 and abs(ly1 - ly2) < 76:
                            cad_callout_issues.append(
                                f"{tsx_f.name}.{var_name}: callouts '{id1}' ({lx1},{ly1}) and '{id2}' ({lx2},{ly2}) overlap on same rail"
                            )
                        if is_vert and ep_num >= 29 and ly1 <= 660 and ly2 <= 660 and abs(lx1 - lx2) < 200 and abs(ly1 - ly2) < 115:
                            cad_callout_issues.append(
                                f"{tsx_f.name}.{var_name}: upper 9:16 callouts '{id1}' ({lx1},{ly1}) and '{id2}' ({lx2},{ly2}) lack diagonal/vertical stagger (need |Δlx|>=200 or |Δly|>=115)"
                            )
        if re.search(r"Chapter0[1-6]\.tsx$", tsx_f.name):
            for hm in re.finditer(r"<(?:BlueprintMechanismBeat|BlueprintCompareBeat|BlueprintVersusBeat)\b[^>]*\bheadline\s*=\s*\"([^\"]+)\"", tsrc, re.S):
                hl = hm.group(1).strip()
                if len(hl) > 42:
                    headline_wrap_warnings.append(f"{tsx_f.name}: 16:9 headline ({len(hl)}c > 42c) risks 1-word orphan wrap: \"{hl}\"")
    for c_msg in cad_callout_issues:
        msg = f"v12.4 CadCalloutOverlay geometry violation: {c_msg}"
        if enforce_v124_hard:
            errors.append(msg)
        else:
            warnings.append(msg)
    for hw in headline_wrap_warnings:
        warnings.append(f"v12.4 headline-wrap warning: {hw}")

    # 12. v12.4 Fast JSON broll_manifest.json Pre-Still Checks (<5ms): adjacent-chapter repeat, reuse startFromSec, & shotDur <= clipDur
    broll_prestill_issues: list[str] = []
    ep_slug = str(timeline.get("episodeCode") or episode_dir.name).lower()
    cand_manifests = [
        episode_dir.parent.parent.parent / "public" / "media" / ep_slug / "broll_manifest.json",
        ROOT_DIR / "public" / "media" / ep_slug / "broll_manifest.json",
    ]
    clip_dur_map: dict[str, float] = {}
    for mp in cand_manifests:
        if mp.exists():
            try:
                bm = json.loads(mp.read_text(encoding="utf-8"))
                for row in bm.get("clips") or []:
                    clip_dur_map[Path(str(row.get("file") or "")).name] = float(row.get("durationSec") or 0.0)
                break
            except Exception:
                pass

    ch_files_ordered = sorted(episode_dir.glob("*Chapter0[1-6].tsx"))
    prev_ch_name = ""
    prev_ch_brolls: set[str] = set()
    broll_seen_total: dict[str, int] = {}
    tl_beats_by_ch = {str(ch.get("id")): (ch.get("beats") or []) for ch in (timeline.get("chapters") or [])}
    for ch_f in ch_files_ordered:
        csrc = ch_f.read_text(encoding="utf-8")
        cur_brolls = set(re.findall(r"broll_[A-Za-z0-9_]+\.mp4", csrc))
        if prev_ch_brolls:
            adj_overlap = sorted(prev_ch_brolls & cur_brolls)
            for clip_bn in adj_overlap:
                broll_prestill_issues.append(
                    f"adjacent-chapter B-roll repeat: {clip_bn} appears in both {prev_ch_name} and {ch_f.name}"
                )
        prev_ch_name = ch_f.name
        prev_ch_brolls = cur_brolls

        # Check 2nd+ reuse startFromSec staggering
        for shot_blk in _extract_shot_blocks(csrc):
            clips_in_shot = re.findall(r"broll_[A-Za-z0-9_]+\.mp4", shot_blk)
            for clip_bn in sorted(set(clips_in_shot)):
                broll_seen_total[clip_bn] = broll_seen_total.get(clip_bn, 0) + 1
                if broll_seen_total[clip_bn] >= 2:
                    has_stagger = bool(re.search(r"\b(?:startFromSec|startFrom)\s*=\s*\{\s*[1-9]", shot_blk))
                    clip_d = clip_dur_map.get(clip_bn, 6.5)
                    if (not has_stagger) and clip_d >= 5.5:
                        broll_prestill_issues.append(
                            f"{ch_f.name}: reused clip {clip_bn} (use #{broll_seen_total[clip_bn]}) missing startFromSec > 0 stagger"
                        )

        # Check shotDuration <= clip.durationSec + 0.15s when loopVideo is not true
        ch_num_m = re.search(r"Chapter(\d+)", ch_f.name)
        cid_key = f"ch{ch_num_m.group(1)}" if ch_num_m else ""
        ch_beats_tl = tl_beats_by_ch.get(cid_key) or []
        if clip_dur_map and ch_beats_tl:
            blocks = _split_beat_blocks(csrc)
            for b_idx, beat in enumerate(ch_beats_tl):
                if b_idx not in blocks:
                    continue
                blk = blocks[b_idx]
                b_dur_sec = float(beat.get("durationFrames", 0)) / fps
                shots_in_b = _extract_shot_blocks(blk)
                if not shots_in_b:
                    continue
                # Extract literal startFrames when available for exact per-shot duration
                lit_starts: list[int | None] = []
                for sb in shots_in_b:
                    sm_f = re.search(r"\bstartFrame\s*:\s*(\d+)\b", sb)
                    lit_starts.append(int(sm_f.group(1)) if sm_f else None)
                total_b_frames = int(beat.get("durationFrames", 0))
                for s_i, sb in enumerate(shots_in_b):
                    if re.search(r"\bloopVideo\s*=\s*\{\s*true\s*\}|\bloopVideo(?:\s|>|/)", sb):
                        continue
                    b_matches = re.findall(r"broll_[A-Za-z0-9_]+\.mp4", sb)
                    if not b_matches:
                        continue
                    if lit_starts[s_i] is not None:
                        next_f = lit_starts[s_i + 1] if (s_i + 1 < len(lit_starts) and lit_starts[s_i + 1] is not None) else total_b_frames
                        est_shot_sec = max(0.1, (next_f - lit_starts[s_i]) / fps)
                        tol = 0.15
                    else:
                        est_shot_sec = b_dur_sec / max(1, len(shots_in_b))
                        tol = 0.35
                    for bn in sorted(set(b_matches)):
                        cdur = clip_dur_map.get(bn, 0.0)
                        if cdur > 0.0 and est_shot_sec > cdur + tol:
                            broll_prestill_issues.append(
                                f"{ch_f.name}.{cid_key}.b{b_idx + 1:02d}: shot ~{est_shot_sec:.2f}s > {bn} duration {cdur:.2f}s (risk of frozen last frame with loopVideo=false)"
                            )

    for b_msg in broll_prestill_issues:
        msg = f"v12.4 B-roll pre-still guard: {b_msg}"
        if enforce_v124_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 13. v12.4 Staggered 2-Card BlueprintCompareBeat (revealStartFrame) & Bare Text-Only BlueprintSpecCard Companion Guard
    card_layout_issues: list[str] = []
    visual_companion_rx = re.compile(
        r"(?:<svg\b|<Img\b|<img\b|<[A-Za-z0-9_]*(?:Sim|Cad3D|Svg|Chart|SplitFlap|MapCanvas|BarChart|VersusBeat)\b|cutout_|plate_|stickerSrc|statBadge)",
    )
    for ch_f in ch_files_ordered:
        csrc = ch_f.read_text(encoding="utf-8")
        for cb_m in re.finditer(r"<BlueprintCompareBeat\b[\s\S]*?</BlueprintCompareBeat>", csrc):
            cb_blk = cb_m.group(0)
            card_tags = list(re.finditer(r"<BlueprintSpecCard\b([^>]*)>", cb_blk, re.S))
            if len(card_tags) >= 2:
                if not re.search(r"\brevealStartFrame\s*=", card_tags[1].group(1)):
                    card_layout_issues.append(
                        f"{ch_f.name}: 2-card <BlueprintCompareBeat> Card 2 missing progressive revealStartFrame prop"
                    )
            if len(card_tags) >= 1 and not visual_companion_rx.search(cb_blk):
                card_layout_issues.append(
                    f"{ch_f.name}: bare text-only <BlueprintSpecCard> beat with zero visual companion (add cutout/SVG/sim/chart)"
                )
    for cl_msg in card_layout_issues:
        msg = f"v12.4 compare-card layout violation: {cl_msg}"
        if enforce_v124_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 14. v12.4 Ep26+ Top-Corner 16:9 BrollStickerCallout Stamp Guard & Portrait SVG (viewBox width 860) Right-Rail Bounds Guard
    sticker_pos_issues: list[str] = []
    portrait_svg_rail_issues: list[str] = []
    enforce_ep26_hard = ep_num >= 26
    for ch_f in ch_files_ordered:
        csrc = ch_f.read_text(encoding="utf-8")
        for sm in re.finditer(r"<BrollStickerCallout\b([^>]*)>", csrc, re.S):
            attrs = sm.group(1)
            if re.search(r'\bvertical\b', attrs):
                continue
            pm = re.search(r'\bposition\s*=\s*["\'](top-left|top-right)["\']', attrs)
            if pm:
                sticker_pos_issues.append(
                    f"{ch_f.name}: 16:9 <BrollStickerCallout position='{pm.group(1)}'> risks colliding with top fieldStamp/badge (use 'bottom-left' or 'bottom-right')"
                )
    for tsx_f in sorted(episode_dir.glob("*.tsx")):
        if not (tsx_f.name.endswith("Sims.tsx") or "Short" in tsx_f.name):
            continue
        tsrc = tsx_f.read_text(encoding="utf-8")
        for svgm in re.finditer(r'<svg\b[^>]*viewBox\s*=\s*(?:["\']0 0 860 \d+["\']|\{[^}]*860[^}]*\})[\s\S]*?</svg>', tsrc):
            svg_blk = svgm.group(0)
            for tag_m in re.finditer(r"<(?:SvgLabelPill|SvgHaloText|text)\b([^>]*)>", svg_blk, re.S):
                t_attrs = tag_m.group(1)
                xm = re.search(r"\bx\s*=\s*\{\s*(\d+)\s*\}", t_attrs)
                if xm and int(xm.group(1)) > 740:
                    portrait_svg_rail_issues.append(
                        f"{tsx_f.name}: portrait 860px SVG label at x={xm.group(1)} > 740 risks 9:16 right-rail encroachment"
                    )
    for st_msg in sticker_pos_issues:
        msg = f"v12.4 BrollStickerCallout stamp collision risk: {st_msg}"
        if enforce_ep26_hard:
            errors.append(msg)
        else:
            warnings.append(msg)
    for pr_msg in portrait_svg_rail_issues:
        msg = f"v12.4 portrait SVG right-rail guard: {pr_msg}"
        if enforce_ep26_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 15. v12.4 Ep27+ Static SVG DimensionLine Midpoint vs Sibling SvgHaloText Vertical Collision Guard (<=24px)
    dim_halo_collisions: list[str] = []
    enforce_ep27_hard = ep_num >= 27
    for tsx_f in sorted(episode_dir.glob("*.tsx")):
        if not (tsx_f.name.endswith("Sims.tsx") or "Short" in tsx_f.name):
            continue
        tsrc = tsx_f.read_text(encoding="utf-8")
        for svgm in re.finditer(r"<svg\b[\s\S]*?</svg>", tsrc):
            svg_blk = svgm.group(0)
            dim_mids: list[tuple[float, float, str]] = []
            for dm in re.finditer(r"<DimensionLine\b([^>]*)/>", svg_blk, re.S):
                da = dm.group(1)
                x1m = re.search(r"\bx1\s*=\s*\{\s*(-?\d+(?:\.\d+)?)\s*\}", da)
                y1m = re.search(r"\by1\s*=\s*\{\s*(-?\d+(?:\.\d+)?)\s*\}", da)
                x2m = re.search(r"\bx2\s*=\s*\{\s*(-?\d+(?:\.\d+)?)\s*\}", da)
                y2m = re.search(r"\by2\s*=\s*\{\s*(-?\d+(?:\.\d+)?)\s*\}", da)
                if x1m and y1m and x2m and y2m:
                    mx = (float(x1m.group(1)) + float(x2m.group(1))) / 2.0
                    my = (float(y1m.group(1)) + float(y2m.group(1))) / 2.0
                    lm = re.search(r'\blabel\s*=\s*["\']([^"\']*)["\']', da)
                    dim_mids.append((mx, my, lm.group(1) if lm else ""))
            if not dim_mids:
                continue
            for hm in re.finditer(r"<SvgHaloText\b([^>]*)>", svg_blk, re.S):
                ha = hm.group(1)
                txm = re.search(r"\bx\s*=\s*\{\s*(-?\d+(?:\.\d+)?)\s*\}", ha)
                tym = re.search(r"\by\s*=\s*\{\s*(-?\d+(?:\.\d+)?)\s*\}", ha)
                if not (txm and tym):
                    continue
                tx, ty = float(txm.group(1)), float(tym.group(1))
                for mx, my, dlab in dim_mids:
                    if abs(my - ty) <= 24.0 and abs(mx - tx) <= 180.0:
                        dim_halo_collisions.append(
                            f"{tsx_f.name}: <DimensionLine '{dlab}' mid=({mx:.0f},{my:.0f})> within <=24px vertically of <SvgHaloText ({tx:.0f},{ty:.0f})>"
                        )
    for dh_msg in dim_halo_collisions:
        msg = f"v12.4 SVG DimensionLine/SvgHaloText collision: {dh_msg}"
        if enforce_ep27_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 16. v12.4 Ep28+ Native Portrait (height > width) B-Roll Guard for *_v.mp4 & Short1/Short2 B-Roll Clips
    portrait_broll_issues: list[str] = []
    enforce_ep28_hard = ep_num >= 28
    clip_dims_map: dict[str, tuple[int, int, bool]] = {}
    for mp in cand_manifests:
        if mp.exists():
            try:
                bm_dims = json.loads(mp.read_text(encoding="utf-8"))
                for row in bm_dims.get("clips") or []:
                    cname = Path(str(row.get("file") or "")).name
                    cw = int(row.get("width") or 0)
                    ch = int(row.get("height") or 0)
                    cvert = bool(row.get("vertical"))
                    if cname:
                        clip_dims_map[cname] = (cw, ch, cvert)
                break
            except Exception:
                pass
    for cname, (cw, ch, cvert) in sorted(clip_dims_map.items()):
        if (cvert or cname.lower().endswith("_v.mp4")) and cw > 0 and ch > 0 and ch <= cw:
            portrait_broll_issues.append(
                f"broll_manifest.json: portrait clip '{cname}' has landscape dims {cw}x{ch} (must be native portrait height > width, e.g. 1080x1920)"
            )
    for sh_f in sorted(episode_dir.glob("*Short*Vertical.tsx")):
        sh_src = sh_f.read_text(encoding="utf-8")
        for bname in sorted(set(re.findall(r"broll_[A-Za-z0-9_]+\.mp4", sh_src))):
            dims = clip_dims_map.get(bname)
            if dims and dims[0] > 0 and dims[1] > 0 and dims[1] <= dims[0]:
                portrait_broll_issues.append(
                    f"{sh_f.name}: mounts landscape B-roll '{bname}' ({dims[0]}x{dims[1]}) inside 9:16 Short (risks letterboxing; use native portrait *_v.mp4)"
                )
    for pb_msg in portrait_broll_issues:
        msg = f"v12.4 portrait B-roll orientation guard: {pb_msg}"
        if enforce_ep28_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 17. v12.4 Ep30+ Static 16:9 B-Roll Overlay Duration Guard (prevents mid-shot fade-out when durationFrames < 140)
    short_broll_overlay_issues: list[str] = []
    enforce_ep30_hard = ep_num >= 30
    for ch_f in ch_files_ordered:
        csrc = ch_f.read_text(encoding="utf-8")
        for om in re.finditer(r"<(BrollKineticStatPill|BrollStickerCallout)\b([^>]*)>", csrc, re.S):
            comp_name, attrs = om.group(1), om.group(2)
            if re.search(r"\bvertical\b", attrs):
                continue
            dm = re.search(r"\bdurationFrames\s*=\s*\{\s*(\d+)\s*\}", attrs)
            if dm and int(dm.group(1)) < 140:
                short_broll_overlay_issues.append(
                    f"{ch_f.name}: 16:9 <{comp_name} durationFrames={{{dm.group(1)}}}> < 140f risks mid-shot fade-out (use >= 140f)"
                )
    for ov_msg in short_broll_overlay_issues:
        msg = f"v12.4 B-roll overlay duration guard: {ov_msg}"
        if enforce_ep30_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 18. v12.4 Ep31+ Static Cutout RGBA Transparency Guard (prevents opaque white-box cutouts reaching Gate C)
    cutout_alpha_issues: list[str] = []
    enforce_ep31_hard = ep_num >= 31
    media_ep_dir = ROOT_DIR / "public" / "media" / episode_dir.name
    if media_ep_dir.exists():
        try:
            from PIL import Image as _PilImage  # local optional import
            import numpy as _np
            for cut_png in sorted(media_ep_dir.glob("cutout_*.png")):
                try:
                    with _PilImage.open(cut_png) as cim:
                        rgba = cim.convert("RGBA")
                        a_ch = _np.asarray(rgba, dtype=_np.uint8)[:, :, 3]
                        pct_trans = float((a_ch < 20).mean() * 100.0)
                    if pct_trans < 10.0:
                        cutout_alpha_issues.append(
                            f"{cut_png.name}: only {pct_trans:.1f}% transparent pixels (< 10.0%) — opaque studio backdrop box! Run scripts/prep_v3_cutouts.py --transparent-alpha"
                        )
                except Exception:
                    pass
        except Exception:
            pass
    for ca_msg in cutout_alpha_issues:
        msg = f"v12.4 cutout RGBA transparency guard: {ca_msg}"
        if enforce_ep31_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 19. v12.4 Ep31+ Static CadModel3D vertical prop forwarding guard (prevents 16:9 bracket cut in 9:16 Shorts)
    cad_vertical_issues: list[str] = []
    for cad_f in sorted(episode_dir.glob("*Cad3D*.tsx")):
        csrc = cad_f.read_text(encoding="utf-8")
        if re.search(r"<CadCalloutOverlay\b[^>]*\bvertical\s*=", csrc, re.S):
            for cm in re.finditer(r"<CadModel3D\b([^>]*)>", csrc, re.S):
                if not re.search(r"\bvertical\b", cm.group(1)):
                    cad_vertical_issues.append(
                        f"{cad_f.name}: <CadModel3D> omits vertical={{vertical}} while sibling <CadCalloutOverlay> uses vertical (causes 16:9 frame bracket cut at y=54% in 9:16 Shorts)"
                    )
    for cv_msg in cad_vertical_issues:
        msg = f"v12.4 CadModel3D vertical prop guard: {cv_msg}"
        if enforce_ep31_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 20. v12.5 Ep35+ High-Contrast Surface Rhythm Guard (requires >= 1 tone="obsidian-lab" beat across 16:9 chapters)
    obsidian_tone_count = 0
    obsidian_tone_issues: list[str] = []
    enforce_v125_hard = ep_num >= 35
    obsidian_rx = re.compile(r"""\btone\s*=\s*(?:["']obsidian-lab["']|\{\s*["']obsidian-lab["']\s*\})""")
    if ch_files_ordered:
        for ch_f in ch_files_ordered:
            csrc = ch_f.read_text(encoding="utf-8")
            obsidian_tone_count += len(obsidian_rx.findall(csrc))
        if obsidian_tone_count < 1:
            obsidian_tone_issues.append(
                f"0 tone=\"obsidian-lab\" beats across {len(ch_files_ordered)} 16:9 chapter(s) "
                "(add >= 1 dark obsidian-lab surface beat to break wall-to-wall medium blue)"
            )
    for ob_msg in obsidian_tone_issues:
        msg = f"v12.5 high-contrast surface rhythm guard: {ob_msg}"
        if enforce_v125_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 21. v12.5 Ep35+ Mobile-First SVG Micro-Text Floor (>= 15px for literal labels >= 6 chars in 16:9 files)
    svg_micro_text_issues: list[str] = []
    svg_text_tag_rx = re.compile(r"<text\b([^>]*)>([^<{]+)</text>", re.S)
    for tsx_f in sorted(episode_dir.glob("*.tsx")):
        if "Short" in tsx_f.name:
            continue
        tsrc = tsx_f.read_text(encoding="utf-8")
        for tm in svg_text_tag_rx.finditer(tsrc):
            attrs, inner = tm.group(1), " ".join(tm.group(2).split())
            if len(inner) < 6:
                continue
            fsm = re.search(r"\bfontSize\s*=\s*(?:\{\s*(\d+(?:\.\d+)?)\s*\}|[\"'](\d+(?:\.\d+)?)[\"'])", attrs)
            if not fsm:
                continue
            fs_val = float(fsm.group(1) or fsm.group(2))
            if fs_val < 15.0:
                svg_micro_text_issues.append(
                    f"{tsx_f.name}: <text fontSize={fs_val:g}>\"{inner[:32]}\"</text> < 15px mobile legibility floor"
                )
    for sm_msg in svg_micro_text_issues:
        msg = f"v12.5 mobile SVG text floor guard: {sm_msg}"
        if enforce_v125_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 22. v12.6 Ep42+ Static Chart Callout & Map Pin Tag Length Guard (prevents pill/Y-axis overflows reaching Gate C)
    chart_map_label_issues: list[str] = []
    enforce_ep42_hard = ep_num >= 42
    for tsx_f in sorted(episode_dir.glob("*.tsx")):
        tsrc = tsx_f.read_text(encoding="utf-8")
        for cm in re.finditer(r"<StagedBlueprintChart\b([^>]*)/?>", tsrc, re.S):
            c_attrs = cm.group(1)
            ctm = re.search(r'\bcalloutText\s*=\s*["\']([^"\']+)["\']', c_attrs)
            if ctm and len(ctm.group(1).strip()) > 32:
                val = ctm.group(1).strip()
                chart_map_label_issues.append(
                    f"{tsx_f.name}: <StagedBlueprintChart calloutText> is {len(val)}c > 32c ('{val[:40]}')"
                )
        for mm in re.finditer(r"<BlueprintMapCanvas\b([\s\S]*?)/>", tsrc):
            m_attrs = mm.group(1)
            pins_m = re.search(r"\bpins\s*=\s*\{\s*\[([\s\S]*?)\]\s*\}", m_attrs)
            if not pins_m:
                continue
            for tag_m in re.finditer(r'\btag\s*:\s*["\']([^"\']+)["\']', pins_m.group(1)):
                tval = tag_m.group(1).strip()
                if len(tval) > 22:
                    chart_map_label_issues.append(
                        f"{tsx_f.name}: <BlueprintMapCanvas> pin tag is {len(tval)}c > 22c ('{tval[:32]}')"
                    )
    for cml_msg in chart_map_label_issues:
        msg = f"v12.6 chart/map pill length guard: {cml_msg}"
        if enforce_ep42_hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    # 23. v12.6 Literal JSX Unicode Escape Guard (bare JSX text & plain string props never interpret \uXXXX!)
    literal_jsx_unicode_issues: list[str] = []
    jsx_bare_u_rx = re.compile(r'(?<!=)>([^<{}"`]*\\u[0-9a-fA-F]{4}[^<{}"`]*)<(?:/|[A-Za-z])', re.S)
    jsx_attr_u_rx = re.compile(
        r'<[A-Za-z][A-Za-z0-9_.]*\b(?:[^>{}]|\{[^{}]*\})*?\b([A-Za-z_][A-Za-z0-9_]*)\s*=\s*"([^"]*\\u[0-9a-fA-F]{4}[^"]*)"',
        re.S,
    )
    for tsx_f in sorted(episode_dir.glob("*.tsx")):
        tsrc = tsx_f.read_text(encoding="utf-8")
        for um in jsx_bare_u_rx.finditer(tsrc):
            snippet = " ".join(um.group(1).split())[:64]
            literal_jsx_unicode_issues.append(
                f"{tsx_f.name}: bare JSX text contains literal unicode escape ('{snippet}') — wrap in {{\"...\"}}"
            )
        for am in jsx_attr_u_rx.finditer(tsrc):
            attr_name = am.group(1)
            attr_val = " ".join(am.group(2).split())[:56]
            literal_jsx_unicode_issues.append(
                f"{tsx_f.name}: plain JSX attribute {attr_name}=\"...\" contains literal unicode escape ('{attr_val}') — use {attr_name}={{\"...\"}}"
            )
    for ju_msg in literal_jsx_unicode_issues:
        errors.append(f"v12.6 literal JSX unicode escape guard: {ju_msg}")

    return errors, {
        "thumbnailWordCounts": thumb_word_counts,
        "devJargonLeaks": dev_leaks,
        "rawSubscriptLeaks": subscript_leaks,
        "perBeatBreaches": per_beat_breaches,
        "ch01First30sCuts": ch01_30s_shots,
        "simBackgrounds": {"dark": sim_dark_hits, "brightOrCyan": sim_bright_hits},
        "revealPauseWindows": reveal_pauses,
        "forceVectorEdgeWarnings": fv_edge_clips,
        "svgBoxOverflowWarnings": svg_box_overflows,
        "siCorruptionHits": si_corruption_hits,
        "lowContrastRedHits": low_contrast_red_hits,
        "oversizedXSlashHits": xslash_hits,
        "cadCalloutIssues": cad_callout_issues,
        "headlineWrapWarnings": headline_wrap_warnings,
        "brollPreStillIssues": broll_prestill_issues,
        "cardLayoutIssues": card_layout_issues,
        "stickerPosIssues": sticker_pos_issues,
        "portraitSvgRailIssues": portrait_svg_rail_issues,
        "dimHaloCollisions": dim_halo_collisions,
        "portraitBrollIssues": portrait_broll_issues,
        "shortBrollOverlayIssues": short_broll_overlay_issues,
        "cutoutAlphaIssues": cutout_alpha_issues,
        "cadVerticalIssues": cad_vertical_issues,
        "obsidianToneCount": obsidian_tone_count,
        "obsidianToneIssues": obsidian_tone_issues,
        "svgMicroTextIssues": svg_micro_text_issues,
        "chartMapLabelIssues": chart_map_label_issues,
        "literalJsxUnicodeIssues": literal_jsx_unicode_issues,
        "warnings": warnings,
    }


def _extract_shot_blocks(src: str) -> list[str]:
    """Slice inside every MultiAngleShotDirector shots={[...]} (balanced brackets) for clean per-shot counting."""
    matches = list(re.finditer(r"shots=\{\s*\[", src))
    if not matches:
        parts = re.split(r"(?=\bstartFrame\s*:)", src)
        blocks = [p for p in parts[1:] if "render" in p]
        return blocks if blocks else ([src] if "render" in src else [])
    all_blocks: list[str] = []
    for m in matches:
        pos = m.end()
        depth = 1
        while pos < len(src) and depth > 0:
            if src[pos] == "[":
                depth += 1
            elif src[pos] == "]":
                depth -= 1
            pos += 1
        slice_src = src[m.end() : max(m.end(), pos - 1)]
        parts = re.split(r"(?=\bstartFrame\s*:)", slice_src)
        all_blocks.extend(p for p in parts[1:] if "render" in p)
    return all_blocks


def _audit_foley_cues_in_src(src: str, ch_name: str) -> list[str]:
    errs: list[str] = []
    for fm in re.finditer(r"sceneFoleyCues=\{\s*\[", src):
        pos = fm.end()
        depth = 1
        while pos < len(src) and depth > 0:
            if src[pos] == "[":
                depth += 1
            elif src[pos] == "]":
                depth -= 1
            pos += 1
        arr_body = src[fm.end() : max(fm.end(), pos - 1)]
        for obj_m in re.finditer(r"\{([^{}]*)\}", arr_body):
            obj = obj_m.group(1)
            dm = re.search(r"durationFrames\s*:\s*(\d+)", obj)
            vm = re.search(r"volume\s*:\s*([0-9]+(?:\.[0-9]+)?)", obj)
            if dm and int(dm.group(1)) > 120:
                errs.append(f"{ch_name}: sceneFoleyCue durationFrames={dm.group(1)} exceeds 120f (4.0s)")
            if vm and float(vm.group(1)) > 0.16:
                errs.append(f"{ch_name}: sceneFoleyCue volume={vm.group(1)} exceeds 0.16")
    return errs


def _probe_video_frames(mp4_path: Path) -> int | None:
    try:
        proc = subprocess.run(
            ["ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", str(mp4_path)],
            capture_output=True, text=True, check=False,
        )
        val = (proc.stdout or "").strip().split(",")[0].strip()
        return int(val) if val.isdigit() else None
    except Exception:
        return None


def audit_v10_craft(
    timeline: dict[str, Any],
    episode_dir: Path,
    check_media: bool = False,
    v11_mode: bool = False,
    max_plate_reuse: int = 3,
    min_world1_ratio: float | None = None,
    min_world2_ratio: float = 0.15,
    max_static_photo_ratio: float | None = None,
    min_live_broll_ratio: float = 0.35,
    min_broll_per_chapter: int = 2,
    min_broll_overlays: int = 6,
    min_cutouts: int = 2,
    min_bgm_volume: float = 0.35,
    bank_manifest_path: Path | None = None,
) -> tuple[list[str], dict[str, Any]]:
    """Enforce Blueprint Earth v10/v11 3-World, B-roll density, tactile overlays, SpecimenSpine, voice & audio gates."""
    errors: list[str] = []
    eff_min_w1 = (0.45 if v11_mode else 0.40) if min_world1_ratio is None else min_world1_ratio
    eff_max_static = (0.20 if v11_mode else 0.30) if max_static_photo_ratio is None else max_static_photo_ratio
    tag = "v11" if v11_mode else "v10"

    ch_files = sorted(episode_dir.glob("*Chapter0[1-6].tsx"))
    short_files = sorted(episode_dir.glob("*Short*Vertical.tsx"))

    plate_shot_counts: dict[str, int] = {}
    total_shots = 0
    world1_shots = 0
    world2_shots = 0
    compare_beat_count = 0
    static_photo_shots = 0
    live_broll_shots = 0
    broll_per_chapter: dict[str, int] = {}
    broll_overlay_count = 0
    cutout_count = 0
    tactile_v11_count = 0
    spine_stages: list[int] = []
    broll_seen: set[str] = set()

    for ch_path in ch_files:
        src = ch_path.read_text(encoding="utf-8")
        if "CinemaAudioBedV9" in src:
            errors.append(f"{ch_path.name}: forbidden <CinemaAudioBedV9> under {tag} (use <CinemaAudioBedV10>)")
        if re.search(r"\bambienceFile\b", src):
            errors.append(f"{ch_path.name}: forbidden ambienceFile prop under {tag}")
        if "CinemaAudioBedV10" not in src:
            errors.append(f"{ch_path.name}: missing <CinemaAudioBedV10>")

        if v11_mode:
            for vm in re.finditer(r"baseBgmVolume\s*=\s*\{\s*([0-9]+(?:\.[0-9]+)?)\s*\}", src):
                if float(vm.group(1)) < min_bgm_volume:
                    errors.append(f"{ch_path.name}: v11 baseBgmVolume={vm.group(1)} < {min_bgm_volume} audible music floor")
            if re.search(r"<(?:DraftingDeskCompareBeat|StudioLightCanvas)\b", src):
                errors.append(
                    f"{ch_path.name}: v11.1 forbids full-screen cream <DraftingDeskCompareBeat>/<StudioLightCanvas> (use <BlueprintCompareBeat> + physical <BlueprintSpecCard> props)"
                )

        errors.extend(_audit_foley_cues_in_src(src, ch_path.name))

        if "<SpecimenSpine" in src:
            sp_pos = src.index("<SpecimenSpine")
            sp_slice = src[sp_pos : sp_pos + 1200]
            sp_m = re.search(r"activeStageIndex=\{\s*(\d+)\s*\}", sp_slice)
            if sp_m:
                spine_stages.append(int(sp_m.group(1)))

        for bn in re.findall(r"broll_[A-Za-z0-9_]+\.mp4", src):
            broll_seen.add(bn)

        compare_beat_count += len(re.findall(r"<(?:BlueprintCompareBeat|BlueprintVersusBeat)\b", src))
        broll_overlay_count += len(re.findall(r"<(?:BrollStickerCallout|BrollFloatingChart|BrollMarkerHighlight|BrollKineticStatPill)\b", src))
        cutout_count += len(set(re.findall(r"(?:cutout_[A-Za-z0-9_.-]+\.png|stickerSrc\s*=\s*['\"][^'\"]+['\"])", src)))
        tactile_v11_count += len(re.findall(r"<(?:BlueprintMapCanvas|BlueprintSplitFlap|StagedBlueprintChart|BlueprintMarkerAnnotate|BlueprintSpecCard|BlueprintVersusBeat|BlueprintBarChart)\b", src))

        ch_broll_shots = 0
        for blk in _extract_shot_blocks(src):
            total_shots += 1
            for plate in set(re.findall(r"plate_[A-Za-z0-9_.-]+\.(?:jpg|jpeg|png|webp)", blk)):
                plate_shot_counts[plate] = plate_shot_counts.get(plate, 0) + 1
            has_w1 = any(tok in blk for tok in ("BlueprintMechanismBeat", "BlueprintCompareBeat", "BlueprintVersusBeat", "CadModel3D", "SpecimenSpine", "BlueprintPaper", "Blueprint3D", "BlueprintMapCanvas")) or bool(re.search(r"<[A-Za-z0-9_]*(?:Sim|Cad3D)\b", blk))
            has_w2 = any(tok in blk for tok in ("DraftingDeskCompareBeat", "StudioLightCanvas", "VisualMultiplicationStage", "PrimarySourceProofCard"))
            has_live_video = ("videoSrc" in blk) or bool(re.search(r"broll_[A-Za-z0-9_]+\.mp4", blk))
            is_static_photo = ("CinemaMediaPlate" in blk or "RealWorldProofBeat" in blk) and not has_live_video
            if has_w1:
                world1_shots += 1
            if has_w2:
                world2_shots += 1
            if has_live_video:
                live_broll_shots += 1
                ch_broll_shots += 1
            if is_static_photo:
                static_photo_shots += 1

        broll_per_chapter[ch_path.name] = ch_broll_shots
        if v11_mode and ch_broll_shots < min_broll_per_chapter:
            errors.append(
                f"{ch_path.name}: v11 live video B-roll drought ({ch_broll_shots} shot(s) < {min_broll_per_chapter} per chapter)"
            )

    for plate, cnt in sorted(plate_shot_counts.items()):
        if cnt > max_plate_reuse:
            errors.append(f"{tag} plate anti-slideshow violation: {plate} used in {cnt} distinct shots (> {max_plate_reuse}x cap)")

    w1_ratio = round(world1_shots / max(1, total_shots), 3)
    w2_ratio = round(world2_shots / max(1, total_shots), 3)
    st_ratio = round(static_photo_shots / max(1, total_shots), 3)
    broll_ratio = round(live_broll_shots / max(1, total_shots), 3)
    if total_shots > 0:
        if w1_ratio < eff_min_w1:
            errors.append(f"{tag} World-1 Blueprint Family ratio {w1_ratio*100:.0f}% < {eff_min_w1*100:.0f}% floor")
        if (not v11_mode) and w2_ratio < min_world2_ratio:
            errors.append(f"{tag} World-2 ratio {w2_ratio*100:.0f}% < {min_world2_ratio*100:.0f}% floor")
        if st_ratio > eff_max_static:
            errors.append(f"{tag} static photo ratio {st_ratio*100:.0f}% > {eff_max_static*100:.0f}% cap")
        if v11_mode and broll_ratio < min_live_broll_ratio:
            errors.append(f"v11 live video B-roll ratio {broll_ratio*100:.0f}% < {min_live_broll_ratio*100:.0f}% floor")

    if v11_mode and ch_files:
        if compare_beat_count < 1:
            errors.append("v11.1 tonal rhythm violation: need >= 1 <BlueprintCompareBeat> (lit-drafting blue compare mat) across chapters")
        if broll_overlay_count < min_broll_overlays:
            errors.append(f"v11 overlay richness violation: only {broll_overlay_count} B-roll overlay(s) (need >= {min_broll_overlays} BrollStickerCallout/BrollFloatingChart/BrollMarkerHighlight)")
        if cutout_count < min_cutouts:
            errors.append(f"v11 cutout richness violation: only {cutout_count} 3D cutout/sticker reference(s) (need >= {min_cutouts})")
        if tactile_v11_count < 1:
            errors.append("v11 tactile diagram violation: need >= 1 BlueprintMapCanvas, BlueprintSplitFlap, StagedBlueprintChart, BlueprintSpecCard, or BlueprintMarkerAnnotate")

    if ch_files:
        strictly_inc = len(spine_stages) >= 4 and all(spine_stages[i] > spine_stages[i - 1] for i in range(1, len(spine_stages)))
        if not strictly_inc:
            errors.append(f"{tag} SpecimenSpine progression failed: found stages {spine_stages} (need >= 4 chapters strictly increasing)")

    # Voice, engine, WPM, musicMood & anti-leak timeline checks
    valid_moods = {"workshop", "focus", "tension", "resolve", "anchor", "drive"}
    is_v12_tl = (str(timeline.get("pipelineVersion") or "").lower() == "v12") or (timeline.get("bgmMode") == "master")
    ep_num_tl = parse_episode_number(str(timeline.get("episodeCode") or "ep18"))
    ch_wpm_lo, ch_wpm_hi = ((178.0, 202.0) if ep_num_tl <= 18 else (178.0, 198.0)) if v11_mode else (164.0, 184.0)
    sh_wpm_lo, sh_wpm_hi = (168.0, 186.0) if v11_mode else (168.0, 188.0)
    for ch in timeline.get("chapters") or []:
        cid = ch.get("id", "ch?")
        if ch.get("ambienceFile"):
            errors.append(f"{cid}: {tag} forbids timeline ambienceFile ('{ch.get('ambienceFile')}')")
        if not (is_v12_tl and ch.get("bgmSrc")) and ch.get("musicMood") not in valid_moods:
            errors.append(f"{cid}: {tag} requires valid timeline musicMood in {sorted(valid_moods)} (got {ch.get('musicMood')!r})")
        cwpm = ch.get("wpm")
        if cwpm is None or not (ch_wpm_lo <= float(cwpm) <= ch_wpm_hi):
            errors.append(f"{cid}: {tag} chapter WPM {cwpm!r} missing or outside {int(ch_wpm_lo)}-{int(ch_wpm_hi)} band")
        for seg in ch.get("segments") or []:
            if seg.get("voice") != "Zubenelgenubi":
                errors.append(f"{seg.get('id', cid)}: {tag} requires voice 'Zubenelgenubi' (got {seg.get('voice')!r})")
            if seg.get("engine") != "gemini:gemini-3.8-flash-tts:aistudio":
                errors.append(f"{seg.get('id', cid)}: {tag} requires engine 'gemini:gemini-3.8-flash-tts:aistudio' (got {seg.get('engine')!r})")

    for sid, sdata, kind in _iter_vertical_units(timeline):
        if kind != "short":
            continue
        if sdata.get("ambienceFile"):
            errors.append(f"{sid}: {tag} forbids timeline ambienceFile ('{sdata.get('ambienceFile')}')")
        if not (is_v12_tl and sdata.get("bgmSrc")) and sdata.get("musicMood") not in valid_moods:
            errors.append(f"{sid}: {tag} requires valid timeline musicMood in {sorted(valid_moods)} (got {sdata.get('musicMood')!r})")
        if sdata.get("voice") != "Zubenelgenubi":
            errors.append(f"{sid}: {tag} requires voice 'Zubenelgenubi' (got {sdata.get('voice')!r})")
        if sdata.get("engine") != "gemini:gemini-3.8-flash-tts:aistudio":
            errors.append(f"{sid}: {tag} requires engine 'gemini:gemini-3.8-flash-tts:aistudio' (got {sdata.get('engine')!r})")
        swpm = sdata.get("wpm")
        if swpm is None or not (sh_wpm_lo <= float(swpm) <= sh_wpm_hi):
            errors.append(f"{sid}: {tag} Short WPM {swpm!r} missing or outside {int(sh_wpm_lo)}-{int(sh_wpm_hi)} band")

    # 9:16 Shorts hook, parity & DepthLayeredHero floor
    for sf in short_files:
        ssrc = sf.read_text(encoding="utf-8")
        if "CinemaAudioBedV9" in ssrc:
            errors.append(f"{sf.name}: forbidden <CinemaAudioBedV9> under {tag}")
        if "CinemaAudioBedV10" not in ssrc:
            errors.append(f"{sf.name}: missing <CinemaAudioBedV10>")
        if re.search(r"\bambienceFile\b", ssrc):
            errors.append(f"{sf.name}: forbidden ambienceFile prop under {tag}")
        if v11_mode:
            for vm in re.finditer(r"baseBgmVolume\s*=\s*\{\s*([0-9]+(?:\.[0-9]+)?)\s*\}", ssrc):
                if float(vm.group(1)) < min_bgm_volume:
                    errors.append(f"{sf.name}: v11 baseBgmVolume={vm.group(1)} < {min_bgm_volume} audible music floor")
            if re.search(r"<(?:DraftingDeskCompareBeat|StudioLightCanvas)\b", ssrc):
                errors.append(f"{sf.name}: v11.1 Shorts forbid full-screen cream <DraftingDeskCompareBeat>/<StudioLightCanvas> (use <BlueprintCompareBeat vertical />)")
        if "ShortsParadoxHookV10" not in ssrc:
            errors.append(f"{sf.name}: {tag} Shorts require <ShortsParadoxHookV10> on Beat 01")
        if not re.search(r"<BlueprintMechanismBeat\b[^>]*\bvertical\b", ssrc, re.S):
            errors.append(f"{sf.name}: {tag} Shorts require >= 1 <BlueprintMechanismBeat vertical />")
        if v11_mode:
            if not re.search(r"<(?:BlueprintCompareBeat|BlueprintVersusBeat)\b[^>]*\bvertical\b", ssrc, re.S):
                errors.append(f"{sf.name}: v11.1 Shorts require >= 1 <BlueprintCompareBeat vertical />")
        elif not re.search(r"<DraftingDeskCompareBeat\b[^>]*\bvertical\b", ssrc, re.S):
            errors.append(f"{sf.name}: {tag} Shorts require >= 1 <DraftingDeskCompareBeat vertical />")
        for dm in re.finditer(r"<DepthLayeredHero\b[^>]*fgBottomPx=\{\s*(\d+)\s*\}", ssrc, re.S):
            if int(dm.group(1)) < 615:
                errors.append(f"{sf.name}: DepthLayeredHero fgBottomPx={dm.group(1)} < 615 floor")

    # v11 real instrumental workshop music bank check
    if v11_mode:
        m_path = bank_manifest_path or (ROOT_DIR / "public" / "audio" / "bpe_workshop" / "manifest.json")
        if not m_path.exists():
            errors.append(f"v11 missing workshop music bank manifest: {m_path}")
        else:
            try:
                m_data = json.loads(m_path.read_text(encoding="utf-8"))
                if m_data.get("version") not in ("v11", "v12") or len(m_data.get("tracks") or []) < 3:
                    errors.append(
                        f"v11/v12 workshop bank manifest must be version 'v11'/'v12' with >= 3 tracks (got version={m_data.get('version')!r}, tracks={len(m_data.get('tracks') or [])})"
                    )
            except Exception as exc:
                errors.append(f"v11 invalid workshop bank manifest JSON: {exc}")

    # Optional B-roll frame count & v11.3 single-pass non-loop duration verification
    if check_media:
        ep_slug = str(timeline.get("episodeCode", "")).lower()
        media_dir = ROOT_DIR / "public" / "media" / ep_slug
        for bname in sorted(broll_seen):
            bp = media_dir / bname
            if bp.exists():
                frames = _probe_video_frames(bp)
                if frames is not None and frames < 60:
                    errors.append(f"{bname}: only {frames} frames (< 60 minimum)")
        bman_path = media_dir / "broll_manifest.json"
        if v11_mode and bman_path.exists():
            try:
                bman = json.loads(bman_path.read_text(encoding="utf-8"))
                for row in bman.get("clips") or []:
                    fname = Path(str(row.get("file", ""))).name
                    dur_c = float(row.get("durationSec") or 0.0)
                    is_vert = bool(row.get("vertical"))
                    if (not is_vert) and dur_c < 4.5:
                        errors.append(f"v11.3 B-roll too short (risk of 2-3x looping): {fname} durationSec={dur_c}s < 4.5s (target 6.0-8.5s single-pass)")
                    if (not is_vert) and bool(row.get("seamlessLoop")):
                        errors.append(f"v11.3 B-roll forbids xfade seamlessLoop on moving landscape clip: {fname} (use single-pass 6.0-8.5s)")
            except Exception as exc:
                errors.append(f"v11.3 invalid broll_manifest.json: {exc}")

    return errors, {
        "v11Mode": v11_mode,
        "plateShotCounts": plate_shot_counts,
        "totalShots": total_shots,
        "world1Ratio": w1_ratio,
        "world2Ratio": w2_ratio,
        "blueprintCompareBeats": compare_beat_count,
        "liveBrollRatio": broll_ratio,
        "brollPerChapter": broll_per_chapter,
        "staticPhotoRatio": st_ratio,
        "brollOverlays": broll_overlay_count,
        "cutouts": cutout_count,
        "tactileV11Widgets": tactile_v11_count,
        "specimenSpineStages": spine_stages,
    }


BANNED_BPE_BGM_FILES: set[str] = {
    "bgm_curious_workshop.mp3",
    "bgm_curious_workshop_b.mp3",
    "bgm_blueprint_focus.mp3",
    "bgm_blueprint_focus_b.mp3",
    "bgm_tension_probe_b.mp3",
    "bgm_discovery_lift.mp3",
    "bgm_discovery_lift_b.mp3",
}


def audit_v12_audio_and_layout(
    timeline: dict[str, Any],
    episode_dir: Path,
    *,
    registry_path: Path | None = None,
    bank_manifest_path: Path | None = None,
) -> tuple[list[str], dict[str, Any]]:
    """Enforce Blueprint Earth v12 master-level BGM, 7-track ban, <=3 track cap, Act-1 rotation, and DimensionLine bounds."""
    errors: list[str] = []
    warnings: list[str] = []
    ep_code = str(timeline.get("episodeCode") or episode_dir.name).upper()
    ep_num = parse_episode_number(ep_code)
    ep_id = f"ep{ep_num:02d}" if ep_num > 0 else episode_dir.name.lower()

    active_bank_files: set[str] | None = None
    if bank_manifest_path is not None and bank_manifest_path.exists():
        try:
            bm_pre = json.loads(bank_manifest_path.read_text(encoding="utf-8"))
            active_bank_files = {
                str(t.get("file") or "").lower()
                for t in (bm_pre.get("tracks") or [])
                if t.get("file") and (bank_manifest_path.parent / str(t["file"])).exists()
            }
        except Exception:
            active_bank_files = None

    ch_bgms: list[str] = []
    for ch in timeline.get("chapters") or []:
        cid = str(ch.get("id") or "ch?")
        bsrc = str(ch.get("bgmSrc") or ch.get("bgmFile") or "").strip()
        if not bsrc:
            errors.append(f"v12 {cid}: missing bgmSrc in timeline")
            continue
        bname = Path(bsrc).name.lower()
        if bname in BANNED_BPE_BGM_FILES:
            errors.append(f"v12 {cid}: banned legacy BGM track '{bname}' referenced in timeline")
        elif active_bank_files is not None and bname not in active_bank_files:
            errors.append(f"v12 {cid}: BGM track '{bname}' does not exist in active v12 workshop bank")
        ch_bgms.append(bname)

    for sid, sdata, _kind in _iter_vertical_units(timeline):
        sb = str(sdata.get("bgmSrc") or sdata.get("bgmFile") or "").strip()
        if sb:
            sbname = Path(sb).name.lower()
            if sbname in BANNED_BPE_BGM_FILES:
                errors.append(f"v12 {sid}: banned legacy BGM track '{sbname}' referenced in timeline")
            elif active_bank_files is not None and sbname not in active_bank_files:
                errors.append(f"v12 {sid}: BGM track '{sbname}' does not exist in active v12 workshop bank")

    distinct_ch_bgms = sorted(set(ch_bgms))
    if ep_num >= 21 and len(distinct_ch_bgms) > 1:
        errors.append(
            f"v12.3 single-track BGM violation: ep{ep_num:02d} uses {len(distinct_ch_bgms)} distinct tracks "
            f"(ep >= 21 requires strictly 1 continuous track per episode): {distinct_ch_bgms}"
        )
    elif len(distinct_ch_bgms) > 3:
        errors.append(f"v12 BGM cap exceeded: {len(distinct_ch_bgms)} distinct tracks (> 3 max; prefer 1-2): {distinct_ch_bgms}")
    elif len(distinct_ch_bgms) == 3:
        warnings.append(f"v12 BGM uses 3 distinct tracks (prefer 1-2): {distinct_ch_bgms}")

    # v12.3 (ep >= 21) intra-episode VO tempo consistency gate (prevents mid-episode speed jumps)
    if ep_num >= 21:
        ch_wpms: list[tuple[str, float]] = []
        seg_wpms: list[tuple[str, float]] = []
        for ch in timeline.get("chapters") or []:
            cid = str(ch.get("id") or "ch?")
            if ch.get("wpm") is not None:
                ch_wpms.append((cid, float(ch["wpm"])))
            for seg in ch.get("segments") or []:
                sid = str(seg.get("id") or cid)
                if seg.get("wpm") is not None:
                    sw = float(seg["wpm"])
                    seg_wpms.append((sid, sw))
                    if not (176.0 <= sw <= 200.0):
                        errors.append(
                            f"v12.3 VO tempo lock: {sid} WPM {sw:.1f} outside 176-200 segment band (target 188)"
                        )
        if len(ch_wpms) >= 2:
            vals = [v for _, v in ch_wpms]
            spread = round(max(vals) - min(vals), 1)
            if spread > 12.0:
                errors.append(
                    f"v12.3 VO tempo spread violation: chapter WPM spread {spread:.1f} > 12.0 max "
                    f"(min={min(vals):.1f}, max={max(vals):.1f})"
                )
            for idx in range(1, len(ch_wpms)):
                jump = round(abs(ch_wpms[idx][1] - ch_wpms[idx - 1][1]), 1)
                if jump > 10.0:
                    errors.append(
                        f"v12.3 VO chapter tempo jump: {ch_wpms[idx - 1][0]} ({ch_wpms[idx - 1][1]:.1f}) -> "
                        f"{ch_wpms[idx][0]} ({ch_wpms[idx][1]:.1f}) delta {jump:.1f} > 10.0 WPM"
                    )
        for idx in range(1, len(seg_wpms)):
            s_jump = round(abs(seg_wpms[idx][1] - seg_wpms[idx - 1][1]), 1)
            if s_jump > 14.0:
                errors.append(
                    f"v12.3 VO segment tempo jump: {seg_wpms[idx - 1][0]} ({seg_wpms[idx - 1][1]:.1f}) -> "
                    f"{seg_wpms[idx][0]} ({seg_wpms[idx][1]:.1f}) delta {s_jump:.1f} > 14.0 WPM"
                )

    # Cross-episode Act-1 rotation check (HARD ERROR at ep >= 20 when registry has prior completed bgmActs)
    cur_opener = ch_bgms[0] if ch_bgms else None
    prev_opener: str | None = None
    if registry_path is not None and registry_path.exists() and cur_opener:
        try:
            reg = json.loads(registry_path.read_text(encoding="utf-8"))
            completed = [
                e for e in (reg.get("episodes") or [])
                if e.get("status") == "completed" and str(e.get("id") or "").strip().lower() != ep_id
            ]
            if completed:
                prev_acts = completed[-1].get("bgmActs") or []
                if prev_acts and isinstance(prev_acts[0], str):
                    prev_opener = Path(prev_acts[0]).name.lower()
        except Exception:
            pass
    if ep_num >= 20 and cur_opener and prev_opener and cur_opener == prev_opener:
        errors.append(
            f"v12 cross-episode BGM rotation violation: Act-1 opener '{cur_opener}' repeats previous episode's Act-1"
        )

    # Check TSX files: bgmMode="master", no chapter_sting.wav on ch02..06, no banned BGM refs, DimensionLine right-edge bounds
    dim_clips: list[str] = []
    for tsx_f in sorted(episode_dir.glob("*.tsx")):
        src = tsx_f.read_text(encoding="utf-8")
        for bf in BANNED_BPE_BGM_FILES:
            if bf in src:
                errors.append(f"v12 {tsx_f.name}: references banned legacy BGM '{bf}'")

        is_audio_unit = bool(re.search(r"(?:Chapter0[1-6]|Short\d+Vertical)\.tsx$", tsx_f.name))
        is_ch2_to_6 = bool(re.search(r"Chapter0[2-6]\.tsx$", tsx_f.name))
        if is_audio_unit:
            for bed_m in re.finditer(r"<CinemaAudioBedV10\b[^>]*>", src, re.S):
                tag_str = bed_m.group(0)
                if not re.search(r'\bbgmMode\s*=\s*["\']master["\']', tag_str):
                    errors.append(f'v12 {tsx_f.name}: <CinemaAudioBedV10> must pass bgmMode="master" for seamless continuous BGM')
                if is_ch2_to_6:
                    if "chapter_sting.wav" in tag_str:
                        errors.append(f"v12 {tsx_f.name}: forbids booming chapter_sting.wav on Ch02-Ch06 (use openingSting={{null}})")
                    elif not re.search(r"\bopeningSting\s*=\s*\{\s*null\s*\}", tag_str):
                        errors.append(f"v12 {tsx_f.name}: Ch02-Ch06 must explicitly pass openingSting={{null}} to disable default inter-chapter sting")

        # Static SFX file existence guard (prevents cloud render 404 crashes on typo'd SFX names)
        for sfx_m in re.finditer(r'["\'](audio/sfx/[^"\']+)["\']', src):
            sfx_rel = sfx_m.group(1)
            if not (ROOT_DIR / "public" / sfx_rel).exists():
                errors.append(f"v12 {tsx_f.name}: missing SFX asset 'public/{sfx_rel}' (not found on disk)")

        # DimensionLine left/right viewBox overflow guard (handles literal viewBox, dynamic viewBox={vb} in vertical sims, and '>' in labels)
        if "<DimensionLine" in src:
            dim_tag_re = re.compile(r'<DimensionLine\b((?:"[^"]*"|\'[^\']*\'|\{[^}]*\}|[^>])*?)\s*/>', re.S)
            for dm in dim_tag_re.finditer(src):
                attrs = dm.group(1)
                side_m = re.search(r'\bside\s*=\s*["\'](left|right)["\']', attrs)
                if not side_m:
                    continue
                side_val = side_m.group(1)
                mx1 = re.search(r"\bx1\s*=\s*\{\s*(\d+)\s*\}", attrs)
                mx2 = re.search(r"\bx2\s*=\s*\{\s*(\d+)\s*\}", attrs)
                moff = re.search(r"\boffset\s*=\s*\{\s*(-?\d+)\s*\}", attrs)
                mlbl = re.search(r'\blabel\s*=\s*["\']([^"\']+)["\']', attrs)
                if not (mx1 and mx2 and mlbl):
                    continue
                before = src[: dm.start()]
                svg_tags = list(re.finditer(r"<svg\b[^>]*>", before, re.S))
                vb_w = 1240
                if svg_tags:
                    last_svg = svg_tags[-1].group(0)
                    lit_vb = re.search(r'viewBox\s*=\s*["\']0\s+0\s+(\d+)\s+(\d+)["\']', last_svg)
                    if lit_vb:
                        vb_w = int(lit_vb.group(1))
                    elif re.search(r"viewBox\s*=\s*\{", last_svg):
                        tail_ctx = before[max(0, svg_tags[-1].start() - 400) : svg_tags[-1].start()]
                        if re.search(r"if\s*\(\s*vertical\s*\)", tail_ctx):
                            vb_w = 820
                mid_x = (int(mx1.group(1)) + int(mx2.group(1))) / 2.0
                off = abs(int(moff.group(1))) if moff else 22
                est_w = len(mlbl.group(1)) * 11.0
                if side_val == "right" and mid_x + off + est_w > vb_w - 6:
                    msg = (
                        f"v12 {tsx_f.name}: DimensionLine '{mlbl.group(1)}' right-edge clip "
                        f"({mid_x + off + est_w:.0f}px > viewBox width {vb_w}px)"
                    )
                    dim_clips.append(msg)
                    errors.append(msg)
                elif side_val == "left" and mid_x - off - est_w < 6:
                    msg = (
                        f"v12 {tsx_f.name}: DimensionLine '{mlbl.group(1)}' left-edge clip "
                        f"({mid_x - off - est_w:.0f}px < 6px)"
                    )
                    dim_clips.append(msg)
                    errors.append(msg)

    if bank_manifest_path is not None and bank_manifest_path.exists():
        try:
            bm = json.loads(bank_manifest_path.read_text(encoding="utf-8"))
            if bm.get("version") != "v12":
                warnings.append(f"Workshop bank manifest version is {bm.get('version')!r} (expected 'v12')")
        except Exception as exc:
            errors.append(f"v12 invalid bank manifest JSON: {exc}")

    return errors, {
        "distinctBgmTracks": len(distinct_ch_bgms),
        "bgmTracks": distinct_ch_bgms,
        "act1Opener": cur_opener,
        "prevEpisodeOpener": prev_opener,
        "dimensionLineClips": dim_clips,
        "warnings": warnings,
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="Blueprint Earth v8.2 / v9.2 / v10 / v11 / v12 Automated Pacing, Sync & Craft Audit")
    ap.add_argument("--episode", required=True, help="Episode id, e.g. ep19")
    ap.add_argument("--allow-dark", action="store_true", help="Relax daylight brightness floor for literal night/space topics")
    ap.add_argument("--skip-stills", action="store_true", help="Skip still brightness check before stills are rendered")
    ap.add_argument("--pre-still", action="store_true", help="Run fast (<2s) pre-still static gate before rendering stills or invoking Critic")
    ap.add_argument("--v9", action="store_true", help="Force Blueprint Earth v9.0/v9.2 checks")
    ap.add_argument("--v10", action="store_true", help="Force Blueprint Earth v10 Curious Field Engineer checks")
    ap.add_argument("--v11", action="store_true", help="Force Blueprint Earth v11 audio, B-roll density & tactile visual checks")
    ap.add_argument("--v12", action="store_true", help="Force Blueprint Earth v12 master BGM, rotation & DimensionLine checks")
    ap.add_argument("--legacy-v11", action="store_true", help="Opt out of v12 auto-enable on ep20+")
    ap.add_argument("--legacy-v10", action="store_true", help="Opt out of v11/v12 auto-enable on ep18+ for v10 fixtures")
    ap.add_argument("--legacy-v9", action="store_true", help="Opt out of v10/v11/v12 auto-enable on ep17+")
    ap.add_argument("--legacy-v82", action="store_true", help="Force legacy v8.2 mode even on ep15+")
    ap.add_argument("--check-audio", action="store_true", help="Verify BGM dynamic range LRA")
    ap.add_argument("--check-media", action="store_true", help="Verify ffprobe frame count >= 60 on episode B-roll clips")
    ap.add_argument("--allow-missing-id-srt", action="store_true", help="Downgrade missing .id.srt to warning (offline mode)")
    args = ap.parse_args()

    ep = args.episode.strip().lower()
    ep_num = parse_episode_number(ep)
    timeline_path = ROOT_DIR / "src" / "data" / f"{ep}_timeline.json"
    ep_dir = ROOT_DIR / "src" / "episodes" / ep
    stills_dir = ROOT_DIR / "out" / f"stills_{ep}"
    final_dir = ROOT_DIR / "Final"

    if not timeline_path.exists():
        print(f"ERROR: Missing timeline {timeline_path}", file=sys.stderr)
        sys.exit(2)

    timeline = json.loads(timeline_path.read_text(encoding="utf-8"))
    tl_is_v12 = (str(timeline.get("pipelineVersion") or "").lower() == "v12") or (timeline.get("bgmMode") == "master")
    use_v12 = (args.v12 or tl_is_v12 or ep_num >= 20) and not args.legacy_v11 and not args.legacy_v10 and not args.legacy_v9 and not args.legacy_v82
    use_v11 = (use_v12 or args.v11 or ep_num >= 18) and not args.legacy_v10 and not args.legacy_v9 and not args.legacy_v82
    use_v10 = (use_v11 or args.v10 or ep_num >= 17) and not args.legacy_v9 and not args.legacy_v82
    use_v9 = (use_v10 or args.v9 or args.pre_still or ep_num >= 15) and not args.legacy_v82
    max_hold_9x16 = 3.6 if use_v11 else 5.0
    sync_errs = audit_timeline_sync(timeline, exempt_intentional_pauses=use_v10)
    hold_errs, pacing_stats = audit_shot_holds(timeline, ep_dir, max_hold_9x16=max_hold_9x16)
    if args.skip_stills or args.pre_still:
        luma_errs, luma_stats = [], {"skipped": True}
    else:
        min_luma = 42.0 if args.allow_dark else (52.0 if use_v11 else 65.0)
        luma_errs, luma_stats = audit_still_brightness(stills_dir, min_avg_luma=min_luma, exempt_world1_blueprint=use_v10)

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
            v10_aliases=use_v10,
        )
        v9_stats["enabled"] = True
        pre_still_errs, pre_still_stats = audit_pre_still_static(
            timeline,
            ep_dir,
            allow_dark=args.allow_dark,
            allow_blueprint_navy=use_v10,
            v11_mode=use_v11,
            max_hold_9x16=max_hold_9x16,
        )
        pre_still_stats["enabled"] = True

    v10_errs: list[str] = []
    v10_stats: dict[str, Any] = {"enabled": False}
    if use_v10:
        v10_errs, v10_stats = audit_v10_craft(timeline, ep_dir, check_media=args.check_media, v11_mode=use_v11)
        v10_stats["enabled"] = True

    v12_errs: list[str] = []
    v12_stats: dict[str, Any] = {"enabled": False}
    if use_v12:
        reg_p = ROOT_DIR / "data" / "episode_registry.json"
        v12_errs, v12_stats = audit_v12_audio_and_layout(
            timeline,
            ep_dir,
            registry_path=reg_p if reg_p.exists() else None,
            bank_manifest_path=ROOT_DIR / "public" / "audio" / "bpe_workshop" / "manifest.json",
        )
        v12_stats["enabled"] = True

    audio_errs: list[str] = []
    audio_stats: dict[str, Any] = {"checked": False}
    if args.check_audio:
        if use_v12:
            bank_refs = sorted(
                {
                    ROOT_DIR / "public" / str(ch.get("bgmSrc") or "")
                    for ch in (timeline.get("chapters") or [])
                    if ch.get("bgmSrc")
                }
            )
            lras = {p.name: measure_audio_lra(p) for p in bank_refs if p.exists()}
            valid_lras = [v for v in lras.values() if v is not None]
            if valid_lras:
                avg_lra = round(sum(valid_lras) / len(valid_lras), 2)
                audio_stats = {"checked": True, "mode": "v12-master-bank", "bgmLraByFile": lras, "avgLra": avg_lra}
                if avg_lra < 2.8:
                    audio_errs.append(f"v12 master bank audio LRA too flat: {avg_lra} LU (< 2.8 LU)")
        else:
            bgm_files = sorted((ROOT_DIR / "public" / "audio" / ep).glob("*_bgm.mp3"))
            lras = {p.name: measure_audio_lra(p) for p in bgm_files}
            valid_lras = [v for v in lras.values() if v is not None]
            if valid_lras:
                avg_lra = round(sum(valid_lras) / len(valid_lras), 2)
                audio_stats = {"checked": True, "bgmLraByFile": lras, "avgLra": avg_lra}
                if avg_lra < 3.4:
                    audio_errs.append(f"v9 audio dynamic range too flat: avg BGM LRA = {avg_lra} LU (< 3.4 LU)")

    all_errors = sync_errs + hold_errs + luma_errs + v9_errs + pre_still_errs + v10_errs + v12_errs + audio_errs
    mode_label = (
        ("v12-pre-still" if args.pre_still else "v12")
        if use_v12
        else (
            ("v11-pre-still" if args.pre_still else "v11")
            if use_v11
            else ("v10-pre-still" if (use_v10 and args.pre_still) else ("v10" if use_v10 else ("v9.2-pre-still" if args.pre_still else ("v9.2" if use_v9 else "v8.2"))))
        )
    )
    report = {
        "episode": ep,
        "mode": mode_label,
        "pass": len(all_errors) == 0,
        "errorCount": len(all_errors),
        "errors": all_errors,
        "pacing": pacing_stats,
        "brightness": luma_stats,
        "v9Craft": v9_stats,
        "v10Craft": v10_stats,
        "v12Craft": v12_stats,
        "preStillStatic": pre_still_stats,
        "audioLra": audio_stats,
    }
    print(json.dumps(report, indent=2))
    if all_errors:
        sys.exit(1)


if __name__ == "__main__":
    main()
