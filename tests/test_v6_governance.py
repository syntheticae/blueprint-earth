"""Governance, budget, and contract tests for Blueprint Earth v6 /learn updates."""

from __future__ import annotations

import ast
import json
import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent

EXPECTED_ARCHETYPES = [
    "LiveFootageKineticSlam",
    "MacroPortalZoom",
    "TelemetryCountdownHook",
    "SplitCompareReveal",
    "BlueprintUnfoldStage",
]


class TestV6Governance(unittest.TestCase):
    def test_episode_registry_schema_and_archetypes(self) -> None:
        reg_path = ROOT / "data" / "episode_registry.json"
        self.assertTrue(reg_path.exists(), "data/episode_registry.json must exist")
        data = json.loads(reg_path.read_text(encoding="utf-8"))
        self.assertEqual(data["schemaVersion"], 1)
        self.assertEqual(data["openingArchetypes"], EXPECTED_ARCHETYPES)
        ep_ids = [ep["id"] for ep in data["episodes"]]
        self.assertEqual(ep_ids[:3], ["ep01", "ep02", "ep03"])
        for ep in data["episodes"]:
            self.assertIn("openingArchetype", ep)
            self.assertIn("signatureTechniques", ep)
            self.assertEqual(ep["status"], "completed")

        # Validate non-consecutive archetype rule for v6+ episodes
        v6_eps = [ep for ep in data["episodes"] if ep.get("pipelineVersion", "").startswith("v6")]
        for prev, curr in zip(v6_eps, v6_eps[1:]):
            self.assertNotEqual(
                prev["openingArchetype"],
                curr["openingArchetype"],
                f"Consecutive v6 episodes {prev['id']} and {curr['id']} must not repeat openingArchetype",
            )

    def test_agents_md_v6_rules_and_size_budget(self) -> None:
        agents_path = ROOT / "AGENTS.md"
        raw = agents_path.read_bytes()
        self.assertLess(len(raw), 24000, f"AGENTS.md exceeds 24 KB limit ({len(raw)} bytes)")
        text = raw.decode("utf-8")
        self.assertIn("Zero Cream-Opening Law", text)
        self.assertIn("PIXABAY_API_KEY", text)
        self.assertIn("Unsplash", text)
        self.assertIn("MechanismSimKit", text)
        self.assertIn("topic_scout_v2.py", text)

    def test_skill_md_condensed_with_progressive_disclosure(self) -> None:
        skill_path = ROOT / ".agents" / "skills" / "blueprint-earth-pipeline" / "SKILL.md"
        evo_path = ROOT / ".agents" / "skills" / "blueprint-earth-pipeline" / "references" / "evolution-log.md"
        self.assertTrue(evo_path.exists(), "references/evolution-log.md must exist for progressive disclosure")

        skill_bytes = skill_path.read_bytes()
        self.assertLessEqual(
            len(skill_bytes),
            12500,
            f"SKILL.md should be condensed <= 12.5 KB (got {len(skill_bytes)} bytes)",
        )
        skill_text = skill_bytes.decode("utf-8")
        self.assertIn("references/evolution-log.md", skill_text)
        self.assertIn("broll_fetcher.py", skill_text)
        self.assertIn("topic_scout_v2.py", skill_text)
        self.assertIn("autoBeatTimeline.ts", skill_text)

        evo_text = evo_path.read_text(encoding="utf-8")
        for marker in ("Ep01", "Ep02", "Ep03", "Continuous Evolution Log"):
            self.assertIn(marker, evo_text)

    def test_produce_batch_v6_syntax_and_critic_rubric(self) -> None:
        wf_path = ROOT / "workflows" / "produce_batch.py"
        src = wf_path.read_text(encoding="utf-8")
        compile(src, str(wf_path), "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
        for token in (
            "broll_manifest.json",
            "openingArchetype",
            "episode_registry.json",
            "entry.ts",
            "MechanismSimKit",
            "cream",
            "assigned_archetype",
        ):
            self.assertIn(token, src, f"produce_batch.py missing required v6 requirement: {token}")

    def test_v7_single_episode_workflow_and_public_repo_zero_leak_hygiene(self) -> None:
        wf_ep = ROOT / "workflows" / "produce_episode.py"
        self.assertTrue(wf_ep.exists(), "workflows/produce_episode.py must exist")
        src = wf_ep.read_text(encoding="utf-8")
        compile(src, str(wf_ep), "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
        for token in ("evolution-log.md", "min_critic_score", "seamlessLoop", "90", "entry.ts", "MechanismSimKit"):
            self.assertIn(token, src, f"produce_episode.py missing v7 requirement: {token}")

        # Public-repo zero-leak guard across active governance, workflows & scripts (regex patterns — zero literal private IDs)
        import re

        forbidden_patterns = (
            ("google_sheet_url", re.compile(r"docs\.google\.com/spreadsheets/d/[A-Za-z0-9_-]{20,}")),
            ("google_api_key", re.compile(r"AIza[0-9A-Za-z_-]{35}")),
            ("github_token", re.compile(r"(ghp_|gho_|github_pat_)[0-9A-Za-z_]{20,}")),
            ("vps_ssh_alias", re.compile(r"blueprint\-vps")),
            ("vps_srv_dir", re.compile(r"/srv/[a-z0-9_-]+-worker")),
        )
        for rel in (
            "AGENTS.md",
            ".agents/skills/blueprint-earth-pipeline/SKILL.md",
            ".agents/skills/blueprint-earth-pipeline/references/evolution-log.md",
            "workflows/produce_episode.py",
            "workflows/produce_batch.py",
            "scripts/topic_scout_v2.py",
            "scripts/artifact-crypto.js",
            "scripts/sync-to-laptop.js",
            "scripts/sync-sheet-episode.js",
            "scripts/next-remote-prompt.js",
            "BlueprintEarth_Sync.bat",
            ".github/workflows/render-episode.yml",
        ):
            txt = (ROOT / rel).read_text(encoding="utf-8")
            for label, rx in forbidden_patterns:
                self.assertIsNone(rx.search(txt), f"Public-repo leak ({label}) detected in {rel}")


if __name__ == "__main__":
    unittest.main()
