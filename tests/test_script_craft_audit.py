"""Tests for Blueprint Earth v11.3 pre-TTS script craft & anti-slop auditor."""

from __future__ import annotations

import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import audit_script_craft as sc  # noqa: E402


def _make_clean_ep19_spec() -> dict:
    ch_texts = [
        "If you brace this 400-ton concrete lock gate, you'll crack the steel wall before you stop the flood, yet why did draining the pit save it?",
        "Step onto the spillway apron and you'll feel the concrete vibrate under your boots. Engineers couldn't patch that crack with thicker steel.",
        "When you shut a floodgate too fast, moving water slams the steel wall like a freight train. That shockwave splits bolts in milliseconds.",
        "You might guess a deeper trench solves the surge. In fact, a curved concrete baffle flips the flow back against itself.",
        "Look at the pressure gauge when you open the bypass valve. Two side jets collide head-on and burn off sixty percent of the energy.",
        "Walk past the dam after a monsoon and you'll hear only a steady hum. The water itself cancels its own destructive punch.",
    ]
    sh1 = (
        "If you drop a steel gate into a 10,000-ton flood, you'll snap the hinges in two seconds, so how do dams stop the surge without steel? "
        "Water carries mass like a moving freight train, so blocking it dead triggers a violent pressure spike. "
        "Instead of fighting that force with thicker bolts, dam engineers carve curved concrete chutes under the spillway. "
        "[[PAUSE:0.55]] The falling jet curls upward, smashes into the next wave, and burns off sixty percent of its punch in foam. "
        "That hydraulic jump protects the riverbed for decades, and once you see water fight itself, you realize why."
    )
    sh2 = (
        "If you pour solid concrete 200 meters thick, your dam cracks itself apart before it cools, so how did Hoover Dam survive without splitting? "
        "Cement releases intense heat as it cures, and a solid block takes a full century to cool naturally. "
        "[[PAUSE:0.55]] At Hoover Dam, crews ran nine hundred kilometers of ice-water pipes right inside the wet concrete. "
        "Every chilled steel coil pulled heat out in months instead of decades, shrinking the giant blocks tightly together. "
        "Then workers pumped grout into the gaps to lock the whole canyon wall solid. That internal freezer explains why."
    )
    return {
        "episode": "ep19",
        "chapters": [
            {"id": f"ch0{i}", "segments": [{"id": f"ch0{i}_s1", "text": txt}]}
            for i, txt in enumerate(ch_texts, start=1)
        ],
        "shorts": [
            {"id": "short1", "text": sh1},
            {"id": "short2", "text": sh2},
        ],
    }


class TestScriptCraftAudit(unittest.TestCase):
    def test_clean_ep19_script_passes_strict_craft_gate(self) -> None:
        spec = _make_clean_ep19_spec()
        errs, warns, report = sc.audit_script_craft(spec, strict=True, min_hook_score=60)
        self.assertEqual(errs, [], f"Expected clean script to pass, got errors: {errs}")
        self.assertEqual(report["ingRiderCount"], 0)
        self.assertEqual(report["stagedRunupCount"], 0)
        self.assertEqual(report["aiBuzzwords"], {})
        self.assertIn("-->", report["shorts"]["short1"]["loopSeam"])

    def test_catches_ing_riders_staged_runups_buzzwords_cliches_missing_you_and_overstuffed_shorts(self) -> None:
        bad_ch = (
            "The bridge sits above the bay, letting wind bend steel, locking tension into bolts, "
            "creating vibration, triggering resonance, pushing stress higher. "
            "Here's the hidden catch. The scariest part? Here's why. "
            "This pivotal tapestry underscores a crucial testament. "
            "Every single bolt snapped like dry chalk. Every single cable snapped like dry chalk."
        )
        bad_short = (
            "Engineers built a bridge in 1990 with 400 tons, 50 cables, 12 towers, 90 bolts, "
            "300 meters, 45 degrees, 15 liters, 80 tons, 900 tons. "
            + " ".join(["Steel carries heavy load cleanly."] * 35)
        )
        spec = {
            "episode": "ep19",
            "chapters": [{"id": f"ch0{i}", "segments": [{"id": f"ch0{i}_s1", "text": bad_ch}]} for i in range(1, 7)],
            "shorts": [{"id": "short1", "text": bad_short}, {"id": "short2", "text": bad_short}],
        }
        errs, _, report = sc.audit_script_craft(spec, strict=True)
        joined = "\n".join(errs)
        self.assertIn("participle-rider", joined)
        self.assertIn("staged run-ups", joined)
        self.assertIn("buzzwords", joined)
        self.assertIn("Recycled dramatic cliché", joined)
        self.assertIn("Direct 'you' engagement missing", joined)
        self.assertIn("number tokens", joined)
        self.assertIn("spoken words >", joined)
        self.assertGreaterEqual(report["ingRiderCount"], 5)


if __name__ == "__main__":
    unittest.main()
