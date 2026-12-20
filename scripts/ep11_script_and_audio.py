"""Blueprint Earth Ep11 — Script, 8-Key Gemini 3.8 TTS Audio (256kbps MP3), Micro-Beat Alignment, BGM & Metadata Generator.

Topic: "How Jet Engine Blades Survive 1,700°C — Hotter Than Melting Metal"
Pipeline: v7.5 Flagship Craft (Inheriting 100% of Ep10 N-1 Lessons)
  - Opening Archetype: TelemetryCountdownHook (v7.5 elevated with live redline gauge & SAFE_9X16 vertical layout).
  - STRICTLY 14 Gemini TTS calls total (2 continuous segments x 6 chapters = 12 + 1 tight segment x 2 teasers = 2).
  - Teasers tightly calibrated to ~105-110 spoken words -> 50-56s Reels/Shorts completion sweet spot.
  - ZERO raw Greek mu (spell out micron/micro) AND ZERO currency shorthands ($B / $M) in narration/subtitles!
  - ALL 4-digit years (2004, 2016, 2026, 2030) written natively as digits in script text.
  - Explicit curated displayTitle per chapter (zero .title() apostrophe glitches).
  - Compact Git Audio Rule: raw 48kHz WAV stays strictly inside ignored out/ep11_segments/ & out/ep11_wav/;
    final narration & continuous ambient BGM encoded to 256kbps .mp3 in public/audio/ep11/.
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
    synthesize_segment,
)
from sound_design_engine import build_chapter_ambient_bgm, build_shared_sfx_library

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep11"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep11_segments"
WAV_WORK_DIR = ROOT_DIR / "out" / "ep11_wav"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative American documentary narrator like Neo and Real Engineering. "
    "Clear, measured, gripping investigative cadence with crisp emphasis on jet turbine metallurgy, "
    "Brayton cycle thermodynamics, single-crystal casting, supersonic film cooling, and armored containment testing."
)

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "THE MELTING-POINT PARADOX",
        "displayTitle": "The Melting-Point Paradox",
        "subtitle": "1,700°C turbine gas, 1,350°C nickel alloy melting point, and 18 tons of centrifugal pull",
        "leadSec": 0.35,
        "bgmRootHz": 49.00,
        "tension": 0.70,
        "segments": [
            {
                "id": "ch01_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Inside the roaring core of a modern airliner jet engine cruising at 35,000 feet, combustion gas blasts past the high-pressure turbine at 1,700 degrees Celsius—more than 300 degrees hotter than the melting point of the nickel superalloy blades spinning directly inside that fire. "
                    "[[BEAT:naive_fail]] "
                    "Drop ordinary aerospace steel or titanium into that blast furnace and it softens into molten metal within seconds, yet flagship commercial turbofans like the GE9X and Rolls-Royce Trent XWB run safely for over 25,000 flight hours. "
                    "[[BEAT:mechanism_sim]] "
                    "Even more extreme, every palm-sized turbine blade spins past 11,000 revolutions per minute, yanking outward with 15 to 18 metric tons of relentless centrifugal load."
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
                    "Imagine hanging a fully loaded city bus from the tip of a single metal butter knife, then plunging that knife straight into a white-hot blast furnace—and demanding it never stretch by even a single millimeter. "
                    "[[BEAT:stakes]] "
                    "If just one blade stretches two millimeters under heat and load, its tip slams into the outer turbine shroud at supersonic velocity, tearing apart a forty-million-dollar engine in milliseconds. "
                    "[[BEAT:bridge]] "
                    "Surviving 300 degrees beyond melting requires five stacked breakthroughs in thermodynamics, single-crystal metallurgy, microscopic aerodynamics, and armored containment. Let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "WHY HOTTER CORES BURN LESS FUEL",
        "displayTitle": "Why Hotter Cores Burn Less Fuel",
        "subtitle": "Brayton thermodynamics, 60:1 overall pressure ratio, and the 3.4-meter 10:1 bypass fan",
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
                    "The most obvious engineering question comes first: if 1,700-degree exhaust pushes metal straight past its melting limit, why not simply dial the combustion temperature down to a comfortable 1,000 degrees? "
                    "[[BEAT:naive_fail]] "
                    "Because the Brayton and Carnot laws of thermodynamics punish cool engines ruthlessly. The wider the gap between freezing outside air and peak core temperature, the more mechanical work you extract from every single kilogram of jet fuel. "
                    "[[BEAT:mechanism_sim]] "
                    "To maximize thermal efficiency, the GE9X squeezes incoming air across 14 spinning compressor stages to a record 60-to-1 overall pressure ratio—heating the compressed air to 600 degrees Celsius before a single drop of kerosene even ignites."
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
                    "Surprisingly, that blistering hot core does not push the airliner forward directly. Its real job is driving a colossal 3.4-meter carbon-fiber front fan wider than a Boeing 737 cabin, accelerating ten times more cold bypass air around the core to generate roughly 85 percent of total thrust quietly. "
                    "[[BEAT:stakes]] "
                    "Every 50-degree rise in turbine inlet temperature cuts fuel burn by roughly one to two percent—saving airlines billions of dollars and millions of tons of carbon across global widebody fleets. "
                    "[[BEAT:bridge]] "
                    "Refusing to cool the fire forced metallurgists to rewrite the atomic structure of metal itself—starting by erasing every crystal seam inside the blade."
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "GROWING ONE UNBROKEN METAL CRYSTAL",
        "displayTitle": "Growing One Unbroken Metal Crystal",
        "subtitle": "Bridgman vacuum casting, spiral grain selector, CMSX-4 rhenium alloy, and gamma-prime cubes",
        "leadSec": 1.35,
        "bgmRootHz": 46.25,
        "tension": 0.74,
        "segments": [
            {
                "id": "ch03_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Zoom into ordinary cast steel or nickel under an electron microscope and it is not a seamless solid at all—it is a chaotic patchwork of millions of microscopic crystal grains jammed together along ragged seams called grain boundaries. "
                    "[[BEAT:naive_fail]] "
                    "When temperatures climb past 1,000 degrees under 18 tons of centrifugal pull, atoms begin sliding along those weak horizontal grain boundaries like wet bricks in an earthquake, opening microscopic creep cracks until the airfoil snaps clean off. "
                    "[[BEAT:mechanism_sim]] "
                    "To eliminate grain boundaries completely, aerospace foundries melt CMSX-4 nickel-rhenium superalloy at 1,450 degrees inside a hard vacuum, then slowly pull the ceramic mold downward out of the furnace at just three to five millimeters per minute."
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
                    "At the very base of the mold sits a corkscrew bottleneck called a spiral grain selector. Dozens of competing crystal grains race upward from the chill plate, but only one single grain aligned vertically can survive the tight helical turn—growing into the entire blade as one unbroken metallic crystal. "
                    "[[BEAT:stakes]] "
                    "Adding 3 percent rhenium—one of the rarest metals in Earth's crust—and baking the blade through a precise heat treatment locks 70 percent of the interior into interlocking microscopic cubic blocks called gamma-prime precipitates, delivering over 25,000 hours of creep resistance at 1,100 degrees. "
                    "[[BEAT:bridge]] "
                    "Yet even a flawless single crystal still melts around 1,350 degrees Celsius. To endure 1,700-degree exhaust, the blade must exhale an invisible blanket of cooler air straight through its own skin."
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "THE INVISIBLE AIR BLANKET",
        "displayTitle": "The Invisible Air Blanket",
        "subtitle": "600°C compressor bleed air, hollow serpentine mazes, and 400 laser-drilled film-cooling holes",
        "leadSec": 1.35,
        "bgmRootHz": 55.00,
        "tension": 0.72,
        "segments": [
            {
                "id": "ch04_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Hold a high-pressure turbine blade in your palm and two secrets jump out immediately: it feels unexpectedly hollow, and its aerodynamic surface is pierced by three to four hundred pinpoint holes barely three tenths of a millimeter wide. "
                    "[[BEAT:naive_fail]] "
                    "You cannot pump liquid coolant into an 11,000-RPM jet turbine without violent boiling, leaking seals, and crushing plumbing weight. At 35,000 feet, the only practical coolant is pressurized air already rushing inside the engine. "
                    "[[BEAT:mechanism_sim]] "
                    "Engineers siphon 600-degree bleed air off the high-pressure compressor—hot enough to melt lead, yet more than 1,000 degrees cooler than the combustor flame—and drive it upward through winding serpentine cooling mazes cast inside one-millimeter-thick hollow walls."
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
                    "After scrubbing heat off internal trip-strip ribs, that pressurized air jets out through hundreds of laser-drilled and electrical-discharge-machined micro-holes angled sharply downstream—hugging the airfoil in a half-millimeter laminar curtain of cooler air that physically separates blazing flame from metal. "
                    "[[BEAT:stakes]] "
                    "That invisible film is razor-thin insurance: if volcanic ash or fine desert dust melts into glass and plugs even a cluster of those 0.3-millimeter vents, the air blanket tears open and 1,700-degree gas burns through solid superalloy within minutes. "
                    "[[BEAT:bridge]] "
                    "Even with internal mazes and film air, radiant heat still hammers the leading edge—so metallurgists add one final ceramic armor layer barely twice as thick as a human hair."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "THE 200-MICRON CERAMIC SHIELD",
        "displayTitle": "The 200-Micron Ceramic Shield",
        "subtitle": "Columnar YSZ thermal barrier coating, fir-tree root dovetails, and 1,300°C silicon-carbide CMCs",
        "leadSec": 1.35,
        "bgmRootHz": 43.65,
        "tension": 0.74,
        "segments": [
            {
                "id": "ch05_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Pour boiling water into a frozen ceramic mug and it cracks instantly—yet jet engineers coat every high-pressure turbine blade in ceramic specifically to survive thermal shocks from minus 50 degrees to 1,700 degrees in seconds. "
                    "[[BEAT:naive_fail]] "
                    "A rigid, continuous shell of ceramic would shatter and peel off on the very first takeoff because the underlying nickel superalloy expands far faster than ceramic under heat. "
                    "[[BEAT:mechanism_sim]] "
                    "Instead, inside an electron-beam physical vapor deposition chamber, engineers grow a 200-micron coat of yttria-stabilized zirconia as millions of microscopic vertical columns separated by nanoscale strain gaps—flexing like tiny toothbrush bristles while slashing another 150 to 200 degrees off the metal temperature."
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
                    "Down at the base of the blade, precision broaching carves a multi-toothed Christmas-tree grip called a fir-tree root dovetail, distributing 18 tons of centrifugal pull evenly into the spinning turbine disk while locking out vibration. "
                    "[[BEAT:stakes]] "
                    "Meanwhile, stationary shrouds and combustor liners inside the GE9X have already abandoned nickel completely for over 100 ceramic matrix composite parts—silicon-carbide fibers woven into ceramic resin that weigh one-third as much as metal and survive 1,300 degrees using far less cooling air. "
                    "[[BEAT:bridge]] "
                    "Yet pushing colossal 3.4-meter fans and red-hot cores to the thermodynamic edge raises one final terrifying test regulators demand before certification: deliberately blowing up a running engine."
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "THE EXPLOSIVE BLADE-OFF TEST",
        "displayTitle": "The Explosive Blade-Off Test",
        "subtitle": "FAR 33.94 redline detonation, braided Kevlar/composite containment rings, and open-fan futures",
        "leadSec": 1.35,
        "bgmRootHz": 49.00,
        "tension": 0.78,
        "segments": [
            {
                "id": "ch06_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Before any widebody turbofan is legally cleared to carry passengers, aviation law under Federal Aviation Regulation 33.94 requires engineers to sacrifice a brand-new engine by detonating a fan blade at maximum takeoff power. "
                    "[[BEAT:naive_fail]] "
                    "Spinning at 2,500 revolutions per minute, the tips of a three-meter fan slice through air faster than the speed of sound—packing a detached fan blade with roughly the kinetic energy of a compact car slamming into concrete at highway speed. "
                    "[[BEAT:mechanism_sim]] "
                    "In certification tests proven on engines like the Rolls-Royce Trent 900 in 2004 and the GE9X before its 2026 commercial push, technicians wire an explosive charge into the outermost blade root groove, spool to 100 percent redline, and fire—hurling the loose blade straight into an armored containment case."
                ),
            },
            {
                "id": "ch06_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "[[BEAT:human_analogy]] "
                    "Within ten milliseconds, either a ribbed titanium barrel or a braided carbon-and-aramid composite ring flexes like a bulletproof catcher's mitt, swallowing razor-sharp debris inside the nacelle so not a single fragment can ever pierce the passenger cabin or fuel tanks. "
                    "[[BEAT:stakes]] "
                    "Even after that catastrophic imbalance, the ruined engine must survive 15 full seconds without catching fire or ripping off its wing mounts—and those same lightweight composites and ceramic cores are now powering geared and open-fan demonstrator engines targeting another 20 percent drop in fuel burn through 2030. "
                    "[[BEAT:bridge]] "
                    "From one unbroken crystal grown at four millimeters a minute to a half-millimeter shield of cool air inside a 1,700-degree fire, the modern jet engine is engineering at the edge of physics—only on Blueprint Earth."
                ),
            },
        ],
    },
]

TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "300°C Above Melting — How Jet Engine Blades Don't Liquefy",
        "bgmRootHz": 49.00,
        "tension": 0.76,
        "text": (
            "[[BEAT:paradox]] "
            "Inside a modern jet engine, fire burns at 1,700 degrees Celsius—300 degrees hotter than the melting point of the metal blades spinning inside it. "
            "[[BEAT:naive_fail]] "
            "Ordinary steel melts in seconds while each palm-sized blade pulls 18 metric tons of centrifugal force—like hanging a loaded city bus from a butter knife in a blast furnace. "
            "[[BEAT:mechanism_sim]] "
            "So engineers grow each blade through a corkscrew mold as one single unbroken nickel crystal with zero weak grain boundaries. "
            "[[BEAT:human_analogy]] "
            "Then they blast 600-degree compressor air out of 400 laser-drilled micro-holes, wrapping the metal in a half-millimeter air blanket. "
            "[[BEAT:stakes]] "
            "Finished with a 200-micron columnar ceramic shield, the alloy stays solid at 1,100 degrees. "
            "[[BEAT:bridge]] "
            "See the complete jet-turbine physics breakdown on Blueprint Earth."
        ),
    },
    {
        "id": "teaser2",
        "title": "Why Engineers Blow Up a 40-Million-Dollar Jet Engine on Purpose",
        "bgmRootHz": 51.91,
        "tension": 0.78,
        "text": (
            "[[BEAT:paradox]] "
            "Before a new airliner engine can carry passengers, aviation law forces engineers to blow up a fan blade at maximum takeoff power. "
            "[[BEAT:naive_fail]] "
            "At 2,500 revolutions per minute, a three-meter fan tip breaks the sound barrier—giving a snapped blade the impact energy of a car hitting a wall at highway speed. "
            "[[BEAT:mechanism_sim]] "
            "Technicians wire explosives into the blade root, spool the 60-to-1 pressure core to redline, and detonate it live. "
            "[[BEAT:human_analogy]] "
            "Inside ten milliseconds, a braided composite or ribbed titanium containment ring flexes like a bulletproof catcher's mitt, trapping every shard inside the casing. "
            "[[BEAT:stakes]] "
            "The violently shaking engine must endure 15 seconds with zero fire and zero mount failure. "
            "[[BEAT:bridge]] "
            "Explore the full single-crystal and containment blueprint on Blueprint Earth."
        ),
    },
]

# Strictly clean spoken-to-display normalization (ZERO currency shorthands like $B/$M, ZERO raw Greek mu)
CAPTION_TOKEN_MAP: dict[str, list[str]] = {
    "ge9x": ["GE9X"],
    "cmsx-4": ["CMSX-4"],
    "xwb": ["XWB"],
    "rpm": ["RPM"],
    "11,000-rpm": ["11,000-RPM"],
    "33.94": ["33.94"],
}


def _validate_clean_script_text() -> None:
    """Enforce Ep10 N-1 lessons: ZERO raw Greek mu and ZERO $B/$M shorthand in narration text."""
    for ch in CHAPTERS:
        for seg in ch["segments"]:
            txt = seg["text"]
            assert "μ" not in txt and "µ" not in txt, f"Raw Greek mu forbidden in {seg['id']}"
            assert not re.search(r"\$\d*[BMK]\b", txt), f"Currency shorthand forbidden in {seg['id']}"
    for ts in TEASERS:
        txt = ts["text"]
        assert "μ" not in txt and "µ" not in txt, f"Raw Greek mu forbidden in {ts['id']}"
        assert not re.search(r"\$\d*[BMK]\b", txt), f"Currency shorthand forbidden in {ts['id']}"


def _format_caption_words(words: list[dict[str, Any]]) -> list[dict[str, Any]]:
    expanded: list[dict[str, Any]] = []
    for item in words:
        raw = str(item["word"])
        if "—" in raw and len(raw) > 1:
            parts = [p for p in raw.split("—") if p]
            t0 = float(item["startSec"])
            t1 = float(item["endSec"])
            step = (t1 - t0) / max(1, len(parts))
            for idx, p in enumerate(parts):
                expanded.append(
                    {
                        "word": p,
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
                print(f"[ep11] cached {seg['id']} ({info['durationSec']}s, {info['account']})", flush=True)
            else:
                print(f"[ep11] synthesizing {seg['id']}...", flush=True)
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
                print(f"[ep11] done {seg['id']} ({info['durationSec']}s, {info['engine']}, {info['account']})", flush=True)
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
            seed=1100 + int(ch["num"]),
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
                "narrationFile": f"audio/ep11/{ch_id}_narration.mp3",
                "bgmFile": f"audio/ep11/{ch_id}_bgm.mp3",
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
            print(f"[ep11] cached {tid} ({info['durationSec']}s, {info['account']})", flush=True)
        else:
            print(f"[ep11] synthesizing {tid}...", flush=True)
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
            print(f"[ep11] done {tid} ({info['durationSec']}s, {info['engine']}, {info['account']})", flush=True)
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
            seed=1190 if tid == "teaser1" else 1191,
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
            "narrationFile": f"audio/ep11/{tid}_narration.mp3",
            "bgmFile": f"audio/ep11/{tid}_bgm.mp3",
            "durationSec": dur,
            "durationFrames": frames,
            "engine": info["engine"],
            "account": info["account"],
            "beats": ts_beats,
            "words": _format_caption_words(info["words"]),
        }

    total_master_frames = sum(c["durationFrames"] for c in chapter_records)
    timeline = {
        "episodeCode": "EP11",
        "pipelineVersion": "v7.5",
        "openingArchetype": "TelemetryCountdownHook",
        "title": "How Jet Engine Blades Survive 1,700°C — Hotter Than Melting Metal",
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
    }
    (DATA_DIR / "ep11_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['displayTitle']}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP11",
        "pipelineVersion": "v7.5",
        "openingArchetype": "TelemetryCountdownHook",
        "primaryTitle": "How Jet Engine Blades Survive 1,700°C — Hotter Than Melting Metal",
        "abTitles": [
            "300°C Above Melting: The Insane Single-Crystal Physics Inside Modern Jet Engines",
            "How One Palm-Sized Turbine Blade Holds 18 Tons Inside a 1,700°C Blast Furnace",
        ],
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "Inside a modern high-bypass airliner turbofan like the GE9X or Rolls-Royce Trent XWB, combustion gas blasts past the high-pressure turbine at 1,700°C—"
            "more than 300°C hotter than the melting point of the nickel superalloy blades spinning directly inside that fire, while every blade pulls 15 to 18 metric tons of centrifugal force.\n\n"
            "In this Blueprint Earth v7.5 propulsion and metallurgy documentary, we animate every layer of physics keeping modern jet engines solid at 35,000 feet: "
            "why Brayton thermodynamics and 60:1 overall pressure ratios force hotter cores driving colossal 3.4-meter 10:1 bypass carbon fans, "
            "how Bridgman vacuum casting and a corkscrew spiral grain selector grow CMSX-4 nickel-rhenium superalloy blades as one unbroken [001] single crystal with zero grain boundaries and 70% gamma-prime cubic precipitates, "
            "how 600°C compressor bleed air races through hollow serpentine mazes and erupts from 300 to 400 laser-drilled 0.3-millimeter film-cooling micro-holes to wrap the blade in an invisible half-millimeter air blanket, "
            "how electron-beam vapor-deposited 200-micron columnar YSZ ceramic coatings and 1,300°C silicon-carbide ceramic matrix composites slash thermal load, "
            "and why FAA FAR 33.94 forces manufacturers to blow a fan blade off with explosives at 100% redline inside a braided composite or ribbed titanium containment case.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #JetEngine #AerospaceEngineering #SingleCrystal #GE9X #MaterialsScience"
        ),
        "youtubeTags": [
            "how jet engine blades survive 1700 C",
            "single crystal turbine blade CMSX-4",
            "jet engine film cooling holes explained",
            "GE9X 60 to 1 pressure ratio bypass",
            "thermal barrier coating YSZ ceramic",
            "FAR 33.94 fan blade off containment test",
            "ceramic matrix composites jet engine",
            "why jet engines dont melt",
            "Blueprint Earth",
            "aerospace engineering documentary",
        ],
        "facebookLongCaption": (
            "1,700°C combustion gas—300°C HOTTER than the nickel superalloy's own melting point—while every palm-sized blade holds 18 metric tons of centrifugal force at 11,000 RPM. "
            "Inside single-crystal spiral casting, 400 laser-drilled air-blanket micro-holes, 200-micron columnar ceramic armor, and the explosive FAR 33.94 blade-off test on Blueprint Earth! "
            "#BlueprintEarth #JetEngine #AerospaceEngineering #Metallurgy #ExtremeEngineering"
        ),
        "facebookReelsCaption1": (
            "300°C ABOVE MELTING—HOW JET BLADES STAY SOLID! Every high-pressure turbine blade pulls 18 tons inside a 1,700°C inferno—saved by growing one unbroken nickel crystal, 400 laser air jets, and a 200-micron ceramic shield on Blueprint Earth. "
            "#BlueprintEarth #JetEngine #Engineering"
        ),
        "facebookReelsCaption2": (
            "WHY ENGINEERS BLOW UP A 40-MILLION-DOLLAR JET ENGINE ON PURPOSE! Under FAR 33.94, an explosive charge severs a supersonic fan blade at redline—caught inside 10 milliseconds by an armored composite containment ring on Blueprint Earth. "
            "#BlueprintEarth #Aviation #AerospaceEngineering"
        ),
    }
    (FINAL_DIR / "Ep11_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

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
