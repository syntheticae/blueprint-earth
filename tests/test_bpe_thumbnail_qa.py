"""Unit tests for Blueprint Earth v12.2 Direct Nano Banana thumbnail pipeline & QA gate."""

from __future__ import annotations

import pathlib
import sys
import tempfile
import unittest
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import audit_v82_pacing as audit  # noqa: E402
import qa_thumbnail  # noqa: E402


class TestBpeThumbnailQaAndSkill(unittest.TestCase):
    def test_qa_thumbnail_normalizes_and_installs_canonical_bpe_filename(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            td_path = pathlib.Path(td)
            src = td_path / "raw_wide.png"
            # Non-16:9 source image to confirm center crop + LANCZOS 1280x720 normalization
            Image.new("RGB", (1408, 768), (22, 42, 68)).save(src)

            res = qa_thumbnail.run_qa(
                "ep21",
                src,
                label="OptA",
                out_dir=td_path / "qa_out",
                install=True,
                root_dir=td_path,
            )
            self.assertTrue(res["ok"])
            self.assertEqual(res["size"], [1280, 720])
            files = res["files"]
            for key, expected in (("full", (1280, 720)), ("320x180", (320, 180)), ("160x90", (160, 90)), ("safeCheck", (1280, 720))):
                with Image.open(files[key]) as check_im:
                    self.assertEqual(check_im.size, expected)

            installed = td_path / "Final" / "Episode 21" / "Ep21_Thumbnail_A_EditorialCollage.png"
            self.assertTrue(installed.exists())
            with Image.open(installed) as inst_im:
                self.assertEqual(inst_im.size, (1280, 720))

    def test_audit_v9_craft_accepts_direct_nano_banana_thumbnail_without_tsx(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep21"
            ep_dir.mkdir()
            final_dir = pathlib.Path(td) / "Final"
            ep_final = final_dir / "Episode 21"
            ep_final.mkdir(parents=True)

            (ep_dir / "Ep21Chapter01.tsx").write_text(
                """
                // BEAT 01
                shots={[
                  { render: () => <LiveFootageKineticSlam videoSrc="media/ep21/broll_01_a.mp4" /> },
                  { render: () => <SpatialProgressAnchor /> },
                  { render: () => <Blueprint3DFieldStage mode="wave-interference" /> },
                  { render: () => <PrimarySourceProofCard /> },
                  { render: () => <StudioLightCanvas><VisualMultiplicationStage /></StudioLightCanvas> },
                  { render: () => <CinemaMediaPlate videoSrc="media/ep21/broll_02_b.mp4" /> },
                  { render: () => <KineticPhraseSlam phrase="20CM SHELL" /> },
                ]}
                // BEAT 03
                <DocumentarySubtitles words={ch.words} mode="none" />
                """,
                encoding="utf-8",
            )
            good_short = (
                "// BEAT 01\nshots={[\n"
                "  { render: () => <LiveFootageKineticSlam /> },\n"
                "  { render: () => <VisualMultiplicationStage vertical /> },\n"
                "  { render: () => <Blueprint3DCutawayStage vertical /> },\n"
                "  { render: () => <CircularMagnifierLoupe /> },\n"
                "]}\n// BEAT 03\n// BEAT 04\n"
            )
            (ep_dir / "Ep21Short1Vertical.tsx").write_text(good_short, encoding="utf-8")
            (ep_dir / "Ep21Short2Vertical.tsx").write_text(good_short, encoding="utf-8")
            (ep_final / "Ep21_Master_16x9.en.srt").write_text(
                "1\n00:00:00,000 --> 00:00:02,000\nHyperbolic concrete shell.\n",
                encoding="utf-8",
            )
            # Write realistic >= 20 KB PNG (no Ep21ThumbnailA.tsx!)
            im = Image.effect_noise((1280, 720), 64).convert("RGB")
            im.save(ep_final / "Ep21_Thumbnail_A_EditorialCollage.png", format="PNG")

            errs, stats = audit.audit_v9_craft({"episodeCode": "EP21", "fps": 30, "chapters": []}, ep_dir, final_dir)
            self.assertEqual(errs, [], f"Expected 0 errors for Nano Banana EP21, got: {errs}")
            self.assertEqual(stats["diversity"]["thumbnailMode"], "nano-banana")
            self.assertFalse(any("BespokeThumbnailV2" in w for w in stats["warnings"]))

    def test_bpe_thumbnail_art_skill_has_6_families_firewall_and_gate_a(self) -> None:
        skill_path = ROOT / ".agents" / "skills" / "bpe-thumbnail-art" / "SKILL.md"
        self.assertTrue(skill_path.exists(), "Missing .agents/skills/bpe-thumbnail-art/SKILL.md")
        txt = skill_path.read_text(encoding="utf-8")
        for family in (
            "ThermalMaterialReveal",
            "MacroStructuralCutaway",
            "MonumentalScaleContrast",
            "SplitFailureVsSurvival",
            "ExtremeEnvironmentHero",
            "TactileEngineeringArtifact",
        ):
            self.assertIn(family, txt, f"bpe-thumbnail-art missing family {family}")
        for tok in ("Channel Firewall", "Gate A", "qa_thumbnail.py", "Autonomous Round-3 Tiebreaker", "140x44"):
            self.assertIn(tok, txt, f"bpe-thumbnail-art missing token {tok}")


if __name__ == "__main__":
    unittest.main()
