"""Tests for Blueprint Earth v10 workshop music bank, foley, real pause splicing & anti-leak audio builder."""

from __future__ import annotations

import hashlib
import json
import pathlib
import sys
import tempfile
import unittest
import wave
from unittest import mock

import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import episode_audio_builder  # noqa: E402
import sound_design_engine  # noqa: E402


def _make_wav(path: pathlib.Path, dur_s: float = 4.0, sr: int = 48000) -> None:
    t = np.arange(int(round(dur_s * sr)), dtype=np.float64) / sr
    sig = 0.25 * np.sin(2.0 * np.pi * 240.0 * t)
    pcm = (np.column_stack((sig, sig)) * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


class TestV10AudioBuilder(unittest.TestCase):
    def _clean_v10_spec(self) -> dict:
        ch_body_a = (
            "[[BEAT:paradox]] This bridge didn't snap because of weight. Wind made it twist like paper. "
            "It's a simple mistake engineers still catch today. [[PAUSE:2.0]] "
            "[[BEAT:sim]] Look at the cross-section. Air curls behind each edge, so the deck starts bouncing. "
        )
        ch_body_b = (
            "[[BEAT:analogy]] Picture a playground swing pushed on every beat. Tiny nudges add up fast. "
            "Wait long enough and bolts shear right off. [[BEAT:bridge]] That's why modern decks slice the wind first. "
        )
        # Expand to ~240 words per chapter (~1440 total) with short natural sentences and contractions
        extra = " ".join(
            [
                "Steel bends when it's pushed hard.",
                "Engineers didn't guess that.",
                "They built a wind tunnel and watched the cables shake.",
                "It's not magic, it's geometry.",
                "You can't ignore a vortex that repeats twice a second.",
                "So they opened narrow gaps along the curb.",
                "Now the wind splits cleanly, and the deck stays calm.",
                "Wait until you see what happens in a storm.",
                "We're checking every bolt line under load.",
                "That's how the whole span holds together.",
                "Doesn't sound dramatic, yet it saves millions.",
                "It's a tiny slot doing heavy work.",
            ]
        )
        short_open = "This giant steel bridge didn't fall from weight. It shook itself apart."
        short_rest = " ".join(
            [
                "You'd think thicker beams fix everything, but they don't.",
                "Wind slips off the deck edge in spinning loops.",
                "Every loop nudges the road down, then right back up.",
                "When those nudges match the bridge's rhythm, motion piles up fast.",
                "That's why modern spans cut flat slots along the deck.",
                "Wind shoots straight through instead of spinning underneath.",
                "A tiny strip of empty air keeps a huge bridge steady.",
                "That's the twist nobody expects from simple wind.",
            ]
            * 2
        )
        chapters = []
        for i in range(1, 7):
            chapters.append(
                {
                    "id": f"ch0{i}",
                    "num": i,
                    "title": f"CH {i}",
                    "musicMood": ["workshop", "focus", "tension", "workshop", "focus", "resolve"][i - 1],
                    "segments": [
                        {"id": f"ch0{i}_s1", "deliveryPreset": "hook" if i == 1 else "workshop", "text": f"{ch_body_a} {extra}"},
                        {"id": f"ch0{i}_s2", "deliveryPreset": "resolve" if i == 6 else "workshop", "text": f"{ch_body_b} {extra}"},
                    ],
                }
            )
        return {
            "episode": "ep17",
            "openingArchetype": "SplitCompareReveal",
            "thumbnailArchetype": "XRayGlowCutaway",
            "title": "Why Wind Makes Steel Bridges Twist Like Paper",
            "chapters": chapters,
            "shorts": [
                {
                    "id": "short1",
                    "title": "Why Bridges Twist Like Paper",
                    "leadSec": 0.0,
                    "musicMood": "tension",
                    "deliveryPreset": "hook",
                    "text": f"[[BEAT:hook]] {short_open} [[BEAT:sim]] {short_rest} [[BEAT:payoff]]",
                },
                {
                    "id": "short2",
                    "title": "The Empty Slot That Stops Wind",
                    "leadSec": 0.0,
                    "musicMood": "workshop",
                    "deliveryPreset": "hook",
                    "text": f"[[BEAT:hook]] {short_open} [[BEAT:sim]] {short_rest} [[BEAT:payoff]]",
                },
            ],
        }

    def test_v10_lint_auto_enables_for_ep17_and_rejects_ambience_and_bad_short_hook(self) -> None:
        spec = self._clean_v10_spec()
        errs, stats = episode_audio_builder.lint_episode_script_spec(spec)
        self.assertEqual(errs, [], f"Expected clean v10 ep17 lint, got: {errs}")
        self.assertEqual(stats["ttsCalls"], 14)

        bad = self._clean_v10_spec()
        bad["chapters"][0]["cc0Ambience"] = "amb_waterfall_roar.mp3"
        bad["chapters"][1].pop("musicMood")
        bad["chapters"][0]["segments"][0]["text"] = (
            "[[BEAT:paradox]] At 1:51 on February 15 2021 the 59.4 Hz grid dropped 17000 MW. "
            + bad["chapters"][0]["segments"][0]["text"]
        )
        bad["shorts"][0]["leadSec"] = 0.3
        bad["shorts"][0]["deliveryPreset"] = "workshop"
        bad["shorts"][0]["text"] = (
            "[[BEAT:hook]] In 1983 a massive 200-meter 500-ton bridge suddenly collapsed into 40 meters of cold river water yesterday. "
            + " ".join(["wind"] * 125)
        )
        bad_errs, _ = episode_audio_builder.lint_episode_script_spec(bad)
        joined = "\n".join(bad_errs)
        self.assertIn("cc0Ambience", joined)
        self.assertIn("musicMood", joined)
        self.assertIn("openingNumbersFirst60w", joined)
        self.assertIn("leadSec", joined)
        self.assertIn("deliveryPreset", joined)
        self.assertIn("opening sentence", joined.lower())

    def test_v10_lint_legacy_v9_opt_out(self) -> None:
        spec = self._clean_v10_spec()
        spec["pipelineVersion"] = "v9.2"
        spec["chapters"][0]["cc0Ambience"] = "amb_waterfall_roar.mp3"
        spec["chapters"][0].pop("musicMood")
        errs, _ = episode_audio_builder.lint_episode_script_spec(spec, v10_mode=False)
        self.assertEqual(errs, [])

    def test_splice_pauses_multiple_markers_shifts_offsets_monotonically(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            src = pathlib.Path(td) / "src.wav"
            dst = pathlib.Path(td) / "dst.wav"
            _make_wav(src, dur_s=4.0)
            words = [
                {"word": f"w{i}", "startSec": round(i * 0.5, 3), "endSec": round(i * 0.5 + 0.4, 3)}
                for i in range(8)
            ]
            pauses = [{"wordIndex": 2, "durationSec": 1.8}, {"wordIndex": 6, "durationSec": 2.0}]
            new_dur, shifted, anchors = episode_audio_builder.splice_pauses_into_wav(src, dst, words, pauses)
            self.assertAlmostEqual(new_dur, 7.8, delta=0.06)
            self.assertEqual(len(anchors), 2)
            self.assertGreater(anchors[1]["sec"], anchors[0]["sec"] + 1.8)
            for i in range(1, len(shifted)):
                self.assertGreaterEqual(shifted[i]["startSec"], shifted[i - 1]["endSec"] - 0.01)
            self.assertAlmostEqual(shifted[7]["endSec"], 3.9 + 3.8, delta=0.06)

    def test_workshop_bgm_rejects_baked_ambience_when_disabled(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            with self.assertRaises(ValueError):
                sound_design_engine.build_workshop_chapter_bgm(
                    dst_wav=pathlib.Path(td) / "bgm.wav",
                    duration_sec=10.0,
                    mood="workshop",
                    allow_baked_ambience=False,
                    cc0_ambience_wav=pathlib.Path(td) / "amb_water.wav",
                )

    def test_workshop_music_bank_manifest_and_size_cap(self) -> None:
        bank_dir = ROOT / "public" / "audio" / "bpe_workshop"
        manifest_path = bank_dir / "manifest.json"
        self.assertTrue(manifest_path.exists(), "Missing bpe_workshop/manifest.json")
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        tracks = manifest["tracks"]
        self.assertGreaterEqual(len(tracks), 3)
        total_bytes = 0
        for row in tracks:
            p = bank_dir / row["file"]
            self.assertTrue(p.exists(), f"Missing bank track {p}")
            raw = p.read_bytes()
            total_bytes += len(raw)
            self.assertEqual(hashlib.sha256(raw).hexdigest(), row["sha256"])
            self.assertNotIn("cello", str(row.get("sourceUrlOrGenerator", "")).lower())
        self.assertLessEqual(total_bytes, 12 * 1024 * 1024)

    def test_shared_sfx_includes_four_workshop_foley_files(self) -> None:
        sfx_dir = ROOT / "public" / "audio" / "sfx"
        for name in ("chalk_draw.wav", "caliper_click.wav", "breaker_snap.wav", "blueprint_unfold.wav"):
            p = sfx_dir / name
            self.assertTrue(p.exists(), f"Missing workshop foley {name}")
            with wave.open(str(p), "rb") as wf:
                self.assertEqual(wf.getframerate(), 48000)
                self.assertEqual(wf.getnchannels(), 2)
                self.assertGreater(wf.getnframes(), 1000)

    def test_timeline_records_voice_wpm_music_mood_and_no_ambience(self) -> None:
        spec = self._clean_v10_spec()
        spec["chapters"] = spec["chapters"][:1]
        spec["shorts"] = spec["shorts"][:1]

        def fake_synth(text: str, dst_wav: pathlib.Path, **kwargs):
            self.assertTrue(kwargs.get("strict_single_voice"))
            self.assertEqual(kwargs.get("voice"), "Zubenelgenubi")
            _make_wav(dst_wav, dur_s=10.0)
            clean_words = [w for w in episode_audio_builder.strip_control_tags(text).split() if w]
            step = 10.0 / max(1, len(clean_words))
            return {
                "engine": "gemini:gemini-3.8-flash-tts:aistudio",
                "voice": "Zubenelgenubi",
                "account": "acct_1",
                "durationSec": 10.0,
                "alignmentEngine": "faster-whisper",
                "maxInternalSilenceSec": 0.4,
                "words": [{"word": w, "startSec": round(i * step, 3), "endSec": round((i + 1) * step, 3)} for i, w in enumerate(clean_words)],
            }

        def fake_polish(in_wav: pathlib.Path, out_wav: pathlib.Path, expected_words: int, **kwargs):
            out_wav.write_bytes(in_wav.read_bytes())
            return {"ok": True, "inSec": 10.0, "trimSec": 10.0, "outSec": 10.0, "tempo": 1.0, "outWpm": 175.0, "eqApplied": True}

        with tempfile.TemporaryDirectory() as td:
            fake_root = pathlib.Path(td)
            (fake_root / "public" / "audio" / "bpe_workshop").mkdir(parents=True, exist_ok=True)
            with (
                mock.patch.object(episode_audio_builder, "ROOT_DIR", fake_root),
                mock.patch.object(episode_audio_builder, "synthesize_segment", side_effect=fake_synth),
                mock.patch.object(episode_audio_builder, "polish_bpe_narration", side_effect=fake_polish),
                mock.patch.object(episode_audio_builder, "verify_tts_transcript", return_value={"ok": True, "ratio": 1.0, "literalTagLeak": False, "words": None}),
                mock.patch.object(episode_audio_builder, "build_workshop_chapter_bgm", side_effect=lambda dst_wav, **kw: _make_wav(dst_wav, dur_s=5.0)),
            ):
                episode_audio_builder.build_episode_audio(spec, run_srt=False, v10_mode=True)
            tl = json.loads((fake_root / "src" / "data" / "ep17_timeline.json").read_text(encoding="utf-8"))
        ch = tl["chapters"][0]
        sh = tl["shorts"]["short1"]
        self.assertEqual(ch["musicMood"], "workshop")
        self.assertIsNone(ch["ambienceFile"])
        self.assertEqual(ch["segments"][0]["voice"], "Zubenelgenubi")
        self.assertGreater(ch["wpm"], 0)
        self.assertEqual(sh["voice"], "Zubenelgenubi")
        self.assertEqual(sh["musicMood"], "tension")
        self.assertEqual(sh["deliveryPreset"], "hook")
        self.assertIsNone(sh["ambienceFile"])
        self.assertGreater(sh["wpm"], 0)

    def test_v10_lint_rejects_teasers_15_calls_and_null_leadsec(self) -> None:
        spec = self._clean_v10_spec()
        spec["teasers"] = [{"id": "teaser1", "text": "[[BEAT:hook]] " + " ".join(["paradox"] * 90)}]
        spec["shorts"][0]["leadSec"] = None
        errs, _ = episode_audio_builder.lint_episode_script_spec(spec)
        joined = "\n".join(errs)
        self.assertIn("teaser", joined.lower())
        self.assertIn("14", joined)
        self.assertIn("leadSec", joined)

    def test_v10_builder_realigns_post_polish_words_and_splices_pauses_at_prev_word_and_in_shorts(self) -> None:
        spec = self._clean_v10_spec()
        spec["chapters"] = spec["chapters"][:1]
        spec["chapters"][0]["segments"] = spec["chapters"][0]["segments"][:1]
        spec["chapters"][0]["segments"][0]["text"] = "[[BEAT:paradox]] One two three four. [[PAUSE:2.2]] Five six seven eight."
        spec["shorts"] = spec["shorts"][:1]
        spec["shorts"][0]["text"] = "[[BEAT:hook]] One two three. [[PAUSE:1.8]] Four five six."
        realign_calls: list[str] = []

        def fake_synth(text: str, dst_wav: pathlib.Path, **kwargs):
            _make_wav(dst_wav, dur_s=8.0)
            # Deliberately stale raw timings (different from post-polish!)
            ws = episode_audio_builder.strip_control_tags(text).split()
            return {
                "engine": "gemini:gemini-3.8-flash-tts:aistudio",
                "voice": "Zubenelgenubi",
                "account": "acct_1",
                "durationSec": 8.0,
                "alignmentEngine": "faster-whisper",
                "maxInternalSilenceSec": 0.2,
                "words": [{"word": w, "startSec": round(i * 0.9, 3), "endSec": round(i * 0.9 + 0.8, 3)} for i, w in enumerate(ws)],
            }

        def fake_polish(in_wav: pathlib.Path, out_wav: pathlib.Path, expected_words: int, **kwargs):
            _make_wav(out_wav, dur_s=4.0)
            return {"ok": True, "inSec": 8.0, "trimSec": 4.0, "outSec": 4.0, "tempo": 1.0, "outWpm": 175.0, "eqApplied": True}

        def fake_align(wav_path: pathlib.Path, clean_text: str, total_dur_sec: float):
            realign_calls.append(wav_path.name)
            ws = clean_text.split()
            step = total_dur_sec / max(1, len(ws))
            return ([{"word": w, "startSec": round(i * step, 3), "endSec": round((i + 1) * step, 3)} for i, w in enumerate(ws)], "faster-whisper", 0.2)

        with tempfile.TemporaryDirectory() as td:
            fake_root = pathlib.Path(td)
            (fake_root / "public" / "audio" / "bpe_workshop").mkdir(parents=True, exist_ok=True)
            with (
                mock.patch.object(episode_audio_builder, "ROOT_DIR", fake_root),
                mock.patch.object(episode_audio_builder, "synthesize_segment", side_effect=fake_synth),
                mock.patch.object(episode_audio_builder, "polish_bpe_narration", side_effect=fake_polish),
                mock.patch.object(episode_audio_builder, "verify_tts_transcript", return_value={"ok": True, "ratio": 1.0, "literalTagLeak": False, "asrWords": None}),
                mock.patch.object(episode_audio_builder, "align_words_acoustic", side_effect=fake_align),
                mock.patch.object(episode_audio_builder, "build_workshop_chapter_bgm", side_effect=lambda dst_wav, **kw: _make_wav(dst_wav, dur_s=5.0)),
            ):
                spec["metadata"] = {"primaryTitle": "Test"}
                episode_audio_builder.build_episode_audio(spec, run_srt=False, v10_mode=True)
            tl = json.loads((fake_root / "src" / "data" / "ep17_timeline.json").read_text(encoding="utf-8"))
            meta = json.loads((fake_root / "Final" / "Episode 17" / "Ep17_Metadata.json").read_text(encoding="utf-8"))

        # Re-aligned on polished WAV for both chapter segment and Short!
        self.assertGreaterEqual(len(realign_calls), 2, f"Expected post-polish align calls, got {realign_calls}")
        # Chapter pause after word index 3 ("four.", endSec=2.0s post-polish) — NOT word 4 ("Five")
        ch_pause = tl["chapters"][0]["pauses"][0]
        self.assertAlmostEqual(ch_pause["durationSec"], 2.2, delta=0.05)
        self.assertAlmostEqual(ch_pause["sec"], 0.65 + 2.0, delta=0.1)
        # Short duration reflects 4.0s polished + 1.8s spliced pause
        sh_dur = tl["shorts"]["short1"]["durationSec"]
        self.assertAlmostEqual(sh_dur, 5.8, delta=0.1)
        self.assertEqual(meta["pipelineVersion"], "v10")


if __name__ == "__main__":
    unittest.main()
