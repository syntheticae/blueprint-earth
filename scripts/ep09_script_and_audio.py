"""Blueprint Earth Ep09 — Script, 8-Key Gemini 3.8 TTS Audio (256kbps MP3), Micro-Beat Alignment, BGM & Metadata Generator.

Topic: "How Engineers Dug a 50km High-Speed Tunnel Beneath the English Channel"
Pipeline: v7.3 Flagship Craft (Inheriting 100% of Ep08 N-1 Lessons)
  - Opening Archetype: LiveFootageKineticSlam (new 5-archetype cycle on 4K high-speed train/tunnel B-roll).
  - STRICTLY 14 Gemini TTS calls total (2 continuous segments x 6 chapters = 12 + 1 tight segment x 2 teasers = 2).
  - Teasers tightly calibrated to ~105-109 spoken words -> 50-58s Reels/Shorts completion sweet spot.
  - ZERO raw Greek mu (spell out micron/micro/mm) so uppercase karaoke NEVER turns um into MM.
  - ALL 4-digit years (1987, 1990, 1994, 1996, 2008) written natively as digits in script text.
  - Explicit curated displayTitle per chapter (zero .title() apostrophe glitches).
  - Compact Git Audio Rule: raw 48kHz WAV stays strictly inside ignored out/ep09_segments/ & out/ep09_wav/;
    final narration & continuous ambient BGM encoded to 256kbps .mp3 in public/audio/ep09/.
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

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep09"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep09_segments"
WAV_WORK_DIR = ROOT_DIR / "out" / "ep09_wav"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative American documentary narrator like Neo and Real Engineering. "
    "Clear, measured, gripping investigative cadence with crisp emphasis on undersea geology, "
    "hydrostatic pressure, tunnel boring precision, and high-speed aerodynamic physics."
)

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "THE 50-KILOMETER UNDERSEA PARADOX",
        "displayTitle": "The 50-Kilometer Undersea Paradox",
        "subtitle": "50.45 km total length, 37.9 km subsea bore, 75 meters below 500 daily ships",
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
                    "At 160 kilometers per hour, a high-speed train plunges into southern England's cliffs and vanishes 75 meters below sea level. "
                    "For the next 37.9 kilometers—out of a 50.45-kilometer crossing—passengers race through the longest continuous undersea rail bore on Earth. "
                    "[[BEAT:naive_fail]] "
                    "Directly overhead churns the Strait of Dover, crossed by 500 supertankers and ferries daily in violent Atlantic gales. "
                    "A 34-kilometer bridge would become a catastrophic ship-collision trap, while a sunken tube would get scoured away by tidal currents. "
                    "[[BEAT:mechanism_sim]] "
                    "Opened in 1994, the Channel Tunnel solved the strait with three parallel precast-concrete bores: "
                    "two 7.6-meter rail tubes flanking a pressurized 4.8-meter central Service Tunnel."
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
                    "Every single day, sleek Eurostar expresses and 2,500-ton double-deck freight shuttles rocket beneath millions of tons of crushing ocean water without a single drop leaking onto the rails—"
                    "shrinking the sea crossing between Folkestone and Coquelles near Calais to just 35 minutes. "
                    "[[BEAT:stakes]] "
                    "Keeping three concrete tubes alive for a 120-year design life under 11 bars of seawater pressure meant defeating four brutal physics traps: "
                    "flooded seabed geology, blind laser-guided excavation, piston-effect air walls, and 250 megawatts of trapped underground friction heat. "
                    "[[BEAT:bridge]] "
                    "Yet the entire 50-kilometer megastructure only exists because of one razor-thin ribbon of prehistoric mud hidden beneath the waves. Let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "THE 25-METER CHALK MARL CORRIDOR",
        "displayTitle": "The 25-Meter Chalk Marl Corridor",
        "subtitle": "Threading a winding 3D subsea path between flooded upper chalk and swelling Gault Clay",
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
                    "When you excavate a railway beneath an ocean, solid granite is not your biggest nightmare—fractured rock is. "
                    "One connected crack rising to the seabed turns the entire English Channel into a high-pressure vertical firehose. "
                    "[[BEAT:naive_fail]] "
                    "Between Folkestone on the English coast and Sangatte in northern France, the upper seabed consists of porous Upper and Middle Chalk riddled with water-filled fissures. "
                    "Climb too high and seawater floods the tunnel face in seconds; drop too deep into underlying Gault Clay and wet ground swells inward until it crushes concrete linings flat. "
                    "[[BEAT:mechanism_sim]] "
                    "Sandwiched cleanly between those two geological traps sits a 25-to-30-meter-thick layer laid down 95 million years ago: Chalk Marl—"
                    "a dense clay-rich marine limestone soft enough to slice smoothly yet virtually waterproof."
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
                    "Because ancient tectonic folds warped that waterproof layer like a crumpled bedsheet across the Strait of Dover, engineers could never dig a ruler-straight line. "
                    "Survey vessels fired acoustic seismic waves and drilled deep offshore test boreholes from jack-up platforms to map a winding three-dimensional corridor—forcing the tunnel to swoop down, climb, and curve laterally to stay locked inside those 25 meters. "
                    "[[BEAT:stakes]] "
                    "Even with that natural umbrella, the French coast near Sangatte shattered under ancient faults, saturating coastal chalk with 11 bars of seawater pressure—enough to hurl a steel hatch like a cannonball. "
                    "[[BEAT:bridge]] "
                    "Carving 153 kilometers of combined subsea bores from both shores at once demanded eleven monstrous custom-built underground factories."
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "1,100-TON MONSTERS & THE 358-MM MIRACLE",
        "displayTitle": "1,100-Ton Monsters & The 358-mm Miracle",
        "subtitle": "UK open-face vs French 11-bar closed-face TBMs, keystone rings, and the 1990 breakthrough",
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
                    "Between 1987 and 1990, eleven colossal Tunnel Boring Machines—each longer than two football fields and weighing 1,100 tons—chewed blindly beneath the seabed. "
                    "[[BEAT:naive_fail]] "
                    "Dry-ground cutters would have drowned instantly on the fractured French coast. "
                    "So engineers split the fleet: six British open-face machines raced through dry Chalk Marl at up to 428 meters per week, "
                    "while five French closed-face Earth Pressure Balance machines sealed their cutterheads like submarines rated to 11 bars of seawater pressure. "
                    "[[BEAT:mechanism_sim]] "
                    "Behind each 8.78-meter cutterhead, hydraulic rams pushed off freshly bolted concrete rings—"
                    "locking six precast reinforced segments with a tapered keystone wedge every 1.5 meters while grout sealed every outer millimeter."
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
                    "Steering two 1,100-ton machines across 38 kilometers of curved undersea rock without GPS demanded wall-mounted laser theodolites, gyroscopic compasses, and satellite-surveyed surface grids—"
                    "accuracy tighter than firing an arrow into a dinner plate from 20 kilometers away. "
                    "[[BEAT:stakes]] "
                    "On December 1, 1990, a 50-millimeter probe rod broke through the final wall of chalk beneath the ocean: British and French bores aligned within just 358 millimeters horizontally and 58 millimeters vertically. "
                    "Once finished, the French machines rolled straight out into England for disassembly—while the massive British cutterheads steered sideways into blind chalk tombs and were buried underground forever, because extracting 1,100 tons of worn steel cost more than entombing it. "
                    "[[BEAT:bridge]] "
                    "Yet once tracks were laid inside those tight concrete cylinders, launching 160-kilometer-per-hour trains unleashed an invisible aerodynamic wall."
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "THE 160 KM/H PISTON-EFFECT AIR WALL",
        "displayTitle": "The 160 km/h Piston-Effect Air Wall",
        "subtitle": "+4.2 kPa compressed air walls, 187 overhead relief ducts every 250m, and 30% drag drop",
        "leadSec": 1.35,
        "bgmRootHz": 55.00,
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
                    "Out in open air, a sleek locomotive slices smoothly aside the atmosphere. "
                    "Inside a tight 50-kilometer concrete pipe, that train transforms into a giant syringe. "
                    "[[BEAT:naive_fail]] "
                    "Because an 800-meter shuttle fills nearly half the 7.6-meter bore's cross-section, displaced air cannot squeeze past the body. "
                    "At 160 kilometers per hour, the nose slams a compressed air wall spiking past plus 4.2 kilopascals—"
                    "multiplying drag, popping passengers' eardrums, and draining massive extra megawatts from overhead power lines. "
                    "[[BEAT:mechanism_sim]] "
                    "Meanwhile, a sharp suction trough opens behind the tail. "
                    "Rather than doubling tunnel diameter, engineers bored 187 two-meter-wide circular piston-relief ducts arcing overhead between the rail tubes every 250 meters."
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
                    "Every time a train blasts past one of those 250-meter relief arches, trapped high-pressure air rockets up over the Service Tunnel into the adjacent rail bore and loops right back into the low-pressure wake behind the train—"
                    "acting like a continuous aerodynamic pressure-equalizer valve that slashes drag by roughly 30 percent and cuts peak pressure waves across the entire crossing. "
                    "[[BEAT:stakes]] "
                    "Inside every relief duct sits a heavy motorized steel butterfly damper engineered to slam shut in seconds during maintenance or smoke incidents so toxic exhaust can never cross from one active rail bore into the other. "
                    "[[BEAT:bridge]] "
                    "Yet even with aerodynamic drag trimmed by a third, pouring 250 megawatts of electric traction and braking energy into solid rock creates an underground furnace."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "250 MW HEAT & THE +50 PASCAL LIFEBOAT",
        "displayTitle": "250 MW Heat & The +50 Pascal Lifeboat",
        "subtitle": "480 km chilled-water pipes, +50 Pa central Service Tunnel, and zero fatalities in 1996 & 2008",
        "leadSec": 1.35,
        "bgmRootHz": 58.27,
        "tension": 0.82,
        "segments": [
            {
                "id": "ch05_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Every express train and heavy freight shuttle racing through the Channel Tunnel turns electricity into air friction and brake heat—"
                    "dumping up to 250 megawatts of continuous thermal power into insulating chalk rock with nowhere to vent to the sky. "
                    "[[BEAT:naive_fail]] "
                    "Left uncooled, air inside the subsea bores would climb past 50 degrees Celsius, cooking trackside signaling electronics, softening rail pads, and tripping locomotive traction inverters mid-ocean. "
                    "[[BEAT:mechanism_sim]] "
                    "So engineers lined both rail bores with 480 kilometers of bare 400-millimeter steel cooling pipes, "
                    "pumping refrigerated water chilled to 3 degrees Celsius from giant coastal plants at Shakespeare Cliff and Sangatte so the exposed pipe walls absorb tunnel heat like a 50-kilometer radiator."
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
                    "Right between those two cooled rail tubes runs the system's ultimate lifeboat: the 4.8-meter central Service Tunnel, connected to the tracks every 375 meters through fireproof steel blast doors. "
                    "Colossal coastal supply fans keep that center corridor permanently pressurized plus 50 pascals higher than the train tubes—"
                    "creating an invisible pneumatic airlock that blasts clean air outward and blocks lethal smoke the instant an evacuation door opens. "
                    "[[BEAT:stakes]] "
                    "That plus 50-pascal pressure shield proved itself during horrific heavy-truck shuttle fires in 1996 and 2008—infernos exceeding 1,000 degrees Celsius that spalled concrete down to bare steel rebar, "
                    "yet every single passenger and crew member walked calmly through the cross-passages into fresh air with zero fatalities. "
                    "[[BEAT:bridge]] "
                    "Operating this pressurized subterranean highway nonstop across decades also required carving cathedral-sized caverns right beneath the seabed."
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "UNDERSEA CAVERNS & THE 120-YEAR LIFESPAN",
        "displayTitle": "Undersea Caverns & The 120-Year Lifespan",
        "subtitle": "156m subsea crossover caverns, dual-grid 25kV catenary, drainage sumps, and 120-year durability",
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
                    "Keeping 400 daily high-speed trains moving for 120 years means maintenance crews must close sections of track every single night—without ever shutting down the crossing between Britain and France. "
                    "[[BEAT:naive_fail]] "
                    "You cannot install ordinary railway switches across a solid pillar of seabed chalk separating two sealed concrete tubes, yet routing trains back out to the coast would choke Europe's busiest rail link. "
                    "[[BEAT:mechanism_sim]] "
                    "Instead, engineers blasted two colossal undersea crossover caverns beneath the ocean floor—each 156 meters long, 21 meters wide, and 18 meters tall—"
                    "housing massive 100-ton sliding steel fireproof doors down the centerline that roll apart so trains can switch seamlessly between northbound and southbound bores mid-Channel."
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
                    "Overhead hangs a dual-fed 25-kilovolt alternating-current catenary linked to both British and French national grids—so either shore can power the entire crossing alone—"
                    "while deep subterranean sumps at the lowest dips pump saline seepage continuously back to the surface. "
                    "[[BEAT:stakes]] "
                    "Since 1994, over half a billion passengers have glided safely through that 25-meter waterproof Chalk Marl corridor—"
                    "protected by 11-bar keystone rings, 250-meter relief ducts, 480 kilometers of cooling pipes, and plus 50 pascals of clean air. "
                    "[[BEAT:bridge]] "
                    "Next time a high-speed train vanishes beneath the English Channel, remember the silent physics holding an ocean overhead. "
                    "Subscribe to Blueprint Earth for the next deep dive into the hidden systems shaping our world."
                ),
            },
        ],
    },
]

TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "How a 50km Undersea Tunnel Survives 11 Bars of Ocean Pressure",
        "bgmRootHz": 49.0,
        "tension": 0.76,
        "text": (
            "[[BEAT:paradox]] "
            "For 37.9 kilometers, high-speed trains race 75 meters beneath the English Channel—under 500 daily ships—without a drop of ocean leaking inside. "
            "[[BEAT:naive_fail]] "
            "Dig into fractured upper chalk and seawater floods the bore; dig too deep into clay and swelling rock crushes the concrete. "
            "[[BEAT:mechanism_sim]] "
            "So surveyors threaded a winding path inside a waterproof 25-meter ribbon of Chalk Marl using eleven 1,100-ton boring machines. "
            "[[BEAT:human_analogy]] "
            "In 1990, British and French bores met blind under the sea within 358 millimeters—and UK cutterheads were buried underground forever. "
            "[[BEAT:stakes]] "
            "Interlocking precast keystone rings still hold back 11 bars of seawater pressure for 120 years. "
            "[[BEAT:bridge]] "
            "Watch the full blueprint on Blueprint Earth."
        ),
    },
    {
        "id": "teaser2",
        "title": "Why 160 km/h Undersea Trains Need 480km of Cooling Pipes & +50 Pa Airlocks",
        "bgmRootHz": 55.0,
        "tension": 0.78,
        "text": (
            "[[BEAT:paradox]] "
            "Inside the 50-kilometer Channel Tunnel, a 160-kilometer-per-hour train turns into a giant syringe slamming into a wall of compressed air. "
            "[[BEAT:naive_fail]] "
            "Nose pressure spikes past plus 4.2 kilopascals, multiplying aerodynamic drag while trains dump 250 megawatts of trapped heat into solid chalk. "
            "[[BEAT:mechanism_sim]] "
            "Engineers slashed drag 30 percent with 187 overhead relief arches every 250 meters and 480 kilometers of chilled-water cooling pipes. "
            "[[BEAT:human_analogy]] "
            "Between the rail bores sits a central Service Tunnel pressurized plus 50 pascals higher—forcing smoke backward whenever blast doors open. "
            "[[BEAT:stakes]] "
            "During 1,000-degree fires in 1996 and 2008, that airlock saved every single life. "
            "[[BEAT:bridge]] "
            "Open the full breakdown on Blueprint Earth."
        ),
    },
]

# STRICT N-1 LESSON COMPLIANCE (v7.3):
# - ZERO raw Greek mu (no micron-to-MM uppercase bug ever!).
# - ZERO single-token year/number replacements (all 4-digit years written natively as digits).
CAPTION_TOKEN_MAP: dict[str, list[str]] = {
    "50-kilometer": ["50km"],
    "50.45-kilometer": ["50.45km"],
    "37.9-kilometer": ["37.9km"],
    "160-kilometer-per-hour": ["160km/h"],
    "25-meter": ["25m"],
    "25-to-30-meter-thick": ["25-30m"],
    "7.6-meter": ["7.6m"],
    "4.8-meter": ["4.8m"],
    "8.78-meter": ["8.78m"],
    "250-meter": ["250m"],
    "800-meter-long": ["800m"],
    "two-meter-wide": ["2m-wide"],
    "50-millimeter": ["50mm"],
    "400-millimeter": ["400mm"],
    "358-mm": ["358mm"],
    "1,100-ton": ["1,100-ton"],
    "2,500-ton": ["2,500-ton"],
    "100-ton": ["100-ton"],
    "11-bar": ["11-bar"],
    "50-pascal": ["+50Pa"],
    "25-kilovolt": ["25kV"],
    "1,000-degree": ["1,000°C"],
    "120-year": ["120-year"],
    "high-speed": ["high-speed"],
    "high-pressure": ["high-pressure"],
    "low-pressure": ["low-pressure"],
    "open-face": ["open-face"],
    "closed-face": ["closed-face"],
    "precast-concrete": ["precast-concrete"],
    "double-deck": ["double-deck"],
    "ship-collision": ["ship-collision"],
    "laser-guided": ["laser-guided"],
    "piston-effect": ["piston-effect"],
    "piston-relief": ["piston-relief"],
    "pressure-equalizer": ["pressure-equalizer"],
    "cross-passages": ["cross-passages"],
    "cross-section": ["cross-section"],
    "chilled-water": ["chilled-water"],
    "clay-rich": ["clay-rich"],
    "water-filled": ["water-filled"],
    "three-dimensional": ["3D"],
    "jack-up": ["jack-up"],
    "dry-ground": ["dry-ground"],
    "wall-mounted": ["wall-mounted"],
    "satellite-surveyed": ["satellite-surveyed"],
    "custom-built": ["custom-built"],
    "heavy-truck": ["heavy-truck"],
    "cathedral-sized": ["cathedral-sized"],
    "dual-fed": ["dual-fed"],
    "alternating-current": ["AC"],
    "ruler-straight": ["ruler-straight"],
    "razor-thin": ["razor-thin"],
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
                print(f"[ep09] cached {seg['id']} ({info['durationSec']}s, {info['account']})", flush=True)
            else:
                print(f"[ep09] synthesizing {seg['id']}...", flush=True)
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
                print(f"[ep09] done {seg['id']} ({info['durationSec']}s, {info['engine']}, {info['account']})", flush=True)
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
            seed=900 + int(ch["num"]),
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
                "narrationFile": f"audio/ep09/{ch_id}_narration.mp3",
                "bgmFile": f"audio/ep09/{ch_id}_bgm.mp3",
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
            print(f"[ep09] cached {tid} ({info['durationSec']}s, {info['account']})", flush=True)
        else:
            print(f"[ep09] synthesizing {tid}...", flush=True)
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
            print(f"[ep09] done {tid} ({info['durationSec']}s, {info['engine']}, {info['account']})", flush=True)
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
            seed=990 if tid == "teaser1" else 991,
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
            "narrationFile": f"audio/ep09/{tid}_narration.mp3",
            "bgmFile": f"audio/ep09/{tid}_bgm.mp3",
            "durationSec": dur,
            "durationFrames": frames,
            "engine": info["engine"],
            "account": info["account"],
            "beats": ts_beats,
            "words": _format_caption_words(info["words"]),
        }

    total_master_frames = sum(c["durationFrames"] for c in chapter_records)
    timeline = {
        "episodeCode": "EP09",
        "pipelineVersion": "v7.3",
        "openingArchetype": "LiveFootageKineticSlam",
        "title": "How Engineers Dug a 50km High-Speed Tunnel Beneath the English Channel",
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
    }
    (DATA_DIR / "ep09_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['displayTitle']}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP09",
        "pipelineVersion": "v7.3",
        "openingArchetype": "LiveFootageKineticSlam",
        "primaryTitle": "How Engineers Dug a 50km High-Speed Tunnel Beneath the English Channel",
        "abTitles": [
            "38 km Under the Ocean: How Engineers Built the Channel Tunnel Without Flooding",
            "Why 160 km/h Undersea Trains Need 480 km of Cooling Pipes & +50 Pa Airlocks",
        ],
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "For 37.9 kilometers out of a 50.45-kilometer rail crossing, high-speed trains rocket 75 meters beneath the English Channel—"
            "directly under 500 daily ships and 11 bars of seawater pressure—without a single drop flooding the tracks.\n\n"
            "In this Blueprint Earth v7.3 engineering deep dive, we animate the exact geological, aerodynamic, and thermal systems keeping the Channel Tunnel alive for 120 years: "
            "why surveyors threaded a winding 3D path inside a 25-meter waterproof ribbon of Cretaceous Chalk Marl between flooded upper chalk and swelling Gault Clay, "
            "how eleven 1,100-ton Tunnel Boring Machines (6 British open-face vs 5 French 11-bar closed-face EPB) bolted 6-segment precast keystone rings and met blind in 1990 within 358 mm horizontally and 58 mm vertically, "
            "why 160 km/h trains slam into +4.2 kPa piston-effect air walls tamed by 187 overhead 250-meter relief ducts cutting drag by 30%, "
            "how 480 kilometers of 3-degree-Celsius chilled-water pipes strip 250 megawatts of trapped rail friction heat while a +50 Pa pressurized Service Tunnel saved every single life during the 1996 and 2008 fires, "
            "and how 156-meter undersea crossover caverns and dual-grid 25kV catenaries sustain 400 daily trains.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #ChannelTunnel #CivilEngineering #TunnelBoringMachine #HighSpeedRail #ExtremeEngineering"
        ),
        "youtubeTags": [
            "Channel Tunnel engineering physics",
            "how the Channel Tunnel was built",
            "Chalk Marl impermeable seabed geology",
            "1100 ton tunnel boring machine breakthrough 1990",
            "piston effect high speed train tunnel relief ducts",
            "Channel Tunnel chilled water cooling pipes 250MW",
            "Channel Tunnel service tunnel +50 Pa fire safety",
            "undersea crossover cavern 156m",
            "Blueprint Earth",
            "extreme civil engineering documentary",
        ],
        "facebookLongCaption": (
            "37.9 kilometers under the English Channel—75 meters beneath 500 daily ships and 11 bars of ocean pressure—and not a single drop floods the tracks. "
            "See inside the 25-meter waterproof Chalk Marl corridor, eleven 1,100-ton boring machines that met within 358 mm in 1990, 250-meter piston-relief arches, 480 km of cooling pipes, and the +50 Pa fire-lock Service Tunnel on Blueprint Earth! "
            "#BlueprintEarth #ChannelTunnel #CivilEngineering #TBM #ExtremeEngineering"
        ),
        "facebookReelsCaption1": (
            "38 KM UNDER THE OCEAN—NEVER FLOODED. How did engineers dig 75 meters beneath 500 daily ships without the English Channel drowning the tunnel? "
            "Inside the 25-meter waterproof Chalk Marl ribbon and the 1990 358-mm blind breakthrough on Blueprint Earth. #BlueprintEarth #ChannelTunnel #Engineering #TBM"
        ),
        "facebookReelsCaption2": (
            "WHY UNDERSEA TRAINS NEED 480 KM OF COOLING PIPES. At 160 km/h inside a concrete tube, trains slam a +4.2 kPa air wall and dump 250 MW of heat! "
            "See how 187 piston-relief ducts and a +50 Pa pressurized Service Tunnel saved every life in 1996 and 2008 on Blueprint Earth. #BlueprintEarth #ChannelTunnel #RailPhysics"
        ),
    }
    (FINAL_DIR / "Ep09_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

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
