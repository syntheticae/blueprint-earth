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

    def test_parse_beat_markers_handles_case_and_whitespace_variants(self) -> None:
        import gemini_tts_pool

        raw = "Hello [[BEAT: naive_fail]] world [[beat:test_two]] end."
        clean, markers = gemini_tts_pool.parse_beat_markers(raw)
        self.assertEqual(clean, "Hello world end.")
        self.assertEqual([m["role"] for m in markers], ["naive_fail", "test_two"])
        self.assertEqual([m["wordIndex"] for m in markers], [1, 2])

    def test_parse_beat_markers_rejects_malformed_residual_token(self) -> None:
        import gemini_tts_pool

        with self.assertRaises(ValueError):
            gemini_tts_pool.parse_beat_markers("Broken [[BEAT: bad role name!]] text.")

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

    def test_quota_summary_and_locked_state_update(self) -> None:
        import tempfile
        from unittest import mock
        import gemini_tts_pool

        with tempfile.TemporaryDirectory() as td:
            tmp_out = pathlib.Path(td)
            with (
                mock.patch.object(gemini_tts_pool, "OUT_DIR", tmp_out),
                mock.patch.object(gemini_tts_pool, "QUOTA_STATE_PATH", tmp_out / "tts_quota_state.json"),
                mock.patch.object(gemini_tts_pool, "QUOTA_LOCK_PATH", tmp_out / "tts_quota_state.lock"),
                mock.patch.object(gemini_tts_pool, "_load_keys", return_value=["k1", "k2", "k3", "k4"]),
            ):
                gemini_tts_pool._update_quota_state(lambda st: st["calls"].__setitem__("acct_1", 3))
                summary = gemini_tts_pool.get_quota_summary(rpd_per_key=10, calls_per_episode=15)
                self.assertEqual(summary["totalKeys"], 4)
                self.assertEqual(summary["totalUsedToday"], 3)
                self.assertEqual(summary["estimatedRemainingPrimaryCalls"], 37)
                self.assertEqual(summary["estimatedRemainingPrimaryEpisodes"], 2)

    def test_pause_markers_and_v8_sub_beats(self) -> None:
        import gemini_tts_pool

        raw = (
            "[[BEAT:paradox]] Inside a jet engine core, fire burns past melting point. "
            "[[PAUSE:0.85]] Yet solid nickel blades spin safely for twenty thousand hours, "
            "pulling eighteen metric tons of relentless load across every single flight."
        )
        clean, markers = gemini_tts_pool.parse_beat_markers(raw)
        pauses = gemini_tts_pool.parse_pause_markers(raw)
        self.assertNotIn("[[PAUSE", clean)
        self.assertNotIn("[[BEAT", clean)
        self.assertEqual(len(pauses), 1)
        self.assertEqual(pauses[0]["durationSec"], 0.85)
        self.assertEqual(pauses[0]["wordIndex"], 10)

        words = gemini_tts_pool._weighted_word_timestamps(clean, total_dur_sec=18.0)
        beats = gemini_tts_pool.build_beats_from_words(words=words, markers=markers, total_frames=540, fps=30)
        self.assertEqual(len(beats), 1)
        subs = beats[0].get("subBeats", [])
        self.assertGreaterEqual(len(subs), 4, "18s beat must auto-slice into >=4 v8 subBeats")
        self.assertEqual(sum(s["durationFrames"] for s in subs), 540)


if __name__ == "__main__":
    unittest.main()
