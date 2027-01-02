"""TDD tests for Blueprint Earth v12.3 single-track BGM cap and two-sided VO tempo consistency gates."""

from __future__ import annotations

import json
import pathlib
import sys
import tempfile
import unittest
import wave

import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import audit_v82_pacing as audit  # noqa: E402
import bpe_tts_polish as polish  # noqa: E402
import episode_audio_builder as builder  # noqa: E402
import gemini_tts_pool as tts_pool  # noqa: E402
import master_v5_singlepass as master  # noqa: E402


def _write_speech_like_wav(path: pathlib.Path, dur_sec: float, sr: int = 48000) -> None:
    t = np.arange(int(round(dur_sec * sr)), dtype=np.float64) / sr
    sig = 0.35 * np.sin(2.0 * np.pi * 240.0 * t)
    pcm = (np.column_stack((sig, sig)) * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


class TestBpeV123AudioAndTempo(unittest.TestCase):
    def test_polish_slows_down_fast_220wpm_take_with_two_sided_clamp(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            in_wav = pathlib.Path(td) / "fast.wav"
            out_wav = pathlib.Path(td) / "pol.wav"
            # 11 words in 3.0s = 220 WPM raw; default min_tempo=0.88 should slow down near 188 WPM!
            _write_speech_like_wav(in_wav, dur_sec=3.0)
            res = polish.polish_bpe_narration(in_wav, out_wav, expected_words=11, target_wpm=188.0)
            self.assertTrue(res["ok"])
            self.assertIn("trimWpm", res)
            self.assertLess(res["tempo"], 0.94, f"Expected slowdown tempo < 0.94 for 220 WPM take, got {res}")
            self.assertGreaterEqual(res["tempo"], 0.88)
            self.assertLessEqual(res["outWpm"], 196.0)

    def test_polish_recovers_slow_162wpm_technical_read_with_v124_wsola_bounds(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            in_wav = pathlib.Path(td) / "slow_tech.wav"
            out_wav = pathlib.Path(td) / "pol_tech.wav"
            # 27 words in 10.0s = 162 WPM raw (typical EP22 numeric segment); 1.15x WSOLA + apad compensation recovers >= 184 WPM!
            _write_speech_like_wav(in_wav, dur_sec=10.0)
            res = polish.polish_bpe_narration(
                in_wav,
                out_wav,
                expected_words=27,
                target_wpm=188.0,
                min_tempo=0.86,
                max_tempo=1.15,
            )
            self.assertTrue(res["ok"])
            self.assertLessEqual(res["tempo"], 1.15)
            self.assertGreaterEqual(res["outWpm"], 182.0, f"Expected >= 182 WPM on 162 WPM raw read, got {res}")

    def test_delivery_presets_unify_on_188_wpm(self) -> None:
        for name, style in tts_pool.DELIVERY_STYLE_PRESETS.items():
            self.assertIn("188 WPM", style, f"Preset {name} must lock to steady 188 WPM: {style}")

    def test_master_and_builder_enforce_single_track_on_ep21_while_keeping_ep20_compat(self) -> None:
        bgm_root = ROOT / "public"
        with tempfile.TemporaryDirectory() as td:
            tl21 = pathlib.Path(td) / "ep21_timeline.json"
            doc = {
                "episodeCode": "EP21",
                "pipelineVersion": "v12",
                "bgmMode": "master",
                "fps": 30,
                "chapters": [
                    {"id": f"ch0{i}", "bgmSrc": "audio/bpe_workshop/bgm_bpe_drive.mp3" if i <= 3 else "audio/bpe_workshop/bgm_bpe_anchor.mp3"}
                    for i in range(1, 7)
                ],
            }
            tl21.write_text(json.dumps(doc), encoding="utf-8")
            inputs = [pathlib.Path(td) / f"Ep21Ch0{i}_raw.mp4" for i in range(1, 7)]
            with self.assertRaises(ValueError):
                master.build_bgm_acts(inputs, tl21, bgm_root, probed_durations=[80.0] * 6)

            # Switch all 6 chapters to 1 single track -> PASS with actCount == 1
            for ch in doc["chapters"]:
                ch["bgmSrc"] = "audio/bpe_workshop/bgm_bpe_drive.mp3"
            tl21.write_text(json.dumps(doc), encoding="utf-8")
            acts, _, _ = master.build_bgm_acts(inputs, tl21, bgm_root, probed_durations=[80.0] * 6)
            self.assertEqual(len(acts), 1)
            self.assertAlmostEqual(acts[0]["durationSec"], 480.0, places=2)

            # Auto-rotation picks 1 single track on ep21 rotated away from ep20's bgm_bpe_anchor.mp3
            reg = pathlib.Path(td) / "episode_registry.json"
            reg.write_text(
                json.dumps({"episodes": [{"id": "ep20", "status": "completed", "bgmActs": ["bgm_bpe_anchor.mp3", "bgm_bpe_resolve.mp3"]}]}),
                encoding="utf-8",
            )
            ch_map, act_order = builder._resolve_v12_chapter_bgm_map(
                {"episode": "ep21", "chapters": [{"id": f"ch0{i}"} for i in range(1, 7)]},
                registry_path=reg,
            )
            self.assertEqual(len(act_order), 1)
            self.assertEqual(pathlib.Path(act_order[0]).name, "bgm_bpe_drive.mp3")
            self.assertEqual(len(set(ch_map.values())), 1)

    def test_audit_v123_rejects_multi_track_bgm_and_vo_tempo_drift_on_ep21(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep21"
            ep_dir.mkdir(parents=True)
            for i in range(1, 7):
                sting = 'openingSting="audio/sfx/breaker_snap.wav"' if i == 1 else "openingSting={null}"
                (ep_dir / f"Ep21Chapter0{i}.tsx").write_text(
                    f'<CinemaAudioBedV10 narrationFile="a.mp3" bgmMode="master" {sting} />\n',
                    encoding="utf-8",
                )
            reg = pathlib.Path(td) / "episode_registry.json"
            reg.write_text(
                json.dumps({"episodes": [{"id": "ep20", "status": "completed", "bgmActs": ["bgm_bpe_anchor.mp3"]}]}),
                encoding="utf-8",
            )
            good_tl = {
                "episodeCode": "EP21",
                "pipelineVersion": "v12",
                "bgmMode": "master",
                "chapters": [
                    {
                        "id": f"ch0{i}",
                        "bgmSrc": "audio/bpe_workshop/bgm_bpe_drive.mp3",
                        "wpm": 188.0 + (i % 2) * 2.0,
                        "segments": [
                            {"id": f"ep21_ch0{i}_seg1", "wpm": 189.0},
                            {"id": f"ep21_ch0{i}_seg2", "wpm": 187.0},
                        ],
                    }
                    for i in range(1, 7)
                ],
                "shorts": {},
            }
            errs, _ = audit.audit_v12_audio_and_layout(good_tl, ep_dir, registry_path=reg)
            self.assertEqual(errs, [], f"Expected clean EP21 pass, got: {errs}")

            # 1) Multi-track BGM on EP21 -> HARD ERROR
            bad_bgm = json.loads(json.dumps(good_tl))
            bad_bgm["chapters"][3]["bgmSrc"] = "audio/bpe_workshop/bgm_bpe_resolve.mp3"
            b_errs, _ = audit.audit_v12_audio_and_layout(bad_bgm, ep_dir, registry_path=reg)
            self.assertTrue(any("single-track" in e.lower() for e in b_errs), b_errs)

            # 2) Mid-episode VO speed jump (ch03 182 -> ch04 196, seg 204) -> HARD ERROR
            bad_vo = json.loads(json.dumps(good_tl))
            bad_vo["chapters"][2]["wpm"] = 182.0
            bad_vo["chapters"][3]["wpm"] = 196.0
            bad_vo["chapters"][3]["segments"][0]["wpm"] = 204.0
            v_errs, _ = audit.audit_v12_audio_and_layout(bad_vo, ep_dir, registry_path=reg)
            joined = "\n".join(v_errs)
            self.assertIn("spread", joined.lower(), v_errs)
            self.assertIn("jump", joined.lower(), v_errs)
            self.assertIn("176-200", joined, v_errs)

    def test_v126_audio_headroom_and_title_mobile_spec_cap(self) -> None:
        ms_txt = (ROOT / "scripts" / "master_v5_singlepass.py").read_text(encoding="utf-8")
        self.assertIn("alimiter=limit=0.80:attack=5:release=60:level=disabled:latency=1", ms_txt)
        self.assertIn("alimiter=limit=0.78:attack=5:release=60:level=disabled:latency=1", ms_txt)
        self.assertGreaterEqual(ms_txt.count("[apre]"), 4)
        self.assertNotIn("alimiter=limit=0.58", ms_txt)
        pol_txt = (ROOT / "scripts" / "bpe_tts_polish.py").read_text(encoding="utf-8")
        self.assertIn("alimiter=limit=0.92:attack=5:release=50:level=disabled:latency=1", pol_txt)

        import importlib.util

        t_spec = importlib.util.spec_from_file_location(
            "bpe_title_py",
            ROOT / ".agents" / "skills" / "blueprint-earth-pipeline" / "scripts" / "title.py",
        )
        t_mod = importlib.util.module_from_spec(t_spec)
        t_spec.loader.exec_module(t_mod)
        bad = t_mod.check("Catapulting a 30-Ton Fighter to 260 km/h in 90m", "2.5 SECONDS")
        self.assertLessEqual(bad["score"], 84, f"Expected >44c spec-stack title capped <= 84, got {bad}")
        issue_keys = {k for k, _ in bad["issues"]}
        self.assertIn("mobile-heavy", issue_keys)
        self.assertIn("spec-stack", issue_keys)
        good = t_mod.check("Launching a 30-Ton Fighter Jet in 90m", "2.5 SECONDS")
        self.assertGreaterEqual(good["score"], 95, f"Expected <=40c 2-number title >= 95, got {good}")


if __name__ == "__main__":
    unittest.main()
