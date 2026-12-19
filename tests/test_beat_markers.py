"""TDD tests for v6 [[BEAT:role]] marker parsing and beat frame alignment in gemini_tts_pool.py."""

from __future__ import annotations

import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))


class TestBeatMarkers(unittest.TestCase):
    def test_parse_beat_markers_strips_tokens_without_leakage(self) -> None:
        import gemini_tts_pool

        raw = (
            "[[BEAT:paradox]] Ninety-nine percent of data runs underwater. "
            "[[BEAT:naive_fail]] Satellites cannot carry that volume. "
            "[[BEAT:mechanism]] Light pulses race down glass hair."
        )
        clean, markers = gemini_tts_pool.parse_beat_markers(raw)
        self.assertNotIn("[[BEAT", clean)
        self.assertNotIn("]]", clean)
        self.assertEqual(
            [m["role"] for m in markers],
            ["paradox", "naive_fail", "mechanism"],
        )
        self.assertEqual(markers[0]["wordIndex"], 0)
        self.assertEqual(markers[1]["wordIndex"], 6)
        self.assertEqual(markers[2]["wordIndex"], 11)

    def test_build_beats_from_words_exact_bounds_and_min_length(self) -> None:
        import gemini_tts_pool

        raw = (
            "[[BEAT:paradox]] One two three four five six seven eight. "
            "[[BEAT:mechanism]] Nine ten eleven twelve thirteen fourteen fifteen. "
            "[[BEAT:bridge]] Sixteen."
        )
        clean, markers = gemini_tts_pool.parse_beat_markers(raw)
        words = gemini_tts_pool._weighted_word_timestamps(clean, total_dur_sec=12.0)
        beats = gemini_tts_pool.build_beats_from_words(
            words=words,
            markers=markers,
            total_frames=360,
            fps=30,
            min_beat_frames=45,
        )
        self.assertEqual(len(beats), 3)
        self.assertEqual(beats[0]["startFrame"], 0)
        self.assertEqual(beats[-1]["endFrame"], 360)
        for prev, curr in zip(beats, beats[1:]):
            self.assertEqual(prev["endFrame"], curr["startFrame"])
        for b in beats:
            self.assertGreaterEqual(b["durationFrames"], 45)
            self.assertEqual(b["durationFrames"], b["endFrame"] - b["startFrame"])


if __name__ == "__main__":
    unittest.main()
