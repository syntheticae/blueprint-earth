"""Blueprint Earth Ep13 — v8.2 Acoustic Forced-Alignment Script, 8-Key Gemini TTS (256kbps MP3), Sub-Beat Slicing, Dynamic BGM & Metadata Generator.

Topic: "How 600 km/h Maglev Trains Float Without Touching the Track — The Impossible Physics of Superconducting Rail"
Pipeline: v8.2 Daylight-Balanced Cinema + Millisecond Acoustic Sync (faster-whisper) + <7.5s Multi-Angle Pacing
  - Opening Archetype: BlueprintUnfoldStage (Daylight Cyanotype Blueprint unfolding directly over 603 km/h Yamanashi L0 SCMaglev!).
  - STRICTLY 14 Gemini TTS calls total (2 continuous segments x 6 chapters = 12 + 1 tight segment x 2 teasers = 2).
  - Exact acoustic word alignment via local CPU faster-whisper (with pure-NumPy RMS VAD fallback), logged into ep13_timeline.json.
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

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep13"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep13_segments"
WAV_WORK_DIR = ROOT_DIR / "out" / "ep13_wav"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative, energetic American science-documentary narrator like Neo, Fern, and Real Engineering. "
    "Crisp conversational clarity with punchy cadence, zero dead-air drags, and subtle excitement when revealing "
    "electromagnetic and aerodynamic breakthroughs."
)

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "603 KM/H WITH ZERO WHEELS",
        "displayTitle": "603 km/h With Zero Wheels",
        "subtitle": "April 21, 2015 Yamanashi record, steel-wheel 350 km/h physics wall, and 10 cm pure air levitation",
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
                    "On April 21, 2015, beneath the sunlit snows of Mount Fuji, a gleaming white Japanese bullet train rocketed down a concrete U-shaped trough at six hundred three kilometers per hour—faster than a commercial turboprop airplane. "
                    "[[PAUSE:0.7]] "
                    "Yet look underneath its belly and you will see nothing touching the track at all. No steel wheels. No metal axles. Just ten full centimeters of empty daylight air separating four hundred metric tons of passengers and aluminum from solid concrete. "
                    "[[BEAT:montage]] "
                    "Why would Japan spend decades reinventing the train from scratch when its legendary Shinkansen already glides cleanly past three hundred kilometers per hour?"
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
                    "Because above three hundred fifty kilometers per hour, ordinary steel wheels hit an unforgiving physical wall. Microscopic rail bumps trigger violent high-frequency vibrations, overhead power pantographs erupt into destructive electrical arcs, and track maintenance costs skyrocket exponentially. "
                    "[[BEAT:stakes]] "
                    "To shatter the five-hundred-kilometer-per-hour barrier reliably every single day, engineers had to eliminate physical contact completely—turning the entire railway into a giant floating magnetic machine. "
                    "[[BEAT:bridge]] "
                    "How do you lift a four-hundred-ton train into mid-air, keep it centered during earthquakes, and blast it through solid alpine granite without a sonic boom? Let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "FROZEN TO MINUS 269 DEGREES",
        "displayTitle": "Frozen to Minus 269 Degrees",
        "subtitle": "Why ordinary copper coils melt, niobium-titanium superconductors at 4.2 Kelvin, and zero-resistance loops",
        "leadSec": 0.85,
        "bgmRootHz": 58.27,
        "tension": 0.68,
        "segments": [
            {
                "id": "ch02_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.42,
                "text": (
                    "[[BEAT:naive_fail]] "
                    "Floating a heavy train on magnetic fields sounds simple until you try building it with regular copper electromagnets. "
                    "Magnetic strength drops off steeply with distance. Pushing enough electric current through copper coils to bridge a ten-centimeter air gap generates ferocious electrical resistance heat—enough wasted energy to melt the windings unless you bolt a miniature power plant onto every single railcar. "
                    "[[BEAT:tour]] "
                    "Japan's L0 Series solves that heat trap by taking every magnet down to the edge of absolute zero. Hidden inside each compact stainless-steel bogie sits a sealed cryogenic vessel cooled with liquid helium to minus two hundred sixty-nine degrees Celsius—just four point two Kelvin, colder than the emptiness of deep space."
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
                    "At that extreme chill, race-track coils wound from niobium-titanium alloy wire cross a quantum threshold into superconductivity. Electrical resistance plunges to exact zero—not tiny, literally zero. "
                    "[[PAUSE:0.75]] "
                    "Technicians energize each loop once in the depot, close a superconducting switch, and unplug the power cable completely. A massive persistent electric current races around that frozen wire loop continuously for months with zero heat and zero battery drain, radiating a fierce magnetic field thirty thousand times stronger than Earth's natural pull. "
                    "[[BEAT:hardware]] "
                    "Compact onboard Gifford-McMahon cryocoolers continuously re-liquefy any boiling helium gas, keeping four frozen superconducting poles locked silently beneath every carriage."
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "THE FIGURE-EIGHT LEVITATION MIRACLE",
        "displayTitle": "The Figure-Eight Levitation Miracle",
        "subtitle": "150 km/h landing gear retraction, unpowered passive Figure-8 null-flux wall coils, and self-centering stability",
        "leadSec": 0.85,
        "bgmRootHz": 61.74,
        "tension": 0.74,
        "segments": [
            {
                "id": "ch03_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.42,
                "text": (
                    "[[BEAT:paradox]] "
                    "Here is the single most astonishing fact about Japan's superconducting maglev: the track uses zero electricity to hold the train in the air. "
                    "Look closely along both concrete sidewalls of the U-shaped guideway. Lined end to end sit thousands of simple aluminum loops twisted into a clean figure-eight shape—completely disconnected from any power grid. "
                    "[[BEAT:metaphor]] "
                    "Because those passive coils generate lift purely through electromagnetic induction, the train actually needs forward speed to take off. Just like a Boeing 737 sprinting down a sunlit runway, the L0 Series rolls out of the station on retractable rubber aircraft wheels until it hits one hundred fifty kilometers per hour—then lifts smoothly ten centimeters into thin air and tucks its landing gear cleanly inside its hull."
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
                    "Watch what happens inside a single figure-eight loop at five hundred kilometers per hour. When the train's passing superconducting magnet aligns perfectly with the center line, the upper and lower loops experience equal and opposite voltages that cancel out to zero—called null flux. "
                    "[[PAUSE:0.75]] "
                    "The split second gravity pulls the train down even a single millimeter, the lower loop receives stronger magnetic flux than the upper loop. Automatically, the lower loop fires a repelling pole pushing upward while the upper loop flips into an attracting pole pulling upward from above. "
                    "[[BEAT:bridge]] "
                    "Left and right sidewalls are cross-wired beneath the floor too—so if a crosswind or earthquake nudges the train sideways, physics itself slams it gently back to dead center with zero computers required."
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "THE TRACK IS THE MOTOR",
        "displayTitle": "The Track Is the Motor",
        "subtitle": "Linear synchronous motor traveling wave, trackside inverter substations, and 10x wider air gap vs German EMS",
        "leadSec": 0.85,
        "bgmRootHz": 55.00,
        "tension": 0.71,
        "segments": [
            {
                "id": "ch04_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.42,
                "text": (
                    "[[BEAT:montage]] "
                    "Floating ten centimeters above concrete solves friction—but without spinning wheels gripping steel rails, how do you launch a four-hundred-ton train forward to six hundred kilometers per hour? "
                    "You literally unroll an electric motor flat along the entire length of the railway. "
                    "[[BEAT:mechanism_sim]] "
                    "Behind every passive figure-eight levitation coil sits a second layer of powered propulsion windings linked to trackside substations. As the train rockets past, precision inverters rapidly flip those wall coils between north and south poles—creating a synchronized traveling magnetic wave racing down the concrete channel."
                ),
            },
            {
                "id": "ch04_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.65,
                "text": (
                    "[[BEAT:split_evidence]] "
                    "Each wall coil ahead of the bogie attracts the train's frozen superconducting magnets forward, while the coil right behind pushes them away—turning the train into a magnetic surfer riding an invisible electromagnetic crest. "
                    "Better still, substations only energize the exact short section containing a train, preventing wasted power across two hundred eighty-six kilometers of track. "
                    "[[BEAT:comparison]] "
                    "Compare that to Shanghai's German-designed maglev, which hugs a steel stator with a razor-thin ten-millimeter air gap controlled by high-speed active computers. Japan's superconducting null-flux gap is ten full times wider—giving vital seismic clearance across one of the most earthquake-active islands on Earth."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "DEFEATING THE TUNNEL SONIC BOOM",
        "displayTitle": "Defeating the Tunnel Sonic Boom",
        "subtitle": "120 dB tunnel micro-pressure cannon blast, 15-meter sculpted L0 duckbill nose, and vented concrete hoods",
        "leadSec": 0.85,
        "bgmRootHz": 51.91,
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
                    "Eliminate wheel friction completely and one colossal enemy steps forward: ordinary air. At five hundred kilometers per hour, aerodynamic drag swallows more than eighty percent of the train's total energy—and every mountain tunnel becomes a loaded cannon barrel. "
                    "[[BEAT:mechanism_sim]] "
                    "When a blunt high-speed nose plunges into a narrow concrete tunnel, trapped air cannot escape sideways. The train acts like a gigantic piston slammed into a syringe, launching a compressed pressure wave straight down the dark bore at the speed of sound—over twelve hundred kilometers per hour."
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
                    "As that wave races kilometers ahead through concrete walls, its leading edge steepens into a miniature shockwave. When it bursts out the distant portal, it detonates as a one-hundred-twenty-decibel tunnel boom—loud as a military artillery blast rattling village windows half a kilometer away. "
                    "[[BEAT:tour]] "
                    "To silence that sonic cannon, Japanese aerodynamicists ran evolutionary supercomputer simulations and sculpted the L0 Series' unmistakable fifteen-meter-long duckbill nose—more than half the length of the entire lead railcar! "
                    "Paired with perforated concrete tunnel hoods slotted with acoustic relief windows along every mountain entrance, air bleeds smoothly sideways before a pressure spike can ever form."
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "THE 64-BILLION-DOLLAR ALPINE CORRIDOR",
        "displayTitle": "The 64-Billion-Dollar Alpine Corridor",
        "subtitle": "Tokyo to Nagoya in 40 minutes, 8-km curve radius forcing 86% underground tunnels through Southern Alps",
        "leadSec": 0.85,
        "bgmRootHz": 65.41,
        "tension": 0.74,
        "segments": [
            {
                "id": "ch06_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.42,
                "text": (
                    "[[BEAT:montage]] "
                    "Why hasn't every country on Earth replaced its railways with five-hundred-kilometer-per-hour maglev? Look at the brutal geometry of Japan's Chuo Shinkansen connecting Tokyo and Nagoya. "
                    "[[BEAT:split_evidence]] "
                    "To slash that two-hundred-eighty-six-kilometer trip from ninety-five minutes down to a breathtaking forty minutes, the guideway cannot bend gracefully around valleys like an old train line. At five hundred kilometers per hour, tight curves hurl passengers sideways—forcing an extraordinary eight-kilometer minimum curve radius."
                ),
            },
            {
                "id": "ch06_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.75,
                "text": (
                    "[[BEAT:hardware]] "
                    "Drawing an arrow-straight line straight across Japan's three-thousand-meter Southern Alps meant pushing eighty-six percent of the entire railway deep underground—boring twenty-five-kilometer granite tunnels under fourteen hundred meters of crushing alpine rock while battling pressurized mountain aquifers and tectonic faults. "
                    "[[PAUSE:0.7]] "
                    "That monumental civil challenge has driven construction costs past sixty-four billion dollars and pushed opening targets into 2034 and beyond. "
                    "[[BEAT:finale]] "
                    "Yet once passengers glide from Tokyo to Nagoya in forty whisper-quiet minutes—hovering ten centimeters above concrete on loops of frozen superconducting current—the boundary between trains and aircraft will vanish forever."
                ),
            },
        ],
    },
]

TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "How Japan's 603 km/h Maglev Floats 10 cm in Mid-Air Using Zero Track Electricity",
        "bgmRootHz": 65.41,
        "tension": 0.78,
        "text": (
            "[[BEAT:hook]] "
            "At six hundred three kilometers per hour, Japan's L0 Maglev flies ten centimeters above concrete with zero wheels—yet the track uses zero electricity to lift it! "
            "[[BEAT:mechanism]] "
            "Inside each bogie, niobium-titanium superconducting loops chilled to minus two hundred sixty-nine degrees Celsius carry permanent zero-resistance currents. "
            "[[BEAT:breakthrough]] "
            "Once rubber landing wheels accelerate past one hundred fifty kilometers per hour, those passing magnets induce opposing poles inside passive figure-eight wall coils—automatically lifting and centering four hundred tons in pure air. "
            "[[BEAT:cta]] "
            "Watch the full superconducting blueprint now on Blueprint Earth."
        ),
    },
    {
        "id": "teaser2",
        "title": "Why Japan's 600 km/h Maglev Needs a 15-Meter Duckbill Nose to Stop a 120 dB Tunnel Boom",
        "bgmRootHz": 58.27,
        "tension": 0.80,
        "text": (
            "[[BEAT:hook]] "
            "Why does Japan's six-hundred-kilometer-per-hour maglev have an absurd fifteen-meter-long duckbill nose? Without it, every mountain tunnel explodes like a military cannon! "
            "[[BEAT:mechanism]] "
            "Plunging into concrete at five hundred kilometers per hour turns the train into a giant syringe piston—shooting a sonic pressure wave kilometers ahead at twelve hundred kilometers per hour to detonate at one hundred twenty decibels. "
            "[[BEAT:breakthrough]] "
            "That supercomputer-sculpted duckbill paired with slotted concrete entrance hoods bleeds air pressure smoothly sideways before a shockwave can form. "
            "[[BEAT:cta]] "
            "See all four physics breakthroughs on Blueprint Earth."
        ),
    },
]


def _validate_clean_script_text() -> None:
    """Enforce zero raw Greek mu, zero $B/$M/$K shorthands, and zero malformed markers."""
    bad_patterns = [
        (re.compile(r"[μµ]"), "Raw Greek mu detected (spell out micron/micro)"),
        (re.compile(r"\$[0-9,.]*[BMK]\b"), "Currency shorthand ($B/$M/$K) detected (spell out full words)"),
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
            subs = [
                {
                    "id": f"{b['id']}_s1",
                    "startFrame": b_start,
                    "endFrame": b_end,
                    "durationFrames": b_dur,
                }
            ]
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
                    f"[ep13] cached {seg['id']} ({info['durationSec']}s, {info['account']}, align={info.get('alignmentEngine')})",
                    flush=True,
                )
            else:
                print(f"[ep13] synthesizing {seg['id']}...", flush=True)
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
                    f"[ep13] done {seg['id']} ({info['durationSec']}s, {info['engine']}, {info['account']}, "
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
            seed=1300 + int(ch["num"]),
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
                "narrationFile": f"audio/ep13/{ch_id}_narration.mp3",
                "bgmFile": f"audio/ep13/{ch_id}_bgm.mp3",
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
                f"[ep13] cached {tid} ({info['durationSec']}s, {info['account']}, align={info.get('alignmentEngine')})",
                flush=True,
            )
        else:
            print(f"[ep13] synthesizing {tid}...", flush=True)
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
                f"[ep13] done {tid} ({info['durationSec']}s, {info['engine']}, {info['account']}, "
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
            seed=1390 if tid == "teaser1" else 1391,
            tension=float(ts["tension"]),
            beat_boundaries_sec=ts_boundaries_sec,
        )
        t_bgm_mp3 = AUDIO_DIR / f"{tid}_bgm.mp3"
        encode_wav_to_mp3(t_bgm_wav, t_bgm_mp3, bitrate="256k")

        teaser_records[tid] = {
            "id": tid,
            "title": ts["title"],
            "narrationFile": f"audio/ep13/{tid}_narration.mp3",
            "bgmFile": f"audio/ep13/{tid}_bgm.mp3",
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
        "episodeCode": "EP13",
        "pipelineVersion": "v8.2",
        "openingArchetype": "BlueprintUnfoldStage",
        "title": "How 600 km/h Maglev Trains Float Without Touching the Track — The Impossible Physics of Superconducting Rail",
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
    }
    (DATA_DIR / "ep13_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['displayTitle']}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP13",
        "pipelineVersion": "v8.2",
        "openingArchetype": "BlueprintUnfoldStage",
        "primaryTitle": "How 600 km/h Maglev Trains Float Without Touching the Track",
        "abTitles": [
            "Why Japan's 603 km/h Maglev Uses ZERO Track Electricity to Float 10 cm in Mid-Air",
            "The Insane Superconducting Physics Behind Japan's 600 km/h Floating Bullet Train",
        ],
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "On April 21, 2015, Japan's L0 Series SCMaglev rocketed down the Yamanashi Test Track at 603 km/h—floating 10 centimeters above solid concrete with zero wheels, zero rails, and zero physical friction.\n\n"
            "In this Blueprint Earth v8.2 documentary, we open the full physics blueprint of superconducting rail: "
            "why conventional steel wheels hit an unforgiving physical wall past 350 km/h, "
            "how niobium-titanium alloy coils chilled with liquid helium to -269°C (4.2 Kelvin) hold permanent zero-resistance currents without burning battery power, "
            "how completely unpowered passive Figure-8 null-flux wall coils lift and center 400 metric tons automatically after rubber aircraft wheels retract at 150 km/h, "
            "how the guideway itself unrolls into a linear synchronous motor with a 10x wider seismic air gap than German EMS maglev, "
            "why the unmistakable 15-meter sculpted duckbill nose and vented concrete tunnel hoods defeat 120 dB micro-pressure tunnel sonic booms, "
            "and why an 8-kilometer minimum curve radius forces 86% of the $64 billion Tokyo–Nagoya Chuo Shinkansen deep under Japan's Southern Alps.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #SCMaglev #ChuoShinkansen #Superconductors #RailwayEngineering #HighSpeedRail"
        ),
        "youtubeTags": [
            "how maglev trains work",
            "Japan L0 Series SCMaglev 603 km/h",
            "superconducting maglev null flux figure 8 coils",
            "Chuo Shinkansen Tokyo Nagoya 40 minutes",
            "maglev liquid helium minus 269 degrees",
            "linear synchronous motor explained",
            "Shinkansen tunnel sonic boom duckbill nose",
            "maglev retractable landing gear 150 km/h",
            "Blueprint Earth",
            "engineering documentary",
        ],
        "facebookLongCaption": (
            "603 KM/H WITH ZERO WHEELS! Japan's L0 Series SCMaglev floats 10 centimeters in mid-air without using a single watt of track electricity to levitate! "
            "Inside the -269°C liquid-helium superconducting magnets, unpowered Figure-8 self-centering wall coils, 15-meter sonic-boom-killing duckbill nose, and the 86%-underground alpine tunnel connecting Tokyo to Nagoya in 40 minutes on Blueprint Earth! "
            "#BlueprintEarth #SCMaglev #ChuoShinkansen #Engineering"
        ),
        "facebookReelsCaption1": (
            "603 KM/H WITH ZERO TRACK ELECTRICITY FOR LIFT! How Japan's -269°C superconducting magnets and passive Figure-8 wall coils levitate 400 tons 10 cm in mid-air once landing wheels tuck in at 150 km/h on Blueprint Earth! "
            "#BlueprintEarth #Maglev #Physics"
        ),
        "facebookReelsCaption2": (
            "WHY DOES A 600 KM/H MAGLEV NEED A 15-METER DUCKBILL NOSE? Without it, plunging into a mountain tunnel fires a 120 dB sonic pressure cannon blast out the far exit! Full superconducting blueprint live on Blueprint Earth. "
            "#BlueprintEarth #Aerodynamics #BulletTrain"
        ),
    }
    (FINAL_DIR / "Ep13_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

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
