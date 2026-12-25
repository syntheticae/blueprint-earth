"""Unit tests for Blueprint Earth v9 audit checks, B-roll anti-AI filter & title packaging scorer."""

from __future__ import annotations

import pathlib
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import audit_v82_pacing as audit  # noqa: E402
import broll_fetcher  # noqa: E402
import topic_scout_v2  # noqa: E402


class TestV9AuditAndFilters(unittest.TestCase):
    def test_pixabay_ai_slop_filter(self) -> None:
        self.assertTrue(broll_fetcher.is_pixabay_ai_slop("volcano, lava, ai generated, magma"))
        self.assertTrue(broll_fetcher.is_pixabay_ai_slop("city, midjourney, futuristic"))
        self.assertFalse(broll_fetcher.is_pixabay_ai_slop("iceland, geothermal, steam, power plant"))

    def test_title_packaging_scorer(self) -> None:
        good = topic_scout_v2.score_title_packaging("Why B-2 Bombers Can't Be Parked Outside")
        bad = topic_scout_v2.score_title_packaging(
            "How Supercritical Millimeter-Wave Drilling Works — The Impossible Thermal Physics of Granite"
        )
        self.assertGreater(good["packagingScore"], 85.0)
        self.assertLess(bad["packagingScore"], 40.0)
        self.assertIn("banned_formula_suffix", bad["notes"])
        self.assertEqual(len(topic_scout_v2.suggest_curiosity_titles("Deep Sea Mining Robots")), 3)

    def test_audit_v9_catches_slideshow_subs_reuse_and_passes_compliant_ep15(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep15"
            ep_dir.mkdir()
            final_dir = pathlib.Path(td) / "Final"
            final_dir.mkdir()
            tl = {"episodeCode": "EP15", "fps": 30, "chapters": []}

            # Bad fixture: burned-in sub, 3 KineticMatchCutCard, repeated broll 3x, missing v9 components, missing SRT
            (ep_dir / "Ep15Chapter01.tsx").write_text(
                """
                <KineticMatchCutCard /><KineticMatchCutCard /><KineticMatchCutCard />
                <KineticPhraseSlam /><KineticPhraseSlam />
                render: () => <CinemaMediaPlate videoSrc="media/ep15/broll_01_dup.mp4" />
                render: () => <CinemaMediaPlate videoSrc="media/ep15/broll_01_dup.mp4" />
                render: () => <CinemaMediaPlate videoSrc="media/ep15/broll_01_dup.mp4" />
                <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
                """,
                encoding="utf-8",
            )
            (ep_dir / "Ep15Teaser1Vertical.tsx").write_text(
                """
                // BEAT 01
                <KineticMatchCutCard vertical />
                render: () => <LiveFootageKineticSlam />
                // BEAT 03
                """,
                encoding="utf-8",
            )
            bad_errs, _ = audit.audit_v9_craft(tl, ep_dir, final_dir)
            joined = "\n".join(bad_errs)
            self.assertIn("burned-in <DocumentarySubtitles>", joined)
            self.assertIn("KineticMatchCutCard", joined)
            self.assertIn("broll_01_dup.mp4", joined)
            self.assertIn("SpatialProgressAnchor", joined)
            self.assertIn("Blueprint3D", joined)
            self.assertIn("en.srt", joined)

            # Good fixture: clean 16:9, <=2 match cuts, <=35% phrase slams, >=7 opening cues, all v9 diversity, both SRTs
            (ep_dir / "Ep15Chapter01.tsx").write_text(
                """
                // BEAT 01
                shots={[
                  { render: () => <LiveFootageKineticSlam videoSrc="media/ep15/broll_01_a.mp4" /> },
                  { render: () => <SpatialProgressAnchor /> },
                  { render: () => <Blueprint3DFieldStage mode="wave-interference" /> },
                  { render: () => <PrimarySourceProofCard /> },
                  { render: () => <StudioLightCanvas><VisualMultiplicationStage /></StudioLightCanvas> },
                  { render: () => <CinemaMediaPlate videoSrc="media/ep15/broll_02_b.mp4" /> },
                  { render: () => <KineticPhraseSlam phrase="ONE WATT" /> },
                ]}
                // BEAT 03
                <DocumentarySubtitles words={ch.words} mode="none" />
                """,
                encoding="utf-8",
            )
            (ep_dir / "Ep15Teaser1Vertical.tsx").write_text(
                """
                // BEAT 01
                shots={[
                  { render: () => <LiveFootageKineticSlam /> },
                  { render: () => <VisualMultiplicationStage vertical /> },
                  { render: () => <Blueprint3DCutawayStage vertical /> },
                  { render: () => <CircularMagnifierLoupe /> },
                ]}
                // BEAT 03
                """,
                encoding="utf-8",
            )
            good_short_tsx = """
                // BEAT 01
                shots={[
                  { render: () => <LiveFootageKineticSlam /> },
                  { render: () => <VisualMultiplicationStage vertical /> },
                  { render: () => <Blueprint3DCutawayStage vertical /> },
                  { render: () => <CircularMagnifierLoupe /> },
                ]}
                // BEAT 03
                // BEAT 04
                // seamless loop line back to opening hook
            """
            (ep_dir / "Ep15Short1Vertical.tsx").write_text(good_short_tsx, encoding="utf-8")
            (ep_dir / "Ep15Short2Vertical.tsx").write_text(good_short_tsx, encoding="utf-8")
            (ep_dir / "Ep15ThumbnailV2.tsx").write_text("<BespokeThumbnailV2 />", encoding="utf-8")
            (final_dir / "Ep15_Master_16x9.en.srt").write_text("1\n00:00:00,000 --> 00:00:02,000\nHello world.\n", encoding="utf-8")
            (final_dir / "Ep15_Master_16x9.id.srt").write_text("1\n00:00:00,000 --> 00:00:02,000\nHalo dunia.\n", encoding="utf-8")

            good_errs, stats = audit.audit_v9_craft(tl, ep_dir, final_dir)
            self.assertEqual(good_errs, [], f"Expected 0 errors on compliant Ep15 fixture, got: {good_errs}")
            self.assertTrue(stats["diversity"]["blueprint3DStage"])
            self.assertTrue(stats["diversity"]["bespokeThumbnailV2"])
            self.assertEqual(len(stats["shorts"]), 2)

    def test_audit_v91_shorts_require_two_and_reject_promo_outro_or_bad_duration(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep15"
            ep_dir.mkdir()
            final_dir = pathlib.Path(td) / "Final"
            final_dir.mkdir()
            (final_dir / "Ep15_Master_16x9.en.srt").write_text("1\n00:00:00,000 --> 00:00:02,000\nHi.\n", encoding="utf-8")
            (final_dir / "Ep15_Master_16x9.id.srt").write_text("1\n00:00:00,000 --> 00:00:02,000\nHalo.\n", encoding="utf-8")
            (ep_dir / "Ep15Chapter01.tsx").write_text(
                """
                // BEAT 01
                shots={[
                  { render: () => <LiveFootageKineticSlam videoSrc="media/ep15/broll_01_a.mp4" /> },
                  { render: () => <SpatialProgressAnchor /> },
                  { render: () => <Blueprint3DFieldStage mode="wave-interference" /> },
                  { render: () => <PrimarySourceProofCard /> },
                  { render: () => <StudioLightCanvas><VisualMultiplicationStage /></StudioLightCanvas> },
                  { render: () => <CinemaMediaPlate videoSrc="media/ep15/broll_02_b.mp4" /> },
                  { render: () => <KineticPhraseSlam phrase="ONE WATT" /> },
                ]}
                // BEAT 03
                """,
                encoding="utf-8",
            )
            (ep_dir / "Ep15Teaser1Vertical.tsx").write_text(
                "// BEAT 01\n" + ("render: () => <div />\n" * 4) + "// BEAT 03\n",
                encoding="utf-8",
            )
            (ep_dir / "Ep15Short1Vertical.tsx").write_text(
                "// BEAT 01\n" + ("render: () => <div />\n" * 4) + "// BEAT 03\n// BEAT 04\nWatch the full episode now\n",
                encoding="utf-8",
            )
            tl_bad = {
                "episodeCode": "EP15",
                "fps": 30,
                "chapters": [],
                "shorts": {
                    "short1": {
                        "durationSec": 34.0,
                        "words": [
                            {"word": "First", "startSec": 0.0, "endSec": 0.4},
                            {"word": "Second", "startSec": 0.4, "endSec": 0.8},
                            {"word": "Third", "startSec": 0.8, "endSec": 1.2},
                            {"word": "Subscribe to Blueprint Earth", "startSec": 32.0, "endSec": 34.0},
                        ],
                    }
                },
            }
            errs, _ = audit.audit_v9_craft(tl_bad, ep_dir, final_dir)
            joined = "\n".join(errs)
            self.assertIn("only 1 *Short*Vertical.tsx", joined)
            self.assertIn("dead-stop promo outro", joined)
            self.assertIn("duration out of range", joined)
            self.assertIn("spoken dead-stop promo outro", joined)

    def test_audit_ep17_passes_with_two_shorts_and_no_teaser1(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep17"
            ep_dir.mkdir()
            final_dir = pathlib.Path(td) / "Final"
            final_dir.mkdir()
            (ep_dir / "Ep17Chapter01.tsx").write_text(
                """
                // BEAT 01
                shots={[
                  { render: () => <LiveFootageKineticSlam videoSrc="media/ep17/broll_01_a.mp4" /> },
                  { render: () => <SpatialProgressAnchor /> },
                  { render: () => <Blueprint3DFieldStage mode="wave-interference" /> },
                  { render: () => <PrimarySourceProofCard /> },
                  { render: () => <StudioLightCanvas><VisualMultiplicationStage /></StudioLightCanvas> },
                  { render: () => <CinemaMediaPlate videoSrc="media/ep17/broll_02_b.mp4" /> },
                  { render: () => <KineticPhraseSlam phrase="ONE WATT" /> },
                ]}
                // BEAT 03
                <DocumentarySubtitles words={ch.words} mode="none" />
                """,
                encoding="utf-8",
            )
            good_short = """
                // BEAT 01
                shots={[
                  { render: () => <LiveFootageKineticSlam /> },
                  { render: () => <VisualMultiplicationStage vertical /> },
                  { render: () => <Blueprint3DCutawayStage vertical /> },
                  { render: () => <CircularMagnifierLoupe /> },
                ]}
                // BEAT 03
                // BEAT 04
            """
            (ep_dir / "Ep17Short1Vertical.tsx").write_text(good_short, encoding="utf-8")
            (ep_dir / "Ep17Short2Vertical.tsx").write_text(good_short, encoding="utf-8")
            (ep_dir / "Ep17ThumbnailV2.tsx").write_text("<BespokeThumbnailV2 />", encoding="utf-8")
            (final_dir / "Ep17_Master_16x9.en.srt").write_text("1\n00:00:00,000 --> 00:00:02,000\nHello.\n", encoding="utf-8")
            (final_dir / "Ep17_Master_16x9.id.srt").write_text("1\n00:00:00,000 --> 00:00:02,000\nHalo.\n", encoding="utf-8")

            errs, stats = audit.audit_v9_craft({"episodeCode": "EP17", "fps": 30, "chapters": []}, ep_dir, final_dir)
            self.assertEqual(errs, [], f"Expected 0 errors without Teaser1, got: {errs}")
            self.assertEqual(len(stats["shorts"]), 2)


if __name__ == "__main__":
    unittest.main()
