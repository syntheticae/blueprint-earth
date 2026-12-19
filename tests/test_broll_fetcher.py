"""TDD unit tests for scripts/broll_fetcher.py (100% free commercial video B-roll fetcher)."""

from __future__ import annotations

import json
import pathlib
import subprocess
import sys
import tempfile
import unittest
from unittest import mock

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))


class TestBrollFetcher(unittest.TestCase):
    def test_search_falls_back_when_tier_fails_and_excludes_unsplash(self) -> None:
        import broll_fetcher

        def fake_fetch_json(url: str, headers: dict | None = None, timeout: int = 20) -> dict:
            if "unsplash" in url.lower():
                raise AssertionError("Unsplash MUST NEVER be queried for video B-roll")
            if "pixabay.com" in url:
                raise RuntimeError("HTTP 429 Too Many Requests")
            if "images-api.nasa.gov" in url:
                return {
                    "collection": {
                        "items": [
                            {
                                "data": [
                                    {
                                        "nasa_id": "NASA-OCEAN-001",
                                        "title": "Deep Ocean Currents Visualization",
                                        "media_type": "video",
                                    }
                                ],
                                "href": "https://images-assets.nasa.gov/video/NASA-OCEAN-001/collection.json",
                                "links": [
                                    {
                                        "rel": "preview",
                                        "href": "https://images-assets.nasa.gov/video/NASA-OCEAN-001/thumb.jpg",
                                    }
                                ],
                            }
                        ]
                    }
                }
            if "collection.json" in url:
                return [
                    "https://images-assets.nasa.gov/video/NASA-OCEAN-001/NASA-OCEAN-001~orig.mp4",
                    "https://images-assets.nasa.gov/video/NASA-OCEAN-001/NASA-OCEAN-001~preview.mp4",
                ]
            if "commons.wikimedia.org" in url:
                return {"query": {"pages": {}}}
            if "archive.org" in url:
                return {"response": {"docs": []}}
            return {}

        with mock.patch.object(broll_fetcher, "_fetch_json", side_effect=fake_fetch_json):
            results = broll_fetcher.search_all_sources(
                query="ocean currents",
                limit=3,
                env={"PIXABAY_API_KEY": "dummy-key"},
            )

        self.assertGreaterEqual(len(results), 1)
        self.assertEqual(results[0]["source"], "nasa")
        self.assertEqual(results[0]["license"], "Public Domain (NASA)")
        self.assertTrue(results[0]["videoUrl"].endswith(".mp4"))

    def test_wikimedia_filters_non_public_domain(self) -> None:
        import broll_fetcher

        self.assertTrue(broll_fetcher.is_wikimedia_license_allowed("Public domain"))
        self.assertTrue(broll_fetcher.is_wikimedia_license_allowed("CC0 1.0 Universal"))
        self.assertFalse(broll_fetcher.is_wikimedia_license_allowed("CC BY-SA 4.0"))
        self.assertFalse(broll_fetcher.is_wikimedia_license_allowed("CC BY-NC-ND 3.0"))

    def test_enforce_episode_budget_rejects_oversize(self) -> None:
        import broll_fetcher

        with tempfile.TemporaryDirectory() as td:
            p1 = pathlib.Path(td) / "broll_1.mp4"
            p2 = pathlib.Path(td) / "broll_2.mp4"
            p1.write_bytes(b"\0" * (10 * 1024 * 1024))
            p2.write_bytes(b"\0" * (9 * 1024 * 1024))
            with self.assertRaises(ValueError) as ctx:
                broll_fetcher.enforce_episode_budget([p1, p2], max_mb=18.0)
            self.assertIn("18.0", str(ctx.exception))

    def test_trim_and_grade_clip_produces_muted_30fps_cfr(self) -> None:
        import broll_fetcher

        with tempfile.TemporaryDirectory() as td:
            src = pathlib.Path(td) / "synthetic_raw.mp4"
            dst = pathlib.Path(td) / "broll_test.mp4"
            subprocess.run(
                [
                    "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                    "-f", "lavfi", "-i", "testsrc2=size=1280x720:rate=25:duration=4",
                    "-f", "lavfi", "-i", "sine=frequency=440:duration=4",
                    "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p",
                    "-c:a", "aac", "-shortest", str(src),
                ],
                check=True,
            )

            meta = broll_fetcher.trim_and_grade_clip(
                src=src,
                dst=dst,
                start_sec=0.5,
                duration_sec=3.0,
                vertical=False,
            )
            self.assertTrue(dst.exists())
            self.assertGreater(meta["sizeBytes"], 1000)

            probe = json.loads(
                subprocess.check_output(
                    [
                        "ffprobe", "-v", "error", "-show_streams", "-show_format",
                        "-of", "json", str(dst),
                    ],
                    text=True,
                )
            )
            audio_streams = [s for s in probe["streams"] if s["codec_type"] == "audio"]
            video_streams = [s for s in probe["streams"] if s["codec_type"] == "video"]
            self.assertEqual(len(audio_streams), 0, "B-roll clips must be strictly muted (-an)")
            self.assertEqual(len(video_streams), 1)
            self.assertEqual(video_streams[0]["r_frame_rate"], "30/1")
            self.assertEqual(video_streams[0]["pix_fmt"], "yuv420p")
            dur = float(probe["format"]["duration"])
            self.assertGreaterEqual(dur, 2.8)
            self.assertLessEqual(dur, 3.2)


if __name__ == "__main__":
    unittest.main()
