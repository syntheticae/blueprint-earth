"""Blueprint Earth Ep04 — Script, 8-Key Gemini 3.8 TTS Audio (256kbps MP3), Micro-Beat Alignment, BGM & Metadata.

Topic: "How Stealth Bombers Hide From Radar — The Impossible Physics of Invisibility"
Target Runtime: ~9.0 - 10.5 minutes (6 Chapters, 16:9 Master) + 2 Native 9:16 Teasers (~42-48s each).
v6 Hybrid Cinema Standards:
  - 2-3 continuous TTS segments per chapter embedded with 6 `[[BEAT:role]]` curiosity markers
    (paradox -> naive_fail -> mechanism_sim -> human_analogy -> stakes -> bridge).
  - Emits exact contiguous `beats[]` per chapter & teaser into `src/data/ep04_timeline.json`.
  - Raw 48kHz WAVs stay strictly in ignored `out/ep04_segments/` & `out/ep04_wav/`;
    final narration & continuous ambient BGM stored in `public/audio/ep04/` as 256kbps `.mp3`.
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

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep04"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep04_segments"
WAV_WORK_DIR = ROOT_DIR / "out" / "ep04_wav"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative American documentary narrator like Neo and Real Engineering. "
    "Clear, measured, engaging investigative cadence with crisp emphasis on engineering physics, radar frequencies, and scale."
)
ARCHIVAL_STYLE = (
    "Calm, matter-of-fact aerospace low-observable maintenance technician speaking on a recorded documentary hangar interview."
)

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "THE FLYING WING PARADOX",
        "subtitle": "How a 52-meter, 150-ton bomber shrinks to the radar echo of a bumblebee",
        "bgmRootHz": 55.0,
        "tension": 0.52,
        "segments": [
            {
                "id": "ch01_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.50,
                "text": (
                    "[[BEAT:paradox]] "
                    "Stretch a B-2 Spirit stealth bomber across a football field and its wings span fifty-two meters—more than half the entire pitch. "
                    "Fully fueled, this flying wing weighs over one hundred and fifty metric tons. "
                    "Yet when a long-range air-defense radar sweeps right across it at forty thousand feet, the screen barely registers a flicker. "
                    "[[BEAT:naive_fail]] "
                    "Most people assume stealth comes from matte-black paint or flying higher than enemy missiles. "
                    "In reality, radar doesn't care what color your airplane is—electromagnetic radio waves pass through ordinary black paint as easily as sunlight passes through window glass, "
                    "and modern phased-array radar tracks targets straight into low-Earth orbit. "
                    "[[BEAT:mechanism_sim]] "
                    "Instead, stealth engineers wage war on a single metric called Radar Cross-Section, or RCS. "
                    "Every time a radar dish transmits a microwave pulse, it listens for the tiny fraction of energy that bounces straight back to the receiver. "
                    "A conventional B-52 Stratofortress reflects a colossal one hundred square meters of radar energy—bright as a flying barn door."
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
                    "Through radical geometry, wave-trapping coatings, and buried jet ducts, a stealth bomber collapses that blazing beacon by more than one hundred thousand times. "
                    "On an operator's radar scope, a one-hundred-fifty-ton aircraft shrinks down to roughly zero point zero zero one square meters—the exact electromagnetic echo of a small bumblebee or a single steel marble. "
                    "[[BEAT:stakes]] "
                    "That invisible margin lets a bomber launch from Missouri, cross entire oceans on thirty-seven-hour non-stop sorties, and slip straight past dense overlapping missile batteries undetected. "
                    "[[BEAT:bridge]] "
                    "You cannot break the laws of electromagnetism—you can only redirect them. "
                    "And the equation that made modern invisibility possible came from an unexpected place: a forgotten Soviet physics paper published in nineteen sixty-two. Let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "THE SOVIET EQUATION THAT BROKE RADAR",
        "subtitle": "How an obscure 1962 Moscow physics paper turned sharp angles into invisibility",
        "bgmRootHz": 58.27,
        "tension": 0.58,
        "segments": [
            {
                "id": "ch02_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.50,
                "text": (
                    "[[BEAT:paradox]] "
                    "In nineteen sixty-two, a quiet Russian physicist named Pyotr Ufimtsev published a dense mathematical monograph in Moscow called the Method of Edge Waves. "
                    "Soviet military censors reviewed the paper, saw zero practical value in calculating radio reflections off tiny geometric wedges, and cleared it for open publication. "
                    "A decade later, an engineer at Lockheed Skunk Works read a translated copy—and realized he was holding the blueprint to make airplanes vanish. "
                    "[[BEAT:naive_fail]] "
                    "To understand why conventional aircraft glow like lighthouses on radar, look at their silhouette. "
                    "A cylindrical fuselage meets flat horizontal wings and a ninety-degree vertical tailfin. "
                    "In physics, any two metal sheets meeting at ninety degrees form a corner reflector—an electromagnetic trap that bounces incoming radio waves straight back to the sender, no matter what angle they arrive from."
                ),
            },
            {
                "id": "ch02_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.80,
                "text": (
                    "[[BEAT:mechanism_sim]] "
                    "Ufimtsev proved that radar return depends far less on an object's size than on the orientation of its edges and surfaces. "
                    "Tilt those panels away from ninety degrees, and an incoming phased-array radar wavefront strikes the skin like a billiard ball—ricocheting forty-five degrees away into empty sky. "
                    "Zero energy returns to the receiver dish, so the aircraft simply fails to exist on screen. "
                    "[[BEAT:human_analogy]] "
                    "Imagine shining a flashlight in a pitch-black stadium at a flat mirror tilted slightly away from your eyes. "
                    "Even if that mirror is the size of a house, you see nothing but darkness unless the reflected beam hits you directly. "
                    "Every single seam, landing-gear door, and trailing wing edge on a stealth bomber is strictly aligned to a handful of shared parallel angles—concentrating any unavoidable glint into razor-thin spikes lasting milliseconds. "
                    "[[BEAT:stakes]] "
                    "In the nineteen seventies, computers were too weak to calculate radar scatter on curved surfaces, forcing Lockheed to build the F-117 Nighthawk out of flat triangular facets so unstable pilots nicknamed it the Wobblin' Goblin. "
                    "[[BEAT:bridge]] "
                    "Only when nineteen-eighties supercomputers solved continuous smooth curvature could engineers blend wing and fuselage into one seamless body. "
                    "Yet geometry alone deflects ninety-nine percent of radar—and the remaining one percent can still get you shot down."
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "PAINT THAT EATS ELECTRICITY",
        "subtitle": "Inside the iron-ball ferrite coating that turns radio waves into silent heat",
        "bgmRootHz": 51.91,
        "tension": 0.64,
        "segments": [
            {
                "id": "ch03_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:paradox]] "
                    "Even on a mathematically sculpted flying wing, stray electromagnetic waves still creep across the surface as traveling surface currents, scattering back whenever they strike a rivet head, a panel gap, or a cockpit frame. "
                    "To kill that final one percent of radar reflection, the bomber's entire skin must swallow radio waves alive. "
                    "[[BEAT:naive_fail]] "
                    "You cannot just slap thick rubber acoustic foam onto an aircraft cruising near the speed of sound—heavy tiles peel off under rain erosion, freeze brittle at minus fifty degrees Celsius, and cripple fuel range. "
                    "[[BEAT:mechanism_sim]] "
                    "Instead, stealth engineers coat the composite airframe with Radar Absorbent Material—microscopic carbonyl-iron spheres suspended inside a precision dielectric polymer matrix, layered over a carbon-epoxy honeycomb core. "
                    "When an incoming microwave pulse penetrates this quarter-wavelength sandwich, magnetic hysteresis forces billions of iron particles to oscillate rapidly, converting electromagnetic wave energy directly into faint, harmless waste heat. "
                    "Meanwhile, the wave bouncing off the inner conductive backing arrives exactly half a wavelength out of phase with the surface wave—canceling itself out through destructive interference."
                ),
            },
            {
                "id": "ch03_s2",
                "speaker": "archival",
                "voice": "Orus",
                "style": ARCHIVAL_STYLE,
                "archivalFilter": True,
                "gapAfter": 0.45,
                "text": (
                    "[[BEAT:human_analogy]] "
                    "Think of the outer skin less like paint and more like a tuned optical camera lens coating—except built for radar bands. "
                    "After a flight through rain or thermal flexing, even a hairline scratch or a single recessed screw standing a fraction of a millimeter proud can spike our radar signature tenfold."
                ),
            },
            {
                "id": "ch03_s3",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.80,
                "text": (
                    "[[BEAT:stakes]] "
                    "That microscopic fragility is why early stealth bombers demanded climate-controlled hangars and over fifty maintenance hours of conductive caulk, radar-absorbent tape, and hand-cured resin for every single hour spent in the air. "
                    "[[BEAT:bridge]] "
                    "Even the cockpit glass gets vacuum-sputtered with an ultra-thin layer of conductive gold and indium tin oxide, turning the windshield into a translucent Faraday cage so radar can never bounce off the pilot's helmet inside. "
                    "Yet hiding the skin and cockpit solves only half the problem—because deep inside the airframe spin four roaring jet turbines."
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "HIDING FOUR JET ENGINES IN PLAIN SIGHT",
        "subtitle": "Serpentine S-ducts, buried turbofans, and the dorsal infrared exhaust trap",
        "bgmRootHz": 61.74,
        "tension": 0.68,
        "segments": [
            {
                "id": "ch04_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.50,
                "text": (
                    "[[BEAT:paradox]] "
                    "On any conventional jet, the single brightest radar reflector isn't the fuselage—it is the spinning face of the turbofan compressor. "
                    "Dozens of curved titanium fan blades spinning at ten thousand revolutions per minute scatter radio waves straight back out the intake, imprinting a distinct Doppler frequency signature that enemy computers can identify from two hundred kilometers away. "
                    "[[BEAT:naive_fail]] "
                    "Slapping a flat metal radar screen across the engine mouth might block radio waves, but at fifty thousand feet in thin stratospheric air, any sharp grille starves the compressor, triggers violent airflow stalls, and slashes range. "
                    "[[BEAT:mechanism_sim]] "
                    "The solution is one of aerospace engineering's sleekest plumbing tricks: the serpentine S-duct. "
                    "Engineers bury all four turbofans deep inside the center wing and feed them through sawtooth dorsal inlets perched on top of the wing—shielded from ground-based radar looking up. "
                    "As incoming radio waves enter the curved S-shaped carbon tunnel, they have zero direct line-of-sight to the fan face. "
                    "They slam into RAM-lined curved walls four consecutive times—dropping twelve decibels, twenty-four decibels, and past thirty-eight decibels until ninety-nine point nine nine percent of the radar pulse dies as heat while smooth subsonic airflow bends effortlessly into the engine."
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
                    "It works like a photographic darkroom maze doorway: air flows smoothly around every bend, while straight-traveling light—or radar—gets trapped and absorbed on the matte-black walls. "
                    "[[BEAT:stakes]] "
                    "But hiding the front of the engine leaves an equally lethal giveaway at the rear: four roaring plumes of nine-hundred-degree Celsius exhaust glowing like flares on infrared search-and-track sensors. "
                    "So stealth bombers flatten their exhaust nozzles into wide over-wing carbon-ceramic troughs lined with heat-resistant tiles. "
                    "Cold bypass air mixes rapidly across the wide slot, cooling the core jet before it ever clears the serrated trailing edge—while the entire composite wing structure physically blocks ground thermal cameras below. "
                    "[[BEAT:bridge]] "
                    "With engines buried, skin tuned, and sharp corners banished, engineers eliminated one last glaring radar mirror: the airplane's tail. "
                    "And that single decision made the bomber physically impossible for a human being to fly."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "FLYING WITHOUT A TAIL",
        "subtitle": "Quad-redundant computers making 40 invisible aerodynamic corrections every second",
        "bgmRootHz": 49.00,
        "tension": 0.74,
        "segments": [
            {
                "id": "ch05_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.50,
                "text": (
                    "[[BEAT:paradox]] "
                    "Look closely at a stealth bomber in profile and one fundamental piece of every normal airplane is completely missing: there is no vertical stabilizer, no tailfin, and no rudder. "
                    "Deleting that vertical fin erases the single largest side-aspect radar mirror on an aircraft—but it also destroys natural directional stability. "
                    "Without constant computerized correction, a tailless flying wing yaws sideways and tumbles out of control in less than half a second. "
                    "[[BEAT:naive_fail]] "
                    "Aviation pioneer Jack Northrop learned that brutal lesson back in nineteen forty-eight with the experimental YB-49 flying wing. "
                    "With mechanical cables and human reflexes averaging two hundred and fifty milliseconds, pilots fought endless yaw oscillations known as Dutch roll—making precision flight exhausting and deadly."
                ),
            },
            {
                "id": "ch05_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.80,
                "text": (
                    "[[BEAT:mechanism_sim]] "
                    "Modern stealth bombers solve tailless flight entirely with silicon. "
                    "At the extreme left and right wingtips sit split drag-rudders—clamshell flaps that crack open asymmetrically into the airflow. "
                    "Opening the left clamshell adds precise aerodynamic drag to the left wingtip, pulling the nose cleanly left without any vertical tailfin sticking up into radar beams. "
                    "Meanwhile, a quad-redundant digital fly-by-wire brain polls flush air-data pressure ports and micro-actuates elevons, split rudders, and a center gust-alleviation beaver tail forty times every single second. "
                    "[[BEAT:human_analogy]] "
                    "Flying a tailless stealth wing is like balancing a broomstick upside down on your fingertip at nine hundred kilometers per hour. "
                    "A human pilot's two-hundred-fifty-millisecond reaction time is ten times too slow—so four independent voting computers react every twenty-five milliseconds before the pilot ever feels a gust of wind. "
                    "[[BEAT:stakes]] "
                    "That utter reliance on sensors carries razor-thin margins: in two thousand eight, microscopic moisture inside air-data pressure transducers fed skewed airspeed readings to a B-2's flight computers during takeoff in Guam, proving how completely stability depends on pristine telemetry. "
                    "[[BEAT:bridge]] "
                    "Yet even when geometry, materials, buried engines, and forty-hertz flight computers work in flawless harmony, stealth faces one relentless adversary that physics cannot erase: longer radar wavelengths."
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "THE PHYSICS WAR THAT NEVER ENDS",
        "subtitle": "Low-frequency VHF radar, the fourth-root range law, and the B-21 Raider frontier",
        "bgmRootHz": 55.0,
        "tension": 0.62,
        "segments": [
            {
                "id": "ch06_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.50,
                "text": (
                    "[[BEAT:paradox]] "
                    "Here is the engineering truth rarely mentioned in action movies: no stealth aircraft is truly invisible. "
                    "Fire-control radars that guide surface-to-air missiles operate in high-frequency X-band, with tiny three-centimeter wavelengths that bounce neatly off angled edges and vanish into RAM coatings. "
                    "Switch to low-frequency VHF search radar—with two-meter wavelengths close to the thickness of the wing itself—and the entire bomber enters Mie resonance, glowing like a faint radio antenna. "
                    "[[BEAT:naive_fail]] "
                    "So why don't militaries simply guide missiles using VHF radar? Because physics enforces a brutal trade-off called diffraction. "
                    "Two-meter radio waves produce a beam so wide and blurry that a VHF station can only tell you something is somewhere inside a five-hundred-meter patch of sky—far too fuzzy to lock a missile seeker onto a moving target. "
                    "[[BEAT:mechanism_sim]] "
                    "And this is where the radar range equation seals the stealth advantage. "
                    "Detection distance scales only with the fourth root of Radar Cross-Section. "
                    "That means cutting an aircraft's radar echo by ten thousand times shrinks an enemy missile battery's kill radius by a factor of ten—collapsing a four-hundred-kilometer air-defense dome down to forty kilometers."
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
                    "Instead of slamming head-on into an impenetrable wall of overlapping radar domes, stealth collapses each enemy umbrella into isolated islands—opening dark, navigable corridors straight through heavily defended skies. "
                    "[[BEAT:stakes]] "
                    "Now, a new generation exemplified by the B-21 Raider pushes broadband stealth even further: a tighter blended kite planform with fewer sawtooth seams, rugged next-generation radar-absorbent skins built for rapid sortie turnaround, and low-probability-of-intercept arrays that hide their own radio signals inside background cosmic noise. "
                    "[[BEAT:bridge]] "
                    "Stealth is never magic, and it is never permanent. "
                    "It is a relentless duel between Maxwell's equations, composite chemistry, and forty-hertz silicon—all engineered to make a hundred-fifty-ton machine vanish into thin air. "
                    "Subscribe to Blueprint Earth for the next deep dive into the hidden systems engineering our world."
                ),
            },
        ],
    },
]

TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "How a 150-Ton Stealth Bomber Shrinks to the Size of a Bumblebee on Radar",
        "bgmRootHz": 55.0,
        "tension": 0.72,
        "text": (
            "[[BEAT:paradox]] "
            "A B-2 Spirit stealth bomber spans fifty-two meters and weighs one hundred and fifty tons—yet on enemy radar, it shrinks to the exact size of a bumblebee. "
            "[[BEAT:naive_fail]] "
            "It has nothing to do with black paint—radio waves slice straight through ordinary paint. "
            "[[BEAT:mechanism_sim]] "
            "Instead, every edge follows a nineteen-sixty-two Soviet edge-wave equation, tilting panels to ricochet phased-array radar pulses forty-five degrees away into empty sky. "
            "[[BEAT:human_analogy]] "
            "Then a quarter-wavelength iron-ball ferrite coating swallows stray surface waves and turns them into silent heat. "
            "[[BEAT:stakes]] "
            "Even its four roaring jet engines hide behind curved serpentine S-ducts that trap radar bounces down past minus thirty-eight decibels before waves can ever hit spinning titanium blades. "
            "[[BEAT:bridge]] "
            "Watch the full physics breakdown on Blueprint Earth."
        ),
    },
    {
        "id": "teaser2",
        "title": "Why Stealth Bombers Have No Tail — And Need 4 Computers Just to Stay Airborne",
        "bgmRootHz": 49.0,
        "tension": 0.76,
        "text": (
            "[[BEAT:paradox]] "
            "Have you ever noticed that a B-2 stealth bomber has no tailfin and no rudder? "
            "[[BEAT:naive_fail]] "
            "Engineers deleted the vertical tail because ninety-degree metal fins act like giant corner reflectors—bouncing radar waves straight back to enemy missile batteries. "
            "[[BEAT:mechanism_sim]] "
            "The catch? Without a tail, a flying wing tumbles out of the sky in less than half a second. "
            "So stealth bombers use split wingtip clamshell drag-rudders wired to four voting flight computers firing forty corrections every second. "
            "[[BEAT:human_analogy]] "
            "Even its nine-hundred-degree jet exhaust vents over flat ceramic wing troughs, mixing cool air so the wing hides heat from ground sensors. "
            "[[BEAT:stakes]] "
            "Human reflexes are ten times too slow—invisibility runs purely on twenty-five-millisecond math. "
            "[[BEAT:bridge]] "
            "See the full blueprint deep dive on Blueprint Earth."
        ),
    },
]

CAPTION_TOKEN_MAP: dict[str, list[str]] = {
    "one-hundred-fifty-ton": ["150-ton"],
    "hundred-fifty-ton": ["150-ton"],
    "thirty-seven-hour": ["37-hour"],
    "nineteen-sixty-two": ["1962"],
    "nineteen-eighties": ["1980s"],
    "ninety-degree": ["90-degree"],
    "forty-five": ["45"],
    "quarter-wavelength": ["quarter", "wavelength"],
    "carbonyl-iron": ["carbonyl", "iron"],
    "carbon-epoxy": ["carbon", "epoxy"],
    "carbon-ceramic": ["carbon", "ceramic"],
    "climate-controlled": ["climate", "controlled"],
    "radar-absorbent": ["radar", "absorbent"],
    "surface-to-air": ["surface-to-air"],
    "high-frequency": ["high-frequency"],
    "low-frequency": ["low-frequency"],
    "nine-hundred-degree": ["900°C"],
    "two-hundred-fifty-millisecond": ["250ms"],
    "twenty-five-millisecond": ["25ms"],
    "four-hundred-kilometer": ["400km"],
    "five-hundred-meter": ["500m"],
    "quad-redundant": ["quad", "redundant"],
    "fly-by-wire": ["fly-by-wire"],
    "low-probability-of-intercept": ["LPI"],
}


def _format_caption_words(words: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Split/compact ultra-long hyphenated spoken tokens for crisp karaoke wrapping without altering audio."""
    out: list[dict[str, Any]] = []
    for item in words:
        raw = str(item["word"])
        low = raw.lower().rstrip(".,!?;:—")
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
    title_card_lead_sec = 2.0  # Punchy v6 cold-open kinetic slam lead before narration enters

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
            _, seg_markers = parse_beat_markers(seg["text"])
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
            seg_meta.append({"seg": seg, "info": info, "markers": seg_markers})

        # Concatenate WAV inside ignored out/ep04_wav/, then encode compact 256kbps MP3 to public/audio/ep04/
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
            seed=400 + int(ch["num"]),
            tension=float(ch["tension"]),
        )
        ch_bgm_mp3 = AUDIO_DIR / f"{ch_id}_bgm.mp3"
        encode_wav_to_mp3(ch_bgm_wav, ch_bgm_mp3, bitrate="256k")

        words_local: list[dict[str, Any]] = []
        seg_timings: list[dict[str, Any]] = []
        chapter_markers: list[dict[str, Any]] = []

        for idx, sm in enumerate(seg_meta):
            sp = spans[idx + 1]
            s_start = sp["startSec"]
            s_end = sp["endSec"]
            word_offset = len(words_local)

            for m in sm["markers"]:
                chapter_markers.append(
                    {
                        "id": f"b{len(chapter_markers) + 1:02d}_{m['role']}",
                        "role": m["role"],
                        "wordIndex": word_offset + int(m["wordIndex"]),
                    }
                )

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

        # Build exact contiguous beats[] aligned to raw unsplit word timestamps before caption splitting
        beats = build_beats_from_words(
            words=words_local,
            markers=chapter_markers,
            total_frames=ch_frames,
            fps=FPS,
            min_beat_frames=180,
        )

        chapter_records.append(
            {
                "id": ch_id,
                "num": ch["num"],
                "title": ch["title"],
                "subtitle": ch["subtitle"],
                "narrationFile": f"audio/ep04/{ch_id}_narration.mp3",
                "bgmFile": f"audio/ep04/{ch_id}_bgm.mp3",
                "durationSec": ch_dur_sec,
                "durationFrames": ch_frames,
                "masterStartSec": round(master_cursor_sec, 3),
                "masterStartFrame": int(round(master_cursor_sec * FPS)),
                "segments": seg_timings,
                "beats": beats,
                "words": _format_caption_words(words_local),
            }
        )
        master_cursor_sec += ch_dur_sec

    # Synthesize 2 Native 9:16 Teasers (256kbps MP3 in public/audio/ep04/) with beats[]
    teaser_records: dict[str, Any] = {}
    for ts in TEASERS:
        tid = ts["id"]
        t_wav = WAV_WORK_DIR / f"{tid}_narration.wav"
        t_json = SEG_CACHE_DIR / f"{tid}.json"
        _, t_markers = parse_beat_markers(ts["text"])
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
        dur = round(float(info["durationSec"]) + 0.9, 3)
        frames = int(math.ceil(dur * FPS))

        t_nar_mp3 = AUDIO_DIR / f"{tid}_narration.mp3"
        encode_wav_to_mp3(t_wav, t_nar_mp3, bitrate="256k")

        t_bgm_wav = WAV_WORK_DIR / f"{tid}_bgm.wav"
        build_chapter_ambient_bgm(
            dst_wav=t_bgm_wav,
            duration_sec=dur + 0.6,
            root_hz=float(ts["bgmRootHz"]),
            seed=940 if tid == "teaser1" else 941,
            tension=float(ts["tension"]),
        )
        t_bgm_mp3 = AUDIO_DIR / f"{tid}_bgm.mp3"
        encode_wav_to_mp3(t_bgm_wav, t_bgm_mp3, bitrate="256k")

        t_beats = build_beats_from_words(
            words=info["words"],
            markers=t_markers,
            total_frames=frames,
            fps=FPS,
            min_beat_frames=120,
        )

        teaser_records[tid] = {
            "id": tid,
            "title": ts["title"],
            "narrationFile": f"audio/ep04/{tid}_narration.mp3",
            "bgmFile": f"audio/ep04/{tid}_bgm.mp3",
            "durationSec": dur,
            "durationFrames": frames,
            "engine": info["engine"],
            "account": info["account"],
            "beats": t_beats,
            "words": _format_caption_words(info["words"]),
        }

    total_master_frames = sum(c["durationFrames"] for c in chapter_records)
    timeline = {
        "episodeCode": "EP04",
        "title": "How Stealth Bombers Hide From Radar — The Impossible Physics of Invisibility",
        "openingArchetype": "LiveFootageKineticSlam",
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
    }
    (DATA_DIR / "ep04_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['title'].title()}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP04",
        "primaryTitle": "How Stealth Bombers Hide From Radar — The Impossible Physics of Invisibility",
        "abTitles": [
            "How a 150-Ton Stealth Bomber Shrinks to the Size of a Bumblebee on Radar",
            "The Impossible Physics Making Stealth Bombers Vanish From Radar",
        ],
        "openingArchetype": "LiveFootageKineticSlam",
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "A B-2 Spirit stealth bomber spans 52 meters and weighs 150 metric tons—yet on enemy air-defense radar, "
            "it shrinks to roughly 0.001 square meters: the exact electromagnetic echo of a bumblebee.\n\n"
            "In this Blueprint Earth v6 engineering deep dive, we break down the real physics of radar invisibility: "
            "the 1962 Soviet edge-wave equation that turned sharp angles into deflection mirrors, quarter-wavelength iron-ferrite RAM coatings that convert radio waves into silent heat, "
            "serpentine S-ducts hiding spinning titanium turbofans past -38 dB attenuation, dorsal infrared exhaust troughs, "
            "quad-redundant 40 Hz flight computers stabilizing a tailless wing, and the fourth-root radar range war leading into the B-21 Raider.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #StealthBomber #RadarPhysics #AerospaceEngineering #B2Spirit #B21Raider #HowItWorks"
        ),
        "youtubeTags": [
            "how stealth bombers hide from radar",
            "B-2 Spirit stealth physics",
            "radar cross section explained",
            "S-duct jet intake stealth",
            "radar absorbent material RAM",
            "B-21 Raider engineering",
            "tailless flying wing fly by wire",
            "Blueprint Earth",
            "aerospace engineering documentary",
        ],
        "facebookLongCaption": (
            "A 52-meter, 150-ton stealth bomber reflects less radar energy than a single bumblebee (0.001 m²). "
            "It isn't black paint—it is a 1962 Soviet edge-wave equation, serpentine S-ducts trapping radio waves past -38 dB, "
            "iron-ball ferrite coatings turning microwaves into silent heat, and 40 Hz flight computers balancing an aircraft with no tail. "
            "Open the full blueprint on Blueprint Earth. #BlueprintEarth #AerospaceEngineering #StealthPhysics #B2Spirit"
        ),
        "facebookReelsCaption1": (
            "How does a 150-ton stealth bomber shrink to the radar echo of a bumblebee? "
            "Deflection geometry + iron-ball radar-eating coatings + serpentine S-ducts dropping engine echoes past -38 dB! "
            "Watch the full physics breakdown on Blueprint Earth. #BlueprintEarth #StealthBomber #Engineering #Physics"
        ),
        "facebookReelsCaption2": (
            "Why do stealth bombers have NO tailfin? Because 90-degree vertical tails act like giant radar mirrors—but deleting the tail makes a flying wing flip in 0.4 seconds without 4 voting computers firing 40 times per second! "
            "Full breakdown on Blueprint Earth. #BlueprintEarth #Aerospace #Stealth #Engineering"
        ),
    }
    (FINAL_DIR / "Ep04_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

    summary = {
        "totalMasterSec": timeline["totalDurationSec"],
        "totalMasterFrames": total_master_frames,
        "chapters": [
            {
                "id": c["id"],
                "sec": c["durationSec"],
                "frames": c["durationFrames"],
                "beatCount": len(c["beats"]),
                "beatRoles": [b["role"] for b in c["beats"]],
                "engines": [s["engine"] for s in c["segments"]],
            }
            for c in chapter_records
        ],
        "teasers": {
            k: {
                "sec": v["durationSec"],
                "frames": v["durationFrames"],
                "beatCount": len(v["beats"]),
                "engine": v["engine"],
            }
            for k, v in teaser_records.items()
        },
        "mp3Files": sorted([p.name for p in AUDIO_DIR.glob("*.mp3")]),
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
