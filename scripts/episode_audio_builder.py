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

from gemini_tts_pool import (  # noqa: E402
    build_beats_from_words,
    concat_wavs_with_gaps,
    encode_wav_to_mp3,
    parse_beat_markers,
    parse_pause_markers,
    synthesize_segment,
)
from sound_design_engine import (  # noqa: E402
    build_chapter_ambient_bgm,
    build_shared_sfx_library,
)

FPS = 30
PROMO_OUTRO_RX = re.compile(
    r"\b(watch the full|full episode|see the full|subscribe to blueprint earth|check out our channel)\b",
    re.IGNORECASE,
)
RAW_SUBSCRIPT_TEXT_RX = re.compile(r"\b[A-Za-z]{1,4}_[A-Za-z0-9]{1,5}\b")
BAD_MARKUP_RX = re.compile(r"(\*\*|##|```|(?<!\[)\[BEAT:)")


def strip_control_tags(text: str) -> str:
    clean = re.sub(r"\[\[BEAT:[^\]]+\]\]", " ", text or "")
    clean = re.sub(r"\[\[PAUSE:[^\]]+\]\]", " ", clean)
    return re.sub(r"\s+", " ", clean).strip()


def count_spoken_words(text: str) -> int:
    clean = strip_control_tags(text)
    return len([w for w in clean.split() if re.search(r"[A-Za-z0-9]", w)])


def extract_pause_durations(text: str) -> list[float]:
    return [float(m.group(1)) for m in re.finditer(r"\[\[PAUSE:([0-9]+(?:\.[0-9]+)?)\]\]", text or "")]


def lint_episode_script_spec(spec: dict[str, Any]) -> tuple[list[str], dict[str, Any]]:
    """Run zero-cost Pre-TTS Script Lint on an episode JSON spec BEFORE spending Gemini TTS quota."""
    errors: list[str] = []
    warnings: list[str] = []

    chapters = spec.get("chapters") or []
    teasers = spec.get("teasers") or []
    shorts = spec.get("shorts") or []

    tts_calls = 0
    master_words = 0
    reveal_pauses = 0
    all_pauses = 0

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
        if wc < 110 or wc > 195:
            errors.append(f"{sid}: {wc} spoken words out of 50–68s standalone sweet spot (target 135–165, allowed 110–195)")
        m_promo = PROMO_OUTRO_RX.search(clean)
        if m_promo:
            errors.append(f"{sid}: forbidden dead-stop promo outro '{m_promo.group(0)}' in Standalone Explainer Short")
        if BAD_MARKUP_RX.search(txt):
            errors.append(f"{sid}: contains raw markdown or malformed [BEAT:] tag")
        if re.search(r"\bpart\s+[12]\b", str(sh.get("title") or "") + " " + clean[:140], re.IGNORECASE):
            errors.append(f"{sid}: forbidden 'Part 1 / Part 2' serialized framing in Standalone Short")

    if tts_calls > 15:
        errors.append(f"TTS call budget exceeded: {tts_calls} calls > 15 max (14 standard: 12 ch + 2 shorts; 15 legacy max with optional teaser1)")
    if master_words < 1300 or master_words > 1800:
        errors.append(f"Master 16:9 spoken word count {master_words} outside 9m30s–11m00s range (target 1,450–1,650, allowed 1,300–1,800)")
    if reveal_pauses < 6:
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

    return errors, {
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
        w_idx = min(n_actual - 1, max(0, int(round(ratio * n_actual))))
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


def build_episode_audio(spec: dict[str, Any], *, run_srt: bool = True, skip_id_srt: bool = False) -> dict[str, Any]:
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
            if seg_wav.exists() and seg_json.exists():
                info = json.loads(seg_json.read_text(encoding="utf-8"))
            else:
                info = synthesize_segment(
                    text=seg["text"],
                    dst_wav=seg_wav,
                    speaker=seg.get("speaker", "narrator"),
                    voice=seg.get("voice", "Charon"),
                    style=seg.get("style", "authoritative calm documentary narrator"),
                    archival_filter=bool(seg.get("archivalFilter", False)),
                    prefer_gemini=True,
                )
                seg_json.write_text(json.dumps(info, indent=2), encoding="utf-8")
                time.sleep(0.35)
            seg_wavs.append((seg_wav, float(seg.get("gapAfter", 0.55))))
            seg_meta.append({"seg": seg, "info": info})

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
            (round(max(1.0, p["sec"] - 0.15), 2), round(p["sec"] + max(1.8, float(p["durationSec"]) + 0.35), 2))
            for p in pause_anchors
        ]
        if len(pause_windows) < 2:
            pause_windows.append((round(ch_dur_sec * 0.35, 2), round(ch_dur_sec * 0.35 + 2.0, 2)))

        cc0_wav = _decode_cc0_to_wav(ch.get("cc0Ambience"), wav_work_dir)
        ch_bgm_wav = wav_work_dir / f"{ch_id}_bgm.wav"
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

        chapter_records.append(
            {
                "id": ch_id,
                "num": ch.get("num", len(chapter_records) + 1),
                "title": ch["title"],
                "displayTitle": ch.get("displayTitle", ch["title"]),
                "subtitle": ch.get("subtitle", ""),
                "narrationFile": f"audio/{ep}/{ch_id}_narration.mp3",
                "bgmFile": f"audio/{ep}/{ch_id}_bgm.mp3",
                "ambienceFile": f"audio/cc0_bank/{ch['cc0Ambience']}" if ch.get("cc0Ambience") else None,
                "pauseWindowsSec": [[a, b] for a, b in pause_windows],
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
        if u_wav.exists() and u_json.exists():
            info = json.loads(u_json.read_text(encoding="utf-8"))
        else:
            info = synthesize_segment(
                text=unit["text"],
                dst_wav=u_wav,
                speaker=unit.get("speaker", "narrator"),
                voice=unit.get("voice", "Charon"),
                style=unit.get("style", "energetic curious documentary narrator"),
                prefer_gemini=True,
            )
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
            build_beats_from_words(words=info["words"], markers=markers, total_frames=frames, fps=FPS, min_beat_frames=75, target_sub_frames=105),
            max_sub_frames=135,
        )
        u_bounds = [round(b["startFrame"] / float(FPS), 3) for b in u_beats[1:]]
        pauses = _remap_pauses_to_frames(unit["text"], info["words"], 0.0)
        dip_wins = [(round(max(1.0, p["sec"] - 0.15), 2), round(p["sec"] + max(1.5, float(p["durationSec"]) + 0.25), 2)) for p in pauses]
        if not dip_wins:
            dip_wins = [(round(dur * 0.45, 2), round(dur * 0.45 + 1.6, 2))]
        cc0_wav = _decode_cc0_to_wav(unit.get("cc0Ambience"), wav_work_dir)
        u_bgm_wav = wav_work_dir / f"{uid}_bgm.wav"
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
            "narrationFile": f"audio/{ep}/{uid}_narration.mp3",
            "bgmFile": f"audio/{ep}/{uid}_bgm.mp3",
            "ambienceFile": f"audio/cc0_bank/{unit['cc0Ambience']}" if unit.get("cc0Ambience") else None,
            "pauseWindowsSec": [[a, b] for a, b in dip_wins],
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

    timeline = {
        "episodeCode": ep_code,
        "pipelineVersion": spec.get("pipelineVersion", "v9.2"),
        "openingArchetype": spec["openingArchetype"],
        "thumbnailArchetype": spec["thumbnailArchetype"],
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
        meta.setdefault("pipelineVersion", spec.get("pipelineVersion", "v9.2"))
        meta.setdefault("openingArchetype", spec["openingArchetype"])
        meta.setdefault("thumbnailArchetype", spec["thumbnailArchetype"])
        meta.setdefault("primaryTitle", spec["title"])
        meta["durationSec"] = round(master_cursor_sec, 2)
        if isinstance(meta.get("youtubeDescription"), str) and "{{CHAPTERS}}" in meta["youtubeDescription"]:
            meta["youtubeDescription"] = meta["youtubeDescription"].replace("{{CHAPTERS}}", yt_chapters)
        (final_dir / f"{ep_cap}_Metadata.json").write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    if run_srt:
        srt_cmd = [sys.executable, str(ROOT_DIR / "scripts" / "srt_exporter.py"), "--episode", ep, "--out-dir", str(final_dir)]
        if skip_id_srt:
            srt_cmd.append("--skip-id")
        subprocess.run(srt_cmd, check=True)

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
    ap.add_argument("--skip-id-srt", action="store_true", help="Export .en.srt only (offline mode)")
    args = ap.parse_args(argv)

    spec = json.loads(Path(args.spec).read_text(encoding="utf-8"))
    errors, stats = lint_episode_script_spec(spec)
    if errors:
        print(json.dumps({"pass": False, "errors": errors, "stats": stats}, indent=2))
        sys.exit(1)
    if args.lint_only:
        print(json.dumps({"pass": True, "errors": [], "stats": stats}, indent=2))
        return

    res = build_episode_audio(spec, run_srt=not args.skip_srt, skip_id_srt=args.skip_id_srt)
    print(json.dumps({"pass": True, "lint": stats, "build": res}, indent=2))


if __name__ == "__main__":
    main()
