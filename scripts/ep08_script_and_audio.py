"""Blueprint Earth Ep08 — Script, 8-Key Gemini 3.8 TTS Audio (256kbps MP3), Micro-Beat Alignment, BGM & Metadata Generator.

Topic: "Why Gigawatt AI Data Centers Boil Air — The Extreme Liquid Cooling & Nuclear Grid Physics"
Pipeline: v7.2 Flagship Craft (Inheriting 100% of Ep07 N-1 Lessons)
  - Opening Archetype: BlueprintUnfoldStage (final unused archetype of the 5-archetype cycle, Frame-0 live 4K unfold).
  - ZERO cream/beige newsprint anywhere in Ep08 (modern cleanroom & power-grid documentary).
  - ALL 4-digit years (`2024`, `2025`, `2026`, `2028`, `2030`) written directly as digits in TTS scripts.
  - Explicit curated `displayTitle` per chapter (zero `.title()` apostrophe glitches).
  - Compact Git Audio Rule: raw 48kHz WAV stays strictly inside ignored `out/ep08_segments/` & `out/ep08_wav/`;
    final narration & continuous ambient BGM encoded to 256kbps `.mp3` in `public/audio/ep08/`.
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

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep08"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep08_segments"
WAV_WORK_DIR = ROOT_DIR / "out" / "ep08_wav"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative American documentary narrator like Neo and Real Engineering. "
    "Clear, measured, gripping investigative cadence with crisp emphasis on thermal physics, megawatt power metrics, and extreme cleanroom engineering."
)
ARCHIVAL_STYLE = (
    "Seasoned, slightly gravelly hyperscale thermal-systems lead engineer speaking clearly on a crisp control-room intercom inside a liquid-cooled data hall."
)

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "THE 1,000-MEGAWATT WALL",
        "displayTitle": "The 1,000-Megawatt Wall",
        "subtitle": "How frontier AI campuses jumped from 10 kW racks to 1-gigawatt power-plant loads",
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
                    "When you type a prompt into a frontier AI model in 2025 or 2026, it feels weightless—pure software floating in an invisible cloud. "
                    "Yet behind that blinking cursor sits the most violent thermal and electrical machine humans have ever packed indoors: a 1,000-megawatt AI supercluster. "
                    "[[BEAT:naive_fail]] "
                    "Every single watt of electricity entering a graphics processor leaves as pure heat. "
                    "Pack 100,000 frontier accelerator chips into one warehouse, and you have not built a quiet office server room—you have built a continuous industrial blast furnace. "
                    "[[BEAT:mechanism_sim]] "
                    "To stop silicon from melting in milliseconds, engineers have had to abandon forty years of air-conditioned server halls "
                    "and bolt razor-fine copper micro-channel liquid cold plates directly onto every processor die."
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
                    "A decade ago, a busy cloud server rack drew roughly 10 kilowatts—about the peak load of three suburban homes. "
                    "Today's dense AI racks pull 120 kilowatts inside a single cabinet, scaling a full 1-gigawatt campus to the continuous electricity demand of 800,000 homes—an entire city like Seattle. "
                    "[[BEAT:stakes]] "
                    "Across Northern Virginia, Texas, and the Midwest, utility operators are discovering that scaling artificial intelligence is no longer just a math problem. "
                    "It has slammed head-on into thermodynamics, copper resistance, and continental power-grid physics. "
                    "[[BEAT:bridge]] "
                    "To see why modern AI is forcing engineers to boil liquid coolants and build dedicated nuclear substations, let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "WHY AIR BREAKS AT 120 KILOWATTS",
        "displayTitle": "Why Air Breaks at 120 Kilowatts",
        "subtitle": "The 3,500x volumetric heat-capacity cliff and cubic fan-power collapse",
        "leadSec": 1.35,
        "bgmRootHz": 51.91,
        "tension": 0.72,
        "segments": [
            {
                "id": "ch02_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.40,
                "text": (
                    "[[BEAT:paradox]] "
                    "For forty years, every major data center on Earth survived on the same basic recipe: blast icy air up through perforated floor tiles, "
                    "blow it across aluminum heatsinks, and vent the warm exhaust out the back. "
                    "[[BEAT:naive_fail]] "
                    "Yet the moment rack power climbs past 40 to 60 kilowatts toward 120 kilowatts, ordinary air hits an unforgiving physical ceiling. "
                    "By volume, water stores roughly 3,500 times more heat per cubic meter than air—meaning air is a terrible thermal sponge. "
                    "[[BEAT:mechanism_sim]] "
                    "Inside a 120-kilowatt cabinet packed with 1,400-watt GPUs, intake air flashes hot within centimeters of the front grill, "
                    "starving rear processors until silicon junctions breach 85 degrees Celsius and throttle down."
                ),
            },
            {
                "id": "ch02_s2",
                "speaker": "archival",
                "voice": "Orus",
                "style": ARCHIVAL_STYLE,
                "archivalFilter": True,
                "gapAfter": 0.40,
                "text": (
                    "[[BEAT:human_analogy]] "
                    "Trying to cool a 1,400-watt AI chip with air is like cooling a glowing jet afterburner with a hairdryer. "
                    "Double your fan speed to force more air through a one-inch server slot, and the physics of fluid drag jumps fan power eightfold—"
                    "screaming past 115 decibels while burning a quarter of your entire rack's electricity just spinning fans."
                ),
            },
            {
                "id": "ch02_s3",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.80,
                "text": (
                    "[[BEAT:stakes]] "
                    "Because fan power climbs with the cube of rotor speed, you cannot simply crank air conditioning harder. "
                    "At 120 kilowatts per rack, forcing enough cubic meters of chilled air through tight copper fins becomes both acoustically deafening and thermodynamically bankrupt. "
                    "[[BEAT:bridge]] "
                    "To break past the thermal wall without spreading chips across miles of slow optical cables, engineers had to invite liquid straight inside the server rack."
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "350-MICRON COLD PLATES & BOILING BATHS",
        "displayTitle": "350-Micron Cold Plates & Boiling Baths",
        "subtitle": "Direct-to-chip micro-channel loops, drip-free quick-disconnects, and two-phase immersion",
        "leadSec": 1.35,
        "bgmRootHz": 46.25,
        "tension": 0.76,
        "segments": [
            {
                "id": "ch03_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Bringing pressurized water millimeters away from forty-thousand-dollar live processors sounds like an electrical engineer's worst nightmare. "
                    "Yet in 2025 and 2026, direct-to-chip liquid cooling is the only way a modern 120-kilowatt AI rack survives. "
                    "[[BEAT:naive_fail]] "
                    "Pump ordinary tap water through clumsy rubber hoses, and corrosion, algae, or a single stray droplet will arc across high-density power rails and vaporize an entire server tray in milliseconds. "
                    "[[BEAT:mechanism_sim]] "
                    "Instead, a Coolant Distribution Unit drives treated deionized water-glycol mix through vertical stainless rack manifolds directly into CNC-skived copper cold plates—"
                    "sliced with hundreds of microscopic 350-micron fluid channels narrower than five human hairs sitting flush over the silicon die."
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
                    "Cold coolant enters near 25 degrees Celsius, absorbs over a thousand watts per chip, and exits near 48 degrees—carrying away more than 80 percent of rack heat silently. "
                    "For extreme next-generation densities, engineers push even further into two-phase immersion baths: submerging entire server blades in non-conductive fluorocarbon liquid "
                    "engineered to boil right on the chip at 50 degrees Celsius, turning violent nucleate vapor bubbles into a self-driving heat siphon that condenses on overhead coils and rains back down. "
                    "[[BEAT:stakes]] "
                    "Every liquid tray locks into its rack manifold via surgical spring-loaded blind-mate quick-disconnect valves engineered to seal shut instantaneously "
                    "so technicians can hot-swap a failed GPU node without spilling a single drop. "
                    "[[BEAT:bridge]] "
                    "Yet keeping 100,000 chips cool reveals an even wilder crisis hidden inside the power lines feeding the building."
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "THE 20-MILLISECOND GRID HAMMER",
        "displayTitle": "The 20-Millisecond Grid Hammer",
        "subtitle": "Synchronized All-Reduce +500 MW power spikes, 1,000-amp busbars, and flywheel shock absorbers",
        "leadSec": 1.35,
        "bgmRootHz": 55.00,
        "tension": 0.80,
        "segments": [
            {
                "id": "ch04_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Old web data centers were steady, polite neighbors on the electrical grid—millions of independent users clicking links averaged out into a smooth flat line. "
                    "A frontier AI training run acts like the exact opposite: a synchronized 500-megawatt sledgehammer. "
                    "[[BEAT:naive_fail]] "
                    "During massive distributed training, 100,000 GPUs crunch matrix math in lockstep, then pause together at an All-Reduce barrier to exchange gradients across fiber-optic switches "
                    "before firing back to peak load on the exact same clock tick. "
                    "[[BEAT:mechanism_sim]] "
                    "Within 20 milliseconds—faster than a human blink—campus power demand can slam up or plunge by half a gigawatt, "
                    "dragging regional utility grid frequency away from 60 hertz toward emergency 59.4-hertz protective relay trips before steam turbines can even budge."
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
                    "Inside the rack itself, electrical physics gets even harsher. Modern GPUs run near 1 volt while devouring 1,000 amps or more per package—"
                    "more electrical current than a heavy industrial arc welder squeezed onto a circuit board. "
                    "Because copper heat loss scales with current squared, engineers upgraded racks from 12-volt to 48-volt solid copper busbars—cutting distribution heat losses sixteenfold—"
                    "before stepping power down right behind the silicon die. "
                    "[[BEAT:stakes]] "
                    "To protect the outside utility grid from those brutal 20-millisecond All-Reduce shocks, mega-campuses now install spinning steel kinetic flywheels, "
                    "supercapacitor banks, and AI software load-shaping that absorbs millisecond surges before they hit transmission lines. "
                    "[[BEAT:bridge]] "
                    "Even once you tame the millisecond shocks, finding a full gigawatt of continuous 24-hour power is redrawing entire national power grids."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "REBUILDING GRIDS & NUCLEAR SUBSTATIONS",
        "displayTitle": "Rebuilding Grids & Nuclear Substations",
        "subtitle": "Northern Virginia Data Center Alley, 500 kV transformer bottlenecks, and behind-the-meter nuclear",
        "leadSec": 1.35,
        "bgmRootHz": 58.27,
        "tension": 0.68,
        "segments": [
            {
                "id": "ch05_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "You can assemble a warehouse full of frontier AI racks in eighteen months, "
                    "yet connecting a 1-gigawatt campus to a continental transmission grid can now take five to seven years. "
                    "[[BEAT:naive_fail]] "
                    "Look at Northern Virginia's Data Center Alley in Loudoun County—a corridor carrying a huge slice of world internet traffic where clustered campuses already pull multiple gigawatts "
                    "across strained 500-kilovolt Dominion transmission lines linking back toward the North Anna Nuclear Station. "
                    "[[BEAT:mechanism_sim]] "
                    "Stepping 500,000-volt cross-country transmission power down to 34.5 kilovolts, then 480 volts, 48 volts, and finally 1 volt at the chip "
                    "hinges on colossal 400-ton oil-cooled step-down transformers wound with rare grain-oriented electrical steel—machines with global factory waitlists stretching past three years."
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
                    "Worse still, AI training clusters run flat-out at 95 percent utilization day and night—making intermittent solar and wind alone impossible without giant multi-day storage. "
                    "That relentless physics drove hyperscalers in 2024, 2025, and 2026 directly back to nuclear fission: signing twenty-year power agreements, "
                    "restarting shuttered gigawatt reactors, and backing factory-built Small Modular Reactors wired straight into behind-the-meter campus substations. "
                    "[[BEAT:stakes]] "
                    "With a 94 percent capacity factor, dedicated nuclear substations deliver rock-solid zero-carbon baseload directly onto high-voltage campus busbars "
                    "without waiting a decade for cross-state transmission permits. "
                    "[[BEAT:bridge]] "
                    "Yet once a gigawatt of clean nuclear electricity flows into liquid-cooled racks, every single megawatt still has to leave the building—raising one final planetary bottleneck: water."
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "CLOSED-LOOP COOLING & WASTE-HEAT REUSE",
        "displayTitle": "Closed-Loop Cooling & Waste-Heat Reuse",
        "subtitle": "Eliminating 5-million-gallon evaporative towers with warm-water dry coolers and district heating",
        "leadSec": 1.35,
        "bgmRootHz": 52.00,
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
                    "For years, the dirtiest secret of hyperscale computing was not electricity—it was millions of gallons of clean drinking water vanishing silently as white clouds over evaporative cooling towers. "
                    "[[BEAT:naive_fail]] "
                    "Traditional open-loop evaporative chillers rely on boiling away fresh water into dry summer air—consuming up to five million gallons per day across a gigawatt-scale cluster, "
                    "enough daily water to supply a city of fifty thousand people. "
                    "[[BEAT:mechanism_sim]] "
                    "Here, direct liquid cooling flips the equation upside down. Because water-cooled cold plates can safely run at 40 to 45 degrees Celsius—far hotter than chilly 18-degree air halls—"
                    "warm return fluid is hotter than outdoor air almost everywhere on Earth, allowing sealed closed-loop dry coolers to dump heat straight into the atmosphere with virtually zero daily water loss."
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
                    "Even better, because direct liquid cooling concentrates low-grade exhaust into clean 55-to-60-degree hot water instead of diluted lukewarm air, "
                    "new campuses across Scandinavia and Europe pipe that thermal exhaust straight into municipal district heating networks and industrial greenhouses—warming tens of thousands of homes as a free byproduct of AI math. "
                    "[[BEAT:stakes]] "
                    "Heading into 2028 and 2030, the race to build planetary intelligence will not be won purely by clever code. "
                    "It will be won by engineers mastering 350-micron copper thermodynamics, 20-millisecond flywheel grid buffers, and zero-water closed-loop nuclear campuses. "
                    "[[BEAT:bridge]] "
                    "Every time a neural network answers in a heartbeat, remember the boiling liquid loops and gigawatt grids fighting physics beneath the surface. "
                    "Subscribe to Blueprint Earth for the next deep dive into the hidden systems shaping our world."
                ),
            },
        ],
    },
]

TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "Why 120 kW AI Server Racks Break Air Conditioning — Liquid Cooling Physics",
        "bgmRootHz": 49.0,
        "tension": 0.76,
        "text": (
            "[[BEAT:paradox]] "
            "In 2026, one frontier AI server rack draws 120 kilowatts—twelve times hotter than legacy cloud racks—and air conditioning breaks completely. "
            "[[BEAT:naive_fail]] "
            "Water holds 3,500 times more heat by volume than air. Crank fans past 115 decibels to cool 1,400-watt GPUs, and fan power explodes eightfold. "
            "[[BEAT:mechanism_sim]] "
            "So engineers bolted skived copper cold plates carved with 350-micron micro-channels straight onto every silicon die. "
            "[[BEAT:human_analogy]] "
            "Next-generation racks even dunk entire server blades in dielectric fluorocarbon baths that boil at 50 degrees Celsius and condense silently overhead. "
            "[[BEAT:stakes]] "
            "Better yet, 45-degree warm liquid beats outdoor air—eliminating five-million-gallon evaporative water waste. "
            "[[BEAT:bridge]] "
            "Watch the full blueprint on Blueprint Earth."
        ),
    },
    {
        "id": "teaser2",
        "title": "The 20-Millisecond Grid Hammer: How 100,000 AI GPUs Shake Power Grids",
        "bgmRootHz": 55.0,
        "tension": 0.78,
        "text": (
            "[[BEAT:paradox]] "
            "A 1-gigawatt AI campus in 2026 pulls the power of 800,000 homes—and punches the grid like a sledgehammer. "
            "[[BEAT:naive_fail]] "
            "When 100,000 synchronized GPUs hit an All-Reduce barrier and restart in lockstep, power demand slams up 500 megawatts inside 20 milliseconds. "
            "[[BEAT:mechanism_sim]] "
            "Before steam turbines react, grid frequency drops toward a 59.4-hertz trip—forcing campuses to install spinning steel flywheels and supercapacitors. "
            "[[BEAT:human_analogy]] "
            "Inside the rack, 48-volt copper busbars step 500-kilovolt lines down to 1,000 amps at 1 volt per chip to beat brutal I-squared-R heat loss. "
            "[[BEAT:stakes]] "
            "With three-year transformer waitlists, hyperscalers are wiring directly into behind-the-meter nuclear substations. "
            "[[BEAT:bridge]] "
            "Open the full electrical breakdown on Blueprint Earth."
        ),
    },
]

# STRICT N-1 LESSON COMPLIANCE:
# ZERO single-token year/number replacements (no split compound years ever!).
# All 4-digit years (`2024`, `2025`, `2026`, `2028`, `2030`) are written natively as digits in script text.
CAPTION_TOKEN_MAP: dict[str, list[str]] = {
    "1,000-megawatt": ["1,000MW"],
    "1-gigawatt": ["1GW"],
    "500-megawatt": ["500MW"],
    "120-kilowatt": ["120kW"],
    "1,400-watt": ["1,400W"],
    "350-micron": ["350μm"],
    "20-millisecond": ["20ms"],
    "500-kilovolt": ["500kV"],
    "500,000-volt": ["500kV"],
    "48-volt": ["48V"],
    "12-volt": ["12V"],
    "59.4-hertz": ["59.4Hz"],
    "400-ton": ["400-ton"],
    "45-degree": ["45°C"],
    "18-degree": ["18°C"],
    "55-to-60-degree": ["55–60°C"],
    "94-percent": ["94%"],
    "24-hour": ["24-hour"],
    "direct-to-chip": ["direct-to-chip"],
    "micro-channel": ["micro-channel"],
    "micro-channels": ["micro-channels"],
    "cnc-skived": ["CNC-skived"],
    "water-glycol": ["water-glycol"],
    "water-cooled": ["water-cooled"],
    "liquid-cooled": ["liquid-cooled"],
    "air-conditioned": ["air-conditioned"],
    "non-conductive": ["non-conductive"],
    "two-phase": ["two-phase"],
    "self-driving": ["self-driving"],
    "spring-loaded": ["spring-loaded"],
    "blind-mate": ["blind-mate"],
    "quick-disconnect": ["quick-disconnect"],
    "hot-swap": ["hot-swap"],
    "all-reduce": ["All-Reduce"],
    "fiber-optic": ["fiber-optic"],
    "load-shaping": ["load-shaping"],
    "mega-campuses": ["mega-campuses"],
    "power-grid": ["power-grid"],
    "step-down": ["step-down"],
    "oil-cooled": ["oil-cooled"],
    "grain-oriented": ["grain-oriented"],
    "behind-the-meter": ["behind-the-meter"],
    "zero-carbon": ["zero-carbon"],
    "zero-water": ["zero-water"],
    "rock-solid": ["rock-solid"],
    "cross-country": ["cross-country"],
    "cross-state": ["cross-state"],
    "factory-built": ["factory-built"],
    "multi-day": ["multi-day"],
    "flat-out": ["flat-out"],
    "open-loop": ["open-loop"],
    "closed-loop": ["closed-loop"],
    "gigawatt-scale": ["GW-scale"],
    "low-grade": ["low-grade"],
    "next-generation": ["next-gen"],
    "forty-thousand-dollar": ["$40,000"],
    "five-million-gallon": ["5M-gallon"],
    "i-squared-r": ["I²R"],
    "one-inch": ["1-inch"],
    "head-on": ["head-on"],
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
            seed=800 + int(ch["num"]),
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
                "narrationFile": f"audio/ep08/{ch_id}_narration.mp3",
                "bgmFile": f"audio/ep08/{ch_id}_bgm.mp3",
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
            seed=980 if tid == "teaser1" else 981,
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
            "narrationFile": f"audio/ep08/{tid}_narration.mp3",
            "bgmFile": f"audio/ep08/{tid}_bgm.mp3",
            "durationSec": dur,
            "durationFrames": frames,
            "engine": info["engine"],
            "account": info["account"],
            "beats": ts_beats,
            "words": _format_caption_words(info["words"]),
        }

    total_master_frames = sum(c["durationFrames"] for c in chapter_records)
    timeline = {
        "episodeCode": "EP08",
        "pipelineVersion": "v7.2",
        "openingArchetype": "BlueprintUnfoldStage",
        "title": "Why Gigawatt AI Data Centers Boil Air — The Extreme Liquid Cooling & Nuclear Grid Physics",
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
    }
    (DATA_DIR / "ep08_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['displayTitle']}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP08",
        "pipelineVersion": "v7.2",
        "openingArchetype": "BlueprintUnfoldStage",
        "primaryTitle": "Why Gigawatt AI Data Centers Boil Air — The Extreme Liquid Cooling & Nuclear Grid Physics",
        "abTitles": [
            "Why Air Conditioning Fails at 120 kW: Inside a 1-Gigawatt Liquid-Cooled AI Data Center",
            "The 20-Millisecond Grid Hammer: How 100,000 AI GPUs Force Liquid Cooling & Nuclear Substations",
        ],
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "Behind every weightless AI prompt sits the most intense indoor thermal and electrical system ever built: a 1,000-megawatt AI supercluster "
            "pulling the continuous electricity of 800,000 homes.\n\n"
            "In this Blueprint Earth v7.2 engineering deep dive, we animate the exact thermal and power-grid physics forcing hyperscalers off air cooling and onto nuclear substations: "
            "why ordinary air conditioning collapses at 120 kW per rack due to a 3,500x volumetric heat-capacity cliff and cubic fan-power growth, "
            "how 350-micron CNC-skived copper cold plates, drip-free quick-disconnects, and 50°C two-phase boiling immersion baths strip 1,400 watts from thumbnail-sized silicon dies, "
            "why synchronized 100,000-GPU All-Reduce barriers slam continental grids with +500 MW / 20 ms frequency shocks tamed by flywheels and 48V-to-1V/1,000A copper busbars, "
            "how Northern Virginia's Data Center Alley and 3-year 500 kV transformer waitlists are driving dedicated behind-the-meter nuclear and SMR substations, "
            "and how 45°C warm-water closed-loop dry coolers eliminate 5-million-gallon evaporative water waste while feeding municipal district heating.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #AIDataCenters #LiquidCooling #ElectricalEngineering #NuclearEnergy #Thermodynamics"
        ),
        "youtubeTags": [
            "gigawatt AI data center physics",
            "direct to chip liquid cooling 120kW rack",
            "two phase immersion cooling fluorocarbon",
            "AI data center grid hammer 20ms All Reduce",
            "nuclear power AI data center SMR",
            "Northern Virginia Data Center Alley 500kV",
            "closed loop chillerless cooling water reuse",
            "Blueprint Earth",
            "extreme thermal engineering documentary",
        ],
        "facebookLongCaption": (
            "A 1-gigawatt AI supercluster pulls the continuous electricity of 800,000 homes—and ordinary air conditioning breaks completely at 120 kW per rack. "
            "See inside 350-micron copper cold plates, 50°C boiling fluorocarbon immersion tanks, 20-millisecond +500 MW grid shocks, and dedicated nuclear substations on Blueprint Earth! "
            "#BlueprintEarth #AIDataCenters #LiquidCooling #NuclearGrid #Engineering"
        ),
        "facebookReelsCaption1": (
            "WHY AIR BREAKS AT 120 KW/RACK. Water holds 3,500× more heat by volume than air—push fans past 115 dB and they burn a quarter of rack power! "
            "See how 350-micron copper cold plates and 50°C boiling immersion baths cool 1,400W AI GPUs on Blueprint Earth. #BlueprintEarth #LiquidCooling #AI #Engineering"
        ),
        "facebookReelsCaption2": (
            "THE 20-MILLISECOND GRID HAMMER. When 100,000 AI GPUs sync up on an All-Reduce barrier, campus power slams +500 MW in 20 milliseconds—shaking 60 Hz power grids! "
            "See how kinetic flywheels, 1,000-amp copper busbars, and nuclear substations keep 1GW AI alive on Blueprint Earth. #BlueprintEarth #PowerGrid #Nuclear #AI"
        ),
    }
    (FINAL_DIR / "Ep08_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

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
