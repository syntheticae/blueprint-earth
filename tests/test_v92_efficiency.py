"""Unit & contract tests for Blueprint Earth v9.2 efficiency, timing telemetry, pre-still gate & audio mastering."""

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

import audio_cc0_fetcher  # noqa: E402
import audit_v82_pacing as audit  # noqa: E402
import broll_fetcher  # noqa: E402
import episode_audio_builder  # noqa: E402
import episode_timer  # noqa: E402
import master_v5_singlepass  # noqa: E402
import srt_exporter  # noqa: E402


class TestV92EfficiencyAndTelemetry(unittest.TestCase):
    def test_episode_timer_lifecycle_and_persistence(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = pathlib.Path(td)
            state_path = root / "timing_ep16.json"
            reg_path = root / "episode_registry.json"
            meta_path = root / "Ep16_Metadata.json"
            pr_path = root / "pending_runs.json"

            reg_path.write_text(
                json.dumps(
                    {
                        "schemaVersion": 1,
                        "episodes": [
                            {"id": "ep15", "productionTiming": {"totalCycleMinutes": 165.7}},
                            {"id": "ep16", "title": "Test Ep16", "status": "completed"},
                        ],
                    }
                ),
                encoding="utf-8",
            )
            meta_path.write_text(json.dumps({"episodeCode": "EP16", "primaryTitle": "Test Ep16"}), encoding="utf-8")
            pr_path.write_text(json.dumps({"schemaVersion": 1, "runs": [{"episode": "ep16", "status": "rendering"}]}), encoding="utf-8")

            episode_timer.start_timer("ep16", started_utc="2026-12-23T01:00:00Z", state_path=state_path)
            # Re-calling start without --force must preserve original startedUtc
            st_again = episode_timer.start_timer("ep16", started_utc="2026-12-23T01:20:00Z", state_path=state_path)
            self.assertEqual(st_again["startedUtc"], "2026-12-23T01:00:00Z")

            episode_timer.mark_phase("ep16", "audio", at_utc="2026-12-23T01:05:00Z", state_path=state_path)
            episode_timer.mark_phase("ep16", "broll", at_utc="2026-12-23T01:20:00Z", state_path=state_path)
            episode_timer.mark_phase("ep16", "tsx", at_utc="2026-12-23T01:30:00Z", state_path=state_path)
            episode_timer.mark_phase("ep16", "cloud_dispatch", at_utc="2026-12-23T02:00:00Z", state_path=state_path)
            episode_timer.mark_phase("ep16", "cloud_done", at_utc="2026-12-23T02:14:00Z", state_path=state_path)

            state = json.loads(state_path.read_text(encoding="utf-8"))
            prev_ep, prev_min = episode_timer.find_previous_cycle_minutes(json.loads(reg_path.read_text(encoding="utf-8")), "ep16")
            self.assertEqual(prev_ep, "ep15")
            self.assertEqual(prev_min, 165.7)

            timing = episode_timer.build_production_timing(
                state,
                completed_utc="2026-12-23T02:20:00Z",
                critic_r1=95,
                critic_final=97,
                polish_rounds=0,
                cloud_sec=840.0,
                prev_cycle_minutes=prev_min,
            )
            self.assertEqual(timing["totalCycleMinutes"], 80.0)
            self.assertEqual(timing["preProdMinutes"], 60.0)
            self.assertEqual(timing["cloudRenderMinutes"], 14.0)
            self.assertEqual(timing["proofQaMinutes"], 6.0)
            self.assertEqual(timing["deltaVsPrevMinutes"], -85.7)

            res = episode_timer.apply_production_timing(
                "ep16",
                timing,
                registry_path=reg_path,
                metadata_paths=[meta_path],
                pending_runs_path=pr_path,
            )
            self.assertEqual(len(res["updated"]), 3)
            reg_out = json.loads(reg_path.read_text(encoding="utf-8"))
            self.assertEqual(reg_out["episodes"][1]["productionTiming"]["totalCycleMinutes"], 80.0)
            meta_out = json.loads(meta_path.read_text(encoding="utf-8"))
            self.assertEqual(meta_out["productionTiming"]["deltaVsPrevMinutes"], -85.7)
            pr_out = json.loads(pr_path.read_text(encoding="utf-8"))
            self.assertEqual(pr_out["runs"][0]["productionTiming"]["cloudRenderMinutes"], 14.0)

    def test_registry_has_backfilled_ep10_to_ep15_production_timing(self) -> None:
        reg = json.loads((ROOT / "data" / "episode_registry.json").read_text(encoding="utf-8"))
        by_id = {ep["id"]: ep for ep in reg["episodes"]}
        for eid in ("ep10", "ep11", "ep12", "ep13", "ep14", "ep15"):
            pt = by_id[eid].get("productionTiming")
            self.assertIsInstance(pt, dict, f"{eid} missing productionTiming backfill")
            self.assertGreater(pt["totalCycleMinutes"], 0)
        self.assertEqual(by_id["ep15"]["productionTiming"]["totalCycleMinutes"], 165.7)
        self.assertEqual(by_id["ep14"]["productionTiming"]["totalCycleMinutes"], 87.0)

    def test_broll_fetcher_v92_clamps_start_sec_rejects_corrupt_and_strict_only_clip(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            td_path = pathlib.Path(td)
            src = td_path / "short_4s.mp4"
            subprocess.run(
                [
                    "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                    "-f", "lavfi", "-i", "testsrc2=size=1280x720:rate=30:duration=4",
                    "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p",
                    str(src),
                ],
                check=True,
            )
            # startSec=12.0 on a 4.0s clip must safely clamp near 0 instead of crashing past EOF
            safe_start, clamped_dur, can_loop = broll_fetcher.validate_and_clamp_clip_window(
                src, start_sec=12.0, duration_sec=3.0, slow_mo=1.0, seamless_loop=True
            )
            self.assertLessEqual(safe_start, 0.5)
            self.assertEqual(clamped_dur, 3.0)
            self.assertTrue(can_loop)

            bad = td_path / "corrupt.webm"
            bad.write_bytes(b"not-a-valid-video")
            with self.assertRaises(ValueError):
                broll_fetcher.validate_and_clamp_clip_window(bad, start_sec=0.0, duration_sec=4.0)

            # Strict --only-clip must NEVER download or trim clips outside only_clips
            sel_path = td_path / "sel.json"
            sel_path.write_text(
                json.dumps(
                    [
                        {"id": "c1", "outName": "broll_01.mp4", "videoUrl": "https://example.com/a.mp4"},
                        {"id": "c2", "outName": "broll_02.mp4", "videoUrl": "https://example.com/b.mp4"},
                    ]
                ),
                encoding="utf-8",
            )
            downloaded: list[str] = []
            trimmed: list[str] = []

            def fake_dl(url, dst, timeout=90, max_bytes=None):
                downloaded.append(url)
                dst.parent.mkdir(parents=True, exist_ok=True)
                dst.write_bytes(b"raw")
                return dst

            def fake_trim(src, dst, **kw):
                trimmed.append(dst.name)
                dst.parent.mkdir(parents=True, exist_ok=True)
                dst.write_bytes(b"\0" * (1024 * 1024))
                return {"file": dst.name, "sizeBytes": dst.stat().st_size, "crf": kw.get("crf", 18)}

            with mock.patch.object(broll_fetcher, "ROOT_DIR", td_path), \
                 mock.patch.object(broll_fetcher, "_download_file", side_effect=fake_dl), \
                 mock.patch.object(broll_fetcher, "trim_and_grade_clip", side_effect=fake_trim):
                broll_fetcher.run_trim_mode("ep97", sel_path, only_clips={"broll_02.mp4"}, workers=2)
            self.assertEqual(downloaded, ["https://example.com/b.mp4"])
            self.assertEqual(trimmed, ["broll_02.mp4"])

    def test_pre_still_static_gate_catches_r1_critic_defects_and_passes_clean_ep16(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep16"
            ep_dir.mkdir()
            tl = {
                "episodeCode": "EP16",
                "fps": 30,
                "chapters": [
                    {
                        "id": "ch01",
                        "pauses": [{"sec": 10.0, "frame": 300, "durationSec": 0.8}],
                        "pauseWindowsSec": [[9.8, 10.9]],
                        "beats": [
                            {"id": "b1", "startFrame": 0, "durationFrames": 750},  # 25s
                        ],
                    }
                ],
                "shorts": {
                    "short1": {
                        "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 360}],  # 12s
                    }
                },
            }
            (ep_dir / "Ep16ThumbnailA.tsx").write_text(
                '<BespokeThumbnailV2 headline="SIX WORD OVERFLOW THUMBNAIL" subTag="EXTRA BADGE" />',
                encoding="utf-8",
            )
            (ep_dir / "Ep16Chapter01.tsx").write_text(
                """
                {/* BEAT 01: Hook */}
                <Blueprint3DCutawayStage eyebrow="SINGLE-PASS 3D CAD" formula="P_v < 0.023 bar" />
                shots={[
                  { render: () => <div /> },
                  { render: () => <div /> },
                ]}
                """,
                encoding="utf-8",
            )
            (ep_dir / "Ep16Short1Vertical.tsx").write_text(
                "{/* BEAT 01 */}\nshots={[{ render: () => <div /> }, { render: () => <div /> }]}\n",
                encoding="utf-8",
            )
            (ep_dir / "Ep16Sims.tsx").write_text(
                '<AbsoluteFill style={{ backgroundColor: "#081222" }} />\n<AbsoluteFill style={{ backgroundColor: "#0A111D" }} />\n',
                encoding="utf-8",
            )

            bad_errs, _ = audit.audit_pre_still_static(tl, ep_dir)
            joined = "\n".join(bad_errs)
            self.assertIn("6 words", joined)
            self.assertIn("SINGLE-PASS 3D", joined)
            self.assertIn("P_v", joined)
            self.assertIn("ch01.b01", joined)
            self.assertIn("short1.b01", joined)
            self.assertIn("dark-sim dominance", joined)
            self.assertIn("reveal pause window", joined)

            # Now fix every issue and confirm 0 errors
            tl["chapters"][0]["pauses"] = [{"sec": 10.0 + i * 5, "frame": 300 + i * 150, "durationSec": 2.0} for i in range(6)]
            (ep_dir / "Ep16ThumbnailA.tsx").write_text(
                '<BespokeThumbnailV2 headline="IT MELTS STEEL" subTag="6MM" />',
                encoding="utf-8",
            )
            (ep_dir / "Ep16Chapter01.tsx").write_text(
                "{/* BEAT 01: Hook */}\n<Blueprint3DCutawayStage eyebrow='REACTOR CORE' formula='Pv < 0.023 bar' />\n"
                + ("render: () => <div />\n" * 7),
                encoding="utf-8",
            )
            (ep_dir / "Ep16Short1Vertical.tsx").write_text(
                "{/* BEAT 01 */}\n" + ("render: () => <div />\n" * 3),
                encoding="utf-8",
            )
            (ep_dir / "Ep16Sims.tsx").write_text(
                '<AbsoluteFill style={{ backgroundColor: "#F4F1EA" }} />\n<AbsoluteFill style={{ backgroundColor: "#163C6B" }} />\n',
                encoding="utf-8",
            )
            good_errs, stats = audit.audit_pre_still_static(tl, ep_dir)
            self.assertEqual(good_errs, [], f"Expected clean ep16 pass, got: {good_errs}")
            self.assertEqual(stats["thumbnailWordCounts"]["Ep16ThumbnailA.tsx"], 4)
            self.assertGreaterEqual(stats["revealPauseWindows"], 6)

    def test_episode_audio_builder_pre_tts_lint(self) -> None:
        filler = " ".join(["engineering"] * 125)
        bad_spec = {
            "episode": "ep16",
            "chapters": [
                {
                    "id": "ch01",
                    "segments": [
                        {"id": "s1", "text": "[[BEAT:hook]] Short text with P_v raw underscore."},
                    ],
                }
            ],
            "teasers": [{"id": "teaser1", "text": "[[BEAT:hook]] Teaser text."}],
            "shorts": [
                {"id": "short1", "title": "Part 1: Test", "text": "[[BEAT:hook]] Too short. Watch the full episode now!"}
            ],
        }
        errs, _ = episode_audio_builder.lint_episode_script_spec(bad_spec)
        joined = "\n".join(errs)
        self.assertIn("raw underscore", joined)
        self.assertIn("Part 1 / Part 2", joined)
        self.assertIn("dead-stop promo outro", joined)
        self.assertIn("reveal pause", joined)

        good_seg = f"[[BEAT:hook]] {filler} [[PAUSE:2.0]] [[BEAT:sim]] {filler} [[BEAT:analogy]] [[BEAT:bridge]]"
        good_short = "[[BEAT:hook]] " + " ".join(["mechanism"] * 145) + " [[BEAT:payoff]]"
        good_spec = {
            "episode": "ep16",
            "chapters": [
                {"id": f"ch0{i}", "segments": [{"id": f"c{i}_a", "text": good_seg}, {"id": f"c{i}_b", "text": "[[BEAT:stakes]] clear engineering story."}]}
                for i in range(1, 7)
            ],
            "teasers": [{"id": "teaser1", "text": "[[BEAT:hook]] " + " ".join(["paradox"] * 92)}],
            "shorts": [
                {"id": "short1", "title": "Why Subsea Cables Glow", "text": good_short},
                {"id": "short2", "title": "How Transformers Survive Lightning", "text": good_short},
            ],
        }
        good_errs, stats = episode_audio_builder.lint_episode_script_spec(good_spec)
        self.assertEqual(good_errs, [], f"Expected clean Pre-TTS lint pass, got: {good_errs}")
        self.assertEqual(stats["ttsCalls"], 15)
        self.assertGreaterEqual(stats["revealPausesGte16s"], 6)

        ep17_spec = {**good_spec, "episode": "ep17", "teasers": []}
        ep17_errs, ep17_stats = episode_audio_builder.lint_episode_script_spec(ep17_spec)
        self.assertEqual(ep17_errs, [], f"Expected clean 14-call Ep17 lint pass, got: {ep17_errs}")
        self.assertEqual(ep17_stats["ttsCalls"], 14)

    def test_master_v5_singlepass_measures_post_mastered_ebur128_and_workflow_contract(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            mp4 = pathlib.Path(td) / "sample_master.mp4"
            subprocess.run(
                [
                    "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                    "-f", "lavfi", "-i", "color=c=black:s=320x180:r=30:d=4",
                    "-f", "lavfi", "-i", "sine=frequency=440:sample_rate=48000:duration=4",
                    "-c:v", "libx264", "-preset", "ultrafast",
                    "-c:a", "aac", "-b:a", "128k", "-shortest", str(mp4),
                ],
                check=True,
            )
            out_ln = master_v5_singlepass.measure_output_ebur128(mp4)
            self.assertIsNotNone(out_ln["output_i"])
            self.assertIsNotNone(out_ln["output_tp"])
            self.assertIsNotNone(out_ln["output_lra"])
            self.assertLess(float(out_ln["output_i"]), 0.0)

        wf = (ROOT / ".github" / "workflows" / "render-episode.yml").read_text(encoding="utf-8")
        self.assertIn("veryfast", wf)
        self.assertIn("loudnormOutput", wf)
        self.assertIn("inputLoudnessLra", wf)

    def test_ep15_regression_fixes_cc0_license_and_srt_model(self) -> None:
        self.assertTrue(audio_cc0_fetcher.is_cc0_or_pd_license("https://creativecommons.org/publicdomain/mark/1.0/"))
        self.assertFalse(audio_cc0_fetcher.is_cc0_or_pd_license("https://creativecommons.org/licenses/by-nc/4.0/"))
        srt_src = (ROOT / "scripts" / "srt_exporter.py").read_text(encoding="utf-8")
        self.assertIn('models = ("gemini-2.5-flash"', srt_src)

    def test_v92_governance_rules_and_skill_budget(self) -> None:
        agents_raw = (ROOT / "AGENTS.md").read_bytes()
        skill_raw = (ROOT / ".agents" / "skills" / "blueprint-earth-pipeline" / "SKILL.md").read_bytes()
        self.assertLess(len(agents_raw), 24000)
        self.assertLessEqual(len(skill_raw), 12500)
        agents_txt = agents_raw.decode("utf-8")
        skill_txt = skill_raw.decode("utf-8")
        for tok in ("episode_timer.py", "productionTiming", "--pre-still", "LRA >= 4.0 LU"):
            self.assertIn(tok, agents_txt)
        for tok in ("episode_timer.py", "bootstrap_remote_env.sh", "episode_audio_builder.py", "render_episode_stills.py"):
            self.assertIn(tok, skill_txt)


if __name__ == "__main__":
    unittest.main()
