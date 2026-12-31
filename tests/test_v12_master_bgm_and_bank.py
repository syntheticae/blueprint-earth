"""TDD tests for Blueprint Earth v12 3-track CC0 bank, permanent 7-track ban, and master qsin BGM engine."""

from __future__ import annotations

import hashlib
import json
import math
import pathlib
import re
import subprocess
import sys
import tempfile
import unittest
import wave
from unittest import mock

import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import build_workshop_music_bank as bank  # noqa: E402
import episode_audio_builder  # noqa: E402
import master_v5_singlepass as master  # noqa: E402


def _probe_tail_rms_db(audio_path: pathlib.Path, tail_sec: float = 2.0) -> float:
    p = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(audio_path)],
        capture_output=True,
        text=True,
        check=True,
    )
    dur = float(p.stdout.strip())
    ss = max(0.0, dur - tail_sec)
    res = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-ss", f"{ss:.3f}", "-i", str(audio_path),
            "-af", "astats=metadata=0:reset=0", "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    matches = re.findall(r"RMS level dB:\s*([-0-9.]+)", res.stderr or "")
    return float(matches[-1]) if matches else -99.0


class TestV12MusicBank(unittest.TestCase):
    def test_v12_bank_has_exact_3_curated_tracks_banned_7_and_no_baked_fadeout(self) -> None:
        self.assertEqual(len(bank.CURATED_CC0_SLOTS), 3)
        self.assertEqual(len(bank.BANNED_BPE_BGM_FILES), 7)
        self.assertEqual(len(bank.BANNED_BPE_BGM_TITLES), 7)
        self.assertEqual(len(bank.BPE_ROTATION_CYCLES), 3)

        bank_dir = ROOT / "public" / "audio" / "bpe_workshop"
        manifest = json.loads((bank_dir / "manifest.json").read_text(encoding="utf-8"))
        self.assertEqual(manifest["version"], "v12")
        self.assertEqual(len(manifest["tracks"]), 3)
        self.assertEqual(len(manifest.get("bannedTracks") or []), 7)

        titles = [t["title"] for t in manifest["tracks"]]
        self.assertEqual(titles, ["Planeteer Reaction", "Driving Concern", "Arpent"])

        for banned_file in bank.BANNED_BPE_BGM_FILES:
            self.assertFalse((bank_dir / banned_file).exists(), f"Banned legacy track still on disk: {banned_file}")
        self.assertFalse((bank_dir / "bgm_tension_probe.mp3").exists(), "Legacy 86s bgm_tension_probe.mp3 should be removed")

        total_bytes = 0
        for row in manifest["tracks"]:
            p = bank_dir / row["file"]
            self.assertTrue(p.exists(), f"Missing v12 bank track: {p}")
            raw = p.read_bytes()
            total_bytes += len(raw)
            self.assertEqual(hashlib.sha256(raw).hexdigest(), row["sha256"])
            self.assertIn("cc0", str(row["license"]).lower())
            self.assertGreater(float(row["loopStartSec"]), 0.0)
            self.assertGreaterEqual(float(row["durationSec"]), 140.0)
            tail_rms = _probe_tail_rms_db(p, tail_sec=2.0)
            self.assertGreaterEqual(
                tail_rms,
                -24.0,
                f"{row['file']} tail RMS {tail_rms:.1f} dBFS indicates unwanted baked fade-out",
            )
        self.assertLessEqual(total_bytes, 12 * 1024 * 1024)


def _wav_rms_db(wav_path: pathlib.Path, t0: float, t1: float) -> float:
    with wave.open(str(wav_path), "rb") as wf:
        sr = wf.getframerate()
        ch = wf.getnchannels()
        raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float64) / 32768.0
    mono = raw.reshape(-1, ch).mean(axis=1)
    s0 = max(0, int(round(t0 * sr)))
    s1 = min(len(mono), int(round(t1 * sr)))
    seg = mono[s0:s1]
    rms = float(np.sqrt(np.mean(seg ** 2))) if len(seg) else 1e-9
    return 20.0 * math.log10(max(rms, 1e-9))


class TestV12MasterBgmEngine(unittest.TestCase):
    def test_build_bgm_acts_coalesces_chapters_matches_shorts_and_rejects_banned_or_gt3(self) -> None:
        bgm_root = ROOT / "public"
        with tempfile.TemporaryDirectory() as td:
            tl_path = pathlib.Path(td) / "ep19_timeline.json"
            tl_doc = {
                "episodeCode": "EP19",
                "pipelineVersion": "v12",
                "bgmMode": "master",
                "fps": 30,
                "chapters": [
                    {"id": "ch01", "bgmSrc": "audio/bpe_workshop/bgm_bpe_drive.mp3", "pauseWindowsSec": [[18.0, 20.0]]},
                    {"id": "ch02", "bgmSrc": "audio/bpe_workshop/bgm_bpe_drive.mp3", "pauseWindowsSec": [[22.0, 24.0]]},
                    {"id": "ch03", "bgmSrc": "audio/bpe_workshop/bgm_bpe_drive.mp3", "pauseWindowsSec": []},
                    {"id": "ch04", "bgmSrc": "audio/bpe_workshop/bgm_bpe_anchor.mp3", "pauseWindowsSec": [[15.0, 17.0]]},
                    {"id": "ch05", "bgmSrc": "audio/bpe_workshop/bgm_bpe_anchor.mp3", "pauseWindowsSec": []},
                    {"id": "ch06", "bgmSrc": "audio/bpe_workshop/bgm_bpe_anchor.mp3", "pauseWindowsSec": []},
                ],
                "shorts": {
                    "short1": {"id": "short1", "bgmSrc": "audio/bpe_workshop/bgm_bpe_drive.mp3", "pauseWindowsSec": [[10.0, 11.2]]},
                    "short2": {"id": "short2", "bgmSrc": "audio/bpe_workshop/bgm_bpe_anchor.mp3", "pauseWindowsSec": [[12.0, 13.2]]},
                },
            }
            tl_path.write_text(json.dumps(tl_doc), encoding="utf-8")

            inputs = [pathlib.Path(td) / f"Ep19Ch0{i}_raw.mp4" for i in range(1, 7)]
            acts, blooms, dips = master.build_bgm_acts(inputs, tl_path, bgm_root, probed_durations=[85.0] * 6)
            self.assertEqual(len(acts), 2)
            self.assertEqual(acts[0]["bgmSrc"], "audio/bpe_workshop/bgm_bpe_drive.mp3")
            self.assertAlmostEqual(acts[0]["durationSec"], 255.0, places=2)
            self.assertEqual(acts[1]["bgmSrc"], "audio/bpe_workshop/bgm_bpe_anchor.mp3")
            self.assertEqual(len(blooms), 3)
            self.assertEqual(dips, [])

            # Single Short matching (Review Focus #1)
            s_acts, s_blooms, _ = master.build_bgm_acts(
                [pathlib.Path(td) / "Ep19Short2Vertical_raw.mp4"],
                tl_path,
                bgm_root,
                probed_durations=[49.5],
            )
            self.assertEqual(len(s_acts), 1)
            self.assertEqual(s_acts[0]["bgmSrc"], "audio/bpe_workshop/bgm_bpe_anchor.mp3")
            self.assertEqual(s_blooms, [(12.0, 13.2)])

            # Unmatched Short must fail fast instead of silently falling back to chapters[0]
            with self.assertRaises(ValueError):
                master.build_bgm_acts(
                    [pathlib.Path(td) / "Ep19Short3Vertical_raw.mp4"],
                    tl_path,
                    bgm_root,
                    probed_durations=[49.5],
                )
            with self.assertRaises(ValueError):
                master.build_bgm_acts(
                    [pathlib.Path(td) / "Ep19Clip_raw.mp4"],
                    tl_path,
                    bgm_root,
                    unit_kind="short9",
                    probed_durations=[49.5],
                )

            # Reject banned legacy track
            tl_doc["chapters"][1]["bgmSrc"] = "audio/bpe_workshop/bgm_blueprint_focus.mp3"
            tl_path.write_text(json.dumps(tl_doc), encoding="utf-8")
            with self.assertRaises(ValueError):
                master.build_bgm_acts(inputs, tl_path, bgm_root, probed_durations=[85.0] * 6)

            # Reject > 3 distinct tracks
            extra_mp3 = pathlib.Path(td) / "audio" / "bpe_workshop"
            extra_mp3.mkdir(parents=True, exist_ok=True)
            for idx, fn in enumerate(("a.mp3", "b.mp3", "c.mp3", "d.mp3")):
                (extra_mp3 / fn).write_bytes(b"fake")
                tl_doc["chapters"][idx]["bgmSrc"] = f"audio/bpe_workshop/{fn}"
            tl_doc["chapters"][4]["bgmSrc"] = "audio/bpe_workshop/d.mp3"
            tl_doc["chapters"][5]["bgmSrc"] = "audio/bpe_workshop/d.mp3"
            tl_path.write_text(json.dumps(tl_doc), encoding="utf-8")
            with self.assertRaises(ValueError):
                master.build_bgm_acts(inputs, tl_path, pathlib.Path(td), probed_durations=[30.0] * 6)

    def test_synthesize_continuous_bgm_wav_qsin_loop_and_crossfade_zero_dip(self) -> None:
        bank_dir = ROOT / "public" / "audio" / "bpe_workshop"
        acts = [
            {
                "bgmSrc": "audio/bpe_workshop/bgm_bpe_drive.mp3",
                "path": bank_dir / "bgm_bpe_drive.mp3",
                "durationSec": 205.0,
                "loopStartSec": 6.0,
            },
            {
                "bgmSrc": "audio/bpe_workshop/bgm_bpe_anchor.mp3",
                "path": bank_dir / "bgm_bpe_anchor.mp3",
                "durationSec": 35.0,
                "loopStartSec": 6.0,
            },
        ]
        with tempfile.TemporaryDirectory() as td:
            out_wav = pathlib.Path(td) / "master_bgm.wav"
            meta = master.synthesize_continuous_bgm_wav(
                acts,
                240.0,
                out_wav,
                bgm_vol=0.34,
                blooms=[(30.0, 32.0)],
                dips=[],
                crossfade_sec=3.0,
            )
            self.assertEqual(meta["actCount"], 2)
            self.assertTrue(out_wav.exists())
            # Groove loop seam (~185.5s on 186.5s Driving Concern) must NOT dip > 3.5 dB vs pre-seam groove
            pre_loop = _wav_rms_db(out_wav, 178.0, 182.0)
            at_loop = _wav_rms_db(out_wav, 184.5, 187.5)
            self.assertGreater(at_loop, pre_loop - 3.5, f"Loop seam dipped: pre={pre_loop:.1f} vs at={at_loop:.1f}")
            # Inter-act qsin crossfade (~205s) must NOT dip > 3.5 dB vs pre-crossfade body
            pre_xf = _wav_rms_db(out_wav, 198.0, 202.0)
            at_xf = _wav_rms_db(out_wav, 203.5, 206.5)
            self.assertGreater(at_xf, pre_xf - 3.5, f"Crossfade seam dipped: pre={pre_xf:.1f} vs at={at_xf:.1f}")
            # Positive pause bloom at 30-32s must be louder than adjacent steady groove
            pre_bloom = _wav_rms_db(out_wav, 24.0, 28.0)
            in_bloom = _wav_rms_db(out_wav, 30.2, 31.8)
            self.assertGreater(in_bloom, pre_bloom + 1.0, f"Pause bloom missing: pre={pre_bloom:.1f} vs in={in_bloom:.1f}")

    def test_v12_script_lint_accepts_bgm_acts_optional_mood_and_enforces_cross_episode_rotation(self) -> None:
        extra = " ".join(["Steel holds tight when you shape the arch cleanly."] * 13)
        chapters = [
            {
                "id": f"ch0{i}",
                "num": i,
                "title": f"CH {i}",
                "segments": [
                    {"id": f"ch0{i}_s1", "deliveryPreset": "hook" if i == 1 else "workshop", "text": f"[[BEAT:a]] This steel beam didn't crack by chance. [[PAUSE:1.2]] [[BEAT:b]] {extra}"},
                    {"id": f"ch0{i}_s2", "deliveryPreset": "workshop", "text": f"[[BEAT:c]] You can't ignore force flow. [[BEAT:d]] {extra}"},
                ],
            }
            for i in range(1, 7)
        ]
        short_txt = "[[BEAT:hook]] This bolt didn't shear from weight. " + " ".join(["It spun loose fast."] * 40) + " [[BEAT:end]]"
        spec = {
            "episode": "ep20",
            "openingArchetype": "MacroPortalZoom",
            "thumbnailArchetype": "XRayGlowCutaway",
            "title": "Why Deep Tunnels Stay Dry",
            "bgmActs": [
                {"track": "bgm_bpe_anchor.mp3", "chapters": ["ch01", "ch02", "ch03"]},
                {"track": "bgm_bpe_resolve.mp3", "chapters": ["ch04", "ch05", "ch06"]},
            ],
            "chapters": chapters,
            "shorts": [
                {"id": "short1", "title": "Bolt Shear", "leadSec": 0.0, "bgmTrack": "bgm_bpe_anchor.mp3", "deliveryPreset": "hook", "text": short_txt},
                {"id": "short2", "title": "Wind Slot", "leadSec": 0.0, "bgmTrack": "bgm_bpe_resolve.mp3", "deliveryPreset": "hook", "text": short_txt},
            ],
        }
        with tempfile.TemporaryDirectory() as td:
            reg = pathlib.Path(td) / "episode_registry.json"
            reg.write_text(json.dumps({"episodes": [{"id": "ep19", "status": "completed", "bgmActs": ["bgm_bpe_drive.mp3", "bgm_bpe_anchor.mp3"]}]}), encoding="utf-8")
            errs, stats = episode_audio_builder.lint_episode_script_spec(spec, registry_path=reg)
            self.assertEqual(errs, [], f"Expected clean v12 ep20 lint, got: {errs}")
            self.assertTrue(stats["v12Mode"])

            # Repeating ep19's Act-1 opener (bgm_bpe_drive.mp3) must HARD ERROR at ep20!
            spec["bgmActs"][0]["track"] = "bgm_bpe_drive.mp3"
            rot_errs, _ = episode_audio_builder.lint_episode_script_spec(spec, registry_path=reg)
            self.assertTrue(any("rotat" in e.lower() for e in rot_errs), f"Expected Act-1 rotation error, got: {rot_errs}")

            # Banned legacy track must HARD ERROR!
            spec["bgmActs"][0]["track"] = "bgm_blueprint_focus.mp3"
            ban_errs, _ = episode_audio_builder.lint_episode_script_spec(spec, registry_path=reg)
            self.assertTrue(any("banned" in e.lower() for e in ban_errs), f"Expected banned BGM error, got: {ban_errs}")

            # Explicit per-chapter bgmSrc when bgmActs is omitted must be honored (not overwritten) AND missing disk track caught
            spec_explicit = json.loads(json.dumps(spec))
            spec_explicit.pop("bgmActs", None)
            for idx_c, ch in enumerate(spec_explicit["chapters"]):
                ch["bgmSrc"] = "audio/bpe_workshop/bgm_tension_probe.mp3" if idx_c == 0 else "audio/bpe_workshop/bgm_bpe_anchor.mp3"
            exp_errs, _ = episode_audio_builder.lint_episode_script_spec(spec_explicit, registry_path=reg)
            self.assertTrue(
                any("bgm_tension_probe.mp3" in e for e in exp_errs),
                f"Expected explicit per-chapter missing track error when bgmActs omitted, got: {exp_errs}",
            )

    def test_sound_design_engine_legacy_bank_builder_handles_anchor_and_drive_moods(self) -> None:
        import sound_design_engine as sde  # noqa: E402

        with tempfile.TemporaryDirectory() as td:
            out_dir = pathlib.Path(td) / "bank"
            man = sde.build_workshop_music_bank(out_dir, duration_sec=4.0)
            files = [t["file"] for t in man["tracks"]]
            self.assertEqual(len(files), len(set(files)), f"Duplicate files in legacy bank manifest: {files}")
            self.assertEqual(set(files), {"bgm_bpe_anchor.mp3", "bgm_bpe_drive.mp3", "bgm_bpe_resolve.mp3"})


if __name__ == "__main__":
    unittest.main()
