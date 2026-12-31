"""Unit tests for scripts/srt_exporter.py (clean 16:9 broadcast SRT generation)."""

from __future__ import annotations

import pathlib
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import srt_exporter  # noqa: E402


class TestSrtExporter(unittest.TestCase):
    def test_format_srt_timestamp(self) -> None:
        self.assertEqual(srt_exporter.format_srt_timestamp(0.0), "00:00:00,000")
        self.assertEqual(srt_exporter.format_srt_timestamp(65.432), "00:01:05,432")
        self.assertEqual(srt_exporter.format_srt_timestamp(3723.005), "01:02:03,005")

    def test_words_to_srt_cues_non_overlapping_and_wrapped(self) -> None:
        words = [
            {"word": "Engineers", "startSec": 0.1, "endSec": 0.55},
            {"word": "built", "startSec": 0.56, "endSec": 0.85},
            {"word": "an", "startSec": 0.86, "endSec": 0.96},
            {"word": "extraordinary", "startSec": 0.98, "endSec": 1.6},
            {"word": "tunnel", "startSec": 1.62, "endSec": 2.0},
            {"word": "directly", "startSec": 2.02, "endSec": 2.45},
            {"word": "beneath", "startSec": 2.46, "endSec": 2.8},
            {"word": "the", "startSec": 2.81, "endSec": 2.92},
            {"word": "English", "startSec": 2.94, "endSec": 3.35},
            {"word": "Channel.", "startSec": 3.37, "endSec": 3.9},
            {"word": "Then", "startSec": 4.5, "endSec": 4.75},
            {"word": "saltwater", "startSec": 4.76, "endSec": 5.3},
            {"word": "hit.", "startSec": 5.32, "endSec": 5.6},
        ]
        cues = srt_exporter.words_to_srt_cues(words, max_chars_per_line=42, max_lines=2)
        self.assertGreaterEqual(len(cues), 2)
        for i, cue in enumerate(cues):
            lines = cue["text"].splitlines()
            self.assertLessEqual(len(lines), 2)
            for ln in lines:
                self.assertLessEqual(len(ln), 42, f"Line exceeded 42 chars: '{ln}'")
            self.assertGreater(cue["endSec"], cue["startSec"])
            if i > 0:
                self.assertGreaterEqual(cue["startSec"], cues[i - 1]["endSec"])

    def test_multi_chapter_offset_concat_and_render_srt(self) -> None:
        tl = {
            "fps": 30,
            "chapters": [
                {
                    "id": "ch01",
                    "durationSec": 10.0,
                    "words": [
                        {"word": "Chapter", "startSec": 0.2, "endSec": 0.6},
                        {"word": "one.", "startSec": 0.65, "endSec": 1.0},
                    ],
                },
                {
                    "id": "ch02",
                    "durationSec": 12.0,
                    "words": [
                        {"word": "Chapter", "startSec": 0.3, "endSec": 0.7},
                        {"word": "two.", "startSec": 0.72, "endSec": 1.1},
                    ],
                },
            ],
        }
        cues = srt_exporter.build_master_cues_from_timeline(tl)
        self.assertEqual(len(cues), 2)
        self.assertAlmostEqual(cues[0]["startSec"], 0.2, places=2)
        self.assertAlmostEqual(cues[1]["startSec"], 10.3, places=2)

        srt_text = srt_exporter.render_srt(cues)
        self.assertIn("00:00:10,300 -->", srt_text)
        self.assertIn("Chapter two.", srt_text)

        with tempfile.TemporaryDirectory() as td:
            tl_path = pathlib.Path(td) / "ep99_timeline.json"
            out_dir = pathlib.Path(td) / "Final"
            import json

            tl_path.write_text(json.dumps(tl), encoding="utf-8")
            res = srt_exporter.export_episode_srts(tl_path, out_dir, "Ep99", skip_id=True)
            en_file = pathlib.Path(res["enSrtPath"])
            self.assertTrue(en_file.exists())
            self.assertIn("Chapter one.", en_file.read_text(encoding="utf-8"))

    def test_default_export_writes_en_only_without_id_srt(self) -> None:
        tl = {
            "fps": 30,
            "chapters": [
                {
                    "id": "ch01",
                    "durationSec": 6.0,
                    "words": [
                        {"word": "English", "startSec": 0.1, "endSec": 0.5},
                        {"word": "only.", "startSec": 0.55, "endSec": 1.0},
                    ],
                },
            ],
        }
        with tempfile.TemporaryDirectory() as td:
            import json

            tl_path = pathlib.Path(td) / "ep99_timeline.json"
            out_dir = pathlib.Path(td) / "Final"
            tl_path.write_text(json.dumps(tl), encoding="utf-8")
            res = srt_exporter.export_episode_srts(tl_path, out_dir, "Ep99")
            self.assertTrue(pathlib.Path(res["enSrtPath"]).exists())
            self.assertIsNone(res["idSrtPath"])
            self.assertFalse((out_dir / "Ep99_Master_16x9.id.srt").exists())


if __name__ == "__main__":
    unittest.main()
