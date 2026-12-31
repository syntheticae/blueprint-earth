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
        self.assertFalse(broll_fetcher.is_wikimedia_license_allowed("Not public domain"))
        self.assertFalse(broll_fetcher.is_wikimedia_license_allowed("Non-public domain archival"))
        self.assertFalse(broll_fetcher.is_wikimedia_license_allowed("CC BY-SA 4.0"))
        self.assertFalse(broll_fetcher.is_wikimedia_license_allowed("CC BY-NC-ND 3.0"))

    def test_raw_cache_path_changes_when_url_changes_and_preserves_ext(self) -> None:
        import broll_fetcher

        p1 = broll_fetcher.build_raw_cache_path(
            pathlib.Path("/tmp/raw"), 1, "broll_01.mp4", "https://example.com/a.mp4"
        )
        p2 = broll_fetcher.build_raw_cache_path(
            pathlib.Path("/tmp/raw"), 1, "broll_01.mp4", "https://example.com/b.webm"
        )
        self.assertNotEqual(p1, p2)
        self.assertEqual(p2.suffix, ".webm")

    def test_download_file_aborts_on_oversized_content_length(self) -> None:
        import broll_fetcher

        class FakeResp:
            headers = {"Content-Length": str(500 * 1024 * 1024)}
            def __enter__(self): return self
            def __exit__(self, *a): return False
            def read(self, n): return b""

        with tempfile.TemporaryDirectory() as td:
            dst = pathlib.Path(td) / "big.mp4"
            with mock.patch("urllib.request.urlopen", return_value=FakeResp()):
                with self.assertRaises(ValueError):
                    broll_fetcher._download_file("https://example.com/huge.mp4", dst, max_bytes=50 * 1024 * 1024)
            self.assertFalse(dst.exists())

    def test_run_trim_mode_atomic_on_budget_failure_leaves_no_orphans(self) -> None:
        import broll_fetcher

        with tempfile.TemporaryDirectory() as td:
            td_path = pathlib.Path(td)
            sel_path = td_path / "sel.json"
            sel_path.write_text(json.dumps([
                {"id": "c1", "outName": "broll_01.mp4", "videoUrl": "https://example.com/v1.mp4", "source": "pixabay"}
            ]), encoding="utf-8")

            def fake_dl(url, dst, timeout=90, max_bytes=None):
                dst.parent.mkdir(parents=True, exist_ok=True)
                dst.write_bytes(b"raw")
                return dst

            def fake_trim(src, dst, start_sec=0.0, duration_sec=4.5, vertical=False, crf=23, seamless_loop=False, slow_mo=1.0, crop_x=0.5, grade="balanced", auto_cropdetect=True):
                dst.parent.mkdir(parents=True, exist_ok=True)
                dst.write_bytes(b"\0" * (2 * 1024 * 1024))
                return {"file": dst.name, "startSec": start_sec, "durationSec": duration_sec, "vertical": vertical, "slowMo": slow_mo, "cropX": crop_x, "grade": grade, "sizeBytes": dst.stat().st_size}

            with mock.patch.object(broll_fetcher, "ROOT_DIR", td_path), \
                 mock.patch.object(broll_fetcher, "_download_file", side_effect=fake_dl), \
                 mock.patch.object(broll_fetcher, "trim_and_grade_clip", side_effect=fake_trim):
                with self.assertRaises(ValueError):
                    broll_fetcher.run_trim_mode("ep99", sel_path, max_mb=0.5)
                media_dir = td_path / "public" / "media" / "ep99"
                leftover = list(media_dir.glob("broll_*.mp4")) if media_dir.exists() else []
                self.assertEqual(leftover, [], "Failed budget trim must NOT leave orphan broll_*.mp4 files in media_dir")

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
            self.assertIn("strobeFlashes", meta)
            self.assertIn("maxLumaJump", meta)
            self.assertEqual(meta["slowMo"], 1.0)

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
            self.assertEqual(video_streams[0]["width"], 1920, "16:9 B-roll must output crisp Full HD 1920x1080")
            self.assertEqual(video_streams[0]["height"], 1080, "16:9 B-roll must output crisp Full HD 1920x1080")
            dur = float(probe["format"]["duration"])
            self.assertGreaterEqual(dur, 2.8)
            self.assertLessEqual(dur, 3.2)

    def test_seamless_loop_and_secret_redaction(self) -> None:
        import broll_fetcher

        redacted = broll_fetcher._redact_secrets(
            "HTTP 429 on https://pixabay.com/api/videos/?key=12345-abcdef9999&q=jet",
            {"PIXABAY_API_KEY": "12345-abcdef9999"},
        )
        self.assertNotIn("12345-abcdef9999", redacted)
        self.assertIn("***REDACTED***", redacted)

        with tempfile.TemporaryDirectory() as td:
            src = pathlib.Path(td) / "src_loop.mp4"
            dst = pathlib.Path(td) / "dst_loop.mp4"
            subprocess.run(
                [
                    "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                    "-f", "lavfi", "-i", "testsrc2=size=1280x720:rate=30:duration=5",
                    "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p",
                    str(src),
                ],
                check=True,
            )
            meta = broll_fetcher.trim_and_grade_clip(
                src=src,
                dst=dst,
                start_sec=0.0,
                duration_sec=3.0,
                vertical=False,
                seamless_loop=True,
                loop_fade_sec=0.5,
                slow_mo=0.75,
                crop_x=0.35,
            )
            self.assertTrue(meta["seamlessLoop"])
            self.assertEqual(meta["slowMo"], 0.75)
            self.assertEqual(meta["cropX"], 0.35)
            self.assertTrue(dst.exists())
            dur = broll_fetcher._probe_video_duration(dst)
            self.assertIsNotNone(dur)
            assert dur is not None
            self.assertGreaterEqual(dur, 2.85)
            self.assertLessEqual(dur, 3.15)

    def test_hd_source_selection_and_rejects_sd_clips(self) -> None:
        import broll_fetcher

        def fake_pixabay_json(url: str, headers: dict | None = None, timeout: int = 20) -> dict:
            return {
                "hits": [
                    {
                        "id": 101,
                        "tags": "blurry sd clip",
                        "duration": 10,
                        "pageURL": "https://pixabay.com/videos/id-101/",
                        "videos": {
                            "large": {"url": "https://cdn.example/sd.mp4", "width": 640, "height": 360, "thumbnail": ""},
                        },
                    },
                    {
                        "id": 202,
                        "tags": "crisp 4k skyscraper",
                        "duration": 12,
                        "pageURL": "https://pixabay.com/videos/id-202/",
                        "videos": {
                            "medium": {"url": "https://cdn.example/med_720.mp4", "width": 1280, "height": 720, "thumbnail": ""},
                            "large": {"url": "https://cdn.example/full_hd.mp4", "width": 1920, "height": 1080, "thumbnail": ""},
                        },
                    },
                ]
            }

        with mock.patch.object(broll_fetcher, "_fetch_json", side_effect=fake_pixabay_json):
            hits = broll_fetcher._search_pixabay("skyscraper", limit=4, api_key="test-key")
        self.assertEqual(len(hits), 1, "SD 640x360 clip must be rejected")
        self.assertEqual(hits[0]["videoUrl"], "https://cdn.example/full_hd.mp4", "Pixabay must pick large 1080p+ over medium 720p")
        self.assertEqual(hits[0]["width"], 1920)
        self.assertEqual(hits[0]["height"], 1080)

        with tempfile.TemporaryDirectory() as td:
            sd_src = pathlib.Path(td) / "sd_input.mp4"
            dst = pathlib.Path(td) / "out.mp4"
            subprocess.run(
                [
                    "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                    "-f", "lavfi", "-i", "testsrc2=size=640x360:rate=30:duration=3",
                    "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p",
                    str(sd_src),
                ],
                check=True,
            )
            with self.assertRaises(ValueError):
                broll_fetcher.trim_and_grade_clip(src=sd_src, dst=dst, vertical=False, strict_hd=True)

    def test_run_trim_mode_per_clip_max_clip_mb_guard(self) -> None:
        import broll_fetcher

        with tempfile.TemporaryDirectory() as td:
            td_path = pathlib.Path(td)
            sel_path = td_path / "sel.json"
            sel_path.write_text(json.dumps([
                {"id": "c1", "outName": "broll_01.mp4", "videoUrl": "https://example.com/normal.mp4", "source": "pixabay"},
                {"id": "c2", "outName": "broll_02.mp4", "videoUrl": "https://example.com/heavy4k.mp4", "source": "pixabay"},
            ]), encoding="utf-8")

            recorded_calls: list[tuple[str, int]] = []

            def fake_dl(url, dst, timeout=90, max_bytes=None):
                dst.parent.mkdir(parents=True, exist_ok=True)
                dst.write_bytes(b"raw")
                return dst

            def fake_trim(src, dst, start_sec=0.0, duration_sec=4.5, vertical=False, crf=18, seamless_loop=False, slow_mo=1.0, crop_x=0.5, grade="balanced", auto_cropdetect=True):
                recorded_calls.append((dst.name, crf))
                dst.parent.mkdir(parents=True, exist_ok=True)
                # broll_02 exceeds 6.5 MB at CRF 18, drops to 4.0 MB at CRF 20; broll_01 stays 3.0 MB at CRF 18
                if dst.name == "broll_02.mp4" and crf <= 18:
                    size_bytes = 8 * 1024 * 1024
                elif dst.name == "broll_02.mp4":
                    size_bytes = 4 * 1024 * 1024
                else:
                    size_bytes = 3 * 1024 * 1024
                dst.write_bytes(b"\0" * size_bytes)
                return {
                    "file": dst.name,
                    "startSec": start_sec,
                    "durationSec": duration_sec,
                    "vertical": vertical,
                    "slowMo": slow_mo,
                    "cropX": crop_x,
                    "grade": grade,
                    "crf": crf,
                    "sizeBytes": size_bytes,
                }

            with mock.patch.object(broll_fetcher, "ROOT_DIR", td_path), \
                 mock.patch.object(broll_fetcher, "_download_file", side_effect=fake_dl), \
                 mock.patch.object(broll_fetcher, "trim_and_grade_clip", side_effect=fake_trim):
                manifest_path = broll_fetcher.run_trim_mode("ep98", sel_path, max_mb=45.0, max_clip_mb=6.5)

            self.assertTrue(manifest_path.exists())
            # Sibling broll_01 must stay untouched at CRF 18; only oversized broll_02 retries at CRF 20
            self.assertEqual(recorded_calls, [
                ("broll_01.mp4", 18),
                ("broll_02.mp4", 18),
                ("broll_02.mp4", 20),
            ])


if __name__ == "__main__":
    unittest.main()
