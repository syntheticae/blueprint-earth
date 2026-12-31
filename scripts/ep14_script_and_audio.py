"""Blueprint Earth Ep14 — v8.3 Acoustic Forced-Alignment Script, 8-Key Gemini TTS (256kbps MP3), Sub-Beat Slicing, Dynamic BGM & Metadata Generator.

Topic: "How Engineers Are Drilling 20 Kilometers Into Earth Without Drill Bits — The Impossible Physics of Vaporizing Granite"
Pipeline: v8.3 Daylight Anti-Murk + Exact faster-whisper VO Sync + <7.5s Multi-Angle Pacing + Stacked 9:16 Vertical Sims
  - Opening Archetype: LiveFootageKineticSlam (Daylight Icelandic geothermal steam eruption & drilling rig, start of 3rd 5-archetype cycle!).
  - STRICTLY 14 Gemini TTS calls total (2 continuous segments x 6 chapters = 12 + 1 tight segment x 2 teasers = 2).
  - Exact acoustic word alignment via local CPU faster-whisper (with pure-NumPy RMS VAD fallback), logged into ep14_timeline.json.
  - Zero raw Greek mu, zero $B/$M shorthands, 4-digit years written as digits.
"""

from __future__ import annotations

import json
import math
import re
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
    parse_pause_markers,
    synthesize_segment,
)
from sound_design_engine import build_chapter_ambient_bgm, build_shared_sfx_library

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep14"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep14_segments"
WAV_WORK_DIR = ROOT_DIR / "out" / "ep14_wav"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative, energetic American science-documentary narrator like Neo, Fern, and Real Engineering. "
    "Crisp conversational clarity with punchy cadence, zero dead-air drags, and subtle wonder when revealing "
    "geophysics, millimeter-wave plasma, and supercritical steam breakthroughs."
)

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "THE 12-KILOMETER WALL",
        "displayTitle": "The 12-Kilometer Wall",
        "subtitle": "Voyager vs Kola Superdeep Borehole 12.2 km limit, 500°C clean heat under every city, and vaporizing granite without drill bits",
        "leadSec": 0.30,
        "bgmRootHz": 65.41,
        "tension": 0.72,
        "segments": [
            {
                "id": "ch01_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.42,
                "text": (
                    "[[BEAT:paradox]] "
                    "Humanity has sent spacecraft twenty-four billion kilometers into interstellar space, yet straight beneath your shoes sits an engineering barrier we have never broken. "
                    "[[PAUSE:0.7]] "
                    "The deepest hole humans ever drilled—the Soviet Kola Superdeep Borehole—took nineteen grueling years and stopped dead at twelve point two kilometers, barely zero point two percent of the way to Earth's core. "
                    "[[BEAT:montage]] "
                    "Why would engineers today want to smash past that record and plunge twenty kilometers down into solid basement granite?"
                ),
            },
            {
                "id": "ch01_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.65,
                "text": (
                    "[[BEAT:naive_fail]] "
                    "Because twenty kilometers beneath almost every city on Earth, rock temperatures climb past five hundred degrees Celsius—enough clean, constant thermal energy locked in Earth's crust to power all of human civilization for millions of years. "
                    "[[BEAT:stakes]] "
                    "The problem is mechanical: down there, diamond drill bits shatter and steel pipes twist like warm plastic. So engineers are throwing out the drill bit entirely—and firing a one-megawatt nuclear fusion beam straight down into solid rock. "
                    "[[BEAT:bridge]] "
                    "How do you vaporize twenty kilometers of granite without touching it, keep the tunnel from collapsing, and turn Earth itself into a boiler? Let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "WHY STEEL AND DIAMOND FAIL",
        "displayTitle": "Why Steel and Diamond Fail",
        "subtitle": "Why shallow geothermal is trapped in Iceland, 48-hour pipe trips, mud motor meltdowns, and the rotary torque wall",
        "leadSec": 0.85,
        "bgmRootHz": 58.27,
        "tension": 0.70,
        "segments": [
            {
                "id": "ch02_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.42,
                "text": (
                    "[[BEAT:naive_fail]] "
                    "You might wonder why we do not simply build geothermal power plants everywhere the way Iceland does. "
                    "Iceland sits directly over a thin volcanic rift where scorching magma rises within two kilometers of the surface. Across ninety-nine percent of the planet, however, Earth's crust is thick, cold, crystalline granite—meaning commercial rotary rigs would have to grind ten to twenty kilometers deep to hit the same five-hundred-degree heat. "
                    "[[BEAT:tour]] "
                    "That is where mechanical drilling hits a brick wall. Every time a hundred-thousand-dollar synthetic diamond bit dulls against razor-hard granite ten kilometers down, crews must haul out and unscrew ten thousand meters of heavy steel pipe, swap the bit, and feed the entire string back down—burning two full days without advancing a single centimeter."
                ),
            },
            {
                "id": "ch02_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.65,
                "text": (
                    "[[BEAT:mechanism_sim]] "
                    "Worse still, the deeper you push, the faster everything cooks. Above two hundred degrees Celsius, rubber downhole seals melt, mud-motor electronics fry, and rock stops behaving like brittle stone—turning into dense, pressurized plastic that seizes spinning pipes instantly. "
                    "[[PAUSE:0.75]] "
                    "At Kola in 1989, the granite reached just one hundred eighty degrees and still defeated the strongest drill string on Earth. Reaching five hundred degrees with spinning metal is physically hopeless. "
                    "[[BEAT:hardware]] "
                    "To unlock deep geothermal everywhere on Earth, you cannot grind the rock—you have to evaporate it from a safe distance."
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "BORROWING A FUSION CANNON",
        "displayTitle": "Borrowing a Fusion Cannon",
        "subtitle": "MIT spinout Quaise Energy, 1 MW 170 GHz tokamak gyrotrons, why lasers fail in rock dust, and corrugated waveguides",
        "leadSec": 0.85,
        "bgmRootHz": 61.74,
        "tension": 0.76,
        "segments": [
            {
                "id": "ch03_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.42,
                "text": (
                    "[[BEAT:paradox]] "
                    "The breakthrough came from an unlikely corner of physics: nuclear fusion reactors. "
                    "For fifty years, fusion scientists perfected a vacuum-tube device called a gyrotron—a superconducting particle beam that fires continuous one-megawatt blasts of electromagnetic radiation to heat tokamak plasma past one hundred million degrees. "
                    "[[BEAT:metaphor]] "
                    "In 2018, researchers from MIT realized you could aim that exact same fusion beam straight down into the ground. You might ask why not simply use an industrial laser instead. Because optical laser wavelengths are microscopic—the instant a laser vaporizes rock, the resulting cloud of dust and glowing plasma blocks and scatters the beam completely."
                ),
            },
            {
                "id": "ch03_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.65,
                "text": (
                    "[[BEAT:mechanism_sim]] "
                    "A gyrotron operates at ninety-five to one hundred seventy gigahertz—producing millimeter waves with a wavelength roughly one point eight millimeters long, a thousand times wider than laser light. "
                    "[[PAUSE:0.7]] "
                    "Those longer waves punch effortlessly straight through swirling clouds of rock dust and superheated ash. Guided down a hollow, corrugated metallic tube with less than one percent energy loss per kilometer, the focused beam strikes solid basement granite at over two thousand five hundred degrees Celsius—sublimating stone straight into vapor without a single moving part downhole. "
                    "[[BEAT:bridge]] "
                    "No drill bit touches the face. No pipe spins. And zero trips are needed to swap worn steel."
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "GLASS ARMOR AND PURGE GAS",
        "displayTitle": "Glass Armor and Purge Gas",
        "subtitle": "500 MPa crustal squeeze, self-vitrifying obsidian borehole liner, pressurized nitrogen/argon ash purge, and hybrid drilling",
        "leadSec": 0.85,
        "bgmRootHz": 55.00,
        "tension": 0.74,
        "segments": [
            {
                "id": "ch04_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.42,
                "text": (
                    "[[BEAT:montage]] "
                    "Vaporizing granite solves the drill-bit problem—but it immediately triggers two brutal underground survival challenges. First, twenty kilometers down, the crushing weight of overlying rock squeezes inward at five hundred megapascals, five thousand times atmospheric pressure. Second, where do thousands of tons of vaporized rock dust actually go? "
                    "[[BEAT:mechanism_sim]] "
                    "Here is the astonishing side-effect of millimeter-wave heating: while the center of the beam vaporizes rock at the bottom face, radiant heat along the outer rim melts the surrounding granite wall—which instantly freezes into a smooth, impermeable shell of vitrified obsidian glass."
                ),
            },
            {
                "id": "ch04_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.65,
                "text": (
                    "[[BEAT:tour]] "
                    "Instead of lowering twenty kilometers of expensive steel casing and wet cement—which would crack in five-hundred-degree heat anyway—the beam literally glass-lines and seals its own tunnel as it descends. "
                    "[[BEAT:comparison]] "
                    "Meanwhile, high-pressure nitrogen or argon purge gas pumps continuously down the center waveguide, cooling the metal walls and blasting fine vaporized rock ash straight back up the outer annulus to the surface. "
                    "Engineers do not even waste beam power near the surface: ordinary rotary rigs drill the first three to five kilometers fast and cheap, then the gyrotron takes over for the extreme basement granite below."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "SUPERCRITICAL WATER: 10X POWER",
        "displayTitle": "Supercritical Water: 10x Power",
        "subtitle": "Crossing 374°C and 221 bar critical point, liquid density with gas viscosity, 3,200 kJ/kg enthalpy, and 40 MW single wells",
        "leadSec": 0.85,
        "bgmRootHz": 69.30,
        "tension": 0.78,
        "segments": [
            {
                "id": "ch05_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.42,
                "text": (
                    "[[BEAT:paradox]] "
                    "Why go all the way down to five hundred degrees Celsius when ordinary water boils at just one hundred degrees? "
                    "Because deep inside hot pressurized granite, water crosses one of the most dramatic phase boundaries in all of thermodynamics: the critical point at three hundred seventy-four degrees Celsius and two hundred twenty-one bar of pressure. "
                    "[[BEAT:mechanism_sim]] "
                    "Beyond that threshold, liquid water and steam stop existing as separate states. They merge into a bizarre fourth state called a supercritical fluid—nearly as dense as liquid water, yet flowing through microscopic rock fractures with the effortless speed of a gas."
                ),
            },
            {
                "id": "ch05_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.65,
                "text": (
                    "[[BEAT:metaphor]] "
                    "That single phase shift transforms the economics of clean power. Every kilogram of supercritical water racing back up a deep shaft carries over three thousand two hundred kilojoules of enthalpy—delivering five to ten times more electricity than shallow boiling steam. "
                    "[[PAUSE:0.75]] "
                    "While a conventional geothermal borehole produces barely four megawatts, a single supercritical well can unleash thirty to fifty megawatts of steady twenty-four-seven baseload electricity—matching ten giant offshore wind turbines from a footprint smaller than a tennis court. "
                    "[[BEAT:hardware]] "
                    "At the surface, that scorching high-pressure vapor slams straight into precision forged steam-turbine blades spinning at three thousand revolutions per minute."
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "REPOWERING RETIRED COAL PLANTS",
        "displayTitle": "Repowering Retired Coal Plants",
        "subtitle": "Drop-in 500°C coal turbine compatibility, gigawatt substation reuse, 2026 field rigs, and honest remaining hurdles",
        "leadSec": 0.85,
        "bgmRootHz": 65.41,
        "tension": 0.72,
        "segments": [
            {
                "id": "ch06_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.42,
                "text": (
                    "[[BEAT:montage]] "
                    "And here is the masterstroke that makes deep geothermal so disruptive in 2026: we already built the power plants. "
                    "Every coal and natural-gas power station on Earth is fundamentally a giant five-hundred-degree steam turbine wired into high-voltage grid substations. "
                    "[[BEAT:split_evidence]] "
                    "Instead of scrapping billions of dollars in turbines, cooling towers, and transmission lines, engineers can simply shut down the coal boiler, drill supercritical boreholes right in the parking lot, and pipe Earth's own five-hundred-degree heat straight into the existing generators—converting fossil stations into zero-carbon twenty-four-seven baseload plants."
                ),
            },
            {
                "id": "ch06_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.70,
                "text": (
                    "[[BEAT:hardware]] "
                    "Of course, monumental hurdles still stand ahead. In 2026, field crews are still scaling prototype hundred-kilowatt rigs in Texas and Oregon toward full one-megawatt systems—proving they can keep delicate corrugated waveguides aligned straight over kilometers of pressurized rock without arc breakdown, while driving per-well drilling costs down to commercial scale. "
                    "[[BEAT:finale]] "
                    "Yet if millimeter-wave beams conquer the twenty-kilometer crust, clean baseload energy stops depending on wind, sunshine, or volcanic geography. Every city on Earth will sit directly on top of an inexhaustible planetary reactor."
                ),
            },
        ],
    },
]

TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "Ep14 Teaser 1 — Vaporizing 20 km of Granite With ZERO Drill Bits",
        "bgmRootHz": 65.41,
        "tension": 0.82,
        "text": (
            "[[BEAT:hook]] "
            "The deepest hole humans ever drilled stopped dead at twelve kilometers—because solid granite melted steel pipes and shattered diamond bits! "
            "[[BEAT:mechanism]] "
            "Now engineers are throwing away the drill bit completely and aiming a one-megawatt nuclear fusion beam called a gyrotron straight down into the Earth! "
            "[[BEAT:breakthrough]] "
            "Unlike lasers that get blocked by rock dust, one-hundred-seventy-gigahertz millimeter waves punch right through the ash cloud—vaporizing solid granite at twenty-five hundred degrees while glass-lining the tunnel walls automatically! "
            "[[BEAT:cta]] "
            "Watch the full twenty-kilometer geothermal blueprint now on Blueprint Earth."
        ),
    },
    {
        "id": "teaser2",
        "title": "Ep14 Teaser 2 — 500°C Supercritical Water: 10x Clean Power From One Hole",
        "bgmRootHz": 61.74,
        "tension": 0.80,
        "text": (
            "[[BEAT:hook]] "
            "Why are engineers drilling twenty kilometers straight down to hit five-hundred-degree rock when water boils at one hundred? "
            "[[BEAT:mechanism]] "
            "Because past three hundred seventy-four degrees and two hundred twenty-one bar of pressure, water crosses its critical point—merging liquid and gas into a dense supercritical fluid carrying ten times more energy per kilogram! "
            "[[BEAT:breakthrough]] "
            "A single twenty-kilometer hole can unleash forty megawatts of constant clean power—plugging straight into retired coal power plant turbines without building new grids! "
            "[[BEAT:cta]] "
            "See the four breakthroughs unlocking Earth's reactor on Blueprint Earth."
        ),
    },
]


def _validate_clean_script_text() -> None:
    bad_patterns = [
        (re.compile(r"\u03bc|\u00b5"), "Raw Greek mu detected — spell out 'micron'/'micro'"),
        (re.compile(r"\$\d+(?:\.\d+)?\s*[BMK]\b", re.I), "Shorthand currency ($B/$M/$K) — spell out words"),
        (re.compile(r"\b\d+(?:\.\d+)?\s*(?:km/h|kWh|MW|GW|GHz|MPa|kJ|°C)\b"), "Abbreviated unit in TTS — spell out cleanly"),
    ]
    all_texts: list[tuple[str, str]] = []
    for ch in CHAPTERS:
        for seg in ch["segments"]:
            all_texts.append((seg["id"], seg["text"]))
    for ts in TEASERS:
        all_texts.append((ts["id"], ts["text"]))
    for sid, txt in all_texts:
        for pat, msg in bad_patterns:
            m = pat.search(txt)
            if m:
                raise ValueError(f"Script hygiene failure in {sid}: {msg} -> {m.group(0)!r}")


def _enforce_max_subbeat_frames(beats: list[dict[str, Any]], max_sub_frames: int) -> list[dict[str, Any]]:
    """Guarantee mathematically that zero subBeats exceed max_sub_frames (hard <7.5s / <5.0s ceiling)."""
    for b in beats:
        subs = b.get("subBeats") or []
        b_start = int(b["startFrame"])
        b_dur = int(b["durationFrames"])
        b_end = int(b.get("endFrame", b_start + b_dur))
        if not subs:
            subs = [{"id": f"{b['id']}_s1", "startFrame": b_start, "endFrame": b_end, "durationFrames": b_dur}]
        refined: list[dict[str, Any]] = []
        for sb in subs:
            s0 = int(sb["startFrame"])
            dur = int(sb.get("durationFrames", max(1, int(sb.get("endFrame", s0 + 1)) - s0)))
            e0 = int(sb.get("endFrame", s0 + dur))
            if dur <= max_sub_frames:
                refined.append({"id": "", "startFrame": s0, "endFrame": e0, "durationFrames": dur})
            else:
                parts = max(2, int(math.ceil(dur / float(max_sub_frames))))
                step = dur / float(parts)
                for p in range(parts):
                    ps = s0 + int(round(p * step))
                    pe = e0 if p == parts - 1 else s0 + int(round((p + 1) * step))
                    refined.append({"id": "", "startFrame": ps, "endFrame": pe, "durationFrames": max(1, pe - ps)})
        for idx, r in enumerate(refined):
            r["id"] = f"{b['id']}_s{idx + 1}"
        b["subBeats"] = refined
    return beats


def _format_caption_words(words: list[dict[str, Any]]) -> list[dict[str, Any]]:
    out: list[dict[str, Any]] = []
    for w in words:
        tok = str(w.get("word", "")).strip()
        if not tok:
            continue
        out.append(
            {
                "word": tok,
                "startFrame": int(round(float(w["startSec"]) * FPS)),
                "endFrame": int(round(float(w["endSec"]) * FPS)),
                "startSec": round(float(w["startSec"]), 3),
                "endSec": round(float(w["endSec"]), 3),
            }
        )
    return out


def _fmt_mmss(sec: float) -> str:
    total = max(0, int(round(sec)))
    m, s = divmod(total, 60)
    return f"{m:02d}:{s:02d}"


def _remap_markers_to_words(raw_text: str, seg_words: list[dict[str, Any]], word_offset: int) -> list[dict[str, Any]]:
    clean_text, markers = parse_beat_markers(raw_text)
    clean_count = max(1, len(clean_text.split()))
    actual_count = max(1, len(seg_words))
    remapped: list[dict[str, Any]] = []
    for m in markers:
        local_idx = int(round((m["wordIndex"] / clean_count) * actual_count))
        local_idx = max(0, min(actual_count - 1, local_idx))
        remapped.append({"role": m["role"], "wordIndex": word_offset + local_idx})
    return remapped


def _remap_pauses_to_frames(raw_text: str, seg_words: list[dict[str, Any]], seg_start_sec: float) -> list[dict[str, Any]]:
    clean_text, _ = parse_beat_markers(raw_text)
    pauses = parse_pause_markers(raw_text)
    if not pauses or not seg_words:
        return []
    clean_count = max(1, len(clean_text.split()))
    actual_count = len(seg_words)
    out: list[dict[str, Any]] = []
    for p in pauses:
        idx = max(0, min(actual_count - 1, int(round((p["wordIndex"] / clean_count) * actual_count)) - 1))
        sec = seg_start_sec + float(seg_words[idx]["endSec"])
        out.append({"frame": int(round(sec * FPS)), "sec": round(sec, 3), "durationSec": p["durationSec"]})
    return out


def _merge_alignment_engine(engines: list[str]) -> str:
    if all(e == "faster-whisper" for e in engines):
        return "faster-whisper"
    if all(e in ("faster-whisper", "acoustic-vad") for e in engines):
        return "acoustic-vad"
    return "weighted"


def main() -> None:
    _validate_clean_script_text()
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
        lead_sec = float(ch.get("leadSec", 0.85))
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
                print(
                    f"[ep14] cached {seg['id']} ({info['durationSec']}s, {info['account']}, align={info.get('alignmentEngine')})",
                    flush=True,
                )
            else:
                print(f"[ep14] synthesizing {seg['id']}...", flush=True)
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
                print(
                    f"[ep14] done {seg['id']} ({info['durationSec']}s, {info['engine']}, {info['account']}, "
                    f"align={info.get('alignmentEngine')}, maxSil={info.get('maxInternalSilenceSec')}s)",
                    flush=True,
                )
                time.sleep(0.35)
            seg_wavs.append((seg_wav, float(seg["gapAfter"])))
            seg_meta.append({"seg": seg, "info": info})

        ch_nar_wav = WAV_WORK_DIR / f"{ch_id}_narration.wav"
        ch_dur_sec, spans = concat_wavs_with_gaps(seg_wavs, ch_nar_wav)
        ch_frames = int(math.ceil(ch_dur_sec * FPS))

        ch_nar_mp3 = AUDIO_DIR / f"{ch_id}_narration.mp3"
        encode_wav_to_mp3(ch_nar_wav, ch_nar_mp3, bitrate="256k")

        words_local: list[dict[str, Any]] = []
        seg_timings: list[dict[str, Any]] = []
        combined_markers: list[dict[str, Any]] = []
        pause_anchors: list[dict[str, Any]] = []
        align_engines: list[str] = []
        max_sil = 0.0

        for idx, sm in enumerate(seg_meta):
            sp = spans[idx + 1]
            s_start = sp["startSec"]
            s_end = sp["endSec"]
            seg_words = sm["info"]["words"]
            a_eng = str(sm["info"].get("alignmentEngine", "weighted"))
            s_sil = float(sm["info"].get("maxInternalSilenceSec", 0.0))
            align_engines.append(a_eng)
            max_sil = max(max_sil, s_sil)
            if idx < len(seg_meta) - 1:
                max_sil = max(max_sil, float(sm["seg"]["gapAfter"]))

            seg_timings.append(
                {
                    "id": sm["seg"]["id"],
                    "speaker": sm["seg"]["speaker"],
                    "engine": sm["info"]["engine"],
                    "account": sm["info"]["account"],
                    "alignmentEngine": a_eng,
                    "maxInternalSilenceSec": round(s_sil, 3),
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
            pause_anchors.extend(_remap_pauses_to_frames(sm["seg"]["text"], seg_words, s_start))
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
            target_sub_frames=135,
        )
        ch_beats = _enforce_max_subbeat_frames(ch_beats, max_sub_frames=210)  # <= 7.0s hard cap (<7.5s gate)

        beat_boundaries_sec = [round(b["startFrame"] / float(FPS), 3) for b in ch_beats[1:]]
        ch_bgm_wav = WAV_WORK_DIR / f"{ch_id}_bgm.wav"
        build_chapter_ambient_bgm(
            dst_wav=ch_bgm_wav,
            duration_sec=ch_dur_sec + 0.6,
            root_hz=float(ch["bgmRootHz"]),
            seed=1400 + int(ch["num"]),
            tension=float(ch["tension"]),
            beat_boundaries_sec=beat_boundaries_sec,
        )
        ch_bgm_mp3 = AUDIO_DIR / f"{ch_id}_bgm.mp3"
        encode_wav_to_mp3(ch_bgm_wav, ch_bgm_mp3, bitrate="256k")

        chapter_records.append(
            {
                "id": ch_id,
                "num": ch["num"],
                "title": ch["title"],
                "displayTitle": ch["displayTitle"],
                "subtitle": ch["subtitle"],
                "narrationFile": f"audio/ep14/{ch_id}_narration.mp3",
                "bgmFile": f"audio/ep14/{ch_id}_bgm.mp3",
                "durationSec": ch_dur_sec,
                "durationFrames": ch_frames,
                "masterStartSec": round(master_cursor_sec, 3),
                "masterStartFrame": int(round(master_cursor_sec * FPS)),
                "alignmentEngine": _merge_alignment_engine(align_engines),
                "maxInternalSilenceSec": round(max_sil, 3),
                "segments": seg_timings,
                "pauses": pause_anchors,
                "beats": ch_beats,
                "words": _format_caption_words(words_local),
            }
        )
        master_cursor_sec += ch_dur_sec

    teaser_records: dict[str, Any] = {}
    for ts in TEASERS:
        tid = ts["id"]
        t_wav = WAV_WORK_DIR / f"{tid}_narration.wav"
        t_json = SEG_CACHE_DIR / f"{tid}.json"
        if t_wav.exists() and t_json.exists():
            info = json.loads(t_json.read_text(encoding="utf-8"))
            print(
                f"[ep14] cached {tid} ({info['durationSec']}s, {info['account']}, align={info.get('alignmentEngine')})",
                flush=True,
            )
        else:
            print(f"[ep14] synthesizing {tid}...", flush=True)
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
            print(
                f"[ep14] done {tid} ({info['durationSec']}s, {info['engine']}, {info['account']}, "
                f"align={info.get('alignmentEngine')}, maxSil={info.get('maxInternalSilenceSec')}s)",
                flush=True,
            )
            time.sleep(0.35)

        dur = round(float(info["durationSec"]) + 0.75, 3)
        frames = int(math.ceil(dur * FPS))

        t_nar_mp3 = AUDIO_DIR / f"{tid}_narration.mp3"
        encode_wav_to_mp3(t_wav, t_nar_mp3, bitrate="256k")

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
            target_sub_frames=96,
        )
        ts_beats = _enforce_max_subbeat_frames(ts_beats, max_sub_frames=135)  # <= 4.5s hard cap (<5.0s gate)

        ts_boundaries_sec = [round(b["startFrame"] / float(FPS), 3) for b in ts_beats[1:]]
        t_bgm_wav = WAV_WORK_DIR / f"{tid}_bgm.wav"
        build_chapter_ambient_bgm(
            dst_wav=t_bgm_wav,
            duration_sec=dur + 0.6,
            root_hz=float(ts["bgmRootHz"]),
            seed=1490 if tid == "teaser1" else 1491,
            tension=float(ts["tension"]),
            beat_boundaries_sec=ts_boundaries_sec,
        )
        t_bgm_mp3 = AUDIO_DIR / f"{tid}_bgm.mp3"
        encode_wav_to_mp3(t_bgm_wav, t_bgm_mp3, bitrate="256k")

        teaser_records[tid] = {
            "id": tid,
            "title": ts["title"],
            "narrationFile": f"audio/ep14/{tid}_narration.mp3",
            "bgmFile": f"audio/ep14/{tid}_bgm.mp3",
            "durationSec": dur,
            "durationFrames": frames,
            "engine": info["engine"],
            "account": info["account"],
            "alignmentEngine": str(info.get("alignmentEngine", "weighted")),
            "maxInternalSilenceSec": round(float(info.get("maxInternalSilenceSec", 0.0)), 3),
            "beats": ts_beats,
            "words": _format_caption_words(info["words"]),
        }

    total_master_frames = sum(c["durationFrames"] for c in chapter_records)
    timeline = {
        "episodeCode": "EP14",
        "pipelineVersion": "v8.3",
        "openingArchetype": "LiveFootageKineticSlam",
        "title": "How Engineers Are Drilling 20 Kilometers Into Earth Without Drill Bits — The Impossible Physics of Vaporizing Granite",
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
    }
    (DATA_DIR / "ep14_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['displayTitle']}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP14",
        "pipelineVersion": "v8.3",
        "openingArchetype": "LiveFootageKineticSlam",
        "primaryTitle": "How Engineers Are Drilling 20 Kilometers Into Earth Without Drill Bits",
        "abTitles": [
            "Why Engineers Are Vaporizing 20 Kilometers of Solid Granite With a 1 MW Fusion Beam",
            "No Drill Bits: The Impossible Physics of 20-Kilometer Supercritical Geothermal",
        ],
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "The deepest hole humans ever drilled—the Soviet Kola Superdeep Borehole—took 19 years and stopped dead at 12.2 kilometers because heat and pressure twisted solid steel pipes and shattered diamond drill bits.\n\n"
            "In this Blueprint Earth v8.3 documentary, we open the full physics blueprint of millimeter-wave deep geothermal drilling: "
            "why conventional geothermal is trapped in volcanic hotspots like Iceland while 500°C basement granite sits 20 km under almost every city on Earth, "
            "why diamond bits and mud motors fail above 200°C, "
            "how engineers repurposed 1-megawatt 170 GHz nuclear fusion gyrotrons to vaporize solid rock at 2,500°C without touching it (punching straight through rock-dust plumes that block ordinary lasers), "
            "how radiant millimeter-wave heat melts borehole walls into self-vitrified obsidian glass armor while nitrogen purge gas evacuates vaporized ash, "
            "why crossing water's 374°C / 221 bar critical point unleashes 10x single-well power density (30–50 MW per shaft), "
            "and how 500°C supercritical boreholes can plug directly into retired coal power plant steam turbines.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #DeepGeothermal #Gyrotron #CleanEnergy #EngineeringDocumentary #SupercriticalGeothermal"
        ),
        "youtubeTags": [
            "deep geothermal drilling 20 km",
            "Quaise Energy gyrotron millimeter wave drilling",
            "drilling without drill bits vaporizing granite",
            "Kola Superdeep Borehole 12 km limit",
            "supercritical water 374 degrees 221 bar",
            "repowering coal power plants geothermal",
            "millimeter wave vs laser drilling",
            "vitrified glass borehole wall",
            "Blueprint Earth",
            "engineering documentary",
        ],
        "facebookLongCaption": (
            "NO DRILL BITS. 20 KILOMETERS STRAIGHT DOWN! Why the world's toughest diamond drill bits fail at 12 km—and how engineers are firing a 1-megawatt nuclear fusion gyrotron beam down hollow waveguides to vaporize 500°C granite, glass-line the shaft automatically, and unlock 10x supercritical clean baseload power straight inside retired coal plants on Blueprint Earth! "
            "#BlueprintEarth #DeepGeothermal #Gyrotron #CleanEnergy #Engineering"
        ),
        "facebookReelsCaption1": (
            "DRILLING 20 KM INTO SOLID GRANITE WITH ZERO DRILL BITS! How 1-megawatt 170 GHz fusion gyrotron beams vaporize rock at 2,500°C—punching right through dust clouds that block lasers on Blueprint Earth! "
            "#BlueprintEarth #Geothermal #Physics"
        ),
        "facebookReelsCaption2": (
            "WHY DRILL TO 500°C WHEN WATER BOILS AT 100°C? Past 374°C and 221 bar, water turns supercritical—unleashing 10x clean baseload power from one borehole straight into retired coal turbines on Blueprint Earth! "
            "#BlueprintEarth #CleanEnergy #Engineering"
        ),
    }
    (FINAL_DIR / "Ep14_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

    summary = {
        "totalMasterSec": timeline["totalDurationSec"],
        "totalMasterFrames": total_master_frames,
        "chapters": [
            {
                "id": c["id"],
                "sec": c["durationSec"],
                "frames": c["durationFrames"],
                "beatCount": len(c["beats"]),
                "subBeatCounts": [len(b.get("subBeats", [])) for b in c["beats"]],
                "alignmentEngine": c["alignmentEngine"],
                "maxInternalSilenceSec": c["maxInternalSilenceSec"],
                "engines": [s["engine"] for s in c["segments"]],
                "accounts": [s["account"] for s in c["segments"]],
            }
            for c in chapter_records
        ],
        "teasers": {
            tid: {
                "sec": tr["durationSec"],
                "frames": tr["durationFrames"],
                "beatCount": len(tr["beats"]),
                "subBeatCounts": [len(b.get("subBeats", [])) for b in tr["beats"]],
                "alignmentEngine": tr["alignmentEngine"],
                "maxInternalSilenceSec": tr["maxInternalSilenceSec"],
                "engine": tr["engine"],
                "account": tr["account"],
            }
            for tid, tr in teaser_records.items()
        },
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
