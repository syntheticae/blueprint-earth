"""TDD unit tests for Blueprint Earth v12.4 deterministic <2s pre-flight gates, Pass-1 WPM lock, Gate-A sheet & B-roll health."""

from __future__ import annotations

import json
import pathlib
import subprocess
import sys
import tempfile
import unittest
import wave
from unittest import mock

import numpy as np
from PIL import Image, ImageDraw

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import audit_script_craft as craft  # noqa: E402
import audit_v82_pacing as audit  # noqa: E402
import bpe_tts_polish as polish  # noqa: E402
import broll_fetcher  # noqa: E402
import episode_audio_builder as builder  # noqa: E402
import qa_thumbnail  # noqa: E402


def _make_wav_with_gaps(path: pathlib.Path, chunks: list[tuple[bool, float]], sr: int = 48000) -> None:
    parts: list[np.ndarray] = []
    for is_tone, dur_s in chunks:
        n = int(round(dur_s * sr))
        if is_tone:
            t = np.arange(n, dtype=np.float64) / sr
            sig = 0.35 * np.sin(2.0 * np.pi * 240.0 * t)
            parts.append((np.column_stack((sig, sig)) * 32767.0).astype(np.int16))
        else:
            parts.append(np.zeros((n, 2), dtype=np.int16))
    data = np.concatenate(parts, axis=0)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(data.tobytes())


def _make_clean_ep23_spec() -> dict:
    ch_texts = [
        (
            "[[BEAT:a]] Why would your 400-meter titanium cable snap before dawn unless crews cut grooves first? "
            "Tap the steel flange with your wrench and you'll hear a ringing hum across the deck. "
            "[[PAUSE:1.1]] [[BEAT:b]] Engineers tested three alloys in winter wind tunnels and found thermal tension drove the break. "
            "Each strut stretches slightly under afternoon sun. Then midnight cold pulls every bolt tight again. "
            "Wait until you inspect the anchor joint under load."
        ),
        (
            "[[BEAT:a]] Walk down inside the anchorage tunnel and you'll feel cold river air rushing past concrete ribs. "
            "Most crews assume thicker bolts solve fatigue easily. [[PAUSE:1.1]] [[BEAT:b]] They don't. "
            "A stiffer plate concentrates bending stress right at the thread root. "
            "So metallurgists cut curved relief grooves around each collar to spread the pull across ten millimeters."
        ),
        (
            "[[BEAT:a]] Measure the tension wave across two sensors and you'll spot a hidden oscillation at four hertz. "
            "Thermal expansion adds 12.40 millimeters by noon, while wind uplift pulls back 4.10 millimeters. "
            "[[PAUSE:1.2]] [[BEAT:b]] Together they leave a net 8.30 millimeters of daily travel across the roller shoe. "
            "Without bronze slide bearings, that steady creep grinds granite blocks into powder."
        ),
        (
            "[[BEAT:a]] Climb inside the tower saddle and you'll see grooved steel tracks resting on forged rollers. "
            "In 1984 inspectors spotted tiny hairline fractures along the outer rim. [[PAUSE:1.1]] [[BEAT:b]] "
            "Crews lifted the main span by six millimeters using hydraulic jacks and swapped in tougher nickel steel. "
            "That overnight lift saved the whole crossing from an emergency shutdown."
        ),
        (
            "[[BEAT:a]] Look closely at the hydraulic dampers bolted beneath the deck edge when a storm hits. "
            "Oil squeezes through calibrated brass ports and turns kinetic sway into harmless warmth. [[PAUSE:1.1]] [[BEAT:b]] "
            "Instead of fighting gust energy with rigid girders, you bleed the energy away before resonance builds. "
            "Modern sensors monitor each piston fifty times per second."
        ),
        (
            "[[BEAT:a]] Drive across that harbor bridge at rush hour and you'll never feel the deck gliding on bronze pads. "
            "Every layer works silently together: curved stress grooves, hydraulic dampers, and temperature-tuned rollers. "
            "[[PAUSE:1.2]] [[BEAT:b]] Next time traffic stops mid-span, remember the concrete under your tires is moving by design."
        ),
    ]
    filler_sentences = [
        "Crews log strain readings before sunrise.",
        "Steel responds rapidly when wind shifts north.",
        "Inspectors check torque marks with brass gauges.",
        "Water drains cleanly through slotted deck joints.",
        "Temperature drops fast above tidal channels.",
        "Sensors catch tiny vibrations hours before trouble.",
        "Bolts hold steady when shear paths stay balanced.",
        "Gravity pulls straight down through twin caissons.",
        "Engineers trust measurements over rough guesses.",
        "Night patrols inspect every anchor chamber carefully.",
        "You can hear cables singing during coastal gales.",
        "Cold iron contracts steadily until dawn breaks.",
    ]
    pad_ch = " ".join(filler_sentences * 2)

    sh1 = (
        "[[BEAT:hook]] Why would your 400-meter steel cable snap before dawn unless crews cut grooves first? "
        "[[BEAT:a]] Engineers once bolted rigid anchor plates onto suspension towers and watched cracks appear within months. "
        "You'd think thicker iron holds better under winter gusts, yet rigid edges trap bending force in one narrow thread root. "
        "[[PAUSE:0.55]] [[BEAT:b]] Microscopic pits grow with every heavy truck crossing the main deck in freezing weather. "
        "Instead of adding heavier bolts, bridge builders carve curved relief grooves around each collar to guide tension smoothly into the concrete block. "
        "[[PAUSE:0.55]] [[BEAT:c]] Peak surface stress drops by forty percent without adding extra alloy or widening the tower saddle. "
        "Inspectors measure calm strain across every winter storm cycle now, and acoustic probes confirm zero crack growth inside the collar. "
        "Watch how tension bends around that tiny curved notch and you'll immediately spot the answer to"
    )
    sh2 = (
        "[[BEAT:hook]] Crews grease your 80-ton bridge cables before bolting them shut, yet how does oil stop failure? "
        "[[BEAT:a]] On a dry tower saddle, afternoon sun stretches the steel span while freezing night air pulls every wire backward. "
        "If steel strands lock tightly against bare iron, shear forces shred individual wires over years of coastal storms. "
        "[[PAUSE:0.55]] [[BEAT:b]] So maintenance teams seat the whole cable bundle on bronze slide pads coated with marine grease. "
        "Every day the bridge glides smoothly across its tower without snapping a single rivet or cracking the granite seat below. "
        "Maintenance crews replenish that thin grease film during routine spring inspections so friction stays negligible year after year. "
        "[[PAUSE:0.55]] [[BEAT:c]] Letting massive iron move freely instead of fighting thermal force keeps harbor crossings standing for a full century. "
        "Down on the cold river dock it sounds completely backwards at first:"
    )
    return {
        "episode": "ep23",
        "pipelineVersion": "v12.4",
        "title": "400m Bridge Cables That Snap Unless Cut",
        "openingArchetype": "BlueprintUnfoldStage",
        "thumbnailFamily": "MacroStructuralCutaway",
        "bgmActs": [{"track": "bgm_bpe_anchor.mp3", "chapters": [f"ch0{i}" for i in range(1, 7)]}],
        "chapters": [
            {
                "id": f"ch0{i}",
                "num": i,
                "title": f"CH {i}",
                "segments": [
                    {"id": f"ch0{i}_s1", "deliveryPreset": "hook" if i == 1 else "workshop", "text": f"{txt} {pad_ch}"},
                    {"id": f"ch0{i}_s2", "deliveryPreset": "workshop", "text": f"[[BEAT:c]] Engineers verify that balance daily. [[BEAT:d]] {pad_ch}"},
                ],
            }
            for i, txt in enumerate(ch_texts, start=1)
        ],
        "shorts": [
            {"id": "short1", "title": "The Grooves Saving Bridge Cables", "leadSec": 0.0, "deliveryPreset": "hook", "bgmTrack": "bgm_bpe_anchor.mp3", "text": sh1},
            {"id": "short2", "title": "Why Suspension Bridges Slide on Grease", "leadSec": 0.0, "deliveryPreset": "hook", "bgmTrack": "bgm_bpe_drive.mp3", "text": sh2},
        ],
    }


class TestV124PreflightGates(unittest.TestCase):
    def test_audit_script_craft_v124_strict_clean_and_all_failure_modes(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            reg = pathlib.Path(td) / "episode_registry.json"
            reg.write_text(
                json.dumps(
                    {
                        "episodes": [
                            {
                                "id": "ep22",
                                "status": "completed",
                                "title": "38 Microseconds Would Break GPS by 11km Daily",
                                "bgmActs": ["bgm_bpe_resolve.mp3"],
                                "openingHook": "Tap your map app on a coastal bridge and watch your lane stay locked.",
                            }
                        ]
                    }
                ),
                encoding="utf-8",
            )
            clean_spec = _make_clean_ep23_spec()
            errs, warns, rep = craft.audit_script_craft(clean_spec, strict=True, registry_path=reg)
            self.assertEqual(errs, [], f"Expected clean ep23 spec to pass v12.4 craft gate, got errors={errs}, warns={warns}")
            self.assertTrue(rep["v124Strict"])
            self.assertEqual(rep["shorts"]["short1"]["microPauseCount"], 2)

            # Now inject ALL v12.4 defects and verify each is caught!
            bad = _make_clean_ep23_spec()
            # 1. Prev-ep Ch01 opener clone + self-answering hook + low curiosity + TTS raw symbols + single cliché + §1 not-just + §3 fundamentally + monotony + arithmetic rounding clash
            bad["chapters"][0]["segments"][0]["text"] = (
                "[[BEAT:a]] Tap your map app because 10.23 MHz clocks run at 300°C with 38 μs drift and 4.46E-10 error. "
                "It's not just metal, it's physics. It isn't just bolts, it's geometry. Fundamentally every single cable failed. "
                "The beam bends fast. The beam shakes hard. The beam cracks cleanly. "
                "Speed slows by 7.2 microseconds while gravity speeds by 45.9 microseconds, giving a net 38.6 microseconds drift. "
                "[[BEAT:b]] You check the gauge."
            )
            # 2. Structural Short1/Short2 clone + Short <130w + missing micro-pauses + lazy loop tail
            bad["shorts"][0]["text"] = (
                "[[BEAT:hook]] Why does steel fail here because water hits it? "
                "This short has way too few words and zero pauses leaving one question."
            )
            bad["shorts"][1]["text"] = (
                "[[BEAT:hook]] Why would concrete crack here? "
                + " ".join(["Steel carries heavy load cleanly."] * 32)
            )
            reg.write_text(
                json.dumps(
                    {
                        "episodes": [
                            {
                                "id": "ep22",
                                "status": "completed",
                                "title": "38 Microseconds Would Break GPS by 11km Daily",
                                "bgmActs": ["bgm_bpe_resolve.mp3"],
                                "openingHook": "Tap your map app on a crowded bridge.",
                            }
                        ]
                    }
                ),
                encoding="utf-8",
            )
            b_errs, b_warns, b_rep = craft.audit_script_craft(bad, strict=True, registry_path=reg)
            joined_e = "\n".join(b_errs)
            joined_w = "\n".join(b_warns)
            self.assertIn("answers itself", joined_e.lower())
            self.assertIn("curiosity", joined_e.lower())
            self.assertIn("not just", joined_e.lower())
            self.assertIn("cliché", joined_e.lower())
            self.assertIn("monotony", joined_e.lower())
            self.assertIn("tts pronunciation hazard", joined_e.lower())
            self.assertIn("prev-episode ch01 opener clone", joined_e.lower())
            self.assertIn("structural short opener clone", joined_e.lower())
            self.assertIn("micro-pause", joined_e.lower())
            self.assertIn("< 130 floor", joined_e)
            self.assertIn("arithmetic rounding clash", joined_w.lower())
            self.assertTrue(len(b_rep["ttsSymbolHits"]) >= 3)

    def test_episode_audio_builder_v124_promotes_craft_and_short_subscript_checks(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            reg = pathlib.Path(td) / "episode_registry.json"
            reg.write_text(
                json.dumps({"episodes": [{"id": "ep22", "status": "completed", "bgmActs": ["bgm_bpe_resolve.mp3"]}]}),
                encoding="utf-8",
            )
            spec = _make_clean_ep23_spec()
            spec["shorts"][0]["text"] = spec["shorts"][0]["text"].replace("forty percent", "P_v at 38 μs")
            spec["shorts"][0]["text"] = spec["shorts"][0]["text"].replace("[[PAUSE:0.55]]", "")
            errs, stats = builder.lint_episode_script_spec(spec, registry_path=reg)
            joined = "\n".join(errs)
            self.assertTrue(stats["v124StrictCraft"])
            self.assertIn("raw underscore token", joined)
            self.assertIn("TTS pronunciation hazard", joined)
            self.assertIn("micro-pause", joined)

    def test_bpe_tts_polish_adaptive_018_silence_and_apad_compensation(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            # 1. Slow read with 0.23s pauses -> adaptive 0.18s trim fires and recovers WPM cleanly
            in_wav = pathlib.Path(td) / "slow_gaps.wav"
            out_wav = pathlib.Path(td) / "pol.wav"
            chunks: list[tuple[bool, float]] = []
            for _ in range(12):
                chunks.append((True, 0.55))
                chunks.append((False, 0.23))
            chunks.append((True, 0.55))
            _make_wav_with_gaps(in_wav, chunks)
            # 27 words in ~9.91s = ~163.5 WPM raw (< 188 / 1.10 = 170.9 -> triggers adaptive 0.18s silence trim!)
            res = polish.polish_bpe_narration(
                in_wav,
                out_wav,
                expected_words=27,
                target_wpm=188.0,
                min_tempo=0.86,
                max_tempo=1.15,
                max_silence=0.25,
            )
            self.assertTrue(res["ok"])
            self.assertTrue(res["adaptiveSilenceUsed"], f"Expected adaptive 0.18s trim on slow read: {res}")
            self.assertEqual(res["usedMaxSilence"], 0.18)
            self.assertGreaterEqual(res["outWpm"], 186.0, res)
            self.assertLessEqual(res["outWpm"], 190.0, res)

            # 2. Unclamped take: exact +0.14s apad compensation hits 188.0 WPM squarely (no -0.7 WPM drag!)
            in2 = pathlib.Path(td) / "unclamped.wav"
            out2 = pathlib.Path(td) / "pol2.wav"
            _make_wav_with_gaps(in2, [(True, 10.0)])
            res2 = polish.polish_bpe_narration(in2, out2, expected_words=29, target_wpm=188.0, min_tempo=0.86, max_tempo=1.15)
            self.assertAlmostEqual(res2["outWpm"], 188.0, delta=0.5, msg=f"apad compensation should hit 188.0 exact: {res2}")

    def test_builder_true_active_speech_ch_wpm_and_short_wpm_retry(self) -> None:
        spec = _make_clean_ep23_spec()
        spec["chapters"] = spec["chapters"][:1]
        spec["chapters"][0]["leadSec"] = 0.80
        spec["chapters"][0]["segments"][0]["gapAfter"] = 0.70
        spec["chapters"][0]["segments"][1]["gapAfter"] = 0.70
        spec["shorts"] = spec["shorts"][:1]

        short_attempts = {"n": 0}

        def fake_synth(text: str, dst_wav: pathlib.Path, **kwargs):
            _make_wav_with_gaps(dst_wav, [(True, 10.0)])
            clean_words = [w for w in builder.strip_control_tags(text).split() if w]
            step = 10.0 / max(1, len(clean_words))
            return {
                "engine": "gemini:gemini-3.8-flash-tts:aistudio",
                "voice": "Zubenelgenubi",
                "account": "acct_1",
                "durationSec": 10.0,
                "alignmentEngine": "faster-whisper",
                "maxInternalSilenceSec": 0.2,
                "words": [{"word": w, "startSec": round(i * step, 3), "endSec": round((i + 1) * step, 3)} for i, w in enumerate(clean_words)],
            }

        def fake_polish(in_wav: pathlib.Path, out_wav: pathlib.Path, expected_words: int, **kwargs):
            is_short = "short1" in out_wav.name
            target = kwargs.get("target_wpm", 188.0)
            if is_short:
                short_attempts["n"] += 1
                # Attempt 0: drifts > 8 WPM (162 vs 176) -> must auto-retry! Attempt 1: locks at 176.0!
                wpm_out = 162.0 if short_attempts["n"] == 1 else 176.0
                out_sec = (expected_words / wpm_out) * 60.0
            else:
                wpm_out = target
                out_sec = (expected_words / wpm_out) * 60.0
            _make_wav_with_gaps(out_wav, [(True, min(12.0, out_sec))])
            return {
                "ok": True,
                "inSec": 10.0,
                "trimSec": out_sec,
                "trimWpm": round(wpm_out / 1.05, 1),
                "outSec": out_sec,
                "tempo": 1.05,
                "outWpm": wpm_out,
                "eqApplied": True,
            }

        def fake_align(wav_path: pathlib.Path, clean_text: str, total_dur_sec: float):
            ws = [w for w in clean_text.split() if w]
            step = total_dur_sec / max(1, len(ws))
            return ([{"word": w, "startSec": round(i * step, 3), "endSec": round((i + 1) * step, 3)} for i, w in enumerate(ws)], "faster-whisper", 0.2)

        def fake_splice(src_wav: pathlib.Path, dst_wav: pathlib.Path, words: list[dict], pauses: list[dict]):
            dst_wav.write_bytes(src_wav.read_bytes())
            # Preserve synthetic exact outSec + spliced pauses so ch_wpm math is deterministic
            base_dur = float(words[-1]["endSec"]) if words else 10.0
            p_total = sum(float(p["durationSec"]) for p in pauses)
            anchors = [{"sec": 2.0, "frame": 60, "durationSec": float(p["durationSec"])} for p in pauses]
            return round(base_dur + p_total, 4), words, anchors

        with tempfile.TemporaryDirectory() as td:
            fake_root = pathlib.Path(td)
            (fake_root / "public" / "audio" / "bpe_workshop").mkdir(parents=True, exist_ok=True)
            import episode_timer  # noqa: E402
            with (
                mock.patch.object(episode_timer, "ROOT_DIR", fake_root),
                mock.patch.object(builder, "ROOT_DIR", fake_root),
                mock.patch.object(builder, "synthesize_segment", side_effect=fake_synth),
                mock.patch.object(builder, "polish_bpe_narration", side_effect=fake_polish),
                mock.patch.object(builder, "verify_tts_transcript", return_value={"ok": True, "ratio": 1.0, "literalTagLeak": False}),
                mock.patch.object(builder, "align_words_acoustic", side_effect=fake_align),
                mock.patch.object(builder, "splice_pauses_into_wav", side_effect=fake_splice),
            ):
                builder.build_episode_audio(spec, run_srt=False, v12_mode=True)
            tl = json.loads((fake_root / "src" / "data" / "ep23_timeline.json").read_text(encoding="utf-8"))

        # Short retried once on 162 WPM (>8 WPM drift) and persisted trimWpm + polishTempo!
        self.assertEqual(short_attempts["n"], 2, "Short must auto-retry when wpm_drift > 8.0")
        sh = tl["shorts"]["short1"]
        self.assertEqual(sh["wpm"], 176.0)
        self.assertIsNotNone(sh["trimWpm"])
        self.assertEqual(sh["polishTempo"], 1.05)
        # Chapter ch_wpm excludes 0.80s leadSec + 1.40s gapAfter silences -> stays right at ~188 WPM!
        self.assertAlmostEqual(tl["chapters"][0]["wpm"], 188.0, delta=1.5)

    def test_qa_thumbnail_preflight_checks_and_compare_gate_a_sheet(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            td_p = pathlib.Path(td)
            # 1. Clean dark space photo with calm bottom-right
            clean_im = Image.new("RGB", (1280, 720), (14, 18, 26))
            ImageDraw.Draw(clean_im).ellipse([420, 140, 860, 580], fill=(215, 165, 55))
            pf_clean = qa_thumbnail.analyze_thumbnail_image(clean_im)
            self.assertEqual(pf_clean["warnings"], [], f"Expected clean thumbnail preflight, got {pf_clean}")

            # 2. Busy bottom-right 140x44 + cream background + neon cyan laser
            busy_im = Image.new("RGB", (1280, 720), (246, 242, 232))  # cream paper >35%
            d = ImageDraw.Draw(busy_im)
            # Bright neon cyan stripe (>2.5% area)
            d.rectangle([0, 0, 1280, 60], fill=(0, 245, 255))
            # High-contrast stripes inside bottom-right 140x44
            for x in range(1140, 1280, 6):
                d.line([(x, 676), (x, 720)], fill=(10, 10, 10), width=3)
            pf_bad = qa_thumbnail.analyze_thumbnail_image(busy_im)
            self.assertTrue(pf_bad["safeZoneBusy"])
            self.assertGreater(pf_bad["creamPaperRatio"], 0.35)
            self.assertGreater(pf_bad["neonLaserRatio"], 0.025)
            self.assertGreaterEqual(len(pf_bad["warnings"]), 3)

            # 3. Title/thumb overlap fail vs pass
            tc_ok = qa_thumbnail.check_title_thumb_pair("400m Bridge Cables That Snap Unless Cut", "ZERO MARGIN")
            self.assertTrue(tc_ok["pass"], tc_ok)
            tc_bad = qa_thumbnail.check_title_thumb_pair("400m Bridge Cables That Snap Unless Cut", "BRIDGE CABLES SNAP NOW")
            self.assertFalse(tc_bad["pass"])
            self.assertTrue(any("overlap" in e.lower() or "3 word" in e.lower() for e in tc_bad["errors"]))

            # 4. --compare builds ONE compact Ep23_GateA_Sheet.jpg with prev thumbs
            p_a = td_p / "optA.png"
            p_b = td_p / "optB.png"
            prev1 = td_p / "ep20.png"
            clean_im.save(p_a)
            busy_im.save(p_b)
            clean_im.save(prev1)
            import episode_timer  # noqa: E402
            with mock.patch.object(episode_timer, "ROOT_DIR", td_p):
                comp = qa_thumbnail.build_gate_a_sheet(
                    "ep23",
                    p_a,
                    p_b,
                    prev_thumbs=[prev1],
                    out_dir=td_p / "qa",
                    root_dir=td_p,
                    title="400m Bridge Cables That Snap Unless Cut",
                    thumb="ZERO MARGIN",
                )
            self.assertTrue(comp["ok"])
            sheet_p = pathlib.Path(comp["gateASheet"])
            self.assertTrue(sheet_p.exists())
            self.assertLess(comp["gateASheetKB"], 400.0)
            self.assertEqual(comp["prevThumbsIncluded"], ["ep20"])

    def test_audit_v82_pacing_v124_prestill_catches_all_new_defects_and_allows_dark_sim_box(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = pathlib.Path(td)
            ep_dir = root / "src" / "episodes" / "ep23"
            media_dir = root / "public" / "media" / "ep23"
            ep_dir.mkdir(parents=True)
            media_dir.mkdir(parents=True)
            (media_dir / "broll_manifest.json").write_text(
                json.dumps(
                    {
                        "episode": "ep23",
                        "clips": [
                            {"file": "public/media/ep23/broll_01_bridge.mp4", "durationSec": 6.5, "vertical": False},
                            {"file": "public/media/ep23/broll_02_shortclip.mp4", "durationSec": 4.2, "vertical": False},
                        ],
                    }
                ),
                encoding="utf-8",
            )
            # Chapter 01 with: corrupted SI (μS, 10.23 MHZ), low-contrast #FF8585 on blue card, oversized x-slash,
            # >42 char headline, bare text-only compare beat with Card 2 missing revealStartFrame, and broll_02 shot > 4.2s
            (ep_dir / "Ep23Chapter01.tsx").write_text(
                """
                // BEAT 01
                <MultiAngleShotDirector shots={[
                  { id: "s1", startFrame: 0, render: () => (
                    <BlueprintCompareBeat headline="THIS HEADLINE IS WAY TOO LONG FOR A SINGLE LINE ON 16X9">
                      <BlueprintSpecCard title="38.6 μS DRIFT" eyebrow="10.23 MHZ">
                        <div style={{ color: "#FF8585" }}>FAIL</div>
                        <BlueprintMarkerAnnotate kind="x-slash" width={420} height={180} />
                      </BlueprintSpecCard>
                      <BlueprintSpecCard title="SECOND CARD">No stagger and no companion</BlueprintSpecCard>
                    </BlueprintCompareBeat>
                  )},
                  { id: "s2", startFrame: 120, render: () => <RealWorldProofBeat videoSrc="media/ep23/broll_02_shortclip.mp4" imageSrc="media/ep23/p1.jpg" /> },
                  { id: "s3", startFrame: 300, render: () => <RealWorldProofBeat videoSrc="media/ep23/broll_01_bridge.mp4" imageSrc="media/ep23/p2.jpg" /> },
                ]} />
                """,
                encoding="utf-8",
            )
            # Chapter 02 reusing broll_01 adjacent-chapter AND missing startFromSec!
            (ep_dir / "Ep23Chapter02.tsx").write_text(
                """
                // BEAT 01
                <MultiAngleShotDirector shots={[
                  { id: "c2_s1", startFrame: 0, render: () => <RealWorldProofBeat videoSrc="media/ep23/broll_01_bridge.mp4" imageSrc="media/ep23/p1.jpg" /> },
                ]} />
                """,
                encoding="utf-8",
            )
            # Sims file: dark box #FF9898 MUST be allowed, while ForceVector edge clip + multi-line rect overflow MUST fail!
            (ep_dir / "Ep23Sims.tsx").write_text(
                """
                export const TestSim = () => (
                  <svg viewBox="0 0 1240 560">
                    <rect x={40} y={40} width={500} height={400} fill="rgba(10,31,58,0.88)" />
                    <text x={100} y={200} fill="#FF9898">ALLOWED ON DARK BOX</text>
                    <ForceVector x1={1150} y1={100} x2={1220} y2={100} label="MASSIVE RIGHT EDGE OVERFLOW" />
                    <rect x={100} y={300} width={180} height={40} fill="#0A1F3A" />
                    <text x={190} y={325} fontFamily={V10_FONTS.condensed} fontSize={24}>
                      <tspan>EXTREMELY WIDE OVERFLOWING LABEL</tspan>
                    </text>
                  </svg>
                );
                """,
                encoding="utf-8",
            )
            # Cad3D file with overlapping same-rail callouts + out-of-bounds lx
            (ep_dir / "Ep23Cad3D.tsx").write_text(
                """
                const CAD_CALLOUTS = [
                  { id: "a", tx: 900, ty: 500, lx: 1700, ly: 300, label: "OUT OF BOUNDS" },
                  { id: "b", tx: 910, ty: 520, lx: 100, ly: 300, label: "OVERLAP 1" },
                  { id: "c", tx: 920, ty: 540, lx: 120, ly: 330, label: "OVERLAP 2" },
                ];
                """,
                encoding="utf-8",
            )
            tl = {
                "episodeCode": "EP23",
                "fps": 30,
                "chapters": [
                    {
                        "id": "ch01",
                        "pauses": [{"sec": 10.0, "durationSec": 1.1}] * 6,
                        "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 420}],
                    },
                    {
                        "id": "ch02",
                        "pauses": [],
                        "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 180}],
                    },
                ],
                "shorts": {},
            }
            errs, stats = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            joined = "\n".join(errs)
            self.assertIn("SI-unit casing violation", joined)
            self.assertIn("contrast violation", joined)
            self.assertNotIn("Ep23Sims.tsx: low-contrast red", joined, "Dark #0A1F3A sim box #FF9898 must be allowed")
            self.assertIn("x-slash copy occlusion", joined)
            self.assertIn("ForceVector edge clip", joined)
            self.assertIn("SVG box-width overflow", joined)
            self.assertIn("CadCalloutOverlay geometry", joined)
            self.assertIn("overlap on same rail", joined)
            self.assertIn("adjacent-chapter B-roll repeat", joined)
            self.assertIn("missing startFromSec > 0 stagger", joined)
            self.assertIn("risk of frozen last frame", joined)
            self.assertIn("missing progressive revealStartFrame", joined)
            self.assertIn("bare text-only <BlueprintSpecCard>", joined)
            self.assertTrue(len(stats["headlineWrapWarnings"]) == 1)

    def test_broll_fetcher_v124_slop_tags_1080p_greenscreen_reject_and_pagination(self) -> None:
        # 1. Expanded AI_SLOP_TAGS
        for bad_tag in ("green screen", "chroma key", "neon hologram", "3d animation cgi", "abstract hud"):
            self.assertTrue(broll_fetcher.is_pixabay_ai_slop(bad_tag), f"Expected slop rejection for '{bad_tag}'")

        # 2. >=1080p enforcement on Pixabay & Pexels
        def fake_pix(url: str, headers=None, timeout=20):
            return {
                "hits": [
                    {
                        "id": 1,
                        "tags": "bridge daylight",
                        "duration": 10,
                        "videos": {"large": {"url": "https://cdn/720.mp4", "width": 1280, "height": 720}},
                    },
                    {
                        "id": 2,
                        "tags": "bridge daylight 1080p",
                        "duration": 10,
                        "videos": {"large": {"url": "https://cdn/1080.mp4", "width": 1920, "height": 1080}},
                    },
                ]
            }

        with mock.patch.object(broll_fetcher, "_fetch_json", side_effect=fake_pix):
            hits = broll_fetcher._search_pixabay("bridge", limit=4, api_key="k")
        self.assertEqual([h["id"] for h in hits], ["pixabay_2"])

        # 3. Chroma-green clip rejected by trim_and_grade_clip + safeStaggerSec + 720p auto_cropdetect disabled
        with tempfile.TemporaryDirectory() as td:
            td_p = pathlib.Path(td)
            green_src = td_p / "green.mp4"
            green_dst = td_p / "green_out.mp4"
            subprocess.run(
                [
                    "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                    "-f", "lavfi", "-i", "color=c=0x00FF00:s=1920x1080:r=30:d=3",
                    "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p",
                    str(green_src),
                ],
                check=True,
            )
            with self.assertRaises(ValueError) as ctx:
                broll_fetcher.trim_and_grade_clip(green_src, green_dst, duration_sec=2.5)
            self.assertIn("Chroma-green", str(ctx.exception))
            self.assertFalse(green_dst.exists(), "Rejected green-screen clip must be removed")

            # Dark 720p clip: auto_cropdetect disabled (<1080p) + darkFrameWarn=True + safeStaggerSec
            dark_src = td_p / "dark720.mp4"
            dark_dst = td_p / "dark_out.mp4"
            subprocess.run(
                [
                    "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                    "-f", "lavfi", "-i", "color=c=0x101418:s=1280x720:r=30:d=7",
                    "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p",
                    str(dark_src),
                ],
                check=True,
            )
            with mock.patch.object(broll_fetcher, "detect_letterbox_crop", side_effect=AssertionError("Must not run cropdetect on <1080p")):
                meta = broll_fetcher.trim_and_grade_clip(dark_src, dark_dst, duration_sec=6.5, auto_cropdetect=True)
            self.assertTrue(meta["darkFrameWarn"])
            self.assertIsNone(meta["autoCrop"])
            self.assertEqual(meta["safeStaggerSec"], 2.5)

            # 4. Paginated _build_contact_sheet (>12 candidates -> 2 pages!)
            sample_thumb = td_p / "thumb.jpg"
            Image.new("RGB", (320, 180), (40, 80, 120)).save(sample_thumb)
            cands = [{"id": f"c_{i}", "source": "pixabay", "thumbUrl": f"https://example.com/{i}.jpg"} for i in range(15)]

            def fake_dl_thumb(url, dst, timeout=20, max_bytes=None):
                dst.write_bytes(sample_thumb.read_bytes())
                return dst

            with mock.patch.object(broll_fetcher, "_download_file", side_effect=fake_dl_thumb):
                sheets = broll_fetcher._build_contact_sheet(cands, td_p / "sheets", page_size=12)
            self.assertEqual(len(sheets), 2)
            self.assertEqual([s.name for s in sheets], ["sheet.png", "sheet_p2.png"])

    def test_audit_pre_still_anchor3d_callout_rail_and_reveal_frame_guard(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep25"
            ep_dir.mkdir(parents=True, exist_ok=True)
            tl = {
                "episodeCode": "EP25",
                "pipelineVersion": "v12.4",
                "chapters": [{"id": "ch01", "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 180}]}],
                "shorts": {"short1": {"beats": [{"id": "s1", "startFrame": 0, "durationFrames": 120}]}},
            }
            (ep_dir / "Ep25Cad3D.tsx").write_text(
                """
                const BAD_CALLOUTS_9X16 = [
                  { id: "a", anchor3D: [0, 1, 0], lx: 560, ly: 420, label: "RIGHT RAIL CLIP", revealFrame: 6 },
                  { id: "b", anchor3D: [0, -1, 0], lx: 56, ly: 1120, label: "LATE REVEAL", revealFrame: 46 },
                ];
                export const DemoCad3D = () => <CadCalloutOverlay callouts={BAD_CALLOUTS_9X16} vertical />;
                """,
                encoding="utf-8",
            )
            errs, _ = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            joined = "\n".join(errs)
            self.assertIn("lx=560", joined)
            self.assertIn("revealFrame=46 > 34", joined)

            # Now write clean Ep25 anchor3D callouts and confirm zero geometry violations
            (ep_dir / "Ep25Cad3D.tsx").write_text(
                """
                const GOOD_CALLOUTS_9X16 = [
                  { id: "a", anchor3D: [0, 1, 0], lx: 445, ly: 420, label: "CLEAN RIGHT", revealFrame: 16 },
                  { id: "b", anchor3D: [0, -1, 0], lx: 56, ly: 1120, label: "EARLY REVEAL", revealFrame: 26 },
                ];
                export const DemoCad3D = () => <CadCalloutOverlay callouts={GOOD_CALLOUTS_9X16} vertical />;
                """,
                encoding="utf-8",
            )
            errs2, _ = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            cad_errs2 = [e for e in errs2 if "CadCalloutOverlay" in e]
            self.assertEqual(cad_errs2, [])

    def test_audit_pre_still_ep26_sticker_and_portrait_svg_guard(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep26"
            ep_dir.mkdir(parents=True, exist_ok=True)
            tl = {
                "episodeCode": "EP26",
                "pipelineVersion": "v12.4",
                "chapters": [{"id": "ch01", "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 180}]}],
                "shorts": {"short1": {"beats": [{"id": "s1", "startFrame": 0, "durationFrames": 120}]}},
            }
            (ep_dir / "Ep26Chapter01.tsx").write_text(
                """
                export const Ep26Chapter01 = () => (
                  <RealWorldProofBeat imageSrc="a.jpg" fieldStamp="LAB">
                    <BrollStickerCallout stickerSrc="c.png" position="top-left" label="CLASH" />
                  </RealWorldProofBeat>
                );
                """,
                encoding="utf-8",
            )
            (ep_dir / "Ep26Sims.tsx").write_text(
                """
                export const DemoSim = () => (
                  <svg viewBox="0 0 860 980">
                    <SvgLabelPill x={790} y={200} text="CLIPPED" />
                  </svg>
                );
                """,
                encoding="utf-8",
            )
            errs, stats = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            joined = "\n".join(errs)
            self.assertIn("BrollStickerCallout", joined)
            self.assertIn("x=790 > 740", joined)
            self.assertEqual(len(stats["stickerPosIssues"]), 1)
            self.assertEqual(len(stats["portraitSvgRailIssues"]), 1)

            # Clean placement passes with 0 errors
            (ep_dir / "Ep26Chapter01.tsx").write_text(
                """
                export const Ep26Chapter01 = () => (
                  <RealWorldProofBeat imageSrc="a.jpg" fieldStamp="LAB">
                    <BrollStickerCallout stickerSrc="c.png" position="bottom-left" label="CLEAN" />
                  </RealWorldProofBeat>
                );
                """,
                encoding="utf-8",
            )
            (ep_dir / "Ep26Sims.tsx").write_text(
                """
                export const DemoSim = () => (
                  <svg viewBox="0 0 860 980">
                    <SvgLabelPill x={680} y={200} text="SAFE" />
                  </svg>
                );
                """,
                encoding="utf-8",
            )
            errs2, stats2 = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            self.assertEqual(stats2["stickerPosIssues"], [])
            self.assertEqual(stats2["portraitSvgRailIssues"], [])

    def test_audit_pre_still_ep27_dim_halo_collision_guard(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "ep27"
            ep_dir.mkdir(parents=True, exist_ok=True)
            tl = {
                "episodeCode": "EP27",
                "pipelineVersion": "v12.4",
                "chapters": [{"id": "ch01", "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 180}]}],
                "shorts": {"short1": {"beats": [{"id": "s1", "startFrame": 0, "durationFrames": 120}]}},
            }
            (ep_dir / "Ep27Sims.tsx").write_text(
                """
                export const DemoSim = () => (
                  <svg viewBox="0 0 1240 560">
                    <DimensionLine x1={200} y1={100} x2={200} y2={300} label="60 cm CLAY" />
                    <SvgHaloText x={260} y={210} fontSize={18}>COLLIDING TEXT</SvgHaloText>
                  </svg>
                );
                """,
                encoding="utf-8",
            )
            errs, stats = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            self.assertTrue(any("DimensionLine/SvgHaloText collision" in e for e in errs), errs)
            self.assertEqual(len(stats["dimHaloCollisions"]), 1)

            (ep_dir / "Ep27Sims.tsx").write_text(
                """
                export const DemoSim = () => (
                  <svg viewBox="0 0 1240 560">
                    <DimensionLine x1={200} y1={100} x2={200} y2={300} label="60 cm CLAY" />
                    <SvgHaloText x={260} y={250} fontSize={18}>SAFE TEXT</SvgHaloText>
                  </svg>
                );
                """,
                encoding="utf-8",
            )
            errs2, stats2 = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            self.assertEqual(stats2["dimHaloCollisions"], [])
            self.assertFalse(any("DimensionLine/SvgHaloText collision" in e for e in errs2))

    def test_audit_pre_still_ep28_portrait_broll_and_cad_rail_guard(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = pathlib.Path(td)
            ep_dir = root / "src" / "episodes" / "ep28"
            media_dir = root / "public" / "media" / "ep28"
            ep_dir.mkdir(parents=True)
            media_dir.mkdir(parents=True)
            (media_dir / "broll_manifest.json").write_text(
                json.dumps(
                    {
                        "episode": "ep28",
                        "clips": [
                            {"file": "public/media/ep28/broll_v01_bad_v.mp4", "width": 1920, "height": 1080, "durationSec": 6.0, "vertical": True},
                            {"file": "public/media/ep28/broll_v02_ok_v.mp4", "width": 1080, "height": 1920, "durationSec": 6.0, "vertical": True},
                        ],
                    }
                ),
                encoding="utf-8",
            )
            (ep_dir / "Ep28Short1Vertical.tsx").write_text(
                '<RealWorldProofBeat videoSrc="media/ep28/broll_v01_bad_v.mp4" imageSrc="media/ep28/p1.jpg" vertical />',
                encoding="utf-8",
            )
            (ep_dir / "Ep28Cad3D.tsx").write_text(
                """
                const BAD_VERT_CALLOUTS = [
                  { id: "c1", anchor3D: [0, 1, 0], lx: 410, ly: 420, label: "TOO FAR RIGHT", revealFrame: 12 },
                ];
                export const DemoCad = () => <CadCalloutOverlay callouts={BAD_VERT_CALLOUTS} vertical />;
                """,
                encoding="utf-8",
            )
            tl = {
                "episodeCode": "EP28",
                "pipelineVersion": "v12.4",
                "chapters": [{"id": "ch01", "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 180}]}],
                "shorts": {"short1": {"beats": [{"id": "s1", "startFrame": 0, "durationFrames": 120}]}},
            }
            errs, stats = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            joined = "\n".join(errs)
            self.assertIn("portrait B-roll orientation guard", joined)
            self.assertIn("lx=410", joined)
            self.assertGreaterEqual(len(stats["portraitBrollIssues"]), 2)

            # Fix both -> 0 errors on portrait B-roll & CAD rail
            (media_dir / "broll_manifest.json").write_text(
                json.dumps(
                    {
                        "episode": "ep28",
                        "clips": [
                            {"file": "public/media/ep28/broll_v02_ok_v.mp4", "width": 1080, "height": 1920, "durationSec": 6.0, "vertical": True},
                        ],
                    }
                ),
                encoding="utf-8",
            )
            (ep_dir / "Ep28Short1Vertical.tsx").write_text(
                '<RealWorldProofBeat videoSrc="media/ep28/broll_v02_ok_v.mp4" imageSrc="media/ep28/p1.jpg" vertical />',
                encoding="utf-8",
            )
            (ep_dir / "Ep28Cad3D.tsx").write_text(
                """
                const OK_VERT_CALLOUTS = [
                  { id: "c1", anchor3D: [0, 1, 0], lx: 310, ly: 420, label: "SAFE RAIL", revealFrame: 12 },
                ];
                export const DemoCad = () => <CadCalloutOverlay callouts={OK_VERT_CALLOUTS} vertical />;
                """,
                encoding="utf-8",
            )
            errs2, stats2 = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            self.assertEqual(stats2["portraitBrollIssues"], [])
            self.assertEqual(stats2["cadCalloutIssues"], [])

    def test_audit_pre_still_ep29_vertical_cad_mesh_band_and_stagger_guard(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "src" / "episodes" / "ep29"
            ep_dir.mkdir(parents=True)
            tl = {
                "episodeCode": "EP29",
                "pipelineVersion": "v12.4",
                "chapters": [{"id": "ch01", "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 180}]}],
                "shorts": {"short1": {"beats": [{"id": "s1", "startFrame": 0, "durationFrames": 120}]}},
            }
            (ep_dir / "Ep29Cad3D.tsx").write_text(
                """
                const BAD_VERT_CALLOUTS = [
                  { id: "c1", anchor3D: [0, 1, 0], lx: 48, ly: 420, label: "UPPER 1", revealFrame: 8 },
                  { id: "c2", anchor3D: [0, 0, 0], lx: 120, ly: 510, label: "CROWDED UPPER 2", revealFrame: 16 },
                  { id: "c3", anchor3D: [0, -1, 0], lx: 48, ly: 920, label: "MESH BAND HIT", revealFrame: 24 },
                ];
                export const DemoCad = () => <CadCalloutOverlay callouts={BAD_VERT_CALLOUTS} vertical />;
                """,
                encoding="utf-8",
            )
            errs, stats = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            joined = "\n".join(errs)
            self.assertIn("center 3D mesh collision band", joined)
            self.assertIn("lack diagonal/vertical stagger", joined)
            self.assertGreaterEqual(len(stats["cadCalloutIssues"]), 2)

            (ep_dir / "Ep29Cad3D.tsx").write_text(
                """
                const GOOD_VERT_CALLOUTS = [
                  { id: "c1", anchor3D: [0, 1, 0], lx: 48, ly: 440, label: "MID LEFT", revealFrame: 8 },
                  { id: "c2", anchor3D: [1, 0.5, 0], lx: 340, ly: 390, label: "HIGH RIGHT", revealFrame: 16 },
                  { id: "c3", anchor3D: [0, -1, 0], lx: 48, ly: 1245, label: "BELOW MESH", revealFrame: 24 },
                ];
                export const DemoCad = () => <CadCalloutOverlay callouts={GOOD_VERT_CALLOUTS} vertical />;
                """,
                encoding="utf-8",
            )
            errs2, stats2 = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            self.assertEqual(stats2["cadCalloutIssues"], [])

    def test_render_episode_stills_resolves_split_beats_to_five_windows(self) -> None:
        import render_episode_stills as res  # noqa: E402

        src = "const beats = splitBeatsToFive(ch.beats);"
        beats = [
            {"id": "b1", "startFrame": 0, "durationFrames": 600},
            {"id": "b2", "startFrame": 600, "durationFrames": 500},
            {"id": "b3", "startFrame": 1100, "durationFrames": 900},
            {"id": "b4", "startFrame": 2000, "durationFrames": 700},
        ]
        windows = res._resolve_sequence_windows(src, beats, 5, 2700)
        self.assertEqual(windows, [(0, 600), (600, 500), (1100, 450), (1550, 450), (2000, 700)])

    def test_audit_pre_still_ep30_broll_overlay_duration_and_tts_headroom(self) -> None:
        import gemini_tts_pool as tts_pool  # noqa: E402

        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "src" / "episodes" / "ep30"
            ep_dir.mkdir(parents=True)
            tl = {
                "episodeCode": "EP30",
                "pipelineVersion": "v12.4",
                "chapters": [{"id": "ch01", "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 180}]}],
                "shorts": {"short1": {"beats": [{"id": "s1", "startFrame": 0, "durationFrames": 120}]}},
            }
            (ep_dir / "Ep30Chapter01.tsx").write_text(
                """
                <BrollKineticStatPill value="629 m" label="KVLY MAST" durationFrames={95} />
                <BrollStickerCallout title="ZERO BOLTS" durationFrames={110} position="bottom-left" />
                <BrollKineticStatPill value="500 MPa" label="SAFE" durationFrames={180} />
                """,
                encoding="utf-8",
            )
            errs, stats = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            self.assertEqual(len(stats["shortBrollOverlayIssues"]), 2)
            self.assertTrue(any("B-roll overlay duration guard" in e for e in errs))

            (ep_dir / "Ep30Chapter01.tsx").write_text(
                """
                <BrollKineticStatPill value="629 m" label="KVLY MAST" durationFrames={180} />
                <BrollStickerCallout title="ZERO BOLTS" durationFrames={160} position="bottom-left" />
                """,
                encoding="utf-8",
            )
            errs2, stats2 = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            self.assertEqual(stats2["shortBrollOverlayIssues"], [])
            self.assertFalse(any("B-roll overlay duration guard" in e for e in errs2))

        with mock.patch.object(
            tts_pool,
            "get_quota_summary",
            return_value={"estimatedRemainingPrimaryCalls": 28, "totalKeys": 8},
        ):
            ok_rep = tts_pool.check_quota_headroom(min_calls=14)
            self.assertTrue(ok_rep["hasHeadroom"])
            self.assertEqual(ok_rep["requiredCalls"], 14)
            bad_rep = tts_pool.check_quota_headroom(min_calls=30)
            self.assertFalse(bad_rep["hasHeadroom"])

    def test_blueprint_versus_beat_counts_as_compare_and_world1(self):
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td)
            (ep_dir / "Ep30Chapter01.tsx").write_text(
                """
                <MultiAngleShotDirector shots={[
                  { startFrame: 0, render: () => <BlueprintVersusBeat eyebrow="A" headline="B" leftCard={{title:"L",body:"b"}} rightCard={{title:"R",body:"b"}} cutoutSrc="media/ep30/cutout_ceramic_pin.png" /> },
                  { startFrame: 60, render: () => <RealWorldProofBeat videoSrc="media/ep30/broll_01.mp4"><BrollKineticStatPill value="1" /></RealWorldProofBeat> },
                ]} />
                """,
                encoding="utf-8",
            )
            (ep_dir / "Ep30Short1Vertical.tsx").write_text(
                """
                <ShortsParadoxHookV10 />
                <BlueprintMechanismBeat vertical />
                <BlueprintVersusBeat vertical eyebrow="A" headline="B" leftCard={{title:"L",body:"b"}} rightCard={{title:"R",body:"b"}} />
                """,
                encoding="utf-8",
            )
            tl = {"episodeCode": "EP30", "chapters": [], "shorts": {}}
            errs, stats = audit.audit_v10_craft(tl, ep_dir, v11_mode=True)
            self.assertEqual(stats["blueprintCompareBeats"], 1)
            self.assertGreaterEqual(stats["world1Ratio"], 0.5)
            self.assertFalse(any("BlueprintCompareBeat" in e for e in errs))

    def test_ep31_cutout_alpha_cad_vertical_and_white_studio_auto_rgba(self):
        import prep_v3_cutouts

        with tempfile.TemporaryDirectory() as td:
            td_p = pathlib.Path(td)
            # 1. Verify transparent_rgba_crop auto-extracts opaque white-studio JPG to >= 25% transparent RGBA
            raw_jpg = td_p / "studio_part.jpg"
            img = Image.new("RGB", (200, 200), (254, 254, 254))
            for y in range(60, 140):
                for x in range(60, 140):
                    img.putpixel((x, y), (220, 95, 24))
            img.save(raw_jpg, quality=95)
            out_png = td_p / "cutout_part.png"
            info = prep_v3_cutouts.transparent_rgba_crop(raw_jpg, out_png)
            self.assertEqual(info["mode"], "white-studio-auto-rgba")
            self.assertGreaterEqual(info["transparentPct"], 20.0)

            # 2. Verify Check #18 (cutout RGBA transparency) & Check #19 (CadModel3D vertical prop forwarding)
            ep_dir = td_p / "ep31"
            ep_dir.mkdir(parents=True)
            media_dir = td_p / "public" / "media" / "ep31"
            media_dir.mkdir(parents=True)
            # Write an opaque white-box cutout_bad.png
            Image.new("RGBA", (120, 120), (255, 255, 255, 255)).save(media_dir / "cutout_bad.png")
            (ep_dir / "Ep31Cad3D.tsx").write_text(
                """
                export const DemoCad = ({ vertical = false }: { vertical?: boolean }) => (
                  <>
                    <CadModel3D cameraFrom={[0,0,10]} cameraTo={[1,0,10]} target={[0,0,0]} fov={35}><mesh /></CadModel3D>
                    <CadCalloutOverlay callouts={[]} vertical={vertical} />
                  </>
                );
                """,
                encoding="utf-8",
            )
            tl = {
                "episodeCode": "EP31",
                "pipelineVersion": "v12.4",
                "chapters": [{"id": "ch01", "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 180}]}],
                "shorts": {"short1": {"beats": [{"id": "s1", "startFrame": 0, "durationFrames": 120}]}},
            }
            with mock.patch.object(audit, "ROOT_DIR", td_p):
                errs, stats = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            self.assertEqual(len(stats["cutoutAlphaIssues"]), 1)
            self.assertEqual(len(stats["cadVerticalIssues"]), 1)
            self.assertTrue(any("cutout RGBA transparency guard" in e for e in errs))
            self.assertTrue(any("CadModel3D vertical prop guard" in e for e in errs))

            # Fix both and verify clean pass
            out_png.replace(media_dir / "cutout_bad.png")
            (ep_dir / "Ep31Cad3D.tsx").write_text(
                """
                export const DemoCad = ({ vertical = false }: { vertical?: boolean }) => (
                  <>
                    <CadModel3D cameraFrom={[0,0,10]} cameraTo={[1,0,10]} target={[0,0,0]} fov={35} vertical={vertical}><mesh /></CadModel3D>
                    <CadCalloutOverlay callouts={[]} vertical={vertical} />
                  </>
                );
                """,
                encoding="utf-8",
            )
            with mock.patch.object(audit, "ROOT_DIR", td_p):
                errs2, stats2 = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            self.assertEqual(stats2["cutoutAlphaIssues"], [])
            self.assertEqual(stats2["cadVerticalIssues"], [])

    def test_v125_ep35_obsidian_lab_and_svg_micro_text_guards(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            td_p = pathlib.Path(td)
            for ep_slug, ep_code, expect_hard in (("ep34", "EP34", False), ("ep35", "EP35", True)):
                ep_dir = td_p / "src" / "episodes" / ep_slug
                ep_dir.mkdir(parents=True)
                (ep_dir / f"{ep_slug.capitalize()}Chapter01.tsx").write_text(
                    """
                    export const DemoCh = () => (
                      <BlueprintMechanismBeat tone="cyanotype" eyebrow="TEST" headline="SAFE HEADLINE">
                        <svg viewBox="0 0 1200 600">
                          <text x={40} y={80} fontSize={12}>UNREADABLE MICRO LABEL</text>
                          <text x={40} y={120} fontSize={11}>0.5s</text>
                        </svg>
                      </BlueprintMechanismBeat>
                    );
                    """,
                    encoding="utf-8",
                )
                tl = {
                    "episodeCode": ep_code,
                    "pipelineVersion": "v12.5" if expect_hard else "v12.4",
                    "chapters": [{"id": "ch01", "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 180}]}],
                    "shorts": {"short1": {"beats": [{"id": "s1", "startFrame": 0, "durationFrames": 120}]}},
                }
                errs, stats = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
                self.assertEqual(stats["obsidianToneCount"], 0)
                self.assertEqual(len(stats["svgMicroTextIssues"]), 1, "Short 4-char axis tick '0.5s' must be exempt")
                if expect_hard:
                    self.assertTrue(any("high-contrast surface rhythm guard" in e for e in errs), errs)
                    self.assertTrue(any("mobile SVG text floor guard" in e for e in errs), errs)
                else:
                    self.assertFalse(any("high-contrast surface rhythm guard" in e for e in errs), errs)
                    self.assertFalse(any("mobile SVG text floor guard" in e for e in errs), errs)

            # Fix EP35 with obsidian-lab tone and >= 15px SVG text -> clears both Check #20 and #21
            ep35_dir = td_p / "src" / "episodes" / "ep35"
            (ep35_dir / "Ep35Chapter01.tsx").write_text(
                """
                export const DemoCh = () => (
                  <BlueprintMechanismBeat tone="obsidian-lab" eyebrow="TEST" headline="SAFE HEADLINE">
                    <svg viewBox="0 0 1200 600">
                      <text x={40} y={80} fontSize={16}>LEGIBLE MOBILE LABEL</text>
                      <text x={40} y={120} fontSize={11}>0.5s</text>
                    </svg>
                  </BlueprintMechanismBeat>
                );
                """,
                encoding="utf-8",
            )
            tl35 = {
                "episodeCode": "EP35",
                "pipelineVersion": "v12.5",
                "chapters": [{"id": "ch01", "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 180}]}],
                "shorts": {"short1": {"beats": [{"id": "s1", "startFrame": 0, "durationFrames": 120}]}},
            }
            errs_ok, stats_ok = audit.audit_pre_still_static(tl35, ep35_dir, allow_blueprint_navy=True, v11_mode=True)
            self.assertEqual(stats_ok["obsidianToneCount"], 1)
            self.assertEqual(stats_ok["obsidianToneIssues"], [])
            self.assertEqual(stats_ok["svgMicroTextIssues"], [])
            self.assertFalse(any("v12.5" in e for e in errs_ok), errs_ok)

    def test_v126_short_length_gate_alignment(self):
        """v12.6 Shorts (ep >= 36/37) accept 75-125w (25-46s) across episode_audio_builder & audit_v82_pacing."""
        import episode_audio_builder as eab
        import audit_v82_pacing as audit

        # 98-word v12.6 Short must pass episode_audio_builder lint for ep37 (no 130w legacy floor clash)
        short_98w = " ".join(["air"] * 98)
        spec = {
            "episode": "ep37",
            "pipelineVersion": "v12.6",
            "voice": "Zubenelgenubi",
            "bgmActs": [{"chapters": ["ch01"], "track": "bgm_bpe_resolve.mp3"}],
            "chapters": [{"id": "ch01", "title": "T", "text": " ".join(["word"] * 220)}],
            "shorts": [
                {"id": "short1", "title": "S1", "bgmTrack": "bgm_bpe_resolve.mp3", "text": short_98w},
            ],
        }
        # Only check Short word-count error absence (full chapter count is separate)
        errs, _ = eab.lint_episode_script_spec(spec)
        self.assertFalse(
            any("short1" in e and "word" in e.lower() for e in errs),
            f"v12.6 98-word Short must pass episode_audio_builder lint: {errs}",
        )
        # Verify audit_v82_pacing accepts 34.5s Short for ep37
        tl = {
            "episode": "ep37",
            "episodeCode": "EP37",
            "pipelineVersion": "v12.6",
            "chapters": [],
            "shorts": {"short1": {"durationSec": 34.5, "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 1035}]}},
        }
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td)
            (ep_dir / "Ep37Short1Vertical.tsx").write_text(
                "export const Ep37Short1Vertical = () => (<BlueprintCompareBeat vertical />);\n",
                encoding="utf-8",
            )
            p_errs, _ = audit.audit_v9_craft(tl, ep_dir, ep_dir)
            self.assertFalse(
                any("short1" in e and "duration" in e.lower() for e in p_errs),
                f"v12.6 34.5s Short must pass audit_v82_pacing: {p_errs}",
            )

    def test_v126_ep42_chart_and_map_label_length_guards(self):
        """v12.6 Check #22 flags StagedBlueprintChart calloutText > 32c and BlueprintMapCanvas pin tag > 22c on ep42+."""
        with tempfile.TemporaryDirectory() as td:
            td_p = pathlib.Path(td)
            for ep_slug, ep_code, expect_hard in (("ep41", "EP41", False), ("ep42", "EP42", True)):
                ep_dir = td_p / "src" / "episodes" / ep_slug
                ep_dir.mkdir(parents=True)
                (ep_dir / f"{ep_slug.capitalize()}Chapter01.tsx").write_text(
                    """
                    export const DemoCh = () => (
                      <BlueprintMechanismBeat tone="obsidian-lab" eyebrow="TEST" headline="SAFE">
                        <StagedBlueprintChart
                          calloutText="THIS CALLOUT IS WAY TOO LONG FOR THE CHART HEADER PILL"
                          series={[]}
                        />
                        <BlueprintMapCanvas
                          pins={[{ label: "Murmansk", tag: "WAY TOO LONG PORT TAG FOR PIN BADGE" }]}
                        />
                      </BlueprintMechanismBeat>
                    );
                    """,
                    encoding="utf-8",
                )
                tl = {
                    "episodeCode": ep_code,
                    "pipelineVersion": "v12.6",
                    "chapters": [{"id": "ch01", "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 180}]}],
                    "shorts": {"short1": {"beats": [{"id": "s1", "startFrame": 0, "durationFrames": 120}]}},
                }
                errs, stats = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
                self.assertEqual(len(stats["chartMapLabelIssues"]), 2)
                if expect_hard:
                    self.assertEqual(sum(1 for e in errs if "chart/map pill length guard" in e), 2)
                else:
                    self.assertFalse(any("chart/map pill length guard" in e for e in errs))

            # Trim both within caps -> 0 errors
            ep42_dir = td_p / "src" / "episodes" / "ep42"
            (ep42_dir / "Ep42Chapter01.tsx").write_text(
                """
                export const DemoCh = () => (
                  <BlueprintMechanismBeat tone="obsidian-lab" eyebrow="TEST" headline="SAFE">
                    <StagedBlueprintChart calloutText="-55% SNOW DRAG WITH AIR BUBBLES" series={[]} />
                    <BlueprintMapCanvas pins={[{ label: "Sabetta", tag: "45 MW ARC7 LNG PORT" }]} />
                  </BlueprintMechanismBeat>
                );
                """,
                encoding="utf-8",
            )
            tl42 = {
                "episodeCode": "EP42",
                "pipelineVersion": "v12.6",
                "chapters": [{"id": "ch01", "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 180}]}],
                "shorts": {"short1": {"beats": [{"id": "s1", "startFrame": 0, "durationFrames": 120}]}},
            }
            errs2, stats2 = audit.audit_pre_still_static(tl42, ep42_dir, allow_blueprint_navy=True, v11_mode=True)
            self.assertEqual(stats2["chartMapLabelIssues"], [])
            self.assertFalse(any("chart/map pill length guard" in e for e in errs2))

    def test_v126_ep43_hyphenated_spoken_word_tokenization_and_whisper_verify(self) -> None:
        """Ep42 N-1 fix: count_spoken_words & verify_tts_transcript split hyphenated compounds symmetrically."""
        sample = (
            "[[BEAT:a]] The 299-meter hull runs three 15-megawatt pods in 1.5-meter ice, "
            "using 80-ton 360-degree free-slew rings and 200-meter-tall towers. [[PAUSE:1.1]] "
            "You'll see 19.5 knots, 1,760 meters, -60 degrees, and 6–8 bolts before steel—not rock—snaps—"
        )
        toks = builder.tokenize_spoken_words(sample)
        self.assertIn("299", toks)
        self.assertIn("meter", toks)
        self.assertIn("1.5", toks)
        self.assertIn("15", toks)
        self.assertIn("megawatt", toks)
        self.assertIn("80", toks)
        self.assertIn("ton", toks)
        self.assertIn("360", toks)
        self.assertIn("degree", toks)
        self.assertIn("free", toks)
        self.assertIn("slew", toks)
        self.assertIn("200", toks)
        self.assertIn("tall", toks)
        self.assertIn("You'll", toks)
        self.assertIn("19.5", toks)
        self.assertIn("1,760", toks)
        self.assertIn("-60", toks)
        # 299-meter(2), 15-megawatt(2), 1.5-meter(2), 80-ton(2), 360-degree(2), free-slew(2),
        # 200-meter-tall(3), 6-8(2), steel-not-rock-snaps(4): 38 total spoken tokens vs 27 raw whitespace words
        self.assertEqual(builder.count_spoken_words(sample), len(toks))
        self.assertEqual(craft.count_spoken_words(sample), len(toks))
        self.assertGreater(len(toks), len(builder.strip_control_tags(sample).split()))

        # Verify verify_tts_transcript passes symmetrically whether Whisper splits or keeps hyphens
        class _FakeWord:
            def __init__(self, word: str) -> None:
                self.word = word

        class _FakeSeg:
            def __init__(self, words: list[str]) -> None:
                self.words = [_FakeWord(w) for w in words]

        class _FakeWhisper:
            def __init__(self, emitted: list[str]) -> None:
                self._emitted = emitted

            def transcribe(self, *args, **kwargs):
                return [_FakeSeg(self._emitted)], None

        seg_text = (
            "Today the 299-meter vessel clears 1.5-meter ice with three 15-megawatt pods, "
            "80-ton cranes, and 360-degree free-slew thrusters."
        )
        exp_wc = builder.count_spoken_words(seg_text)
        self.assertEqual(exp_wc, 23)

        with tempfile.TemporaryDirectory() as td:
            wav_p = pathlib.Path(td) / "seg.wav"
            _make_wav_with_gaps(wav_p, [(True, 1.0)])
            fake_audio = np.zeros(16000, dtype=np.float32)

            # Case 1: Whisper splits compounds into separate words (the Ep42 ch05_seg2 failure mode)
            split_heard = [
                "Today", "the", "299", "meter", "vessel", "clears", "1.5", "meter", "ice", "with",
                "three", "15", "megawatt", "pods,", "80", "ton", "cranes,", "and", "360", "degree",
                "free", "slew", "thrusters.",
            ]
            with (
                mock.patch.object(builder, "_get_faster_whisper_model", return_value=_FakeWhisper(split_heard)),
                mock.patch.object(builder, "_load_wav_16k_float32", return_value=fake_audio),
            ):
                ver_split = builder.verify_tts_transcript(wav_p, exp_wc)
            self.assertTrue(ver_split["ok"], ver_split)
            self.assertEqual(ver_split["ratio"], 1.0)
            self.assertEqual(ver_split["heardWords"], 23)

            # Case 2: Whisper keeps hyphenated forms intact -> symmetric tokenizer still yields 1.0
            hyphen_heard = builder.strip_control_tags(seg_text).split()
            with (
                mock.patch.object(builder, "_get_faster_whisper_model", return_value=_FakeWhisper(hyphen_heard)),
                mock.patch.object(builder, "_load_wav_16k_float32", return_value=fake_audio),
            ):
                ver_hyph = builder.verify_tts_transcript(wav_p, exp_wc)
            self.assertTrue(ver_hyph["ok"], ver_hyph)
            self.assertEqual(ver_hyph["ratio"], 1.0)
            self.assertEqual(ver_hyph["heardWords"], 23)

            # Case 3: Genuine truncation or literal tag leak still fails closed
            with (
                mock.patch.object(builder, "_get_faster_whisper_model", return_value=_FakeWhisper(split_heard[:15])),
                mock.patch.object(builder, "_load_wav_16k_float32", return_value=fake_audio),
            ):
                ver_trunc = builder.verify_tts_transcript(wav_p, exp_wc)
            self.assertFalse(ver_trunc["ok"])
            self.assertLess(ver_trunc["ratio"], 0.88)

            leak_heard = split_heard[:-2] + ["short-pause", "thrusters."]
            with (
                mock.patch.object(builder, "_get_faster_whisper_model", return_value=_FakeWhisper(leak_heard)),
                mock.patch.object(builder, "_load_wav_16k_float32", return_value=fake_audio),
            ):
                ver_leak = builder.verify_tts_transcript(wav_p, exp_wc)
            self.assertFalse(ver_leak["ok"])
            self.assertTrue(ver_leak["literalTagLeak"])

    def test_v126_ep43_dense_numeric_cluster_prelint_warning(self) -> None:
        """Ep42 N-1 fix: audit_script_craft & lint_episode_script_spec warn on segments with >= 8 numeric compounds."""
        spec = _make_clean_ep23_spec()
        spec["episode"] = "ep43"
        spec["pipelineVersion"] = "v12.6"

        # Clean baseline has 0 dense numeric segment warnings
        _, base_warns, base_rep = craft.audit_script_craft(spec, strict=False)
        self.assertEqual(base_rep["denseNumericSegments"], [])
        self.assertFalse(any("dense numeric cluster" in w for w in base_warns))

        # Inject Ep42 ch05_seg2-style numeric clump (>= 8 hyphenated/multi-digit/decimal tokens) in one chapter segment
        spec["chapters"][4]["segments"][1]["text"] = (
            "[[BEAT:c]] Today the 299-meter carrier cruises at 19.5 knots, spins 180 degrees during 2017 trials "
            "in 1.5-meter ice, shifts from 2.5 to 7.2 knots inside a 1,760 meter circle beating its 3,000-meter spec "
            "with three 15-megawatt pods delivering 45 megawatts through 2.1-meter ridges. [[BEAT:d]] "
            + " ".join(["Steel carries steady torque cleanly."] * 8)
        )
        # Also test threshold boundary: 7 tokens in ch02_s2 must NOT trigger, 8 tokens in short1 MUST trigger
        spec["chapters"][1]["segments"][1]["text"] = (
            "[[BEAT:c]] Crews bolted 200-meter masts with 80-ton ballast, 360-degree rings, 45 bolts, "
            "12.5 kilonewtons, 1,200 steel pins, and 90 tons of concrete. [[BEAT:d]]"
        )
        spec["shorts"][0]["text"] = (
            "[[BEAT:hook]] Why doesn't a 200-meter crane topple over mid-lift? "
            "[[PAUSE:0.55]] [[BEAT:a]] You hang 80-ton steel ballast beside a 360-degree turntable, "
            "jack up 4.5-meter mast cages with 300-bar rams, pin 16 high-tensile bolts across 1,400 square meters, "
            "and test 2.5-meter gusts at 75 kilometers per hour. [[PAUSE:0.55]] [[BEAT:b]]"
        )

        _, warns, rep = craft.audit_script_craft(spec, strict=False)
        dense_ids = {row["id"]: row["count"] for row in rep["denseNumericSegments"]}
        self.assertIn("ch05_s2", dense_ids)
        self.assertGreaterEqual(dense_ids["ch05_s2"], 12)
        self.assertIn("short1", dense_ids)
        self.assertGreaterEqual(dense_ids["short1"], 8)
        self.assertNotIn("ch02_s2", dense_ids, "7 numeric compounds (< 8 threshold) must not trigger warning")
        self.assertTrue(any("ch05_s2: dense numeric cluster" in w for w in warns), warns)
        self.assertTrue(any("short1: dense numeric cluster" in w for w in warns), warns)

        # Verify warning surfaces through episode_audio_builder.lint_episode_script_spec() stats
        _, lint_stats = builder.lint_episode_script_spec(spec)
        self.assertTrue(
            any("ch05_s2: dense numeric cluster" in w for w in lint_stats["warnings"]),
            lint_stats["warnings"],
        )
        self.assertEqual(
            [row["id"] for row in lint_stats["scriptCraft"]["denseNumericSegments"]],
            [row["id"] for row in rep["denseNumericSegments"]],
        )

    def test_v126_ep43_literal_jsx_unicode_escape_guard(self) -> None:
        """v12.6 Check #23 fails literal \\uXXXX escapes in bare JSX text and plain string props, allowing braced JS strings."""
        with tempfile.TemporaryDirectory() as td:
            ep_dir = pathlib.Path(td) / "src" / "episodes" / "ep43"
            ep_dir.mkdir(parents=True)
            (ep_dir / "Ep43Short2Vertical.tsx").write_text(
                """
                export const DemoShort = () => (
                  <BlueprintCompareBeat tone="obsidian-lab" eyebrow="TEST" headline="SAFE" vertical>
                    <BlueprintSpecCard title="80\\u00A0t UNBOLTED" statBadge="LINKED">
                      It's lifting an 80-ton crane 3.5\\u00A0m mid-air.
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                );
                """,
                encoding="utf-8",
            )
            tl = {
                "episodeCode": "EP43",
                "pipelineVersion": "v12.6",
                "chapters": [{"id": "ch01", "beats": [{"id": "b1", "startFrame": 0, "durationFrames": 180}]}],
                "shorts": {"short2": {"beats": [{"id": "s2", "startFrame": 0, "durationFrames": 120}]}},
            }
            errs, stats = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            self.assertEqual(len(stats["literalJsxUnicodeIssues"]), 2, stats["literalJsxUnicodeIssues"])
            self.assertEqual(sum(1 for e in errs if "literal JSX unicode escape guard" in e), 2, errs)

            # Wrapping both in JSX expression braces {"..."} clears Check #23 cleanly
            (ep_dir / "Ep43Short2Vertical.tsx").write_text(
                """
                export const DemoShort = () => (
                  <BlueprintCompareBeat tone="obsidian-lab" eyebrow="TEST" headline="SAFE" vertical>
                    <BlueprintSpecCard title={"80\\u00A0t UNBOLTED"} statBadge="LINKED">
                      {"It's lifting an 80-ton crane 3.5\\u00A0m mid-air."}
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                );
                """,
                encoding="utf-8",
            )
            errs2, stats2 = audit.audit_pre_still_static(tl, ep_dir, allow_blueprint_navy=True, v11_mode=True)
            self.assertEqual(stats2["literalJsxUnicodeIssues"], [])
            self.assertFalse(any("literal JSX unicode escape guard" in e for e in errs2), errs2)


if __name__ == "__main__":
    unittest.main()



