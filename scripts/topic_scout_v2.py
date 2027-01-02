#!/usr/bin/env python3
"""Blueprint Earth v7 — Live Market-Driven Topic Scout (Zero-Key YouTube Outliers + Google Trends + Reddit).

Runs identically on local workstations (`scripts/topic_scout_v2.py`) and optional
headless cron workers (`$BLUEPRINT_SCOUT_DIR`), reading canonical `episode_registry.json`
to exclude completed episodes and enforce non-repeating opening archetypes.
"""

from __future__ import annotations

import argparse
import importlib.util
import json
import math
import os
import re
import statistics
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

USER_AGENT = "BlueprintEarthTopicScout/6.0 (+https://youtube.com/@itsBlueprintEarth)"

DEFAULT_YT_CHANNELS: list[dict[str, str]] = [
    {"name": "Real Engineering", "channelId": "UCR1IuLEqb6UEA_zQ81kwXfg"},
    {"name": "The B1M", "channelId": "UC6n8I1UDTKP1IWjQMg6_TwA"},
    {"name": "Practical Engineering", "channelId": "UCMOqf8ab-42UUQIdVoKwjlQ"},
    {"name": "Veritasium", "channelId": "UCHnyfMqiRRG1u-2MsSQLbXA"},
    {"name": "Neo", "channelId": "UCtYKe7-XbaDjpUwcU5x0bLg"},
    {"name": "Kurzgesagt", "channelId": "UCsXVk37bltHxD1rDPwtNM8Q"},
    {"name": "Johnny Harris", "channelId": "UCmGSJVG3mCRXVOP4yZrU1Dw"},
    {"name": "Mustard", "channelId": "UC1ZBQ-F-yktYD4m5AzM6pww"},
    {"name": "Cleo Abram", "channelId": "UC415bOPUcGSktuz4MgBhNZA"},
    {"name": "Wendover Productions", "channelId": "UC9RM-iSvTu1uPJb8X5yp3EQ"},
    {"name": "Fern", "channelId": "UCODHrzPMGbNv67e84WDZhQQ"},
    {"name": "Primal Space", "channelId": "UClZbmi9JzfnB2CEb0fG8iew"},
    {"name": "Real Science", "channelId": "UC176GAQozKKjhz62H8u9vQQ"},
    {"name": "Not What You Think", "channelId": "UC4pNDofN0Xh-z2bhh62g8Ow"},
    {"name": "Animagraffs", "channelId": "UCnZeeKO8qVdtkrA4-uKhtTw"},
    {"name": "Sabin Civil Engineering", "channelId": "UCqZQJ4600a9wIfMPbYc60OQ"},
    {"name": "Paper Skies", "channelId": "UCnmEz-Q8w4meSGoQdd-cQBw"},
    {"name": "Interesting Engineering", "channelId": "UCFjm8oRGQ1UdoMNC91yxu8w"},
]

SUBREDDITS = ["engineering", "megaprojects", "energy", "InfrastructurePorn"]

HIGH_RPM_KEYWORDS = {
    "nuclear", "reactor", "semiconductor", "chip", "ai", "data center", "datacenter",
    "grid", "battery", "fusion", "rocket", "starship", "submarine", "carrier",
    "canal", "dam", "tunnel", "bridge", "pipeline", "cable", "satellite", "quantum",
    "turbine", "aircraft", "jet", "stealth", "hypersonic", "mining", "oil", "power",
    "geothermal", "hydro", "solar", "laser", "robotics", "lithography", "silicon",
}

VISUAL_PHYSICS_KEYWORDS = {
    "deep", "underwater", "underground", "pressure", "vacuum", "plasma", "lift",
    "tunnel", "dam", "flood", "cathedral", "reactor", "turbine", "stealth",
    "catch", "launch", "orbit", "hyper", "cryo", "coldest", "hottest", "giant",
    "mega", "bridge", "elevator", "gravity", "magnetic", "laser", "mirror",
    "submarine", "trench", "fault", "earthquake", "vault", "ship", "tower",
}

STOPWORDS = {
    "the", "and", "for", "with", "that", "this", "from", "how", "why", "what",
    "into", "over", "under", "most", "world", "worlds", "only", "one", "made",
    "company", "ships", "built", "build", "insane", "engineering", "actually",
    "ton", "tons",
}


def _load_title_linter():
    linter_path = Path(__file__).resolve().parent.parent / ".agents" / "skills" / "blueprint-earth-pipeline" / "scripts" / "title.py"
    if not linter_path.exists():
        return None
    try:
        spec = importlib.util.spec_from_file_location("bpe_title_linter", str(linter_path))
        if spec is None or spec.loader is None:
            return None
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        return getattr(mod, "check", None)
    except Exception:
        return None


def _fetch_text(url: str, timeout: int = 15) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="replace")


def score_candidate(market_velocity: float, rpm_tier: float, visual_physics: float) -> float:
    """Weighted Blueprint Earth v6 score: 40% Market Velocity + 30% RPM + 30% Visual Physics."""
    raw = 0.40 * float(market_velocity) + 0.30 * float(rpm_tier) + 0.30 * float(visual_physics)
    return round(max(0.0, min(100.0, raw)), 2)


def score_title_packaging(title: str) -> dict[str, Any]:
    """Score title packaging quality (0-100) against Blueprint Earth v9 CTR benchmarks.

    Rewards 42-65 char concrete curiosity-gap titles; penalizes >72 char mobile truncation,
    repetitive '— The Impossible ___ Physics' suffixes, and stacked jargon terms.
    """
    clean = (title or "").strip()
    length = len(clean)
    score = 68.0
    notes: list[str] = []

    if 42 <= length <= 65:
        score += 18.0
        notes.append("sweet_spot_length")
    elif 34 <= length <= 72:
        score += 6.0
    elif length > 72:
        score -= min(28.0, (length - 72) * 1.1)
        notes.append("mobile_truncation_risk")
    elif length < 24:
        score -= 10.0

    low = clean.lower()
    if re.search(r"^(why|how|this|what|inside|when)\b", low):
        score += 10.0
        notes.append("curiosity_hook_opener")
    if re.search(r"\b(can't|never|won't|without|zero|no |only|stops?|breaks?)\b", low):
        score += 8.0
        notes.append("paradox_contrast")
    if re.search(r"the impossible\s+\w+\s+physics", low):
        score -= 22.0
        notes.append("banned_formula_suffix")
    if re.search(r"\b(supercritical|enthalpy|millimeter-wave|electrohydrodynamic|aeroelastic)\b", low):
        score -= 12.0
        notes.append("jargon_heavy")

    clamped = round(max(0.0, min(100.0, score)), 1)
    return {"packagingScore": clamped, "length": length, "notes": notes}


def suggest_curiosity_titles(topic: str) -> list[str]:
    """Generate 3 concise (50-65 char) curiosity-gap title variants from a raw topic seed."""
    core = re.sub(r"\s*[—–-]\s*The Impossible.*$", "", (topic or "").strip(), flags=re.I)
    core = re.sub(r"\s+", " ", core).strip()[:48].rstrip(":,- ")
    return [
        f"Why {core} Shouldn't Actually Work"[:65],
        f"How Engineers Actually Pull Off {core}"[:65],
        f"The Hidden Problem Behind {core}"[:65],
    ]


def extract_hook_insights(video_url_or_id: str, hook_sec: float = 30.0) -> dict[str, Any] | None:
    """Optionally extract opening 0-30s hook transcript using youtube_transcript_api/yt_dlp (zero-crash fallback)."""
    m = re.search(r"(?:v=|youtu\.be/|shorts/)([A-Za-z0-9_-]{11})", video_url_or_id or "")
    vid = m.group(1) if m else (video_url_or_id if re.fullmatch(r"[A-Za-z0-9_-]{11}", video_url_or_id or "") else "")
    if not vid:
        return None
    try:
        from youtube_transcript_api import YouTubeTranscriptApi  # type: ignore

        rows = YouTubeTranscriptApi.get_transcript(vid, languages=["en"])
        snippet = " ".join(str(r.get("text", "")).strip() for r in rows if float(r.get("start", 0)) <= hook_sec).strip()
        words = snippet.split()
        return {
            "videoId": vid,
            "hookSec": hook_sec,
            "wordCount": len(words),
            "wordsPerMin": round(len(words) * (60.0 / max(1.0, hook_sec)), 1),
            "snippet": snippet[:400],
        }
    except Exception:
        return None


def _has_keyword(text_lower: str, keywords: set[str]) -> list[str]:
    return [kw for kw in keywords if re.search(rf"\b{re.escape(kw)}\b", text_lower)]


def _stem_token(tok: str) -> str:
    if len(tok) > 4 and tok.endswith("s") and not tok.endswith("ss"):
        return tok[:-1]
    return tok


def _tokenize_title(title: str) -> set[str]:
    words = re.findall(r"[a-z]+", title.lower())
    return {_stem_token(w) for w in words if len(w) >= 3 and w not in STOPWORDS}


DISTINCTIVE_ENTITIES = {
    "asml", "euv", "panama", "cern", "lhc", "starship", "g-cans",
    "tokamak", "iter", "stealth", "b-2", "fusion", "z-machine",
    "submarine", "undersea", "rogue", "draupner", "jeddah", "tallest",
    "gigawatt", "datacenter", "ashburn", "all-reduce",
    "chunnel", "eurotunnel", "eurostar", "folkestone", "sangatte",
    "lunar", "shackleton", "regolith", "kilopower", "cislunar",
    "turbofan", "ge9x", "cmsx-4", "superalloy", "trent", "blade-off",
    "canakkale", "akashi", "kaikyo", "tacoma", "flutter", "suspension", "messina", "catenary", "dardanelles",
    "maglev", "shinkansen", "scmaglev", "superconducting", "null-flux", "chuo", "levitation", "duckbill",
    "geothermal", "gyrotron", "kola", "quaise", "millimeter-wave", "supercritical", "vitrified", "granite",
    "cavitation", "spillway", "hoover", "glen", "oroville", "aerator", "flip-bucket", "peterka", "uplift", "mega-dam", "megadam",
    "blackout", "black start", "black-start", "ercot", "59.4 hz", "synchroscope", "cold load", "iberian", "synchronous condenser", "grid-forming", "power grid",
    "gravel", "runaway", "pea gravel", "arrester", "arrestor", "truck ramp", "escape ramp", "brake fade", "brake drum", "brakes", "s-cam", "dragnet", "emas", "cellular concrete", "rolling resistance", "straight creek",
    "pisa", "campanile", "burland", "pancone", "under-excavation", "underexcavation", "black september", "dssi", "soil-structure", "carrara", "catino",
    "lake bled", "bled", "olszewski", "hypolimnetic", "hypolimnion", "thermocline", "radovna", "jezernica", "burgundy blood", "planktothrix", "siphon", "barometric",
    "sr-71", "sr71", "blackbird", "skunk works", "kelly johnson", "jp-7", "jp7", "triethylborane", "teb", "j58", "turboramjet", "shock cone", "inlet unstart", "corrugated titanium", "beale", "mach 3.2", "mach 3.34",
    "cooling tower", "cooling towers", "hyperboloid", "hyperbolic shell", "ferrybridge", "niederaussem", "kalisindh", "heerlen", "van iterson", "kuypers", "eggshell", "aci 334", "aci 334.2r", "doubly ruled", "doubly-ruled", "natural draft", "natural-draft", "ovalization", "meridian ribs", "film fill",
    "gps", "navstar", "atomic clock", "atomic clocks", "rubidium", "cesium", "nts-2", "nts2", "38 microseconds", "10.22999999543", "10.23 mhz", "sagnac", "schriever", "trilateration", "is-gps-200", "neil ashby", "general relativity", "special relativity", "time dilation", "relativity gps",
    "venice", "venetian", "caranto", "zatterone", "istrian stone", "pietra d'istria", "rialto", "rialto bridge", "antonio da ponte", "santa maria della salute", "bricole", "shipworm", "teredo navalis", "acqua alta", "acqua granda", "marghera", "mose", "mose barrier", "alder piles", "wooden piles", "wood logs",
    "3d nand", "nand flash", "v-nand", "vnand", "fowler-nordheim", "fowler nordheim", "quantum tunneling", "quantum traps", "charge trap", "charge-trap", "floating gate", "silicon nitride", "tunnel oxide", "tlc flash", "qlc flash", "wear leveling", "ldpc", "masuoka", "jesd218", "flash controller", "ssd endurance",
    "kasukabe", "nakagawa", "ayase", "edogawa", "edo river", "underground temple", "flood cathedral", "showa pump", "showa drainage", "route 16", "ebara", "vlzgt", "hagibis", "tokyo flood", "metropolitan area outer underground", "pressure-adjusting", "vortex drop shaft", "drop shaft", "slurry shield",
    "blue led", "blue leds", "gallium nitride", "gan", "ingan", "algan", "shuji nakamura", "nakamura", "akasaki", "amano", "nichia", "tokushima", "two-flow mocvd", "mocvd", "sapphire substrate", "lattice mismatch", "leebi", "mg-h", "hydrogen passivation", "yag:ce", "white led", "zinc selenide", "znse", "holonyak",
    "landfill", "landfills", "sanitary landfill", "modern landfill", "hdpe", "geomembrane", "composite liner", "leachate", "methane well", "landfill gas", "subtitle d", "40 cfr 258", "giroud", "bonaparte", "freshkills", "dona juana", "apex regional", "puente hills", "semakau", "lldpe", "siloxanes", "wedge welder", "compacted clay", "anaerobic bioreactor", "methanogenesis", "evapotranspiration cap",
    "submarine", "submarines", "ballistic submarine", "nuclear submarine", "ohio-class", "ohio class", "hy-80", "hy-100", "pressure hull", "lobar buckling", "ring-stiffened", "double raft", "double-raft", "elastomer mount", "anechoic tile", "anechoic tiles", "pump-jet", "pump jet", "propulsor", "cavitation", "uss thresher", "thresher", "subsafe", "seawater electrolysis", "amine scrubber", "catalytic burner",
    "phased array", "phased-array", "starlink", "flat dish", "beamforming", "beamformer", "phase shifter", "phase shifters", "grating lobe", "grating lobes", "ku-band", "ka-band", "aesa", "patch antenna", "patch antennas", "cosine loss", "rain fade", "radome", "doppler shift", "direct-to-cell", "27,000 km/h",
    "guyed mast", "guyed masts", "guyed tower", "guyed radio mast", "kvly", "kvly-tv", "warsaw radio mast", "konstantynow", "konstantynów", "ceramic pin", "porcelain insulator", "base insulator", "rocker pin", "ball-and-socket base", "austin ring", "johnny ball", "johnny-ball", "guy wire", "guy wires", "catenary sag", "euler buckling", "stockbridge damper", "ice galloping", "anti-torque star", "torque arrestor", "tia-222",
    "tension leg", "tension-leg", "tlp", "oil rig", "oil rigs", "deepwater rig", "offshore platform", "suction caisson", "suction pile", "suction piles", "dynamic positioning", "dp3", "drillship", "azimuth thruster", "kort nozzle", "bullwinkle", "ursa tlp", "big foot tlp", "hutton tlp", "flex joint", "flex-joint", "slip joint", "api rp 2t", "blowout preventer",
    "comet 1", "de havilland comet", "dh-106", "boac 781", "saa 201", "farnborough", "arnold hall", "g-alyp", "g-alyu", "g-alyy", "inglis", "stress concentration", "square windows", "square window", "oval windows", "tear-stopper", "tear-stoppers", "hoop stress", "metal fatigue", "dtd 546", "redux glue", "adf window",
    "electrical grounding", "substation grounding", "ieee std 80", "ieee 80", "step potential", "touch potential", "ground potential rise", "earth sponge", "fulgurite", "fulgurites", "exothermic weld", "exothermic welds", "cadweld", "copper waffle", "grounding grid", "crushed granite", "washed granite", "soil resistivity", "charles dalziel", "dalziel", "pacific dc intertie", "celilo", "sylmar", "sf6 breaker", "dwight rod",
    "emals", "electromagnetic catapult", "aircraft carrier catapult", "carrier catapult", "steam catapult", "c-13 catapult", "c13 catapult", "gerald r. ford", "gerald ford", "cvn-78", "cvn78", "a1b reactor", "flywheel energy storage", "disc alternator", "cycloconverter", "linear induction motor", "arresting gear", "advanced arresting gear", "water-twister", "water twister", "tailhook", "bolter", "super hornet", "lakehurst",
    "base isolation", "base-isolated", "seismic isolation", "seismic isolator", "seismic isolators", "lead-rubber bearing", "lead rubber bearing", "lrb bearing", "friction pendulum", "triple friction pendulum", "seismic moat", "rubber pads", "ishinomaki", "basaksehir", "stanford hospital", "asce 7", "hysteresis loop", "earthquake hospital", "earthquake-proof hospital", "elastomeric bearing",
    "bluetooth", "frequency hopping", "frequency-hopping", "fhss", "adaptive frequency hopping", "afh", "ism band", "2.4 ghz", "2.4ghz", "1,600 hops", "1600 hops", "79 channels", "bluetooth low energy", "ble", "gfsk", "channel sounding", "hedy lamarr", "george antheil", "jaap haartsen", "meander antenna", "pcb antenna", "wifi interference", "wi-fi interference", "microwave interference", "magnetron",
    "formula 1", "formula one", "f1 car", "f1 cars", "drive upside down", "upside down", "venturi tunnel", "venturi tunnels", "ground effect", "ground-effect", "downforce", "porpoising", "lotus 79", "sliding skirts", "sliding skirt", "outwash vortex", "outwash vortices", "titanium skid plank", "skid plank", "td039", "mcmurtry", "speirling", "active fan car", "160km/h", "160 km/h",
    "kansai", "kansai airport", "kansai international", "kix", "osaka bay", "sinking airport", "900 jacks", "hydraulic jacks", "steel shims", "sand drain", "sand drains", "holocene clay", "pleistocene clay", "preconsolidation", "terzaghi", "typhoon jebi", "sky gate bridge", "renzo piano", "itami airport", "awaji", "tetrapod", "tetrapods",
    "chernobyl", "chornobyl", "new safe confinement", "chernobyl arch", "chernobyl sarcophagus", "object shelter", "prypiat", "pripyat", "reactor 4", "reactor four", "mammoth beam", "axis 50", "elena lid", "corium", "novarka", "mammoet", "skid shoes", "teflon pads", "ptfe skids", "224 jacks", "annular cavity", "ebrd",
    "mems", "mems gyro", "mems gyroscope", "phone gyro", "phone gyroscope", "spinning gyros", "spinning gyroscopes", "tuning fork gyro", "coriolis gyro", "draper laboratory", "interdigitated comb", "comb fingers", "attofarad", "bosch drie", "deep reactive ion etching", "squeeze-film damping", "titanium getter", "ring laser gyroscope", "zerodur", "piezo dither", "hemispherical resonator", "wine-glass gyro", "george bryan",
    "pressure regulator", "pressure regulators", "scuba regulator", "scuba tank", "200 bar", "200-bar", "diaphragm regulator", "balanced poppet", "supply-pressure effect", "joule-thomson", "joule thomson", "free-flow", "merrimack valley", "columbia gas", "sensing line", "worker monitor", "slam-shut", "dome-loaded", "barotrauma", "en 250",
    "icebreaker", "icebreakers", "polar icebreaker", "nuclear icebreaker", "spoon bow", "stem angle", "forefoot notch", "heeling tank", "heeling tanks", "air bubbler", "air-bubbler", "inerta 160", "intershield 163", "double-acting ship", "double acting ship", "azipod", "christophe de margerie", "yamalmax", "arc7", "uikku", "lunni", "arktika", "yermak", "polar class", "kara sea", "sea ice flexure",
    "tower crane", "tower cranes", "self-climbing crane", "climbing collar", "jacking collar", "climbing cage", "slewing ring", "free-slew", "free slew", "weathervaning", "counter-jib", "counterjib", "luffing jib", "luffing-jib", "one57", "hurricane sandy crane", "kangaroo crane", "recovery derrick", "en 14439", "fem 1.001", "overturning moment", "mast section",
    "train wheels", "train steering", "zero steering", "conical wheel", "conical wheels", "wheelset", "wheelsets", "wheel flange", "wheel flanges", "rail cant", "1:20 taper", "1:40 taper", "hertzian contact", "contact patch", "leaves on the line", "wet leaves train", "quartz sanders", "klingel", "hunting oscillation", "hunting instability", "yaw damper", "yaw dampers", "alan wickens", "shinkansen bogie", "continuous welded rail", "cwr", "rail neutral temperature", "sun kink", "track buckling", "pandrol clip", "pandrol clips", "fra 213.119", "49 cfr 213.119", "aar m-107", "en 13715", "pilatus railway",
}


def _is_already_covered(title: str, completed_titles: list[str]) -> bool:
    cand_toks = _tokenize_title(title)
    if not cand_toks:
        return False
    cand_low = title.lower()
    for done in completed_titles:
        done_toks = _tokenize_title(done)
        if not done_toks:
            continue
        done_low = done.lower()
        # Match distinctive named entities directly (e.g. ASML, Panama Canal)
        for ent in DISTINCTIVE_ENTITIES:
            if re.search(rf"\b{re.escape(ent)}\b", cand_low) and re.search(rf"\b{re.escape(ent)}\b", done_low):
                return True
        overlap = cand_toks & done_toks
        if len(overlap) >= 2 and (len(overlap) / min(len(cand_toks), len(done_toks))) >= 0.35:
            return True
    return False


def _estimate_rpm_and_visual(title: str) -> tuple[float, float]:
    low = title.lower()
    rpm_hits = len(_has_keyword(low, HIGH_RPM_KEYWORDS))
    vis_hits = len(_has_keyword(low, VISUAL_PHYSICS_KEYWORDS))
    rpm = min(98.0, 58.0 + rpm_hits * 14.0)
    vis = min(98.0, 55.0 + vis_hits * 15.0)
    return rpm, vis


def _extract_broll_queries(title: str) -> list[str]:
    toks = [w for w in re.findall(r"[A-Za-z]+", title) if w.lower() not in STOPWORDS and len(w) >= 4]
    if len(toks) >= 4:
        return [" ".join(toks[:2]).lower(), " ".join(toks[2:4]).lower()]
    if toks:
        return [" ".join(toks[:2]).lower(), "industrial engineering"]
    return ["megastructure engineering", "industrial machinery"]


def _parse_iso_dt(raw: str) -> datetime:
    try:
        return datetime.fromisoformat(raw.replace("Z", "+00:00"))
    except Exception:
        return datetime.now(timezone.utc)


def fetch_youtube_channel_outliers(
    channels: list[dict[str, str]] | None = None,
) -> tuple[list[dict[str, Any]], dict[str, Any]]:
    """Fetch official YouTube Atom XML feeds and compute views/day outlier velocity."""
    targets = channels if channels is not None else DEFAULT_YT_CHANNELS
    now = datetime.now(timezone.utc)
    ns = {
        "atom": "http://www.w3.org/2005/Atom",
        "yt": "http://www.youtube.com/xml/schemas/2015",
        "media": "http://search.yahoo.com/mrss/",
    }
    all_candidates: list[dict[str, Any]] = []
    feed_status: dict[str, Any] = {}

    for ch in targets:
        cname = ch["name"]
        cid = ch["channelId"]
        url = f"https://www.youtube.com/feeds/videos.xml?channel_id={cid}"
        try:
            xml_text = _fetch_text(url, timeout=15)
            root = ET.fromstring(xml_text)
        except Exception as exc:
            feed_status[cname] = {"error": str(exc)}
            continue

        entries_raw: list[dict[str, Any]] = []
        for entry in root.findall("atom:entry", ns)[:12]:
            title = (entry.findtext("atom:title", default="", namespaces=ns) or "").strip()
            link_el = entry.find("atom:link", ns)
            link = link_el.attrib.get("href", "") if link_el is not None else ""
            pub_raw = entry.findtext("atom:published", default="", namespaces=ns) or ""
            pub_dt = _parse_iso_dt(pub_raw)
            age_days = max(0.5, (now - pub_dt).total_seconds() / 86400.0)
            stat_el = entry.find(".//media:statistics", ns)
            views = int(stat_el.attrib.get("views", "0")) if stat_el is not None else 0
            vpd = views / age_days
            if title and "#shorts" not in title.lower():
                entries_raw.append({
                    "title": title,
                    "source": f"youtube:{cname}",
                    "sourceUrl": link,
                    "publishedUtc": pub_dt.isoformat(),
                    "views": views,
                    "viewsPerDay": round(vpd, 1),
                })

        if not entries_raw:
            feed_status[cname] = {"count": 0}
            continue

        median_vpd = max(1.0, statistics.median([e["viewsPerDay"] for e in entries_raw]))
        for e in entries_raw:
            outlier_ratio = e["viewsPerDay"] / median_vpd
            # Combine absolute views/day log scale + outlier ratio relative to channel baseline
            vel = min(100.0, 35.0 + min(35.0, math.log10(max(10.0, e["viewsPerDay"])) * 7.0) + min(30.0, outlier_ratio * 14.0))
            rpm, vis = _estimate_rpm_and_visual(e["title"])
            all_candidates.append({
                **e,
                "outlierRatio": round(outlier_ratio, 2),
                "marketVelocity": round(vel, 2),
                "rpmTier": round(rpm, 2),
                "visualPhysicsPotential": round(vis, 2),
                "totalScore": score_candidate(vel, rpm, vis),
            })
        feed_status[cname] = {"count": len(entries_raw), "medianViewsPerDay": round(median_vpd, 1)}

    return all_candidates, feed_status


def fetch_google_trends_rising() -> tuple[list[dict[str, Any]], dict[str, Any]]:
    url = "https://trends.google.com/trending/rss?geo=US"
    try:
        xml_text = _fetch_text(url, timeout=12)
        root = ET.fromstring(xml_text)
    except Exception as exc:
        return [], {"error": str(exc)}

    out: list[dict[str, Any]] = []
    for item in root.findall(".//item")[:25]:
        title = (item.findtext("title") or "").strip()
        if not title:
            continue
        low = title.lower()
        if not _has_keyword(low, HIGH_RPM_KEYWORDS | VISUAL_PHYSICS_KEYWORDS):
            continue
        rpm, vis = _estimate_rpm_and_visual(title)
        vel = 84.0
        out.append({
            "title": title,
            "source": "google_trends",
            "sourceUrl": (item.findtext("link") or url).strip(),
            "views": 0,
            "viewsPerDay": 0.0,
            "outlierRatio": 1.5,
            "marketVelocity": vel,
            "rpmTier": round(rpm, 2),
            "visualPhysicsPotential": round(vis, 2),
            "totalScore": score_candidate(vel, rpm, vis),
        })
    return out, {"matchedCount": len(out)}


def fetch_reddit_engineering() -> tuple[list[dict[str, Any]], dict[str, Any]]:
    out: list[dict[str, Any]] = []
    status: dict[str, Any] = {}
    for sub in SUBREDDITS:
        url = f"https://www.reddit.com/r/{sub}/top.json?t=week&limit=8"
        try:
            data = json.loads(_fetch_text(url, timeout=12))
            posts = ((data.get("data") or {}).get("children") or [])
        except Exception as exc:
            status[f"r/{sub}"] = {"error": str(exc)}
            continue
        matched = 0
        for p in posts:
            d = p.get("data") or {}
            title = (d.get("title") or "").strip()
            ups = int(d.get("ups") or 0)
            if not title or ups < 150:
                continue
            rpm, vis = _estimate_rpm_and_visual(title)
            vel = min(92.0, 48.0 + math.log10(max(100, ups)) * 12.0)
            out.append({
                "title": title,
                "source": f"reddit:r/{sub}",
                "sourceUrl": f"https://www.reddit.com{d.get('permalink', '')}",
                "views": ups,
                "viewsPerDay": round(ups / 7.0, 1),
                "outlierRatio": round(ups / 1000.0, 2),
                "marketVelocity": round(vel, 2),
                "rpmTier": round(rpm, 2),
                "visualPhysicsPotential": round(vis, 2),
                "totalScore": score_candidate(vel, rpm, vis),
            })
            matched += 1
        status[f"r/{sub}"] = {"count": matched}
    return out, status


def run_scout(
    registry_path: Path,
    out_path: Path,
    channels: list[dict[str, str]] | None = None,
    slate_path: Path | None = None,
) -> dict[str, Any]:
    reg = json.loads(registry_path.read_text(encoding="utf-8")) if registry_path.exists() else {}
    archetypes: list[str] = reg.get("openingArchetypes") or [
        "LiveFootageKineticSlam",
        "MacroPortalZoom",
        "TelemetryCountdownHook",
        "SplitCompareReveal",
        "BlueprintUnfoldStage",
    ]
    episodes: list[dict[str, Any]] = reg.get("episodes") or []
    completed_eps = [ep for ep in episodes if ep.get("status") == "completed"]
    completed_ids = [ep["id"] for ep in completed_eps]
    completed_titles = [ep["title"] for ep in completed_eps if ep.get("title")]
    last_archetype = completed_eps[-1].get("openingArchetype", "") if completed_eps else ""
    eligible_archetypes = [a for a in archetypes if a != last_archetype] or archetypes

    nums = [int(re.sub(r"\D+", "", cid)) for cid in completed_ids if re.search(r"\d+", cid)]
    next_ep_id = f"ep{(max(nums) if nums else 0) + 1:02d}"
    curated_assignment: dict[str, Any] | None = None
    if slate_path is not None and slate_path.exists():
        try:
            slate = json.loads(slate_path.read_text(encoding="utf-8"))
            entry = next(
                (q for q in (slate.get("queue") or []) if str(q.get("episode", "")).lower() == next_ep_id),
                None,
            )
            if entry is not None:
                title_check_fn = _load_title_linter()
                if title_check_fn is not None:
                    pkg_score = title_check_fn(str(entry.get("title") or ""), entry.get("thumbnailHook"))["score"]
                else:
                    pkg_score = score_title_packaging(str(entry.get("title") or ""))["packagingScore"]
                curated_assignment = {
                    **entry,
                    "nextEpisodeId": next_ep_id,
                    "suggestedOpeningArchetype": eligible_archetypes[0],
                    "packagingScore": pkg_score,
                }
        except Exception:
            curated_assignment = None

    yt_rows, yt_status = fetch_youtube_channel_outliers(channels=channels)
    gt_rows, gt_status = fetch_google_trends_rising()
    rd_rows, rd_status = fetch_reddit_engineering()

    raw_all = yt_rows + gt_rows + rd_rows
    filtered: list[dict[str, Any]] = []
    seen_norm: set[str] = set()
    for row in sorted(raw_all, key=lambda r: r["totalScore"], reverse=True):
        if _is_already_covered(row["title"], completed_titles):
            continue
        norm = re.sub(r"[^a-z0-9]+", "", row["title"].lower())[:48]
        if norm in seen_norm:
            continue
        seen_norm.add(norm)
        idx = len(filtered)
        filtered.append({
            **row,
            "packagingScore": score_title_packaging(row["title"])["packagingScore"],
            "curiosityTitleIdeas": suggest_curiosity_titles(row["title"]),
            "suggestedOpeningArchetype": eligible_archetypes[idx % len(eligible_archetypes)],
            "brollQueries": _extract_broll_queries(row["title"]),
        })
        if len(filtered) >= 15:
            break

    # On total transient network outage, preserve prior non-empty rankedCandidates instead of wiping queue
    preserved_prior = False
    if not filtered and out_path.exists():
        try:
            prev = json.loads(out_path.read_text(encoding="utf-8"))
            if prev.get("rankedCandidates"):
                filtered = prev["rankedCandidates"]
                preserved_prior = True
        except Exception:
            pass

    curated_backlog = [
        {
            "id": f"ep{len(completed_ids) + idx + 1:02d}",
            "title": c["title"],
            "rpmTier": f"Score {c.get('totalScore', 0)} ({c.get('source', 'cached')})",
            "suggestedOpeningArchetype": c.get("suggestedOpeningArchetype", eligible_archetypes[idx % len(eligible_archetypes)]),
        }
        for idx, c in enumerate(filtered[:5])
    ]

    payload = {
        "updatedUtc": datetime.now(timezone.utc).isoformat(),
        "nextEpisodeId": next_ep_id,
        "completedEpisodes": completed_ids,
        "lastOpeningArchetype": last_archetype,
        "curatedAssignment": curated_assignment,
        "preservedPriorCandidates": preserved_prior,
        "curatedBacklog": curated_backlog,
        "rankedCandidates": filtered,
        "liveFeeds": {
            "youtubeBenchmarks": yt_status,
            "googleTrends": gt_status,
            "reddit": rd_status,
        },
    }
    out_path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = out_path.with_suffix(".tmp")
    tmp_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    os.replace(tmp_path, out_path)
    return payload


def main() -> None:
    default_root = Path(__file__).resolve().parent.parent
    scout_dir_env = os.getenv("BLUEPRINT_SCOUT_DIR", "").strip()
    scout_dir = Path(scout_dir_env) if scout_dir_env else None
    default_reg = (
        scout_dir / "episode_registry.json"
        if scout_dir and (scout_dir / "episode_registry.json").exists()
        else (default_root / "data" / "episode_registry.json")
    )
    default_out = (
        scout_dir / "topic_queue.json"
        if scout_dir and scout_dir.exists()
        else (default_root / "out" / "topic_queue.json")
    )
    ap = argparse.ArgumentParser(description="Blueprint Earth v9 Live Market Outlier & Packaging Scout")
    ap.add_argument("--registry", type=Path, default=default_reg)
    ap.add_argument("--slate", type=Path, default=default_root / "data" / "curated_slate.json")
    ap.add_argument("--out", type=Path, default=default_out)
    ap.add_argument("--mine-hooks", action="store_true", help="Optionally fetch opening 0-30s transcripts of top 3 YT outliers")
    args = ap.parse_args()

    payload = run_scout(registry_path=args.registry, out_path=args.out, slate_path=args.slate)
    if args.mine_hooks:
        for cand in payload["rankedCandidates"][:5]:
            if str(cand.get("source", "")).startswith("youtube:") and cand.get("sourceUrl"):
                hook = extract_hook_insights(str(cand["sourceUrl"]))
                if hook:
                    cand["hookInsights"] = hook
        args.out.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    top5 = [
        {
            "score": c["totalScore"],
            "source": c["source"],
            "views": c["views"],
            "outlier": c["outlierRatio"],
            "archetype": c["suggestedOpeningArchetype"],
            "title": c["title"],
        }
        for c in payload["rankedCandidates"][:5]
    ]
    summary: dict[str, Any] = {
        "out": str(args.out),
        "nextEpisodeId": payload["nextEpisodeId"],
        "rankedCount": len(payload["rankedCandidates"]),
        "top5": top5,
    }
    if payload.get("curatedAssignment"):
        summary["curatedAssignment"] = payload["curatedAssignment"]
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
