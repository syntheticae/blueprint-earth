"""Unit tests for Blueprint Earth v8 dynamic multi-section BGM & 6 tactile micro-SFX."""

from __future__ import annotations

import pathlib
import sys
import tempfile
import unittest
import wave

import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))


class TestSoundDesignV8(unittest.TestCase):
    def test_v8_micro_sfx_library_generated_and_valid_pcm(self) -> None:
        sfx_dir = ROOT / "public" / "audio" / "sfx"
        expected = [
            "micro_tick.wav",
            "micro_pop.wav",
            "paper_snap.wav",
            "metal_clank.wav",
            "sub_drop.wav",
            "short_riser.wav",
        ]
        for fname in expected:
            p = sfx_dir / fname
            self.assertTrue(p.exists(), f"Missing v8 micro-SFX file: {p}")
            with wave.open(str(p), "rb") as wf:
                self.assertEqual(wf.getnchannels(), 2)
                self.assertEqual(wf.getframerate(), 48000)
                self.assertGreater(wf.getnframes(), 1000)

    def test_v8_multi_section_bgm_has_dynamic_pre_climax_contrast(self) -> None:
        import sound_design_engine

        with tempfile.TemporaryDirectory() as td:
            out_wav = pathlib.Path(td) / "v8_bgm.wav"
            sound_design_engine.build_chapter_ambient_bgm(
                out_wav,
                duration_sec=24.0,
                root_hz=55.0,
                seed=808,
                tension=0.75,
                beat_boundaries_sec=[4.5, 9.5, 15.0, 20.0],
            )
            self.assertTrue(out_wav.exists())
            with wave.open(str(out_wav), "rb") as wf:
                self.assertEqual(wf.getnchannels(), 2)
                self.assertEqual(wf.getframerate(), 48000)
                raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float64)
            samples = raw.reshape(-1, 2).mean(axis=1)
            n = len(samples)
            # Pre-climax dip (55-61%) should have lower RMS than climax surge (65-85%)
            dip_rms = float(np.sqrt(np.mean(samples[int(n * 0.55) : int(n * 0.61)] ** 2)))
            surge_rms = float(np.sqrt(np.mean(samples[int(n * 0.65) : int(n * 0.85)] ** 2)))
            self.assertGreater(surge_rms, dip_rms * 1.15, f"Expected climax surge ({surge_rms:.1f}) > pre-climax dip ({dip_rms:.1f})")


if __name__ == "__main__":
    unittest.main()
