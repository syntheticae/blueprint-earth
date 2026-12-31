import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import prune_archived_episode_media as pruner  # noqa: E402


class TestStartupAndMediaPrune(unittest.TestCase):
    def test_pruner_keeps_latest_shared_and_dispatched_episodes(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            (root / "data").mkdir(parents=True)
            (root / "studio-brain" / "state").mkdir(parents=True)
            reg = {
                "episodes": [
                    {"id": "ep01", "status": "completed"},
                    {"id": "ep02", "status": "completed"},
                    {"id": "ep03", "status": "completed"},
                    {"id": "ep04", "status": "completed"},
                    {"id": "ep05", "status": "in_progress"},
                ]
            }
            (root / "data" / "episode_registry.json").write_text(json.dumps(reg), encoding="utf-8")
            pending = {
                "runs": [
                    {"episode": "ep01", "status": "synced_to_laptop"},
                    {"episode": "ep02", "status": "dispatched"},
                    {"episode": "ep03", "status": "parked"},
                    {"episode": "ep04", "status": "qa_approved"},
                ]
            }
            (root / "studio-brain" / "state" / "pending_runs.json").write_text(json.dumps(pending), encoding="utf-8")

            # Episode folders + critical shared folders that MUST NEVER be pruned
            for rel in (
                "public/audio/ep01/ch01.wav",
                "public/audio/ep02/ch01.mp3",
                "public/audio/ep03/ch01.mp3",
                "public/audio/ep04/ch01.mp3",
                "public/audio/ep05/ch01.mp3",
                "public/audio/bpe_workshop/bgm_bpe_anchor.mp3",
                "public/audio/sfx/hit.wav",
                "public/audio/cc0_bank/track.mp3",
                "public/media/ep01/clip.mp4",
                "public/media/ep02/clip.mp4",
                "public/media/ep03/clip.mp4",
                "public/media/ep04/clip.mp4",
                "public/media/ep05/clip.mp4",
                "public/media/ep01_v3/paper_texture_warm.jpg",
                "public/media/ep01_thumbs/navy_brush_ribbon.png",
                "public/media/brand/logo.png",
            ):
                fp = root / rel
                fp.parent.mkdir(parents=True, exist_ok=True)
                fp.write_bytes(b"x" * 1024)

            plan = pruner.plan_prune(root_dir=root, keep_latest=2)
            # Latest 2 completed = ep03, ep04; ep02 is dispatched (protected); ep05 is in_progress (protected).
            # Only ep01 audio & media should be targeted!
            self.assertEqual(plan["keptEpisodes"], ["ep03", "ep04"])
            self.assertEqual(plan["inFlightProtected"], ["ep02"])
            target_paths = sorted(t["path"] for t in plan["targets"])
            self.assertEqual(target_paths, ["public/audio/ep01", "public/media/ep01"])

            res = pruner.execute_prune(plan)
            self.assertTrue(res["applied"])
            self.assertEqual(res["removedCount"], 2)
            self.assertFalse((root / "public/audio/ep01").exists())
            self.assertFalse((root / "public/media/ep01").exists())
            # All protected & shared folders must remain untouched
            for keep in (
                "public/audio/ep02/ch01.mp3",
                "public/audio/ep03/ch01.mp3",
                "public/audio/ep04/ch01.mp3",
                "public/audio/ep05/ch01.mp3",
                "public/audio/bpe_workshop/bgm_bpe_anchor.mp3",
                "public/audio/sfx/hit.wav",
                "public/audio/cc0_bank/track.mp3",
                "public/media/ep01_v3/paper_texture_warm.jpg",
                "public/media/ep01_thumbs/navy_brush_ribbon.png",
                "public/media/brand/logo.png",
            ):
                self.assertTrue((root / keep).exists(), f"Expected protected asset to survive: {keep}")

    def test_audit_script_craft_supports_json_out_flag(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            out_json = Path(td) / "nested" / "ep34_craft_lint.json"
            tl_path = ROOT / "src" / "data" / "ep34_timeline.json"
            proc = subprocess.run(
                [
                    sys.executable,
                    str(ROOT / "scripts" / "audit_script_craft.py"),
                    "--timeline",
                    str(tl_path),
                    "--warn-only",
                    "--json-out",
                    str(out_json),
                ],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc.returncode, 0, proc.stderr)
            self.assertTrue(out_json.exists(), "--json-out must write output JSON file")
            payload = json.loads(out_json.read_text(encoding="utf-8"))
            self.assertIn("pass", payload)
            self.assertIn("report", payload)

    def test_startup_hygiene_contracts(self) -> None:
        gitignore_lines = [ln.strip() for ln in (ROOT / ".gitignore").read_text(encoding="utf-8").splitlines()]
        self.assertIn("studio-brain", gitignore_lines, ".gitignore must ignore studio-brain without trailing slash so symlinks are ignored")
        self.assertNotIn("studio-brain/", gitignore_lines)

        env_json = json.loads((ROOT / ".agents" / "environment.json").read_text(encoding="utf-8"))
        self.assertIn("bootstrap_remote_env.sh", env_json.get("install", ""))

        boot_src = (ROOT / "scripts" / "bootstrap_remote_env.sh").read_text(encoding="utf-8")
        self.assertIn("DEBIAN_FRONTEND=noninteractive", boot_src)
        self.assertIn("${pkg}t64", boot_src)
        self.assertIn("blueprint-earth-brain", boot_src)


if __name__ == "__main__":
    unittest.main()
