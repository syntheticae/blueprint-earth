"""Blueprint Earth Ep05 — Script, 8-Key Gemini 3.8 TTS Audio (256kbps MP3), Micro-Beat Alignment, BGM & Metadata Generator.

Topic: "How Pulsed Magnetic Fusion Crushes Plasma to 100 Million Degrees in Nanoseconds"
Pipeline: v6 Hybrid Cinema
  - 2-3 smooth continuous TTS segments per chapter embedded with 6 [[BEAT:role]] curiosity markers.
  - Emits exact chapter-level and teaser-level `beats[]` into `src/data/ep05_timeline.json` for zero-math autoBeatTimeline.
  - Compact Git Audio Rule: raw 48kHz WAV segments stay strictly inside ignored `out/ep05_segments/` & `out/ep05_wav/`.
  - Final narration & continuous ambient BGM encoded to 256kbps `.mp3` in `public/audio/ep05/`.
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

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep05"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep05_segments"
WAV_WORK_DIR = ROOT_DIR / "out" / "ep05_wav"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative American documentary narrator like Neo and Real Engineering. "
    "Clear, measured, gripping investigative cadence with crisp emphasis on physical forces, temperatures, and nanosecond timing."
)
ARCHIVAL_STYLE = (
    "Calm, matter-of-fact pulsed-power fusion physicist speaking on a recorded facility briefing line after a 26-mega-amp Z-machine shot."
)

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "THE 100-NANOSECOND STAR",
        "subtitle": "How a desert machine briefly outshines every power plant on Earth combined",
        "leadSec": 0.35,
        "bgmRootHz": 55.0,
        "tension": 0.56,
        "segments": [
            {
                "id": "ch01_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Beneath an unassuming industrial bay in the New Mexico desert sits a circular steel tank that, "
                    "for one hundred billionths of a second, unleashes more electrical power than every power plant on planet Earth combined. "
                    "[[BEAT:naive_fail]] "
                    "While the world's most famous fusion reactors—giant superconducting tokamaks weighing twenty-three thousand tons—"
                    "spend decades trying to gently suspend a fragile donut of plasma for minutes at a time, "
                    "pulsed magnetic fusion abandons steady-state control completely. "
                    "[[BEAT:mechanism_sim]] "
                    "Instead of cradling plasma softly, engineers unleash twenty-six to sixty million amperes of raw electric current "
                    "straight through a hollow metal cylinder no wider than a pencil eraser."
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
                    "In a flash lasting just one hundred nanoseconds, peak power spikes past eighty to two hundred ninety terawatts—"
                    "more than ten times the instantaneous output of Earth's entire electrical grid, focused onto a target smaller than your fingernail. "
                    "[[BEAT:stakes]] "
                    "That electromagnetic sledgehammer crushes hydrogen fuel inward at over two hundred times the speed of sound, "
                    "spiking core temperatures past one hundred million degrees Celsius—more than six times hotter than the core of the Sun—"
                    "before any surrounding wall has time to melt. "
                    "[[BEAT:bridge]] "
                    "How do you channel sixty million amps into a five-millimeter star without vaporizing the building around it? "
                    "Let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "WHY STEADY MAGNETS HIT A WALL",
        "subtitle": "Why fighting plasma instability for minutes demands 23,000-ton cathedrals",
        "leadSec": 1.4,
        "bgmRootHz": 58.27,
        "tension": 0.52,
        "segments": [
            {
                "id": "ch02_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "To understand why pulsed magnetic fusion takes such a violent shortcut, look at the central wall blocking nuclear fusion. "
                    "Hydrogen nuclei carry positive charges that fiercely repel one another. "
                    "Forcing deuterium and tritium atoms close enough to fuse requires heating them into a blazing plasma above one hundred million degrees. "
                    "[[BEAT:naive_fail]] "
                    "At that temperature, no physical bottle on Earth survives. "
                    "Let even a wisp of fusion plasma touch solid steel or tungsten, and the wall instantly quenches the reaction while eroding into vapor. "
                    "[[BEAT:mechanism_sim]] "
                    "For seventy years, mainstream fusion solved this with steady magnetic cages called tokamaks, "
                    "wrapping low-density plasma inside colossal superconducting coils cooled near absolute zero."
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
                    "Yet confining hot plasma steadily for minutes is like squeezing a balloon filled with lightning using rubber bands. "
                    "Press harder on one side, and microscopic turbulence bulges violently out the other. "
                    "[[BEAT:stakes]] "
                    "Keeping that low-density cloud stable forces machines like ITER to grow to ten stories tall, "
                    "requiring twenty-three thousand tons of cryostat steel, one hundred thousand kilometers of superconducting wire, "
                    "and construction budgets crossing twenty billion dollars. "
                    "[[BEAT:bridge]] "
                    "Pulsed magnetic fusion asks a radical engineering question: what if you stop trying to hold plasma still for minutes, "
                    "and crush it so fast that instability simply runs out of time?"
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "THE 60-MEGA-AMP LIGHTNING RING",
        "subtitle": "How oil capacitors, laser switches, and water tanks compress time by a billion",
        "leadSec": 1.4,
        "bgmRootHz": 51.91,
        "tension": 0.66,
        "segments": [
            {
                "id": "ch03_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Generating tens of millions of amperes presents an immediate electrical paradox. "
                    "You cannot simply plug a fusion driver into a municipal substation—pulling eighty terawatts directly would collapse an entire continental grid. "
                    "[[BEAT:naive_fail]] "
                    "Ordinary high-voltage transformers trickle power far too slowly; by the time raw grid current could heat a target, "
                    "the metal would simply melt and drift away in milliseconds. "
                    "[[BEAT:mechanism_sim]] "
                    "Pulsed-power engineers solve this by building a giant time-compression machine. "
                    "Around a thirty-three-meter circular bay, thirty-six radial Marx capacitor banks submerged in transformer oil "
                    "sip ordinary wall electricity gently over several minutes, stacking voltages up to several million volts."
                ),
            },
            {
                "id": "ch03_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.80,
                "text": (
                    "[[BEAT:human_analogy]] "
                    "Then, ultraviolet laser beams fire into pressurized sulfur-hexafluoride spark switches, "
                    "triggering every spoke in sub-nanosecond lockstep. "
                    "Electromagnetic waves roar inward through two million liters of purified deionized water, "
                    "squeezing minutes of stored charge into a single one-hundred-nanosecond thunderbolt—compressing time by a factor of a billion. "
                    "[[BEAT:stakes]] "
                    "From Sandia's landmark Z-Machine in Albuquerque to next-generation sixty-mega-amp architectures emerging across the United States, "
                    "those converging waves cross vacuum insulator stacks onto concentric steel discs called magnetically insulated transmission lines. "
                    "[[BEAT:bridge]] "
                    "As that radial wall of current collapses toward the center, electricity transforms directly into mechanical pressure."
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "J×B — THE LORENTZ MAGNETIC CRUSH",
        "subtitle": "How pure electric current becomes a 100-kilometer-per-second implosion hammer",
        "leadSec": 1.4,
        "bgmRootHz": 49.00,
        "tension": 0.76,
        "segments": [
            {
                "id": "ch04_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Step inside the three-meter vacuum chamber at the dead center of the ring, and you will find zero pistons, "
                    "zero chemical explosives, and zero spinning turbines. Here, pure current becomes its own physical hammer. "
                    "[[BEAT:naive_fail]] "
                    "Send modest current through a microscopic metal tube and it merely glows red and snaps. "
                    "To trigger a magnetic pinch, current must rise so explosively that the tube vaporizes into conductive plasma while still locked in place. "
                    "[[BEAT:mechanism_sim]] "
                    "As up to sixty million amperes plunge axially down a five-millimeter beryllium liner or hair-thin tungsten wire array, "
                    "Ampere's law wraps that vertical current J inside a monstrous circular magnetic field B."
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
                    "Whenever electric current cuts across its own magnetic field, the Lorentz cross product J cross B drives an unforgiving inward squeeze. "
                    "Imagine crushing an aluminum soda can instantaneously under the magnetic weight of an aircraft carrier. "
                    "The imploding liner rockets inward at seventy to one hundred kilometers per second—over two hundred times the speed of sound. "
                    "[[BEAT:stakes]] "
                    "In less than one hundred nanoseconds, that converging metallic shell slams to a halt along the central axis, "
                    "generating tens of millions of atmospheres of magnetic pressure, boosting fuel density a thousandfold, "
                    "and flashing the core past one hundred million degrees Celsius to ignite deuterium-tritium fusion bursts. "
                    "[[BEAT:bridge]] "
                    "Yet for four decades, one violent fluid instability threatened to shred every Z-pinch before ignition could ever peak."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "THE MAGNETIZED LINER TRICK",
        "subtitle": "Outsmarting Rayleigh-Taylor ripples with laser pre-heat and 10,000-Tesla trapped flux",
        "leadSec": 1.4,
        "bgmRootHz": 61.74,
        "tension": 0.72,
        "segments": [
            {
                "id": "ch05_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.40,
                "text": (
                    "[[BEAT:paradox]] "
                    "Crushing a hollow plasma shell at two hundred times the speed of sound triggers an immediate enemy: "
                    "Rayleigh-Taylor instability—the exact same physics that forms mushroom clouds when a heavy fluid accelerates into a lighter one. "
                    "[[BEAT:naive_fail]] "
                    "Any microscopic roughness along the cylinder wall amplifies into jagged sausage necks and kinks that punch holes through the shell, "
                    "leaking precious heat before fusion can ignite. "
                    "[[BEAT:mechanism_sim]] "
                    "Sandia physicists cracked this puzzle with a three-part choreography called MagLIF—Magnetized Liner Inertial Fusion. "
                    "First, external copper Helmholtz coils soak the deuterium fuel in an axial seed magnetic field of ten to thirty Tesla. "
                    "Second, a multi-kilojoule green laser fires down the tiny top window, pre-heating the fuel right before the squeeze begins. "
                    "Third, as the sixty-mega-amp pinch crushes the cylinder inward, that trapped magnetic field amplifies past ten thousand Tesla, "
                    "locking fast alpha particles inside the core like a magnetic thermos."
                ),
            },
            {
                "id": "ch05_s2",
                "speaker": "archival",
                "voice": "Orus",
                "style": ARCHIVAL_STYLE,
                "archivalFilter": True,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:human_analogy]] "
                    "When the machine fires, the entire high bay jumps like a minor earthquake. "
                    "For a fraction of a second, hundreds of blue electrical arcs dance across the surface of the water tank, "
                    "and when we crack the vacuum chamber open afterward, the solid steel hardware at the center looks like it was chewed up by lightning."
                ),
            },
            {
                "id": "ch05_s3",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.80,
                "text": (
                    "[[BEAT:stakes]] "
                    "Look closely at the surviving center cones recovered from a full-power shot: "
                    "thick machined stainless steel and copper are twisted, heat-blued, and partially vaporized by a single hundred-nanosecond pulse. "
                    "[[BEAT:bridge]] "
                    "The physics of crushing plasma to one hundred million degrees already works in the laboratory. "
                    "The final engineering challenge is turning a one-shot lightning blast into a tireless commercial power plant."
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "FROM SINGLE SHOT TO POWER PLANT",
        "subtitle": "Solid-state driver bricks, recyclable targets, and regenerative magnetic recovery",
        "leadSec": 1.4,
        "bgmRootHz": 55.0,
        "tension": 0.58,
        "segments": [
            {
                "id": "ch06_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Sandia's Z-Machine is a triumph of extreme physics, yet it fires roughly once per day while crews refurbish its destroyed center core. "
                    "A commercial fusion power plant must fire once every few seconds—tens of millions of pulses every single year. "
                    "[[BEAT:naive_fail]] "
                    "You cannot send technicians with wrenches into a hot vacuum vessel between pulses to swap melted steel cones or flush giant tanks of oil and water. "
                    "[[BEAT:mechanism_sim]] "
                    "Next-generation pulsed-power architectures replace sprawling oil-and-water Marx tanks with thousands of compact, "
                    "solid-state semiconductor driver bricks—like solid-state amplifiers firing in lockstep straight into automated recyclable fuel cartridges."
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
                    "Even more ingenious, several pulsed magnetic designs capture energy directly through electromagnetic induction: "
                    "as the fusing plasma expands outward, it pushes back against the surrounding magnetic field, "
                    "recharging the capacitors directly like regenerative braking on an electric train—skipping bulky steam turbines altogether. "
                    "[[BEAT:stakes]] "
                    "By compressing megajoules in nanoseconds rather than holding plasma steadily for minutes, "
                    "pulsed magnetic fusion trades twenty-billion-dollar cathedrals for modular, rapidly iterable hardware racing toward net energy gain. "
                    "[[BEAT:bridge]] "
                    "One hundred million degrees forged in one hundred nanoseconds—the quietest lightning storm in modern physics. "
                    "Subscribe to Blueprint Earth for the next deep dive into the hidden systems shaping our world."
                ),
            },
        ],
    },
]

TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "How 60 Million Amps Crush Plasma to 100 Million Degrees",
        "bgmRootHz": 55.0,
        "tension": 0.72,
        "text": (
            "[[BEAT:paradox]] "
            "Beneath the New Mexico desert sits a machine that briefly unleashes more electrical power than every power plant on Earth combined. "
            "[[BEAT:naive_fail]] "
            "While giant twenty-three-thousand-ton tokamaks try to hold plasma gently for minutes, pulsed magnetic fusion skips steady control completely. "
            "[[BEAT:mechanism_sim]] "
            "It fires tens of millions of amperes down a five-millimeter hollow metal cylinder in just one hundred nanoseconds. "
            "[[BEAT:human_analogy]] "
            "That vertical current creates a brutal circular magnetic field—and the Lorentz cross product J cross B crushes the tube inward "
            "at over two hundred times the speed of sound, like smashing a soda can with an aircraft carrier. "
            "[[BEAT:stakes]] "
            "Trapped magnetic flux spikes past ten thousand Tesla, flashing the fuel to one hundred million degrees—six times hotter than the core of the Sun. "
            "[[BEAT:bridge]] "
            "Watch the full pulsed fusion blueprint on Blueprint Earth."
        ),
    },
    {
        "id": "teaser2",
        "title": "The Machine That Outshines Earth's Power Grid for 100 Nanoseconds",
        "bgmRootHz": 49.0,
        "tension": 0.78,
        "text": (
            "[[BEAT:paradox]] "
            "How do you fire sixty million amps into a fusion target without blacking out an entire continent? "
            "[[BEAT:naive_fail]] "
            "No power grid on Earth can deliver eighty to two hundred ninety terawatts on demand. "
            "[[BEAT:mechanism_sim]] "
            "Instead, engineers charge thirty-six massive oil-submerged Marx capacitor banks slowly over minutes, "
            "then fire laser-triggered switches through two million liters of purified water—compressing time by a factor of a billion into one hundred nanoseconds. "
            "[[BEAT:human_analogy]] "
            "Every single shot shakes the high-bay floor like an earthquake and twists solid central steel cones into vaporized wreckage. "
            "[[BEAT:stakes]] "
            "Now, next-generation solid-state driver bricks and regenerative magnetic coils aim to fire that nanosecond star every few seconds to power cities. "
            "[[BEAT:bridge]] "
            "Open the full engineering breakdown on Blueprint Earth."
        ),
    },
]

CAPTION_TOKEN_MAP: dict[str, list[str]] = {
    "twenty-three-thousand-ton": ["23,000-ton"],
    "one-hundred-nanosecond": ["100-ns"],
    "hundred-nanosecond": ["100-ns"],
    "thirty-three-meter": ["33-meter"],
    "five-millimeter": ["5mm"],
    "sixty-mega-amp": ["60-MA"],
    "sub-nanosecond": ["sub-ns"],
    "twenty-billion-dollar": ["$20B"],
    "multi-kilojoule": ["multi-kJ"],
    "sulfur-hexafluoride": ["SF6"],
    "rayleigh-taylor": ["Rayleigh", "Taylor"],
    "deuterium-tritium": ["D-T"],
    "steady-state": ["steady", "state"],
    "pulsed-power": ["pulsed", "power"],
    "solid-state": ["solid", "state"],
    "next-generation": ["next-gen"],
    "one-shot": ["one-shot"],
    "oil-and-water": ["oil &", "water"],
    "oil-submerged": ["oil", "submerged"],
    "laser-triggered": ["laser", "triggered"],
    "full-power": ["full", "power"],
    "heat-blued": ["heat", "blued"],
    "low-density": ["low", "density"],
    "high-voltage": ["high", "voltage"],
    "time-compression": ["time", "compression"],
    "hair-thin": ["hair-thin"],
    "three-meter": ["3-meter"],
    "three-part": ["3-part"],
    "high-bay": ["high-bay"],
    "twenty-six": ["26"],
    "thirty-six": ["36"],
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
        lead_sec = float(ch.get("leadSec", 1.4))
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
            seed=500 + int(ch["num"]),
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
                "narrationFile": f"audio/ep05/{ch_id}_narration.mp3",
                "bgmFile": f"audio/ep05/{ch_id}_bgm.mp3",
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
            seed=950 if tid == "teaser1" else 951,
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
            "narrationFile": f"audio/ep05/{tid}_narration.mp3",
            "bgmFile": f"audio/ep05/{tid}_bgm.mp3",
            "durationSec": dur,
            "durationFrames": frames,
            "engine": info["engine"],
            "account": info["account"],
            "beats": ts_beats,
            "words": _format_caption_words(info["words"]),
        }

    total_master_frames = sum(c["durationFrames"] for c in chapter_records)
    timeline = {
        "episodeCode": "EP05",
        "pipelineVersion": "v6",
        "openingArchetype": "MacroPortalZoom",
        "title": "How Pulsed Magnetic Fusion Crushes Plasma to 100 Million Degrees in Nanoseconds",
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
    }
    (DATA_DIR / "ep05_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['title'].title()}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP05",
        "pipelineVersion": "v6",
        "openingArchetype": "MacroPortalZoom",
        "primaryTitle": "How Pulsed Magnetic Fusion Crushes Plasma to 100 Million Degrees in Nanoseconds",
        "abTitles": [
            "60 Million Amps in 100 Nanoseconds: Inside Pulsed Magnetic Fusion",
            "Why Pulsed Fusion Crushes Plasma Instead of Holding It (Z-Pinch & MagLIF)",
        ],
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "While giant 23,000-ton superconducting tokamaks spend decades trying to hold fragile plasma steadily for minutes, "
            "pulsed magnetic fusion takes a radically different path: unleashing 26 to 60 million amperes in just 100 nanoseconds—"
            "outshining every power plant on Earth combined to crush a 5-millimeter target to 100 million degrees Celsius.\n\n"
            "In this Blueprint Earth v6 engineering breakdown, we animate the exact physics behind Z-pinch and MagLIF pulsed fusion: "
            "how oil-submerged Marx capacitor rings and deionized water pulse-forming lines compress time by a factor of a billion, "
            "how the Lorentz J×B force crushes plasma inward at 200× the speed of sound, how 10,000-Tesla trapped magnetic flux defeats Rayleigh-Taylor instability, "
            "and how next-generation solid-state driver bricks and regenerative magnetic recovery aim to turn single-shot lightning into grid power.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #NuclearFusion #PulsedFusion #ZMachine #PlasmaPhysics #EngineeringExplained"
        ),
        "youtubeTags": [
            "pulsed magnetic fusion",
            "Z-pinch fusion explained",
            "Sandia Z machine",
            "MagLIF fusion",
            "Lorentz force JxB plasma",
            "100 million degrees fusion",
            "Blueprint Earth",
            "extreme engineering documentary",
        ],
        "facebookLongCaption": (
            "For 100 billionths of a second, a circular machine beneath the New Mexico desert unleashes more electrical power than every power plant on Earth combined—crushing a 5mm cylinder to 100 million degrees Celsius. "
            "See how pulsed magnetic fusion uses the J×B Lorentz squeeze, 60-MA capacitor rings, and 10,000-Tesla trapped flux to bypass 23,000-ton tokamaks. "
            "Watch the full blueprint on Blueprint Earth. #BlueprintEarth #FusionEnergy #Engineering #Physics"
        ),
        "facebookReelsCaption1": (
            "60 MILLION AMPS in 100 NANOSECONDS. Instead of building a 23,000-ton tokamak to hold plasma still, "
            "pulsed magnetic fusion crushes a 5mm fuel tube at 200× the speed of sound to 100 million degrees! "
            "Full breakdown on Blueprint Earth. #BlueprintEarth #NuclearFusion #Engineering #PlasmaPhysics"
        ),
        "facebookReelsCaption2": (
            "How do you fire 80+ TERAWATTS into a fusion target without blacking out a continent? "
            "Oil Marx banks + laser spark switches + 2 million liters of water compress minutes of energy into 100 nanoseconds—a billion-to-one time squeeze! "
            "Watch the full episode on Blueprint Earth. #BlueprintEarth #ZMachine #FusionPower #Engineering"
        ),
    }
    (FINAL_DIR / "Ep05_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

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
