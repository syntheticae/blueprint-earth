"""Unit tests for Blueprint Earth v9 CC0 audio license guard & dynamic LRA breathing engine."""

from __future__ import annotations

import pathlib
import subprocess
import sys
import tempfile
import unittest
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import audio_cc0_fetcher  # noqa: E402
import sound_design_engine  # noqa: E402


class TestAudioCc0AndLra(unittest.TestCase):
    def test_cc0_or_pd_license_filter(self) -> None:
        self.assertTrue(audio_cc0_fetcher.is_cc0_or_pd_license("CC0 1.0 Universal"))
        self.assertTrue(audio_cc0_fetcher.is_cc0_or_pd_license("Public domain"))
        self.assertTrue(audio_cc0_fetcher.is_cc0_or_pd_license("PD-USGov"))
        self.assertFalse(audio_cc0_fetcher.is_cc0_or_pd_license("CC-BY-NC-4.0"))
        self.assertFalse(audio_cc0_fetcher.is_cc0_or_pd_license("Not public domain"))
        self.assertFalse(audio_cc0_fetcher.is_cc0_or_pd_license("All rights reserved"))
        self.assertFalse(audio_cc0_fetcher.is_cc0_or_pd_license(""))

    def test_dynamic_bgm_with_pause_windows_achieves_wider_lra(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            out_wav = pathlib.Path(td) / "v9_breathing_bgm.wav"
            sound_design_engine.build_chapter_ambient_bgm(
                out_wav,
                duration_sec=32.0,
                root_hz=55.0,
                seed=909,
                tension=0.80,
                beat_boundaries_sec=[5.0, 12.0, 20.0, 26.0],
                pause_windows_sec=[(8.5, 10.2), (17.5, 19.6)],
                dynamic_breath=True,
            )
            self.assertTrue(out_wav.exists())
            proc = subprocess.run(
                ["ffmpeg", "-hide_banner", "-i", str(out_wav), "-af", "ebur128=framelog=quiet", "-f", "null", "-"],
                capture_output=True,
                text=True,
                check=True,
            )
            m = re.findall(r"LRA:\s*([0-9]+(?:\.[0-9]+)?)\s*LU", proc.stderr or "")
            self.assertTrue(m, f"Could not parse LRA from ffmpeg stderr: {proc.stderr[-400:]}")
            lra = float(m[-1])
            self.assertGreaterEqual(lra, 3.4, f"Expected breathing v9 BGM LRA >= 3.4 LU, got {lra} LU")


if __name__ == "__main__":
    unittest.main()
