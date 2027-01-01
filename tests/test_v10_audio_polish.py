"""Tests for Blueprint Earth v10 documentary TTS polish & strict Zubenelgenubi voice lock."""

from __future__ import annotations

import pathlib
import sys
import tempfile
import unittest
import wave
from unittest import mock

import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import bpe_tts_polish  # noqa: E402
import gemini_tts_pool  # noqa: E402


def _write_tone_with_silence(path: pathlib.Path, lead_s: float = 0.6, tone_s: float = 1.0, gap_s: float = 1.2, sr: int = 48000) -> None:
    def _tone(dur_s: float, hz: float = 220.0) -> np.ndarray:
        t = np.arange(int(round(dur_s * sr)), dtype=np.float64) / sr
        sig = 0.35 * np.sin(2.0 * np.pi * hz * t)
        return (np.column_stack((sig, sig)) * 32767.0).astype(np.int16)

    def _sil(dur_s: float) -> np.ndarray:
        return np.zeros((int(round(dur_s * sr)), 2), dtype=np.int16)

    data = np.concatenate([_sil(lead_s), _tone(tone_s), _sil(gap_s), _tone(tone_s), _sil(0.5)], axis=0)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(data.tobytes())


class TestV10AudioPolishAndVoiceLock(unittest.TestCase):
    def test_polish_bpe_narration_bounds_and_wpm(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            in_wav = pathlib.Path(td) / "in.wav"
            out_wav = pathlib.Path(td) / "out.wav"
            _write_tone_with_silence(in_wav)
            res = bpe_tts_polish.polish_bpe_narration(in_wav, out_wav, expected_words=7)
            self.assertTrue(res["ok"])
            self.assertTrue(res["eqApplied"])
            self.assertLess(res["outSec"], res["inSec"])
            self.assertGreaterEqual(res["tempo"], 1.00)
            self.assertLessEqual(res["tempo"], 1.14)
            self.assertGreater(res["outWpm"], 0.0)
            with wave.open(str(out_wav), "rb") as wf:
                self.assertEqual(wf.getframerate(), 48000)
                self.assertEqual(wf.getnchannels(), 2)

    def test_polish_bpe_narration_handles_near_zero_audio_safely(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            in_wav = pathlib.Path(td) / "tiny.wav"
            out_wav = pathlib.Path(td) / "out.wav"
            _write_tone_with_silence(in_wav, lead_s=0.01, tone_s=0.0, gap_s=0.01)
            with self.assertRaises(ValueError):
                bpe_tts_polish.polish_bpe_narration(in_wav, out_wav, expected_words=5)
            with self.assertRaises(ValueError):
                bpe_tts_polish.polish_bpe_narration(in_wav, out_wav, expected_words=0)

    def test_delivery_presets_exclude_measured_documentary_pace(self) -> None:
        presets = gemini_tts_pool.DELIVERY_STYLE_PRESETS
        self.assertEqual(set(presets.keys()), {"hook", "workshop", "tension", "resolve"})
        for key, text in presets.items():
            self.assertNotIn("measured documentary pace", text.lower(), f"{key} must not slow TTS")
        self.assertEqual(gemini_tts_pool.LOCKED_BPE_V10_VOICE, "Zubenelgenubi")
        self.assertEqual(gemini_tts_pool.LOCKED_BPE_V10_MODEL, "gemini-3.8-flash-tts")

    def test_parse_pause_markers_allows_up_to_2_2s(self) -> None:
        pauses = gemini_tts_pool.parse_pause_markers("One two three. [[PAUSE:2.2]] Four five.")
        self.assertEqual(len(pauses), 1)
        self.assertEqual(pauses[0]["durationSec"], 2.2)
        self.assertEqual(pauses[0]["wordIndex"], 3)

    def test_strict_single_voice_disallows_vertex_and_edge_fallback(self) -> None:
        seen_vmodes: list[bool] = []
        seen_voices: list[str] = []

        def fake_synth(api_key: str, text: str, voice: str, style: str, model: str, vertex_mode: bool):
            seen_vmodes.append(bool(vertex_mode))
            seen_voices.append(voice)
            raise RuntimeError("HTTP 429: RESOURCE_EXHAUSTED quota exceeded")

        with tempfile.TemporaryDirectory() as td:
            dst = pathlib.Path(td) / "seg.wav"
            state_box = {"date": gemini_tts_pool._today_pacific(), "exhausted": {}, "calls": {}, "vertex_mode": None}
            with (
                mock.patch.object(gemini_tts_pool, "_load_keys", return_value=["fake_k1", "fake_k2"]),
                mock.patch.object(gemini_tts_pool, "_load_quota_state", return_value=state_box),
                mock.patch.object(gemini_tts_pool, "_update_quota_state", side_effect=lambda fn: (fn(state_box), state_box)[1]),
                mock.patch.object(gemini_tts_pool, "_synthesize_gemini_tts_once", side_effect=fake_synth),
                mock.patch.object(gemini_tts_pool, "_synthesize_edge_tts", side_effect=AssertionError("edge-tts must never run")),
            ):
                with self.assertRaises(gemini_tts_pool.DailyQuotaExhaustedError) as ctx:
                    gemini_tts_pool.synthesize_segment(
                        text="Test sentence for strict Zubenelgenubi lock.",
                        dst_wav=dst,
                        voice="Charon",
                        strict_single_voice=True,
                    )
        self.assertIn("15:00 WIB", str(ctx.exception))
        self.assertTrue(seen_vmodes and all(v is False for v in seen_vmodes))
        self.assertTrue(seen_voices and all(v == "Zubenelgenubi" for v in seen_voices))

    def test_legacy_non_strict_signature_preserved(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            dst = pathlib.Path(td) / "legacy.wav"
            async def fake_edge(text: str, dst_wav: pathlib.Path, **kwargs):
                _write_tone_with_silence(dst_wav, lead_s=0.05, tone_s=0.4, gap_s=0.05)
                return [{"word": "Legacy", "startSec": 0.0, "endSec": 0.3}]

            with (
                mock.patch.object(gemini_tts_pool, "_load_keys", return_value=[]),
                mock.patch.object(gemini_tts_pool, "_synthesize_edge_tts", side_effect=fake_edge),
            ):
                meta = gemini_tts_pool.synthesize_segment(text="Legacy test.", dst_wav=dst, prefer_gemini=False)
        self.assertTrue(meta["engine"].startswith("edge-tts:"))

    def test_rpm_429_backs_off_without_marking_key_exhausted(self) -> None:
        self.assertEqual(
            gemini_tts_pool.classify_rate_limit_error(
                "HTTP 429: quotaId GenerateRequestsPerMinutePerProjectPerModel-FreeTier retryDelay 18s"
            ),
            "rpm",
        )
        self.assertEqual(
            gemini_tts_pool.classify_rate_limit_error(
                "HTTP 429: quotaId GenerateRequestsPerDayPerProjectPerModel-FreeTier"
            ),
            "rpd",
        )
        self.assertEqual(
            gemini_tts_pool.classify_rate_limit_error("HTTP 429: RESOURCE_EXHAUSTED quota exceeded"),
            "rpd",
        )
        self.assertEqual(
            gemini_tts_pool.classify_rate_limit_error("HTTP 503 UNAVAILABLE high demand"),
            "transient",
        )

        attempts: list[str] = []

        def fake_synth(api_key: str, text: str, voice: str, style: str, model: str, vertex_mode: bool):
            attempts.append(api_key)
            if len(attempts) == 1:
                raise RuntimeError(
                    "HTTP 429: RESOURCE_EXHAUSTED quotaId GenerateRequestsPerMinutePerProjectPerModel-FreeTier retryDelay 20s"
                )
            with tempfile.TemporaryDirectory() as td:
                tw = pathlib.Path(td) / "ok.wav"
                _write_tone_with_silence(tw, lead_s=0.05, tone_s=0.4, gap_s=0.05)
                return tw.read_bytes(), "audio/wav"

        with tempfile.TemporaryDirectory() as td:
            dst = pathlib.Path(td) / "rpm_retry.wav"
            state_box = {"date": gemini_tts_pool._today_pacific(), "exhausted": {}, "calls": {}, "vertex_mode": None}
            with (
                mock.patch.object(gemini_tts_pool, "_load_keys", return_value=["fake_k1"]),
                mock.patch.object(gemini_tts_pool, "_load_quota_state", return_value=state_box),
                mock.patch.object(gemini_tts_pool, "_update_quota_state", side_effect=lambda fn: (fn(state_box), state_box)[1]),
                mock.patch.object(gemini_tts_pool, "_synthesize_gemini_tts_once", side_effect=fake_synth),
                mock.patch.object(gemini_tts_pool, "align_words_acoustic", return_value=([{"word": "ok", "startSec": 0.0, "endSec": 0.3}], "weighted", 0.0)),
                mock.patch("time.sleep", return_value=None),
            ):
                meta = gemini_tts_pool.synthesize_segment(
                    text="Retry RPM test.",
                    dst_wav=dst,
                    strict_single_voice=True,
                )
        self.assertEqual(attempts, ["fake_k1", "fake_k1"])
        self.assertEqual(state_box["exhausted"], {})
        self.assertEqual(meta["account"], "acct_1")


if __name__ == "__main__":
    unittest.main()
