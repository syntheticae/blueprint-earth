"""Blueprint Earth Ep06 — Script, 8-Key Gemini 3.8 TTS Audio (256kbps MP3), Micro-Beat Alignment, BGM & Metadata Generator.

Topic: "How 30-Meter Rogue Waves Break 100,000-Ton Ships — The Impossible Ocean Physics"
Pipeline: v7 Single-Episode Flagship Craft
  - 2-3 smooth continuous TTS segments per chapter embedded with 6 [[BEAT:role]] curiosity markers.
  - Emits exact chapter-level and teaser-level `beats[]` into `src/data/ep06_timeline.json` for zero-math autoBeatTimeline.
  - Compact Git Audio Rule: raw 48kHz WAV segments stay strictly inside ignored `out/ep06_segments/` & `out/ep06_wav/`.
  - Final narration & continuous ambient BGM encoded to 256kbps `.mp3` in `public/audio/ep06/`.
"""

from __future__ import annotations

import json
import math
import time
import wave
from pathlib import Path
from typing import Any

import numpy as np

from gemini_tts_pool import (
    FPS,
    ROOT_DIR,
    build_beats_from_words,
    concat_wavs_with_gaps,
    encode_wav_to_mp3,
    parse_beat_markers,
    synthesize_segment,
)
from sound_design_engine import build_chapter_ambient_bgm, build_shared_sfx_library

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep06"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep06_segments"
WAV_WORK_DIR = ROOT_DIR / "out" / "ep06_wav"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative American documentary narrator like Neo and Real Engineering. "
    "Clear, measured, gripping investigative cadence with crisp emphasis on physical forces, wave heights, and structural ocean engineering."
)
ARCHIVAL_STYLE = (
    "Calm, gravelly North Atlantic ship chief engineer speaking over a recorded maritime VHF briefing line after inspecting storm-buckled bow plating."
)

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "THE NEW YEAR'S DAY MONSTER",
        "subtitle": "How one North Sea laser reading ended 300 years of ocean physics denial",
        "leadSec": 0.35,
        "bgmRootHz": 49.00,
        "tension": 0.62,
        "segments": [
            {
                "id": "ch01_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "On New Year's Day nineteen ninety-five, in the pitch-black winter gale of the North Sea, "
                    "an unmanned steel gas platform named Draupner recorded something oceanographers swore was mathematically impossible. "
                    "[[BEAT:naive_fail]] "
                    "For three centuries, sailors came back to port terrified, describing solitary vertical walls of water "
                    "rising out of moderate seas with deep holes carved directly in front of them. "
                    "Scientists dismissed those stories as folklore—because textbook linear wave statistics predicted a twenty-five-meter wave "
                    "in twelve-meter seas should occur only once every ten thousand years. "
                    "[[BEAT:mechanism_sim]] "
                    "Yet mounted beneath the Draupner deck was a downward-pointing laser wave sensor taking two crisp distance readings every second."
                ),
            },
            {
                "id": "ch01_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.80,
                "text": (
                    "[[BEAT:human_analogy]] "
                    "At three twenty-four in the afternoon, amidst steady twelve-meter storm swells, the laser trace suddenly plunged into a deep trough, "
                    "then vaulted straight upward to twenty-five point six meters—an eight-story cliff of solid seawater rising out of nowhere, "
                    "with crests in open oceans capable of reaching thirty meters. "
                    "[[BEAT:stakes]] "
                    "Out on the Norwegian continental shelf, that single spike twisted heavy steel stairways and hurled equipment twenty meters above the waterline. "
                    "[[BEAT:bridge]] "
                    "The folklore was real, and the math was broken. How can a calm rhythm of ordinary ocean swells suddenly concentrate "
                    "into a ten-story liquid wall? Let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "THE WAVE THAT STEALS ENERGY",
        "subtitle": "Benjamin-Feir instability and opposing-current ocean lenses",
        "leadSec": 1.35,
        "bgmRootHz": 51.91,
        "tension": 0.64,
        "segments": [
            {
                "id": "ch02_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "For decades, marine engineers modeled the stormy ocean as a polite sum of independent sine waves passing cleanly through one another. "
                    "Under that linear bell curve, giant crests should be vanishingly rare. "
                    "[[BEAT:naive_fail]] "
                    "Linear superposition works fine for gentle harbor ripples—but once open-ocean waves grow steep, they stop ignoring their neighbors "
                    "and begin interacting violently through nonlinear fluid dynamics. "
                    "[[BEAT:mechanism_sim]] "
                    "In deep water, this triggers a phenomenon called Benjamin-Feir modulational instability. "
                    "When five ordinary twelve-meter swells travel in a tight group, a slight perturbation lets the central wave slow down "
                    "and siphon kinetic energy directly out of the crests immediately ahead and behind it."
                ),
            },
            {
                "id": "ch02_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.80,
                "text": (
                    "[[BEAT:human_analogy]] "
                    "Think of a rogue wave as an energy vampire. As it feeds on its neighbors, those flanking waves collapse into terrifyingly deep troughs—"
                    "the exact holes in the sea sailors warned about—while the central spire shoots vertically to double or triple the surrounding height "
                    "for less than two minutes before dissolving back into the swell. "
                    "[[BEAT:stakes]] "
                    "Add an opposing ocean current, and the ocean builds a giant focusing lens. Off South Africa's Wild Coast, "
                    "Antarctic storm swells slam head-on into the two-point-five-meter-per-second Agulhas Current, compressing wavelengths "
                    "and refracting wave rays into razor-steep caustic walls. "
                    "[[BEAT:bridge]] "
                    "When that concentrated tower of seawater strikes a modern three-hundred-meter cargo ship, steel faces forces it was never built to survive."
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "HOW STEEL SNAPS IN HALF",
        "subtitle": "100-ton slamming loads, hogging, sagging, and midship keel fracture",
        "leadSec": 1.35,
        "bgmRootHz": 46.25,
        "tension": 0.78,
        "segments": [
            {
                "id": "ch03_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.40,
                "text": (
                    "[[BEAT:paradox]] "
                    "A single cubic meter of seawater weighs slightly over one metric ton. "
                    "When a thirty-meter rogue wave pitches forward as a near-vertical breaking wall, it strikes steel with up to "
                    "one hundred metric tons of slamming pressure per square meter. "
                    "[[BEAT:naive_fail]] "
                    "International marine rules design large commercial ship hulls to withstand roughly fifteen metric tons per square meter—meaning "
                    "a rogue wall can deliver nearly seven to ten times the structural design load, like stacking sixty heavy SUVs onto a single dining table."
                ),
            },
            {
                "id": "ch03_s2",
                "speaker": "archival",
                "voice": "Orus",
                "style": ARCHIVAL_STYLE,
                "archivalFilter": True,
                "gapAfter": 0.40,
                "text": (
                    "[[BEAT:mechanism_sim]] "
                    "You drop your bow straight down into an empty black hole, and before the ship can float back up, "
                    "a solid wall hits the forecastle like concrete. The whole hundred-thousand-ton hull shudders like a struck tuning fork "
                    "while the midship deck tries to fold in half."
                ),
            },
            {
                "id": "ch03_s3",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.80,
                "text": (
                    "[[BEAT:human_analogy]] "
                    "Naval architects call this killer mechanism global hull-girder bending. "
                    "When a three-hundred-meter hull perches midship on a single peak, its bow and stern hang unsupported in a state called hogging; "
                    "seconds later, the bow and stern ride across two giant crests while the center suspends over an empty trough in violent sagging. "
                    "[[BEAT:stakes]] "
                    "Cyclic bending moments spike past the yield limit of high-tensile steel, ripping longitudinal keel girders apart—while massive green-water "
                    "impacts smash navigation bridge windows twenty-five meters above the waterline, as struck the Caledonian Star and Bremen in two thousand one. "
                    "[[BEAT:bridge]] "
                    "If you cannot out-muscle one hundred tons per square meter with brute thickness alone, how do modern naval architects keep ships alive?"
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "ARMORING SHIPS AGAINST GIANTS",
        "subtitle": "Flared bow geometry, crack-arresting steel, and crash bulkheads",
        "leadSec": 1.35,
        "bgmRootHz": 55.00,
        "tension": 0.62,
        "segments": [
            {
                "id": "ch04_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Building a three-hundred-meter ship as thick as a deep-sea submarine would double its dry weight, kill its cargo capacity, "
                    "and burn ruinous amounts of fuel. Survival at sea demands outsmarting the water's momentum instead of absorbing it head-on. "
                    "[[BEAT:naive_fail]] "
                    "Flat vertical bows take the full brunt of a breaking crest as a blunt hammer blow, allowing thousands of tons of dense green water "
                    "to cascade straight onto forward cargo hatches and collapse their covers. "
                    "[[BEAT:mechanism_sim]] "
                    "Modern extreme-weather hulls fight back with sculpted geometry: a deeply flared bow overhang kicks rising green water outward and downward "
                    "before it reaches the deck, while a submerged bulbous bow alters forward pressure waves to damp violent pitching."
                ),
            },
            {
                "id": "ch04_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.80,
                "text": (
                    "[[BEAT:human_analogy]] "
                    "Beneath the paint, naval architects turn the hull into a giant hollow steel I-beam. "
                    "Along the highest-stress upper deck sheer strakes and hatch coamings, shipyards weld ultra-tough EH-forty-seven crack-arresting steel "
                    "up to eighty millimeters thick—engineered to stop a microscopic fracture cold before it can unzip the hull. "
                    "[[BEAT:stakes]] "
                    "Behind the bow sits a reinforced double-hull collision bulkhead designed to hold back the entire ocean even if the nose is stove in, "
                    "paired with forty-five-millimeter laminated storm bridge glazing and steel deadlights. "
                    "[[BEAT:bridge]] "
                    "Yet even the toughest ship afloat prefers never meeting a thirty-meter wall—which is why engineers took the hunt into orbit."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "HUNTING MONSTERS FROM SPACE",
        "subtitle": "Synthetic Aperture Radar satellites and 2-minute X-band bridge warnings",
        "leadSec": 1.35,
        "bgmRootHz": 58.27,
        "tension": 0.66,
        "segments": [
            {
                "id": "ch05_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Earth's oceans cover three hundred sixty million square kilometers—an expanse so vast that a rogue wall can rise, "
                    "shatter a vessel, and vanish within ninety seconds without another human ever seeing it. "
                    "[[BEAT:naive_fail]] "
                    "Floating weather buoys sit hundreds of kilometers apart, and ordinary optical satellites are completely blinded "
                    "by the thick hurricane and winter cyclone clouds where rogue waves are born. "
                    "[[BEAT:mechanism_sim]] "
                    "In two thousand, the European Space Agency turned to Synthetic Aperture Radar—bouncing cloud-piercing C-band microwaves "
                    "from satellites seven hundred kilometers overhead straight down onto stormy seas to map directional wave energy across vast swaths."
                ),
            },
            {
                "id": "ch05_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.80,
                "text": (
                    "[[BEAT:human_analogy]] "
                    "During just three weeks of Project MaxWave, those orbital radar sweeps caught more than ten individual rogue waves "
                    "towering past twenty-five meters—shattering the ten-thousand-year myth forever and proving monsters prowl Earth's seas every single day. "
                    "[[BEAT:stakes]] "
                    "Down on the ship's own mast, high-speed marine X-band wave radar now scans sea-surface radar clutter three to five kilometers ahead, "
                    "feeding live nonlinear wave-group equations that can warn the bridge two full minutes before impact—just enough time "
                    "to swing the armored bow head-on into the wall instead of rolling broadside. "
                    "[[BEAT:bridge]] "
                    "Now, as a warming atmosphere pumps fresh energy into winter storm tracks, keeping ships alive requires rewriting how the world navigates."
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "NAVIGATING A WILDER OCEAN",
        "subtitle": "Climbing wave extremes and AI dynamic caustic-avoidance routing",
        "leadSec": 1.35,
        "bgmRootHz": 52.00,
        "tension": 0.56,
        "segments": [
            {
                "id": "ch06_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Three decades of satellite altimetry reveal an unsettling shift: across the North Pacific and Southern Ocean, "
                    "the most extreme storm wave heights are climbing by roughly one percent every single year as warmer surface waters fuel stronger winds. "
                    "[[BEAT:naive_fail]] "
                    "Traditional shipping lanes follow static great-circle shortcuts engineered purely for shortest distance—often funneling "
                    "hundred-thousand-ton megaships directly across intensifying opposing-current caustic zones like the Agulhas and Gulf Stream edges. "
                    "[[BEAT:mechanism_sim]] "
                    "Modern maritime engineering flips that playbook with AI dynamic weather and wave-spectrum routing. "
                    "By fusing Sentinel radar swaths, surface current vectors, and live hull strain gauges, routing engines bend a ship's track "
                    "hundreds of kilometers around steep nonlinear focusing zones days before a storm peaks."
                ),
            },
            {
                "id": "ch06_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.90,
                "text": (
                    "[[BEAT:human_analogy]] "
                    "Adding just four hours and a sliver of fuel to a two-week ocean crossing can slash rogue-wave encounter risk "
                    "by over ninety percent while extending a ship's structural fatigue life by decades. "
                    "[[BEAT:stakes]] "
                    "In thirty short years, thirty-meter walls of water moved from dismissed sailor folklore to a solved triumph of nonlinear physics, "
                    "crack-arresting metallurgy, and orbital radar early warning. "
                    "[[BEAT:bridge]] "
                    "The ocean will always remain stronger than steel—our survival lies in reading its hidden equations first. "
                    "Subscribe to Blueprint Earth for the next deep dive into the hidden systems shaping our world."
                ),
            },
        ],
    },
]

TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "How a 30-Meter Rogue Wave Snaps a 100,000-Ton Ship in Half",
        "bgmRootHz": 49.0,
        "tension": 0.76,
        "text": (
            "[[BEAT:paradox]] "
            "On New Year's Day nineteen ninety-five, a laser in the North Sea recorded a twenty-five-point-six-meter vertical wall of water "
            "rising out of twelve-meter seas—something scientists swore happened only once every ten thousand years. "
            "[[BEAT:naive_fail]] "
            "Linear ocean math failed because steep waves stop behaving politely and become energy vampires. "
            "[[BEAT:mechanism_sim]] "
            "Through Benjamin-Feir instability, a central crest steals momentum straight out of its neighbors, carving deep holes in the sea "
            "while spiking thirty meters high. "
            "[[BEAT:human_analogy]] "
            "When that wall hits a three-hundred-meter cargo ship, slamming pressure hits one hundred tons per square meter—"
            "nearly ten times the hull's design limit, like stacking sixty SUVs on a dining table. "
            "[[BEAT:stakes]] "
            "Suspended across two giant crests with an empty trough beneath its keel, a hundred-thousand-ton steel girder can buckle and snap clean in half. "
            "[[BEAT:bridge]] "
            "Watch the full ocean physics blueprint on Blueprint Earth."
        ),
    },
    {
        "id": "teaser2",
        "title": "How Satellites & 2-Minute Radar Spot 30-Meter Rogue Waves",
        "bgmRootHz": 55.0,
        "tension": 0.72,
        "text": (
            "[[BEAT:paradox]] "
            "For three hundred years, sailors described thirty-meter rogue waves rising out of moderate seas—and nobody could prove them until space radar looked down. "
            "[[BEAT:naive_fail]] "
            "Weather buoys sit too far apart, and thick winter cyclone clouds completely blind optical satellites. "
            "[[BEAT:mechanism_sim]] "
            "So engineers fired cloud-piercing Synthetic Aperture Radar microwaves from seven hundred kilometers overhead—"
            "spotting more than ten monster twenty-five-meter walls in just three weeks. "
            "[[BEAT:human_analogy]] "
            "Combine that orbital data with opposing currents like South Africa's Agulhas lens, and you can map exact ocean ship graveyards in real time. "
            "[[BEAT:stakes]] "
            "Now, mast-mounted X-band wave radar scans five kilometers ahead to warn a ship's bridge two full minutes before impact—"
            "just enough time to turn the armored flared bow head-on into the wall. "
            "[[BEAT:bridge]] "
            "Open the full marine engineering breakdown on Blueprint Earth."
        ),
    },
]

CAPTION_TOKEN_MAP: dict[str, list[str]] = {
    "twenty-five-meter": ["25-meter"],
    "twenty-five-point-six-meter": ["25.6m"],
    "thirty-meter": ["30-meter"],
    "twelve-meter": ["12-meter"],
    "ten-story": ["10-story"],
    "eight-story": ["8-story"],
    "three-hundred-meter": ["300-meter"],
    "hundred-thousand-ton": ["100,000-ton"],
    "two-point-five-meter-per-second": ["2.5 m/s"],
    "forty-five-millimeter": ["45mm"],
    "eh-forty-seven": ["EH47"],
    "benjamin-feir": ["Benjamin", "Feir"],
    "x-band": ["X-band"],
    "c-band": ["C-band"],
    "hull-girder": ["hull", "girder"],
    "green-water": ["green", "water"],
    "crack-arresting": ["crack", "arresting"],
    "cloud-piercing": ["cloud", "piercing"],
    "opposing-current": ["opposing", "current"],
    "caustic-avoidance": ["caustic", "avoidance"],
    "wave-spectrum": ["wave", "spectrum"],
    "wave-group": ["wave", "group"],
    "downward-pointing": ["downward", "pointing"],
    "near-vertical": ["near", "vertical"],
    "razor-steep": ["razor", "steep"],
    "pitch-black": ["pitch-black"],
    "deep-sea": ["deep-sea"],
    "extreme-weather": ["extreme", "weather"],
    "high-tensile": ["high", "tensile"],
    "high-speed": ["high-speed"],
    "double-hull": ["double", "hull"],
    "highest-stress": ["highest", "stress"],
    "great-circle": ["great", "circle"],
    "rogue-wave": ["rogue", "wave"],
    "mast-mounted": ["mast", "mounted"],
    "sea-surface": ["sea", "surface"],
    "ten-thousand-year": ["10,000-year"],
    "ultra-tough": ["ultra", "tough"],
    "ninety-five": ["1995"],
    "two-week": ["2-week"],
    "head-on": ["head-on"],
    "out-muscle": ["out-muscle"],
    "open-ocean": ["open", "ocean"],
}


def _format_caption_words(words: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Compact long hyphenated tokens for crisp karaoke wrapping without altering audio."""
    out: list[dict[str, Any]] = []
    for item in words:
        raw = str(item["word"])
        low = raw.lower().rstrip(".,!?;:—")
        punct = raw[len(low) :]
        repl = CAPTION_TOKEN_MAP.get(low)
        if not repl:
            out.append(item)
            continue
        t0 = float(item["startSec"])
        t1 = float(item["endSec"])
        step = (t1 - t0) / max(1, len(repl))
        for idx, tok in enumerate(repl):
            out.append(
                {
                    "word": tok + (punct if idx == len(repl) - 1 else ""),
                    "startSec": round(t0 + idx * step, 3),
                    "endSec": round(t0 + (idx + 1) * step, 3),
                }
            )
    return out


def _fmt_mmss(sec: float) -> str:
    total = int(round(sec))
    m, s = divmod(total, 60)
    return f"{m:02d}:{s:02d}"


def _remap_markers_to_words(raw_text: str, seg_words: list[dict[str, Any]], word_offset: int) -> list[dict[str, Any]]:
    """Map [[BEAT:role]] marker indices proportionally onto actual TTS word events."""
    clean_text, markers = parse_beat_markers(raw_text)
    clean_count = max(1, len(clean_text.split()))
    actual_count = max(1, len(seg_words))
    remapped: list[dict[str, Any]] = []
    for m in markers:
        local_idx = int(round((m["wordIndex"] / clean_count) * actual_count))
        local_idx = max(0, min(actual_count - 1, local_idx))
        remapped.append(
            {
                "role": m["role"],
                "wordIndex": word_offset + local_idx,
            }
        )
    return remapped


def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    SEG_CACHE_DIR.mkdir(parents=True, exist_ok=True)
    WAV_WORK_DIR.mkdir(parents=True, exist_ok=True)
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    FINAL_DIR.mkdir(parents=True, exist_ok=True)

    build_shared_sfx_library(ROOT_DIR / "public" / "audio" / "sfx")

    chapter_records: list[dict[str, Any]] = []
    master_cursor_sec = 0.0

    for ch in CHAPTERS:
        ch_id = ch["id"]
        lead_sec = float(ch.get("leadSec", 1.35))
        seg_wavs: list[tuple[Path, float]] = []
        seg_meta: list[dict[str, Any]] = []

        lead_wav = SEG_CACHE_DIR / f"{ch_id}_lead.wav"
        n_lead = int(round(lead_sec * 48000))
        with wave.open(str(lead_wav), "wb") as wf:
            wf.setnchannels(2)
            wf.setsampwidth(2)
            wf.setframerate(48000)
            wf.writeframes(np.zeros((n_lead, 2), dtype=np.int16).tobytes())
        seg_wavs.append((lead_wav, 0.0))

        for seg in ch["segments"]:
            seg_wav = SEG_CACHE_DIR / f"{seg['id']}.wav"
            seg_json = SEG_CACHE_DIR / f"{seg['id']}.json"
            if seg_wav.exists() and seg_json.exists():
                info = json.loads(seg_json.read_text(encoding="utf-8"))
            else:
                info = synthesize_segment(
                    text=seg["text"],
                    dst_wav=seg_wav,
                    speaker=seg["speaker"],
                    voice=seg["voice"],
                    style=seg["style"],
                    archival_filter=bool(seg.get("archivalFilter", False)),
                    prefer_gemini=True,
                )
                seg_json.write_text(json.dumps(info, indent=2), encoding="utf-8")
                time.sleep(0.35)
            seg_wavs.append((seg_wav, float(seg["gapAfter"])))
            seg_meta.append({"seg": seg, "info": info})

        ch_nar_wav = WAV_WORK_DIR / f"{ch_id}_narration.wav"
        ch_dur_sec, spans = concat_wavs_with_gaps(seg_wavs, ch_nar_wav)
        ch_frames = int(math.ceil(ch_dur_sec * FPS))

        ch_nar_mp3 = AUDIO_DIR / f"{ch_id}_narration.mp3"
        encode_wav_to_mp3(ch_nar_wav, ch_nar_mp3, bitrate="256k")

        ch_bgm_wav = WAV_WORK_DIR / f"{ch_id}_bgm.wav"
        build_chapter_ambient_bgm(
            dst_wav=ch_bgm_wav,
            duration_sec=ch_dur_sec + 0.6,
            root_hz=float(ch["bgmRootHz"]),
            seed=600 + int(ch["num"]),
            tension=float(ch["tension"]),
        )
        ch_bgm_mp3 = AUDIO_DIR / f"{ch_id}_bgm.mp3"
        encode_wav_to_mp3(ch_bgm_wav, ch_bgm_mp3, bitrate="256k")

        words_local: list[dict[str, Any]] = []
        seg_timings: list[dict[str, Any]] = []
        combined_markers: list[dict[str, Any]] = []

        for idx, sm in enumerate(seg_meta):
            sp = spans[idx + 1]
            s_start = sp["startSec"]
            s_end = sp["endSec"]
            seg_words = sm["info"]["words"]
            seg_timings.append(
                {
                    "id": sm["seg"]["id"],
                    "speaker": sm["seg"]["speaker"],
                    "engine": sm["info"]["engine"],
                    "account": sm["info"]["account"],
                    "startSec": s_start,
                    "endSec": s_end,
                    "startFrame": int(round(s_start * FPS)),
                    "endFrame": int(round(s_end * FPS)),
                }
            )
            remapped = _remap_markers_to_words(sm["seg"]["text"], seg_words, len(words_local))
            for rm in remapped:
                combined_markers.append(
                    {
                        "id": f"b{len(combined_markers) + 1:02d}_{rm['role']}",
                        "role": rm["role"],
                        "wordIndex": rm["wordIndex"],
                    }
                )
            for w in seg_words:
                words_local.append(
                    {
                        "word": w["word"],
                        "startSec": round(s_start + float(w["startSec"]), 3),
                        "endSec": round(s_start + float(w["endSec"]), 3),
                    }
                )

        ch_beats = build_beats_from_words(
            words=words_local,
            markers=combined_markers,
            total_frames=ch_frames,
            fps=FPS,
            min_beat_frames=120,
        )

        chapter_records.append(
            {
                "id": ch_id,
                "num": ch["num"],
                "title": ch["title"],
                "subtitle": ch["subtitle"],
                "narrationFile": f"audio/ep06/{ch_id}_narration.mp3",
                "bgmFile": f"audio/ep06/{ch_id}_bgm.mp3",
                "durationSec": ch_dur_sec,
                "durationFrames": ch_frames,
                "masterStartSec": round(master_cursor_sec, 3),
                "masterStartFrame": int(round(master_cursor_sec * FPS)),
                "segments": seg_timings,
                "beats": ch_beats,
                "words": _format_caption_words(words_local),
            }
        )
        master_cursor_sec += ch_dur_sec

    # Synthesize 2 Native 9:16 Teasers with exact [[BEAT:...]] alignment
    teaser_records: dict[str, Any] = {}
    for ts in TEASERS:
        tid = ts["id"]
        t_wav = WAV_WORK_DIR / f"{tid}_narration.wav"
        t_json = SEG_CACHE_DIR / f"{tid}.json"
        if t_wav.exists() and t_json.exists():
            info = json.loads(t_json.read_text(encoding="utf-8"))
        else:
            info = synthesize_segment(
                text=ts["text"],
                dst_wav=t_wav,
                speaker="narrator",
                voice="Charon",
                style=NARRATOR_STYLE,
                archival_filter=False,
                prefer_gemini=True,
            )
            t_json.write_text(json.dumps(info, indent=2), encoding="utf-8")
            time.sleep(0.35)

        dur = round(float(info["durationSec"]) + 0.85, 3)
        frames = int(math.ceil(dur * FPS))

        t_nar_mp3 = AUDIO_DIR / f"{tid}_narration.mp3"
        encode_wav_to_mp3(t_wav, t_nar_mp3, bitrate="256k")

        t_bgm_wav = WAV_WORK_DIR / f"{tid}_bgm.wav"
        build_chapter_ambient_bgm(
            dst_wav=t_bgm_wav,
            duration_sec=dur + 0.6,
            root_hz=float(ts["bgmRootHz"]),
            seed=960 if tid == "teaser1" else 961,
            tension=float(ts["tension"]),
        )
        t_bgm_mp3 = AUDIO_DIR / f"{tid}_bgm.mp3"
        encode_wav_to_mp3(t_bgm_wav, t_bgm_mp3, bitrate="256k")

        remapped_ts = _remap_markers_to_words(ts["text"], info["words"], 0)
        ts_markers = [
            {"id": f"b{i + 1:02d}_{m['role']}", "role": m["role"], "wordIndex": m["wordIndex"]}
            for i, m in enumerate(remapped_ts)
        ]
        ts_beats = build_beats_from_words(
            words=info["words"],
            markers=ts_markers,
            total_frames=frames,
            fps=FPS,
            min_beat_frames=90,
        )

        teaser_records[tid] = {
            "id": tid,
            "title": ts["title"],
            "narrationFile": f"audio/ep06/{tid}_narration.mp3",
            "bgmFile": f"audio/ep06/{tid}_bgm.mp3",
            "durationSec": dur,
            "durationFrames": frames,
            "engine": info["engine"],
            "account": info["account"],
            "beats": ts_beats,
            "words": _format_caption_words(info["words"]),
        }

    total_master_frames = sum(c["durationFrames"] for c in chapter_records)
    timeline = {
        "episodeCode": "EP06",
        "pipelineVersion": "v7",
        "openingArchetype": "TelemetryCountdownHook",
        "title": "How 30-Meter Rogue Waves Break 100,000-Ton Ships — The Impossible Ocean Physics",
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
    }
    (DATA_DIR / "ep06_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['title'].title()}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP06",
        "pipelineVersion": "v7",
        "openingArchetype": "TelemetryCountdownHook",
        "primaryTitle": "How 30-Meter Rogue Waves Break 100,000-Ton Ships — The Impossible Ocean Physics",
        "abTitles": [
            "30-Meter Walls Out of Calm Seas: How Rogue Waves Snap 100,000-Ton Ships",
            "Why Linear Physics Failed: Inside 100-Ton/m² Rogue Waves & Ship-Breaking Stress",
        ],
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "On New Year's Day 1995, a downward laser sensor beneath the Draupner oil platform in the North Sea recorded "
            "a 25.6-meter vertical wall of water rising out of 12-meter seas—ending 300 years of oceanography denial in seconds.\n\n"
            "In this Blueprint Earth v7 extreme marine-engineering deep dive, we animate the exact fluid dynamics and naval architecture "
            "behind 30-meter rogue waves: how Benjamin-Feir nonlinear modulational instability steals energy from neighboring swells, "
            "how South Africa's opposing Agulhas Current focuses swells into ship-killing caustic beams, why 100-ton/m² slamming loads "
            "and hogging/sagging bending moments snap 300-meter steel keels in half, how flared bows and EH47 crack-arresting steel fight back, "
            "and how Synthetic Aperture Radar satellites and 2-minute X-band bridge radars keep 100,000-ton vessels alive in wilder oceans.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #RogueWaves #OceanPhysics #MarineEngineering #DraupnerWave #ShipDesign"
        ),
        "youtubeTags": [
            "rogue waves explained",
            "Draupner wave 1995",
            "Benjamin-Feir instability",
            "how rogue waves break ships",
            "hogging and sagging ship hull",
            "Agulhas current rogue waves",
            "synthetic aperture radar waves",
            "Blueprint Earth",
            "extreme marine engineering documentary",
        ],
        "facebookLongCaption": (
            "On New Year's Day 1995, a laser sensor in the North Sea caught a 25.6-meter wall of water rising out of 12-meter seas—ending 300 years of sailor myth. "
            "See how Benjamin-Feir instability turns normal swells into 100-ton/m² monsters, how hogging & sagging snaps 300-meter steel hulls, "
            "and how satellites & 2-minute X-band radar keep 100,000-ton ships alive. Watch on Blueprint Earth! #BlueprintEarth #RogueWaves #MarineEngineering"
        ),
        "facebookReelsCaption1": (
            "100 TONS PER SQUARE METER. A 30-meter rogue wave hits a 300-meter cargo ship with nearly 10× its design limit—like stacking 60 SUVs on a dining table—and snaps its keel across an empty trough. "
            "Full ocean-physics breakdown on Blueprint Earth. #BlueprintEarth #RogueWaves #OceanPhysics #Engineering"
        ),
        "facebookReelsCaption2": (
            "How do you spot a 30-meter rogue wave hidden inside a winter cyclone? Cloud-piercing SAR satellites 700 km overhead caught over 10 monster walls in 3 weeks—and shipboard X-band radar now gives captains a 2-minute warning! "
            "Watch the full episode on Blueprint Earth. #BlueprintEarth #MarineEngineering #Satellites #RogueWaves"
        ),
    }
    (FINAL_DIR / "Ep06_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

    summary = {
        "totalMasterSec": timeline["totalDurationSec"],
        "totalMasterFrames": total_master_frames,
        "chapters": [
            {
                "id": c["id"],
                "sec": c["durationSec"],
                "frames": c["durationFrames"],
                "beatCount": len(c["beats"]),
                "engines": [s["engine"] for s in c["segments"]],
                "accounts": [s["account"] for s in c["segments"]],
            }
            for c in chapter_records
        ],
        "teasers": {
            k: {
                "sec": v["durationSec"],
                "frames": v["durationFrames"],
                "beatCount": len(v["beats"]),
                "engine": v["engine"],
                "account": v["account"],
            }
            for k, v in teaser_records.items()
        },
        "mp3Files": sorted([p.name for p in AUDIO_DIR.glob("*.mp3")]),
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
