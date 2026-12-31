"""TDD tests for scripts/topic_scout_v2.py (live YouTube outliers + Google Trends + Reddit market scout)."""

from __future__ import annotations

import json
import pathlib
import sys
import tempfile
import unittest
from unittest import mock

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))


SAMPLE_YT_ATOM = """<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns:yt="http://www.youtube.com/xml/schemas/2015"
      xmlns:media="http://search.yahoo.com/mrss/"
      xmlns="http://www.w3.org/2005/Atom">
  <title>Real Engineering</title>
  <entry>
    <yt:videoId>vid001</yt:videoId>
    <title>How Undersea Internet Cables Survive 8km Deep</title>
    <link rel="alternate" href="https://www.youtube.com/watch?v=vid001"/>
    <published>2026-12-15T12:00:00+00:00</published>
    <media:group>
      <media:community>
        <media:statistics views="420000"/>
      </media:community>
    </media:group>
  </entry>
  <entry>
    <yt:videoId>vid002</yt:videoId>
    <title>How Nuclear Data Centers Power Frontier AI Clusters</title>
    <link rel="alternate" href="https://www.youtube.com/watch?v=vid002"/>
    <published>2026-12-17T12:00:00+00:00</published>
    <media:group>
      <media:community>
        <media:statistics views="1850000"/>
      </media:community>
    </media:group>
  </entry>
  <entry>
    <yt:videoId>vid003</yt:videoId>
    <title>The Insane Engineering of Deep-Sea Mining Robots</title>
    <link rel="alternate" href="https://www.youtube.com/watch?v=vid003"/>
    <published>2026-12-10T12:00:00+00:00</published>
    <media:group>
      <media:community>
        <media:statistics views="950000"/>
      </media:community>
    </media:group>
  </entry>
</feed>
"""


class TestTopicScoutV2(unittest.TestCase):
    def test_score_candidate_weights(self) -> None:
        import topic_scout_v2

        score = topic_scout_v2.score_candidate(
            market_velocity=90.0,
            rpm_tier=80.0,
            visual_physics=70.0,
        )
        # 0.40 * 90 + 0.30 * 80 + 0.30 * 70 = 36 + 24 + 21 = 81.0
        self.assertAlmostEqual(score, 81.0, places=2)

    def test_partial_network_failure_survives_and_excludes_completed(self) -> None:
        import topic_scout_v2

        def fake_fetch_text(url: str, timeout: int = 15) -> str:
            if "youtube.com/feeds/videos.xml" in url:
                return SAMPLE_YT_ATOM
            if "trends.google.com" in url:
                raise TimeoutError("Google Trends timeout")
            if "reddit.com" in url:
                raise RuntimeError("HTTP 429 Too Many Requests")
            raise RuntimeError(f"Unexpected URL: {url}")

        with tempfile.TemporaryDirectory() as td:
            reg_path = pathlib.Path(td) / "fixture_registry.json"
            reg_path.write_text(
                json.dumps({
                    "schemaVersion": 1,
                    "openingArchetypes": [
                        "LiveFootageKineticSlam",
                        "MacroPortalZoom",
                        "TelemetryCountdownHook",
                        "SplitCompareReveal",
                        "BlueprintUnfoldStage",
                    ],
                    "episodes": [
                        {"id": "ep01", "title": "How Undersea Internet Cables Survive 8km Below the Ocean", "status": "completed", "openingArchetype": "LegacyColdOpen"},
                        {"id": "ep02", "title": "How the Panama Canal Lifts 100,000-Ton Ships Over Mountains Without Pumps", "status": "completed", "openingArchetype": "LegacyColdOpen"},
                        {"id": "ep03", "title": "Why the World's Most Important Machine Is Made by Only One Company (ASML EUV)", "status": "completed", "openingArchetype": "LegacyColdOpen"},
                    ],
                }),
                encoding="utf-8",
            )
            out_path = pathlib.Path(td) / "topic_queue.json"
            with mock.patch.object(topic_scout_v2, "_fetch_text", side_effect=fake_fetch_text):
                payload = topic_scout_v2.run_scout(
                    registry_path=reg_path,
                    out_path=out_path,
                    channels=[{"name": "Real Engineering", "channelId": "UCR1IuLEqb6UEA_zQ81kwXfg"}],
                )

            self.assertTrue(out_path.exists())
            saved = json.loads(out_path.read_text(encoding="utf-8"))
            for key in ("updatedUtc", "completedEpisodes", "curatedBacklog", "rankedCandidates", "liveFeeds"):
                self.assertIn(key, saved)
            self.assertIn("ep01", saved["completedEpisodes"])
            self.assertIn("ep02", saved["completedEpisodes"])
            self.assertIn("ep03", saved["completedEpisodes"])

            titles = [c["title"].lower() for c in saved["rankedCandidates"]]
            self.assertGreaterEqual(len(titles), 2)
            # Must filter out Ep01 already-covered undersea cables topic!
            self.assertFalse(any("undersea internet cables" in t for t in titles))
            self.assertTrue(any("nuclear data centers" in t for t in titles))
            # Higher-velocity Nuclear AI cluster should outrank slower older video
            self.assertIn("nuclear data centers", titles[0])

            # Verify live registry (which now includes Ep08 Nuclear AI Data Centers) excludes vid002 too
            live_out = pathlib.Path(td) / "live_topic_queue.json"
            with mock.patch.object(topic_scout_v2, "_fetch_text", side_effect=fake_fetch_text):
                topic_scout_v2.run_scout(
                    registry_path=ROOT / "data" / "episode_registry.json",
                    out_path=live_out,
                    channels=[{"name": "Real Engineering", "channelId": "UCR1IuLEqb6UEA_zQ81kwXfg"}],
                )
            live_titles = [c["title"].lower() for c in json.loads(live_out.read_text(encoding="utf-8"))["rankedCandidates"]]
            self.assertFalse(any("nuclear data centers" in t for t in live_titles))
            self.assertTrue(any("deep-sea mining robots" in t for t in live_titles))

    def test_opening_archetype_never_repeats_latest_completed(self) -> None:
        import topic_scout_v2

        with tempfile.TemporaryDirectory() as td:
            reg_path = pathlib.Path(td) / "reg.json"
            reg_path.write_text(
                json.dumps({
                    "schemaVersion": 1,
                    "openingArchetypes": [
                        "LiveFootageKineticSlam",
                        "MacroPortalZoom",
                        "TelemetryCountdownHook",
                        "SplitCompareReveal",
                        "BlueprintUnfoldStage",
                    ],
                    "episodes": [
                        {
                            "id": "ep04",
                            "title": "Sample Completed Ep04",
                            "status": "completed",
                            "openingArchetype": "LiveFootageKineticSlam",
                        }
                    ],
                }),
                encoding="utf-8",
            )
            out_path = pathlib.Path(td) / "topic_queue.json"
            with mock.patch.object(topic_scout_v2, "_fetch_text", return_value=SAMPLE_YT_ATOM):
                payload = topic_scout_v2.run_scout(
                    registry_path=reg_path,
                    out_path=out_path,
                    channels=[{"name": "Real Engineering", "channelId": "UCR1IuLEqb6UEA_zQ81kwXfg"}],
                )
            top = payload["rankedCandidates"][0]
            self.assertNotEqual(top["suggestedOpeningArchetype"], "LiveFootageKineticSlam")

    def test_word_boundary_keywords_and_entity_dedup(self) -> None:
        import topic_scout_v2

        # "Main", "Daily", "Claim" must NOT match "ai"; "Damage" must NOT match "dam"
        rpm_noise, vis_noise = topic_scout_v2._estimate_rpm_and_visual("Main Street Daily Claim After Storm Damage")
        self.assertEqual(rpm_noise, 58.0)
        self.assertEqual(vis_noise, 55.0)

        # Must detect completed ASML, Panama Canal, Stealth & Fusion topics even with varied phrasing
        completed = [
            "How the Panama Canal Lifts 100,000-Ton Ships Over Mountains Without Pumps",
            "Why the World's Most Important Machine Is Made by Only One Company (ASML EUV)",
            "How Stealth Bombers Hide From Radar — The Impossible Physics of Invisibility",
            "How Pulsed Magnetic Fusion Crushes Plasma to 100 Million Degrees in Nanoseconds",
        ]
        self.assertTrue(topic_scout_v2._is_already_covered("How ASML Makes the Most Advanced Chip Machines", completed))
        self.assertTrue(topic_scout_v2._is_already_covered("Inside the 5 Billion Expansion of the Panama Canal Locks", completed))
        self.assertTrue(topic_scout_v2._is_already_covered("Stealth is so much weirder than I thought...", completed))
        self.assertTrue(topic_scout_v2._is_already_covered("A New Way to Achieve Nuclear Fusion: Pacific Fusion", completed))

    def test_total_feed_outage_preserves_prior_queue_and_ignores_draft_last_archetype(self) -> None:
        import topic_scout_v2

        with tempfile.TemporaryDirectory() as td:
            reg_path = pathlib.Path(td) / "reg.json"
            reg_path.write_text(json.dumps({
                "schemaVersion": 1,
                "openingArchetypes": ["LiveFootageKineticSlam", "MacroPortalZoom"],
                "episodes": [
                    {"id": "ep04", "title": "Done", "status": "completed", "openingArchetype": "LiveFootageKineticSlam"},
                    {"id": "ep05", "title": "Draft", "status": "draft", "openingArchetype": "MacroPortalZoom"},
                ],
            }), encoding="utf-8")
            out_path = pathlib.Path(td) / "topic_queue.json"
            prior = {"rankedCandidates": [{"title": "Preserved Prior Topic", "totalScore": 85.0}]}
            out_path.write_text(json.dumps(prior), encoding="utf-8")

            with mock.patch.object(topic_scout_v2, "_fetch_text", side_effect=TimeoutError("all offline")):
                payload = topic_scout_v2.run_scout(registry_path=reg_path, out_path=out_path, channels=[{"name": "X", "channelId": "UC1"}])
            self.assertEqual(payload["lastOpeningArchetype"], "LiveFootageKineticSlam")
            self.assertEqual(payload["rankedCandidates"][0]["title"], "Preserved Prior Topic")

    def test_curated_slate_ep20_to_ep39_passes_title_dedup_and_streak_checks(self) -> None:
        import importlib.util
        import re
        import topic_scout_v2

        slate_path = ROOT / "data" / "curated_slate.json"
        self.assertTrue(slate_path.exists(), "data/curated_slate.json must exist")
        slate = json.loads(slate_path.read_text(encoding="utf-8"))
        self.assertEqual(slate["schemaVersion"], 1)
        self.assertEqual(slate["channel"], "Blueprint Earth")
        queue = slate["queue"]
        self.assertEqual([e["episode"] for e in queue], [f"ep{n:02d}" for n in range(20, 40)])

        title_script = ROOT / ".agents" / "skills" / "blueprint-earth-pipeline" / "scripts" / "title.py"
        spec = importlib.util.spec_from_file_location("bpe_title_linter", str(title_script))
        self.assertIsNotNone(spec)
        self.assertIsNotNone(spec.loader)
        title_mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(title_mod)

        reg = json.loads((ROOT / "data" / "episode_registry.json").read_text(encoding="utf-8"))
        completed_eps = [ep for ep in reg["episodes"] if ep.get("status") == "completed"]

        wh_streak = 0
        max_wh_streak = 0
        for entry in queue:
            for field in ("episode", "mode", "domain", "title", "thumbnailHook", "primarySourceHint", "visualArtifact", "simConcept", "targetScore"):
                self.assertIn(field, entry, f"{entry.get('episode')} missing {field}")
            self.assertEqual(entry["mode"], "curated")
            self.assertLessEqual(len(entry["title"]), 58, f"{entry['episode']} title exceeds 58 chars")
            chk = title_mod.check(entry["title"], entry["thumbnailHook"])
            ep_num = int(re.sub(r"\D+", "", str(entry["episode"])) or "0")
            min_score = 95 if ep_num >= 36 else 74
            self.assertGreaterEqual(chk["score"], min_score, f"{entry['episode']} title.py score {chk['score']} < {min_score}: {chk['issues']}")
            self.assertFalse(any(k == "duplicate" for k, _ in chk["issues"]), f"{entry['episode']} repeats words in thumbnail")
            other_completed_titles = [ep["title"] for ep in completed_eps if ep.get("id") != entry["episode"]]
            self.assertFalse(
                topic_scout_v2._is_already_covered(entry["title"], other_completed_titles),
                f"{entry['episode']} overlaps another completed episode: {entry['title']}",
            )
            if re.match(r"^(why|how)\b", entry["title"].strip(), re.I):
                wh_streak += 1
            else:
                wh_streak = 0
            max_wh_streak = max(max_wh_streak, wh_streak)
        self.assertLessEqual(max_wh_streak, 2, f"Consecutive Why/How streak {max_wh_streak} exceeds 2")

    def test_run_scout_emits_curated_assignment_even_when_feeds_offline(self) -> None:
        import re
        import topic_scout_v2

        reg = json.loads((ROOT / "data" / "episode_registry.json").read_text(encoding="utf-8"))
        slate = json.loads((ROOT / "data" / "curated_slate.json").read_text(encoding="utf-8"))
        max_done = max(
            int(re.sub(r"\D+", "", str(ep.get("id", "0"))) or "0")
            for ep in reg.get("episodes", [])
            if ep.get("status") == "completed"
        )
        expected_next = f"ep{max_done + 1:02d}"
        expected_slate = next((e for e in slate.get("queue", []) if e.get("episode") == expected_next), None)

        with tempfile.TemporaryDirectory() as td:
            out_path = pathlib.Path(td) / "topic_queue.json"
            with mock.patch.object(topic_scout_v2, "_fetch_text", side_effect=TimeoutError("all offline")):
                payload = topic_scout_v2.run_scout(
                    registry_path=ROOT / "data" / "episode_registry.json",
                    out_path=out_path,
                    channels=[{"name": "X", "channelId": "UC1"}],
                    slate_path=ROOT / "data" / "curated_slate.json",
                )
            self.assertEqual(payload["nextEpisodeId"], expected_next)
            assigned = payload.get("curatedAssignment")
            if expected_slate is not None:
                self.assertIsNotNone(assigned)
                self.assertEqual(assigned["episode"], expected_next)
                self.assertEqual(assigned["title"], expected_slate["title"])
                self.assertGreaterEqual(assigned["packagingScore"], 95)

            # Backward compatibility when slate_path is omitted
            out_no_slate = pathlib.Path(td) / "topic_queue_no_slate.json"
            with mock.patch.object(topic_scout_v2, "_fetch_text", side_effect=TimeoutError("all offline")):
                payload_no_slate = topic_scout_v2.run_scout(
                    registry_path=ROOT / "data" / "episode_registry.json",
                    out_path=out_no_slate,
                    channels=[{"name": "X", "channelId": "UC1"}],
                )
            self.assertIn("rankedCandidates", payload_no_slate)
            self.assertIsNone(payload_no_slate.get("curatedAssignment"))


if __name__ == "__main__":
    unittest.main()
