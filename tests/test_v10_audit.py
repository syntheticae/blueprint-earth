"""Tests for Blueprint Earth v10 automated audit gates inside scripts/audit_v82_pacing.py."""

from __future__ import annotations

import json
import pathlib
import sys
import tempfile
import unittest

import numpy as np
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import audit_v82_pacing as audit  # noqa: E402


def _make_clean_v10_timeline(ep_code: str = "EP17", voice: str = "Zubenelgenubi", engine: str = "gemini:gemini-3.8-flash-tts:aistudio", ch_wpm: float = 175.0, sh_wpm: float = 178.0) -> dict:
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
                "ambienceFile": None,
                "wpm": ch_wpm,
                "pauses": [{"sec": 45.0, "frame": 1350, "durationSec": 2.0}],
                "pauseWindowsSec": [[44.8, 47.2]],
                "segments": [
                    {"id": f"ch0{i}_s1", "voice": voice, "engine": engine, "wpm": ch_wpm},
                    {"id": f"ch0{i}_s2", "voice": voice, "engine": engine, "wpm": ch_wpm},
                ],
                "beats": [{"id": f"b{k}", "startFrame": k * 540, "durationFrames": 540} for k in range(5)],
                "words": [{"word": "bridge", "startSec": 0.1, "endSec": 0.4}, {"word": "wind", "startSec": 0.5, "endSec": 0.8}],
            }
        )
    shorts = {}
    for s in ("short1", "short2"):
        shorts[s] = {
            "id": s,
            "voice": voice,
            "engine": engine,
            "musicMood": "tension",
            "deliveryPreset": "hook",
            "ambienceFile": None,
            "wpm": sh_wpm,
            "durationSec": 55.0,
            "durationFrames": 1650,
            "alignmentEngine": "faster-whisper",
            "maxInternalSilenceSec": 0.5,
            "words": [{"word": "steel", "startSec": 0.0, "endSec": 0.3}, {"word": "wind", "startSec": 0.35, "endSec": 0.6}],
        }
    return {"episodeCode": ep_code, "pipelineVersion": "v10", "fps": 30, "chapters": chapters, "shorts": shorts}


def _write_clean_v10_ep_dir(ep_dir: pathlib.Path) -> None:
    ep_dir.mkdir(parents=True, exist_ok=True)
    for i in range(1, 7):
        spine = f'<SpecimenSpine activeStageIndex={{{i - 1}}} stressLevel={{0.{i}}} />' if i <= 4 else ""
        cad = '<CadModel3D><mesh /></CadModel3D>' if i == 2 else ""
        ch_tsx = f"""
import React from "react";
export const Ep17Chapter0{i} = () => (
  <>
    <CinemaAudioBedV10 narrationFile="a.mp3" bgmFile="b.mp3" sceneFoleyCues={{[{{ startFrame: 10, durationFrames: 45, file: "audio/sfx/chalk_draw.wav", volume: 0.12 }}]}} />
    <MultiAngleShotDirector shots={{[
      {{ id: "c{i}_s1", startFrame: 0, render: () => <BlueprintMechanismBeat drawingNumber="DWG-{i}" eyebrow="E" headline="H"><div /></BlueprintMechanismBeat> }},
      {{ id: "c{i}_s2", startFrame: 90, render: () => <DraftingDeskCompareBeat eyebrow="E" headline="H"><div /></DraftingDeskCompareBeat> }},
      {{ id: "c{i}_s3", startFrame: 180, render: () => <RealWorldProofBeat videoSrc="media/ep17/broll_0{i}.mp4" imageSrc="media/ep17/plate_c{i}.jpg" /> }},
      {{ id: "c{i}_s4", startFrame: 270, render: () => <><CinemaMediaPlate imageSrc="media/ep17/plate_c{i}.jpg" /><CircularMagnifierLoupe imageSrc="media/ep17/plate_c{i}.jpg" /></> }},
      {{ id: "c{i}_s5", startFrame: 360, render: () => <>{spine}{cad}<BlueprintMechanismBeat drawingNumber="DWG-{i}B" eyebrow="E" headline="H"><div /></BlueprintMechanismBeat></> }}
    ]}} />
  </>
);
"""
        (ep_dir / f"Ep17Chapter0{i}.tsx").write_text(ch_tsx, encoding="utf-8")

    for s in (1, 2):
        sh_tsx = f"""
export const Ep17Short{s}Vertical = () => (
  <>
    <CinemaAudioBedV10 narrationFile="s{s}.mp3" bgmFile="sb{s}.mp3" />
    <MultiAngleShotDirector shots={{[
      {{ id: "s{s}_h", startFrame: 0, render: () => <ShortsParadoxHookV10 imageSrc="media/ep17/plate_c1.jpg" blueprintOverlaySvg={{<svg />}} headline="SNAP" /> }},
      {{ id: "s{s}_w1", startFrame: 120, render: () => <BlueprintMechanismBeat vertical drawingNumber="S{s}" eyebrow="E" headline="H"><div /></BlueprintMechanismBeat> }},
      {{ id: "s{s}_w2", startFrame: 300, render: () => <DraftingDeskCompareBeat vertical eyebrow="E" headline="H"><div /></DraftingDeskCompareBeat> }},
      {{ id: "s{s}_d", startFrame: 480, render: () => <DepthLayeredHero fgBottomPx={{640}} /> }}
    ]}} />
  </>
);
"""
        (ep_dir / f"Ep17Short{s}Vertical.tsx").write_text(sh_tsx, encoding="utf-8")


class TestV10Audit(unittest.TestCase):
    def test_plate_dedup_passes_loupe_and_fallback_but_fails_four_distinct_shots(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep17"
            _write_clean_v10_ep_dir(ep_dir)
            # plate_c1.jpg appears 3 times in ch01 source (1 video fallback + 1 loupe bg + 1 loupe zoom) across 2 distinct shots -> PASS
            errs, stats = audit.audit_v10_craft(_make_clean_v10_timeline(), ep_dir)
            self.assertEqual(errs, [], f"Expected compliant v10 fixture to pass, got: {errs}")
            self.assertLessEqual(stats["plateShotCounts"]["plate_c1.jpg"], 3)

            # Now place plate_c1.jpg in 4 distinct shots -> FAIL
            extra = ep_dir / "Ep17Chapter02.tsx"
            txt = extra.read_text(encoding="utf-8").replace("plate_c2.jpg", "plate_c1.jpg")
            extra.write_text(txt, encoding="utf-8")
            errs2, _ = audit.audit_v10_craft(_make_clean_v10_timeline(), ep_dir)
            self.assertTrue(any("plate_c1.jpg" in e and "> 3" in e for e in errs2), f"Expected plate reuse failure, got: {errs2}")

    def test_ambience_file_or_bed_v9_hard_fails_v10(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep17"
            _write_clean_v10_ep_dir(ep_dir)
            tl = _make_clean_v10_timeline()
            tl["chapters"][0]["ambienceFile"] = "audio/cc0_bank/amb_waterfall_roar.mp3"
            errs, _ = audit.audit_v10_craft(tl, ep_dir)
            self.assertTrue(any("ambienceFile" in e for e in errs), f"Expected ambienceFile fail, got: {errs}")

            ch1 = ep_dir / "Ep17Chapter01.tsx"
            ch1.write_text(ch1.read_text(encoding="utf-8").replace("CinemaAudioBedV10", "CinemaAudioBedV9"), encoding="utf-8")
            errs2, _ = audit.audit_v10_craft(_make_clean_v10_timeline(), ep_dir)
            self.assertTrue(any("CinemaAudioBedV9" in e for e in errs2), f"Expected CinemaAudioBedV9 fail, got: {errs2}")

    def test_specimen_spine_progression_requires_four_increasing_chapters(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep17"
            _write_clean_v10_ep_dir(ep_dir)
            ch4 = ep_dir / "Ep17Chapter04.tsx"
            # Non-increasing stage index (3 -> 2 duplicate)
            ch4.write_text(ch4.read_text(encoding="utf-8").replace("activeStageIndex={3}", "activeStageIndex={2}"), encoding="utf-8")
            errs, _ = audit.audit_v10_craft(_make_clean_v10_timeline(), ep_dir)
            self.assertTrue(any("SpecimenSpine" in e for e in errs), f"Expected SpecimenSpine progression fail, got: {errs}")

    def test_voice_lock_rejects_charon_vertex_and_out_of_band_wpm(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep17"
            _write_clean_v10_ep_dir(ep_dir)
            errs_v, _ = audit.audit_v10_craft(_make_clean_v10_timeline(voice="Charon"), ep_dir)
            self.assertTrue(any("Zubenelgenubi" in e for e in errs_v))
            errs_vx, _ = audit.audit_v10_craft(_make_clean_v10_timeline(engine="gemini:gemini-3.8-flash-tts:vertex"), ep_dir)
            self.assertTrue(any("aistudio" in e for e in errs_vx))
            errs_cw, _ = audit.audit_v10_craft(_make_clean_v10_timeline(ch_wpm=145.0), ep_dir)
            self.assertTrue(any("164" in e and "184" in e for e in errs_cw))
            errs_sw, _ = audit.audit_v10_craft(_make_clean_v10_timeline(sh_wpm=198.0), ep_dir)
            self.assertTrue(any("168" in e and "188" in e for e in errs_sw))

    def test_shorts_missing_paradox_hook_or_world_parity_fails(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep17"
            _write_clean_v10_ep_dir(ep_dir)
            s1 = ep_dir / "Ep17Short1Vertical.tsx"
            s1.write_text(s1.read_text(encoding="utf-8").replace("ShortsParadoxHookV10", "CinemaMediaPlate"), encoding="utf-8")
            errs, _ = audit.audit_v10_craft(_make_clean_v10_timeline(), ep_dir)
            self.assertTrue(any("ShortsParadoxHookV10" in e for e in errs), f"Expected hook fail, got: {errs}")

            _write_clean_v10_ep_dir(ep_dir)
            s2 = ep_dir / "Ep17Short2Vertical.tsx"
            s2.write_text(s2.read_text(encoding="utf-8").replace("DraftingDeskCompareBeat", "CinemaMediaPlate"), encoding="utf-8")
            errs2, _ = audit.audit_v10_craft(_make_clean_v10_timeline(), ep_dir)
            self.assertTrue(any("DraftingDeskCompareBeat" in e for e in errs2), f"Expected World-2 Short parity fail, got: {errs2}")

    def test_brightness_exempts_world1_blueprint_but_fails_murky_world3_photos(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            sd = pathlib.Path(td)
            # 3 navy #0E2A4D World 1 stills (Y~38.6) + 2 bright #F4F1EA World 2 stills (Y~241) + 1 bright World 3 photo
            for i in range(3):
                Image.new("RGB", (64, 36), (14, 42, 77)).save(sd / f"ch0{i+1}_blueprint.jpg")
            for i in range(2):
                Image.new("RGB", (64, 36), (244, 241, 234)).save(sd / f"ch0{i+4}_desk.jpg")
            Image.new("RGB", (64, 36), (120, 128, 138)).save(sd / "ch06_photo.jpg")
            errs, _ = audit.audit_still_brightness(sd, exempt_world1_blueprint=True)
            self.assertEqual(errs, [], f"Expected World 1 #0E2A4D exempt pass, got: {errs}")

            # Now make World 3 photo dark murky gray (Y=30, not navy blueprint)
            Image.new("RGB", (64, 36), (30, 30, 30)).save(sd / "ch06_photo.jpg")
            Image.new("RGB", (64, 36), (32, 32, 32)).save(sd / "ch05_photo.jpg")
            errs2, _ = audit.audit_still_brightness(sd, exempt_world1_blueprint=True)
            self.assertTrue(any("murky" in e.lower() for e in errs2), f"Expected murky World 3 photo fail, got: {errs2}")

    def test_intentional_pause_exempted_from_dead_air_lint(self) -> None:
        tl = _make_clean_v10_timeline()
        tl["chapters"][0]["maxInternalSilenceSec"] = 2.1
        errs_ok = audit.audit_timeline_sync(tl, exempt_intentional_pauses=True)
        self.assertEqual(errs_ok, [])

        tl_bad = _make_clean_v10_timeline()
        tl_bad["chapters"][0]["maxInternalSilenceSec"] = 2.1
        tl_bad["chapters"][0]["pauses"] = []
        tl_bad["chapters"][0]["pauseWindowsSec"] = []
        errs_bad = audit.audit_timeline_sync(tl_bad, exempt_intentional_pauses=True)
        self.assertTrue(any("maxInternalSilenceSec" in e for e in errs_bad))

    def test_v10_symbol_aliasing_satisfies_v9_craft_requirements(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = pathlib.Path(td)
            ep_dir = root / "ep17"
            final_dir = root / "Final" / "Episode 17"
            final_dir.mkdir(parents=True, exist_ok=True)
            (final_dir / "Ep17_Master_16x9.en.srt").write_text("1\n00:00:00,000 --> 00:00:02,000\nHi\n", encoding="utf-8")
            (final_dir / "Ep17_Master_16x9.id.srt").write_text("1\n00:00:00,000 --> 00:00:02,000\nHalo\n", encoding="utf-8")
            _write_clean_v10_ep_dir(ep_dir)
            errs, _ = audit.audit_v9_craft(_make_clean_v10_timeline(), ep_dir, root / "Final", v10_aliases=True)
            self.assertFalse(any("diversity violation" in e for e in errs), f"v10 aliases must satisfy v9 diversity: {errs}")

    def test_pre_still_allows_blueprint_navy_sim_but_rejects_pitch_black_sim(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep17"
            _write_clean_v10_ep_dir(ep_dir)
            (ep_dir / "Ep17Sims.tsx").write_text(
                'export const GoodSim = () => <div style={{ backgroundColor: "#0E2A4D" }} />;',
                encoding="utf-8",
            )
            errs_navy, _ = audit.audit_pre_still_static(_make_clean_v10_timeline(), ep_dir, allow_blueprint_navy=True)
            self.assertFalse(any("dark-sim dominance" in e for e in errs_navy), f"#0E2A4D must pass: {errs_navy}")

            (ep_dir / "Ep17Sims.tsx").write_text(
                'export const MurkySim = () => <div style={{ backgroundColor: "#081222" }} />;',
                encoding="utf-8",
            )
            errs_murky, _ = audit.audit_pre_still_static(_make_clean_v10_timeline(), ep_dir, allow_blueprint_navy=True)
            self.assertTrue(any("dark-sim dominance" in e for e in errs_murky), f"#081222 must fail: {errs_murky}")

    def test_v10_audit_catches_missing_wpm_mood_foley_cue3_nonvertical_short_and_fallback_pause(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep17"
            _write_clean_v10_ep_dir(ep_dir)
            # Reordered SpecimenSpine callback before activeStageIndex must STILL PASS
            ch1 = ep_dir / "Ep17Chapter01.tsx"
            ch1.write_text(
                ch1.read_text(encoding="utf-8").replace(
                    '<SpecimenSpine activeStageIndex={0} stressLevel={0.1} />',
                    '<SpecimenSpine renderSpecimenSvg={() => <svg />} activeStageIndex={0} stressLevel={0.1} />',
                ),
                encoding="utf-8",
            )
            ok_errs, _ = audit.audit_v10_craft(_make_clean_v10_timeline(), ep_dir)
            self.assertFalse(any("SpecimenSpine" in e for e in ok_errs), f"Reordered SpecimenSpine must pass: {ok_errs}")

            # 3rd foley cue violating volume/duration must fail even far after sceneFoleyCues
            ch2 = ep_dir / "Ep17Chapter02.tsx"
            ch2.write_text(
                ch2.read_text(encoding="utf-8").replace(
                    'sceneFoleyCues={[{ startFrame: 10, durationFrames: 45, file: "audio/sfx/chalk_draw.wav", volume: 0.12 }]}',
                    'sceneFoleyCues={[{ startFrame: 10, durationFrames: 30, file: "audio/sfx/chalk_draw.wav", volume: 0.10 }, { startFrame: 60, durationFrames: 30, file: "audio/sfx/chalk_draw.wav", volume: 0.10 }, { startFrame: 120, volume: 0.45, durationFrames: 200, file: "audio/sfx/chalk_draw.wav" }]}',
                ),
                encoding="utf-8",
            )
            # Short missing vertical prop must fail
            s1 = ep_dir / "Ep17Short1Vertical.tsx"
            s1.write_text(s1.read_text(encoding="utf-8").replace("BlueprintMechanismBeat vertical", "BlueprintMechanismBeat"), encoding="utf-8")

            tl_missing = _make_clean_v10_timeline()
            tl_missing["chapters"][0]["wpm"] = None
            tl_missing["chapters"][0].pop("musicMood")
            tl_missing["shorts"]["short1"]["wpm"] = None
            errs, _ = audit.audit_v10_craft(tl_missing, ep_dir)
            joined = "\n".join(errs)
            self.assertIn("200", joined)
            self.assertIn("0.45", joined)
            self.assertIn("vertical", joined.lower())
            self.assertIn("wpm", joined.lower())
            self.assertIn("musicMood", joined)

            # Fallback pauseWindowsSec (with empty pauses[]) must NOT widen dead-air ceiling
            tl_fb = _make_clean_v10_timeline()
            tl_fb["chapters"][0]["pauses"] = []
            tl_fb["chapters"][0]["pauseWindowsSec"] = [[30.0, 32.5]]
            tl_fb["chapters"][0]["maxInternalSilenceSec"] = 2.2
            fb_errs = audit.audit_timeline_sync(tl_fb, exempt_intentional_pauses=True)
            self.assertTrue(any("maxInternalSilenceSec" in e for e in fb_errs), f"Synthetic fallback must not exempt dead air: {fb_errs}")


if __name__ == "__main__":
    unittest.main()
