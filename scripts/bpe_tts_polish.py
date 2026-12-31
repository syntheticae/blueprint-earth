"""Blueprint Earth v12.3 — Documentary Narration Audio Polish.

Stage A trims dead air (> 0.25s default for 16:9, > 0.30s for Shorts) while preserving natural micro-breaths.
Stage B measures post-trim WPM, applies two-sided bounded natural-speed tempo (0.88-1.10x targeting ~188 WPM for
Zubenelgenubi in 16:9; 0.88-1.08x targeting ~176 WPM in Shorts so fast Gemini reads are slowed down seamlessly),
warm broadcast EQ, soft limiting, and writes 48 kHz stereo PCM16 WAV ready for crisp pause splicing.
"""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
import wave
from pathlib import Path
from typing import Any

SAMPLE_RATE = 48000
PAD_DUR_SEC = 0.14


def _wav_duration(path: Path) -> float:
    with wave.open(str(path), "rb") as wf:
        frames = wf.getnframes()
        rate = wf.getframerate()
        return frames / float(rate) if rate > 0 else 0.0


def _run_ffmpeg(args: list[str]) -> None:
    proc = subprocess.run(
        ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *args],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"ffmpeg bpe_tts_polish failed: {proc.stderr.strip()}")


def polish_bpe_narration(
    in_wav: Path,
    out_wav: Path,
    expected_words: int,
    target_wpm: float = 188.0,
    min_tempo: float = 0.88,
    max_tempo: float = 1.10,
    max_silence: float = 0.25,
    silence_db: float = -42.0,
) -> dict[str, Any]:
    """Trim dead gaps (with adaptive 0.18s fallback on slow reads), apply apad-compensated bounded tempo, and warm EQ."""
    if expected_words <= 0:
        raise ValueError(f"expected_words must be > 0 (got {expected_words})")
    if target_wpm <= 0:
        raise ValueError(f"target_wpm must be > 0 (got {target_wpm})")
    if not (0.5 <= min_tempo <= max_tempo <= 1.20):
        raise ValueError(f"Unsafe tempo bounds [{min_tempo}, {max_tempo}]")
    if not in_wav.exists():
        raise FileNotFoundError(f"Missing input WAV: {in_wav}")

    in_sec = _wav_duration(in_wav)
    if in_sec <= 0.05:
        raise ValueError(f"Input WAV too short ({in_sec:.3f}s <= 0.05s): {in_wav}")

    out_wav.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        trim_wav = Path(td) / "trimmed.wav"
        used_max_silence = float(max_silence)
        adaptive_silence_used = False

        def _stage_a_filter(sil_dur: float) -> str:
            return (
                "highpass=f=65,"
                f"silenceremove=start_periods=1:start_threshold={silence_db}dB:start_silence=0.04:"
                f"stop_periods=-1:stop_duration={sil_dur:.2f}:stop_threshold={silence_db}dB"
            )

        _run_ffmpeg(
            ["-i", str(in_wav), "-af", _stage_a_filter(used_max_silence), "-ar", str(SAMPLE_RATE), "-ac", "2", "-c:a", "pcm_s16le", str(trim_wav)]
        )
        trim_sec = _wav_duration(trim_wav)
        if trim_sec <= 0.05:
            raise ValueError(f"Trimmed WAV too short ({trim_sec:.3f}s <= 0.05s) after silenceremove")

        trim_wpm = expected_words / (trim_sec / 60.0)
        # v12.4 adaptive Stage-A fallback: recover natural inter-clause dead air before pushing atempo on slow reads
        if trim_wpm < (target_wpm / 1.10) and used_max_silence > 0.18:
            trim_wav_tight = Path(td) / "trimmed_tight.wav"
            _run_ffmpeg(
                ["-i", str(in_wav), "-af", _stage_a_filter(0.18), "-ar", str(SAMPLE_RATE), "-ac", "2", "-c:a", "pcm_s16le", str(trim_wav_tight)]
            )
            tight_sec = _wav_duration(trim_wav_tight)
            if tight_sec > 0.05 and tight_sec < trim_sec:
                trim_wav = trim_wav_tight
                trim_sec = tight_sec
                trim_wpm = expected_words / (trim_sec / 60.0)
                used_max_silence = 0.18
                adaptive_silence_used = True

        # Account for trailing apad=0.14s so realized outWpm lands squarely on target_wpm
        target_total_sec = (expected_words / float(target_wpm)) * 60.0
        target_speech_sec = max(0.15, target_total_sec - PAD_DUR_SEC)
        raw_tempo = trim_sec / target_speech_sec
        tempo = round(max(min_tempo, min(max_tempo, raw_tempo)), 4)

        stage_b = (
            f"atempo={tempo:.4f},"
            "equalizer=f=150:width_type=q:w=1.0:g=1.2,"
            "equalizer=f=280:width_type=q:w=1.2:g=-1.4,"
            "equalizer=f=3200:width_type=q:w=1.2:g=1.6,"
            "alimiter=limit=0.92:attack=5:release=50:level=disabled:latency=1,"
            f"apad=pad_dur={PAD_DUR_SEC:.2f}"
        )
        _run_ffmpeg(
            ["-i", str(trim_wav), "-af", stage_b, "-ar", str(SAMPLE_RATE), "-ac", "2", "-c:a", "pcm_s16le", str(out_wav)]
        )

    out_sec = _wav_duration(out_wav)
    return {
        "ok": True,
        "inSec": round(in_sec, 3),
        "trimSec": round(trim_sec, 3),
        "trimWpm": round(trim_wpm, 1),
        "outSec": round(out_sec, 3),
        "tempo": tempo,
        "outWpm": round(expected_words / (out_sec / 60.0), 1),
        "adaptiveSilenceUsed": adaptive_silence_used,
        "usedMaxSilence": round(used_max_silence, 2),
        "eqApplied": True,
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="Blueprint Earth v10 documentary TTS audio polish.")
    ap.add_argument("input", type=Path)
    ap.add_argument("output", type=Path)
    ap.add_argument("--expected-words", type=int, required=True)
    ap.add_argument("--target-wpm", type=float, default=188.0)
    ap.add_argument("--min-tempo", type=float, default=0.88)
    ap.add_argument("--max-tempo", type=float, default=1.10)
    ap.add_argument("--max-silence", type=float, default=0.25)
    args = ap.parse_args()
    print(
        json.dumps(
            polish_bpe_narration(
                args.input,
                args.output,
                expected_words=args.expected_words,
                target_wpm=args.target_wpm,
                min_tempo=args.min_tempo,
                max_tempo=args.max_tempo,
                max_silence=args.max_silence,
            ),
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
