import math
import tempfile
import unittest
import wave
from pathlib import Path

import numpy as np
from PIL import Image

import scripts.audit_v82_pacing as audit
import scripts.broll_fetcher as bf
import scripts.gemini_tts_pool as gtp


def _write_synthetic_speech_wav(path: Path, segments_sec: list[tuple[float, float]], total_sec: float, sr: int = 16000) -> None:
    n_samples = int(total_sec * sr)
    t = np.arange(n_samples, dtype=np.float32) / sr
    sig = np.zeros(n_samples, dtype=np.float32)
    for s0, s1 in segments_sec:
        i0 = max(0, int(s0 * sr))
        i1 = min(n_samples, int(s1 * sr))
        sig[i0:i1] = 0.55 * np.sin(2.0 * math.pi * 220.0 * t[i0:i1])
    pcm = np.clip(sig * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


class TestV82AcousticAndPacing(unittest.TestCase):
    def test_align_script_to_asr_words_preserves_verbatim_tokens_and_monotonic_times(self) -> None:
        script = "Six hundred kilometers per hour, hovering ten centimeters above steel."
        asr = [
            ("Six", 0.12, 0.34),
            ("hundred", 0.35, 0.72),
            ("kilometers", 0.74, 1.32),
            ("per", 1.34, 1.50),
            ("hour", 1.52, 1.88),
            # intentional dramatic pause 1.88 -> 2.45
            ("hovering", 2.45, 2.90),
            ("10", 2.92, 3.15),  # ASR numeral vs verbatim "ten"
            ("centimeters", 3.18, 3.80),
            ("above", 3.82, 4.10),
            ("steel", 4.12, 4.55),
        ]
        aligned = gtp._align_script_to_asr_words(script, asr, 4.80)
        self.assertEqual([w["word"] for w in aligned], script.split())
        # Verify acoustic jump across pause is faithfully preserved (not smeared evenly!)
        self.assertAlmostEqual(aligned[5]["startSec"], 2.45, places=2)
        # Verify unmatched token "ten" was interpolated cleanly between "hovering" (2.90) and "centimeters" (3.18)
        self.assertGreaterEqual(aligned[6]["startSec"], 2.89)
        self.assertLessEqual(aligned[6]["endSec"], 3.19)
        for i in range(1, len(aligned)):
            self.assertGreaterEqual(aligned[i]["startSec"], aligned[i - 1]["startSec"])

    def test_vad_silence_gap_and_speech_island_alignment(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            wav_p = Path(td) / "speech.wav"
            # Two active speech islands separated by a 1.1s pause
            _write_synthetic_speech_wav(wav_p, [(0.2, 2.0), (3.1, 5.2)], total_sec=5.5)
            vad = gtp.measure_audio_silence_gaps(wav_p)
            self.assertEqual(len(vad["speechIslands"]), 2)
            self.assertAlmostEqual(vad["maxInternalSilenceSec"], 1.1, delta=0.1)

            words = gtp._vad_acoustic_word_timestamps(wav_p, "First phrase here. Second phrase after pause.", 5.5)
            self.assertEqual(len(words), 7)
            # First word begins around 0.2s (not 0.0s), last ends around 5.2s
            self.assertAlmostEqual(words[0]["startSec"], 0.2, delta=0.08)
            self.assertAlmostEqual(words[-1]["endSec"], 5.2, delta=0.08)

    def test_broll_grade_presets_daylight_balanced_moody(self) -> None:
        self.assertIn("daylight", bf.GRADE_PRESETS)
        self.assertIn("balanced", bf.GRADE_PRESETS)
        self.assertIn("moody", bf.GRADE_PRESETS)
        self.assertIn("saturation=0.90", bf.GRADE_PRESETS["balanced"])
        self.assertIn("saturation=0.96", bf.GRADE_PRESETS["daylight"])

    def test_audit_timeline_sync_rejects_weighted_and_long_silence(self) -> None:
        bad_tl = {
            "fps": 30,
            "chapters": [
                {
                    "id": "ch01",
                    "alignmentEngine": "weighted",
                    "maxInternalSilenceSec": 2.4,
                    "words": [{"word": "Hi", "startSec": 0.1, "endSec": 0.3}],
                }
            ],
            "teasers": {},
        }
        errs = audit.audit_timeline_sync(bad_tl)
        self.assertEqual(len(errs), 2)

        good_tl = {
            "fps": 30,
            "chapters": [
                {
                    "id": "ch01",
                    "alignmentEngine": "faster-whisper",
                    "maxInternalSilenceSec": 0.72,
                    "words": [
                        {"word": "Zero", "startSec": 0.12, "endSec": 0.40},
                        {"word": "contact.", "startSec": 0.42, "endSec": 0.90},
                    ],
                }
            ],
            "teasers": {},
        }
        self.assertEqual(audit.audit_timeline_sync(good_tl), [])

    def test_audit_still_brightness_flags_murky_and_passes_daylight(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            d_dark = Path(td) / "dark"
            d_dark.mkdir()
            for i in range(4):
                Image.fromarray(np.full((64, 64, 3), 30, dtype=np.uint8)).save(d_dark / f"ch0{i+1}_b01.jpg")
            errs_dark, stats_dark = audit.audit_still_brightness(d_dark, min_avg_luma=65.0)
            self.assertGreaterEqual(len(errs_dark), 1)
            self.assertLess(stats_dark["avgMeanLuma"], 40.0)

            d_bright = Path(td) / "bright"
            d_bright.mkdir()
            for i in range(4):
                Image.fromarray(np.full((64, 64, 3), 110, dtype=np.uint8)).save(d_bright / f"ch0{i+1}_b01.jpg")
            errs_bright, stats_bright = audit.audit_still_brightness(d_bright, min_avg_luma=65.0)
            self.assertEqual(errs_bright, [])
            self.assertGreater(stats_bright["avgMeanLuma"], 100.0)


if __name__ == "__main__":
    unittest.main()
