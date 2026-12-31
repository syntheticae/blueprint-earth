"""Blueprint Earth Ep03 — Script, 8-Key Gemini 3.8 TTS Audio (256kbps MP3), Timestamps, BGM & Metadata Generator.

Topic: "Why the World's Most Important Machine Is Made by Only One Company (ASML EUV)"
Target Runtime: ~8.5 - 10.5 minutes (6 Chapters, 16:9 Master) + 2 Native 9:16 Teasers (~42-48s each).
Compact Git Audio Rule (v5):
  - Raw 48kHz WAV segments & chapter mixes stay strictly inside ignored `out/ep03_segments/` & `out/ep03_wav/`.
  - Final narration & BGM stored in `public/audio/ep03/` as 256kbps `.mp3` via `encode_wav_to_mp3`.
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

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep03"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep03_segments"
WAV_WORK_DIR = ROOT_DIR / "out" / "ep03_wav"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative American documentary narrator like Neo and Real Engineering. "
    "Clear, measured, engaging investigative cadence with crisp emphasis on engineering scale, temperatures, and tolerances."
)
ARCHIVAL_STYLE = (
    "Calm, matter-of-fact Dutch semiconductor logistics engineer describing heavy air-freight transport on a recorded interview line."
)

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "THE $380 MILLION MONOPOLY",
        "subtitle": "Why every advanced AI chip and smartphone depends on one Dutch town",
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
                    "Inside the smartphone in your pocket, and inside every frontier artificial intelligence cluster running right now, "
                    "sit tens of billions of microscopic transistors etched smaller than a virus. "
                    "Trillion-dollar giants design those chips in California and fabricate them across giant foundries in Taiwan and South Korea. "
                    "Yet not a single cutting-edge processor on Earth can exist without one bus-sized machine costing up to three hundred and eighty million dollars."
                ),
            },
            {
                "id": "ch01_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "And here is the geopolitical shock hiding behind modern civilization. "
                    "That machine is manufactured by exactly one company on the entire planet: ASML, operating out of a quiet town called Veldhoven in the Netherlands. "
                    "No rival in the United States, Japan, or China builds an Extreme Ultraviolet lithography scanner. "
                    "Each unit packs over one hundred thousand custom components, forty thousand bolts, and two kilometers of precision hoses inside an ultra-clean vacuum chamber, "
                    "firing a wavelength of light so extreme that ordinary air destroys it on contact. "
                    "How did one company lock down the hardest machine humans have ever built? Let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "THE 13.5 NANOMETER WALL",
        "subtitle": "How shrinking transistors collided head-on with the physics of light",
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
                    "To understand why ASML's monopoly exists, look at how microchips are printed. "
                    "Foundries do not carve transistors one by one. Instead, photolithography projects light through a patterned quartz stencil called a photomask, "
                    "shrinking that circuit pattern onto a spinning silicon wafer coated with light-sensitive photoresist. "
                    "For decades, chipmakers simply switched to shorter wavelengths of light whenever they needed smaller switches."
                ),
            },
            {
                "id": "ch02_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "By the early two-thousands, the entire semiconductor industry hit a brick wall called diffraction. "
                    "Deep Ultraviolet scanners used one-hundred-ninety-three nanometer light. "
                    "Trying to print five-nanometer circuits with light that wide was like trying to sketch a watch blueprint using a house paint roller. "
                    "To keep Moore's Law alive, physicists made a radical leap: shrinking the wavelength more than fourteen times down to thirteen point five nanometers, "
                    "bordering on soft X-rays. "
                    "The problem was brutal. Thirteen point five nanometer light is absorbed by literally everything, including glass lenses and nitrogen in the air. "
                    "Every single lens had to be replaced with mirrors inside a near-total vacuum."
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "50,000 EXPLOSIONS PER SECOND",
        "subtitle": "Turning microscopic molten tin droplets into hotter-than-sun plasma",
        "bgmRootHz": 51.91,
        "tension": 0.68,
        "segments": [
            {
                "id": "ch03_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.55,
                "text": (
                    "Extreme Ultraviolet light does not exist naturally inside a factory cleanroom. "
                    "You cannot buy a thirteen point five nanometer bulb off a shelf. "
                    "So engineers at ASML, Cymer in San Diego, and TRUMPF in Germany built the most violent miniature engine in industrial history. "
                    "Inside the lower source vessel, a precision nozzle shoots microscopic droplets of liquid molten tin—each barely twenty-five microns wide—straight through a vacuum at eighty meters per second."
                ),
            },
            {
                "id": "ch03_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "Fifty thousand tin droplets fall through that target zone every single second. "
                    "As each droplet passes the focal point, a thirty-kilowatt industrial carbon-dioxide laser blasts it twice in mid-air with nanosecond timing. "
                    "The first gentle pre-pulse flattens the round droplet into a microscopic pancake target. "
                    "Microseconds later, the main laser pulse vaporizes that flattened tin into a blazing plasma fireball reaching roughly five hundred thousand degrees Celsius—nearly forty times hotter than the surface of the Sun. "
                    "That controlled lightning storm radiates pure thirteen point five nanometer light, repeating fifty thousand times every second, twenty-four hours a day."
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "THE FLATTEST MIRRORS ON EARTH",
        "subtitle": "Inside Carl Zeiss atomic Bragg reflectors smoother than a hair across Germany",
        "bgmRootHz": 61.74,
        "tension": 0.60,
        "segments": [
            {
                "id": "ch04_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.55,
                "text": (
                    "Creating Extreme Ultraviolet light is only half the battle. Now you have to focus it onto silicon without losing the entire beam. "
                    "Because glass absorbs EUV photons instantly, ASML relies exclusively on one optical partner: Carl Zeiss in Oberkochen, Germany. "
                    "Even an ordinary polished silver mirror swallows thirteen point five nanometer waves whole. "
                    "Instead, Zeiss engineers deposit up to one hundred alternating atomic layers of molybdenum and silicon onto sculpted ultra-low-expansion glass."
                ),
            },
            {
                "id": "ch04_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "Each alternating layer is just nanometers thick, working together as a Bragg reflector that bounces roughly seventy percent of incoming EUV light while losing thirty percent as heat. "
                    "After ten consecutive mirror bounces inside the projection column, less than two percent of the original plasma light actually reaches the silicon wafer. "
                    "And the polishing precision defies human intuition. "
                    "These mirrors are the smoothest objects ever manufactured. "
                    "If you scaled a single Zeiss EUV mirror up to the size of the entire nation of Germany, the tallest imperfection anywhere on its surface would measure less than one-tenth of a millimeter—thinner than a single human hair."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "4,000 SUPPLIERS & THREE 747S",
        "subtitle": "Why no rival superpower can simply copy a thirty-year ecosystem",
        "bgmRootHz": 49.00,
        "tension": 0.74,
        "segments": [
            {
                "id": "ch05_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "At this point, the obvious question arises: if EUV scanners control the global economy, why doesn't a rival government or trillion-dollar tech giant simply reverse-engineer one? "
                    "Because ASML does not actually build most of the machine itself. "
                    "Roughly eighty-five percent of every scanner comes from an interlocking web of more than four thousand specialized suppliers across Europe, the United States, and Asia—each refining proprietary alloys, vacuum pumps, and laser optics over three decades."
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
                    "Once we assemble and calibrate a full EUV system in Veldhoven, we actually have to break it right back down into forty climate-controlled freight modules. "
                    "Moving a single machine to Taiwan or Arizona requires twenty heavy trucks and three chartered Boeing seven-forty-seven cargo jets."
                ),
            },
            {
                "id": "ch05_s3",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "Inside the customer foundry, twin magnetically levitated wafer stages accelerate at seven Gs—harder than a fighter jet—synchronizing the photomask and silicon wafer to sub-nanometer tolerances while printing over one hundred eighty wafers an hour. "
                    "To break ASML's monopoly, a challenger cannot merely copy one blueprint. They would have to recreate four thousand world-leading supply chains simultaneously."
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "HIGH-NA & THE ATOMIC LIMIT",
        "subtitle": "Inside the 150-ton machine pushing silicon down to two nanometers",
        "bgmRootHz": 55.0,
        "tension": 0.56,
        "segments": [
            {
                "id": "ch06_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.55,
                "text": (
                    "While the rest of the world struggles to replicate ASML's first-generation EUV scanners, engineers in Veldhoven have already pushed into the next frontier: High-NA EUV. "
                    "Standing two stories tall and tipping the scales at one hundred and fifty metric tons, the Twinscan EXE system carries a price tag approaching three hundred and eighty million dollars per unit. "
                    "Its massive new Zeiss optical column widens the light-gathering aperture from zero point three three to zero point five five, printing transistor features down to eight nanometers in a single flash."
                ),
            },
            {
                "id": "ch06_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.90,
                "text": (
                    "That single leap unlocks two-nanometer and angstrom-era processors powering the next decade of artificial intelligence and high-performance computing. "
                    "Yet it also transforms a quiet industrial park in the southern Netherlands into the most fiercely guarded strategic chokepoint on planet Earth, governed by international export controls rivaling nuclear technology. "
                    "Every time you unlock your phone, remember the five-hundred-thousand-degree tin star and the German mirrors that etched its brain. "
                    "Subscribe to Blueprint Earth for the next deep dive into the hidden systems running our world."
                ),
            },
        ],
    },
]

TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "The $380M Machine Only One Company Can Build",
        "bgmRootHz": 55.0,
        "tension": 0.70,
        "text": (
            "Every frontier AI chip and modern smartphone depends on a single three-hundred-eighty-million-dollar machine built by only one company on Earth: ASML in the Netherlands. "
            "No rival in America, Japan, or China can build an Extreme Ultraviolet lithography scanner. "
            "Inside its vacuum chamber, a thirty-kilowatt laser fires fifty thousand times per second at falling droplets of molten tin, blasting them into five-hundred-thousand-degree plasma—nearly forty times hotter than the Sun's surface—to generate thirteen point five nanometer light. "
            "That beam bounces off ten Carl Zeiss mirrors so flat that if one were scaled up to the size of Germany, the biggest bump would be thinner than a human hair. "
            "Watch the full blueprint breakdown on Blueprint Earth."
        ),
    },
    {
        "id": "teaser2",
        "title": "Why Shipping One Chip Machine Takes Three 747s",
        "bgmRootHz": 49.0,
        "tension": 0.78,
        "text": (
            "Why can't any superpower or trillion-dollar tech giant simply copy ASML's chipmaking monopoly? "
            "Because one Extreme Ultraviolet scanner isn't built inside a single factory. "
            "It fuses over one hundred thousand precision parts from four thousand specialized suppliers across Europe, the United States, and Asia. "
            "Once calibrated in the Netherlands, engineers tear the one-hundred-fifty-ton machine back apart into forty climate-controlled containers, loading twenty heavy trucks and three chartered Boeing seven-forty-seven cargo jets just to deliver a single unit to Taiwan or Arizona. "
            "Even its levitating wafer table accelerates faster than a fighter jet at seven Gs to atomic tolerances. "
            "See the full engineering story on Blueprint Earth."
        ),
    },
]


CAPTION_TOKEN_MAP: dict[str, list[str]] = {
    "three-hundred-eighty-million-dollar": ["$380", "million"],
    "five-hundred-thousand-degree": ["500,000°C"],
    "one-hundred-fifty-ton": ["150-ton"],
    "one-hundred-ninety-three": ["193"],
    "seven-forty-seven": ["747"],
    "thirty-kilowatt": ["30kW"],
    "climate-controlled": ["climate", "controlled"],
    "ultra-low-expansion": ["ultra-low", "expansion"],
    "millimeter—thinner": ["millimeter", "—", "thinner"],
}


def _format_caption_words(words: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Split/compact ultra-long hyphenated spoken tokens for crisp karaoke wrapping without altering audio."""
    out: list[dict[str, Any]] = []
    for item in words:
        raw = str(item["word"])
        low = raw.lower().rstrip(".,!?;:")
        punct = raw[len(low):]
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


def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    SEG_CACHE_DIR.mkdir(parents=True, exist_ok=True)
    WAV_WORK_DIR.mkdir(parents=True, exist_ok=True)
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    FINAL_DIR.mkdir(parents=True, exist_ok=True)

    build_shared_sfx_library(ROOT_DIR / "public" / "audio" / "sfx")

    chapter_records: list[dict[str, Any]] = []
    master_cursor_sec = 0.0
    title_card_lead_sec = 2.6  # Clean architectural chapter intro before narration starts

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
                time.sleep(0.4)
            seg_wavs.append((seg_wav, float(seg["gapAfter"])))
            seg_meta.append({"seg": seg, "info": info})

        # Concatenate WAV inside ignored out/ep03_wav/, then encode compact 256kbps MP3 to public/audio/ep03/
        ch_nar_wav = WAV_WORK_DIR / f"{ch_id}_narration.wav"
        ch_dur_sec, spans = concat_wavs_with_gaps(seg_wavs, ch_nar_wav)
        ch_frames = int(math.ceil(ch_dur_sec * FPS))

        ch_nar_mp3 = AUDIO_DIR / f"{ch_id}_narration.mp3"
        encode_wav_to_mp3(ch_nar_wav, ch_nar_mp3, bitrate="256k")

        ch_bgm_wav = WAV_WORK_DIR / f"{ch_id}_bgm.wav"
        build_chapter_ambient_bgm(
            dst_wav=ch_bgm_wav,
            duration_sec=ch_dur_sec + 0.5,
            root_hz=float(ch["bgmRootHz"]),
            seed=300 + int(ch["num"]),
            tension=float(ch["tension"]),
        )
        ch_bgm_mp3 = AUDIO_DIR / f"{ch_id}_bgm.mp3"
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
                "narrationFile": f"audio/ep03/{ch_id}_narration.mp3",
                "bgmFile": f"audio/ep03/{ch_id}_bgm.mp3",
                "durationSec": ch_dur_sec,
                "durationFrames": ch_frames,
                "masterStartSec": round(master_cursor_sec, 3),
                "masterStartFrame": int(round(master_cursor_sec * FPS)),
                "segments": seg_timings,
                "words": _format_caption_words(words_local),
            }
        )
        master_cursor_sec += ch_dur_sec

    # Synthesize 2 Native 9:16 Teasers (256kbps MP3 in public/audio/ep03/)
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
            time.sleep(0.4)
        dur = round(float(info["durationSec"]) + 0.9, 3)
        frames = int(math.ceil(dur * FPS))

        t_nar_mp3 = AUDIO_DIR / f"{tid}_narration.mp3"
        encode_wav_to_mp3(t_wav, t_nar_mp3, bitrate="256k")

        t_bgm_wav = WAV_WORK_DIR / f"{tid}_bgm.wav"
        build_chapter_ambient_bgm(
            dst_wav=t_bgm_wav,
            duration_sec=dur + 0.5,
            root_hz=float(ts["bgmRootHz"]),
            seed=930 if tid == "teaser1" else 931,
            tension=float(ts["tension"]),
        )
        t_bgm_mp3 = AUDIO_DIR / f"{tid}_bgm.mp3"
        encode_wav_to_mp3(t_bgm_wav, t_bgm_mp3, bitrate="256k")

        teaser_records[tid] = {
            "id": tid,
            "title": ts["title"],
            "narrationFile": f"audio/ep03/{tid}_narration.mp3",
            "bgmFile": f"audio/ep03/{tid}_bgm.mp3",
            "durationSec": dur,
            "durationFrames": frames,
            "engine": info["engine"],
            "account": info["account"],
            "words": _format_caption_words(info["words"]),
        }

    total_master_frames = sum(c["durationFrames"] for c in chapter_records)
    timeline = {
        "episodeCode": "EP03",
        "title": "Why the World's Most Important Machine Is Made by Only One Company (ASML EUV)",
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
    }
    (DATA_DIR / "ep03_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['title'].title()}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP03",
        "primaryTitle": "Why the World's Most Important Machine Is Made by Only One Company (ASML EUV)",
        "abTitles": [
            "Inside the $380 Million Machine Only One Company on Earth Can Build",
            "How 50,000 Tin Explosions Per Second Power Every AI Chip (ASML EUV)",
        ],
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "Every cutting-edge AI processor and smartphone chip on Earth relies on one bus-sized machine costing up to $380 million—manufactured by exactly one company in Veldhoven, Netherlands: ASML.\n\n"
            "In this Blueprint Earth engineering deep dive, we open the blueprint on how Extreme Ultraviolet (EUV) lithography works: "
            "why 13.5nm light breaks glass optics, how a 30kW CO2 laser blasts 50,000 falling tin droplets per second into 500,000°C plasma, "
            "why Carl Zeiss atomic Bragg mirrors are the flattest objects ever manufactured, and why shipping a single 150-ton High-NA machine requires 40 containers, 20 trucks, and three chartered Boeing 747s.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #ASML #EUV #Semiconductors #EngineeringExplained #HowItWorks"
        ),
        "youtubeTags": [
            "ASML EUV explained",
            "extreme ultraviolet lithography",
            "how microchips are made",
            "Carl Zeiss EUV mirrors",
            "semiconductor monopoly",
            "High-NA EUV machine",
            "Blueprint Earth",
            "engineering documentary",
        ],
        "facebookLongCaption": (
            "Every AI chip and flagship smartphone on Earth depends on a $380 million machine built by ONLY ONE company in the Netherlands: ASML. "
            "Inside its vacuum chamber, a laser explodes 50,000 droplets of molten tin every second at 500,000°C—40× hotter than the Sun's surface—to bounce 13.5nm light off the flattest mirrors ever built. "
            "Open the full blueprint on Blueprint Earth. #BlueprintEarth #ASML #Engineering #Semiconductors"
        ),
        "facebookReelsCaption1": (
            "Why can only ONE company on Earth build the $380M machine behind every AI chip? "
            "50,000 tin explosions per second at 500,000°C + Carl Zeiss mirrors smoother than a human hair across Germany! "
            "Full breakdown on Blueprint Earth. #BlueprintEarth #ASML #Engineering #TechExplained"
        ),
        "facebookReelsCaption2": (
            "Why can't any superpower just copy ASML's chipmaking machine? "
            "It fuses 100,000+ parts from 4,000 elite suppliers—and shipping just ONE 150-ton unit takes 40 containers, 20 trucks, and THREE Boeing 747 cargo jets! "
            "Full engineering story on Blueprint Earth. #BlueprintEarth #ASML #Semiconductors #Engineering"
        ),
    }
    (FINAL_DIR / "Ep03_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

    summary = {
        "totalMasterSec": timeline["totalDurationSec"],
        "totalMasterFrames": total_master_frames,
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
        "mp3Files": sorted([p.name for p in AUDIO_DIR.glob("*.mp3")]),
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
