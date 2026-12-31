"""Blueprint Earth Ep01 — Script, 8-Key Gemini 3.8 TTS Audio, Timestamps, BGM & Metadata Generator.

Topic: "How Undersea Internet Cables Survive 8km Below the Ocean"
Target Runtime: ~10.5 - 12.5 minutes (6 Chapters, 16:9 Master) + 2 Native 9:16 Teasers (~48-55s each).
Caches individual synthesized segments in `out/ep01_segments/` so re-runs never waste API quota.
"""

from __future__ import annotations

import json
import math
import time
from pathlib import Path
from typing import Any

from gemini_tts_pool import (
    FPS,
    ROOT_DIR,
    concat_wavs_with_gaps,
    synthesize_segment,
)
from sound_design_engine import build_chapter_ambient_bgm, build_shared_sfx_library

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep01"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep01_segments"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative American documentary narrator like Neo and Real Engineering. "
    "Clear, measured, engaging investigative cadence with natural emphasis on numbers and engineering contrasts."
)
ARCHIVAL_STYLE = (
    "Calm, urgent telecommunications network operations engineer recounting a live crisis on a recorded phone interview."
)

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "THE INVISIBLE ARTERY",
        "subtitle": "Why 99% of global data still avoids outer space",
        "bgmRootHz": 55.0,
        "tension": 0.45,
        "segments": [
            {
                "id": "ch01_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.55,
                "text": (
                    "Right now, as this video streams to your screen, you probably picture the global internet bouncing effortlessly off satellites in orbit. "
                    "It feels wireless. It feels weightless. And it is almost completely wrong. "
                    "Less than one percent of intercontinental internet traffic travels through space. "
                    "The other ninety-nine percent, including ten trillion dollars in daily financial transactions, military intelligence, and nearly every video call on Earth, "
                    "slides through physical tubes resting in pitch-black mud on the ocean floor."
                ),
            },
            {
                "id": "ch01_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "And here is the engineering shock most people never see. "
                    "Down at eight thousand meters, deeper than Mount Everest turned upside down, water crushes every square inch with eight hundred times surface atmospheric pressure. "
                    "That is enough force to flatten a steel submarine hull like an empty soda can. "
                    "Yet the cables carrying civilization down there are barely wider than a common backyard garden hose. "
                    "How do engineers design, power, and repair a fragile glass thread across the most hostile terrain on planet Earth? "
                    "Let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "THE 1.4 MILLION KILOMETER MAP",
        "subtitle": "Chokepoints, abyssal highways, and why satellites lose on physics",
        "bgmRootHz": 58.27,
        "tension": 0.50,
        "segments": [
            {
                "id": "ch02_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.55,
                "text": (
                    "Today, roughly five hundred and fifty active submarine cable systems wrap the planet in more than one point four million kilometers of fiber. "
                    "That is enough cable to loop around Earth's equator thirty-five times, or stretch all the way to the Moon and back nearly twice. "
                    "Even with thousands of modern low-Earth-orbit satellites overhead, physics keeps the ocean floor unbeatable. "
                    "A single modern subsea cable pair can move tens of terabits per second at a fraction of the cost per gigabit, with rock-solid latency unaffected by storms or solar flares."
                ),
            },
            {
                "id": "ch02_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "But trace the global cable map closely and a startling vulnerability jumps out. "
                    "Because engineers avoid steep underwater cliffs, volcanic ridges, and sharp seamounts, cables are funneled into remarkably narrow geographic corridors. "
                    "Nearly all data linking Europe and Asia squeezes through the Red Sea and the Suez Canal. "
                    "In Southeast Asia, dozens of vital arteries converge inside the shallow Strait of Malacca and the Luzon Strait south of Taiwan. "
                    "Mapping the seabed takes months of multi-beam sonar surveys before a single kilometer of cable ever touches water."
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "ANATOMY OF A GARDEN HOSE",
        "subtitle": "Inside the eight concentric layers protecting hair-thin glass",
        "bgmRootHz": 51.91,
        "tension": 0.58,
        "segments": [
            {
                "id": "ch03_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.55,
                "text": (
                    "Slice open a deep-ocean internet cable and you will find one of the most tightly optimized cross-sections in modern engineering. "
                    "At the dead center sit bundles of optical fibers made from ultra-pure silica glass, each strand no thicker than a human hair. "
                    "Look through a window pane and light dims after a few inches. Look through submarine-grade glass and you could see cleanly through kilometers of solid ocean-floor crystal. "
                    "Those fibers float inside a pressurized petroleum jelly tube designed to stop saltwater from migrating even if the casing is pierced."
                ),
            },
            {
                "id": "ch03_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "Wrapped tightly around that core is a sealed copper tube that serves double duty as a pressure vault and a high-voltage power line. "
                    "Next come stranded high-tensile steel wires, polycarbonate insulation, and a rugged polyethylene outer jacket. "
                    "Counterintuitively, the thickest cables are not in the deepest water. "
                    "Near shallow coasts, cables swell to the width of a human wrist with double layers of galvanized steel armor to fight anchors and rocky surf. "
                    "Once the cable drops past two thousand meters where no anchor can reach, engineers strip the heavy steel away, shrinking it back down to just seventeen millimeters so a single ship can haul thousands of kilometers at once."
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "LIGHT AND 10,000 VOLTS IN PITCH BLACK",
        "subtitle": "How optical repeaters amplify laser pulses across entire oceans",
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
                    "Even the purest glass on Earth cannot carry a laser pulse six thousand kilometers across the Atlantic without fading into darkness. "
                    "After roughly sixty to one hundred kilometers, the signal weakens dramatically. "
                    "To solve this without slowing light down into electricity and back again, engineers splice torpedo-shaped beryllium-copper capsules directly into the cable every seventy kilometers. "
                    "Inside each capsule sits an Erbium-Doped Fiber Amplifier."
                ),
            },
            {
                "id": "ch04_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "When weak data light enters a coil of glass infused with rare-earth erbium atoms, a tiny pump laser excites those atoms, forcing them to release fresh photons at the exact wavelength and timing of the passing data. "
                    "Pure light amplifies pure light in nanoseconds. "
                    "Of course, those pump lasers need continuous power at the bottom of the sea. "
                    "So coastal Power Feed Equipment pumps up to fifteen thousand volts of direct current down the cable's copper conductor from one continent, while the opposite shore pulls at negative voltage, using the salty ocean itself as the return ground. "
                    "Every single repeater is engineered to run untouched in freezing near-zero water for twenty-five years straight."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "ANCHORS, QUAKES AND THE 2006 BLACKOUT",
        "subtitle": "Why fishing trawlers—not sharks—pose the greatest real threat",
        "bgmRootHz": 49.00,
        "tension": 0.78,
        "segments": [
            {
                "id": "ch05_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "You have probably seen viral clips of sharks biting undersea cables. "
                    "While early unshielded lines in the nineteen-eighties did suffer shark bites, modern telemetry tells a completely different story. "
                    "More than seventy percent of all submarine cable faults are caused by human activity in shallow water: heavy fishing trawler nets scraping the seabed and cargo ships dragging multi-ton anchors across restricted zones. "
                    "Yet the single most terrifying failure mode comes from geology itself. "
                    "On December twenty-sixth, two thousand and six, a magnitude seven point zero earthquake struck off the southern coast of Taiwan in the Luzon Strait."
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
                    "Within minutes of the Hengchun tremor, underwater turbidity currents roared down the canyon floor faster than a highway truck. "
                    "One by one, our network monitors across Hong Kong, Singapore, Japan, and South Korea went red as nine international cables snapped in sequence."
                ),
            },
            {
                "id": "ch05_s3",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.85,
                "text": (
                    "Submarine landslides traveling over forty kilometers per hour sheared through armored steel like wet paper, knocking out banking exchanges, airline bookings, and phone lines across East Asia for weeks. "
                    "It took a fleet of eleven specialized repair ships working around the clock for forty-nine days to restore full capacity."
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "HUNTING A WIRE 4 KILOMETERS DOWN",
        "subtitle": "Grapnel hooks, floating cleanrooms, and the future of seabed tech",
        "bgmRootHz": 55.0,
        "tension": 0.50,
        "segments": [
            {
                "id": "ch06_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.55,
                "text": (
                    "When a cable breaks four kilometers underwater, coastal stations fire a diagnostic pulse of light down the glass and measure the exact microsecond the reflection bounces back. "
                    "Within minutes, engineers pinpoint the break to within a single kilometer. "
                    "A dedicated cable ship steams into open ocean, sometimes into howling four-meter swells, and lowers either a robotic submersible or a steel grapnel hook attached to kilometers of winch line."
                ),
            },
            {
                "id": "ch06_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.90,
                "text": (
                    "Once hooked, both severed ends are winched aboard onto a sterile floating cleanroom. "
                    "Inside, technicians strip the armor, align microscopic glass cores under high-magnification cameras, and fuse them together with a precision electric arc. "
                    "Then the spliced loop is resealed in molten polyethylene and lowered gently back into the abyss. "
                    "Today, hyperscale cloud builders are laying next-generation sixteen- and twenty-four-fiber-pair systems capable of half a petabit per second, quietly turning the darkest expanse on Earth into humanity's most resilient machine. "
                    "Subscribe to Blueprint Earth for the next deep dive into the hidden systems running our world."
                ),
            },
        ],
    },
]

TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "99% of the Internet Isn't in Space",
        "bgmRootHz": 55.0,
        "tension": 0.65,
        "text": (
            "Almost everyone thinks the global internet runs through satellites in space. "
            "In reality, less than one percent uses satellites. "
            "Ninety-nine percent of intercontinental data and ten trillion dollars in daily bank transfers travel through cables barely wider than a garden hose, sitting eight kilometers down on the pitch-black ocean floor. "
            "At that depth, water crushes with eight hundred atmospheres of pressure, enough to flatten a steel submarine. "
            "So engineers pack hair-thin silica glass inside waterproof jelly, a fifteen-thousand-volt copper power tube, and high-tensile steel strands, boosting the laser signal every seventy kilometers for twenty-five years straight. "
            "Watch the full blueprint breakdown on Blueprint Earth."
        ),
    },
    {
        "id": "teaser2",
        "title": "Why One Anchor Can Cut Off a Country",
        "bgmRootHz": 49.0,
        "tension": 0.78,
        "text": (
            "Sharks are not the biggest threat to the world's undersea internet cables. "
            "More than seventy percent of outages happen when fishing trawlers or cargo ship anchors drag across shallow coastal routes. "
            "Worse still, in December two thousand and six, a single underwater earthquake off Taiwan triggered a canyon landslide faster than a highway truck, snapping nine international cables in minutes and crippling banking across Asia for weeks. "
            "It took eleven repair ships forty-nine days to hook those wires four kilometers down and weld microscopic glass fibers back together in a floating cleanroom. "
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

        # Create short 2.8s silent lead-in WAV so chapter title card breathes cleanly
        lead_wav = SEG_CACHE_DIR / f"{ch_id}_lead.wav"
        if not lead_wav.exists():
            import numpy as np
            import wave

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

        ch_nar_wav = AUDIO_DIR / f"{ch_id}_narration.wav"
        ch_dur_sec, spans = concat_wavs_with_gaps(seg_wavs, ch_nar_wav)
        ch_frames = int(math.ceil(ch_dur_sec * FPS))

        ch_bgm_wav = AUDIO_DIR / f"{ch_id}_bgm.wav"
        build_chapter_ambient_bgm(
            dst_wav=ch_bgm_wav,
            duration_sec=ch_dur_sec,
            root_hz=float(ch["bgmRootHz"]),
            seed=100 + int(ch["num"]),
            tension=float(ch["tension"]),
        )

        # Build chapter-local word cues and segment spans (skip lead span[0])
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
                "narrationFile": f"audio/ep01/{ch_id}_narration.wav",
                "bgmFile": f"audio/ep01/{ch_id}_bgm.wav",
                "durationSec": ch_dur_sec,
                "durationFrames": ch_frames,
                "masterStartSec": round(master_cursor_sec, 3),
                "masterStartFrame": int(round(master_cursor_sec * FPS)),
                "segments": seg_timings,
                "words": words_local,
            }
        )
        master_cursor_sec += ch_dur_sec

    # Synthesize 2 Native 9:16 Teasers
    teaser_records: dict[str, Any] = {}
    for ts in TEASERS:
        tid = ts["id"]
        t_wav = AUDIO_DIR / f"{tid}_narration.wav"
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
        t_bgm = AUDIO_DIR / f"{tid}_bgm.wav"
        build_chapter_ambient_bgm(
            dst_wav=t_bgm,
            duration_sec=dur,
            root_hz=float(ts["bgmRootHz"]),
            seed=900 if tid == "teaser1" else 901,
            tension=float(ts["tension"]),
        )
        teaser_records[tid] = {
            "id": tid,
            "title": ts["title"],
            "narrationFile": f"audio/ep01/{tid}_narration.wav",
            "bgmFile": f"audio/ep01/{tid}_bgm.wav",
            "durationSec": dur,
            "durationFrames": frames,
            "engine": info["engine"],
            "account": info["account"],
            "words": info["words"],
        }

    total_master_frames = sum(c["durationFrames"] for c in chapter_records)
    timeline = {
        "episodeCode": "EP01",
        "title": "How Undersea Internet Cables Survive 8km Below the Ocean",
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
    }
    (DATA_DIR / "ep01_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    # Build YouTube + Facebook Metadata Pack
    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['title'].title()}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP01",
        "primaryTitle": "How Undersea Internet Cables Survive 8km Below the Ocean",
        "abTitles": [
            "Why 99% of the Internet Runs Through a Garden Hose 8km Underwater",
            "Inside the 8km Deep Cables Carrying $10 Trillion Every Single Day",
        ],
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "Less than 1% of global intercontinental internet traffic travels through satellites. "
            "The other 99%—and $10 trillion in daily financial transfers—flows through 17mm armored fiber optic cables resting up to 8,000 meters beneath the ocean.\n\n"
            "In this Blueprint Earth engineering deep dive, we open the blueprint on how subsea cables are mapped across ocean trenches, "
            "armored against 800 atmospheres of pressure, powered with 10,000+ volts of DC across entire oceans, and spliced back together in floating cleanrooms after earthquakes and ship anchors snap them.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #SubmarineCables #EngineeringExplained #HowItWorks #Infrastructure"
        ),
        "youtubeTags": [
            "undersea internet cables",
            "submarine cables explained",
            "how the internet works",
            "ocean engineering",
            "fiber optic cable cutaway",
            "deep sea engineering",
            "Blueprint Earth",
            "infrastructure documentary",
        ],
        "facebookLongCaption": (
            "99% of the global internet doesn't travel through satellites in space—it runs through 17mm cables sitting 8km deep on the pitch-black ocean floor under 800 atmospheres of crushing pressure! "
            "See the full engineering blueprint: the 1.4M km global cable map, the 8-layer cutaway, 10,000V optical repeaters, and how repair ships splice hair-thin glass 4km underwater. "
            "#BlueprintEarth #Engineering #HowItWorks #Infrastructure"
        ),
        "facebookReelsCaption1": (
            "Think the global internet runs through satellites? Less than 1% does. 99% of intercontinental data and $10T/day travel through a garden-hose-sized cable 8km under the ocean! "
            "How does hair-thin glass survive 800x surface pressure? Full breakdown on Blueprint Earth. #BlueprintEarth #Engineering #HowItWorks #TechExplained"
        ),
        "facebookReelsCaption2": (
            "Sharks aren't the real threat to global internet cables—70%+ of faults are ship anchors & fishing trawlers, and one 2006 Taiwan earthquake snapped 9 international cables in minutes! "
            "Here's how repair ships fish a wire up from 4km deep. #BlueprintEarth #Engineering #OceanTech #Documentary"
        ),
    }
    (FINAL_DIR / "Ep01_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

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
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
