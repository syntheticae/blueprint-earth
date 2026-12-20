"""Blueprint Earth Ep10 — Script, 8-Key Gemini 3.8 TTS Audio (256kbps MP3), Micro-Beat Alignment, BGM & Metadata Generator.

Topic: "Why Solar Won't Work on the Moon — Surviving the 14-Day Lunar Night"
Pipeline: v7.4 Flagship Craft (Inheriting 100% of Ep09 N-1 Lessons)
  - Opening Archetype: MacroPortalZoom (v7.4 elevated with optical aperture reticle & high Frame-0 luma spread).
  - STRICTLY 14 Gemini TTS calls total (2 continuous segments x 6 chapters = 12 + 1 tight segment x 2 teasers = 2).
  - Teasers tightly calibrated to ~105-110 spoken words -> 50-58s Reels/Shorts completion sweet spot.
  - ZERO raw Greek mu (spell out micron/micro) so uppercase karaoke NEVER turns um into MM.
  - ALL 4-digit years (1969, 2018, 2026, 2030) written natively as digits in script text.
  - Explicit curated displayTitle per chapter (zero .title() apostrophe glitches).
  - Compact Git Audio Rule: raw 48kHz WAV stays strictly inside ignored out/ep10_segments/ & out/ep10_wav/;
    final narration & continuous ambient BGM encoded to 256kbps .mp3 in public/audio/ep10/.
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

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep10"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep10_segments"
WAV_WORK_DIR = ROOT_DIR / "out" / "ep10_wav"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative American documentary narrator like Neo and Real Engineering. "
    "Clear, measured, gripping investigative cadence with crisp emphasis on lunar orbital mechanics, "
    "cryogenic thermal physics, electrostatic regolith dust, and nuclear Stirling heat rejection."
)

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "THE 354-HOUR DARKNESS TRAP",
        "displayTitle": "The 354-Hour Darkness Trap",
        "subtitle": "1,361 W/m^2 unfiltered sunlight, zero clouds, and a 14.7-day vacuum freeze to -180C",
        "leadSec": 0.35,
        "bgmRootHz": 49.00,
        "tension": 0.66,
        "segments": [
            {
                "id": "ch01_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "At first glance, the Moon looks like a solar engineer's paradise. "
                    "With zero atmosphere, zero rain, and zero clouds, every square meter of lunar rock receives 1,361 watts of unfiltered sunlight—roughly 36 percent stronger than noon on Earth. "
                    "[[BEAT:naive_fail]] "
                    "So why have multi-million-dollar robotic landers died within two weeks of touching down, and why are space agencies abandoning pure solar power for permanent Moon bases? "
                    "Because the Moon takes 29.53 Earth days to spin just once on its axis. "
                    "[[BEAT:mechanism_sim]] "
                    "That single orbital fact splits every lunar month into 14.7 Earth days of searing plus 120-degree sunlight, followed by 354 uninterrupted hours of pitch-black lunar night."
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
                    "Without an atmosphere to trap warmth like a blanket, temperatures collapse nearly 300 degrees the instant the sun drops below the horizon—"
                    "plunging across equatorial plains to minus 180 degrees Celsius and down to minus 230 degrees inside deep polar craters. "
                    "[[BEAT:stakes]] "
                    "At those cryogenic extremes, lithium-ion batteries freeze solid, solder joints crack off circuit boards, and any crewed habitat without continuous heating turns lethal inside hours. "
                    "[[BEAT:bridge]] "
                    "Surviving a single lunar night on solar power alone collides headfirst with four ruthless laws of physics—starting with an impossible mountain of batteries. Let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "THE 95-TON BATTERY WALL",
        "displayTitle": "The 95-Ton Battery Wall",
        "subtitle": "14,160 kWh night storage math, 150 Wh/kg flight packs, and a $1M/kg launch penalty",
        "leadSec": 1.35,
        "bgmRootHz": 51.91,
        "tension": 0.72,
        "segments": [
            {
                "id": "ch02_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "On Earth, solar arrays only have to bridge 12 hours of darkness until dawn. "
                    "On the Moon, your storage bank must carry an entire outpost for 354 consecutive hours—nearly 30 times longer. "
                    "[[BEAT:naive_fail]] "
                    "Consider NASA's baseline target for a small four-astronaut lunar base: just 40 kilowatts of continuous electrical power, roughly what 30 suburban homes draw. "
                    "Multiply 40 kilowatts by 354 hours of night, and you must stockpile 14,160 kilowatt-hours of energy before sunset. "
                    "[[BEAT:mechanism_sim]] "
                    "Flight-qualified space lithium-ion battery packs deliver roughly 150 watt-hours per kilogram after thermal enclosures and safety margins. "
                    "Even ignoring battery heater losses, storing 14.2 megawatt-hours demands nearly 95 metric tons of batteries."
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
                    "That is heavier than a fully loaded commercial airliner—just to keep oxygen scrubbers and cabin heaters humming through two weeks of darkness—"
                    "and you must also double your daytime solar field so half the array recharges that colossal bank before night returns. "
                    "[[BEAT:stakes]] "
                    "Delivering a single kilogram safely to the lunar surface still costs upwards of one million dollars per kilogram on modern commercial landers, turning a pure solar-and-battery outpost into a multi-billion-dollar launch impossibility. "
                    "[[BEAT:bridge]] "
                    "Yet even if a fleet of heavy rockets hauled every battery up, the Moon itself attacks your solar panels the second a lander fires its thrusters."
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "RAZOR-SHARP ELECTROSTATIC MOON DUST",
        "displayTitle": "Razor-Sharp Electrostatic Moon Dust",
        "subtitle": "20-micron volcanic glass shards, 1,000 m/s lander blasts, and UV-charged levitation",
        "leadSec": 1.35,
        "bgmRootHz": 46.25,
        "tension": 0.78,
        "segments": [
            {
                "id": "ch03_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Desert sand on Earth is tumbled round by billions of years of wind and water. "
                    "Lunar regolith has never felt a breeze or a raindrop—every single grain was shattered by hypervelocity micrometeorite impacts into jagged, microscopic shards of razor-sharp volcanic glass. "
                    "[[BEAT:naive_fail]] "
                    "When Apollo 12 touched down 163 meters from the robotic Surveyor 3 lander in 1969, its descent rocket accelerated lunar grit to 1,000 meters per second—"
                    "sandblasting paint clean off aluminum hulls and pitting glass optics like a supersonic shotgun. "
                    "[[BEAT:mechanism_sim]] "
                    "Worse still, unfiltered solar ultraviolet light strips electrons off sunlit soil, charging dust grains positively while shadowed terrain charges negatively. "
                    "That electrostatic imbalance makes fine 20-micron dust literally levitate across the terminator and cling stubbornly to glass solar cells."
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
                    "Apollo astronauts discovered you cannot even wipe Moon dust off with a brush—its barbed glassy hooks grind deeper into gear and scratch anti-reflective solar glass opaque, slashing electrical output while trapping heat inside sunlit radiators. "
                    "[[BEAT:stakes]] "
                    "Engineers are testing electrodynamic dust shields that pulse alternating voltages across embedded glass electrodes to repel grains—"
                    "yet even spotless solar panels remain completely powerless once the lunar horizon swallows the sun. "
                    "[[BEAT:bridge]] "
                    "Which sparked one of the boldest geographic workarounds in spaceflight history: hunting for polar mountain ridges where the sun almost never sets."
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "PEAKS OF ETERNAL LIGHT AT SHACKLETON CRATER",
        "displayTitle": "Peaks of Eternal Light at Shackleton Crater",
        "subtitle": "1.5-degree axial tilt, 86% sunlit south-pole rim, and 16-meter vertical solar sails",
        "leadSec": 1.35,
        "bgmRootHz": 55.00,
        "tension": 0.74,
        "segments": [
            {
                "id": "ch04_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Earth tilts 23.5 degrees on its axis, locking our poles into six-month winters. "
                    "The Moon tilts just 1.5 degrees—meaning at the lunar South Pole, the sun skims permanently along the horizon like a lighthouse beam sweeping in a flat circle. "
                    "[[BEAT:naive_fail]] "
                    "Right across the pole sits Shackleton Crater: 21 kilometers wide and 4.2 kilometers deep. "
                    "Its floor has not seen direct sunlight for billions of years, trapping ancient water ice at minus 230 degrees Celsius—yet narrow peaks along its rim catch sunlight 86 percent of the entire year. "
                    "[[BEAT:mechanism_sim]] "
                    "Because sunlight arrives sideways at nearly zero degrees elevation, flat panels on the ground capture almost nothing. "
                    "NASA's vertical solar array designs hoist roll-out photovoltaic sails 16 meters tall, rotating 360 degrees to track the grazing sun while standing above boulders and kicked-up dust."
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
                    "Picture perching a fragile solar skyscraper on a rocky ridge barely a few hundred meters wide—harvesting golden grazing light while staring straight down into a crater floor colder than Pluto. "
                    "[[BEAT:stakes]] "
                    "Yet Lunar Reconnaissance Orbiter laser altimetry proved true eternal sunlight does not exist. "
                    "Distant mountain rims still cast total eclipses lasting 100 to 160 hours during lunar winter—and one tower placed behind another casts a razor-black shadow that drops power straight to zero. "
                    "[[BEAT:bridge]] "
                    "To mine polar water ice into rocket fuel and run habitats nonstop, engineers had to stop chasing sunlight altogether and build a star in a steel drum."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "THE 40-KILOWATT LUNAR NUCLEAR REACTOR",
        "displayTitle": "The 40-Kilowatt Lunar Nuclear Reactor",
        "subtitle": "2018 KRUSTY proof, 800C passive sodium heat pipes, and free-piston Stirling engines",
        "leadSec": 1.35,
        "bgmRootHz": 43.65,
        "tension": 0.80,
        "segments": [
            {
                "id": "ch05_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Why does a compact nuclear fission reactor fit inside a single lunar lander when a matching solar-and-battery farm demands a fleet of heavy rockets? "
                    "Because one kilogram of uranium packs roughly two million times more usable energy than a kilogram of lithium-ion batteries. "
                    "[[BEAT:naive_fail]] "
                    "Early space reactors relied on pumped liquid-metal loops and solid-state thermocouples running at barely 5 percent efficiency. "
                    "If a single mechanical coolant pump seized on the Moon, the entire outpost went dark permanently. "
                    "[[BEAT:mechanism_sim]] "
                    "NASA's 2018 KRUSTY Kilopower demonstration—and the 40-kilowatt Fission Surface Power system advancing through 2026 toward 2030—replaces pumps with passive sodium heat pipes sealed around a solid uranium core. "
                    "Liquid sodium boils at 800 degrees Celsius, jets vapor effortlessly to free-piston Stirling convertors, and returns by capillary wick action with zero moving pump parts."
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
                    "Inside each sealed Stirling cylinder, pressurized helium shuttles rapidly across the hot-to-cold temperature drop, oscillating magnetic pistons through copper coils at roughly 25 to 30 percent efficiency—"
                    "turning silent nuclear heat into steady 40-kilowatt electricity for ten uninterrupted years. "
                    "[[BEAT:stakes]] "
                    "Crucially, the solid uranium core is self-regulating: if temperatures rise, the metal expands slightly, slowing fission automatically so the reactor cannot melt down even if Earth loses contact. "
                    "[[BEAT:bridge]] "
                    "Yet firing up a nuclear reactor on the Moon triggers the single weirdest engineering paradox in space: how do you cool an engine when there is no air or water to carry heat away?"
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "RADIATING HEAT INTO VACUUM & THE LUNAR GRID",
        "displayTitle": "Radiating Heat Into Vacuum & The Lunar Grid",
        "subtitle": "Stefan-Boltzmann T^4 infrared sails, 134 m^2 radiator wings, and hybrid polar microgrids",
        "leadSec": 1.35,
        "bgmRootHz": 49.00,
        "tension": 0.70,
        "segments": [
            {
                "id": "ch06_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "On Earth, power plants dump waste heat effortlessly into rivers or towering concrete cooling stacks through air convection. "
                    "In the lunar vacuum, convection and wind do not exist—turning empty space into the ultimate insulating thermos bottle. "
                    "[[BEAT:naive_fail]] "
                    "A 40-kilowatt electrical lunar reactor generates roughly 160 kilowatts of thermal power, leaving 120 kilowatts of waste heat that must escape continuously or the Stirling engines stall in minutes. "
                    "[[BEAT:mechanism_sim]] "
                    "The only exit into vacuum is thermal infrared radiation—governed by the Stefan-Boltzmann law, where rejected heat scales with the fourth power of radiator temperature. "
                    "That physics forces NASA's deployable 40-kilowatt sled to unfold 16-meter-tall double-sided radiator wings spanning 134 square meters—towering ten times bigger than the reactor core itself."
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
                    "Rolled off its lander on pivoting outriggers roughly one kilometer from crew quarters behind a crater rim or regolith berm, high-voltage cables tie that nuclear anchor into ridge-top vertical solar sails and regenerative hydrogen fuel cells. "
                    "[[BEAT:stakes]] "
                    "Solar towers harvest cheap daytime megawatts along Shackleton's rim to crack polar ice into liquid oxygen and rocket fuel—while silent fission reactors hold life support alive through every brutal 354-hour freeze. "
                    "[[BEAT:bridge]] "
                    "Solar alone never conquers the Moon. Paired with nuclear fission and vacuum thermal physics, humanity finally unlocks a permanent foothold off Earth—one blueprint at a time."
                ),
            },
        ],
    },
]

TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "Why Solar Panels Die in 14 Days on the Moon",
        "bgmRootHz": 49.00,
        "tension": 0.80,
        "text": (
            "[[BEAT:paradox]] "
            "The Moon has zero clouds and 36 percent stronger sunlight than Earth—so why do solar-powered Moon landers keep freezing to death? "
            "[[BEAT:naive_fail]] "
            "Because one lunar night lasts 354 uninterrupted hours—two full Earth weeks of darkness where temperatures collapse from plus 120 to minus 180 degrees Celsius. "
            "[[BEAT:mechanism_sim]] "
            "Running a tiny 40-kilowatt four-astronaut base through that freeze demands 14.2 megawatt-hours of stored energy. "
            "[[BEAT:human_analogy]] "
            "At 150 watt-hours per kilogram for space lithium packs, that means hauling 95 metric tons of batteries—heavier than a loaded airliner—at over one million dollars per kilogram. "
            "[[BEAT:stakes]] "
            "Worse, razor-sharp electrostatic Moon dust levitates onto panels and scratches glass opaque. "
            "[[BEAT:bridge]] "
            "See the full engineering blueprint on Blueprint Earth."
        ),
    },
    {
        "id": "teaser2",
        "title": "How NASA's 40kW Lunar Reactor Survives the 354-Hour Freeze",
        "bgmRootHz": 43.65,
        "tension": 0.82,
        "text": (
            "[[BEAT:paradox]] "
            "At the Moon's South Pole, Shackleton Crater's rim catches sunlight 86 percent of the year—while its floor stays frozen at minus 230 degrees Celsius forever. "
            "[[BEAT:naive_fail]] "
            "Yet even 16-meter vertical solar towers still face 160-hour winter eclipses, leaving lunar habitats powerless in vacuum. "
            "[[BEAT:mechanism_sim]] "
            "NASA's answer is a 40-kilowatt fission reactor: passive 800-degree sodium heat pipes driving free-piston Stirling engines nonstop for ten years. "
            "[[BEAT:human_analogy]] "
            "The strangest catch? Without air or water for cooling, dumping 120 kilowatts of waste heat demands 16-meter double-sided infrared radiator wings spanning 134 square meters. "
            "[[BEAT:stakes]] "
            "That glowing radiator sail towers ten times taller than the reactor core itself. "
            "[[BEAT:bridge]] "
            "Open the full breakdown on Blueprint Earth."
        ),
    },
]

# STRICT N-1 LESSON COMPLIANCE (v7.4):
# - ZERO raw Greek mu (spell out micron/micro so uppercase karaoke NEVER turns um into MM).
# - ZERO single-token year/number replacements (all 4-digit years written natively as digits).
CAPTION_TOKEN_MAP: dict[str, list[str]] = {
    "120-degree": ["+120°C"],
    "800-degree": ["800°C"],
    "20-micron": ["20-MICRON"],
    "16-meter": ["16m"],
    "16-meter-tall": ["16m-tall"],
    "40-kilowatt": ["40kW"],
    "354-hour": ["354-hour"],
    "160-hour": ["160-hour"],
    "14-day": ["14-day"],
    "95-ton": ["95-ton"],
    "1.5-degree": ["1.5°"],
    "four-astronaut": ["4-crew"],
    "six-month": ["6-month"],
    "two-week": ["2-week"],
    "watt-hours": ["Wh"],
    "kilowatt-hours": ["kWh"],
    "megawatt-hours": ["MWh"],
    "lithium-ion": ["Li-ion"],
    "free-piston": ["free-piston"],
    "double-sided": ["double-sided"],
    "anti-reflective": ["anti-reflective"],
    "multi-million-dollar": ["multi-$M"],
    "multi-billion-dollar": ["multi-$B"],
    "solar-and-battery": ["solar+battery"],
    "solar-powered": ["solar-powered"],
    "high-voltage": ["high-voltage"],
    "ridge-top": ["ridge-top"],
    "roll-out": ["roll-out"],
    "kicked-up": ["kicked-up"],
    "razor-sharp": ["razor-sharp"],
    "razor-black": ["razor-black"],
    "pitch-black": ["pitch-black"],
    "liquid-metal": ["liquid-metal"],
    "solid-state": ["solid-state"],
    "self-regulating": ["self-regulating"],
    "hot-to-cold": ["hot-to-cold"],
    "flight-qualified": ["flight-rated"],
}


def _format_caption_words(words: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Compact long hyphenated compounds and cleanly split em-dash pairs for crisp karaoke wrapping without splitting years."""
    expanded: list[dict[str, Any]] = []
    for item in words:
        raw = str(item["word"])
        if "—" in raw and raw != "—":
            parts = [p for p in raw.split("—") if p]
            t0 = float(item["startSec"])
            t1 = float(item["endSec"])
            step = (t1 - t0) / max(1, len(parts))
            for idx, part in enumerate(parts):
                expanded.append(
                    {
                        "word": part,
                        "startSec": round(t0 + idx * step, 3),
                        "endSec": round(t0 + (idx + 1) * step, 3),
                    }
                )
        else:
            expanded.append(item)

    out: list[dict[str, Any]] = []
    for item in expanded:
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
            out_tok = tok
            if raw and raw[0].isupper() and idx == 0 and out_tok and out_tok[0].islower():
                out_tok = out_tok[0].upper() + out_tok[1:]
            out.append(
                {
                    "word": out_tok + (punct if idx == len(repl) - 1 else ""),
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
                print(f"[ep10] cached {seg['id']} ({info['durationSec']}s, {info['account']})", flush=True)
            else:
                print(f"[ep10] synthesizing {seg['id']}...", flush=True)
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
                print(f"[ep10] done {seg['id']} ({info['durationSec']}s, {info['engine']}, {info['account']})", flush=True)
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
            seed=1000 + int(ch["num"]),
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
                "displayTitle": ch["displayTitle"],
                "subtitle": ch["subtitle"],
                "narrationFile": f"audio/ep10/{ch_id}_narration.mp3",
                "bgmFile": f"audio/ep10/{ch_id}_bgm.mp3",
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
            print(f"[ep10] cached {tid} ({info['durationSec']}s, {info['account']})", flush=True)
        else:
            print(f"[ep10] synthesizing {tid}...", flush=True)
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
            print(f"[ep10] done {tid} ({info['durationSec']}s, {info['engine']}, {info['account']})", flush=True)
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
            seed=1090 if tid == "teaser1" else 1091,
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
            "narrationFile": f"audio/ep10/{tid}_narration.mp3",
            "bgmFile": f"audio/ep10/{tid}_bgm.mp3",
            "durationSec": dur,
            "durationFrames": frames,
            "engine": info["engine"],
            "account": info["account"],
            "beats": ts_beats,
            "words": _format_caption_words(info["words"]),
        }

    total_master_frames = sum(c["durationFrames"] for c in chapter_records)
    timeline = {
        "episodeCode": "EP10",
        "pipelineVersion": "v7.4",
        "openingArchetype": "MacroPortalZoom",
        "title": "Why Solar Won't Work on the Moon — Surviving the 14-Day Lunar Night",
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
    }
    (DATA_DIR / "ep10_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['displayTitle']}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP10",
        "pipelineVersion": "v7.4",
        "openingArchetype": "MacroPortalZoom",
        "primaryTitle": "Why Solar Won't Work on the Moon — Surviving the 14-Day Lunar Night",
        "abTitles": [
            "Why Solar Fails on the Moon: The 95-Ton Battery Wall & NASA's 40kW Lunar Reactor",
            "354 Hours at -180°C: Why Moon Bases Need Nuclear Fission & 16m Vacuum Radiators",
        ],
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "The Moon has zero clouds, zero rain, and 1,361 W/m² of unfiltered sunlight—36% stronger than noon on Earth. "
            "So why do solar-powered robotic landers keep freezing to death within two weeks, and why are space agencies building nuclear fission reactors for permanent Moon bases?\n\n"
            "In this Blueprint Earth v7.4 aerospace engineering breakdown, we animate the exact orbital, cryogenic, electrostatic, and nuclear thermal physics governing lunar power: "
            "why the Moon's 29.53-Earth-day rotation locks habitats into 354 uninterrupted hours of -180°C to -230°C lunar night, "
            "why storing 14,160 kWh for a modest 40 kW four-astronaut base demands ~95 metric tons of 150 Wh/kg space lithium-ion batteries at $1M+/kg launch costs, "
            "how 20-micron volcanic-glass regolith accelerated to 1,000 m/s by lander plumes—and levitated by UV photoionization—sandblasts and coats solar arrays, "
            "why Shackleton Crater's 86%-lit south-pole rim and 16-meter vertical tracking towers still suffer 100-to-160-hour winter eclipses, "
            "how NASA's 2018 KRUSTY Kilopower and 40 kWe Fission Surface Power architecture use passive 800°C sodium heat pipes and free-piston Stirling engines for 10-year baseload power, "
            "and why cooling a nuclear reactor in vacuum requires unfolding 16-meter, 134 m² double-sided Stefan-Boltzmann T^4 infrared radiator sails ten times taller than the core.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #LunarPower #SpaceEngineering #NASAFission #Artemis #ExtremeEngineering"
        ),
        "youtubeTags": [
            "why solar wont work on the moon",
            "14 day lunar night physics",
            "NASA fission surface power 40 kW",
            "Kilopower KRUSTY Stirling lunar reactor",
            "Shackleton crater peaks of eternal light",
            "lunar regolith electrostatic dust solar panels",
            "vacuum thermal radiator Stefan Boltzmann space",
            "95 ton moon battery wall",
            "Blueprint Earth",
            "aerospace engineering documentary",
        ],
        "facebookLongCaption": (
            "Zero clouds and 36% stronger sunlight than Earth—yet solar power alone fails on the Moon. "
            "Inside the 354-hour -180°C lunar night, the 95-ton battery launch wall, razor-sharp levitating Moon dust, Shackleton Crater's 86%-lit rim, and NASA's 40kW sodium heat-pipe nuclear reactor with 134 m² vacuum radiator wings on Blueprint Earth! "
            "#BlueprintEarth #SpaceEngineering #LunarBase #NASA #ExtremeEngineering"
        ),
        "facebookReelsCaption1": (
            "354 HOURS AT -180°C—WHY SOLAR DIES ON THE MOON. Running a tiny 40kW four-astronaut lunar base through one two-week night takes 95 metric tons of space batteries—heavier than a loaded airliner! "
            "See the real physics of lunar nights and levitating glass dust on Blueprint Earth. #BlueprintEarth #MoonBase #SpaceEngineering"
        ),
        "facebookReelsCaption2": (
            "NASA'S 40KW LUNAR NUCLEAR REACTOR—AND ITS 16-METER RADIATOR PARADOX. Even Shackleton Crater's sunlit rim hits 160-hour winter eclipses. "
            "See how passive 800°C sodium heat pipes, Stirling engines, and 134 m² infrared radiator sails power the Moon nonstop on Blueprint Earth. #BlueprintEarth #NASA #NuclearPower"
        ),
    }
    (FINAL_DIR / "Ep10_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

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
            tid: {
                "sec": tr["durationSec"],
                "frames": tr["durationFrames"],
                "beatCount": len(tr["beats"]),
                "engine": tr["engine"],
                "account": tr["account"],
            }
            for tid, tr in teaser_records.items()
        },
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
