"""Blueprint Earth Ep12 — v8 True Documentary Pacing Script, 8-Key Gemini TTS Audio (256kbps MP3), Sub-Beat Alignment, Multi-Section BGM & Metadata Generator.

Topic: "How 2-Kilometer Suspension Bridges Don't Snap in Hurricanes — The Physics of Impossible Spans"
Pipeline: v8 True Documentary Pacing & Visual Storytelling (Inheriting 100% of Ep11 N-1 Lessons)
  - Opening Archetype: SplitCompareReveal (1940 Tacoma Narrows 68 km/h Collapse vs 2022 1915 Canakkale 300 km/h Twin-Box Span).
  - STRICTLY 14 Gemini TTS calls total (2 continuous segments x 6 chapters = 12 + 1 tight segment x 2 teasers = 2).
  - Varied chapter rhythm (4-5 macro beats/ch -> auto-sliced into 3.5-5.0s v8 subBeats[] for non-stop cinema velocity).
  - Dramatic [[PAUSE:0.8]] breath anchors stripped before TTS synthesis and logged into timeline metadata.
  - Multi-section v8 ambient BGM with beat_boundaries_sec (intro -> build -> 54-62% pre-climax breath -> climax surge -> outro).
  - Teasers tightly calibrated to ~105-112 spoken words -> 50-56s Reels/Shorts completion sweet spot.
  - ZERO raw Greek mu AND ZERO currency shorthands ($B / $M) in narration/subtitles; 4-digit years written as digits.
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

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep12"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep12_segments"
WAV_WORK_DIR = ROOT_DIR / "out" / "ep12_wav"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative, gripping American documentary narrator like Neo, Fern, and Real Engineering. "
    "Crisp conversational rhythm with dramatic micro-pauses before big numbers, clear vocal contrast "
    "between historical disaster tension and modern structural engineering breakthroughs."
)

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "THE 68 KM/H KILLER",
        "displayTitle": "The 68 km/h Killer",
        "subtitle": "Tacoma Narrows 1940 negative aerodynamic damping vs 1915 Canakkale 300 km/h stability",
        "leadSec": 0.35,
        "bgmRootHz": 55.00,
        "tension": 0.72,
        "segments": [
            {
                "id": "ch01_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.50,
                "text": (
                    "[[BEAT:paradox]] "
                    "On November 7, 1940, an ordinary 68-kilometer-per-hour autumn breeze tore America's newest suspension bridge into twisted scrap metal above Washington State. "
                    "[[PAUSE:0.75]] "
                    "Fast-forward to 2022: Turkey's 1915 Canakkale Bridge hangs two thousand twenty-three meters across open ocean without a single pillar in between—and shrugs off 300-kilometer-per-hour typhoon gusts without trembling. "
                    "[[BEAT:montage]] "
                    "Almost every high-school physics textbook blames Tacoma's collapse on simple wind resonance—as if gusts timed themselves like someone pushing a playground swing. "
                    "That story is dead wrong. On that clear November morning, the wind blew completely steady. Yet the two-lane steel roadway bucked violently and twisted thirty-five degrees until vertical hanger cables snapped like guitar strings."
                ),
            },
            {
                "id": "ch01_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.75,
                "text": (
                    "[[BEAT:mechanism_sim]] "
                    "The real killer was a terrifying self-feeding trap called aeroelastic flutter—or negative aerodynamic damping. "
                    "Tacoma's designers boxed both sides of the road with solid 2.4-meter steel plates to save money. As steady wind hit that flat vertical wall, vortices spun off the edge and pushed the deck upward. "
                    "[[BEAT:stakes]] "
                    "The moment the bridge tilted by even two degrees, it caught wind like an airplane wing—extracting fresh energy from the breeze on every single oscillation until steel and concrete simply ripped apart. "
                    "[[BEAT:bridge]] "
                    "How do modern engineers stretch a highway past two full kilometers of open sea without turning it into a giant vibrating sail? Let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "300,000 KILOMETERS OF WIRE",
        "displayTitle": "300,000 Kilometers of Wire",
        "subtitle": "36,830 galvanized 5-millimeter strands, 1,960 MPa cold-drawn steel, and dry-air armor",
        "leadSec": 1.25,
        "bgmRootHz": 49.00,
        "tension": 0.65,
        "segments": [
            {
                "id": "ch02_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.50,
                "text": (
                    "[[BEAT:tour]] "
                    "Before wind even enters the equation, a two-kilometer suspension bridge faces a brutal enemy: its own staggering weight. "
                    "Look up at the twin main cables draped across Japan's Akashi Kaikyo Bridge. Each gleaming steel cylinder measures 1.12 meters wide—thicker than a cafe table—suspending nearly 200,000 metric tons of steel highway in mid-air. "
                    "[[BEAT:naive_fail]] "
                    "So why not forge two gigantic solid steel bars and stretch them between the towers? Because a solid one-meter steel rod cannot flex over tower saddles without cracking, and one microscopic rust pit would slice cleanly across the entire rod in a catastrophic brittle snap."
                ),
            },
            {
                "id": "ch02_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.75,
                "text": (
                    "[[BEAT:metaphor]] "
                    "Instead, engineers spin every main cable from 36,830 individual five-millimeter galvanized steel wires bundled tightly together. "
                    "[[PAUSE:0.8]] "
                    "Laid end to end, the wire inside Akashi Kaikyo alone stretches 300,000 kilometers—enough steel thread to wrap around Planet Earth seven and a half times. "
                    "[[BEAT:mechanism_sim]] "
                    "Drawing molten steel down to pencil-lead thickness aligns its metallic crystal grains, pushing tensile strength to an astonishing 1,960 megapascals—nearly five times stronger than structural building steel. "
                    "Then engineers wrap the finished bundle in an airtight neoprene jacket and continuously pump bone-dry air below 40 percent humidity straight through the cable's heart, starving internal corrosion for over a century."
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "SLICING A 300 KM/H TYPHOON",
        "displayTitle": "Slicing a 300 km/h Typhoon",
        "subtitle": "From 14-meter trusses and 1966 airfoil boxes to the 9-meter slotted twin-box deck",
        "leadSec": 1.25,
        "bgmRootHz": 58.27,
        "tension": 0.74,
        "segments": [
            {
                "id": "ch03_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.50,
                "text": (
                    "[[BEAT:montage]] "
                    "Ultra-strong cables defeat gravity, but hurricanes attack sideways and upward. For fifty years after Tacoma, engineers survived wind by hanging deep, heavy open-lattice steel trusses beneath the road—like Akashi Kaikyo's 14-meter-deep skeleton that lets typhoon winds whistle harmlessly through. "
                    "[[BEAT:tour]] "
                    "In 1966, British engineers on the Severn Bridge tried a radical shortcut: ditching heavy trusses altogether and shaping the hollow steel roadway like an inverted aircraft wing. "
                    "Air sliced smoothly across the tapered nose cones, slashing drag by two-thirds. Yet as spans pushed past two full kilometers, even a single streamlined wing began developing dangerous torsional flutter."
                ),
            },
            {
                "id": "ch03_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.75,
                "text": (
                    "[[BEAT:mechanism_sim]] "
                    "The breakthrough on Turkey's 1915 Canakkale Bridge looks deceptively simple: engineers sliced the entire highway right down the center line. "
                    "[[PAUSE:0.8]] "
                    "Two razor-thin aerodynamic steel boxes sit separated by an open nine-meter central air gap linked by crossbeams. Whenever a hurricane hits from the side, high pressure trapped beneath the roadway shoots straight up through that nine-meter slot—instantly equalizing upper and lower air pressure before twisting lift can ever build. "
                    "[[BEAT:bridge]] "
                    "In boundary-layer wind tunnel tests, that single empty gap pushed critical flutter speed beyond 300 kilometers per hour—nearly four and a half times Tacoma's fatal wind."
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "ANCHORING 120,000 TONS OF PULL",
        "displayTitle": "Anchoring 120,000 Tons of Pull",
        "subtitle": "Dardanelles 2,023m geometry, 350,000-ton gravity anchorages, and 10 cm Earth curvature",
        "leadSec": 1.25,
        "bgmRootHz": 51.91,
        "tension": 0.69,
        "segments": [
            {
                "id": "ch04_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.50,
                "text": (
                    "[[BEAT:map_mechanism]] "
                    "Cross Turkey's historic Dardanelles Strait linking Europe and Asia, and the 1915 Canakkale Bridge reveals a hidden geometric trap. "
                    "Every truck rolling across the two-kilometer deck pulls downward on vertical hangers—which the curving catenary cables instantly amplify into colossal horizontal tension racing toward both shores. "
                    "[[BEAT:metaphor]] "
                    "At each shoreline, those twin steel cables yank inward with roughly 120,000 metric tons of nonstop horizontal force—the equivalent of six hundred fully loaded Boeing 747 jumbo jets pulling sideways at full throttle twenty-four hours a day."
                ),
            },
            {
                "id": "ch04_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.75,
                "text": (
                    "[[BEAT:hardware]] "
                    "No ordinary bolt could survive that pull. So engineers pour colossal 350,000-ton concrete gravity anchorages buried deep into coastal bedrock. "
                    "Inside an inspection chamber, the main cable hits a cast-steel splay saddle and fans open like a broom into hundreds of individual tensioned strands anchored to massive steel eyebars—relying on sheer dead mass so the earth itself refuses to slide. "
                    "[[BEAT:curvature]] "
                    "And look at the 318-meter red steel towers standing at both ends of the main span. Both pylons are built dead vertical to local gravity—yet because Planet Earth curves beneath the strait, their tops sit ten full centimeters farther apart than their bases."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "WHEN AN EARTHQUAKE STRETCHED THE BRIDGE",
        "displayTitle": "When an Earthquake Stretched the Bridge",
        "subtitle": "1995 Kobe 1-meter fault shift, 60-meter seabed caissons, 20 tower TMDs, and 1.5m thermal breathing",
        "leadSec": 1.25,
        "bgmRootHz": 46.25,
        "tension": 0.78,
        "segments": [
            {
                "id": "ch05_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.50,
                "text": (
                    "[[BEAT:montage]] "
                    "The world's widest ocean straits rarely sit on quiet ground—they sit directly on violent tectonic plate boundaries. "
                    "At 5:46 a.m. on January 17, 1995, a devastating Magnitude 6.9 earthquake tore open beneath Kobe, Japan—its epicenter sitting squarely under the half-finished Akashi Kaikyo Bridge. "
                    "[[BEAT:metaphor]] "
                    "A deep seabed fault ruptured right between the two giant main piers. In less than twenty seconds, solid bedrock beneath the south tower shifted permanently sideways—stretching the planned 1,990-meter main span by one full meter overnight into 1,991 meters."
                ),
            },
            {
                "id": "ch05_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.75,
                "text": (
                    "[[BEAT:mechanism_sim]] "
                    "Miraculously, both 283-meter steel towers survived without a single structural crack. Engineers had floated hollow 80-meter-wide steel caissons into the strait, sunk them 60 meters onto granite bedrock with washout-proof underwater concrete, and bolted twenty massive tuned mass dampers inside each tower leg to swing opposite incoming shockwaves. "
                    "[[BEAT:tour]] "
                    "Engineers simply redesigned the unbuilt deck panels one meter longer and kept building. "
                    "[[BEAT:thermal]] "
                    "Even on a calm sunny afternoon, a two-kilometer steel bridge never stands frozen—between winter chills and summer heat, the roadway expands and shrinks by more than 1.5 meters, gliding smoothly across colossal interlocking steel finger joints."
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "THE 3-KILOMETER LIMIT",
        "displayTitle": "The 3-Kilometer Limit",
        "subtitle": "Strait of Messina 3,300m triple-box frontier, the 80% cable self-weight wall, and carbon fiber",
        "leadSec": 1.25,
        "bgmRootHz": 61.74,
        "tension": 0.73,
        "segments": [
            {
                "id": "ch06_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.50,
                "text": (
                    "[[BEAT:montage]] "
                    "Turkey's 1915 Canakkale Bridge conquered the two-kilometer frontier. Yet Italy's ambitious Strait of Messina crossing aims to smash that record by more than sixty percent—a single 3,300-meter leap linking Sicily to mainland Europe over one of the windiest seismic channels on Earth. "
                    "[[BEAT:mechanism_sim]] "
                    "At three kilometers, steel crashes head-first into a cruel self-weight wall. Over eighty percent of every main cable's tensile capacity goes solely toward holding up its own dead weight—leaving a razor-thin margin for trains and cars. "
                    "To cross Messina safely, engineers designed a 60-meter-wide triple-box vented deck suspended from colossal 1.26-meter cables spun from 1,960-megapascal steel."
                ),
            },
            {
                "id": "ch06_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "[[BEAT:tour]] "
                    "Push past five kilometers and even the strongest steel wire on Earth snaps under gravity alone before carrying a single bicycle. "
                    "The only path across wider straits belongs to ultra-light carbon-fiber composite cables—weighing one-fifth as much as steel—wired with fiber-optic acoustic ears that detect the ping of one snapped wire inside 40,000 strands from kilometers away. "
                    "[[BEAT:finale]] "
                    "From a highway window, a megabridge looks like frozen geometry resting calmly over water—yet every single second it stands is an active triumph of aerodynamics, pure tension, and Earth's own curvature."
                ),
            },
        ],
    },
]

TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "Why a 68 km/h Breeze Destroyed Tacoma — While a 2km Bridge Shrugs Off 300 km/h Typhoons",
        "bgmRootHz": 55.00,
        "tension": 0.78,
        "text": (
            "[[BEAT:hook]] "
            "In 1940, a gentle 68-kilometer-per-hour breeze ripped the Tacoma Narrows Bridge to pieces—yet Turkey's 2,023-meter 1915 Canakkale Bridge shrugs off 300-kilometer-per-hour typhoons without trembling. "
            "[[BEAT:mechanism]] "
            "Textbooks blame simple resonance, but the real killer was negative aerodynamic damping: Tacoma's solid flat steel walls trapped wind underneath, pumping fresh lift into every twist until steel snapped. "
            "[[BEAT:breakthrough]] "
            "Modern engineers solved it by slicing the entire highway down the middle—leaving a nine-meter central air slot that vents storm pressure straight through the deck. "
            "[[BEAT:cta]] "
            "Held up by 300,000 kilometers of steel wire—watch the full blueprint on Blueprint Earth."
        ),
    },
    {
        "id": "teaser2",
        "title": "The 1995 Earthquake That Stretched the World's Longest Bridge by 1 Full Meter Mid-Construction",
        "bgmRootHz": 49.00,
        "tension": 0.80,
        "text": (
            "[[BEAT:hook]] "
            "At 5:46 a.m. in 1995, a Magnitude 6.9 earthquake ruptured directly beneath Japan's half-built Akashi Kaikyo Bridge—ripping its two main seabed towers one full meter farther apart overnight. "
            "[[BEAT:survival]] "
            "Yet both 283-meter steel pylons stood without a single crack, anchored 60 meters underwater on hollow caissons and stabilized by twenty internal tuned mass dampers. "
            "[[BEAT:curvature]] "
            "Even wilder: modern two-kilometer bridge towers stand dead vertical to gravity—yet Earth's curvature tilts their tops ten centimeters farther apart than their bases. "
            "[[BEAT:cta]] "
            "See how megabridges defeat hurricanes, quakes, and gravity—full episode live on Blueprint Earth."
        ),
    },
]


def _validate_clean_script_text() -> None:
    """Enforce Ep08-Ep11 N-1 script hygiene invariants: 0 Greek mu, 0 $B/$M shorthands."""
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


def _remap_pauses_to_frames(raw_text: str, seg_words: list[dict[str, Any]], seg_start_sec: float) -> list[dict[str, Any]]:
    """Map [[PAUSE:sec]] dramatic breath anchors to chapter-local frames."""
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
        lead_sec = float(ch.get("leadSec", 1.25))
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
                print(f"[ep12] cached {seg['id']} ({info['durationSec']}s, {info['account']})", flush=True)
            else:
                print(f"[ep12] synthesizing {seg['id']}...", flush=True)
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
                print(f"[ep12] done {seg['id']} ({info['durationSec']}s, {info['engine']}, {info['account']})", flush=True)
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
            target_sub_frames=120,
        )

        # v8 Multi-Section Dynamic BGM with exact beat_boundaries_sec + pre-climax breath dip!
        beat_boundaries_sec = [round(b["startFrame"] / float(FPS), 3) for b in ch_beats[1:]]
        ch_bgm_wav = WAV_WORK_DIR / f"{ch_id}_bgm.wav"
        build_chapter_ambient_bgm(
            dst_wav=ch_bgm_wav,
            duration_sec=ch_dur_sec + 0.6,
            root_hz=float(ch["bgmRootHz"]),
            seed=1200 + int(ch["num"]),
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
                "narrationFile": f"audio/ep12/{ch_id}_narration.mp3",
                "bgmFile": f"audio/ep12/{ch_id}_bgm.mp3",
                "durationSec": ch_dur_sec,
                "durationFrames": ch_frames,
                "masterStartSec": round(master_cursor_sec, 3),
                "masterStartFrame": int(round(master_cursor_sec * FPS)),
                "segments": seg_timings,
                "pauses": pause_anchors,
                "beats": ch_beats,
                "words": _format_caption_words(words_local),
            }
        )
        master_cursor_sec += ch_dur_sec

    # Synthesize 2 Native 9:16 Teasers with exact [[BEAT:...]] alignment + v8 dynamic BGM
    teaser_records: dict[str, Any] = {}
    for ts in TEASERS:
        tid = ts["id"]
        t_wav = WAV_WORK_DIR / f"{tid}_narration.wav"
        t_json = SEG_CACHE_DIR / f"{tid}.json"
        if t_wav.exists() and t_json.exists():
            info = json.loads(t_json.read_text(encoding="utf-8"))
            print(f"[ep12] cached {tid} ({info['durationSec']}s, {info['account']})", flush=True)
        else:
            print(f"[ep12] synthesizing {tid}...", flush=True)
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
            print(f"[ep12] done {tid} ({info['durationSec']}s, {info['engine']}, {info['account']})", flush=True)
            time.sleep(0.35)

        dur = round(float(info["durationSec"]) + 0.85, 3)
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

        ts_boundaries_sec = [round(b["startFrame"] / float(FPS), 3) for b in ts_beats[1:]]
        t_bgm_wav = WAV_WORK_DIR / f"{tid}_bgm.wav"
        build_chapter_ambient_bgm(
            dst_wav=t_bgm_wav,
            duration_sec=dur + 0.6,
            root_hz=float(ts["bgmRootHz"]),
            seed=1290 if tid == "teaser1" else 1291,
            tension=float(ts["tension"]),
            beat_boundaries_sec=ts_boundaries_sec,
        )
        t_bgm_mp3 = AUDIO_DIR / f"{tid}_bgm.mp3"
        encode_wav_to_mp3(t_bgm_wav, t_bgm_mp3, bitrate="256k")

        teaser_records[tid] = {
            "id": tid,
            "title": ts["title"],
            "narrationFile": f"audio/ep12/{tid}_narration.mp3",
            "bgmFile": f"audio/ep12/{tid}_bgm.mp3",
            "durationSec": dur,
            "durationFrames": frames,
            "engine": info["engine"],
            "account": info["account"],
            "beats": ts_beats,
            "words": _format_caption_words(info["words"]),
        }

    total_master_frames = sum(c["durationFrames"] for c in chapter_records)
    timeline = {
        "episodeCode": "EP12",
        "pipelineVersion": "v8",
        "openingArchetype": "SplitCompareReveal",
        "title": "How 2-Kilometer Suspension Bridges Don't Snap in Hurricanes — The Physics of Impossible Spans",
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
    }
    (DATA_DIR / "ep12_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['displayTitle']}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP12",
        "pipelineVersion": "v8",
        "openingArchetype": "SplitCompareReveal",
        "primaryTitle": "How 2-Kilometer Suspension Bridges Don't Snap in Hurricanes",
        "abTitles": [
            "Why a 68 km/h Breeze Destroyed Tacoma — While a 2km Bridge Shrugs Off 300 km/h Typhoons",
            "The Insane Physics Keeping 2-Kilometer Suspension Bridges From Snapping in Hurricanes",
        ],
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "In 1940, an ordinary 68 km/h breeze tore the Tacoma Narrows Bridge into twisted steel—yet Turkey's 2,023-meter 1915 Çanakkale Bridge spans over two kilometers of open ocean and shrugs off 300 km/h typhoon gusts.\n\n"
            "In this Blueprint Earth v8 structural engineering documentary, we break down every hidden law of physics holding two-kilometer suspension megabridges together: "
            "why Tacoma Narrows collapsed from self-feeding aeroelastic flutter (negative aerodynamic damping) rather than textbook forced resonance, "
            "how 36,830 cold-drawn 5-millimeter wires inside Akashi Kaikyo's 1.12-meter main cables stretch 300,000 kilometers (7.5 times around Earth) protected by pressurized dry air below 40% humidity, "
            "why splitting the 1915 Çanakkale highway down the middle with a 9-meter central air slot kills aerodynamic lift past 300 km/h, "
            "how 350,000-ton concrete gravity anchorages resist 120,000 metric tons of horizontal pull (600 jumbo jets) while Earth's curvature tilts 318-meter towers 10 centimeters farther apart at their tops, "
            "how Akashi Kaikyo survived the 1995 Magnitude 6.9 Kobe earthquake even after the seabed shifted one full meter overnight, "
            "and why Italy's 3,300-meter Strait of Messina crossing pushes steel straight against its 80% self-weight limit.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #SuspensionBridge #CivilEngineering #1915Canakkale #AkashiKaikyo #AeroelasticFlutter"
        ),
        "youtubeTags": [
            "how suspension bridges survive hurricanes",
            "1915 Canakkale Bridge engineering explained",
            "Tacoma Narrows collapse aeroelastic flutter",
            "Akashi Kaikyo Bridge 1995 Kobe earthquake",
            "twin box girder bridge wind tunnel",
            "suspension bridge main cable 300000 km wire",
            "Earth curvature bridge towers 10 cm",
            "Strait of Messina 3300 meter bridge physics",
            "Blueprint Earth",
            "structural engineering documentary",
        ],
        "facebookLongCaption": (
            "In 1940, a gentle 68 km/h breeze ripped Tacoma Narrows apart—yet the 2,023-meter 1915 Çanakkale Bridge shrugs off 300 km/h typhoons! "
            "Inside the 9-meter wind-killing highway slot, 300,000 km of steel wire (7.5x around Earth), 10 cm of planetary curvature between the towers, and the 1995 Kobe earthquake that stretched Akashi Kaikyo by 1 full meter overnight on Blueprint Earth! "
            "#BlueprintEarth #SuspensionBridge #CivilEngineering #ExtremeEngineering"
        ),
        "facebookReelsCaption1": (
            "68 KM/H BREEZE VS 300 KM/H TYPHOON! Why Tacoma Narrows tore itself apart from aeroelastic flutter—and how slicing a 9-meter air gap straight down the middle of a 2km highway kills hurricane lift on Blueprint Earth. "
            "#BlueprintEarth #CivilEngineering #Bridges"
        ),
        "facebookReelsCaption2": (
            "THE EARTHQUAKE THAT STRETCHED A BRIDGE BY 1 FULL METER! In 1995, a Magnitude 6.9 quake shifted Akashi Kaikyo's seabed piers mid-construction—and its 283m towers survived without a crack. Plus why Earth's curvature tilts 2km bridge towers 10 cm apart on Blueprint Earth! "
            "#BlueprintEarth #Engineering #Earthquake"
        ),
    }
    (FINAL_DIR / "Ep12_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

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
                "engine": tr["engine"],
                "account": tr["account"],
            }
            for tid, tr in teaser_records.items()
        },
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
