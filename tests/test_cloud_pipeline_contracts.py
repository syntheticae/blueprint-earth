"""TDD contract tests for Task 6: sparse-checkout CI, Chromium cache, parallel mastering & multi-artifact puller."""

from __future__ import annotations

import pathlib
import subprocess
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))


class TestCloudPipelineContracts(unittest.TestCase):
    def test_render_workflow_uses_sparse_checkout_chromium_cache_and_parallel_mastering(self) -> None:
        wf = (ROOT / ".github" / "workflows" / "render-episode.yml").read_text(encoding="utf-8")
        # Sparse-checkout must scope media/audio to the target episode plus shared assets
        self.assertIn("sparse-checkout:", wf)
        for required_path in (
            "src",
            "scripts",
            "public/audio/sfx",
            "public/audio/cc0_bank",
            "public/media/film_grain_256.png",
            "public/media/ep01_thumbs/navy_brush_ribbon.png",
            "public/media/ep01_v3/paper_texture_warm.jpg",
            "public/media/brand",
            "public/media/${{ inputs.episode }}",
            "public/audio/${{ inputs.episode }}",
        ):
            self.assertIn(required_path, wf, f"sparse-checkout missing shared/episode path: {required_path}")

        # Legacy ep01-ep03 fallback (when src/episodes/<ep>/entry.ts is absent) must expand sparse-checkout
        self.assertIn("git sparse-checkout add", wf)

        # Episode entry point support + Chromium cache + public-repo least-privilege permissions
        self.assertIn("src/episodes/${{ inputs.episode }}/entry.ts", wf)
        self.assertIn("actions/cache@v6", wf)
        self.assertIn("actions/checkout@v7", wf)
        self.assertIn("permissions:\n  contents: read", wf.replace("\r\n", "\n"))

        # Parallel mastering split into master-16x9 + master-teasers with dedicated chunk prefixes & --x264-preset faster
        self.assertIn("master-16x9:", wf)
        self.assertIn("master-teasers:", wf)
        self.assertIn("chunk-ch-*-${{ github.run_id }}", wf)
        self.assertIn("chunk-ts-*-${{ github.run_id }}", wf)
        self.assertIn("--x264-preset", wf)
        self.assertIn("faster", wf)
        self.assertIn("blueprint-${{ inputs.episode }}-final-16x9-${{ github.run_id }}", wf)
        self.assertIn("blueprint-${{ inputs.episode }}-final-teasers-${{ github.run_id }}", wf)

        # v7.4 Encrypted public-repo relay invariants: preflight gate, AES-256-GCM, 1-day retention, split proofs, chunk cleanup
        self.assertIn("node scripts/preflight-public-repo.js", wf)
        self.assertIn("scripts/artifact-crypto.js", wf)
        self.assertIn("secrets.ARTIFACT_PASSPHRASE", wf)
        self.assertIn("blueprint-${{ inputs.episode }}-proof-16x9-${{ github.run_id }}", wf)
        self.assertIn("blueprint-${{ inputs.episode }}-proof-teasers-${{ github.run_id }}", wf)
        self.assertIn("cleanup-chunks:", wf)
        self.assertNotIn("retention-days: 14", wf)
        self.assertNotIn("retention-days: 3", wf)
        self.assertIn("retention-days: 1", wf)
        self.assertIn('"loudnessLra"', wf)
        self.assertIn('"loudnessLufs"', wf)
        self.assertIn('"loudnessTruePeak"', wf)
        self.assertIn("Short(\\d+)", wf)
        self.assertIn("_Short{m_short.group(1)}_9x16.mp4", wf)
        # v12 master-level continuous BGM checkout & fail-fast --bgm-timeline wiring in both mastering jobs
        self.assertGreaterEqual(wf.count("public/audio/bpe_workshop"), 2, "master-16x9 and master-teasers must check out public/audio/bpe_workshop")
        self.assertGreaterEqual(wf.count("src/data/${{ inputs.episode }}_timeline.json"), 2, "master jobs must check out episode timeline JSON")
        self.assertGreaterEqual(wf.count("--bgm-timeline"), 2, "master-16x9 and master-teasers must wire --bgm-timeline")

    def test_pull_cloud_artifacts_supports_proof_only_and_keep_cloud(self) -> None:
        src = (ROOT / "scripts" / "pull_cloud_artifacts.py").read_text(encoding="utf-8")
        self.assertIn("--proof-only", src)
        self.assertIn("--keep-cloud", src)
        self.assertIn("artifact-crypto.js", src)

    def test_master_v5_singlepass_accepts_x264_preset_flag(self) -> None:
        proc = subprocess.run(
            [sys.executable, str(ROOT / "scripts" / "master_v5_singlepass.py"), "--help"],
            capture_output=True,
            text=True,
            check=True,
        )
        self.assertIn("--x264-preset", proc.stdout)
        src = (ROOT / "scripts" / "master_v5_singlepass.py").read_text(encoding="utf-8")
        self.assertIn('"input_lra"', src)

    def test_pull_cloud_artifacts_matches_split_and_legacy_artifacts(self) -> None:
        import pull_cloud_artifacts

        split_arts = [
            {"id": 101, "name": "shared-bundle-999"},
            {"id": 102, "name": "chunk-Ep04Ch01-999"},
            {"id": 103, "name": "blueprint-ep04-final-16x9-999"},
            {"id": 104, "name": "blueprint-ep04-final-teasers-999"},
        ]
        matched_split = pull_cloud_artifacts.select_matching_artifacts(split_arts, "blueprint-ep04-final-")
        self.assertEqual(
            [a["name"] for a in matched_split],
            ["blueprint-ep04-final-16x9-999", "blueprint-ep04-final-teasers-999"],
        )

        legacy_arts = [
            {"id": 201, "name": "blueprint-ep02-final-50449130901"},
            {"id": 202, "name": "chunk-Ep02Ch01-50449130901"},
        ]
        matched_legacy = pull_cloud_artifacts.select_matching_artifacts(legacy_arts, "blueprint-ep02-final-50449130901")
        self.assertEqual([a["name"] for a in matched_legacy], ["blueprint-ep02-final-50449130901"])


if __name__ == "__main__":
    unittest.main()
