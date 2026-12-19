"""Blueprint Earth Ep02 — Script, 8-Key Gemini 3.8 TTS Audio (Compact 256kbps MP3), Timestamps, BGM & Metadata.

Topic: "How the Panama Canal Lifts 100,000-Ton Ships Over Mountains Without Pumps"
Target Runtime: ~8.5 - 10.5 minutes (6 Chapters, 16:9 Master) + 2 Native 9:16 Teasers (~42-49s each).
Compact Git Audio Rule (v5):
  - Raw 48kHz PCM WAV segments and assembled WAVs live strictly inside ignored `out/ep02_segments/`.
  - Final production narration and BGM tracks are encoded to 256kbps `.mp3` inside `public/audio/ep02/`.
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
    concat_wavs_with_gaps,
    encode_wav_to_mp3,
    synthesize_segment,
)
from sound_design_engine import build_chapter_ambient_bgm, build_shared_sfx_library

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep02"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep02_segments"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative American documentary narrator like Neo and Real Engineering. "
    "Clear, measured, engaging investigative cadence with natural emphasis on numbers and engineering contrasts."
)
ARCHIVAL_STYLE = (
    "Calm, seasoned maritime canal hydrologist and lock operations veteran speaking on a recorded archival field interview."
)

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "THE WATER BRIDGE OVER MOUNTAINS",
        "subtitle": "Why zero electric pumps lift 100,000-ton ships 26 meters uphill",
        "bgmRootHz": 55.0,
        "tension": 0.48,
        "segments": [
            {
                "id": "ch01_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.55,
                "text": (
                    "Picture the Panama Canal in your mind right now. "
                    "Most people imagine a giant flat trench sliced straight through the jungle, letting Atlantic and Pacific waters rush together at sea level. "
                    "Or they assume colossal diesel and electric pumping stations force ships uphill. "
                    "Both assumptions are completely wrong. "
                    "Every single day, steel container ships weighing more than one hundred thousand tons climb twenty-six meters above sea level, "
                    "cross right over Panama's mountain spine, and descend back to the opposite ocean without a single pump lifting them."
                ),
            },
            {
                "id": "ch01_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "Instead of digging down to the sea, engineers turned nature itself into a hydraulic elevator. "
                    "They dammed a violent tropical river to flood an entire rainforest valley, creating Gatun Lake high in the hills. "
                    "From that elevated reservoir, pure gravity drains rainwater down through concrete chambers in three giant liquid steps, "
                    "floating megaships as effortlessly as bath toys. "
                    "How did humanity build a gravity-powered water bridge across a continent, and why is a changing climate now threatening its very heartbeat? "
                    "Let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "THE 82-KILOMETER SHORTCUT",
        "subtitle": "How Panama's mountains defeated France and forged Gatun Lake",
        "bgmRootHz": 58.27,
        "tension": 0.54,
        "segments": [
            {
                "id": "ch02_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.55,
                "text": (
                    "Before nineteen fourteen, sailing cargo from New York to San Francisco meant a punishing twenty-one-thousand-kilometer voyage around the stormy cliffs of Cape Horn at the bottom of South America. "
                    "Cutting across the narrow eighty-two-kilometer Isthmus of Panama promised to erase thirteen thousand kilometers from global trade. "
                    "Flush with triumph after completing Egypt's flat, sandy Suez Canal, French diplomat Ferdinand de Lesseps launched a sea-level excavation across Panama in eighteen eighty-one. "
                    "It turned into one of history's most catastrophic engineering disasters."
                ),
            },
            {
                "id": "ch02_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "Panama was not dry desert sand. "
                    "Relentless monsoon rains turned volcanic clay along the Continental Divide into liquid landslides that buried steam shovels overnight, while mosquito-borne yellow fever and malaria claimed more than twenty thousand lives. "
                    "When the United States took over in nineteen oh four, chief engineers John Stevens and George Goethals tore up the sea-level plan. "
                    "Instead of fighting the raging Chagres River, they erected the massive earthen Gatun Dam to trap it, blasted two hundred million cubic meters of rock from Culebra Cut, and built locks to climb over the mountains."
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "GRAVITY HYDRAULICS",
        "subtitle": "Subway-sized culverts, 200 million liters, and hollow steel miter gates",
        "bgmRootHz": 51.91,
        "tension": 0.60,
        "segments": [
            {
                "id": "ch03_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.55,
                "text": (
                    "Step inside the concrete anatomy of a Panama Canal lock, and the genius of pure gravity becomes breathtakingly simple. "
                    "Gatun Lake sits twenty-six meters above both oceans, storing immense gravitational potential energy right at the summit. "
                    "Hidden inside the eighteen-meter-thick concrete lock walls run twin main culverts five and a half meters wide, large enough to drive a full-size subway train through. "
                    "When a ship sails into the lower chamber and the downstream gates seal shut, operators lift colossal rising-stem steel valves."
                ),
            },
            {
                "id": "ch03_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "Instantly, lake water plunges down the main culverts and erupts upward through dozens of floor ports directly beneath the vessel's keel, lifting the hull smoothly without violent waves. "
                    "In just eight minutes, nearly two hundred million liters fill the chamber, raising a hundred-thousand-ton ship almost nine meters per step across three consecutive tiers. "
                    "Holding back that crushing wall of water are hollow steel miter gates weighing up to seven hundred tons each. "
                    "Engineered with watertight air chambers so they practically float on their hinges, each gate pair meets at a slight upstream angle, turning water pressure itself into an unbreakable arch seal."
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "ELECTRIC MULES & 60 CENTIMETERS",
        "subtitle": "Cogwheel locomotives and a 1914 mechanical safety brain",
        "bgmRootHz": 61.74,
        "tension": 0.58,
        "segments": [
            {
                "id": "ch04_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.55,
                "text": (
                    "Lifting a giant steel hull is only half the battle. Keeping it from smashing into solid concrete is the other. "
                    "The original nineteen fourteen Panamax lock chambers measure exactly thirty-three point five meters wide. "
                    "When a maximum-width cargo vessel glides inside, the captain has just sixty centimeters of clearance on either side, barely the width of a carry-on suitcase. "
                    "To prevent catastrophic collisions against turbulent filling currents, ships in the original lanes do not steer themselves through the chambers."
                ),
            },
            {
                "id": "ch04_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "Instead, up to eight electric cogwheel locomotives known as mules lock onto steel rack tracks beside the canal walls, climbing steep forty-five-degree inclines between lock tiers while tensioning heavy wire cables fore and aft to keep the vessel centered to the centimeter. "
                    "Even more astonishing is the control tower's original electromechanical interlocking board. "
                    "Built from solid brass bars and sliding mechanical rods in nineteen fourteen, it made it physically impossible for an operator to open a lock gate while an upstream culvert valve remained open, forming a zero-software mechanical computer that protected the canal for a full century."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "1914 VS 2016: THE NEOPANAMAX LEAP",
        "subtitle": "4,000-ton rolling gates and tiered gravity water-saving basins",
        "bgmRootHz": 55.0,
        "tension": 0.66,
        "segments": [
            {
                "id": "ch05_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.55,
                "text": (
                    "For a hundred years, global shipbuilding literally bent around Panama's concrete dimensions. "
                    "Then modern mega-container ships grew far too wide for the thirty-three-meter channel. "
                    "In twenty sixteen, after nine years and five point four billion dollars of engineering, Panama unveiled a third lane: the Agua Clara and Cocoli Neopanamax locks. "
                    "These colossal chambers stretch four hundred twenty-seven meters long and fifty-five meters wide, accommodating massive vessels carrying up to fourteen thousand shipping containers."
                ),
            },
            {
                "id": "ch05_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "Compare the nineteen fourteen blueprint against twenty sixteen and almost every core mechanism evolved. "
                    "Rail mules disappeared, replaced by powerful twin-azimuth harbor tugboats fore and aft. "
                    "Swinging miter doors gave way to sixteen monumental rolling steel gates, each taller than a ten-story building and weighing over four thousand tons, gliding horizontally out of reinforced concrete recesses. "
                    "Most ingeniously, every new chamber flanks three stepped concrete water-saving basins. "
                    "As a ship descends, gravity drains sixty percent of the chamber sideways into these terraced reservoirs so the exact same lake water lifts the next vessel, using seven percent less water than the smaller century-old locks."
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "THE RAINWATER ACHILLES HEEL",
        "subtitle": "El Niño drought, ship queues, and engineering the canal's next century",
        "bgmRootHz": 49.00,
        "tension": 0.74,
        "segments": [
            {
                "id": "ch06_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "Yet a gravity-powered machine comes with one extraordinary vulnerability: it runs entirely on rain. "
                    "Even with modern water-saving basins, every ocean-to-ocean crossing flushes nearly two hundred million liters of fresh lake water permanently out to sea, the same reservoir supplying drinking water to more than half of Panama's population. "
                    "For generations, heavy tropical monsoons refilled Gatun Lake without fail. "
                    "Then, in twenty twenty-three, one of the driest El Niño droughts on record struck the watershed."
                ),
            },
            {
                "id": "ch06_s2",
                "speaker": "archival",
                "voice": "Orus",
                "style": ARCHIVAL_STYLE,
                "archivalFilter": True,
                "gapAfter": 0.45,
                "text": (
                    "Watching Gatun Lake drop more than two meters below normal exposed drowned forest stumps unseen for decades. "
                    "To protect the water supply, we had to slash daily ship slots from thirty-eight down to twenty-four while more than a hundred vessels stacked up waiting off both coasts."
                ),
            },
            {
                "id": "ch06_s3",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.90,
                "text": (
                    "Shipping lines paid millions in slot auctions or detoured thousands of kilometers around South America, proving how tightly global supply chains hinge on a single tropical cloudburst. "
                    "Today, Panama's engineers are advancing a multi-billion-dollar Rio Indio dam and reservoir project to store billions of extra liters for future dry decades. "
                    "More than a century after its opening, this quiet gravity staircase still carries roughly five percent of all seaborne trade on planet Earth. "
                    "Subscribe to Blueprint Earth for the next deep dive into the hidden systems running our world."
                ),
            },
        ],
    },
]

TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "How the Panama Canal Lifts 100,000-Ton Ships Without Pumps",
        "bgmRootHz": 55.0,
        "tension": 0.65,
        "text": (
            "Most people think the Panama Canal is just a flat trench cut between two oceans, or that giant electric pumps lift ships uphill. "
            "Neither is true. "
            "Engineers dammed a tropical river to flood an entire valley, creating Gatun Lake twenty-six meters above sea level. "
            "When a hundred-thousand-ton container ship enters a concrete lock, operators open subway-sized culverts buried inside the walls. "
            "Gravity alone pours two hundred million liters of lake water beneath the hull in eight minutes, floating the vessel up three giant steps and right over Panama's mountains. "
            "Hollow seven-hundred-ton steel gates seal the chambers, angled so water pressure actually jams them tighter. "
            "Watch the full engineering blueprint on Blueprint Earth."
        ),
    },
    {
        "id": "teaser2",
        "title": "The Rainwater Crisis That Nearly Choked the Panama Canal",
        "bgmRootHz": 49.0,
        "tension": 0.78,
        "text": (
            "Every single ship crossing the Panama Canal flushes nearly two hundred million liters of fresh rainwater permanently into the ocean, because the entire canal runs on pure gravity with zero pumps. "
            "For a century, tropical monsoons refilled Gatun Lake automatically. "
            "Then the twenty twenty-three El Niño drought struck. "
            "Lake levels plunged over two meters, slashing daily ship transits by more than a third and stranding over a hundred cargo vessels waiting offshore. "
            "Even with massive twenty sixteen water-saving basins that recycle sixty percent of every lock chamber, engineers are now racing to dam an entirely new river to keep five percent of global trade moving. "
            "See the full engineering story on Blueprint Earth."
        ),
    },
]


def _fmt_mmss(sec: float) -> str:
    total = int(round(sec))
    m, s = divmod(total, 60)
    return f"{m:02d}:{s:02d}"


def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    SEG_CACHE_DIR.mkdir(parents=True, exist_ok=True)
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    FINAL_DIR.mkdir(parents=True, exist_ok=True)

    build_shared_sfx_library(ROOT_DIR / "public" / "audio" / "sfx")

    chapter_records: list[dict[str, Any]] = []
    master_cursor_sec = 0.0
    title_card_lead_sec = 2.8  # Clean 2.8s architectural chapter intro before narration starts

    for ch in CHAPTERS:
        ch_id = ch["id"]
        seg_wavs: list[tuple[Path, float]] = []
        seg_meta: list[dict[str, Any]] = []

        lead_wav = SEG_CACHE_DIR / f"{ch_id}_lead.wav"
        if not lead_wav.exists():
            n_lead = int(round(title_card_lead_sec * 48000))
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

        # Keep raw WAV in ignored out/ep02_segments/, encode compact 256kbps MP3 into public/audio/ep02/
        ch_nar_wav = SEG_CACHE_DIR / f"{ch_id}_narration.wav"
        ch_nar_mp3 = AUDIO_DIR / f"{ch_id}_narration.mp3"
        ch_dur_sec, spans = concat_wavs_with_gaps(seg_wavs, ch_nar_wav)
        encode_wav_to_mp3(ch_nar_wav, ch_nar_mp3, bitrate="256k")
        ch_frames = int(math.ceil(ch_dur_sec * FPS))

        ch_bgm_wav = SEG_CACHE_DIR / f"{ch_id}_bgm.wav"
        ch_bgm_mp3 = AUDIO_DIR / f"{ch_id}_bgm.mp3"
        build_chapter_ambient_bgm(
            dst_wav=ch_bgm_wav,
            duration_sec=ch_dur_sec,
            root_hz=float(ch["bgmRootHz"]),
            seed=200 + int(ch["num"]),
            tension=float(ch["tension"]),
        )
        encode_wav_to_mp3(ch_bgm_wav, ch_bgm_mp3, bitrate="256k")

        words_local: list[dict[str, Any]] = []
        seg_timings: list[dict[str, Any]] = []
        for idx, sm in enumerate(seg_meta):
            sp = spans[idx + 1]
            s_start = sp["startSec"]
            s_end = sp["endSec"]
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
            for w in sm["info"]["words"]:
                words_local.append(
                    {
                        "word": w["word"],
                        "startSec": round(s_start + float(w["startSec"]), 3),
                        "endSec": round(s_start + float(w["endSec"]), 3),
                    }
                )

        chapter_records.append(
            {
                "id": ch_id,
                "num": ch["num"],
                "title": ch["title"],
                "subtitle": ch["subtitle"],
                "narrationFile": f"audio/ep02/{ch_id}_narration.mp3",
                "bgmFile": f"audio/ep02/{ch_id}_bgm.mp3",
                "durationSec": ch_dur_sec,
                "durationFrames": ch_frames,
                "masterStartSec": round(master_cursor_sec, 3),
                "masterStartFrame": int(round(master_cursor_sec * FPS)),
                "segments": seg_timings,
                "words": words_local,
            }
        )
        master_cursor_sec += ch_dur_sec

    teaser_records: dict[str, Any] = {}
    for ts in TEASERS:
        tid = ts["id"]
        t_wav = SEG_CACHE_DIR / f"{tid}_narration.wav"
        t_mp3 = AUDIO_DIR / f"{tid}_narration.mp3"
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
        encode_wav_to_mp3(t_wav, t_mp3, bitrate="256k")

        dur = round(float(info["durationSec"]) + 0.9, 3)
        frames = int(math.ceil(dur * FPS))
        t_bgm_wav = SEG_CACHE_DIR / f"{tid}_bgm.wav"
        t_bgm_mp3 = AUDIO_DIR / f"{tid}_bgm.mp3"
        build_chapter_ambient_bgm(
            dst_wav=t_bgm_wav,
            duration_sec=dur,
            root_hz=float(ts["bgmRootHz"]),
            seed=920 if tid == "teaser1" else 921,
            tension=float(ts["tension"]),
        )
        encode_wav_to_mp3(t_bgm_wav, t_bgm_mp3, bitrate="256k")

        teaser_records[tid] = {
            "id": tid,
            "title": ts["title"],
            "narrationFile": f"audio/ep02/{tid}_narration.mp3",
            "bgmFile": f"audio/ep02/{tid}_bgm.mp3",
            "durationSec": dur,
            "durationFrames": frames,
            "engine": info["engine"],
            "account": info["account"],
            "words": info["words"],
        }

    total_master_frames = sum(c["durationFrames"] for c in chapter_records)
    timeline = {
        "episodeCode": "EP02",
        "title": "How the Panama Canal Lifts 100,000-Ton Ships Over Mountains Without Pumps",
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
    }
    (DATA_DIR / "ep02_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['title'].title()}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP02",
        "primaryTitle": "How the Panama Canal Lifts 100,000-Ton Ships Over Mountains Without Pumps",
        "abTitles": [
            "Why the Panama Canal Uses Zero Pumps to Lift 100,000-Ton Ships 26m Uphill",
            "Inside the Gravity Machine That Carries Mega-Ships Over Panama's Mountains",
        ],
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "Most people assume the Panama Canal is a flat sea-level trench—or that massive electric pumps hoist cargo ships uphill. "
            "Both are wrong. Every day, 100,000-ton container ships climb 26 meters over Panama's Continental Divide powered entirely by gravity and tropical rainwater from Gatun Lake.\n\n"
            "In this Blueprint Earth engineering deep dive, we open the blueprint on how France's sea-level dream collapsed, "
            "how subway-sized concrete culverts fill 200-million-liter lock chambers in 8 minutes, why 700-ton hollow miter gates seal tighter under pressure, "
            "how the 2016 Neopanamax locks recycle 60% of their water with 4,000-ton rolling gates, and why El Niño droughts forced Panama to re-engineer its watershed for the next century.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #PanamaCanal #CivilEngineering #HowItWorks #Infrastructure"
        ),
        "youtubeTags": [
            "panama canal explained",
            "how panama canal locks work",
            "panama canal gravity locks",
            "neopanamax locks engineering",
            "gatun lake drought",
            "civil engineering documentary",
            "Blueprint Earth",
            "infrastructure explained",
        ],
        "facebookLongCaption": (
            "The Panama Canal lifts 100,000-ton cargo ships 26 meters OVER mountains—without using a single pump! "
            "Instead of digging a sea-level trench, engineers flooded an entire jungle valley to turn Gatun Lake into a gravity-fed hydraulic elevator. "
            "Open the full blueprint: 5.5m subway-sized culverts, 60cm Panamax clearance, 1914 vs 2016 Neopanamax rolling gates, and the rainwater crisis threatening 5% of global trade. "
            "#BlueprintEarth #PanamaCanal #Engineering #HowItWorks"
        ),
        "facebookReelsCaption1": (
            "Zero electric pumps lift 100,000-ton ships 26 meters over Panama's mountains! "
            "Gravity alone pours 200 million liters from Gatun Lake through subway-sized culverts in just 8 minutes. "
            "Watch the full engineering breakdown on Blueprint Earth. #BlueprintEarth #PanamaCanal #Engineering #HowItWorks"
        ),
        "facebookReelsCaption2": (
            "Every ship crossing the Panama Canal flushes nearly 200 million liters of fresh rainwater out to sea—so when El Niño hit in 2023, Gatun Lake plunged 2+ meters and over 100 ships stalled offshore! "
            "Here's how engineers are racing to save the world's greatest gravity machine. #BlueprintEarth #PanamaCanal #Engineering #Documentary"
        ),
    }
    (FINAL_DIR / "Ep02_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

    mp3_bytes = sum(p.stat().st_size for p in AUDIO_DIR.glob("*.mp3"))
    summary = {
        "totalMasterSec": timeline["totalDurationSec"],
        "totalMasterFrames": total_master_frames,
        "totalMp3MB": round(mp3_bytes / (1024 * 1024), 2),
        "chapters": [
            {
                "id": c["id"],
                "sec": c["durationSec"],
                "frames": c["durationFrames"],
                "engines": [s["engine"] for s in c["segments"]],
                "accounts": [s["account"] for s in c["segments"]],
            }
            for c in chapter_records
        ],
        "teasers": {
            k: {"sec": v["durationSec"], "frames": v["durationFrames"], "engine": v["engine"], "account": v["account"]}
            for k, v in teaser_records.items()
        },
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
