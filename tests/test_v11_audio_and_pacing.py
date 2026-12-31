"""Tests for Blueprint Earth v11 audible real CC0 music bank, pause bloom, faster tempo & visual-density gates."""

from __future__ import annotations

import hashlib
import json
import pathlib
import sys
import tempfile
import unittest
import wave

import numpy as np
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import audit_v82_pacing as audit  # noqa: E402
import bpe_tts_polish  # noqa: E402
import episode_audio_builder  # noqa: E402
import prep_v3_cutouts  # noqa: E402
import sound_design_engine  # noqa: E402


def _rms_window(wav_path: pathlib.Path, t0: float, t1: float) -> float:
    with wave.open(str(wav_path), "rb") as wf:
        sr = wf.getframerate()
        ch = wf.getnchannels()
        raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float64) / 32768.0
    mono = raw.reshape(-1, ch).mean(axis=1)
    s0 = max(0, int(round(t0 * sr)))
    s1 = min(len(mono), int(round(t1 * sr)))
    seg = mono[s0:s1]
    return float(np.sqrt(np.mean(seg ** 2))) if len(seg) else 0.0


def _make_clean_v11_timeline(ch_wpm: float = 188.0, sh_wpm: float = 176.0, pause_sec: float = 1.2) -> dict:
    chapters = []
    for i in range(1, 7):
        chapters.append(
            {
                "id": f"ch0{i}",
                "durationSec": 90.0,
                "durationFrames": 2700,
                "alignmentEngine": "faster-whisper",
                "maxInternalSilenceSec": 0.6,
                "musicMood": ["workshop", "focus", "tension", "workshop", "focus", "resolve"][i - 1],
                "musicVariant": "b" if i in (4, 5) else "a",
                "ambienceFile": None,
                "wpm": ch_wpm,
                "pauses": [{"sec": 45.0, "frame": 1350, "durationSec": pause_sec}],
                "pauseWindowsSec": [[44.85, 46.45]],
                "segments": [
                    {"id": f"ch0{i}_s1", "voice": "Zubenelgenubi", "engine": "gemini:gemini-3.8-flash-tts:aistudio", "wpm": ch_wpm},
                    {"id": f"ch0{i}_s2", "voice": "Zubenelgenubi", "engine": "gemini:gemini-3.8-flash-tts:aistudio", "wpm": ch_wpm},
                ],
                "beats": [{"id": f"b{k}", "startFrame": k * 540, "durationFrames": 540} for k in range(5)],
                "words": [{"word": "bridge", "startSec": 0.1, "endSec": 0.4}, {"word": "wind", "startSec": 0.5, "endSec": 0.8}],
            }
        )
    shorts = {}
    for s in ("short1", "short2"):
        shorts[s] = {
            "id": s,
            "voice": "Zubenelgenubi",
            "engine": "gemini:gemini-3.8-flash-tts:aistudio",
            "musicMood": "tension",
            "deliveryPreset": "hook",
            "ambienceFile": None,
            "wpm": sh_wpm,
            "durationSec": 54.0,
            "durationFrames": 1620,
            "alignmentEngine": "faster-whisper",
            "maxInternalSilenceSec": 0.4,
            "beats": [
                {
                    "id": "b1",
                    "startFrame": 0,
                    "durationFrames": 540,
                    "subBeats": [{"id": f"sb{k}", "startFrame": k * 90, "durationFrames": 90} for k in range(6)],
                }
            ],
            "words": [{"word": "steel", "startSec": 0.0, "endSec": 0.3}, {"word": "wind", "startSec": 0.35, "endSec": 0.6}],
        }
    return {"episodeCode": "EP19", "pipelineVersion": "v11", "fps": 30, "chapters": chapters, "shorts": shorts}


def _write_clean_v11_ep_dir(ep_dir: pathlib.Path) -> None:
    ep_dir.mkdir(parents=True, exist_ok=True)
    for i in range(1, 7):
        spine = f'<SpecimenSpine activeStageIndex={{{i - 1}}} stressLevel={{0.{i}}} />' if i <= 4 else ""
        tactile = '<BlueprintMapCanvas pins={[]} />' if i == 1 else ('<BlueprintSplitFlap label="G" fromValue="0.4" toValue="44" />' if i == 2 else "")
        overlay = (
            '<BrollStickerCallout stickerSrc="media/ep18/cutout_bolt.png" label="SHEAR BOLT" />'
            if i % 2 == 1
            else '<BrollFloatingChart title="LOAD" bars={[{ label: "A", value: 10, displayValue: "10" }]} />'
        )
        cutout_ref = "cutout_dam.png" if i == 2 else "cutout_bolt.png"
        ch_tsx = f"""
import React from "react";
export const Ep18Chapter0{i} = () => (
  <>
    <CinemaAudioBedV10 narrationFile="a.mp3" bgmFile="b.mp3" baseBgmVolume={{0.42}} />
    <MultiAngleShotDirector shots={{[
      {{ id: "c{i}_s1", startFrame: 0, render: () => <RealWorldProofBeat videoSrc="media/ep18/broll_a{i}.mp4" imageSrc="media/ep18/plate_a{i}.jpg">{overlay}</RealWorldProofBeat> }},
      {{ id: "c{i}_s2", startFrame: 90, render: () => <BlueprintMechanismBeat drawingNumber="DWG-{i}" eyebrow="E" headline="H">{tactile}{spine}</BlueprintMechanismBeat> }},
      {{ id: "c{i}_s3", startFrame: 180, render: () => <BlueprintCompareBeat eyebrow="E" headline="H"><BlueprintSpecCard title="SPEC"><img src="media/ep18/{cutout_ref}" /></BlueprintSpecCard></BlueprintCompareBeat> }},
      {{ id: "c{i}_s4", startFrame: 270, render: () => <RealWorldProofBeat videoSrc="media/ep18/broll_b{i}.mp4" imageSrc="media/ep18/plate_b{i}.jpg" /> }},
      {{ id: "c{i}_s5", startFrame: 360, render: () => <BlueprintMechanismBeat tone="deep-lab" drawingNumber="DWG-{i}B" eyebrow="E" headline="H"><div /></BlueprintMechanismBeat> }}
    ]}} />
  </>
);
"""
        (ep_dir / f"Ep18Chapter0{i}.tsx").write_text(ch_tsx, encoding="utf-8")

    for s in (1, 2):
        sh_tsx = f"""
export const Ep18Short{s}Vertical = () => (
  <>
    <CinemaAudioBedV10 narrationFile="s{s}.mp3" bgmFile="sb{s}.mp3" baseBgmVolume={{0.42}} />
    <MultiAngleShotDirector shots={{[
      {{ id: "s{s}_h", startFrame: 0, render: () => <ShortsParadoxHookV10 videoSrc="media/ep18/broll_a1.mp4" imageSrc="media/ep18/plate_a1.jpg" stickerSrc="media/ep18/cutout_bolt.png" blueprintOverlaySvg={{<svg />}} headline="SNAP" /> }},
      {{ id: "s{s}_w1", startFrame: 100, render: () => <BlueprintMechanismBeat vertical drawingNumber="S{s}" eyebrow="E" headline="H"><div /></BlueprintMechanismBeat> }},
      {{ id: "s{s}_w2", startFrame: 200, render: () => <BlueprintCompareBeat vertical eyebrow="E" headline="H"><div /></BlueprintCompareBeat> }}
    ]}} />
  </>
);
"""
        (ep_dir / f"Ep18Short{s}Vertical.tsx").write_text(sh_tsx, encoding="utf-8")


class TestV11AudioAndPacing(unittest.TestCase):
    def test_v11_cc0_music_bank_has_valid_hashes_and_under_12mb(self) -> None:
        bank_dir = ROOT / "public" / "audio" / "bpe_workshop"
        manifest = json.loads((bank_dir / "manifest.json").read_text(encoding="utf-8"))
        self.assertIn(manifest["version"], ("v11", "v12"))
        self.assertGreaterEqual(len(manifest["tracks"]), 3)
        moods = {t["mood"] for t in manifest["tracks"]}
        self.assertTrue(moods.issuperset({"anchor", "drive", "resolve"}) or moods == {"workshop", "focus", "tension", "resolve"})
        total = 0
        for row in manifest["tracks"]:
            p = bank_dir / row["file"]
            self.assertTrue(p.exists(), f"Missing {p}")
            raw = p.read_bytes()
            total += len(raw)
            self.assertEqual(hashlib.sha256(raw).hexdigest(), row["sha256"])
            self.assertIn("cc0", str(row["license"]).lower())
        self.assertLessEqual(total, 12 * 1024 * 1024)

    def test_workshop_bgm_blooms_in_pauses_and_only_ducks_on_dramatic_silence(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            base_wav = pathlib.Path(td) / "bgm_base.wav"
            bloom_wav = pathlib.Path(td) / "bgm_v11.wav"
            sound_design_engine.build_workshop_chapter_bgm(
                dst_wav=base_wav,
                duration_sec=24.0,
                mood="workshop",
                variant="b",
                pause_windows_sec=None,
                dramatic_silence_sec=None,
            )
            sound_design_engine.build_workshop_chapter_bgm(
                dst_wav=bloom_wav,
                duration_sec=24.0,
                mood="workshop",
                variant="b",
                pause_windows_sec=[(8.0, 10.0)],
                dramatic_silence_sec=[(16.0, 17.5)],
                pause_bloom_gain=1.35,
            )
            rms_base_pause = _rms_window(base_wav, 8.3, 9.7)
            rms_bloom_pause = _rms_window(bloom_wav, 8.3, 9.7)
            rms_base_drop = _rms_window(base_wav, 16.3, 17.2)
            rms_drop = _rms_window(bloom_wav, 16.3, 17.2)
            self.assertGreater(rms_bloom_pause, rms_base_pause * 1.15, f"Expected positive pause bloom ({rms_bloom_pause:.4f} vs {rms_base_pause:.4f})")
            self.assertLess(rms_drop, rms_base_drop * 0.25, f"Expected dramatic silence drop ({rms_drop:.4f} vs {rms_base_drop:.4f})")

    def test_v11_tts_polish_defaults_target_192_wpm_and_tighter_silence(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            sr = 48000
            t = np.arange(int(10.0 * sr), dtype=np.float64) / sr
            sig = 0.3 * np.sin(2.0 * np.pi * 220.0 * t)
            pcm = (np.column_stack((sig, sig)) * 32767.0).astype(np.int16)
            in_wav = pathlib.Path(td) / "slow.wav"
            out_wav = pathlib.Path(td) / "fast.wav"
            with wave.open(str(in_wav), "wb") as wf:
                wf.setnchannels(2)
                wf.setsampwidth(2)
                wf.setframerate(sr)
                wf.writeframes(pcm.tobytes())
            # 29 words in 10s = 174 WPM -> targeting 188 WPM requires ~1.08x tempo (inside v11.3 0.98-1.10x!)
            res = bpe_tts_polish.polish_bpe_narration(in_wav, out_wav, expected_words=29)
            self.assertTrue(res["ok"])
            self.assertGreater(res["tempo"], 1.05)
            self.assertLessEqual(res["tempo"], 1.10)

    def test_v11_script_lint_enforces_crisp_pauses_and_rejects_overlong_stalls(self) -> None:
        extra = " ".join(["Steel holds tight when it's shaped cleanly."] * 17)
        chapters = [
            {
                "id": f"ch0{i}",
                "num": i,
                "title": f"CH {i}",
                "musicMood": ["workshop", "focus", "tension", "workshop", "focus", "resolve"][i - 1],
                "segments": [
                    {"id": f"ch0{i}_s1", "deliveryPreset": "hook" if i == 1 else "workshop", "text": f"[[BEAT:a]] This steel beam didn't crack by accident. [[PAUSE:1.2]] [[BEAT:b]] {extra}"},
                    {"id": f"ch0{i}_s2", "deliveryPreset": "workshop", "text": f"[[BEAT:c]] You can't ignore force flow. [[BEAT:d]] {extra}"},
                ],
            }
            for i in range(1, 7)
        ]
        short_txt = "[[BEAT:hook]] This bolt didn't shear from weight. " + " ".join(["It spun loose fast."] * 40) + " [[BEAT:end]]"
        spec = {
            "episode": "ep18",
            "openingArchetype": "SplitCompareReveal",
            "thumbnailArchetype": "XRayGlowCutaway",
            "title": "Why Steel Bolts Shear",
            "chapters": chapters,
            "shorts": [
                {"id": "short1", "title": "Bolt Shear", "leadSec": 0.0, "musicMood": "tension", "deliveryPreset": "hook", "text": short_txt},
                {"id": "short2", "title": "Wind Slot", "leadSec": 0.0, "musicMood": "workshop", "deliveryPreset": "hook", "text": short_txt},
            ],
        }
        errs, stats = episode_audio_builder.lint_episode_script_spec(spec)
        self.assertEqual(errs, [], f"Expected clean v11 ep18 lint, got: {errs}")
        self.assertTrue(stats["v11Mode"])

        spec["chapters"][0]["segments"][0]["text"] = spec["chapters"][0]["segments"][0]["text"].replace("[[PAUSE:1.2]]", "[[PAUSE:2.2]]")
        bad_errs, _ = episode_audio_builder.lint_episode_script_spec(spec)
        self.assertTrue(any(">1.6s" in e for e in bad_errs), f"Expected v11 overlong pause failure, got: {bad_errs}")

    def test_v11_audit_passes_compliant_ep18_and_catches_broll_overlay_bgm_wpm_and_short_hold_violations(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep18"
            _write_clean_v11_ep_dir(ep_dir)
            tl = _make_clean_v11_timeline()
            errs, stats = audit.audit_v10_craft(tl, ep_dir, v11_mode=True)
            self.assertEqual(errs, [], f"Expected clean v11 ep18 pass, got: {errs}")
            self.assertGreaterEqual(stats["world1Ratio"], 0.45)
            self.assertGreaterEqual(stats["liveBrollRatio"], 0.35)
            self.assertGreaterEqual(stats["blueprintCompareBeats"], 1)
            self.assertGreaterEqual(stats["brollOverlays"], 3)

            # 1. Drop live B-roll from ch03 -> chapter drought fail
            ch3 = ep_dir / "Ep18Chapter03.tsx"
            ch3.write_text(ch3.read_text(encoding="utf-8").replace('videoSrc="media/ep18/broll_b3.mp4" ', ""), encoding="utf-8")
            # 2. Drop baseBgmVolume below 0.35 -> audible BGM floor fail
            ch1 = ep_dir / "Ep18Chapter01.tsx"
            ch1.write_text(ch1.read_text(encoding="utf-8").replace("baseBgmVolume={0.42}", "baseBgmVolume={0.22}"), encoding="utf-8")
            # 3. Inject forbidden full-screen cream DraftingDeskCompareBeat in ch04 -> v11.1 Blueprint Family violation
            ch4 = ep_dir / "Ep18Chapter04.tsx"
            ch4.write_text(ch4.read_text(encoding="utf-8").replace("BlueprintCompareBeat", "DraftingDeskCompareBeat"), encoding="utf-8")
            # 4. Drop Ch WPM below 178, push Short WPM above 186 (too fast!), and add overlong 2.5s pause
            bad_tl = _make_clean_v11_timeline(ch_wpm=170.0, sh_wpm=196.0, pause_sec=2.5)
            bad_tl["shorts"]["short1"]["beats"][0]["subBeats"][0]["durationFrames"] = 135  # 4.5s > 3.6s

            errs_craft, _ = audit.audit_v10_craft(bad_tl, ep_dir, v11_mode=True)
            errs_hold, _ = audit.audit_shot_holds(bad_tl, ep_dir, max_hold_9x16=3.6)
            errs_pre, _ = audit.audit_pre_still_static(bad_tl, ep_dir, allow_blueprint_navy=True, v11_mode=True, max_hold_9x16=3.6)
            joined = "\n".join(errs_craft + errs_hold + errs_pre)
            self.assertIn("b-roll drought", joined.lower())
            self.assertIn("baseBgmVolume", joined)
            self.assertIn("DraftingDeskCompareBeat", joined)
            self.assertIn("178-198", joined)
            self.assertIn("168-186", joined)
            self.assertIn("3.6", joined)
            self.assertIn("overlong", joined.lower())

    def test_prep_v3_cutouts_transparent_alpha_tight_crop(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            src = pathlib.Path(td) / "raw_rgba.png"
            dst = pathlib.Path(td) / "cropped.png"
            im = Image.new("RGBA", (400, 400), (0, 0, 0, 0))
            for y in range(150, 250):
                for x in range(160, 240):
                    im.putpixel((x, y), (200, 155, 84, 255))
            im.save(src)
            info = prep_v3_cutouts.transparent_rgba_crop(src, dst, padding=10)
            self.assertEqual(info["mode"], "transparent-alpha")
            with Image.open(dst) as out:
                self.assertEqual(out.mode, "RGBA")
                self.assertLess(out.size[0], 140)
                self.assertLess(out.size[1], 140)


if __name__ == "__main__":
    unittest.main()
