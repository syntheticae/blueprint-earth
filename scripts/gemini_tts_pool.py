"""Blueprint Earth — 8-Account Rotated Gemini 3.8 TTS + Edge-TTS Fallback Audio Engine.

Loads API keys strictly from local untracked `.env` (`GEMINI_API_KEYS`),
rotates across accounts on 429 / RESOURCE_EXHAUSTED, tracks per-key cooldown state
in `out/tts_quota_state.json`, and falls back seamlessly to `edge-tts` if all keys
exhaust or are unavailable.

Also supports `gemini-transcribe-1` verbatim word-level timestamp alignment with
deterministic weighted fallback, plus radio/bandpass filtering for archival quotes.
"""

from __future__ import annotations

import asyncio
import base64
import contextlib
import datetime as dt
import json
import os
import re
import subprocess
import sys
import time
import wave
from pathlib import Path
from typing import Any

import numpy as np
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT_DIR / "out"
QUOTA_STATE_PATH = OUT_DIR / "tts_quota_state.json"
QUOTA_LOCK_PATH = OUT_DIR / "tts_quota_state.lock"
SAMPLE_RATE = 48000
FPS = 30

load_dotenv(ROOT_DIR / ".env")


def _today_pacific() -> str:
    now_utc = dt.datetime.now(dt.timezone.utc)
    pt = now_utc - dt.timedelta(hours=8)
    return pt.strftime("%Y-%m-%d")


def _load_keys() -> list[str]:
    raw = os.getenv("GEMINI_API_KEYS", "")
    return [k.strip() for k in raw.split(",") if k.strip()]


def _mask_key(key: str) -> str:
    if len(key) <= 10:
        return "***"
    return f"{key[:6]}...{key[-4:]}"


def _load_quota_state() -> dict[str, Any]:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    today = _today_pacific()
    if QUOTA_STATE_PATH.exists():
        try:
            state = json.loads(QUOTA_STATE_PATH.read_text(encoding="utf-8"))
            if state.get("date") == today:
                return state
        except Exception:
            pass
    return {"date": today, "exhausted": {}, "calls": {}, "vertex_mode": None}


def _save_quota_state(state: dict[str, Any]) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    tmp = QUOTA_STATE_PATH.with_suffix(f".tmp.{os.getpid()}")
    tmp.write_text(json.dumps(state, indent=2), encoding="utf-8")
    os.replace(tmp, QUOTA_STATE_PATH)


@contextlib.contextmanager
def _quota_file_lock():
    """Cross-process exclusive lock guarding out/tts_quota_state.json read-modify-write."""
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    with open(QUOTA_LOCK_PATH, "a+b") as lock_fh:
        lock_fh.seek(0)
        if lock_fh.tell() == 0 and lock_fh.read(1) == b"":
            lock_fh.write(b"0")
            lock_fh.flush()
        if os.name == "nt":
            import msvcrt

            for _ in range(100):
                try:
                    lock_fh.seek(0)
                    msvcrt.locking(lock_fh.fileno(), msvcrt.LK_NBLCK, 1)
                    break
                except OSError:
                    time.sleep(0.05)
            else:
                lock_fh.seek(0)
                msvcrt.locking(lock_fh.fileno(), msvcrt.LK_LOCK, 1)
            try:
                yield
            finally:
                lock_fh.seek(0)
                msvcrt.locking(lock_fh.fileno(), msvcrt.LK_UNLCK, 1)
        else:
            import fcntl

            fcntl.flock(lock_fh.fileno(), fcntl.LOCK_EX)
            try:
                yield
            finally:
                fcntl.flock(lock_fh.fileno(), fcntl.LOCK_UN)


def _update_quota_state(mutator) -> dict[str, Any]:
    with _quota_file_lock():
        state = _load_quota_state()
        mutator(state)
        _save_quota_state(state)
        return state


def get_quota_summary(rpd_per_key: int = 10, calls_per_episode: int = 15) -> dict[str, Any]:
    """Compute remaining daily Gemini TTS capacity across configured API keys (0 API calls)."""
    keys = _load_keys()
    state = _load_quota_state()
    calls_map = state.get("calls") or {}
    exhausted_map = state.get("exhausted") or {}
    accounts: dict[str, dict[str, Any]] = {}
    total_used = 0
    total_remaining = 0
    for idx in range(len(keys)):
        kid = f"acct_{idx + 1}"
        used = int(calls_map.get(kid, 0))
        is_exh = bool(exhausted_map.get(kid, False))
        rem = 0 if is_exh else max(0, rpd_per_key - used)
        accounts[kid] = {"used": used, "exhausted": is_exh, "estimatedRemaining": rem}
        total_used += used
        total_remaining += rem
    return {
        "pacificDate": state.get("date", _today_pacific()),
        "dailyResetWib": "15:00 WIB (00:00 PST)",
        "primaryModel": os.getenv("GEMINI_TTS_MODEL", "gemini-3.8-flash-tts"),
        "fallbackModel": os.getenv("GEMINI_TTS_FALLBACK_MODEL", "gemini-3.8-flash-lite-tts"),
        "totalKeys": len(keys),
        "rpdAssumptionPerKey": rpd_per_key,
        "callsPerEpisode": calls_per_episode,
        "totalUsedToday": total_used,
        "estimatedRemainingPrimaryCalls": total_remaining,
        "estimatedRemainingPrimaryEpisodes": total_remaining // max(1, calls_per_episode),
        "accounts": accounts,
    }


def encode_wav_to_mp3(src_wav: Path, dst_mp3: Path, bitrate: str = "256k") -> None:
    """Encode 48kHz stereo WAV to compact 256kbps MP3 for fast (<5s) cloud git pushes."""
    dst_mp3.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg",
        "-hide_banner",
        "-loglevel",
        "error",
        "-y",
        "-i",
        str(src_wav),
        "-ar",
        str(SAMPLE_RATE),
        "-ac",
        "2",
        "-c:a",
        "libmp3lame",
        "-b:a",
        bitrate,
        str(dst_mp3),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg MP3 encode failed: {res.stderr}")


def _probe_wav_duration(wav_path: Path) -> float:
    with wave.open(str(wav_path), "rb") as wf:
        return wf.getnframes() / float(wf.getframerate())


def _ffmpeg_convert_wav(
    src_path: Path,
    dst_path: Path,
    archival_filter: bool = False,
) -> None:
    """Convert any audio input to clean 48kHz stereo 16-bit PCM WAV (optionally radio-filtered)."""
    dst_path.parent.mkdir(parents=True, exist_ok=True)
    af_chain = "highpass=f=340,lowpass=f=3200,acompressor=threshold=-18dB:ratio=3:attack=10:release=120,volume=1.08" if archival_filter else "highpass=f=60"
    cmd = [
        "ffmpeg",
        "-hide_banner",
        "-loglevel",
        "error",
        "-y",
        "-i",
        str(src_path),
        "-af",
        af_chain,
        "-ar",
        str(SAMPLE_RATE),
        "-ac",
        "2",
        "-c:a",
        "pcm_s16le",
        str(dst_path),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg audio convert failed: {res.stderr}")


def _build_client(api_key: str, vertex_mode: bool = False):
    from google import genai

    if vertex_mode:
        return genai.Client(vertexai=True, api_key=api_key, http_options={"timeout": 120_000})
    return genai.Client(api_key=api_key, http_options={"api_version": "v1beta", "timeout": 120_000})


def _extract_audio_bytes(interaction: Any) -> tuple[bytes, str] | None:
    if getattr(interaction, "output_audio", None) and interaction.output_audio.data:
        raw = interaction.output_audio.data
        data = base64.b64decode(raw) if isinstance(raw, str) else bytes(raw)
        mime = getattr(interaction.output_audio, "mime_type", "audio/wav") or "audio/wav"
        return data, mime
    for step in getattr(interaction, "steps", []) or []:
        if getattr(step, "type", "") != "model_output":
            continue
        for item in getattr(step, "content", []) or []:
            if getattr(item, "type", "") == "audio" and getattr(item, "data", None):
                raw = item.data
                data = base64.b64decode(raw) if isinstance(raw, str) else bytes(raw)
                mime = getattr(item, "mime_type", "audio/wav") or "audio/wav"
                return data, mime
    return None


def _synthesize_gemini_tts_once(
    api_key: str,
    text: str,
    voice: str,
    style: str,
    model: str,
    vertex_mode: bool,
) -> tuple[bytes, str]:
    if not vertex_mode:
        import urllib.error
        import urllib.request

        url = f"https://generativelanguage.googleapis.com/v1beta/interactions?key={api_key}"
        payload = json.dumps(
            {
                "model": model,
                "input": [
                    {
                        "type": "user_input",
                        "content": [
                            {
                                "type": "text",
                                "text": text,
                                "annotations": [{"type": "speech_metadata", "style": style}],
                            }
                        ],
                    }
                ],
                "response_format": {"type": "audio"},
                "generation_config": {"speech_config": [{"voice": voice}]},
            }
        ).encode("utf-8")
        req = urllib.request.Request(
            url,
            data=payload,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=60) as resp:
                data = json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as he:
            err_body = he.read().decode("utf-8", errors="replace")[:400]
            raise RuntimeError(f"HTTP {he.code}: {err_body}") from he

        out_audio = data.get("output_audio")
        if isinstance(out_audio, dict) and out_audio.get("data"):
            raw = out_audio["data"]
            return base64.b64decode(raw), out_audio.get("mime_type") or "audio/wav"
        for step in data.get("steps") or []:
            if step.get("type") != "model_output":
                continue
            for item in step.get("content") or []:
                if item.get("type") == "audio" and item.get("data"):
                    return base64.b64decode(item["data"]), item.get("mime_type") or "audio/wav"
        raise RuntimeError(f"Gemini TTS returned no audio payload (status={data.get('status')})")

    client = _build_client(api_key, vertex_mode=vertex_mode)

    # Vertex Express Mode fallback via generate_content AUDIO modality if Interactions is unavailable
    from google.genai import types

    resp = client.models.generate_content(
        model=model,
        contents=f"{style}: {text}",
        config=types.GenerateContentConfig(
            response_modalities=["AUDIO"],
            speech_config=types.SpeechConfig(
                voice_config=types.VoiceConfig(
                    prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name=voice)
                )
            ),
        ),
    )
    for cand in getattr(resp, "candidates", []) or []:
        for part in getattr(cand.content, "parts", []) or []:
            inline = getattr(part, "inline_data", None)
            if inline and inline.data:
                raw = inline.data
                data = base64.b64decode(raw) if isinstance(raw, str) else bytes(raw)
                return data, inline.mime_type or "audio/L16;rate=24000"
    raise RuntimeError("Vertex TTS returned no inline audio data")


def _write_raw_audio_to_temp_wav(audio_bytes: bytes, mime_type: str, tmp_path: Path) -> None:
    tmp_path.parent.mkdir(parents=True, exist_ok=True)
    if audio_bytes[:4] == b"RIFF" or "wav" in mime_type.lower():
        tmp_path.write_bytes(audio_bytes)
        return
    # Headerless PCM (audio/l16;rate=24000)
    rate_match = re.search(r"rate=(\d+)", mime_type)
    sr = int(rate_match.group(1)) if rate_match else 24000
    with wave.open(str(tmp_path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(audio_bytes)


async def _synthesize_edge_tts(
    text: str,
    dst_wav: Path,
    voice: str,
    rate: str = "+4%",
    pitch: str = "-1Hz",
    archival_filter: bool = False,
) -> list[dict[str, Any]]:
    import edge_tts

    tmp_mp3 = dst_wav.with_suffix(".edge.mp3")
    comm = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
    word_events: list[dict[str, Any]] = []
    with open(tmp_mp3, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start_s = chunk["offset"] / 10_000_000.0
                dur_s = chunk["duration"] / 10_000_000.0
                word_events.append(
                    {
                        "word": chunk["text"],
                        "startSec": round(start_s, 3),
                        "endSec": round(start_s + dur_s, 3),
                    }
                )
    _ffmpeg_convert_wav(tmp_mp3, dst_wav, archival_filter=archival_filter)
    tmp_mp3.unlink(missing_ok=True)
    return word_events


BEAT_MARKER_RE = re.compile(r"\[\[\s*BEAT\s*:\s*([A-Za-z0-9_-]+)\s*\]\]", re.IGNORECASE)
PAUSE_MARKER_RE = re.compile(r"\[\[\s*PAUSE(?:\s*:\s*([0-9]+(?:\.[0-9]+)?))?\s*\]\]", re.IGNORECASE)
RESIDUAL_BEAT_RE = re.compile(r"\[\[\s*(?:beat|pause)", re.IGNORECASE)


def parse_beat_markers(raw_text: str) -> tuple[str, list[dict[str, Any]]]:
    """Strip [[BEAT:role]] and optional [[PAUSE:sec]] markers before TTS synthesis and record wordIndex anchors."""
    # Strip optional [[PAUSE:0.8]] markers cleanly (preserving dramatic breath metadata via parse_pause_markers)
    without_pauses = PAUSE_MARKER_RE.sub(" ", raw_text)
    markers: list[dict[str, Any]] = []
    clean_tokens: list[str] = []
    pos = 0
    for match in BEAT_MARKER_RE.finditer(without_pauses):
        before = without_pauses[pos : match.start()].strip()
        if before:
            clean_tokens.extend(t for t in re.split(r"\s+", before) if t)
        markers.append({
            "id": f"b{len(markers) + 1:02d}_{match.group(1).lower()}",
            "role": match.group(1).lower(),
            "wordIndex": len(clean_tokens),
        })
        pos = match.end()
    tail = without_pauses[pos:].strip()
    if tail:
        clean_tokens.extend(t for t in re.split(r"\s+", tail) if t)
    clean_text = " ".join(clean_tokens)
    if RESIDUAL_BEAT_RE.search(clean_text):
        raise ValueError(f"Malformed [[BEAT:...]] / [[PAUSE:...]] marker left in clean TTS text: {clean_text[:160]}")
    return clean_text, markers


def parse_pause_markers(raw_text: str) -> list[dict[str, Any]]:
    """Extract [[PAUSE:sec]] dramatic breath anchors (wordIndex + durationSec) for v8 pacing."""
    without_beats = BEAT_MARKER_RE.sub(" ", raw_text)
    pauses: list[dict[str, Any]] = []
    tokens_before: list[str] = []
    pos = 0
    for match in PAUSE_MARKER_RE.finditer(without_beats):
        before = without_beats[pos : match.start()].strip()
        if before:
            tokens_before.extend(t for t in re.split(r"\s+", before) if t)
        dur = float(match.group(1)) if match.group(1) else 0.8
        pauses.append({
            "wordIndex": len(tokens_before),
            "durationSec": round(max(0.25, min(2.0, dur)), 2),
        })
        pos = match.end()
    return pauses


def _build_sub_beats(
    beat_id: str,
    beat_start: int,
    beat_end: int,
    words: list[dict[str, Any]],
    fps: int = FPS,
    target_sub_frames: int = 120,
    min_sub_frames: int = 75,
) -> list[dict[str, Any]]:
    """Slice a macro beat into 3.5-5.0s clause-snapped subBeats for v8 cinematic visual rhythm."""
    dur = beat_end - beat_start
    if dur <= max(target_sub_frames + 35, min_sub_frames * 2):
        return [{"id": f"{beat_id}_s01", "startFrame": 0, "durationFrames": dur}]
    count = max(2, min(round(dur / target_sub_frames), dur // min_sub_frames))
    if count <= 1:
        return [{"id": f"{beat_id}_s01", "startFrame": 0, "durationFrames": dur}]

    clause_locals: list[int] = []
    start_s = beat_start / float(fps)
    end_s = beat_end / float(fps)
    for w in words:
        w_end = float(w.get("endSec", 0.0))
        if w_end <= start_s + min_sub_frames / float(fps) or w_end >= end_s - min_sub_frames / float(fps):
            continue
        if str(w.get("word", "")).strip().endswith((".", ",", ";", ":", "!", "?", "—")):
            clause_locals.append(int(round((w_end - start_s) * fps)))

    cuts = [0]
    for i in range(1, count):
        ideal = int(round(dur * i / count))
        low = cuts[-1] + min_sub_frames
        high = dur - (count - i) * min_sub_frames
        chosen = max(low, min(high, ideal))
        best_dist = int(round(target_sub_frames * 0.42))
        for cf in clause_locals:
            if low <= cf <= high and abs(cf - ideal) < best_dist:
                best_dist = abs(cf - ideal)
                chosen = cf
        cuts.append(chosen)
    cuts.append(dur)

    return [
        {"id": f"{beat_id}_s{idx + 1:02d}", "startFrame": cuts[idx], "durationFrames": cuts[idx + 1] - cuts[idx]}
        for idx in range(len(cuts) - 1)
    ]


def build_beats_from_words(
    words: list[dict[str, Any]],
    markers: list[dict[str, Any]],
    total_frames: int,
    fps: int = FPS,
    min_beat_frames: int = 45,
    target_sub_frames: int = 120,
) -> list[dict[str, Any]]:
    """Map word-anchored beat markers into contiguous, minimum-length frame spans with v8 subBeats."""
    if total_frames <= 0:
        return []
    if not markers:
        return [
            {
                "id": "b01_main",
                "role": "main",
                "startFrame": 0,
                "endFrame": total_frames,
                "durationFrames": total_frames,
                "subBeats": _build_sub_beats("b01_main", 0, total_frames, words, fps=fps, target_sub_frames=target_sub_frames),
            }
        ]

    n = len(markers)
    effective_min = min(min_beat_frames, max(1, total_frames // n))
    starts: list[int] = [0]
    for m in markers[1:]:
        idx = min(max(0, int(m["wordIndex"])), max(0, len(words) - 1))
        sec = float(words[idx]["startSec"]) if words else 0.0
        starts.append(int(round(sec * fps)))

    # Enforce monotonic starts with guaranteed >= effective_min frames per beat
    for i in range(1, n):
        starts[i] = max(starts[i], starts[i - 1] + effective_min)
    for i in range(n - 1, 0, -1):
        max_start = total_frames - (n - i) * effective_min
        if starts[i] > max_start:
            starts[i] = max_start
    for i in range(1, n):
        starts[i] = max(starts[i], starts[i - 1] + effective_min)

    beats: list[dict[str, Any]] = []
    for i, m in enumerate(markers):
        s = starts[i]
        e = starts[i + 1] if i + 1 < n else total_frames
        beats.append({
            "id": m["id"],
            "role": m["role"],
            "startFrame": s,
            "endFrame": e,
            "durationFrames": e - s,
            "subBeats": _build_sub_beats(m["id"], s, e, words, fps=fps, target_sub_frames=target_sub_frames),
        })
    return beats


def align_words_with_transcribe(
    wav_path: Path,
    clean_text: str,
    total_dur_sec: float,
) -> list[dict[str, Any]]:
    """Align words via GEMINI_TRANSCRIBE_MODEL when explicitly enabled, with deterministic fallback."""
    if os.getenv("ENABLE_GEMINI_ALIGN", "0") == "1":
        keys = _load_keys()
        model = os.getenv("GEMINI_TRANSCRIBE_MODEL", "gemini-transcribe-1")
        if keys and wav_path.exists():
            try:
                from google.genai import types

                client = _build_client(keys[0], vertex_mode=False)
                resp = client.models.generate_content(
                    model=model,
                    contents=[
                        types.Part.from_bytes(data=wav_path.read_bytes(), mime_type="audio/wav"),
                        "Return strict JSON list of {word, startSec, endSec} aligned to this transcript: " + clean_text,
                    ],
                )
                raw = (getattr(resp, "text", "") or "").strip()
                match = re.search(r"\[.*\]", raw, re.S)
                if match:
                    parsed = json.loads(match.group(0))
                    if isinstance(parsed, list) and parsed:
                        validated: list[dict[str, Any]] = []
                        for row in parsed:
                            if not isinstance(row, dict):
                                raise ValueError("non-dict word entry")
                            s_val = float(row["startSec"])
                            e_val = float(row.get("endSec", s_val))
                            w_str = str(row.get("word", "")).strip()
                            if w_str and s_val >= 0.0 and e_val >= s_val:
                                validated.append({"word": w_str, "startSec": round(s_val, 3), "endSec": round(e_val, 3)})
                        if validated:
                            return validated
            except Exception:
                pass
    return _weighted_word_timestamps(clean_text, total_dur_sec)


def _weighted_word_timestamps(text: str, total_dur_sec: float) -> list[dict[str, Any]]:
    """Deterministic punctuation-weighted word timestamps when ASR timestamps are unavailable."""
    tokens = [w for w in re.split(r"\s+", text.strip()) if w]
    if not tokens:
        return []
    weights: list[float] = []
    for tok in tokens:
        clean = re.sub(r"[^A-Za-z0-9]", "", tok)
        w = max(2.0, float(len(clean)))
        if tok.endswith((".", "!", "?")):
            w += 4.2
        elif tok.endswith((",", ";", ":")):
            w += 2.2
        weights.append(w)
    total_w = sum(weights)
    cursor = 0.0
    out: list[dict[str, Any]] = []
    for tok, w in zip(tokens, weights):
        seg = total_dur_sec * (w / total_w)
        out.append({"word": tok, "startSec": round(cursor, 3), "endSec": round(cursor + seg, 3)})
        cursor += seg
    return out


def synthesize_segment(
    text: str,
    dst_wav: Path,
    speaker: str = "narrator",
    voice: str = "Charon",
    style: str = "Warm, authoritative US documentary narrator with clear, measured investigative pacing",
    archival_filter: bool = False,
    prefer_gemini: bool = True,
) -> dict[str, Any]:
    """Synthesize a paragraph/segment using 8-account Gemini TTS rotation, falling back to edge-tts."""
    clean_text, beat_markers = parse_beat_markers(text)
    dst_wav.parent.mkdir(parents=True, exist_ok=True)
    keys = _load_keys()
    primary_model = os.getenv("GEMINI_TTS_MODEL", "gemini-3.8-flash-tts")
    secondary_model = os.getenv("GEMINI_TTS_FALLBACK_MODEL", "gemini-3.8-flash-lite-tts")
    state = _load_quota_state()

    last_errors: list[str] = []
    if prefer_gemini and keys:
        modes_to_try = [state["vertex_mode"]] if state.get("vertex_mode") is not None else [False, True]
        start_idx = int(state.get("rr_index", 0)) % len(keys)
        ordered_indices = [(start_idx + offset) % len(keys) for offset in range(len(keys))]
        for model in (primary_model, secondary_model):
            is_primary = model == primary_model
            for idx in ordered_indices:
                api_key = keys[idx]
                key_id = f"acct_{idx + 1}"
                model_key = f"{key_id}:{model}"
                if (is_primary and state.get("exhausted", {}).get(key_id)) or state.get("exhaustedModels", {}).get(model_key):
                    continue
                for vmode in modes_to_try:
                    try:
                        audio_bytes, mime = _synthesize_gemini_tts_once(
                            api_key=api_key,
                            text=clean_text,
                            voice=voice,
                            style=style,
                            model=model,
                            vertex_mode=bool(vmode),
                        )
                        tmp_raw = dst_wav.with_suffix(".gemini.wav")
                        _write_raw_audio_to_temp_wav(audio_bytes, mime, tmp_raw)
                        _ffmpeg_convert_wav(tmp_raw, dst_wav, archival_filter=archival_filter)
                        tmp_raw.unlink(missing_ok=True)
                        dur = _probe_wav_duration(dst_wav)

                        def _record_success(st: dict[str, Any]) -> None:
                            st["vertex_mode"] = bool(vmode)
                            st["rr_index"] = (idx + 1) % len(keys)
                            if is_primary:
                                st.setdefault("calls", {})[key_id] = int(st.get("calls", {}).get(key_id, 0)) + 1
                            else:
                                st.setdefault("fallbackCalls", {})[key_id] = int(st.get("fallbackCalls", {}).get(key_id, 0)) + 1

                        state = _update_quota_state(_record_success)
                        words = align_words_with_transcribe(dst_wav, clean_text, dur)
                        out_meta: dict[str, Any] = {
                            "engine": f"gemini:{model}:{'vertex' if vmode else 'aistudio'}",
                            "account": key_id,
                            "durationSec": round(dur, 3),
                            "words": words,
                        }
                        if beat_markers:
                            out_meta["beats"] = build_beats_from_words(
                                words=words,
                                markers=beat_markers,
                                total_frames=int(round(dur * FPS)),
                            )
                        return out_meta
                    except Exception as exc:
                        err_str = str(exc)
                        last_errors.append(f"{key_id}/{model}/v={vmode}: {err_str[:160]}")
                        low = err_str.lower()
                        if "429" in low or "resource_exhausted" in low or "quota" in low:
                            def _record_exhausted(st: dict[str, Any]) -> None:
                                if is_primary:
                                    st.setdefault("exhausted", {})[key_id] = True
                                st.setdefault("exhaustedModels", {})[model_key] = True

                            state = _update_quota_state(_record_exhausted)
                            break
                        if "api key not valid" in low or "invalid_argument" in low or "permission_denied" in low:
                            continue

    # Automatic edge-tts fallback
    edge_voice = (
        os.getenv("EDGE_TTS_ARCHIVAL_VOICE", "en-US-BrianMultilingualNeural")
        if archival_filter
        else os.getenv("EDGE_TTS_FALLBACK_VOICE", "en-US-AndrewMultilingualNeural")
    )
    edge_rate = "+2%" if archival_filter else "+4%"
    edge_pitch = "-2Hz" if archival_filter else "-1Hz"
    words = asyncio.run(
        _synthesize_edge_tts(
            text=clean_text,
            dst_wav=dst_wav,
            voice=edge_voice,
            rate=edge_rate,
            pitch=edge_pitch,
            archival_filter=archival_filter,
        )
    )
    dur = _probe_wav_duration(dst_wav)
    if not words:
        words = _weighted_word_timestamps(clean_text, dur)
    fallback_meta: dict[str, Any] = {
        "engine": f"edge-tts:{edge_voice}",
        "account": "fallback",
        "durationSec": round(dur, 3),
        "words": words,
        "geminiErrors": last_errors[:6],
    }
    if beat_markers:
        fallback_meta["beats"] = build_beats_from_words(
            words=words,
            markers=beat_markers,
            total_frames=int(round(dur * FPS)),
        )
    return fallback_meta


def concat_wavs_with_gaps(
    segment_wavs: list[tuple[Path, float]],
    out_wav: Path,
) -> tuple[float, list[dict[str, float]]]:
    """Concatenate 48kHz stereo PCM WAV segments with exact silence gaps (seconds)."""
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    chunks: list[np.ndarray] = []
    spans: list[dict[str, float]] = []
    cursor_samples = 0

    for wav_path, gap_after_sec in segment_wavs:
        with wave.open(str(wav_path), "rb") as wf:
            frames = wf.readframes(wf.getnframes())
            arr = np.frombuffer(frames, dtype=np.int16).reshape(-1, 2)
        start_s = cursor_samples / SAMPLE_RATE
        chunks.append(arr)
        cursor_samples += len(arr)
        end_s = cursor_samples / SAMPLE_RATE
        spans.append({"startSec": round(start_s, 4), "endSec": round(end_s, 4)})
        if gap_after_sec > 0:
            gap_n = int(round(gap_after_sec * SAMPLE_RATE))
            chunks.append(np.zeros((gap_n, 2), dtype=np.int16))
            cursor_samples += gap_n

    combined = np.concatenate(chunks, axis=0) if chunks else np.zeros((SAMPLE_RATE, 2), dtype=np.int16)
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(combined.tobytes())
    return round(len(combined) / SAMPLE_RATE, 4), spans


def self_test() -> None:
    keys = _load_keys()
    print(f"Loaded {len(keys)} Gemini API keys from .env: {[_mask_key(k) for k in keys]}")
    test_wav = OUT_DIR / "tts_self_test.wav"
    t0 = time.perf_counter()
    res = synthesize_segment(
        text="Ninety-nine percent of the global internet does not travel through satellites in space. It runs through cables the width of a garden hose, eight kilometers beneath the ocean.",
        dst_wav=test_wav,
        speaker="narrator",
        voice="Charon",
    )
    elapsed = round(time.perf_counter() - t0, 2)
    print(
        json.dumps(
            {
                "elapsedSec": elapsed,
                "engine": res["engine"],
                "account": res["account"],
                "durationSec": res["durationSec"],
                "wordCount": len(res["words"]),
                "wavExists": test_wav.exists(),
                "wavBytes": test_wav.stat().st_size if test_wav.exists() else 0,
                "geminiErrors": res.get("geminiErrors", []),
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    if "--quota" in sys.argv:
        print(json.dumps(get_quota_summary(), indent=2))
    elif "--self-test" in sys.argv:
        self_test()
    else:
        print("Usage: py scripts/gemini_tts_pool.py --quota | --self-test")
