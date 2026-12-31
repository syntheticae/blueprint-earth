"""TDD tests for Blueprint Earth v12 audit gates (BGM ban/rotation, DimensionLine bounds) and YouTube craft diversity."""

from __future__ import annotations

import json
import pathlib
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import audit_script_craft as craft  # noqa: E402
import audit_v82_pacing as audit  # noqa: E402


def _make_v12_timeline(ep_code: str = "EP20", act1: str = "bgm_bpe_anchor.mp3", act2: str = "bgm_bpe_resolve.mp3") -> dict:
    chapters = []
    for i in range(1, 7):
        track = act1 if i <= 3 else act2
        chapters.append(
            {
                "id": f"ch0{i}",
                "durationSec": 90.0,
                "durationFrames": 2700,
                "bgmSrc": f"audio/bpe_workshop/{track}",
            }
        )
    return {
        "episodeCode": ep_code,
        "pipelineVersion": "v12",
        "bgmMode": "master",
        "bgmActs": [act1, act2],
        "fps": 30,
        "chapters": chapters,
        "shorts": {
            "short1": {"id": "short1", "bgmSrc": f"audio/bpe_workshop/{act1}"},
            "short2": {"id": "short2", "bgmSrc": f"audio/bpe_workshop/{act2}"},
        },
    }


def _write_v12_chapters(ep_dir: pathlib.Path, ep_prefix: str = "Ep20") -> None:
    ep_dir.mkdir(parents=True, exist_ok=True)
    for i in range(1, 7):
        sting = 'openingSting="audio/sfx/breaker_snap.wav"' if i == 1 else "openingSting={null}"
        tsx = f"""
import React from "react";
export const {ep_prefix}Chapter0{i} = () => (
  <>
    <CinemaAudioBedV10 narrationFile="audio/ep20/ch0{i}_narration.mp3" bgmMode="master" {sting} />
    <svg viewBox="0 0 1240 580">
      <DimensionLine x1={{960}} y1={{110}} x2={{960}} y2={{265}} label="6-8 M WARM CAP" offset={{22}} side="right" />
    </svg>
  </>
);
"""
        (ep_dir / f"{ep_prefix}Chapter0{i}.tsx").write_text(tsx, encoding="utf-8")
    for s in (1, 2):
        stsx = f"""
import React from "react";
export const {ep_prefix}Short{s}Vertical = () => (
  <CinemaAudioBedV10 narrationFile="audio/ep20/short{s}_narration.mp3" bgmMode="master" openingSting="audio/sfx/breaker_snap.wav" />
);
"""
        (ep_dir / f"{ep_prefix}Short{s}Vertical.tsx").write_text(stsx, encoding="utf-8")


class TestV12AuditAndCraft(unittest.TestCase):
    def test_v12_audio_and_layout_catches_banned_bgm_gt3_missing_master_sting_rotation_and_dim_clip(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep20"
            _write_v12_chapters(ep_dir, "Ep20")
            reg = pathlib.Path(td) / "episode_registry.json"
            reg.write_text(
                json.dumps({"episodes": [{"id": "ep19", "status": "completed", "bgmActs": ["bgm_bpe_drive.mp3", "bgm_bpe_anchor.mp3"]}]}),
                encoding="utf-8",
            )
            tl = _make_v12_timeline("EP20", "bgm_bpe_anchor.mp3", "bgm_bpe_resolve.mp3")
            errs, stats = audit.audit_v12_audio_and_layout(tl, ep_dir, registry_path=reg)
            self.assertEqual(errs, [], f"Expected clean v12 audit pass, got: {errs}")
            self.assertEqual(stats["distinctBgmTracks"], 2)

            # 1. Banned legacy track in timeline
            bad_tl = _make_v12_timeline("EP20", "bgm_blueprint_focus.mp3", "bgm_bpe_resolve.mp3")
            b_errs, _ = audit.audit_v12_audio_and_layout(bad_tl, ep_dir, registry_path=reg)
            self.assertTrue(any("banned" in e.lower() for e in b_errs), f"Expected banned BGM error, got: {b_errs}")

            # 2. > 3 distinct tracks
            many_tl = _make_v12_timeline("EP20")
            for idx, fn in enumerate(("a.mp3", "b.mp3", "c.mp3", "d.mp3")):
                many_tl["chapters"][idx]["bgmSrc"] = f"audio/bpe_workshop/{fn}"
            m_errs, _ = audit.audit_v12_audio_and_layout(many_tl, ep_dir, registry_path=reg)
            self.assertTrue(any("distinct" in e.lower() or "> 3" in e for e in m_errs), f"Expected >3 tracks error, got: {m_errs}")

            # 3. Repeating ep19 Act-1 opener on ep20 -> HARD ERROR
            rep_tl = _make_v12_timeline("EP20", "bgm_bpe_drive.mp3", "bgm_bpe_resolve.mp3")
            r_errs, _ = audit.audit_v12_audio_and_layout(rep_tl, ep_dir, registry_path=reg)
            self.assertTrue(any("rotat" in e.lower() for e in r_errs), f"Expected Act-1 rotation error, got: {r_errs}")

            # 4. Missing bgmMode="master", chapter_sting.wav on ch02, and right-edge DimensionLine clip
            ch2 = ep_dir / "Ep20Chapter02.tsx"
            ch2.write_text(
                ch2.read_text(encoding="utf-8")
                .replace('bgmMode="master"', "")
                .replace("openingSting={null}", 'openingSting="audio/sfx/chapter_sting.wav"')
                .replace("x1={960} y1={110} x2={960}", "x1={1125} y1={110} x2={1125}")
                .replace("offset={22}", "offset={32}"),
                encoding="utf-8",
            )
            c_errs, _ = audit.audit_v12_audio_and_layout(tl, ep_dir, registry_path=reg)
            joined = "\n".join(c_errs)
            self.assertIn("bgmMode", joined)
            self.assertIn("chapter_sting", joined)
            self.assertIn("DimensionLine", joined)

            # 5. Short missing bgmMode="master", Ch03 omitting openingSting={null}, missing disk track (bgm_tension_probe.mp3),
            #    plus vertical viewBox={vb} (820px), label with '>', and side="left" clip
            sh1 = ep_dir / "Ep20Short1Vertical.tsx"
            sh1.write_text(sh1.read_text(encoding="utf-8").replace('bgmMode="master"', ""), encoding="utf-8")
            ch3 = ep_dir / "Ep20Chapter03.tsx"
            ch3.write_text(ch3.read_text(encoding="utf-8").replace("openingSting={null}", ""), encoding="utf-8")
            (ep_dir / "Ep20Sims.tsx").write_text(
                'export const Sim = ({ vertical }: { vertical?: boolean }) => {\n'
                '  const vb = vertical ? "0 0 820 900" : "0 0 1240 580";\n'
                '  if (vertical) {\n'
                '    return (\n'
                '      <svg viewBox={vb}>\n'
                '        <DimensionLine x1={710} y1={100} x2={710} y2={260} label="O2 > 4 MG/L CAP" offset={22} side="right" />\n'
                '        <DimensionLine x1={90} y1={100} x2={90} y2={260} label="LEFT OVERFLOW LABEL" offset={22} side="left" />\n'
                '      </svg>\n'
                '    );\n'
                '  }\n'
                '  return null;\n'
                '};\n',
                encoding="utf-8",
            )
            missing_tl = _make_v12_timeline("EP20", "bgm_tension_probe.mp3", "bgm_bpe_resolve.mp3")
            s_errs, _ = audit.audit_v12_audio_and_layout(
                missing_tl,
                ep_dir,
                registry_path=reg,
                bank_manifest_path=ROOT / "public" / "audio" / "bpe_workshop" / "manifest.json",
            )
            s_joined = "\n".join(s_errs)
            self.assertIn("Ep20Short1Vertical.tsx", s_joined, f"Expected Short bgmMode error: {s_errs}")
            self.assertIn("Ep20Chapter03.tsx", s_joined, f"Expected Ch03 missing openingSting={{null}} error: {s_errs}")
            self.assertIn("bgm_tension_probe.mp3", s_joined, f"Expected missing workshop track error: {s_errs}")
            self.assertIn("O2 > 4 MG/L CAP", s_joined, f"Expected vertical 820px + '>' DimensionLine clip error: {s_errs}")
            self.assertIn("LEFT OVERFLOW LABEL", s_joined, f"Expected side='left' DimensionLine clip error: {s_errs}")

    def test_script_craft_flags_title_template_streak_and_duplicate_short_openers(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            reg = pathlib.Path(td) / "episode_registry.json"
            reg.write_text(
                json.dumps(
                    {
                        "episodes": [
                            {"id": "ep16", "status": "completed", "title": "Why Steel Bridges Don't Collapse"},
                            {"id": "ep17", "status": "completed", "title": "Why Deep Caves Stay Cold"},
                            {"id": "ep18", "status": "completed", "title": "How Pisa Stopped Tilting"},
                        ]
                    }
                ),
                encoding="utf-8",
            )

            def _make_spec(ep_id: str) -> dict:
                ch_txt = "Close one hidden valve under this alpine town and you'll watch the clear basin choke in weeks."
                return {
                    "episode": ep_id,
                    "title": "How a Hidden Valve Keeps This Basin Clear",
                    "chapters": [{"id": f"ch0{i}", "segments": [{"text": ch_txt}]} for i in range(1, 7)],
                    "shorts": [
                        {"id": "short1", "text": "You admire Lake Bled from shore, but wait until you see the trapped cold floor."},
                        {"id": "short2", "text": "You walk around Lake Bled today, but one buried steel pipe stops the water from rotting."},
                    ],
                }

            # At ep20 -> HARD ERRORS for both 4x Why/How streak AND duplicate Short opener pattern
            errs20, _, rep20 = craft.audit_script_craft(_make_spec("ep20"), strict=True, registry_path=reg)
            joined20 = "\n".join(errs20)
            self.assertIn("streak", joined20.lower(), f"Expected title streak error at ep20, got: {errs20}")
            self.assertIn("duplicate", joined20.lower(), f"Expected duplicate Short opener error at ep20, got: {errs20}")
            self.assertTrue(rep20.get("titleTemplateStreak", 0) >= 3)

            # At ep19 -> WARNINGS only (non-blocking since EP19 TTS is not re-synthesized)
            errs19, warns19, _ = craft.audit_script_craft(_make_spec("ep19"), strict=True, registry_path=reg)
            self.assertFalse(any("streak" in e.lower() or "duplicate" in e.lower() for e in errs19), f"EP19 should warn only, got errors: {errs19}")
            self.assertTrue(any("streak" in w.lower() for w in warns19), f"Expected title streak warning on ep19, got: {warns19}")
            self.assertTrue(any("duplicate" in w.lower() for w in warns19), f"Expected duplicate Short opener warning on ep19, got: {warns19}")


if __name__ == "__main__":
    unittest.main()
