"""Blueprint Earth v2 — Gemini Media Capability Probe & Cinema Visual Asset Pipeline.

Rotates across all 8 Google AI Studio API keys in untracked .env to:
1. Probe active media capabilities (`gemini-3.1-flash-image` / `gemini-nano-banana-2.1`,
   `gemini-omni-1.2-flash` video B-roll, `lyria-3.5` / `lyria-4` documentary score).
2. Generate & cache Chapter 1 + Teaser 1 full-bleed 16:9 cinema plates (`public/media/ep01/*.png`),
   optional hero video B-roll clips (`public/media/ep01/*.mp4`), and optional Lyria cinema score.
3. Any asset that cannot be generated via API keys is reported clearly in JSON so the agent can
   generate it via Antigravity's built-in image-generator subagent with zero manual intervention.

Usage:
  py scripts/media_asset_pipeline.py --probe
  py scripts/media_asset_pipeline.py --ep01-ch01
"""

from __future__ import annotations

import base64
import json
import os
import sys
import time
from pathlib import Path
from typing import Any

from dotenv import load_dotenv
from google import genai

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "out"
MEDIA_DIR = ROOT / "public" / "media" / "ep01"
AUDIO_DIR = ROOT / "public" / "audio" / "ep01"
CAP_FILE = OUT / "media_capabilities.json"

load_dotenv(ROOT / ".env")

STYLE_PREFIX = (
    "Cinematic high-budget BBC Earth x Neo x Real Engineering documentary still frame, "
    "photorealistic editorial cinematography, moody deep ocean obsidian-navy color grade "
    "with crisp cyan and warm amber practical lighting, shot on ARRI Alexa 35 anamorphic lens, "
    "rich atmospheric depth, subtle natural film grain, ultra-sharp focal detail, "
    "ZERO text, ZERO letters, ZERO watermarks, ZERO UI overlays, 16:9 widescreen composition. "
)

EP01_CH01_PLATES: list[dict[str, str]] = [
    {
        "id": "shot01_abyss_cable",
        "prompt": (
            STYLE_PREFIX
            + "Wide dramatic underwater shot 8 kilometers down on the pitch-black abyssal ocean floor: "
            "a single sleek dark-armored submarine fiber optic cable snaking across jagged volcanic basalt seabed silt, "
            "faint cyan bioluminescent data-like rim reflection glinting along the wet cable jacket, "
            "suspended marine snow particles drifting through a narrow cool-white ROV searchlight beam from upper left."
        ),
    },
    {
        "id": "shot02_orbital_satellites",
        "prompt": (
            STYLE_PREFIX
            + "Dramatic low-Earth orbit cinematic view curving over the dark night side of planet Earth, "
            "thin electric-blue atmospheric horizon glow, city lights glittering across Europe and North America below, "
            "two sleek silver communications satellites silhouetted in foreground orbit with subtle sun glint."
        ),
    },
    {
        "id": "shot03_ocean_surface_dive",
        "prompt": (
            STYLE_PREFIX
            + "Split-level moody North Atlantic ocean surface breaking into deep underwater abyss: "
            "stormy dark steel-grey waves crashing above, plunging down through dramatic volumetric cyan-teal god rays "
            "into an endlessly dark pelagic blue-black void beneath."
        ),
    },
    {
        "id": "shot05_financial_datacenter",
        "prompt": (
            STYLE_PREFIX
            + "Moody architectural documentary shot inside a massive global subsea cable landing station and server vault, "
            "rows of matte-black high-density optical patch racks receding in dramatic one-point perspective, "
            "bundles of luminous amber and cyan fiber-optic conduits converging into a heavy floor trunk."
        ),
    },
    {
        "id": "shot06_abyssal_rov_sweep",
        "prompt": (
            STYLE_PREFIX
            + "Cinematic deep-sea ROV camera perspective skimming low across an eerie, silent abyssal silt plain "
            "5 kilometers underwater, twin warm-amber and cool-white submersible floodlights illuminating clouds of fine "
            "sediment stirred near a partially buried armored black undersea cable."
        ),
    },
    {
        "id": "shot07_titanic_abyss",
        "prompt": (
            STYLE_PREFIX
            + "Haunting deep-ocean documentary establishing shot at 3,800 meters depth: the rusted dark silhouette "
            "of a historic sunken ocean liner bow emerging dimly out of murky midnight-blue abyssal haze, "
            "delicate floating marine snow catching a faint distant sonar light beam."
        ),
    },
    {
        "id": "shot08_submarine_crush",
        "prompt": (
            STYLE_PREFIX
            + "Dramatic high-tension industrial macro shot of a dark riveted steel deep-sea submarine pressure hull "
            "buckling inward under immense crushing underwater pressure, violent turbulence bubbles and micro-fractures "
            "illuminated by stark emergency amber rim light in pitch-black water."
        ),
    },
    {
        "id": "shot09_garden_hose_cable",
        "prompt": (
            STYLE_PREFIX
            + "Crisp editorial studio macro photograph on a dark slate engineering workbench: "
            "a 17mm black armored deep-sea submarine fiber optic cable cross-section with glinting copper tube and tiny "
            "glowing glass hair-thin fibers resting directly parallel beside an ordinary coiled dark-green garden hose "
            "for stark scale comparison, dramatic side rim lighting, shallow depth of field."
        ),
    },
    {
        "id": "shot10_cable_ship",
        "prompt": (
            STYLE_PREFIX
            + "Epic high-angle aerial documentary photograph of a massive dark-hulled subsea cable-laying ship "
            "plowing through dramatic white-capped North Atlantic storm swells at dusk, warm amber floodlights glowing "
            "around the giant cylindrical cable carousel and stern sheave wheel trailing a tensioned cable into the sea."
        ),
    },
]

# Top 2 hero beats to upgrade into living 5s video clips IF gemini-omni-1.2-flash is active
EP01_CH01_HERO_VIDEOS: list[dict[str, str]] = [
    {
        "id": "shot01_abyss_cable",
        "prompt": (
            "Use this image as the starting frame. Continuous unbroken slow cinematic dolly push-in along the dark "
            "submarine cable resting on the abyssal seafloor. Tiny marine snow particles drift gently through the "
            "volumetric ROV light beam as the beam subtly sweeps across the volcanic seabed. No cuts, no text, no dialogue."
        ),
    },
    {
        "id": "shot10_cable_ship",
        "prompt": (
            "Use this image as the starting frame. Continuous unbroken slow cinematic aerial drone orbit around the "
            "cable-laying ship cutting through dark North Atlantic ocean swells at dusk, white sea spray rising over the bow "
            "while deck amber work lights shimmer on wet steel. No cuts, no text, no dialogue."
        ),
    },
]


def load_keys() -> list[str]:
    raw = os.getenv("GEMINI_API_KEYS", "")
    keys = [k.strip() for k in raw.split(",") if k.strip()]
    if not keys:
        raise RuntimeError("No GEMINI_API_KEYS configured in .env")
    return keys


def sanitize_err(e: Exception, keys: list[str]) -> str:
    s = str(e)
    for k in keys:
        if len(k) >= 8:
            s = s.replace(k, "[REDACTED]")
    return s[:280]


def generate_image_with_pool(prompt: str, out_png: Path, keys: list[str], start_idx: int, model_candidates: list[str]) -> tuple[bool, str, int]:
    for model in model_candidates:
        for offset in range(len(keys)):
            idx = (start_idx + offset) % len(keys)
            key = keys[idx]
            try:
                client = genai.Client(api_key=key, http_options={"api_version": "v1beta", "timeout": 180_000})
                resp = client.interactions.create(
                    model=model,
                    input=prompt,
                    response_modalities=["image"],
                    response_format={"type": "image", "aspect_ratio": "16:9", "image_size": "2K"},
                )
                img = getattr(resp, "output_image", None)
                if img and getattr(img, "data", None):
                    out_png.parent.mkdir(parents=True, exist_ok=True)
                    out_png.write_bytes(base64.b64decode(img.data))
                    return True, f"{model}:acct_{idx + 1}", (idx + 1) % len(keys)
            except Exception as exc:
                msg = sanitize_err(exc, keys)
                # If billing/tier error on this model, skip immediately to next model candidate
                if any(tok in msg.lower() for tok in ("paid", "billing", "permission", "403", "not supported", "not found", "400")):
                    print(f"  [skip {model}] {msg}", file=sys.stderr)
                    break
                print(f"  [retry {model} acct_{idx + 1}] {msg}", file=sys.stderr)
                time.sleep(1.5)
    return False, "UNAVAILABLE", start_idx


def generate_video_from_frame(first_frame_png: Path, prompt: str, out_mp4: Path, keys: list[str], start_idx: int) -> tuple[bool, str, int]:
    for offset in range(min(3, len(keys))):
        idx = (start_idx + offset) % len(keys)
        key = keys[idx]
        try:
            client = genai.Client(api_key=key, http_options={"api_version": "v1beta", "timeout": 420_000})
            uploaded = client.files.upload(file=str(first_frame_png))
            # Poll until active
            for _ in range(30):
                st = client.files.get(name=uploaded.name)
                state_name = str(getattr(st, "state", "")).upper()
                if "ACTIVE" in state_name:
                    uploaded = st
                    break
                if "FAILED" in state_name:
                    raise RuntimeError("File upload failed")
                time.sleep(1.5)

            resp = client.interactions.create(
                model="gemini-omni-1.2-flash",
                input=[
                    {"type": "image", "uri": uploaded.uri, "mime_type": uploaded.mime_type or "image/png"},
                    {"type": "text", "text": prompt},
                ],
                response_modalities=["video"],
                generation_config={
                    "video_config": {
                        "duration": "6s",
                        "aspect_ratio": "16:9",
                        "resolution": "720p",
                    }
                },
            )
            vid = getattr(resp, "output_video", None)
            if vid is not None:
                out_mp4.parent.mkdir(parents=True, exist_ok=True)
                if getattr(vid, "data", None):
                    out_mp4.write_bytes(base64.b64decode(vid.data))
                elif getattr(vid, "uri", None):
                    raw_bytes = client.files.download(file=vid.uri)
                    out_mp4.write_bytes(raw_bytes)
                else:
                    raise RuntimeError("No video data or uri returned")
                return True, f"gemini-omni-1.2-flash:acct_{idx + 1}", (idx + 1) % len(keys)
        except Exception as exc:
            msg = sanitize_err(exc, keys)
            print(f"  [omni-video acct_{idx + 1}] {msg}", file=sys.stderr)
            if any(tok in msg.lower() for tok in ("paid", "billing", "permission", "403", "quota", "429", "400", "not found")):
                if "429" in msg or "quota" in msg.lower():
                    continue
                break
    return False, "UNAVAILABLE", start_idx


def generate_lyria_score(out_wav: Path, keys: list[str]) -> tuple[bool, str]:
    prompt = (
        "Create a 90-second cinematic dark-science documentary underscore in D minor at 78 BPM, "
        "purely instrumental, no vocals, inspired by Hans Zimmer and BBC Blue Planet deep-sea engineering documentaries: "
        "deep warm sub-bass cello drones, subtle pulsing analog synth arpeggio, soft ticking telemetry percussion, "
        "and slow atmospheric swells that leave clear midrange space for a documentary narrator."
    )
    for model in ("lyria-3.5", "lyria-4"):
        key = keys[0]
        try:
            client = genai.Client(api_key=key, http_options={"api_version": "v1beta", "timeout": 300_000})
            resp = client.interactions.create(
                model=model,
                input=prompt,
                response_format={"type": "audio", "mime_type": "audio/wav"},
            )
            aud = getattr(resp, "output_audio", None)
            if aud and getattr(aud, "data", None):
                out_wav.parent.mkdir(parents=True, exist_ok=True)
                out_wav.write_bytes(base64.b64decode(aud.data))
                return True, model
        except Exception as exc:
            print(f"  [lyria {model}] {sanitize_err(exc, keys)}", file=sys.stderr)
    return False, "UNAVAILABLE"


def run_ep01_ch01() -> None:
    keys = load_keys()
    OUT.mkdir(parents=True, exist_ok=True)
    MEDIA_DIR.mkdir(parents=True, exist_ok=True)

    image_models = ["gemini-3.1-flash-image", "gemini-nano-banana-2.1", "gemini-3.1-flash-lite-image"]
    rr = 0
    results: dict[str, Any] = {"plates": {}, "videos": {}, "missingPlates": [], "score": None}

    for item in EP01_CH01_PLATES:
        pid = item["id"]
        out_png = MEDIA_DIR / f"{pid}.png"
        if out_png.exists() and out_png.stat().st_size > 20_000:
            results["plates"][pid] = {"cached": True, "path": str(out_png)}
            continue
        print(f"Generating plate: {pid} ...", flush=True)
        ok, prov, rr = generate_image_with_pool(item["prompt"], out_png, keys, rr, image_models)
        if ok:
            results["plates"][pid] = {"provider": prov, "path": str(out_png), "bytes": out_png.stat().st_size}
        else:
            results["missingPlates"].append(pid)

    # Probe hero AI video generation on first 2 plates (if plates exist)
    omni_alive = True
    for vitem in EP01_CH01_HERO_VIDEOS:
        vid = vitem["id"]
        src_png = MEDIA_DIR / f"{vid}.png"
        out_mp4 = MEDIA_DIR / f"{vid}.mp4"
        if out_mp4.exists() and out_mp4.stat().st_size > 100_000:
            results["videos"][vid] = {"cached": True, "path": str(out_mp4)}
            continue
        if not omni_alive or not src_png.exists():
            continue
        print(f"Probing/generating Omni 1.2 Flash B-roll: {vid} ...", flush=True)
        ok, prov, rr = generate_video_from_frame(src_png, vitem["prompt"], out_mp4, keys, rr)
        if ok:
            results["videos"][vid] = {"provider": prov, "path": str(out_mp4), "bytes": out_mp4.stat().st_size}
        else:
            omni_alive = False
            results["videos"][vid] = {"provider": "UNAVAILABLE"}

    # Probe Lyria cinematic documentary score
    lyria_wav = AUDIO_DIR / "ch01_lyria_score.wav"
    if lyria_wav.exists() and lyria_wav.stat().st_size > 100_000:
        results["score"] = {"cached": True, "path": str(lyria_wav)}
    else:
        print("Probing Lyria cinema score...", flush=True)
        ok, prov = generate_lyria_score(lyria_wav, keys)
        results["score"] = {"ok": ok, "provider": prov, "path": str(lyria_wav) if ok else None}

    CAP_FILE.write_text(json.dumps(results, indent=2), encoding="utf-8")
    print(json.dumps(results, indent=2))


if __name__ == "__main__":
    run_ep01_ch01()
