#!/usr/bin/env python3
"""Blueprint Earth v9.2 — Shared Reusable Episode Audio, Pre-TTS Script Lint, Whisper Alignment, CC0 BGM & Dual SRT Builder.

Eliminates rewriting ~250 lines of audio/timeline/metadata boilerplate per episode while adding a
zero-quota **Pre-TTS Script Lint (`--lint-only`)** that catches BEFORE spending a single Gemini TTS call:
  1. Total TTS call budget <= 14 calls standard for Ep17+ (12 chapter segments + 2 Standalone Shorts; legacy <= 15 max with optional teaser1).
  2. Master 16:9 spoken word budget inside sweet spot (`1,380–1,720` words, target `1,450–1,650`).
  3. Zero dead-stop promo outros (`watch the full`, `subscribe`, etc.) in Standalone Explainer Shorts.
  4. Seamless-loop opening/closing check reminder & polarity guard on Shorts.
  5. Dramatic breathing pause holds (`>= 6` `[[PAUSE:1.8..2.2]]` markers across chapters) so EBU R128's
     3-second sliding window produces genuine mixed-master `LRA 4.0–5.2 LU`.
  6. Clean spoken text (zero unstripped markdown, zero raw `P_v` underscores, zero leaked `[BEAT]` syntax).

Usage:
  python3 scripts/episode_audio_builder.py --spec out/ep16_script.json --lint-only
  python3 scripts/episode_audio_builder.py --spec out/ep16_script.json
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import math
import re
import subprocess
import sys
import time
import wave
from pathlib import Path
from typing import Any

import numpy as np

ROOT_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT_DIR / "scripts"))

from bpe_tts_polish import polish_bpe_narration  # noqa: E402
from gemini_tts_pool import (  # noqa: E402
    DELIVERY_STYLE_PRESETS,
    LOCKED_BPE_V10_VOICE,
    _get_faster_whisper_model,
    _load_wav_16k_float32,
    align_words_acoustic,
    build_beats_from_words,
    concat_wavs_with_gaps,
    encode_wav_to_mp3,
    measure_audio_silence_gaps,
    parse_beat_markers,
    parse_pause_markers,
    synthesize_segment,
)
from build_workshop_music_bank import (  # noqa: E402
    BANNED_BPE_BGM_FILES,
    BPE_ROTATION_CYCLES,
    BPE_SINGLE_TRACK_CYCLE,
)
from sound_design_engine import (  # noqa: E402
    WORKSHOP_MOOD_TRACKS,
    build_chapter_ambient_bgm,
    build_shared_sfx_library,
    build_workshop_chapter_bgm,
)

FPS = 30
SAMPLE_RATE = 48000
PROMO_OUTRO_RX = re.compile(
    r"\b(watch the full|full episode|see the full|subscribe to blueprint earth|check out our channel)\b",
    re.IGNORECASE,
)
RAW_SUBSCRIPT_TEXT_RX = re.compile(r"\b[A-Za-z]{1,4}_[A-Za-z0-9]{1,5}\b")
BAD_MARKUP_RX = re.compile(r"(\*\*|##|```|(?<!\[)\[BEAT:)")
NUM_TOKEN_RX = re.compile(r"(\$\d[\d,\.]*|\b\d[\d,\.]*%?\b|\b(?:billion|million|trillion|thousand|hundred|percent|kilometers?|meters?|degrees?)\b)", re.I)
SPOKEN_COMPOUND_SEP_RX = re.compile(r"(?<=[A-Za-z0-9])[\-\u2010\u2011\u2012\u2013\u2014/]+(?=[A-Za-z0-9])")


def is_v12_mode(
    spec: dict[str, Any],
    force_v12: bool = False,
    legacy_v11: bool = False,
    legacy_v10: bool = False,
    legacy_v9: bool = False,
) -> bool:
    """Auto-enable Blueprint Earth v12 (master continuous BGM + bgmActs rotation) at ep_num >= 20 or pipelineVersion == 'v12*'."""
    if legacy_v11 or legacy_v10 or legacy_v9:
        return False
    pv = str(spec.get("pipelineVersion") or "").lower()
    if force_v12 or pv.startswith("v12"):
        return True
    if pv.startswith(("v11", "v10", "v9", "v8")):
        return False
    m = re.search(r"(\d+)", str(spec.get("episode") or ""))
    return bool(m and int(m.group(1)) >= 20)


def is_v11_mode(spec: dict[str, Any], force_v11: bool = False, legacy_v10: bool = False, legacy_v9: bool = False) -> bool:
    """Auto-enable Blueprint Earth v11+ at ep_num >= 18 unless legacy_v10/legacy_v9 is specified."""
    if legacy_v10 or legacy_v9:
        return False
    pv = str(spec.get("pipelineVersion") or "").lower()
    if force_v11 or pv.startswith(("v11", "v12")):
        return True
    if pv.startswith("v10") or pv.startswith("v9") or pv.startswith("v8"):
        return False
    m = re.search(r"(\d+)", str(spec.get("episode") or ""))
    return bool(m and int(m.group(1)) >= 18)


def is_v10_mode(spec: dict[str, Any], force_v10: bool = False, legacy_v9: bool = False) -> bool:
    """Auto-enable Blueprint Earth v10+ at ep_num >= 17 unless legacy_v9/v9.x is specified."""
    if legacy_v9:
        return False
    pv = str(spec.get("pipelineVersion") or "").lower()
    if force_v10 or pv.startswith(("v10", "v11", "v12")):
        return True
    if pv.startswith("v9") or pv.startswith("v8"):
        return False
    m = re.search(r"(\d+)", str(spec.get("episode") or ""))
    return bool(m and int(m.group(1)) >= 17)


def _normalize_bpe_bgm_src(raw: str) -> str:
    val = (raw or "").strip()
    if not val:
        return ""
    if "/" not in val:
        return f"audio/bpe_workshop/{val}"
    return val


def _last_completed_bgm_opener(registry_path: Path | None, current_ep_id: str) -> str | None:
    if registry_path is None or not registry_path.exists():
        return None
    try:
        reg = json.loads(registry_path.read_text(encoding="utf-8"))
    except Exception:
        return None
    cur_norm = current_ep_id.strip().lower()
    completed = [
        e for e in (reg.get("episodes") or [])
        if e.get("status") == "completed" and str(e.get("id") or "").strip().lower() != cur_norm
    ]
    if not completed:
        return None
    last = completed[-1]
    acts = last.get("bgmActs") or []
    if acts and isinstance(acts[0], str):
        return Path(acts[0]).name.lower()
    return None


def _resolve_v12_chapter_bgm_map(spec: dict[str, Any], registry_path: Path | None = None) -> tuple[dict[str, str], list[str]]:
    """Return ({ch_id: bgmSrc}, [act1_file, ...]) from explicit spec['bgmActs'] or next rotated cycle."""
    chapters = spec.get("chapters") or []
    ch_ids = [str(c.get("id") or f"ch{i+1:02d}") for i, c in enumerate(chapters)]
    raw_acts = spec.get("bgmActs") or []
    if raw_acts:
        mapping: dict[str, str] = {}
        act_order: list[str] = []
        for act in raw_acts:
            track = _normalize_bpe_bgm_src(str(act.get("track") or act.get("bgmSrc") or ""))
            if track and (not act_order or act_order[-1] != track):
                act_order.append(track)
            for cid in act.get("chapters") or []:
                mapping[str(cid)] = track
        return mapping, act_order

    # Honor explicit per-chapter bgmSrc/bgmTrack when bgmActs is omitted before falling back to auto-rotation
    explicit_entries = [
        (cid, _normalize_bpe_bgm_src(str(c.get("bgmSrc") or c.get("bgmTrack") or "")))
        for cid, c in zip(ch_ids, chapters)
    ]
    if any(bsrc for _, bsrc in explicit_entries):
        mapping = {cid: bsrc for cid, bsrc in explicit_entries if bsrc}
        act_order = []
        for _, bsrc in explicit_entries:
            if bsrc and (not act_order or act_order[-1] != bsrc):
                act_order.append(bsrc)
        return mapping, act_order

    # Auto-pick next non-repeating track: v12.3 (ep >= 21) locks 1 single track across all chapters;
    # legacy ep <= 20 preserves 2-act split fallback.
    ep_id = str(spec.get("episode") or "").strip().lower()
    ep_m = re.search(r"(\d+)", ep_id)
    ep_num = int(ep_m.group(1)) if ep_m else 0
    prev_opener = _last_completed_bgm_opener(registry_path, ep_id)
    if ep_num >= 21:
        chosen_track = BPE_SINGLE_TRACK_CYCLE[0]
        if prev_opener:
            for idx, tr in enumerate(BPE_SINGLE_TRACK_CYCLE):
                if tr.lower() == prev_opener:
                    chosen_track = BPE_SINGLE_TRACK_CYCLE[(idx + 1) % len(BPE_SINGLE_TRACK_CYCLE)]
                    break
        full_src = f"audio/bpe_workshop/{chosen_track}"
        return {cid: full_src for cid in ch_ids}, [full_src]

    chosen = BPE_ROTATION_CYCLES[0]
    if prev_opener:
        for idx, pair in enumerate(BPE_ROTATION_CYCLES):
            if pair[0].lower() == prev_opener:
                chosen = BPE_ROTATION_CYCLES[(idx + 1) % len(BPE_ROTATION_CYCLES)]
                break
    pivot = max(1, len(ch_ids) // 2)
    mapping = {
        cid: f"audio/bpe_workshop/{chosen[0] if i < pivot else chosen[1]}"
        for i, cid in enumerate(ch_ids)
    }
    return mapping, [f"audio/bpe_workshop/{chosen[0]}", f"audio/bpe_workshop/{chosen[1]}"]


def verify_tts_transcript(wav_path: Path, expected_words: int) -> dict[str, Any]:
    """Post-TTS faster-whisper anti-hallucination & literal-tag-leak guard (0.88–1.12 ratio)."""
    if expected_words <= 0 or not wav_path.exists():
        return {"ok": False, "ratio": 0.0, "literalTagLeak": False, "heardWords": 0}
    model = _get_faster_whisper_model()
    audio_16k = _load_wav_16k_float32(wav_path) if model is not None else None
    if model is None or audio_16k is None:
        return {"ok": True, "ratio": 1.0, "literalTagLeak": False, "heardWords": None, "engine": "skipped"}
    segments, _ = model.transcribe(audio_16k, language="en", word_timestamps=True, vad_filter=True, beam_size=1)
    raw_heard_words = [str(w.word).strip() for s in segments for w in (s.words or []) if str(w.word).strip()]
    transcript = " ".join(raw_heard_words).lower()
    heard_count = count_spoken_words(transcript)
    ratio = round(heard_count / float(expected_words), 3)
    leak = (
        ("short pause" in transcript)
        or ("long pause" in transcript)
        or ("short-pause" in transcript)
        or ("long-pause" in transcript)
    )
    return {
        "ok": (0.88 <= ratio <= 1.12) and not leak,
        "ratio": ratio,
        "literalTagLeak": leak,
        "heardWords": heard_count,
        "engine": "faster-whisper",
    }


def splice_pauses_into_wav(
    src_wav: Path,
    dst_wav: Path,
    words: list[dict[str, Any]],
    pauses: list[dict[str, Any]],
    fade_ms: int = 20,
) -> tuple[float, list[dict[str, Any]], list[dict[str, Any]]]:
    """Insert real PCM silence holds at word boundaries, shifting downstream word timestamps monotonically."""
    with wave.open(str(src_wav), "rb") as wf:
        sr = wf.getframerate()
        ch = wf.getnchannels()
        arr = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).reshape(-1, ch).astype(np.float64)
    if not pauses or not words:
        dst_wav.parent.mkdir(parents=True, exist_ok=True)
        dst_wav.write_bytes(src_wav.read_bytes())
        return round(len(arr) / float(sr), 4), [dict(w) for w in words], []

    ordered = sorted(pauses, key=lambda p: int(p["wordIndex"]))
    fade_n = min(int(sr * fade_ms / 1000.0), max(1, len(arr) // 20))
    pieces: list[np.ndarray] = []
    anchors: list[dict[str, Any]] = []
    shifts: list[tuple[int, float]] = []
    cursor_smp = 0
    cum_added_s = 0.0
    n_words = len(words)

    for p in ordered:
        w_idx = min(n_words - 1, max(0, int(p["wordIndex"])))
        split_sec = float(words[w_idx]["endSec"]) if w_idx < n_words else (len(arr) / float(sr))
        # Guard against Whisper marking endSec before a trailing plosive release (e.g. "weigh|t"):
        # scan up to 160ms into the inter-word gap (staying >= 25ms before next word onset) for minimum RMS.
        if w_idx + 1 < n_words:
            next_start = float(words[w_idx + 1]["startSec"])
            hi_sec = min(split_sec + 0.16, next_start - 0.025)
            if hi_sec > split_sec + 0.02:
                lo_smp = max(cursor_smp, int(round(split_sec * sr)))
                hi_smp = min(len(arr), int(round(hi_sec * sr)))
                win_n = max(1, int(round(0.015 * sr)))
                if hi_smp - lo_smp > win_n:
                    mono_slice = arr[lo_smp:hi_smp].mean(axis=1)
                    n_bins = (len(mono_slice) - win_n) // max(1, win_n // 2) + 1
                    best_offset = 0
                    best_rms = float("inf")
                    step_n = max(1, win_n // 2)
                    for b in range(n_bins):
                        o = b * step_n
                        seg_m = mono_slice[o : o + win_n]
                        r = float(np.sqrt(np.mean(seg_m * seg_m)))
                        if r < best_rms:
                            best_rms = r
                            best_offset = o + win_n // 2
                    split_sec = (lo_smp + best_offset) / float(sr)
        split_smp = min(len(arr), max(cursor_smp, int(round(split_sec * sr))))
        seg_chunk = arr[cursor_smp:split_smp].copy()
        if len(seg_chunk) > fade_n:
            w_out = 0.5 * (1.0 + np.cos(np.linspace(0.0, np.pi, fade_n)))[:, None]
            seg_chunk[-fade_n:] *= w_out
        pieces.append(seg_chunk)
        gap_s = float(p["durationSec"])
        gap_smp = int(round(gap_s * sr))
        anchor_s = (split_smp / float(sr)) + cum_added_s
        anchors.append({"sec": round(anchor_s, 3), "frame": int(round(anchor_s * FPS)), "durationSec": round(gap_s, 2)})
        pieces.append(np.zeros((gap_smp, ch), dtype=np.float64))
        shifts.append((w_idx, gap_s))
        cum_added_s += gap_s
        cursor_smp = split_smp

    tail = arr[cursor_smp:].copy()
    if len(tail) > fade_n:
        w_in = 0.5 * (1.0 - np.cos(np.linspace(0.0, np.pi, fade_n)))[:, None]
        tail[:fade_n] *= w_in
    pieces.append(tail)

    combined = np.clip(np.concatenate(pieces, axis=0), -32767, 32767).astype(np.int16)
    dst_wav.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(dst_wav), "wb") as wf:
        wf.setnchannels(ch)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(combined.tobytes())

    shifted_words: list[dict[str, Any]] = []
    for idx, w in enumerate(words):
        offset = sum(g for wi, g in shifts if idx > wi)
        shifted_words.append({
            "word": w["word"],
            "startSec": round(float(w["startSec"]) + offset, 3),
            "endSec": round(float(w["endSec"]) + offset, 3),
        })
    return round(len(combined) / float(sr), 4), shifted_words, anchors


def strip_control_tags(text: str) -> str:
    clean = re.sub(r"\[\[BEAT:[^\]]+\]\]", " ", text or "")
    clean = re.sub(r"\[\[PAUSE:[^\]]+\]\]", " ", clean)
    return re.sub(r"\s+", " ", clean).strip()


def tokenize_spoken_words(text: str) -> list[str]:
    """Split narration text into spoken-word tokens matching faster-whisper ASR word boundaries.

    Hyphenated/dash-joined compounds (e.g. '299-meter', '1.5-meter', '80-ton',
    '360-degree', 'free-slew') split into separate spoken tokens while keeping
    contractions ('don't'), decimals ('19.5'), comma-grouped numbers ('1,760'),
    and leading negative signs ('-60') intact.
    """
    clean = strip_control_tags(text)
    if not clean:
        return []
    expanded = SPOKEN_COMPOUND_SEP_RX.sub(" ", clean)
    return [w for w in expanded.split() if re.search(r"[A-Za-z0-9]", w)]


def count_spoken_words(text: str) -> int:
    return len(tokenize_spoken_words(text))


def extract_pause_durations(text: str) -> list[float]:
    return [float(m.group(1)) for m in re.finditer(r"\[\[PAUSE:([0-9]+(?:\.[0-9]+)?)\]\]", text or "")]


def lint_episode_script_spec(
    spec: dict[str, Any],
    *,
    v10_mode: bool | None = None,
    v11_mode: bool | None = None,
    v12_mode: bool | None = None,
    registry_path: Path | None = None,
    strict_craft: bool | None = None,
) -> tuple[list[str], dict[str, Any]]:
    """Run zero-cost Pre-TTS Script Lint on an episode JSON spec BEFORE spending Gemini TTS quota."""
    errors: list[str] = []
    warnings: list[str] = []
    use_v12 = is_v12_mode(spec) if v12_mode is None else bool(v12_mode)
    use_v11 = (True if use_v12 else is_v11_mode(spec)) if v11_mode is None else bool(v11_mode or use_v12)
    use_v10 = (True if use_v11 else is_v10_mode(spec)) if v10_mode is None else bool(v10_mode or use_v11)
    ep_id_norm = str(spec.get("episode") or "").strip().lower()
    ep_num_m = re.search(r"(\d+)", ep_id_norm)
    ep_num_spec_all = int(ep_num_m.group(1)) if ep_num_m else 0
    pv_lower = str(spec.get("pipelineVersion") or "").lower()
    is_v124 = use_v12 and (ep_num_spec_all >= 23 or pv_lower in {"v12.4", "v12.5", "v12.6"})
    is_v126 = use_v12 and (ep_num_spec_all >= 36 or pv_lower == "v12.6")
    enforce_craft = is_v124 if strict_craft is None else bool(strict_craft)

    chapters = spec.get("chapters") or []
    teasers = spec.get("teasers") or []
    shorts = spec.get("shorts") or []

    tts_calls = 0
    master_words = 0
    reveal_pauses = 0
    all_pauses = 0
    overlong_v11_pauses: list[str] = []

    for ch in chapters:
        cid = ch.get("id", "ch?")
        segs = ch.get("segments") or []
        tts_calls += len(segs)
        ch_beats = 0
        for seg in segs:
            txt = str(seg.get("text") or "")
            sid = seg.get("id", "seg?")
            master_words += count_spoken_words(txt)
            ch_beats += len(re.findall(r"\[\[BEAT:[^\]]+\]\]", txt))
            pauses = extract_pause_durations(txt)
            all_pauses += len(pauses)
            if use_v11:
                reveal_pauses += sum(1 for d in pauses if 0.9 <= d <= 1.55)
                for d in pauses:
                    if d > 1.6:
                        overlong_v11_pauses.append(f"{sid}:[[PAUSE:{d}]]")
            else:
                reveal_pauses += sum(1 for d in pauses if d >= 1.6)
            if BAD_MARKUP_RX.search(txt):
                errors.append(f"{sid}: contains raw markdown or malformed [BEAT:] tag")
            if RAW_SUBSCRIPT_TEXT_RX.search(strip_control_tags(txt)):
                errors.append(f"{sid}: contains raw underscore token in narration text")
        if ch_beats < 4:
            errors.append(f"{cid}: only {ch_beats} [[BEAT:...]] markers (need >= 4 per chapter)")

    for ts in teasers:
        tts_calls += 1
        txt = str(ts.get("text") or "")
        wc = count_spoken_words(txt)
        if wc < 65 or wc > 130:
            warnings.append(f"{ts.get('id', 'teaser')}: {wc} spoken words (target 85–105 words / 32–42s)")

    if len(shorts) < 2:
        errors.append(f"v9.1/v9.2 requires >= 2 Standalone Explainer Shorts (found {len(shorts)})")

    for sh in shorts:
        tts_calls += 1
        sid = sh.get("id", "short?")
        txt = str(sh.get("text") or "")
        clean = strip_control_tags(txt)
        wc = count_spoken_words(txt)
        if is_v126:
            if wc < 75 or wc > 125:
                errors.append(f"{sid}: {wc} spoken words outside v12.6 30–38s Short gate (allowed 75–125, target 90–115 @ 176 WPM)")
            elif wc < 90 or wc > 115:
                warnings.append(f"{sid}: {wc} spoken words outside ideal 90–115w v12.6 Short sweet spot")
        elif wc < 110 or wc > 195:
            errors.append(f"{sid}: {wc} spoken words out of 50–68s standalone sweet spot (target 135–160, allowed 110–195)")
        elif is_v124 and (wc < 130 or wc > 165):
            errors.append(f"{sid}: {wc} spoken words outside v12.4 Short gate (allowed 130–165, target 135–160 @ 176 WPM)")
        elif use_v11 and wc > 165:
            warnings.append(f"{sid}: {wc} spoken words exceeds v11.3 crisp Short target (135–160w @ 176 WPM)")
        m_promo = PROMO_OUTRO_RX.search(clean)
        if m_promo:
            errors.append(f"{sid}: forbidden dead-stop promo outro '{m_promo.group(0)}' in Standalone Explainer Short")
        if BAD_MARKUP_RX.search(txt):
            errors.append(f"{sid}: contains raw markdown or malformed [BEAT:] tag")
        if RAW_SUBSCRIPT_TEXT_RX.search(clean):
            errors.append(f"{sid}: contains raw underscore token in narration text")
        if re.search(r"\bpart\s+[12]\b", str(sh.get("title") or "") + " " + clean[:140], re.IGNORECASE):
            errors.append(f"{sid}: forbidden 'Part 1 / Part 2' serialized framing in Standalone Short")
        sh_pauses = extract_pause_durations(txt)
        sh_micro = [d for d in sh_pauses if 0.45 <= d <= 0.70]
        if is_v124 and not (2 <= len(sh_micro) <= 4):
            errors.append(
                f"{sid}: v12.4 requires 2-4 Short micro-pauses in 0.45-0.70s ([[PAUSE:0.50..0.65]], found {len(sh_micro)})"
            )
        elif use_v12 and len(sh_micro) < 2:
            warnings.append(
                f"{sid}: only {len(sh_micro)} Short micro-pause(s) in 0.45-0.70s (target 2-3 [[PAUSE:0.55]] turns)"
            )

    if use_v10 and teasers:
        errors.append(f"v10 forbids teasers[] (Teaser1 retired for Ep17+; found {len(teasers)})")
    if use_v10 and tts_calls > 14:
        errors.append(f"v10 TTS call budget exceeded: {tts_calls} calls > 14 max (12 ch + 2 Standalone Shorts)")
    elif tts_calls > 15:
        errors.append(f"TTS call budget exceeded: {tts_calls} calls > 15 max (14 standard: 12 ch + 2 shorts; 15 legacy max with optional teaser1)")
    if master_words < 1300 or master_words > 1800:
        errors.append(f"Master 16:9 spoken word count {master_words} outside 9m30s–11m00s range (target 1,580–1,720, allowed 1,300–1,800)")
    elif use_v12 and master_words < 1580:
        warnings.append(
            f"v12 masterWords={master_words} < 1,580 target (at 188 WPM this lands under ~9m15s; aim for 1,600-1,720w)"
        )
    if use_v11:
        if reveal_pauses < 6:
            errors.append(
                f"v11: only {reveal_pauses} crisp visual beat pause(s) in 0.9-1.5s ([[PAUSE:1.0..1.4]]); need >= 6 across chapters"
            )
        if overlong_v11_pauses:
            errors.append(
                f"v11 forbids awkward >1.6s narration pauses (keep 1.0-1.5s crisp visual beats): {overlong_v11_pauses[:6]}"
            )
    elif reveal_pauses < 6:
        errors.append(
            f"Only {reveal_pauses} dramatic reveal pause(s) >= 1.6s ([[PAUSE:1.8..2.2]]); need >= 6 across chapters for true mixed-master LRA >= 4.0 LU"
        )

    # Spoken-Ear Readability & Selective Humanizer Metrics (warnings only — non-breaking on test fixtures)
    joined_master = " ".join(
        strip_control_tags(str(seg.get("text") or ""))
        for ch in chapters
        for seg in (ch.get("segments") or [])
    ).strip()
    sents = [s.strip() for s in re.split(r"(?<=[.!?])\s+", joined_master) if s.strip()]
    wc_list = [len(s.split()) for s in sents]
    avg_w = round(sum(wc_list) / max(1, len(wc_list)), 1) if wc_list else 0.0
    pct_gt25 = round(100.0 * sum(1 for w in wc_list if w > 25) / max(1, len(wc_list)), 1) if wc_list else 0.0
    em_dashes = joined_master.count("\u2014") + joined_master.count(" -- ")
    contr = len(re.findall(r"\b(don't|doesn't|didn't|won't|wouldn't|can't|couldn't|isn't|aren't|wasn't|weren't|it's|that's|here's|there's|you're|we're|they're)\b", joined_master, re.I))
    uncontr = len(re.findall(r"\b(do not|does not|did not|will not|would not|cannot|could not|is not|are not|was not|were not|it is|that is|here is|there is|you are|we are|they are)\b", joined_master, re.I))
    contr_rate = round(100.0 * contr / max(1, contr + uncontr), 1) if (contr + uncontr) > 0 else 100.0
    first60 = " ".join(joined_master.split()[:60])
    nums_first60 = len(re.findall(r"(\$\d[\d,\.]*|\b\d[\d,\.]*%?\b|\b(?:billion|million|trillion|thousand|hundred|percent|kilometers?|meters?|degrees?)\b)", first60, re.I))

    if joined_master:
        if use_v10:
            if avg_w > 19.0:
                errors.append(f"v10 Spoken-Ear: avgWordsPerSentence {avg_w:.1f} > 19.0")
            if em_dashes > 6:
                errors.append(f"v10 Spoken-Ear: emDashes {em_dashes} > 6")
            if (contr + uncontr) >= 6 and contr_rate < 55.0:
                errors.append(f"v10 Spoken-Ear: contractionRatePct {contr_rate:.0f}% < 55%")
            if nums_first60 > 2:
                errors.append(f"v10 Spoken-Ear: openingNumbersFirst60w {nums_first60} > 2")
        else:
            if avg_w > 20.0:
                warnings.append(f"Spoken-Ear: avg sentence length {avg_w:.1f}w > 20.0w (target 12-18w)")
            if pct_gt25 > 25.0:
                warnings.append(f"Spoken-Ear: {pct_gt25:.1f}% of sentences > 25 words (target <= 20%)")
            if em_dashes > 6:
                warnings.append(f"Spoken-Ear: {em_dashes} em-dashes > 6/ep target")
            if (contr + uncontr) >= 6 and contr_rate < 40.0:
                warnings.append(f"Spoken-Ear: contraction rate {contr_rate:.0f}% ({contr}/{contr + uncontr}) < 40% (target >= 60%)")
            if nums_first60 > 3:
                warnings.append(f"Spoken-Ear: {nums_first60} number tokens in first 60 words > 3 target (concrete object before specs)")

    if use_v10:
        valid_moods = set(WORKSHOP_MOOD_TRACKS.keys())
        banned_lower = {f.lower() for f in BANNED_BPE_BGM_FILES}
        if use_v12:
            ep_id = str(spec.get("episode") or "").strip().lower()
            ep_m = re.search(r"(\d+)", ep_id)
            ep_num_spec = int(ep_m.group(1)) if ep_m else 0
            ch_map, act_order = _resolve_v12_chapter_bgm_map(spec, registry_path=registry_path)
            bank_dir = ROOT_DIR / "public" / "audio" / "bpe_workshop"
            active_bank_files: set[str] | None = None
            bank_manifest = bank_dir / "manifest.json"
            if bank_manifest.exists():
                try:
                    bm_doc = json.loads(bank_manifest.read_text(encoding="utf-8"))
                    active_bank_files = {
                        str(t.get("file") or "").lower()
                        for t in (bm_doc.get("tracks") or [])
                        if t.get("file") and (bank_dir / str(t["file"])).exists()
                    }
                except Exception:
                    active_bank_files = None
            distinct_v12: set[str] = set()
            for ch in chapters:
                cid = str(ch.get("id") or "ch?")
                if ch.get("cc0Ambience"):
                    errors.append(f"{cid}: v12 forbids cc0Ambience ('{ch.get('cc0Ambience')}')")
                bsrc = ch_map.get(cid) or _normalize_bpe_bgm_src(str(ch.get("bgmSrc") or ch.get("bgmTrack") or ""))
                if not bsrc:
                    errors.append(f"{cid}: v12 requires bgmActs[] or chapter bgmSrc")
                else:
                    bname = Path(bsrc).name.lower()
                    if bname in banned_lower:
                        errors.append(f"{cid}: v12 banned legacy BGM track '{bname}'")
                    elif active_bank_files is not None and bname not in active_bank_files:
                        errors.append(f"{cid}: v12 BGM track '{bname}' missing from active public/audio/bpe_workshop/ bank")
                    distinct_v12.add(bname)
            for sh in shorts:
                sid = str(sh.get("id") or "short?")
                sb = _normalize_bpe_bgm_src(str(sh.get("bgmSrc") or sh.get("bgmTrack") or ""))
                if sb:
                    sbname = Path(sb).name.lower()
                    if sbname in banned_lower:
                        errors.append(f"{sid}: v12 banned legacy BGM track '{sbname}'")
                    elif active_bank_files is not None and sbname not in active_bank_files:
                        errors.append(f"{sid}: v12 BGM track '{sbname}' missing from active public/audio/bpe_workshop/ bank")
            if ep_num_spec >= 21 and len(distinct_v12) > 1:
                errors.append(
                    f"v12.3 single-track BGM violation: {ep_id} uses {len(distinct_v12)} distinct tracks "
                    f"(ep >= 21 requires strictly 1 continuous track per episode): {sorted(distinct_v12)}"
                )
            elif len(distinct_v12) > 3:
                errors.append(f"v12 BGM cap exceeded: {len(distinct_v12)} distinct tracks > 3 max ({sorted(distinct_v12)})")
            if ep_num_spec >= 20 and act_order:
                prev_opener = _last_completed_bgm_opener(registry_path, ep_id)
                cur_opener = Path(act_order[0]).name.lower()
                if prev_opener and cur_opener == prev_opener:
                    errors.append(
                        f"v12 cross-episode BGM rotation violation: Act-1 '{cur_opener}' repeats previous completed episode opener"
                    )
        else:
            for ch in chapters:
                cid = ch.get("id", "ch?")
                if ch.get("cc0Ambience"):
                    errors.append(f"{cid}: v10 forbids cc0Ambience ('{ch.get('cc0Ambience')}') to prevent continuous ambience leaks")
                if ch.get("musicMood") not in valid_moods:
                    errors.append(f"{cid}: v10 requires musicMood in {sorted(valid_moods)} (got {ch.get('musicMood')!r})")

        for sh in shorts:
            sid = sh.get("id", "short?")
            if sh.get("cc0Ambience"):
                errors.append(f"{sid}: v10 forbids cc0Ambience ('{sh.get('cc0Ambience')}')")
            if use_v12:
                sh_src = _normalize_bpe_bgm_src(str(sh.get("bgmSrc") or sh.get("bgmTrack") or ""))
                if sh_src and Path(sh_src).name.lower() in banned_lower:
                    errors.append(f"{sid}: v12 banned legacy BGM track '{Path(sh_src).name}'")
                elif not sh_src and sh.get("musicMood") not in valid_moods:
                    errors.append(f"{sid}: v12 requires bgmTrack/bgmSrc or valid musicMood")
            elif sh.get("musicMood") not in valid_moods:
                errors.append(f"{sid}: v10 requires musicMood in {sorted(valid_moods)} (got {sh.get('musicMood')!r})")
            if sh.get("leadSec") is None or float(sh.get("leadSec")) != 0.0:
                errors.append(f"{sid}: v10 requires leadSec == 0.0 so voice hits frame 0-3 (got {sh.get('leadSec')!r})")
            if sh.get("deliveryPreset") != "hook":
                errors.append(f"{sid}: v10 requires deliveryPreset == 'hook' on Short opening (got {sh.get('deliveryPreset')!r})")
            clean_sh = strip_control_tags(str(sh.get("text") or ""))
            open_sent = re.split(r"(?<=[.!?])\s+", clean_sh)[0].strip() if clean_sh else ""
            open_wc = len([w for w in open_sent.split() if re.search(r"[A-Za-z0-9]", w)])
            open_nums = len(NUM_TOKEN_RX.findall(open_sent))
            if open_wc > 16:
                errors.append(f"{sid}: v10 Short opening sentence too long ({open_wc}w > 16w)")
            if open_nums > 2:
                errors.append(f"{sid}: v10 Short opening sentence has {open_nums} numbers (> 2; concrete object before specs)")

    script_craft_report: dict[str, Any] = {}
    if use_v11 and chapters:
        try:
            from audit_script_craft import audit_script_craft as _run_script_craft

            sc_errs, sc_warns, script_craft_report = _run_script_craft(
                spec,
                strict=enforce_craft,
                registry_path=registry_path,
            )
            if enforce_craft:
                errors.extend(sc_errs)
                warnings.extend(sc_warns)
            else:
                warnings.extend(sc_errs + sc_warns)
        except Exception:
            pass

    return errors, {
        "v10Mode": use_v10,
        "v11Mode": use_v11,
        "v12Mode": use_v12,
        "v124StrictCraft": enforce_craft,
        "ttsCalls": tts_calls,
        "masterWords": master_words,
        "chapterCount": len(chapters),
        "teaserCount": len(teasers),
        "shortCount": len(shorts),
        "totalPauses": all_pauses,
        "revealPausesGte16s": reveal_pauses,
        "avgWordsPerSentence": avg_w,
        "pctSentencesOver25w": pct_gt25,
        "emDashes": em_dashes,
        "contractionRatePct": contr_rate,
        "openingNumbersFirst60w": nums_first60,
        "scriptCraft": script_craft_report,
        "warnings": warnings,
    }


def _remap_markers_to_words(text: str, seg_words: list[dict[str, Any]], word_offset: int) -> list[dict[str, Any]]:
    parsed = parse_beat_markers(text)
    clean_text = parsed["cleanText"] if isinstance(parsed, dict) else parsed[0]
    markers = parsed["markers"] if isinstance(parsed, dict) else parsed[1]
    clean_tokens = [t for t in clean_text.split() if t.strip()]
    n_clean = max(1, len(clean_tokens))
    n_actual = max(1, len(seg_words))
    out: list[dict[str, Any]] = []
    for m in markers:
        ratio = float(m["wordIndex"]) / float(n_clean)
        mapped = min(n_actual - 1, max(0, int(round(ratio * n_actual))))
        out.append({"role": m["role"], "wordIndex": word_offset + mapped})
    return out


def _remap_pauses_to_frames(text: str, seg_words: list[dict[str, Any]], seg_start_sec: float) -> list[dict[str, Any]]:
    clean_text, _ = parse_beat_markers(text)
    pauses = parse_pause_markers(text)
    clean_tokens = [t for t in clean_text.split() if t.strip()]
    n_clean = max(1, len(clean_tokens))
    n_actual = max(1, len(seg_words))
    out: list[dict[str, Any]] = []
    for p in pauses:
        ratio = float(p["wordIndex"]) / float(n_clean)
        w_idx = max(0, min(n_actual - 1, int(round(ratio * n_actual)) - 1))
        t_sec = seg_start_sec + float(seg_words[w_idx]["endSec"]) if seg_words else seg_start_sec
        out.append(
            {
                "sec": round(t_sec, 3),
                "frame": int(round(t_sec * FPS)),
                "durationSec": round(float(p["durationSec"]), 2),
            }
        )
    return out


def _enforce_max_subbeat_frames(beats: list[dict[str, Any]], max_sub_frames: int) -> list[dict[str, Any]]:
    for b in beats:
        subs = b.get("subBeats") or []
        refined: list[dict[str, Any]] = []
        for sb in subs:
            dur = int(sb.get("durationFrames", 0))
            if dur <= max_sub_frames:
                refined.append(sb)
                continue
            parts = int(math.ceil(dur / float(max_sub_frames)))
            base_start = int(sb["startFrame"])
            step = dur / float(parts)
            for k in range(parts):
                s_f = int(round(base_start + k * step))
                e_f = int(round(base_start + (k + 1) * step)) if k < parts - 1 else base_start + dur
                refined.append(
                    {
                        "id": f"{sb['id']}_p{k + 1}",
                        "startFrame": s_f,
                        "endFrame": e_f,
                        "durationFrames": max(1, e_f - s_f),
                    }
                )
        b["subBeats"] = refined
    return beats


def _format_caption_words(words: list[dict[str, Any]]) -> list[dict[str, Any]]:
    return [
        {
            "word": str(w["word"]).strip(),
            "startSec": round(float(w["startSec"]), 3),
            "endSec": round(float(w["endSec"]), 3),
            "startFrame": int(round(float(w["startSec"]) * FPS)),
            "endFrame": int(round(float(w["endSec"]) * FPS)),
        }
        for w in words
        if str(w.get("word", "")).strip()
    ]


def _decode_cc0_to_wav(filename: str | None, wav_work_dir: Path) -> Path | None:
    if not filename:
        return None
    src = ROOT_DIR / "public" / "audio" / "cc0_bank" / filename
    if not src.exists():
        return None
    dst = wav_work_dir / f"cc0_{src.stem}.wav"
    if not dst.exists():
        subprocess.run(
            ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(src), "-ar", "48000", "-ac", "2", str(dst)],
            check=True,
        )
    return dst


def _merge_alignment_engine(engines: list[str]) -> str:
    if all(e == "faster-whisper" for e in engines):
        return "faster-whisper"
    if all(e in ("faster-whisper", "acoustic-vad") for e in engines):
        return "acoustic-vad"
    return "weighted"


def _fmt_mmss(sec: float) -> str:
    total = int(round(sec))
    return f"{total // 60:02d}:{total % 60:02d}"


def build_episode_audio(
    spec: dict[str, Any],
    *,
    run_srt: bool = True,
    skip_id_srt: bool = True,
    v10_mode: bool | None = None,
    v11_mode: bool | None = None,
    v12_mode: bool | None = None,
) -> dict[str, Any]:
    use_v12 = is_v12_mode(spec) if v12_mode is None else bool(v12_mode)
    use_v11 = (True if use_v12 else is_v11_mode(spec)) if v11_mode is None else bool(v11_mode or use_v12)
    use_v10 = (True if use_v11 else is_v10_mode(spec)) if v10_mode is None else bool(v10_mode or use_v11)
    v12_ch_bgm_map, v12_act_order = (
        _resolve_v12_chapter_bgm_map(spec, registry_path=ROOT_DIR / "data" / "episode_registry.json")
        if use_v12
        else ({}, [])
    )
    span_start_utc = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    ch_target_wpm = 188.0 if use_v11 else 175.0
    sh_target_wpm = 176.0 if use_v11 else 178.0
    pol_min_tempo = 0.86 if use_v11 else 0.94
    pol_max_tempo = 1.15 if use_v11 else 1.08
    pol_max_silence = 0.25 if use_v11 else 0.30
    sh_min_tempo = 0.86 if use_v11 else 0.96
    sh_max_tempo = 1.14 if use_v11 else 1.08
    sh_max_silence = 0.30
    mood_seen_counts: dict[str, int] = {}
    ep = str(spec["episode"]).strip().lower()
    ep_code = ep.upper()
    ep_cap = ep[:1].upper() + ep[1:]
    ep_num = int(re.search(r"(\d+)", ep).group(1)) if re.search(r"(\d+)", ep) else 16

    audio_dir = ROOT_DIR / "public" / "audio" / ep
    seg_cache_dir = ROOT_DIR / "out" / f"tts_cache_{ep}"
    wav_work_dir = ROOT_DIR / "out" / f"wav_work_{ep}"
    data_dir = ROOT_DIR / "src" / "data"
    ep_num = int("".join(ch for ch in ep if ch.isdigit()) or "0")
    final_dir = ROOT_DIR / "Final" / f"Episode {ep_num:02d}" if ep_num > 0 else ROOT_DIR / "Final"
    for d in (audio_dir, seg_cache_dir, wav_work_dir, data_dir, final_dir):
        d.mkdir(parents=True, exist_ok=True)

    build_shared_sfx_library(ROOT_DIR / "public" / "audio" / "sfx")

    chapter_records: list[dict[str, Any]] = []
    master_cursor_sec = 0.0

    for ch in spec["chapters"]:
        ch_id = ch["id"]
        lead_sec = float(ch.get("leadSec", 0.65))
        seg_wavs: list[tuple[Path, float]] = []
        seg_meta: list[dict[str, Any]] = []

        lead_wav = seg_cache_dir / f"{ch_id}_lead.wav"
        n_lead = int(round(lead_sec * 48000))
        with wave.open(str(lead_wav), "wb") as wf:
            wf.setnchannels(2)
            wf.setsampwidth(2)
            wf.setframerate(48000)
            wf.writeframes(np.zeros((n_lead, 2), dtype=np.int16).tobytes())
        seg_wavs.append((lead_wav, 0.0))

        for seg in ch["segments"]:
            seg_wav = seg_cache_dir / f"{seg['id']}.wav"
            seg_json = seg_cache_dir / f"{seg['id']}.json"
            preset = str(seg.get("deliveryPreset") or ("hook" if ch.get("num") == 1 and seg == ch["segments"][0] else "workshop"))
            resolved_style = str(seg.get("style") or (DELIVERY_STYLE_PRESETS.get(preset, DELIVERY_STYLE_PRESETS["workshop"]) if use_v10 else "authoritative calm documentary narrator"))
            resolved_voice = LOCKED_BPE_V10_VOICE if use_v10 else seg.get("voice", "Charon")
            if seg_wav.exists() and seg_json.exists():
                info = json.loads(seg_json.read_text(encoding="utf-8"))
            else:
                info = None
                for attempt in range(2 if use_v10 else 1):
                    raw_wav = seg_cache_dir / f"{seg['id']}.raw.wav" if use_v10 else seg_wav
                    cand_info = synthesize_segment(
                        text=seg["text"],
                        dst_wav=raw_wav,
                        speaker=seg.get("speaker", "narrator"),
                        voice=resolved_voice,
                        style=resolved_style,
                        archival_filter=bool(seg.get("archivalFilter", False)),
                        prefer_gemini=True,
                        strict_single_voice=use_v10,
                    )
                    if use_v10:
                        exp_wc = count_spoken_words(seg["text"])
                        polished_wav = seg_cache_dir / f"{seg['id']}.pol.wav"
                        pol = polish_bpe_narration(
                            raw_wav,
                            polished_wav,
                            expected_words=exp_wc,
                            target_wpm=ch_target_wpm,
                            min_tempo=pol_min_tempo,
                            max_tempo=pol_max_tempo,
                            max_silence=pol_max_silence,
                        )
                        raw_wav.unlink(missing_ok=True)
                        ver = verify_tts_transcript(polished_wav, exp_wc)
                        wpm_drift = abs(float(pol["outWpm"]) - ch_target_wpm)
                        if (not ver.get("ok") or wpm_drift > 8.0) and attempt == 0:
                            polished_wav.unlink(missing_ok=True)
                            continue
                        if not ver.get("ok"):
                            raise RuntimeError(f"{seg['id']}: failed post-TTS transcript check after retry: {ver}")
                        clean_txt, _ = parse_beat_markers(seg["text"])
                        pol_words, pol_eng, _ = align_words_acoustic(polished_wav, clean_txt, float(pol["outSec"]))
                        p_marks = parse_pause_markers(seg["text"])
                        clean_toks = max(1, len([t for t in clean_txt.split() if t.strip()]))
                        remapped_pauses = [
                            {
                                "wordIndex": max(0, min(len(pol_words) - 1, int(round((float(pm["wordIndex"]) / clean_toks) * len(pol_words))) - 1)),
                                "durationSec": round(min(1.45, max(0.85, float(pm["durationSec"]))), 2) if use_v11 else pm["durationSec"],
                            }
                            for pm in p_marks
                            if int(pm["wordIndex"]) > 0
                        ] if pol_words else []
                        spliced_dur, shifted_words, realized_pauses = splice_pauses_into_wav(polished_wav, seg_wav, pol_words, remapped_pauses)
                        polished_wav.unlink(missing_ok=True)
                        post_vad = measure_audio_silence_gaps(seg_wav)
                        cand_info["words"] = shifted_words
                        cand_info["alignmentEngine"] = pol_eng
                        cand_info["maxInternalSilenceSec"] = float(post_vad.get("maxInternalSilenceSec", 0.0))
                        cand_info["durationSec"] = spliced_dur
                        cand_info["realizedPauses"] = realized_pauses
                        cand_info["wpm"] = round(exp_wc / (float(pol["outSec"]) / 60.0), 1)
                        cand_info["trimWpm"] = pol.get("trimWpm")
                        cand_info["polishTempo"] = pol.get("tempo")
                        cand_info["voice"] = LOCKED_BPE_V10_VOICE
                        cand_info["deliveryPreset"] = preset
                    info = cand_info
                    break
                seg_json.write_text(json.dumps(info, indent=2), encoding="utf-8")
                time.sleep(0.35)
            seg_wavs.append((seg_wav, float(seg.get("gapAfter", 0.55))))
            seg_meta.append({"seg": seg, "info": info, "preset": preset})

        ch_nar_wav = wav_work_dir / f"{ch_id}_narration.wav"
        ch_dur_sec, spans = concat_wavs_with_gaps(seg_wavs, ch_nar_wav)
        ch_frames = int(math.ceil(ch_dur_sec * FPS))
        encode_wav_to_mp3(ch_nar_wav, audio_dir / f"{ch_id}_narration.mp3", bitrate="256k")

        words_local: list[dict[str, Any]] = []
        seg_timings: list[dict[str, Any]] = []
        combined_markers: list[dict[str, Any]] = []
        pause_anchors: list[dict[str, Any]] = []
        align_engines: list[str] = []
        max_sil = 0.0

        for idx, sm in enumerate(seg_meta):
            sp = spans[idx + 1]
            s_start, s_end = sp["startSec"], sp["endSec"]
            seg_words = sm["info"]["words"]
            a_eng = str(sm["info"].get("alignmentEngine", "weighted"))
            s_sil = float(sm["info"].get("maxInternalSilenceSec", 0.0))
            align_engines.append(a_eng)
            max_sil = max(max_sil, s_sil)
            if idx < len(seg_meta) - 1:
                max_sil = max(max_sil, float(sm["seg"].get("gapAfter", 0.55)))
            seg_timings.append(
                {
                    "id": sm["seg"]["id"],
                    "speaker": sm["seg"].get("speaker", "narrator"),
                    "voice": sm["info"].get("voice", LOCKED_BPE_V10_VOICE if use_v10 else sm["seg"].get("voice", "Charon")),
                    "deliveryPreset": sm.get("preset", "workshop"),
                    "wpm": sm["info"].get("wpm"),
                    "trimWpm": sm["info"].get("trimWpm"),
                    "polishTempo": sm["info"].get("polishTempo"),
                    "engine": sm["info"]["engine"],
                    "account": sm["info"]["account"],
                    "alignmentEngine": a_eng,
                    "maxInternalSilenceSec": round(s_sil, 3),
                    "startSec": s_start,
                    "endSec": s_end,
                    "startFrame": int(round(s_start * FPS)),
                    "endFrame": int(round(s_end * FPS)),
                }
            )
            for rm in _remap_markers_to_words(sm["seg"]["text"], seg_words, len(words_local)):
                combined_markers.append(
                    {"id": f"b{len(combined_markers) + 1:02d}_{rm['role']}", "role": rm["role"], "wordIndex": rm["wordIndex"]}
                )
            if use_v10 and sm["info"].get("realizedPauses"):
                for rp in sm["info"]["realizedPauses"]:
                    t_sec = s_start + float(rp["sec"])
                    pause_anchors.append({"sec": round(t_sec, 3), "frame": int(round(t_sec * FPS)), "durationSec": rp["durationSec"]})
            else:
                pause_anchors.extend(_remap_pauses_to_frames(sm["seg"]["text"], seg_words, s_start))
            for w in seg_words:
                words_local.append(
                    {"word": w["word"], "startSec": round(s_start + float(w["startSec"]), 3), "endSec": round(s_start + float(w["endSec"]), 3)}
                )

        ch_beats = _enforce_max_subbeat_frames(
            build_beats_from_words(words=words_local, markers=combined_markers, total_frames=ch_frames, fps=FPS, min_beat_frames=120, target_sub_frames=140),
            max_sub_frames=210,
        )
        beat_boundaries_sec = [round(b["startFrame"] / float(FPS), 3) for b in ch_beats[1:]]
        pause_windows: list[tuple[float, float]] = [
            (
                round(max(1.0, p["sec"] - 0.15), 2),
                round(p["sec"] + (max(1.0, float(p["durationSec"]) + 0.25) if use_v11 else max(1.8, float(p["durationSec"]) + 0.35)), 2),
            )
            for p in pause_anchors
        ]
        if len(pause_windows) < 2:
            pause_windows.append((round(ch_dur_sec * 0.35, 2), round(ch_dur_sec * 0.35 + (1.3 if use_v11 else 2.0), 2)))

        ch_mood = str(ch.get("musicMood") or "anchor")
        ch_variant = str(ch.get("musicVariant") or ("b" if (mood_seen_counts.get(ch_mood, 0) % 2 == 1) else "a"))
        mood_seen_counts[ch_mood] = mood_seen_counts.get(ch_mood, 0) + 1
        ch_dramatic = [tuple(w) for w in (ch.get("dramaticSilenceSec") or []) if isinstance(w, (list, tuple)) and len(w) == 2]
        ch_bgm_src = v12_ch_bgm_map.get(ch_id) or _normalize_bpe_bgm_src(str(ch.get("bgmSrc") or ch.get("bgmTrack") or ""))
        if not use_v12:
            ch_bgm_wav = wav_work_dir / f"{ch_id}_bgm.wav"
            if use_v10:
                build_workshop_chapter_bgm(
                    dst_wav=ch_bgm_wav,
                    duration_sec=ch_dur_sec + 0.6,
                    mood=ch_mood,
                    pause_windows_sec=pause_windows,
                    dramatic_silence_sec=ch_dramatic or None,
                    variant=ch_variant,
                    bank_dir=ROOT_DIR / "public" / "audio" / "bpe_workshop",
                    allow_baked_ambience=False,
                )
            else:
                cc0_wav = _decode_cc0_to_wav(ch.get("cc0Ambience"), wav_work_dir)
                build_chapter_ambient_bgm(
                    dst_wav=ch_bgm_wav,
                    duration_sec=ch_dur_sec + 0.6,
                    root_hz=float(ch.get("bgmRootHz", 55.0)),
                    seed=ep_num * 100 + int(ch.get("num", 1)),
                    tension=float(ch.get("tension", 0.55)),
                    beat_boundaries_sec=beat_boundaries_sec,
                    pause_windows_sec=pause_windows,
                    cc0_ambience_wav=cc0_wav,
                    dynamic_breath=True,
                )
            encode_wav_to_mp3(ch_bgm_wav, audio_dir / f"{ch_id}_bgm.mp3", bitrate="256k")
        seg_speech_sec = sum(
            max(
                0.01,
                float(sm["info"].get("durationSec") or 0.0)
                - sum(float(p["durationSec"]) for p in (sm["info"].get("realizedPauses") or [])),
            )
            for sm in seg_meta
        )
        active_speech_sec = (
            seg_speech_sec
            if seg_speech_sec > 0.05
            else max(0.01, ch_dur_sec - sum(float(p["durationSec"]) for p in pause_anchors))
        )
        ch_spoken_words = count_spoken_words(" ".join(w["word"] for w in words_local)) if words_local else 0
        ch_wpm = round((ch_spoken_words or len(words_local)) / (active_speech_sec / 60.0), 1)

        chapter_records.append(
            {
                "id": ch_id,
                "num": ch.get("num", len(chapter_records) + 1),
                "title": ch["title"],
                "displayTitle": ch.get("displayTitle", ch["title"]),
                "subtitle": ch.get("subtitle", ""),
                "musicMood": ch_mood if use_v10 else None,
                "musicVariant": ch_variant if use_v11 else None,
                "wpm": ch_wpm,
                "narrationFile": f"audio/{ep}/{ch_id}_narration.mp3",
                "bgmSrc": ch_bgm_src if use_v12 else None,
                "bgmFile": ch_bgm_src if use_v12 else f"audio/{ep}/{ch_id}_bgm.mp3",
                "ambienceFile": None if use_v10 else (f"audio/cc0_bank/{ch['cc0Ambience']}" if ch.get("cc0Ambience") else None),
                "pauseWindowsSec": [[a, b] for a, b in pause_windows],
                "dramaticSilenceSec": [[a, b] for a, b in ch_dramatic] if ch_dramatic else [],
                "durationSec": ch_dur_sec,
                "durationFrames": ch_frames,
                "masterStartSec": round(master_cursor_sec, 3),
                "masterStartFrame": int(round(master_cursor_sec * FPS)),
                "alignmentEngine": _merge_alignment_engine(align_engines),
                "maxInternalSilenceSec": round(max_sil, 3),
                "segments": seg_timings,
                "pauses": pause_anchors,
                "beats": ch_beats,
                "words": _format_caption_words(words_local),
            }
        )
        master_cursor_sec += ch_dur_sec

    def _synth_vertical(unit: dict[str, Any], seed: int) -> dict[str, Any]:
        uid = unit["id"]
        u_wav = seg_cache_dir / f"{uid}.wav"
        u_json = seg_cache_dir / f"{uid}.json"
        u_preset = str(unit.get("deliveryPreset") or "hook")
        u_mood = str(unit.get("musicMood") or "tension")
        u_style = str(unit.get("style") or (DELIVERY_STYLE_PRESETS.get(u_preset, DELIVERY_STYLE_PRESETS["hook"]) if use_v10 else "energetic curious documentary narrator"))
        u_voice = LOCKED_BPE_V10_VOICE if use_v10 else unit.get("voice", "Charon")
        if u_wav.exists() and u_json.exists():
            info = json.loads(u_json.read_text(encoding="utf-8"))
        else:
            info = None
            for attempt in range(2 if use_v10 else 1):
                raw_u = seg_cache_dir / f"{uid}.raw.wav" if use_v10 else u_wav
                cand_u = synthesize_segment(
                    text=unit["text"],
                    dst_wav=raw_u,
                    speaker=unit.get("speaker", "narrator"),
                    voice=u_voice,
                    style=u_style,
                    prefer_gemini=True,
                    strict_single_voice=use_v10,
                )
                if use_v10:
                    exp_wc = count_spoken_words(unit["text"])
                    pol_u = seg_cache_dir / f"{uid}.pol.wav"
                    pol = polish_bpe_narration(
                        raw_u,
                        pol_u,
                        expected_words=exp_wc,
                        target_wpm=sh_target_wpm,
                        min_tempo=sh_min_tempo,
                        max_tempo=sh_max_tempo,
                        max_silence=sh_max_silence,
                    )
                    raw_u.unlink(missing_ok=True)
                    ver = verify_tts_transcript(pol_u, exp_wc)
                    sh_wpm_drift = abs(float(pol["outWpm"]) - sh_target_wpm)
                    if (not ver.get("ok") or sh_wpm_drift > 8.0) and attempt == 0:
                        pol_u.unlink(missing_ok=True)
                        continue
                    if not ver.get("ok"):
                        raise RuntimeError(f"{uid}: failed post-TTS transcript check after retry: {ver}")
                    clean_u, _ = parse_beat_markers(unit["text"])
                    pol_words, pol_eng, _ = align_words_acoustic(pol_u, clean_u, float(pol["outSec"]))
                    p_marks = parse_pause_markers(unit["text"])
                    clean_toks = max(1, len([t for t in clean_u.split() if t.strip()]))
                    remapped_pauses = [
                        {
                            "wordIndex": max(0, min(len(pol_words) - 1, int(round((float(pm["wordIndex"]) / clean_toks) * len(pol_words))) - 1)),
                            "durationSec": round(min(0.85, max(0.45, float(pm["durationSec"]))), 2) if use_v11 else pm["durationSec"],
                        }
                        for pm in p_marks
                        if int(pm["wordIndex"]) > 0
                    ] if pol_words else []
                    spliced_dur, shifted_words, realized_pauses = splice_pauses_into_wav(pol_u, u_wav, pol_words, remapped_pauses)
                    pol_u.unlink(missing_ok=True)
                    post_vad = measure_audio_silence_gaps(u_wav)
                    cand_u["words"] = shifted_words
                    cand_u["alignmentEngine"] = pol_eng
                    cand_u["maxInternalSilenceSec"] = float(post_vad.get("maxInternalSilenceSec", 0.0))
                    cand_u["durationSec"] = spliced_dur
                    cand_u["realizedPauses"] = realized_pauses
                    cand_u["wpm"] = round(exp_wc / (float(pol["outSec"]) / 60.0), 1)
                    cand_u["trimWpm"] = pol.get("trimWpm")
                    cand_u["polishTempo"] = pol.get("tempo")
                    cand_u["voice"] = LOCKED_BPE_V10_VOICE
                    cand_u["deliveryPreset"] = u_preset
                info = cand_u
                break
            u_json.write_text(json.dumps(info, indent=2), encoding="utf-8")
            time.sleep(0.35)
        dur = float(info["durationSec"])
        frames = int(math.ceil(dur * FPS))
        encode_wav_to_mp3(u_wav, audio_dir / f"{uid}_narration.mp3", bitrate="256k")
        markers = [
            {"id": f"b{i + 1:02d}_{m['role']}", "role": m["role"], "wordIndex": m["wordIndex"]}
            for i, m in enumerate(_remap_markers_to_words(unit["text"], info["words"], 0))
        ]
        u_beats = _enforce_max_subbeat_frames(
            build_beats_from_words(
                words=info["words"],
                markers=markers,
                total_frames=frames,
                fps=FPS,
                min_beat_frames=75,
                target_sub_frames=90 if use_v11 else 105,
            ),
            max_sub_frames=105 if use_v11 else 135,
        )
        u_bounds = [round(b["startFrame"] / float(FPS), 3) for b in u_beats[1:]]
        pauses = info.get("realizedPauses") if (use_v10 and info.get("realizedPauses")) else _remap_pauses_to_frames(unit["text"], info["words"], 0.0)
        dip_wins = [(round(max(1.0, p["sec"] - 0.15), 2), round(p["sec"] + max(1.5, float(p["durationSec"]) + 0.25), 2)) for p in pauses]
        if not dip_wins:
            dip_wins = [(round(dur * 0.45, 2), round(dur * 0.45 + 1.6, 2))]
        u_variant = str(unit.get("musicVariant") or ("b" if (mood_seen_counts.get(u_mood, 0) % 2 == 1) else "a"))
        mood_seen_counts[u_mood] = mood_seen_counts.get(u_mood, 0) + 1
        u_dramatic = [tuple(w) for w in (unit.get("dramaticSilenceSec") or []) if isinstance(w, (list, tuple)) and len(w) == 2]
        u_bgm_src = _normalize_bpe_bgm_src(
            str(unit.get("bgmSrc") or unit.get("bgmTrack") or (v12_act_order[0] if v12_act_order else WORKSHOP_MOOD_TRACKS.get(u_mood, "bgm_bpe_anchor.mp3")))
        )
        if not use_v12:
            u_bgm_wav = wav_work_dir / f"{uid}_bgm.wav"
            if use_v10:
                build_workshop_chapter_bgm(
                    dst_wav=u_bgm_wav,
                    duration_sec=dur + 0.6,
                    mood=u_mood,
                    pause_windows_sec=dip_wins,
                    dramatic_silence_sec=u_dramatic or None,
                    variant=u_variant,
                    bank_dir=ROOT_DIR / "public" / "audio" / "bpe_workshop",
                    allow_baked_ambience=False,
                )
            else:
                cc0_wav = _decode_cc0_to_wav(unit.get("cc0Ambience"), wav_work_dir)
                build_chapter_ambient_bgm(
                    dst_wav=u_bgm_wav,
                    duration_sec=dur + 0.6,
                    root_hz=float(unit.get("bgmRootHz", 55.0)),
                    seed=seed,
                    tension=float(unit.get("tension", 0.7)),
                    beat_boundaries_sec=u_bounds,
                    pause_windows_sec=dip_wins,
                    cc0_ambience_wav=cc0_wav,
                    dynamic_breath=True,
                )
            encode_wav_to_mp3(u_bgm_wav, audio_dir / f"{uid}_bgm.mp3", bitrate="256k")
        return {
            "id": uid,
            "title": unit["title"],
            "voice": info.get("voice", u_voice),
            "deliveryPreset": u_preset,
            "musicMood": u_mood if use_v10 else None,
            "wpm": info.get("wpm") or round((count_spoken_words(" ".join(w["word"] for w in info["words"])) or len(info["words"])) / max(0.01, dur / 60.0), 1),
            "trimWpm": info.get("trimWpm"),
            "polishTempo": info.get("polishTempo"),
            "narrationFile": f"audio/{ep}/{uid}_narration.mp3",
            "bgmSrc": u_bgm_src if use_v12 else None,
            "bgmFile": u_bgm_src if use_v12 else f"audio/{ep}/{uid}_bgm.mp3",
            "ambienceFile": None if use_v10 else (f"audio/cc0_bank/{unit['cc0Ambience']}" if unit.get("cc0Ambience") else None),
            "pauseWindowsSec": [[a, b] for a, b in dip_wins],
            "dramaticSilenceSec": [[a, b] for a, b in u_dramatic] if u_dramatic else [],
            "durationSec": dur,
            "durationFrames": frames,
            "engine": info["engine"],
            "account": info["account"],
            "alignmentEngine": str(info.get("alignmentEngine", "weighted")),
            "maxInternalSilenceSec": round(float(info.get("maxInternalSilenceSec", 0.0)), 3),
            "beats": u_beats,
            "words": _format_caption_words(info["words"]),
        }

    teaser_records = {ts["id"]: _synth_vertical(ts, ep_num * 100 + 90 + i) for i, ts in enumerate(spec.get("teasers") or [])}
    short_records = {sh["id"]: _synth_vertical(sh, ep_num * 100 + 95 + i) for i, sh in enumerate(spec.get("shorts") or [])}

    resolved_pv = "v12" if use_v12 else ("v11" if use_v11 else ("v10" if use_v10 else spec.get("pipelineVersion", "v9.2")))
    resolved_thumb = spec.get("thumbnailArchetype") or spec.get("thumbnailFamily") or "DirectNanoBanana"
    timeline = {
        "episodeCode": ep_code,
        "pipelineVersion": resolved_pv,
        "bgmMode": "master" if use_v12 else "legacy",
        "bgmActs": [Path(p).name for p in v12_act_order] if use_v12 else [],
        "openingArchetype": spec["openingArchetype"],
        "thumbnailArchetype": resolved_thumb,
        "thumbnailFamily": spec.get("thumbnailFamily") or resolved_thumb,
        "title": spec["title"],
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": sum(c["durationFrames"] for c in chapter_records),
        "chapters": chapter_records,
        "teasers": teaser_records,
        "shorts": short_records,
    }
    tl_path = data_dir / f"{ep}_timeline.json"
    tl_path.write_text(json.dumps(timeline, indent=2) + "\n", encoding="utf-8")

    if isinstance(spec.get("metadata"), dict):
        yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['displayTitle']}" for c in chapter_records)
        meta = dict(spec["metadata"])
        meta.setdefault("episodeCode", ep_code)
        meta.setdefault("pipelineVersion", resolved_pv)
        meta.setdefault("openingArchetype", spec["openingArchetype"])
        meta.setdefault("thumbnailArchetype", resolved_thumb)
        meta.setdefault("thumbnailFamily", spec.get("thumbnailFamily") or resolved_thumb)
        meta.setdefault("primaryTitle", spec["title"])
        meta["durationSec"] = round(master_cursor_sec, 2)
        if isinstance(meta.get("youtubeDescription"), str) and "{{CHAPTERS}}" in meta["youtubeDescription"]:
            meta["youtubeDescription"] = meta["youtubeDescription"].replace("{{CHAPTERS}}", yt_chapters)
        (final_dir / f"{ep_cap}_Metadata.json").write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    if run_srt:
        srt_cmd = [sys.executable, str(ROOT_DIR / "scripts" / "srt_exporter.py"), "--episode", ep, "--out-dir", str(final_dir)]
        if not skip_id_srt:
            srt_cmd.append("--include-id")
        subprocess.run(srt_cmd, check=True)

    try:
        from episode_timer import record_span  # noqa: E402

        span_end_utc = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        record_span(
            ep,
            "tts_whisper",
            "compute",
            span_start_utc,
            span_end_utc,
            meta={"chapters": len(chapter_records), "shorts": len(short_records), "totalMasterSec": timeline["totalDurationSec"]},
        )
    except Exception:
        pass

    return {
        "episode": ep,
        "timeline": str(tl_path),
        "totalMasterSec": timeline["totalDurationSec"],
        "totalMasterWords": sum(len(c["words"]) for c in chapter_records),
        "chapters": len(chapter_records),
        "teasers": len(teaser_records),
        "shorts": len(short_records),
    }


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(description="Blueprint Earth v9.2 Shared Episode Audio & Pre-TTS Script Builder")
    ap.add_argument("--spec", required=True, help="Path to episode JSON script spec (e.g. out/ep16_script.json)")
    ap.add_argument("--lint-only", action="store_true", help="Run zero-cost Pre-TTS Script Lint without calling Gemini TTS")
    ap.add_argument("--skip-srt", action="store_true", help="Skip automatic scripts/srt_exporter.py invocation")
    ap.add_argument("--skip-id-srt", action="store_true", help="Backward-compatible no-op (EN-only .en.srt is now default)")
    ap.add_argument("--include-id-srt", action="store_true", help="Opt-in legacy flag to also generate Indonesian .id.srt")
    ap.add_argument("--v10", action="store_true", help="Force Blueprint Earth v10 checks and workshop audio pipeline")
    ap.add_argument("--v11", action="store_true", help="Force Blueprint Earth v11.3 checks (188/176 WPM, 1.0-1.5s pauses, A/B music)")
    ap.add_argument("--v12", action="store_true", help="Force Blueprint Earth v12 checks (master seamless BGM, 3-track bank & bgmActs rotation)")
    ap.add_argument("--legacy-v11", action="store_true", help="Opt out of v12 auto-enable on ep20+")
    ap.add_argument("--legacy-v10", action="store_true", help="Opt out of v11/v12 auto-enable on ep18+ for v10 fixtures")
    ap.add_argument("--legacy-v9", action="store_true", help="Opt out of v10/v11/v12 auto-enable on ep17+ for legacy regression fixtures")
    args = ap.parse_args(argv)

    spec = json.loads(Path(args.spec).read_text(encoding="utf-8"))
    use_v12 = is_v12_mode(spec, force_v12=args.v12, legacy_v11=args.legacy_v11, legacy_v10=args.legacy_v10, legacy_v9=args.legacy_v9)
    use_v11 = True if use_v12 else is_v11_mode(spec, force_v11=args.v11, legacy_v10=args.legacy_v10, legacy_v9=args.legacy_v9)
    use_v10 = True if use_v11 else is_v10_mode(spec, force_v10=args.v10, legacy_v9=args.legacy_v9)
    reg_path = ROOT_DIR / "data" / "episode_registry.json"
    errors, stats = lint_episode_script_spec(spec, v10_mode=use_v10, v11_mode=use_v11, v12_mode=use_v12, registry_path=reg_path if reg_path.exists() else None)
    if errors:
        print(json.dumps({"pass": False, "errors": errors, "stats": stats}, indent=2))
        sys.exit(1)
    if args.lint_only:
        print(json.dumps({"pass": True, "errors": [], "stats": stats}, indent=2))
        return

    res = build_episode_audio(spec, run_srt=not args.skip_srt, skip_id_srt=(args.skip_id_srt or not args.include_id_srt), v10_mode=use_v10, v11_mode=use_v11, v12_mode=use_v12)
    print(json.dumps({"pass": True, "lint": stats, "build": res}, indent=2))


if __name__ == "__main__":
    main()
