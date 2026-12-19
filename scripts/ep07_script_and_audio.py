"""Blueprint Earth Ep07 — Script, 8-Key Gemini 3.8 TTS Audio (256kbps MP3), Micro-Beat Alignment, BGM & Metadata Generator.

Topic: "Why Building a 1-Kilometer Skyscraper Almost Breaks Wind & Elevator Physics"
Pipeline: v7.1 Single-Episode Flagship Craft (Inheriting 100% of Ep06 N-1 Lessons)
  - 2-3 smooth continuous TTS segments per chapter embedded with 6 [[BEAT:role]] curiosity markers.
  - N-1 Lesson Fix #1: ALL 4-digit years (`2010`, `2013`, `2018`, `2025`, `2026`, `1931`) written directly as digits in TTS scripts;
    ZERO single-token numeric year substitution in CAPTION_TOKEN_MAP (no split compound years ever!).
  - N-1 Lesson Fix #2: Explicit curated `displayTitle` per chapter for clean YouTube chapter titles (zero `.title()` apostrophe bugs).
  - Compact Git Audio Rule: raw 48kHz WAV stays strictly inside ignored `out/ep07_segments/` & `out/ep07_wav/`;
    final narration & continuous ambient BGM encoded to 256kbps `.mp3` in `public/audio/ep07/`.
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

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep07"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep07_segments"
WAV_WORK_DIR = ROOT_DIR / "out" / "ep07_wav"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative American documentary narrator like Neo and Real Engineering. "
    "Clear, measured, gripping investigative cadence with crisp emphasis on structural forces, altitude metrics, and megatall engineering."
)
ARCHIVAL_STYLE = (
    "Seasoned, slightly gravelly high-rise vertical-transportation chief engineer speaking on a crisp site-briefing audio intercom inside a supertall test tower."
)

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "THE 1,000-METER WALL",
        "displayTitle": "The 1,000-Meter Wall",
        "subtitle": "Why climbing 172 meters past Burj Khalifa triggers an exponential physics cliff",
        "leadSec": 0.35,
        "bgmRootHz": 49.00,
        "tension": 0.64,
        "segments": [
            {
                "id": "ch01_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "When the Burj Khalifa opened in 2010 at 828 meters, humanity shattered the vertical ceiling of architecture. "
                    "On paper, pushing just 172 meters higher to build a full 1-kilometer skyscraper sounds like a modest twenty-percent upgrade. "
                    "[[BEAT:naive_fail]] "
                    "Yet structural engineers know that crossing the 1,000-meter line is not twenty percent harder—it is an exponential physics cliff. "
                    "Scale a building upward by one fifth, and wind overturning forces jump nearly seventy percent while steel elevator cables reach their own self-weight snap limit. "
                    "[[BEAT:mechanism_sim]] "
                    "To understand how tall buildings fight gravity and weather simultaneously, engineers mount precision ultrasonic wind sensors and structural strain monitors "
                    "across every tier of a supertall spire."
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
                    "Stack the Eiffel Tower on top of the Empire State Building, add a sixty-story downtown high-rise on the roof, "
                    "and you are only just approaching the tip of Saudi Arabia's 1,000-meter Jeddah Tower—more than three times taller than Paris's iron landmark. "
                    "[[BEAT:stakes]] "
                    "Rising beside the Red Sea coast just north of Jeddah, this nine-hundred-thousand-ton needle must survive desert heat, "
                    "coastal salt winds, and soft coral limestone bedrock simultaneously. "
                    "[[BEAT:bridge]] "
                    "Every hundred meters past Burj Khalifa forces engineers to reinvent aerodynamics, elevators, concrete, and life support from scratch. "
                    "Let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "CONFUSING THE WIND",
        "displayTitle": "Confusing the Wind",
        "subtitle": "Kármán vortex resonance, tri-petal Y-taper aerodynamics, and tuned mass dampers",
        "leadSec": 1.35,
        "bgmRootHz": 51.91,
        "tension": 0.68,
        "segments": [
            {
                "id": "ch02_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "At 1,000 meters above sea level, the deadliest threat to a skyscraper is not gravity pulling it down—it is the invisible force of wind pushing it sideways. "
                    "Upper-altitude coastal gusts accelerate past 180 kilometers per hour, turning a slender needle into a giant vertical wing. "
                    "[[BEAT:naive_fail]] "
                    "If you build a simple rectangular box that tall, air does not simply press against the front face. "
                    "Instead, alternating swirls of low pressure peel violently off opposite edges in a synchronized rhythm called Karman vortex shedding, "
                    "hammering the tower sideways into sickening resonant sway. "
                    "[[BEAT:mechanism_sim]] "
                    "To defeat resonance without pouring an unaffordable fortress of steel, architects reshape the building itself to confuse the wind. "
                    "Jeddah Tower uses a sleek tri-petal Y-shaped footprint whose three tapered wings step inward continuously as the tower climbs."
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
                    "Because the tower's width shrinks and shifts geometry at every elevation, wind can never organize into one unified vortex frequency—"
                    "like breaking a marching army out of step before it crosses a suspension bridge, cutting lateral wind loads by more than sixty percent. "
                    "[[BEAT:stakes]] "
                    "On slender megatalls where high-altitude gusts still excite structural drift, engineers suspend massive 800-ton steel Tuned Mass Dampers inside the crown. "
                    "Swinging precisely out of phase on giant cables and hydraulic pistons, these pendulums cancel wind vibration before top-floor occupants ever feel motion sickness. "
                    "[[BEAT:bridge]] "
                    "Even once you tame 180-kilometer-per-hour gales, a 1-kilometer skyscraper hits an even nastier vertical wall hidden inside its elevator shafts."
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "THE 500-METER STEEL ROPE CLIFF",
        "displayTitle": "The 500-Meter Steel Rope Cliff",
        "subtitle": "Why braided steel elevator cables fail under self-weight and how carbon fiber unlocks 1km shafts",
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
                    "A skyscraper is fundamentally a vertical transit machine. If residents cannot reach the top observation deck in under two minutes, "
                    "a 1-kilometer tower is economically dead before ground is ever broken. "
                    "[[BEAT:naive_fail]] "
                    "For more than a century, every high-rise elevator hung from braided steel wire ropes. "
                    "Yet near 500 meters of single-shaft travel, conventional steel cables run straight into an unforgiving self-weight cliff."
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
                    "Once you drop braided steel past half a kilometer, the rope alone weighs nearly nineteen metric tons. "
                    "You thicken the wire to carry the load, and all you did was add more dead steel until the cable snaps under its own weight before a single passenger steps inside."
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
                    "Because steel ropes topped out around 500 meters, earlier supertalls had to stack multiple transfer sky lobbies—"
                    "sacrificing up to forty percent of valuable floor space purely to elevator shafts and lobby bottlenecks. "
                    "[[BEAT:stakes]] "
                    "The breakthrough came from swapping heavy steel wire for carbon-fiber core hoisting belts like KONE UltraRope. "
                    "Weighing up to ninety percent less than equivalent steel rope, four woven carbon-fiber bands sealed in high-friction polymer "
                    "unlock single uninterrupted 1,000-meter express shafts racing smoothly at 10 meters per second while slashing moving-mass energy by sixty percent. "
                    "[[BEAT:bridge]] "
                    "With wind tamed and 1-kilometer elevators solved, engineers still face the brutal physics of hauling half a million cubic meters of liquid rock into the sky."
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "PUMPING LIQUID ROCK 600 METERS STRAIGHT UP",
        "displayTitle": "Pumping Liquid Rock 600 Meters Straight Up",
        "subtitle": "250-bar ice-chilled concrete risers and a 105-meter deep 270-pile Red Sea foundation",
        "leadSec": 1.35,
        "bgmRootHz": 55.00,
        "tension": 0.66,
        "segments": [
            {
                "id": "ch04_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "To support a 1-kilometer concrete core without buckling, Jeddah Tower demands roughly 500,000 cubic meters of ultra-high-strength concrete "
                    "and 80,000 metric tons of steel rebar—weighing close to 900,000 tons in total. "
                    "[[BEAT:naive_fail]] "
                    "Hauling wet concrete up a kilometer in crane buckets would take decades. "
                    "Yet push ordinary concrete straight up a vertical steel pipeline under desert sun, and intense pressure forces water out of the gravel "
                    "while 45-degree heat flashes the mix solid inside the pipe—creating a 600-meter steel plug of solid rock. "
                    "[[BEAT:mechanism_sim]] "
                    "Engineers solve this with colossal 250-bar dual-cylinder hydraulic piston pumps firing specialized C85 self-compacting concrete "
                    "600 meters straight upward in a single vertical riser."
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
                    "Batch plants replace mixing water with crushed flake ice so wet concrete enters the pumps below 10 degrees Celsius during cool desert nights—"
                    "overcoming 145 bar of dead gravity head and 105 bar of steel pipe friction like squeezing toothpaste straight up two Eiffel Towers. "
                    "[[BEAT:stakes]] "
                    "Below ground, anchoring 900,000 tons into soft coastal Red Sea coral limestone and silty sand is equally extreme. "
                    "Crews poured a massive 5-meter-thick reinforced concrete raft pinned onto 270 cast-in-place bored piles up to 1.8 meters wide "
                    "and driven 105 meters deep—gripping the earth through colossal shaft skin friction so the spire cannot tilt by a fraction of a degree. "
                    "[[BEAT:bridge]] "
                    "Yet once the concrete hardens and glass seals the facade, a 1-kilometer skyscraper comes alive with fierce internal weather of its own."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "THE HIDDEN LIFE-SUPPORT SPINE",
        "displayTitle": "The Hidden Life-Support Spine",
        "subtitle": "80 km/h stack-effect shaft winds, pressurized refuge floors, and 100-bar water zoning",
        "leadSec": 1.35,
        "bgmRootHz": 58.27,
        "tension": 0.64,
        "segments": [
            {
                "id": "ch05_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Close every exterior window on a 1-kilometer skyscraper, and you can still get blasted by hurricane-force indoor winds "
                    "and plumbing pressure strong enough to burst cast-iron valves clean off the wall. "
                    "[[BEAT:naive_fail]] "
                    "When 45-degree desert air outside collides with a chilled 22-degree interior column a full kilometer tall, "
                    "buoyancy creates a fierce reverse chimney known as the thermal stack effect. "
                    "Dense cold air sinks like a waterfall down open elevator shafts, howling past 80 kilometers per hour and jamming automatic elevator doors shut. "
                    "[[BEAT:mechanism_sim]] "
                    "To defeat indoor storms, mechanical engineers seal the spire with revolving entrance airlocks, pressurized elevator vestibules, "
                    "and fire-hardened pressurized refuge floors spaced every 20 levels—each acting as an independent lifeboat with two-hour fire barriers and fresh air."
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
                    "Plumbing faces an identical vertical cliff. Every 10 meters of vertical water column adds one full atmosphere of hydrostatic pressure—"
                    "meaning a single unbroken pipe from the 1,000-meter summit would slam basement faucets with 100 bar, or 1,450 pounds per square inch, "
                    "equivalent to deep-sea submarine pressure. "
                    "[[BEAT:stakes]] "
                    "Instead of one suicidal riser, engineers slice the tower into stacked mechanical break-tank zones every thirty floors, "
                    "staging potable water and fire-suppression pumps so pressure at every tap stays a gentle 15 bar or less. "
                    "[[BEAT:bridge]] "
                    "Every single system works—yet stacking all those wind walls, carbon shafts, and mechanical decks exposes the ultimate ceiling of megatall towers."
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "THE ECONOMIC & PHYSICAL CEILING",
        "displayTitle": "The Economic & Physical Ceiling",
        "subtitle": "Why 1 kilometer nears the practical limit, Jeddah Tower's 2025-2026 restart, and modular megastructures",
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
                    "Physically, structural engineers can design concrete, steel, and carbon-fiber towers beyond 1,000 meters—yet almost no city on Earth builds them. "
                    "The real barrier at one kilometer is where physics collides head-on with floorplate economics. "
                    "[[BEAT:naive_fail]] "
                    "Every extra hundred meters of altitude forces thicker concrete shear walls at the base, wider elevator cores, and extra mechanical refuge floors—"
                    "while the aerodynamic taper narrows upper stories toward an acute glass point. "
                    "[[BEAT:mechanism_sim]] "
                    "Above 800 meters, net rentable floor efficiency collapses rapidly as more than half the tower's interior volume surrenders to structure, transit, and life support—sending cost per usable square meter skyrocketing."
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
                    "That unforgiving balance explains why Jeddah Tower—begun in 2013 and paused at 63 stories in 2018—required years of financial and engineering restructuring "
                    "before concrete pours dramatically restarted in 2025 and 2026 toward its 1,000-meter crown. "
                    "[[BEAT:stakes]] "
                    "Even after Jeddah claims the world record, lone needle skyscrapers are nearing their practical frontier. "
                    "Future high-density cities will likely push upward through linked multi-tower skybridges, braced diagrid exoskeletons, and modular vertical megastructures "
                    "that share wind loads across wide footprints instead of fighting the sky alone. "
                    "[[BEAT:bridge]] "
                    "Building one kilometer straight up proves humans can bend wind, gravity, and rock—just as long as we respect the invisible limits written in physics. "
                    "Subscribe to Blueprint Earth for the next deep dive into the hidden systems shaping our world."
                ),
            },
        ],
    },
]

TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "Why Steel Elevator Cables Snap at 500 Meters in a 1KM Skyscraper",
        "bgmRootHz": 49.0,
        "tension": 0.76,
        "text": (
            "[[BEAT:paradox]] "
            "Climbing past the 828-meter Burj Khalifa to a full 1-kilometer skyscraper hits a brutal elevator physics cliff. "
            "[[BEAT:naive_fail]] "
            "Near 500 meters, a braided steel elevator rope weighs nearly nineteen tons—burning its entire strength just holding itself up. "
            "[[BEAT:mechanism_sim]] "
            "To unlock 1,000-meter shafts, engineers ditched steel for carbon-fiber KONE UltraRope—ninety percent lighter, racing at 10 meters per second. "
            "[[BEAT:human_analogy]] "
            "Meanwhile, 250-bar piston pumps fire ice-chilled liquid concrete 600 meters straight up through cool desert nights. "
            "[[BEAT:stakes]] "
            "Pinned by 270 piles driven 105 meters into Red Sea limestone, Jeddah Tower restarted climbing in 2025 and 2026 toward the 1-kilometer mark. "
            "[[BEAT:bridge]] "
            "Watch the full megatall blueprint on Blueprint Earth."
        ),
    },
    {
        "id": "teaser2",
        "title": "How a 1-Kilometer Skyscraper Confuses 180 km/h Wind Without Snapping",
        "bgmRootHz": 55.0,
        "tension": 0.74,
        "text": (
            "[[BEAT:paradox]] "
            "At 1,000 meters up, gravity is not what tries to destroy a skyscraper—it is 180-kilometer-per-hour wind whipping it sideways. "
            "[[BEAT:naive_fail]] "
            "Build a blunt rectangular tower that tall, and alternating Karman wind vortices peel off opposite corners, hammering the building into violent resonant sway. "
            "[[BEAT:mechanism_sim]] "
            "So engineers designed Jeddah Tower as a razor-tapered tri-petal Y-shape that continuously shrinks with height—"
            "scrambling vortex frequencies across every floor and slicing lateral wind loads by over sixty percent. "
            "[[BEAT:human_analogy]] "
            "Inside slender crowns, giant 800-ton Tuned Mass Damper pendulums swing out of phase to cancel gale vibrations before top floors ever feel sick. "
            "[[BEAT:stakes]] "
            "Add 80-kilometer-per-hour stack-effect shaft drafts and 100-bar vertical water pressure, and a 1-kilometer tower becomes a vertical spaceship. "
            "[[BEAT:bridge]] "
            "Open the full structural breakdown on Blueprint Earth."
        ),
    },
]

# STRICT N-1 LESSON COMPLIANCE:
# ZERO single-token year/number replacements (no "ninety-five" -> "1995" ever!).
# All 4-digit years (`2010`, `2013`, `2018`, `2025`, `2026`) are written natively as digits in script text.
CAPTION_TOKEN_MAP: dict[str, list[str]] = {
    "one-kilometer": ["1-kilometer"],
    "1-kilometer": ["1-kilometer"],
    "1,000-meter": ["1,000m"],
    "828-meter": ["828m"],
    "500-meter": ["500m"],
    "600-meter": ["600m"],
    "105-meter": ["105m"],
    "250-bar": ["250-bar"],
    "100-bar": ["100-bar"],
    "800-ton": ["800-ton"],
    "180-kilometer-per-hour": ["180", "km/h"],
    "80-kilometer-per-hour": ["80", "km/h"],
    "nine-hundred-thousand-ton": ["900,000-ton"],
    "twenty-percent": ["20%"],
    "sixty-story": ["60-story"],
    "45-degree": ["45°C"],
    "22-degree": ["22°C"],
    "5-meter-thick": ["5m-thick"],
    "two-hour": ["2-hour"],
    "tri-petal": ["tri-petal"],
    "y-shaped": ["Y-shaped"],
    "y-shape": ["Y-shape"],
    "carbon-fiber": ["carbon", "fiber"],
    "self-weight": ["self", "weight"],
    "self-compacting": ["self", "compacting"],
    "dual-cylinder": ["dual", "cylinder"],
    "cast-in-place": ["cast-in", "place"],
    "high-friction": ["high", "friction"],
    "moving-mass": ["moving", "mass"],
    "single-shaft": ["single", "shaft"],
    "high-rise": ["high-rise"],
    "high-altitude": ["high", "altitude"],
    "upper-altitude": ["upper", "altitude"],
    "ultra-high-strength": ["ultra-high", "strength"],
    "ice-chilled": ["ice", "chilled"],
    "stack-effect": ["stack", "effect"],
    "fire-hardened": ["fire", "hardened"],
    "fire-suppression": ["fire", "suppression"],
    "break-tank": ["break", "tank"],
    "cast-iron": ["cast-iron"],
    "deep-sea": ["deep-sea"],
    "multi-tower": ["multi", "tower"],
    "high-density": ["high", "density"],
    "razor-tapered": ["razor", "tapered"],
    "top-floor": ["top-floor"],
    "air-conditioned": ["air", "conditioned"],
    "hurricane-force": ["hurricane", "force"],
    "low-pressure": ["low", "pressure"],
    "head-on": ["head-on"],
    "life-support": ["life", "support"],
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
            seed=700 + int(ch["num"]),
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
                "narrationFile": f"audio/ep07/{ch_id}_narration.mp3",
                "bgmFile": f"audio/ep07/{ch_id}_bgm.mp3",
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
            seed=970 if tid == "teaser1" else 971,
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
            "narrationFile": f"audio/ep07/{tid}_narration.mp3",
            "bgmFile": f"audio/ep07/{tid}_bgm.mp3",
            "durationSec": dur,
            "durationFrames": frames,
            "engine": info["engine"],
            "account": info["account"],
            "beats": ts_beats,
            "words": _format_caption_words(info["words"]),
        }

    total_master_frames = sum(c["durationFrames"] for c in chapter_records)
    timeline = {
        "episodeCode": "EP07",
        "pipelineVersion": "v7.1",
        "openingArchetype": "SplitCompareReveal",
        "title": "Why Building a 1-Kilometer Skyscraper Almost Breaks Wind & Elevator Physics",
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
    }
    (DATA_DIR / "ep07_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    # Curated displayTitle avoids Python .title() apostrophe glitches (Ep06 N-1 lesson!)
    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['displayTitle']}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP07",
        "pipelineVersion": "v7.1",
        "openingArchetype": "SplitCompareReveal",
        "primaryTitle": "Why Building a 1-Kilometer Skyscraper Almost Breaks Wind & Elevator Physics",
        "abTitles": [
            "Why Steel Snaps at 500M: The Impossible Physics of a 1-Kilometer Skyscraper",
            "1,000 Meters Straight Up: How Jeddah Tower Beats 180 km/h Wind & Elevator Limits",
        ],
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "Going from the 828-meter Burj Khalifa to a full 1,000-meter skyscraper is not 20% harder—it triggers an exponential physics cliff "
            "across aerodynamics, elevator cable self-weight, high-pressure concrete pumping, and indoor stack-effect winds.\n\n"
            "In this Blueprint Earth v7.1 structural-engineering deep dive, we animate the exact physics behind the world's first 1-kilometer tower: "
            "how tri-petal Y-shaped stepped tapering scrambles Kármán vortex shedding to slash lateral wind loads by over 60%, why braided steel elevator cables "
            "hit a self-weight yield cliff near 500 meters and how carbon-fiber KONE UltraRope unlocks 1,000-meter single shafts at 10 m/s, "
            "how 250-bar piston pumps push ice-chilled C85 concrete 600 meters straight up over a 105-meter 270-pile Red Sea foundation, "
            "and why 80 km/h shaft drafts, 100-bar water risers, and core-area economics mark the practical ceiling of solo megatalls.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #JeddahTower #SkyscraperEngineering #StructuralEngineering #Megastructures #UltraRope"
        ),
        "youtubeTags": [
            "1 kilometer skyscraper engineering",
            "Jeddah Tower 2025 2026 construction",
            "why elevator steel cables fail at 500 meters",
            "KONE UltraRope carbon fiber elevator",
            "Karman vortex shedding skyscraper wind tunnel",
            "pumping concrete 600 meters high",
            "megatall skyscraper physics",
            "Blueprint Earth",
            "extreme structural engineering documentary",
        ],
        "facebookLongCaption": (
            "Going from the 828m Burj Khalifa to the 1,000m Jeddah Tower is not 20% harder—it hits an exponential physics cliff. "
            "See why braided steel elevator ropes fail around 500m, how a tri-petal Y-taper confuses 180 km/h wind, "
            "and how 250-bar pumps fire ice-chilled concrete 600m straight up above a 105m 270-pile Red Sea foundation. "
            "Watch on Blueprint Earth! #BlueprintEarth #JeddahTower #SkyscraperEngineering #Megastructures"
        ),
        "facebookReelsCaption1": (
            "STEEL SNAPS AT 500 METERS. Drop a braided steel elevator cable past half a kilometer and it weighs ~19 tons—consuming almost its entire margin just holding itself up! "
            "See how carbon-fiber UltraRope unlocks 1,000m single shafts at 10 m/s on Blueprint Earth. #BlueprintEarth #Skyscrapers #Engineering #JeddahTower"
        ),
        "facebookReelsCaption2": (
            "At 1,000 meters up, 180 km/h wind tries to whip a skyscraper into violent Kármán vortex sway. "
            "Watch how Jeddah Tower's Y-shaped stepped taper scrambles wind vortices (-62% load) and 800-ton pendulums cancel upper-floor drift! "
            "Full structural blueprint on Blueprint Earth. #BlueprintEarth #Aerodynamics #Megastructures #Engineering"
        ),
    }
    (FINAL_DIR / "Ep07_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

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
