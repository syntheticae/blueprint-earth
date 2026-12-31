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

    def test_v125_natural_hardware_hookscore_and_ep35_forced_your_closer_guards(self) -> None:
        import importlib.util

        hs_spec = importlib.util.spec_from_file_location(
            "bpe_hookscore",
            ROOT / ".agents" / "skills" / "blueprint-earth-pipeline" / "scripts" / "hookscore.py",
        )
        hs_mod = importlib.util.module_from_spec(hs_spec)
        hs_spec.loader.exec_module(hs_mod)

        # 1. Third-person physical engineering hook passes >= 72 STRONG without forced "your"
        nat_hook = "A 30-ton fighter jet hits full afterburner on a 90-meter deck, yet still plunges into the sea without one hidden burst."
        parts, verdict, _, _ = hs_mod.score(nat_hook)
        self.assertGreaterEqual(parts["ADDRESS"], 62)
        self.assertGreaterEqual(verdict, 72, f"Expected natural hardware hook >= 72 STRONG, got {verdict} ({parts})")

        # 2. "actually" gives zero curiosity boost (and lowers specificity); "before" does not boost curiosity
        base_line = "A 30-ton fighter jet rolls down a 90-meter steel deck."
        act_line = "A 30-ton fighter jet actually rolls down a 90-meter steel deck."
        bef_line = "A 30-ton fighter jet stalls on a 90-meter steel deck before launch."
        self.assertEqual(hs_mod.curiosity(base_line), hs_mod.curiosity(act_line))
        self.assertLess(hs_mod.specificity(act_line), hs_mod.specificity(base_line))
        self.assertEqual(hs_mod.curiosity(base_line), hs_mod.curiosity(bef_line))

        # 3. EP35+ flags forced "your twin afterburners" and "next time you watch" closer cliché; EP34 is warn-only
        spec35 = _make_clean_ep19_spec()
        spec35["episode"] = "ep35"
        spec35["pipelineVersion"] = "v12.5"
        spec35["chapters"][0]["segments"][0]["text"] = (
            "Why can't your twin afterburners lift a 30-ton fighter jet off a 90-meter deck without one hidden burst? "
            + " ".join(["Steel cables absorb brutal kinetic load quickly."] * 5)
        )
        spec35["chapters"][5]["segments"][0]["text"] = (
            "Next time you watch a fighter launch off a carrier, listen for the steam release valve."
        )
        spec35["shorts"][0]["text"] = spec35["shorts"][0]["text"].replace(
            "[[PAUSE:0.55]]", "[[PAUSE:0.55]] [[PAUSE:0.55]]", 1
        )
        spec35["shorts"][1]["text"] = spec35["shorts"][1]["text"].replace(
            "If you pour solid concrete", "Pour solid concrete", 1
        ).replace("[[PAUSE:0.55]]", "[[PAUSE:0.55]] [[PAUSE:0.55]]", 1)

        errs35, _, rep35 = sc.audit_script_craft(spec35, strict=True, min_hook_score=60)
        joined35 = "\n".join(errs35)
        self.assertIn("unnatural hardware possessive", joined35)
        self.assertIn("closing cliché", joined35)
        self.assertTrue(rep35["v125Strict"])

        spec34 = dict(spec35, episode="ep34", pipelineVersion="v12.4")
        errs34, warns34, _ = sc.audit_script_craft(spec34, strict=True, min_hook_score=60)
        self.assertFalse(any("unnatural hardware possessive" in e for e in errs34), errs34)
        self.assertTrue(any("unnatural hardware possessive" in w for w in warns34), warns34)

    def test_v126_shorts_30_38s_opener_pointer_and_mid_open_loop(self) -> None:
        spec36 = _make_clean_ep19_spec()
        spec36["episode"] = "ep36"
        spec36["pipelineVersion"] = "v12.6"
        # Ensure ch06 has no closer cliché and shorts have crisp 90-115w + <=11w opener + 2 micro-pauses
        spec36["shorts"][0]["text"] = (
            "[[BEAT:hook]] Why doesn't a 600-meter steel tower bolt into rock? "
            "[[PAUSE:0.55]] You picture giant steel anchors bolted deep into bedrock, yet rigid foundations crack under storm torque. "
            "Engineers leave steel pins free to pivot instead of locking them down flat against wind gusts. "
            "Think of a broom balanced on your palm: controlled movement cancels the snap before steel plates fatigue. "
            "[[PAUSE:0.55]] That loose bottom carries crushing weight safely through brutal hurricanes every winter, "
            "and the hidden roof counterweight gets even weirder in the full breakdown linked right below."
        )
        spec36["shorts"][1]["text"] = (
            "[[BEAT:hook]] Why does rigid concrete crack first during earthquakes? "
            "[[PAUSE:0.55]] You stack massive weight onto stiff pillars, yet sideways bedrock shear tears rebar apart within seconds. "
            "Three hundred laminated rubber pads bend smoothly instead of fighting the shaking ground beneath your feet. "
            "Lead cores inside absorb energy like giant shock springs while utility pipes flex safely on tracks. "
            "[[PAUSE:0.55]] Even hospital operating rooms stay steady while streets outside buckle sideways, "
            "proving how one loose floor keeps power and lights on when rigid towers snap—"
        )
        errs_ok, _, rep_ok = sc.audit_script_craft(spec36, strict=True, min_hook_score=40)
        self.assertTrue(rep_ok["v126Strict"])
        self.assertTrue(rep_ok["shorts"]["short1"]["hasRelatedPointer"])
        self.assertFalse(any("v12.6" in e for e in errs_ok), errs_ok)

        # Sluggish >14w Short opener + >125w Short must FAIL v12.6
        spec36_bad = _make_clean_ep19_spec()
        spec36_bad["episode"] = "ep36"
        spec36_bad["pipelineVersion"] = "v12.6"
        spec36_bad["shorts"][0]["text"] = (
            "[[BEAT:hook]] Whenever engineers try to build a very tall steel tower on soft ground in windstorms it breaks. "
            "[[PAUSE:0.55]] [[PAUSE:0.55]] " + " ".join(["Steel carries heavy vertical wind load fast."] * 22)
        )
        errs_bad, _, _ = sc.audit_script_craft(spec36_bad, strict=True, min_hook_score=40)
        joined = "\n".join(errs_bad)
        self.assertIn("v12.6 30-38s Short cap", joined)
        self.assertIn("v12.6 0-2s anti-swipe cap", joined)


if __name__ == "__main__":
    unittest.main()
