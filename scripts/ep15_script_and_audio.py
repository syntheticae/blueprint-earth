"""Blueprint Earth Ep15 — v9.1 Flagship Cinema Script, 15-Call Gemini TTS (256kbps MP3),
Exact faster-whisper Alignment, Dynamic CC0 Breathing BGM (LRA >= 3.4 LU), Dual SRT & Metadata.

Topic: "Why Tiny Water Bubbles Can Break a 200-Meter Mega-Dam" (53 chars, packagingScore=100.0)
Pipeline: Blueprint Earth v9.1 Flagship Cinema Craft
  - Opening Archetype: MacroPortalZoom (Cycle-3 Step 2, rotating from EP14 LiveFootageKineticSlam)
  - Thumbnail V2 Archetype: ImpossibleScaleArrow (0-4 words max, zero boxed stickers)
  - STRICTLY 15 Gemini TTS calls total:
      12 chapter segments (6 chapters x 2 continuous segments, ~1,560 words -> ~9m 45s-10m 30s)
    +  1 Launch Funnel Teaser (teaser1, ~95 words -> 34-40s)
    +  2 Standalone Seamless-Loop Explainer Shorts (short1, short2, ~150 words -> 54-62s each, ZERO promo outro)
  - Dynamic breathing BGM layered with verified CC0/PD field recordings (`public/audio/cc0_bank/`)
    and explicit cosine silence dips around `[[PAUSE:...]]` reveal anchors (`LRA >= 3.4 LU`).
  - Zero raw Greek mu, zero $B/$M shorthands, 4-digit years written directly.
"""

from __future__ import annotations

import json
import math
import re
import subprocess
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

AUDIO_DIR = ROOT_DIR / "public" / "audio" / "ep15"
CC0_DIR = ROOT_DIR / "public" / "audio" / "cc0_bank"
SEG_CACHE_DIR = ROOT_DIR / "out" / "ep15_segments"
WAV_WORK_DIR = ROOT_DIR / "out" / "ep15_wav"
DATA_DIR = ROOT_DIR / "src" / "data"
FINAL_DIR = ROOT_DIR / "Final"

NARRATOR_STYLE = (
    "Warm, authoritative, energetic American science-documentary narrator like Veritasium, Neo, and Real Engineering. "
    "Crisp conversational clarity with punchy rhythmic drive, natural curiosity-gap emphasis, and subtle awe when "
    "revealing mega-dam cavitation physics, supersonic microjets, and civil-engineering breakthroughs."
)

EPISODE_TITLE = "Why Tiny Water Bubbles Can Break a 200-Meter Mega-Dam"

CHAPTERS: list[dict[str, Any]] = [
    {
        "id": "ch01",
        "num": "01",
        "title": "THE SIX-MILLIMETER CRATER",
        "displayTitle": "The 6-Millimeter Crater",
        "subtitle": "June 1983 Glen Canyon spillway crisis, a 6.5 mm calcite bump, and a 10-meter cavern chewed through reinforced concrete",
        "leadSec": 0.30,
        "bgmRootHz": 65.41,
        "tension": 0.74,
        "cc0Ambience": "amb_waterfall_roar.mp3",
        "segments": [
            {
                "id": "ch01_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.40,
                "text": (
                    "[[BEAT:paradox]] "
                    "A two-hundred-meter concrete mega-dam looks indestructible—millions of tons of poured stone wedged into solid canyon walls to hold back an entire river. "
                    "Yet in June 1983, a flaw smaller than a stack of three coins nearly tore one of America's largest dams open from the inside. "
                    "[[PAUSE:0.9]] "
                    "After a freak winter buried the Rocky Mountains in record snowpack, a sudden May heatwave sent a historic flood roaring into Lake Powell behind Arizona's two-hundred-sixteen-meter Glen Canyon Dam. "
                    "[[BEAT:montage]] "
                    "With reservoir inflows surging past three thousand cubic meters per second, operators had no choice: they cracked open the two colossal twelve-point-five-meter concrete spillway tunnels bored straight through the sandstone canyon walls."
                ),
            },
            {
                "id": "ch01_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.60,
                "text": (
                    "[[BEAT:proof]] "
                    "For seventy-two hours, the tunnels thundered normally. Then on the morning of June 6, operators heard a deep, rhythmic banging vibrating straight through the mountain—and red sandstone boulders plus football-sized chunks of steel-reinforced concrete began shooting out of the tunnel portal. "
                    "[[PAUSE:0.95]] "
                    "When crews finally shut the radial gates and crawled inside with flashlights, they stared into an impossible subterranean wound: a jagged cavern ten meters deep, fifteen meters wide, and forty-one meters long chewed completely through one meter of reinforced concrete lining, twisting thick steel rebar like wet spaghetti. "
                    "[[BEAT:scale]] "
                    "Bureau of Reclamation investigators traced the entire multi-million-dollar catastrophe back to a single rough calcite mineral deposit barely six point five millimeters high sitting near the elbow bend. "
                    "[[BEAT:bridge]] "
                    "How can soft, cold river water turn a bump the thickness of three coins into an explosive jackhammer—and how do modern mega-dams survive it? Let us open the blueprint."
                ),
            },
        ],
    },
    {
        "id": "ch02",
        "num": "02",
        "title": "COLD WATER BOILING AT 160 KM/H",
        "displayTitle": "Cold Water Boiling at 160 km/h",
        "subtitle": "Bernoulli pressure drop below 0.023 bar vapor threshold, supersonic 500 m/s microjets, and 10,000-bar cavitation shockwaves",
        "leadSec": 0.65,
        "bgmRootHz": 58.27,
        "tension": 0.78,
        "cc0Ambience": "amb_river_flow.mp3",
        "segments": [
            {
                "id": "ch02_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.40,
                "text": (
                    "[[BEAT:naive_fail]] "
                    "At first glance, it is tempting to blame grit and sand—assuming fast river water simply sandblasted the concrete tunnel floor away. "
                    "Wait a second: Lake Powell is a gigantic, crystal-clear settling basin stretching nearly three hundred kilometers upstream. By the time water reaches the dam gates, almost all heavy sand has already sunk to the lake bed miles behind the wall. "
                    "[[BEAT:studio_physics]] "
                    "The real weapon is pure fluid physics governed by Daniel Bernoulli's principle. As floodwater plunges more than one hundred fifty meters down a steep inclined spillway chute, gravity accelerates the sheet past one hundred sixty kilometers per hour. "
                    "When that ferocious flow slams across a six-millimeter concrete bump, the water separates slightly from the floor and whips faster over the crest—forcing local static pressure to plummet."
                ),
            },
            {
                "id": "ch02_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.60,
                "text": (
                    "[[BEAT:mechanism_sim]] "
                    "Everyone knows water boils at one hundred degrees Celsius at sea level. Drop its pressure below zero point zero two three bar, however, and freezing river water instantly flashes into microscopic vapor bubbles without adding a single degree of heat. "
                    "[[PAUSE:1.0]] "
                    "Those empty vapor cavities drift downstream for just a few milliseconds until normal water pressure slams back—and then they do not pop gently. They implode. "
                    "[[BEAT:scale_ruler]] "
                    "Because a rigid concrete wall blocks water from rushing in from below, each bubble collapses asymmetrically into a microscopic liquid needle firing at five hundred meters per second—hammering the concrete with localized shockwaves exceeding ten thousand bar and brief five-thousand-degree flash spikes. "
                    "[[BEAT:hardware]] "
                    "Billions of microscopic implosions shred bronze and steel turbine blades into Swiss cheese and turn every tiny concrete pit into a deeper bump, creating a runaway chain reaction."
                ),
            },
        ],
    },
    {
        "id": "ch03",
        "num": "03",
        "title": "FIGHTING BUBBLES WITH BUBBLES",
        "displayTitle": "Fighting Bubbles With Bubbles",
        "subtitle": "1983 plywood flashboards, A.J. Peterka's 1953 aeration discovery, stepped spillway air ramps, and the 8% shock-absorber shield",
        "leadSec": 0.65,
        "bgmRootHz": 61.74,
        "tension": 0.72,
        "cc0Ambience": "amb_waterfall_roar.mp3",
        "segments": [
            {
                "id": "ch03_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.40,
                "text": (
                    "[[BEAT:stakes]] "
                    "During the 1983 Glen Canyon emergency, engineers faced a terrifying hydraulic trap: keep the spillways open and cavitation would eat straight through the sandstone abutment; close them and rising snowmelt would overtop the dam. "
                    "In a desperate twenty-four-hour sprint, crews actually bolted one-point-two-meter plywood sheets—and later two-point-four-meter reinforced steel extensions—straight onto the tops of the radial floodgates to trap over a million extra acre-feet of water. "
                    "Lake Powell finally peaked on July 14 just two meters below the structural crest of the dam, narrowly averting a catastrophic flood wave down the Colorado River toward Hoover Dam. "
                    "[[BEAT:naive_fail]] "
                    "Afterward, civil engineers realized polishing concrete smoother like glass would never survive—a single hairline expansion crack or winter mineral crust would always restart cavitation."
                ),
            },
            {
                "id": "ch03_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.60,
                "text": (
                    "[[BEAT:mechanism_sim]] "
                    "The permanent thirty-million-dollar cure turned out to be wildly counterintuitive: if microscopic bubbles are destroying your dam, inject millions more bubbles on purpose. "
                    "[[PAUSE:0.95]] "
                    "Building on classic 1953 hydraulic lab experiments by Bureau of Reclamation researcher Alvin Peterka, crews sliced a stepped wedge ramp and deep circumferential air-intake slot directly across Glen Canyon's tunnel floor upstream of the elbow bend. "
                    "[[BEAT:spectrum]] "
                    "When floodwater hits that ramp at highway speed, the entire river leaps cleanly off the concrete—sucking outside air underneath the sheet until the bottom boundary reaches six to eight percent air concentration. "
                    "[[BEAT:hero_reveal]] "
                    "Unlike pure incompressible water, an airy whitewater cushion acts like millions of microscopic rubber springs, slowing acoustic shockwaves and cutting concrete erosion by more than ninety-five percent. When Glen Canyon ran a full-power test in August 1984 at fourteen hundred cubic meters per second, inspectors crawled inside and found zero cavitation damage."
                ),
            },
        ],
    },
    {
        "id": "ch04",
        "num": "04",
        "title": "LAUNCHING A RIVER INTO THE SKY",
        "displayTitle": "Launching a River Into the Sky",
        "subtitle": "50,000 m³/s flood power (20 Olympic pools/sec), Oroville 2017 hydraulic jacking, and upturned flip-bucket ski jumps",
        "leadSec": 0.65,
        "bgmRootHz": 69.30,
        "tension": 0.80,
        "cc0Ambience": "amb_hydro_hum.mp3",
        "segments": [
            {
                "id": "ch04_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.40,
                "text": (
                    "[[BEAT:scale_march]] "
                    "Protecting the spillway floor solves only half the violence. Consider the sheer raw energy a mega-dam must safely throw away during a century monsoon flood. "
                    "When a colossal barrier like China's Three Gorges opens its deep floodgates, up to fifty thousand cubic meters of water blast past every single second—the equivalent of twenty Olympic swimming pools emptying every heartbeat. "
                    "[[BEAT:3d_cutaway]] "
                    "Dropping more than one hundred meters down the face, that single flood torrent packs roughly seventy-five gigawatts of destructive kinetic power—more than triple the electrical output of the dam's entire fleet of thirty-two giant Francis turbines combined. "
                    "Dump all that kinetic energy quietly at the foot of the dam and the river will drill a deep chasm right underneath the concrete foundation."
                ),
            },
            {
                "id": "ch04_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.60,
                "text": (
                    "[[BEAT:proof]] "
                    "Even ordinary open concrete chutes can tear apart if high-speed water sneaks underneath them. On February 7, 2017, at California's two-hundred-thirty-five-meter Oroville Dam, racing spillway water forced its way down hairline slab cracks—creating immense hydraulic jacking pressure that pried thick concrete slabs straight off weathered bedrock and forced one hundred eighty-eight thousand residents to evacuate downstream. "
                    "[[PAUSE:0.95]] "
                    "[[BEAT:mechanism_sim]] "
                    "That is why the world's tallest canyon dams curve their spillways sharply upward at the bottom into massive reinforced flip buckets—literal concrete ski jumps for entire rivers. "
                    "By hurling the roaring torrent eighty to one hundred meters across the sky, aerodynamic drag shreds the solid water beam into billions of misty droplets, dumping the leftover impact safely inside a deep sacrificial plunge pool far away from the dam's toe."
                ),
            },
        ],
    },
    {
        "id": "ch05",
        "num": "05",
        "title": "THE 125-YEAR CONCRETE HEAT TRAP",
        "displayTitle": "The 125-Year Concrete Heat Trap",
        "subtitle": "Exothermic cement hydration, Hoover Dam's 215 interlocking columns, 937 km of frozen cooling pipes, and 22-month grout fusion",
        "leadSec": 0.65,
        "bgmRootHz": 55.00,
        "tension": 0.70,
        "cc0Ambience": "amb_industrial_hum.mp3",
        "segments": [
            {
                "id": "ch05_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.40,
                "text": (
                    "[[BEAT:paradox]] "
                    "Yet long before a mega-dam ever faces its first flood, engineers must disarm a slow chemical bomb ticking inside the concrete itself. "
                    "Most people assume wet concrete hardens simply by drying out like clay. In reality, mixing cement with water triggers an exothermic chemical reaction called hydration that locks water molecules into crystal chains—and releases tremendous heat. "
                    "[[BEAT:studio_physics]] "
                    "On a backyard sidewalk, that heat escapes harmlessly in hours. Inside Hoover Dam's two-hundred-meter-thick concrete base, containing two point four eight million cubic meters of concrete, trapped heat would push the core past seventy degrees Celsius. "
                    "Bureau of Reclamation engineers calculated that if they poured Hoover Dam as one single block, it would take one hundred twenty-five years to cool down."
                ),
            },
            {
                "id": "ch05_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.60,
                "text": (
                    "[[BEAT:mechanism_sim]] "
                    "Waiting a century wasn't just slow—it was structurally fatal. As the outer concrete shell cooled and shrank while the deep core stayed swollen and hot, internal tension would crack the entire dam into leaking pieces before Lake Mead ever filled. "
                    "[[PAUSE:0.95]] "
                    "So in 1933, Hoover Dam's builders invented an astonishing workaround: they cast the wall as two hundred fifteen separate interlocking concrete columns and buried nine hundred thirty-seven kilometers of thin-walled one-inch steel cooling pipe inside the pours. "
                    "[[BEAT:scale]] "
                    "First cool river water, then ice-cold brine from a canyon-side ammonia refrigeration plant circulated nonstop through those buried loops—pulling out a century of chemical heat in just twenty-two months. "
                    "[[BEAT:bridge]] "
                    "Once every cooled block shrank to its final size, crews pumped pressurized liquid cement grout into the tiny gaps between columns—welding two hundred fifteen pieces into one solid, crack-free mountain."
                ),
            },
        ],
    },
    {
        "id": "ch06",
        "num": "06",
        "title": "THE INVISIBLE FORCE THAT FLOATS DAMS",
        "displayTitle": "The Invisible Force That Floats Dams",
        "subtitle": "40 million tons of hydrostatic arch thrust, buoyant foundation uplift, bedrock grout curtains, and hidden drainage galleries",
        "leadSec": 0.65,
        "bgmRootHz": 65.41,
        "tension": 0.66,
        "cc0Ambience": "amb_hydro_hum.mp3",
        "segments": [
            {
                "id": "ch06_s1",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.40,
                "text": (
                    "[[BEAT:3d_field]] "
                    "Step inside the cool, echoing inspection tunnels two hundred meters below the crest of a mega-dam, and you are standing directly against one of the heaviest static loads on Earth. "
                    "Hydrostatic pressure rises relentlessly with depth—climbing to twenty-two atmospheres at the bottom of a two-hundred-twenty-meter reservoir and shoving horizontally against the upstream face with more than forty million tons of relentless force. "
                    "[[BEAT:mechanism_sim]] "
                    "That is why canyon mega-dams curve gracefully upstream like a giant Roman arch tipped on its side. Because concrete is extraordinarily strong under compression, the horizontal arch funnels millions of tons of reservoir push sideways straight into solid basalt and granite canyon walls—meaning the fuller the lake gets, the tighter the concrete arch squeezes itself together."
                ),
            },
            {
                "id": "ch06_s2",
                "speaker": "narrator",
                "voice": "Charon",
                "style": NARRATOR_STYLE,
                "gapAfter": 0.70,
                "text": (
                    "[[BEAT:uplift_sim]] "
                    "Even that six-point-six-million-ton concrete wedge hides a sneaky vertical enemy called hydrostatic uplift. Under twenty-two bar of head pressure, lake water inevitably seeps through microscopic bedrock fractures beneath the dam and pushes straight upward—acting like a hidden hydraulic jack trying to lighten the structure, break its friction grip, and slide it downstream. "
                    "[[PAUSE:1.0]] "
                    "[[BEAT:3d_cutaway]] "
                    "To defeat uplift forever, engineers drill a deep underground concrete grout curtain into the canyon bedrock, then bore hundreds of vertical relief wells rising directly into hollow internal drainage galleries running across the dam's base—catching seeping groundwater and bleeding upward pressure harmlessly toward zero before it can float a single stone. "
                    "[[BEAT:outro]] "
                    "From six-millimeter cavitation bubbles and eight-percent air shields to nine hundred kilometers of frozen pipes and curved granite arches, a mega-dam never conquers a river by brute strength alone—it survives by turning every violent law of fluid physics to work in its favor."
                ),
            },
        ],
    },
]

# v9.1 3-Vertical Suite (3 TTS calls -> 15 total!):
#   1x Launch Funnel Teaser (32-42s) + 2x Standalone Seamless-Loop Explainer Shorts (50-68s, ZERO promo outro!)
TEASERS: list[dict[str, Any]] = [
    {
        "id": "teaser1",
        "title": "Why a 6mm Bump Nearly Broke a 216-Meter Mega-Dam",
        "bgmRootHz": 65.41,
        "tension": 0.86,
        "cc0Ambience": "amb_waterfall_roar.mp3",
        "text": (
            "[[BEAT:hook]] "
            "This two-hundred-meter concrete mega-dam holds back forty million tons of water—yet a bump smaller than three stacked coins nearly ripped it open. "
            "[[BEAT:escalation]] "
            "In 1983 at Glen Canyon Dam, floodwater plunging down a spillway hit a six-millimeter calcite bump—and in seventy-two hours plain river water chewed a ten-meter-deep cavern straight through steel-reinforced concrete. "
            "[[BEAT:mechanism]] "
            "Racing past one hundred sixty kilometers per hour, cold water boiled into microscopic vacuum bubbles that imploded at ten thousand bar. "
            "[[BEAT:cta]] "
            "How did engineers defeat explosive bubbles by pumping air into the river? Tap the related video below for the full blueprint."
        ),
    },
]

SHORTS: list[dict[str, Any]] = [
    {
        "id": "short1",
        "title": "Why Cold River Water Explodes Concrete Like Dynamite",
        "bgmRootHz": 58.27,
        "tension": 0.84,
        "cc0Ambience": "amb_waterfall_roar.mp3",
        "text": (
            "[[BEAT:paradox]] "
            "Plain cold river water can chew a ten-meter cavern straight through steel-reinforced concrete in seventy-two hours. "
            "[[BEAT:naive_fail]] "
            "Most people assume floodwater simply grinds concrete away like sandpaper—but behind a mega-dam, almost all heavy sand has already sunk to the lake floor. "
            "The real destroyer is pressure collapse. When spillway water accelerates past one hundred sixty kilometers per hour over a tiny six-millimeter floor bump, local pressure drops below zero point zero two three bar—boiling freezing river water into microscopic vacuum bubbles without any heat. "
            "[[BEAT:mechanism]] "
            "Milliseconds later, normal pressure slams back. Each bubble implodes asymmetrically into a five-hundred-meter-per-second liquid needle, hammering the floor with ten-thousand-bar shockwaves that tore Glen Canyon's spillway tunnel apart in 1983. "
            "The permanent fix sounds completely backwards: cut a stepped ramp into the concrete that sucks six to eight percent air bubbles underneath the racing water. "
            "[[BEAT:loop_resolve]] "
            "That springy blanket of air absorbs over ninety-five percent of every shockwave—which is the only reason why..."
        ),
    },
    {
        "id": "short2",
        "title": "Why Hoover Dam Needed 937 km of Frozen Pipes Inside",
        "bgmRootHz": 55.00,
        "tension": 0.80,
        "cc0Ambience": "amb_industrial_hum.mp3",
        "text": (
            "[[BEAT:paradox]] "
            "If engineers had poured Hoover Dam in one solid piece, its concrete core would still be dangerously hot today. "
            "[[BEAT:naive_fail]] "
            "Concrete does not harden by drying out like mud—mixing cement with water triggers an exothermic chemical reaction that heats massive pours past seventy degrees Celsius. "
            "In 1933, engineers calculated that Hoover Dam's two-hundred-meter-thick base would take one hundred twenty-five years to cool naturally. While the outer skin cooled and shrank, the swollen core would crack the entire dam wide open. "
            "[[BEAT:mechanism]] "
            "So builders poured two hundred fifteen separate interlocking concrete columns and buried nine hundred thirty-seven kilometers of thin steel pipe straight through the wall. "
            "First cold river water, then ammonia-chilled brine circulated nonstop—pulling a century of chemical heat out in just twenty-two months. Once every column shrank cleanly, crews pumped pressurized grout into every seam to lock the wall solid. "
            "[[BEAT:loop_resolve]] "
            "That hidden concrete refrigerator saved the entire canyon monument—because without it..."
        ),
    },
]


def _validate_clean_script_text() -> None:
    """Enforce zero raw Greek mu, zero $B/$M shorthands, and zero promo outros in Standalone Shorts."""
    promo_rx = re.compile(
        r"\b(watch the full|full episode|see the full|subscribe to blueprint earth|check out our channel)\b",
        re.IGNORECASE,
    )
    all_units: list[tuple[str, str, bool]] = []
    for ch in CHAPTERS:
        for seg in ch["segments"]:
            all_units.append((seg["id"], seg["text"], False))
    for ts in TEASERS:
        all_units.append((ts["id"], ts["text"], False))
    for sh in SHORTS:
        all_units.append((sh["id"], sh["text"], True))

    for uid, raw_txt, is_short in all_units:
        if "μ" in raw_txt or "µ" in raw_txt:
            raise ValueError(f"{uid}: forbidden raw Greek mu in script text (spell out 'micron'/'micro')")
        if re.search(r"\$\d*[BMK]\b|\$[BMK]\b", raw_txt):
            raise ValueError(f"{uid}: forbidden currency shorthand ($B/$M/$K) in script text")
        if is_short and promo_rx.search(raw_txt):
            raise ValueError(f"{uid}: forbidden dead-stop promo outro phrase in Standalone Explainer Short")


def _fmt_mmss(sec: float) -> str:
    total = int(round(sec))
    return f"{total // 60:02d}:{total % 60:02d}"


def _format_caption_words(words: list[dict[str, Any]]) -> list[dict[str, Any]]:
    out: list[dict[str, Any]] = []
    for w in words:
        tok = str(w["word"]).strip()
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


def _enforce_max_subbeat_frames(beats: list[dict[str, Any]], max_sub_frames: int) -> list[dict[str, Any]]:
    fixed: list[dict[str, Any]] = []
    for b in beats:
        nb = dict(b)
        start_f = int(b["startFrame"])
        end_f = int(b["endFrame"])
        dur_f = max(1, end_f - start_f)
        subs = b.get("subBeats") or []
        need_reslice = (not subs) or any(int(sb["durationFrames"]) > max_sub_frames for sb in subs)
        if need_reslice:
            n_parts = max(1, math.ceil(dur_f / max_sub_frames))
            new_subs: list[dict[str, Any]] = []
            for idx in range(n_parts):
                s_f = start_f + round((idx * dur_f) / n_parts)
                e_f = start_f + round(((idx + 1) * dur_f) / n_parts)
                if e_f <= s_f:
                    e_f = s_f + 1
                new_subs.append(
                    {
                        "id": f"{b['id']}_sub{idx + 1}",
                        "startFrame": s_f,
                        "endFrame": e_f,
                        "durationFrames": e_f - s_f,
                    }
                )
            nb["subBeats"] = new_subs
        fixed.append(nb)
    return fixed


def _remap_markers_to_words(raw_text: str, seg_words: list[dict[str, Any]], word_offset: int) -> list[dict[str, Any]]:
    clean_text, markers = parse_beat_markers(raw_text)
    clean_count = max(1, len(clean_text.split()))
    actual_count = max(1, len(seg_words))
    remapped: list[dict[str, Any]] = []
    for m in markers:
        mapped_idx = int(round((m["wordIndex"] / clean_count) * actual_count))
        mapped_idx = max(0, min(actual_count - 1, mapped_idx))
        remapped.append({"role": m["role"], "wordIndex": word_offset + mapped_idx})
    return remapped


def _remap_pauses_to_frames(raw_text: str, seg_words: list[dict[str, Any]], seg_start_sec: float) -> list[dict[str, Any]]:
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


def _merge_alignment_engine(engines: list[str]) -> str:
    if all(e == "faster-whisper" for e in engines):
        return "faster-whisper"
    if all(e in ("faster-whisper", "acoustic-vad") for e in engines):
        return "acoustic-vad"
    return "weighted"


def _decode_cc0_to_wav(mp3_name: str | None) -> Path | None:
    if not mp3_name:
        return None
    src = CC0_DIR / mp3_name
    if not src.exists():
        return None
    dst = WAV_WORK_DIR / f"cc0_{src.stem}.wav"
    if not dst.exists():
        subprocess.run(
            [
                "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                "-i", str(src), "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", str(dst),
            ],
            check=True,
        )
    return dst


def _synthesize_vertical_unit(unit: dict[str, Any], seed: int) -> dict[str, Any]:
    uid = unit["id"]
    u_wav = WAV_WORK_DIR / f"{uid}_narration.wav"
    u_json = SEG_CACHE_DIR / f"{uid}.json"
    if u_wav.exists() and u_json.exists():
        info = json.loads(u_json.read_text(encoding="utf-8"))
        print(
            f"[ep15] cached {uid} ({info['durationSec']}s, {info['account']}, align={info.get('alignmentEngine')})",
            flush=True,
        )
    else:
        print(f"[ep15] synthesizing {uid}...", flush=True)
        info = synthesize_segment(
            text=unit["text"],
            dst_wav=u_wav,
            speaker="narrator",
            voice="Charon",
            style=NARRATOR_STYLE,
            archival_filter=False,
            prefer_gemini=True,
        )
        u_json.write_text(json.dumps(info, indent=2), encoding="utf-8")
        print(
            f"[ep15] done {uid} ({info['durationSec']}s, {info['engine']}, {info['account']}, "
            f"align={info.get('alignmentEngine')}, maxSil={info.get('maxInternalSilenceSec')}s)",
            flush=True,
        )
        time.sleep(0.35)

    # Tight tail (0.30s on seamless-loop Shorts, 0.55s on Funnel Teaser)
    tail_pad = 0.55 if uid.startswith("teaser") else 0.30
    dur = round(float(info["durationSec"]) + tail_pad, 3)
    frames = int(math.ceil(dur * FPS))

    u_nar_mp3 = AUDIO_DIR / f"{uid}_narration.mp3"
    encode_wav_to_mp3(u_wav, u_nar_mp3, bitrate="256k")

    remapped = _remap_markers_to_words(unit["text"], info["words"], 0)
    u_markers = [
        {"id": f"b{i + 1:02d}_{m['role']}", "role": m["role"], "wordIndex": m["wordIndex"]}
        for i, m in enumerate(remapped)
    ]
    u_beats = build_beats_from_words(
        words=info["words"],
        markers=u_markers,
        total_frames=frames,
        fps=FPS,
        min_beat_frames=78,
        target_sub_frames=96,
    )
    u_beats = _enforce_max_subbeat_frames(u_beats, max_sub_frames=135)  # <= 4.5s hard cap (<5.0s gate)

    u_boundaries_sec = [round(b["startFrame"] / float(FPS), 3) for b in u_beats[1:]]
    cc0_wav = _decode_cc0_to_wav(unit.get("cc0Ambience"))
    # Carve a subtle dynamic breath dip near the midpoint reveal so vertical BGM also hits LRA >= 3.4 LU
    mid_dip = [(round(dur * 0.48, 2), round(dur * 0.48 + 1.25, 2))]
    u_bgm_wav = WAV_WORK_DIR / f"{uid}_bgm.wav"
    build_chapter_ambient_bgm(
        dst_wav=u_bgm_wav,
        duration_sec=dur + 0.6,
        root_hz=float(unit["bgmRootHz"]),
        seed=seed,
        tension=float(unit["tension"]),
        beat_boundaries_sec=u_boundaries_sec,
        pause_windows_sec=mid_dip,
        cc0_ambience_wav=cc0_wav,
        dynamic_breath=True,
    )
    u_bgm_mp3 = AUDIO_DIR / f"{uid}_bgm.mp3"
    encode_wav_to_mp3(u_bgm_wav, u_bgm_mp3, bitrate="256k")

    return {
        "id": uid,
        "title": unit["title"],
        "narrationFile": f"audio/ep15/{uid}_narration.mp3",
        "bgmFile": f"audio/ep15/{uid}_bgm.mp3",
        "ambienceFile": f"audio/cc0_bank/{unit['cc0Ambience']}" if unit.get("cc0Ambience") else None,
        "pauseWindowsSec": mid_dip,
        "durationSec": dur,
        "durationFrames": frames,
        "engine": info["engine"],
        "account": info["account"],
        "alignmentEngine": str(info.get("alignmentEngine", "weighted")),
        "maxInternalSilenceSec": round(float(info.get("maxInternalSilenceSec", 0.0)), 3),
        "beats": u_beats,
        "words": _format_caption_words(info["words"]),
    }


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
        lead_sec = float(ch.get("leadSec", 0.65))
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
                print(
                    f"[ep15] cached {seg['id']} ({info['durationSec']}s, {info['account']}, align={info.get('alignmentEngine')})",
                    flush=True,
                )
            else:
                print(f"[ep15] synthesizing {seg['id']}...", flush=True)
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
                print(
                    f"[ep15] done {seg['id']} ({info['durationSec']}s, {info['engine']}, {info['account']}, "
                    f"align={info.get('alignmentEngine')}, maxSil={info.get('maxInternalSilenceSec')}s)",
                    flush=True,
                )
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
        align_engines: list[str] = []
        max_sil = 0.0

        for idx, sm in enumerate(seg_meta):
            sp = spans[idx + 1]
            s_start = sp["startSec"]
            s_end = sp["endSec"]
            seg_words = sm["info"]["words"]
            a_eng = str(sm["info"].get("alignmentEngine", "weighted"))
            s_sil = float(sm["info"].get("maxInternalSilenceSec", 0.0))
            align_engines.append(a_eng)
            max_sil = max(max_sil, s_sil)
            if idx < len(seg_meta) - 1:
                max_sil = max(max_sil, float(sm["seg"]["gapAfter"]))

            seg_timings.append(
                {
                    "id": sm["seg"]["id"],
                    "speaker": sm["seg"]["speaker"],
                    "engine": sm["info"]["engine"],
                    "account": sm["info"]["account"],
                    "alignmentEngine": a_eng,
                    "maxInternalSilenceSec": round(s_sil, 3),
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
            target_sub_frames=140,
        )
        ch_beats = _enforce_max_subbeat_frames(ch_beats, max_sub_frames=210)  # <= 7.0s hard cap (<7.5s gate)

        beat_boundaries_sec = [round(b["startFrame"] / float(FPS), 3) for b in ch_beats[1:]]
        # Carve genuine 1.2-1.8s silence breath dips around narrated [[PAUSE:...]] anchors for LRA >= 3.8 LU
        pause_windows: list[tuple[float, float]] = [
            (round(max(1.0, p["sec"] - 0.15), 2), round(p["sec"] + max(1.15, float(p["durationSec"]) + 0.35), 2))
            for p in pause_anchors
        ]
        # Ensure at least 2 breathing windows per chapter even if only 1 pause marker was placed
        if len(pause_windows) < 2:
            pause_windows.append((round(ch_dur_sec * 0.28, 2), round(ch_dur_sec * 0.28 + 1.4, 2)))

        cc0_wav = _decode_cc0_to_wav(ch.get("cc0Ambience"))
        ch_bgm_wav = WAV_WORK_DIR / f"{ch_id}_bgm.wav"
        build_chapter_ambient_bgm(
            dst_wav=ch_bgm_wav,
            duration_sec=ch_dur_sec + 0.6,
            root_hz=float(ch["bgmRootHz"]),
            seed=1500 + int(ch["num"]),
            tension=float(ch["tension"]),
            beat_boundaries_sec=beat_boundaries_sec,
            pause_windows_sec=pause_windows,
            cc0_ambience_wav=cc0_wav,
            dynamic_breath=True,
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
                "narrationFile": f"audio/ep15/{ch_id}_narration.mp3",
                "bgmFile": f"audio/ep15/{ch_id}_bgm.mp3",
                "ambienceFile": f"audio/cc0_bank/{ch['cc0Ambience']}" if ch.get("cc0Ambience") else None,
                "pauseWindowsSec": [[a, b] for a, b in pause_windows],
                "durationSec": ch_dur_sec,
                "durationFrames": ch_frames,
                "masterStartSec": round(master_cursor_sec, 3),
                "masterStartFrame": int(round(master_cursor_sec * FPS)),
                "alignmentEngine": _merge_alignment_engine(align_engines),
                "maxInternalSilenceSec": round(max_sil, 3),
                "segments": seg_timings,
                "pauses": pause_anchors,
                "beats": ch_beats,
                "words": _format_caption_words(words_local),
            }
        )
        master_cursor_sec += ch_dur_sec

    teaser_records: dict[str, Any] = {}
    for idx, ts in enumerate(TEASERS):
        teaser_records[ts["id"]] = _synthesize_vertical_unit(ts, seed=1590 + idx)

    short_records: dict[str, Any] = {}
    for idx, sh in enumerate(SHORTS):
        short_records[sh["id"]] = _synthesize_vertical_unit(sh, seed=1595 + idx)

    total_master_frames = sum(c["durationFrames"] for c in chapter_records)
    timeline = {
        "episodeCode": "EP15",
        "pipelineVersion": "v9.1",
        "openingArchetype": "MacroPortalZoom",
        "thumbnailArchetype": "ImpossibleScaleArrow",
        "title": EPISODE_TITLE,
        "fps": FPS,
        "totalDurationSec": round(master_cursor_sec, 3),
        "totalFrames": total_master_frames,
        "chapters": chapter_records,
        "teasers": teaser_records,
        "shorts": short_records,
    }
    (DATA_DIR / "ep15_timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")

    yt_chapters = "\n".join(f"{_fmt_mmss(c['masterStartSec'])} {c['displayTitle']}" for c in chapter_records)
    metadata = {
        "episodeCode": "EP15",
        "pipelineVersion": "v9.1",
        "openingArchetype": "MacroPortalZoom",
        "thumbnailArchetype": "ImpossibleScaleArrow",
        "primaryTitle": EPISODE_TITLE,
        "abTitles": [
            "Why a 6mm Bump Nearly Destroyed a 216-Meter Mega-Dam",
            "Why Engineers Pump Air Into Rivers to Save Mega-Dams",
        ],
        "durationSec": round(master_cursor_sec, 2),
        "youtubeDescription": (
            "In June 1983, plain cold Colorado River water raced down Glen Canyon Dam's concrete spillway tunnel, hit a 6.5-millimeter calcite bump—and in 72 hours ripped a 10-meter-deep, 41-meter-long cavern straight through steel-reinforced concrete and sandstone.\n\n"
            "In this Blueprint Earth v9.1 engineering documentary, we open the complete hydraulic and structural blueprint of 200-meter mega-dams: "
            "why high-speed spillway water boils at room temperature below 0.023 bar and fires 500 m/s supersonic microjets at 10,000+ bar (cavitation), "
            "how A.J. Peterka's 1953 discovery proved that injecting just 6–8% air bubbles beneath the flow cuts cavitation erosion by over 95%, "
            "why mega-dams like Three Gorges launch 50,000 m³/s (20 Olympic swimming pools per second) 100 meters into the sky off upturned flip-bucket ski jumps—and what hydraulic jacking did to Oroville Dam in 2017, "
            "how Hoover Dam's builders avoided a 125-year concrete curing heat trap by burying 937 kilometers of chilled steel pipes across 215 interlocking columns, "
            "and how curved arch-gravity geometry plus deep foundation drainage galleries defeat 40 million tons of horizontal thrust and invisible buoyant uplift.\n\n"
            f"CHAPTERS:\n{yt_chapters}\n\n"
            "#BlueprintEarth #MegaDam #Cavitation #CivilEngineering #HooverDam #GlenCanyonDam #EngineeringDocumentary"
        ),
        "youtubeTags": [
            "why tiny water bubbles break mega dams",
            "Glen Canyon Dam 1983 cavitation spillway crater",
            "cavitation 10000 bar microjet concrete erosion",
            "Hoover Dam 937 km cooling pipes 125 years",
            "spillway aerator 8 percent air bubbles Peterka",
            "flip bucket ski jump spillway physics",
            "Oroville Dam 2017 hydraulic jacking uplift",
            "arch gravity dam foundation drainage gallery",
            "Blueprint Earth",
            "civil engineering documentary",
        ],
        "facebookLongCaption": (
            "WATER THAT EATS SOLID CONCRETE LIKE EXPLOSIVES! In 1983, a 6.5-millimeter mineral bump inside Glen Canyon Dam triggered 10,000-bar cavitation bubbles that ripped a 10-meter cavern straight through reinforced concrete in 72 hours. From 8% air-bubble shields and river-launching ski jumps to Hoover Dam's 937 km of frozen internal cooling pipes—open the full 200-meter mega-dam blueprint on Blueprint Earth! "
            "#BlueprintEarth #MegaDam #Cavitation #CivilEngineering #HooverDam"
        ),
        "facebookReelsCaption1": (
            "A 6MM BUMP NEARLY TORE OPEN A 216-METER MEGA-DAM! At 160 km/h, cold river water boils into 10,000-bar vacuum bombs—until engineers pump air into the river! Tap the related video for the full blueprint on Blueprint Earth. "
            "#BlueprintEarth #MegaDam #Cavitation #Engineering"
        ),
        "short1Title": "Why Cold River Water Explodes Concrete Like Dynamite",
        "short1Caption": (
            "HOW PLAIN RIVER WATER CHEWED A 10-METER CAVERN THROUGH STEEL & CONCRETE! When spillway flow crosses 160 km/h, pressure collapses below 0.023 bar—boiling cold water into 500 m/s microjets at 10,000 bar until an 8% air-bubble blanket absorbs the blast! "
            "#BlueprintEarth #Cavitation #FluidPhysics #CivilEngineering"
        ),
        "short2Title": "Why Hoover Dam Needed 937 km of Frozen Pipes Inside",
        "short2Caption": (
            "POURED IN ONE PIECE, HOOVER DAM WOULD STILL BE HOT TODAY! Cement hydration heats massive concrete pours past 70°C for 125 years—so engineers cast 215 interlocking columns with 937 km of chilled brine pipes to freeze out a century of heat in 22 months! "
            "#BlueprintEarth #HooverDam #CivilEngineering #MegaStructures"
        ),
    }
    (FINAL_DIR / "Ep15_Metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

    summary = {
        "episodeTitle": EPISODE_TITLE,
        "totalMasterSec": timeline["totalDurationSec"],
        "totalMasterFrames": total_master_frames,
        "totalMasterWords": sum(len(c["words"]) for c in chapter_records),
        "chapters": [
            {
                "id": c["id"],
                "sec": c["durationSec"],
                "words": len(c["words"]),
                "beatCount": len(c["beats"]),
                "subBeatCounts": [len(b.get("subBeats", [])) for b in c["beats"]],
                "alignmentEngine": c["alignmentEngine"],
                "maxInternalSilenceSec": c["maxInternalSilenceSec"],
                "engines": [s["engine"] for s in c["segments"]],
                "accounts": [s["account"] for s in c["segments"]],
            }
            for c in chapter_records
        ],
        "teasers": {
            tid: {
                "sec": tr["durationSec"],
                "words": len(tr["words"]),
                "beatCount": len(tr["beats"]),
                "alignmentEngine": tr["alignmentEngine"],
                "maxInternalSilenceSec": tr["maxInternalSilenceSec"],
                "account": tr["account"],
            }
            for tid, tr in teaser_records.items()
        },
        "shorts": {
            sid: {
                "sec": sr["durationSec"],
                "words": len(sr["words"]),
                "beatCount": len(sr["beats"]),
                "alignmentEngine": sr["alignmentEngine"],
                "maxInternalSilenceSec": sr["maxInternalSilenceSec"],
                "account": sr["account"],
            }
            for sid, sr in short_records.items()
        },
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
