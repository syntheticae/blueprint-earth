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
LOCKED_BPE_V10_VOICE = "Zubenelgenubi"
LOCKED_BPE_V10_MODEL = "gemini-3.8-flash-tts"
DELIVERY_STYLE_PRESETS: dict[str, str] = {
    "hook": "intrigued, warm, crisp conversational energy at a steady 188 WPM, punchy lift on the opening paradox without speeding up",
    "workshop": "warm, curious, upbeat practical engineer at a steady 188 WPM, clear conversational wonder and even pacing",
    "tension": "focused, taut, earnest intensity at a steady 188 WPM, crisp consonants, driving stakes without rushing or slowing down",
    "resolve": "warm, energized, conversational clarity at a steady 188 WPM, bright lift of wonder on the final insight with even pacing",
}


class DailyQuotaExhaustedError(RuntimeError):
    """Raised when all Gemini TTS keys exhaust under strict v10 single-voice lock."""


def _reset_countdown_str(now_utc: dt.datetime | None = None) -> str:
    """Countdown until 00:00 PST (08:00 UTC / 15:00 WIB) daily quota reset."""
    now = now_utc or dt.datetime.now(dt.timezone.utc)
    reset_utc = now.replace(hour=8, minute=0, second=0, microsecond=0)
    if reset_utc <= now:
        reset_utc += dt.timedelta(days=1)
    mins = max(1, int((reset_utc - now).total_seconds() // 60))
    return f"{mins // 60}h {mins % 60}m"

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
            err_body = he.read().decode("utf-8", errors="replace")[:1600]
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
            "durationSec": round(max(0.25, min(2.5, dur)), 2),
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


_WHISPER_MODEL_CACHE: Any = None
_WHISPER_LOAD_FAILED = False


def _get_faster_whisper_model():
    global _WHISPER_MODEL_CACHE, _WHISPER_LOAD_FAILED
    if _WHISPER_MODEL_CACHE is not None:
        return _WHISPER_MODEL_CACHE
    if _WHISPER_LOAD_FAILED or os.getenv("DISABLE_FASTER_WHISPER", "0") == "1":
        return None
    try:
        from faster_whisper import WhisperModel

        model_name = os.getenv("FASTER_WHISPER_MODEL", "base.en")
        _WHISPER_MODEL_CACHE = WhisperModel(model_name, device="cpu", compute_type="int8")
        return _WHISPER_MODEL_CACHE
    except Exception:
        _WHISPER_LOAD_FAILED = True
        return None


def _norm_token(tok: str) -> str:
    return re.sub(r"[^a-z0-9]", "", tok.lower())


def _token_weight(tok: str) -> float:
    clean = re.sub(r"[^A-Za-z0-9]", "", tok)
    w = max(2.0, float(len(clean)))
    if tok.endswith((".", "!", "?")):
        w += 4.2
    elif tok.endswith((",", ";", ":", "—")):
        w += 2.2
    return w


def _align_script_to_asr_words(
    clean_text: str,
    asr_words: list[tuple[str, float, float]],
    total_dur_sec: float,
) -> list[dict[str, Any]]:
    """Map acoustic ASR word timings 1:1 onto exact verbatim script tokens monotonically."""
    import difflib

    tokens = [w for w in re.split(r"\s+", clean_text.strip()) if w]
    if not tokens:
        return []
    if not asr_words:
        return _weighted_word_timestamps(clean_text, total_dur_sec)

    script_norms = [_norm_token(t) for t in tokens]
    asr_norms = [_norm_token(w[0]) for w in asr_words]
    matcher = difflib.SequenceMatcher(None, script_norms, asr_norms, autojunk=False)

    anchors: list[tuple[float, float] | None] = [None] * len(tokens)
    for block in matcher.get_matching_blocks():
        for k in range(block.size):
            si = block.a + k
            ai = block.b + k
            if si < len(tokens) and ai < len(asr_words):
                s0 = max(0.0, min(total_dur_sec, float(asr_words[ai][1])))
                e0 = max(s0 + 0.04, min(total_dur_sec, float(asr_words[ai][2])))
                anchors[si] = (s0, e0)

    matched_count = sum(1 for a in anchors if a is not None)
    if matched_count < max(2, int(len(tokens) * 0.25)):
        return []

    # Fill unmatched gaps strictly between neighboring acoustic anchors
    result: list[dict[str, Any]] = []
    i = 0
    n = len(tokens)
    while i < n:
        if anchors[i] is not None:
            s0, e0 = anchors[i]  # type: ignore[misc]
            result.append({"word": tokens[i], "startSec": round(s0, 3), "endSec": round(e0, 3)})
            i += 1
            continue
        j = i
        while j < n and anchors[j] is None:
            j += 1
        left_t = result[-1]["endSec"] if result else max(0.0, float(asr_words[0][1]) * 0.5)
        right_t = anchors[j][0] if j < n and anchors[j] is not None else min(total_dur_sec, float(asr_words[-1][2]))
        if right_t <= left_t + 0.04:
            right_t = min(total_dur_sec, left_t + max(0.12, 0.16 * (j - i)))
        span = max(0.05, right_t - left_t)
        ws = [_token_weight(tokens[idx]) for idx in range(i, j)]
        sum_w = sum(ws) or 1.0
        cur = left_t
        for idx, w in zip(range(i, j), ws):
            seg = span * (w / sum_w)
            nxt = min(total_dur_sec, cur + seg)
            result.append({"word": tokens[idx], "startSec": round(cur, 3), "endSec": round(max(cur + 0.03, nxt), 3)})
            cur = nxt
        i = j

    # Final monotonic guard
    prev_s = 0.0
    for row in result:
        s = max(prev_s, min(total_dur_sec, float(row["startSec"])))
        e = max(s + 0.03, min(total_dur_sec, float(row["endSec"])))
        row["startSec"] = round(s, 3)
        row["endSec"] = round(e, 3)
        prev_s = s
    return result


def measure_audio_silence_gaps(wav_path: Path, frame_ms: int = 20) -> dict[str, Any]:
    """Measure real active speech islands & max internal silence gap on a 48kHz PCM WAV."""
    if not wav_path.exists():
        return {"speechIslands": [], "maxInternalSilenceSec": 0.0}
    with wave.open(str(wav_path), "rb") as wf:
        sr = wf.getframerate()
        ch = wf.getnchannels()
        raw = wf.readframes(wf.getnframes())
    if not raw:
        return {"speechIslands": [], "maxInternalSilenceSec": 0.0}
    arr = np.frombuffer(raw, dtype=np.int16).astype(np.float32)
    if ch > 1:
        arr = arr.reshape(-1, ch).mean(axis=1)
    win = max(1, int(sr * frame_ms / 1000))
    n_frames = len(arr) // win
    if n_frames <= 0:
        return {"speechIslands": [], "maxInternalSilenceSec": 0.0}
    rms = np.sqrt(np.mean(arr[: n_frames * win].reshape(n_frames, win) ** 2, axis=1))
    peak = float(np.percentile(rms, 98)) if len(rms) else 0.0
    thresh = max(peak * 0.045, 140.0)
    voiced = rms >= thresh

    # Merge short dips (< 180ms) inside words/syllables so only real pauses remain
    min_silence_frames = max(1, int(round(180 / frame_ms)))
    islands: list[tuple[float, float]] = []
    in_seg = False
    seg_start = 0
    for idx, flag in enumerate(voiced):
        if flag and not in_seg:
            seg_start = idx
            in_seg = True
        elif not flag and in_seg:
            islands.append((seg_start * frame_ms / 1000.0, idx * frame_ms / 1000.0))
            in_seg = False
    if in_seg:
        islands.append((seg_start * frame_ms / 1000.0, n_frames * frame_ms / 1000.0))

    merged: list[tuple[float, float]] = []
    for s, e in islands:
        if merged and (s - merged[-1][1]) < (min_silence_frames * frame_ms / 1000.0):
            merged[-1] = (merged[-1][0], e)
        else:
            merged.append((s, e))

    max_gap = 0.0
    for k in range(1, len(merged)):
        max_gap = max(max_gap, merged[k][0] - merged[k - 1][1])
    return {"speechIslands": merged, "maxInternalSilenceSec": round(max_gap, 3)}


def _vad_acoustic_word_timestamps(
    wav_path: Path,
    clean_text: str,
    total_dur_sec: float,
) -> list[dict[str, Any]]:
    """Zero-dependency pure-NumPy acoustic speech-island word aligner (skips real silences!)."""
    tokens = [w for w in re.split(r"\s+", clean_text.strip()) if w]
    if not tokens:
        return []
    vad = measure_audio_silence_gaps(wav_path)
    islands: list[tuple[float, float]] = vad["speechIslands"]
    if not islands:
        return _weighted_word_timestamps(clean_text, total_dur_sec)

    total_speech = sum(max(0.02, e - s) for s, e in islands)
    if total_speech <= 0.05:
        return _weighted_word_timestamps(clean_text, total_dur_sec)

    weights = [_token_weight(t) for t in tokens]
    sum_w = sum(weights) or 1.0

    # Map cumulative speech time monotonically across detected active speech islands
    def _speech_time_to_wall(st: float) -> float:
        rem = max(0.0, min(total_speech, st))
        for s, e in islands:
            seg_d = max(0.02, e - s)
            if rem <= seg_d:
                return s + rem
            rem -= seg_d
        return islands[-1][1]

    out: list[dict[str, Any]] = []
    cum = 0.0
    for tok, w in zip(tokens, weights):
        s_wall = _speech_time_to_wall(cum)
        cum += total_speech * (w / sum_w)
        e_wall = _speech_time_to_wall(cum)
        out.append({"word": tok, "startSec": round(s_wall, 3), "endSec": round(max(s_wall + 0.04, e_wall), 3)})
    return out


def _load_wav_16k_float32(wav_path: Path) -> np.ndarray | None:
    """Decode local PCM WAV directly into 16kHz mono float32 for faster-whisper (bypasses PyAV version mismatches)."""
    try:
        with wave.open(str(wav_path), "rb") as wf:
            sr = wf.getframerate()
            ch = wf.getnchannels()
            raw = wf.readframes(wf.getnframes())
        if not raw or sr <= 0:
            return None
        arr = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
        if ch > 1:
            arr = arr.reshape(-1, ch).mean(axis=1)
        if sr == 16000:
            return arr.astype(np.float32, copy=False)
        target_len = max(1, int(round(len(arr) * (16000.0 / float(sr)))))
        x_old = np.linspace(0.0, 1.0, len(arr), dtype=np.float32)
        x_new = np.linspace(0.0, 1.0, target_len, dtype=np.float32)
        return np.interp(x_new, x_old, arr).astype(np.float32)
    except Exception:
        return None


def align_words_acoustic(
    wav_path: Path,
    clean_text: str,
    total_dur_sec: float,
) -> tuple[list[dict[str, Any]], str, float]:
    """v8.2 Acoustic Forced Aligner: faster-whisper (Tier 1) -> NumPy RMS VAD (Tier 2) -> weighted (Tier 3)."""
    vad_info = measure_audio_silence_gaps(wav_path)
    max_silence = float(vad_info.get("maxInternalSilenceSec", 0.0))

    # Tier 1: Local CPU faster-whisper acoustic word timestamps mapped 1:1 onto exact script text
    if wav_path.exists() and total_dur_sec > 0.2:
        model = _get_faster_whisper_model()
        audio_16k = _load_wav_16k_float32(wav_path) if model is not None else None
        if model is not None and audio_16k is not None:
            try:
                segments, _ = model.transcribe(
                    audio_16k,
                    language="en",
                    word_timestamps=True,
                    vad_filter=True,
                    beam_size=1,
                )
                asr_words: list[tuple[str, float, float]] = []
                for seg in segments:
                    for w in (getattr(seg, "words", None) or []):
                        wt = str(getattr(w, "word", "") or "").strip()
                        if wt:
                            asr_words.append((wt, float(w.start), float(w.end)))
                aligned = _align_script_to_asr_words(clean_text, asr_words, total_dur_sec)
                if aligned:
                    return aligned, "faster-whisper", max_silence
            except Exception:
                pass

    # Tier 2: Pure-NumPy RMS Speech-Island VAD forced alignment (never drifts across pauses)
    if wav_path.exists() and vad_info.get("speechIslands"):
        vad_words = _vad_acoustic_word_timestamps(wav_path, clean_text, total_dur_sec)
        if vad_words:
            return vad_words, "acoustic-vad", max_silence

    # Tier 3: Legacy deterministic fallback (only if wav unavailable)
    return _weighted_word_timestamps(clean_text, total_dur_sec), "weighted", max_silence


def align_words_with_transcribe(
    wav_path: Path,
    clean_text: str,
    total_dur_sec: float,
) -> list[dict[str, Any]]:
    """Backward-compatible wrapper returning acoustic forced-aligned words."""
    words, _, _ = align_words_acoustic(wav_path, clean_text, total_dur_sec)
    return words


def _weighted_word_timestamps(text: str, total_dur_sec: float) -> list[dict[str, Any]]:
    """Deterministic punctuation-weighted word timestamps when audio waveform is unavailable."""
    tokens = [w for w in re.split(r"\s+", text.strip()) if w]
    if not tokens:
        return []
    weights = [_token_weight(tok) for tok in tokens]
    total_w = sum(weights)
    cursor = 0.0
    out: list[dict[str, Any]] = []
    for tok, w in zip(tokens, weights):
        seg = total_dur_sec * (w / total_w)
        out.append({"word": tok, "startSec": round(cursor, 3), "endSec": round(cursor + seg, 3)})
        cursor += seg
    return out


def classify_rate_limit_error(err_str: str) -> str:
    """Classify Gemini API errors into 'rpm' (retryable), 'rpd' (daily exhausted), 'transient', or 'other'."""
    low = (err_str or "").lower()
    if any(tok in low for tok in ("429", "resource_exhausted", "quota", "rate limit", "too many requests")):
        has_day = any(tok in low for tok in ("perday", "per_day", "requests_per_day", "daily"))
        has_min = any(
            tok in low
            for tok in (
                "perminute",
                "per_minute",
                "requests_per_minute",
                "tokens_per_minute",
                "per_second",
                "per second",
                "retrydelay",
                "retry in",
                "rpm",
                "tpm",
                "rate limit",
            )
        )
        if has_min and not has_day:
            return "rpm"
        return "rpd"
    if any(tok in low for tok in ("503", "500", "502", "504", "unavailable", "high demand", "overloaded", "timed out")):
        return "transient"
    return "other"


def synthesize_segment(
    text: str,
    dst_wav: Path,
    speaker: str = "narrator",
    voice: str = "Charon",
    style: str = "Warm, authoritative US documentary narrator with clear, measured investigative pacing",
    archival_filter: bool = False,
    prefer_gemini: bool = True,
    strict_single_voice: bool = False,
) -> dict[str, Any]:
    """Synthesize a paragraph/segment using Gemini TTS rotation (strict v10 lock or legacy edge fallback)."""
    clean_text, beat_markers = parse_beat_markers(text)
    dst_wav.parent.mkdir(parents=True, exist_ok=True)
    keys = _load_keys()
    if strict_single_voice:
        voice = LOCKED_BPE_V10_VOICE
        models_to_try: tuple[str, ...] = (LOCKED_BPE_V10_MODEL,)
        primary_model = LOCKED_BPE_V10_MODEL
        modes_to_try: list[bool] = [False]
        if not keys:
            raise DailyQuotaExhaustedError(
                f"No GEMINI_API_KEYS available for strict {LOCKED_BPE_V10_VOICE} lock "
                f"(daily reset 15:00 WIB / 00:00 PST, in {_reset_countdown_str()})."
            )
    else:
        primary_model = os.getenv("GEMINI_TTS_MODEL", "gemini-3.8-flash-tts")
        secondary_model = os.getenv("GEMINI_TTS_FALLBACK_MODEL", "gemini-3.8-flash-lite-tts")
        models_to_try = (primary_model, secondary_model)
        modes_to_try = []
    state = _load_quota_state()

    last_errors: list[str] = []
    if (strict_single_voice or prefer_gemini) and keys:
        if not strict_single_voice:
            modes_to_try = [state["vertex_mode"]] if state.get("vertex_mode") is not None else [False, True]
        transient_backoffs = (0, 4, 8, 14, 22, 30)
        for attempt_idx, backoff_sec in enumerate(transient_backoffs):
            if backoff_sec > 0:
                import time as _time
                print(
                    f"[gemini_tts_pool] Transient 5xx/RPM spike on {primary_model}; "
                    f"retrying round {attempt_idx + 1}/{len(transient_backoffs)} in {backoff_sec}s...",
                    flush=True,
                )
                _time.sleep(backoff_sec)
            saw_retryable = False
            start_idx = int(state.get("rr_index", 0)) % len(keys)
            ordered_indices = [(start_idx + offset) % len(keys) for offset in range(len(keys))]
            for model in models_to_try:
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
                            words, align_engine, max_silence = align_words_acoustic(dst_wav, clean_text, dur)
                            out_meta: dict[str, Any] = {
                                "engine": f"gemini:{model}:{'vertex' if vmode else 'aistudio'}",
                                "voice": voice,
                                "account": key_id,
                                "durationSec": round(dur, 3),
                                "alignmentEngine": align_engine,
                                "maxInternalSilenceSec": max_silence,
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
                            last_errors.append(f"{key_id}/{model}/v={vmode}: {err_str[:220]}")
                            low = err_str.lower()
                            err_kind = classify_rate_limit_error(err_str)
                            if err_kind == "rpd":
                                def _record_exhausted(st: dict[str, Any]) -> None:
                                    if is_primary:
                                        st.setdefault("exhausted", {})[key_id] = True
                                    st.setdefault("exhaustedModels", {})[model_key] = True

                                state = _update_quota_state(_record_exhausted)
                                break
                            if err_kind in ("rpm", "transient"):
                                saw_retryable = True
                                break
                            if "api key not valid" in low or "invalid_argument" in low or "permission_denied" in low:
                                continue
            if not saw_retryable:
                break

    if strict_single_voice:
        raise DailyQuotaExhaustedError(
            f"All Gemini TTS keys exhausted under strict {LOCKED_BPE_V10_VOICE} lock "
            f"(no fallback to edge-tts/lite/vertex). Resets at 15:00 WIB / 00:00 PST "
            f"(in {_reset_countdown_str()}). Errors: {last_errors[:4]}"
        )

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


def check_quota_headroom(min_calls: int = 14, rpd_per_key: int = 10) -> dict[str, Any]:
    """Return structured headroom status verifying enough daily TTS calls exist before Wave 1."""
    summary = get_quota_summary(rpd_per_key=rpd_per_key, calls_per_episode=max(1, min_calls))
    rem = int(summary.get("estimatedRemainingPrimaryCalls", 0))
    summary["requiredCalls"] = min_calls
    summary["hasHeadroom"] = rem >= min_calls
    summary["resetIn"] = _reset_countdown_str()
    return summary


if __name__ == "__main__":
    if "--check-headroom" in sys.argv:
        idx = sys.argv.index("--check-headroom")
        req_calls = 14
        if idx + 1 < len(sys.argv) and sys.argv[idx + 1].isdigit():
            req_calls = int(sys.argv[idx + 1])
        report = check_quota_headroom(min_calls=req_calls)
        print(json.dumps(report, indent=2))
        sys.exit(0 if report["hasHeadroom"] else 1)
    elif "--quota" in sys.argv:
        print(json.dumps(get_quota_summary(), indent=2))
    elif "--self-test" in sys.argv:
        self_test()
    else:
        print("Usage: py scripts/gemini_tts_pool.py --quota | --check-headroom [14] | --self-test")
