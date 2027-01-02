#!/usr/bin/env python3
"""Blueprint Earth v12.5 — Zero-Quota Spoken Script Craft & Pre-TTS Anti-Slop Auditor.

Scores Long-Form (Ch01-Ch06) and Standalone Shorts (Short1, Short2) scripts BEFORE
spending Gemini TTS quota. Reusable across channels via `--voice-profile`.

Checks:
  1. First-sentence hookscore.py on Ch01, Short1, and Short2 (>= 65 gate on ep19+).
  2. §15 trailing participle riders (', letting/locking/creating/triggering...' <= 4/ep).
  3. §4 staged explainer run-ups ('Here's the hidden catch', 'The scariest part?', <= 2/ep).
  4. §12 stock AI buzzwords (delve, tapestry, pivotal, underscores, testament, etc.).
  5. Recycled dramatic clichés ('every single', 'snapped like dry chalk', etc.).
  6. Direct-address 'you' coverage across chapters (>= 5/6 chapters).
  7. Shorts numeric density (<= 6 target, <= 8 hard cap), word count (135-155 target),
     and explicit loop-seam extraction ([tail 12w] -> [head 12w]) for semantic verification.
"""

from __future__ import annotations

import argparse
import json
import re
import statistics
import subprocess
import sys
from collections import Counter
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
HOOKSCORE_PY = ROOT_DIR / ".agents" / "skills" / "blueprint-earth-pipeline" / "scripts" / "hookscore.py"

ING_RIDER_RX = re.compile(
    r",\s+(?:letting|locking|creating|concentrating|bringing|triggering|pushing|"
    r"explaining|killing|forcing|turning|sending|making|leaving|causing|giving|"
    r"allowing|keeping|shaping|highlighting|underscoring|reflecting|showcasing)\b[^.?!]{4,90}",
    re.IGNORECASE,
)
STAGED_RUNUP_RX = re.compile(
    r"\b(?:here's the (?:hidden catch|catch|thing|twist|kicker)|the scariest part\?|"
    r"here's why|notice why|the culprit turned out|let's dive in|let's explore|"
    r"the real question is|at its core|fundamentally)\b",
    re.IGNORECASE,
)
NOT_JUST_RX = re.compile(
    r"\b(?:not|isn't|aren't|wasn't|weren't)\s+just\b[^.?!]{2,70},\s*(?:it's|they're|that's|but)\b",
    re.IGNORECASE,
)
AI_BUZZWORD_RX = re.compile(
    r"\b(?:delve|tapestry|pivotal|crucial|underscores?|testament|meticulously|"
    r"quietly|intricate|intricacies|robust|showcase|landscape|enduring|seamless)\b",
    re.IGNORECASE,
)
CLICHE_PATTERNS: list[tuple[str, re.Pattern[str]]] = [
    ("every single", re.compile(r"\bevery single\b", re.IGNORECASE)),
    ("snapped like dry chalk", re.compile(r"\bsnap(?:ped|s)? like (?:dry )?chalk\b", re.IGNORECASE)),
    ("exploded into dust", re.compile(r"\bexploded into dust\b", re.IGNORECASE)),
    ("with zero warning", re.compile(r"\bwith zero warning\b", re.IGNORECASE)),
    ("sleeping landslide", re.compile(r"\bsleeping landslide\b", re.IGNORECASE)),
    ("backward trick", re.compile(r"\bbackward trick\b", re.IGNORECASE)),
    ("which still makes you wonder", re.compile(r"\bwhich still makes you wonder\b", re.IGNORECASE)),
    ("leaving one question", re.compile(r"\bleaving one (?:big |huge )?question\b", re.IGNORECASE)),
    ("begging the question", re.compile(r"\bbegging the question\b", re.IGNORECASE)),
]
SELF_ANSWERING_HOOK_RX = re.compile(
    r"\b(?:because|so that|which means|yet that's how|and that's why|that's why it works)\b",
    re.IGNORECASE,
)
TTS_RAW_SYMBOL_RX = re.compile(
    r"(?:[μµΩΔπ°^]"
    r"|\b\d+(?:\.\d+)?\s*(?:MHz|GHz|kHz|mHz|THz|μs|µs|ms|ns|ps|km/h|m/s|kW|MW|GW|kPa|MPa|GPa)\b"
    r"|\b\d+(?:\.\d+)?[Ee][+-]?\d+\b)"
)
YOU_RX = re.compile(r"\b(?:you|your|you'll|you're|you've|you'd)\b", re.IGNORECASE)
NUM_TOKEN_RX = re.compile(
    r"(?:\$\d[\d,\.]*|\b\d[\d,\.]*%?\b|\b(?:billion|million|trillion|thousand|hundred)\b)",
    re.IGNORECASE,
)
PAUSE_TAG_RX = re.compile(r"\[\[PAUSE:([0-9]+(?:\.[0-9]+)?)\]\]")
# v12.5 natural engineering voice & anti-template closer guards (EP35+)
FORCED_YOUR_HARDWARE_RX = re.compile(
    r"\byour\s+(?:twin\s+afterburners?|afterburners?|submarine|oil\s+rig|nuclear\s+reactor|"
    r"carrier\s+deck|fighter(?:\s+jet)?|super\s+hornet|jetliner|substation|mega-?dam|"
    r"aircraft\s+carrier|turbine\s+blade)\b",
    re.IGNORECASE,
)
CLOSER_CLICHE_RX = re.compile(
    r"\bnext\s+time\s+you\s+(?:watch|look|see|fly|ride|walk\s+past|step)\b",
    re.IGNORECASE,
)
# v12.6 Shorts 0-2s anti-swipe, Option 1A micro-pointer & mid-video open-loop escalations (EP36+)
RELATED_POINTER_RX = re.compile(r"\blinked\s+(?:right\s+)?below\b", re.IGNORECASE)
MID_ESCALATION_RX = re.compile(
    r"(?:\?|\b(?:except|until|backfires?|shatters?|fails?|worse|trapped|hidden\s+flaw|turns\s+out)\b)",
    re.IGNORECASE,
)
SPOKEN_COMPOUND_SEP_RX = re.compile(r"(?<=[A-Za-z0-9])[\-\u2010\u2011\u2012\u2013\u2014/]+(?=[A-Za-z0-9])")
DENSE_NUMERIC_COMPOUND_RX = re.compile(
    r"(?:\$?\b\d[\d,\.]*(?:[\-\u2010\u2011\u2012\u2013\u2014][A-Za-z0-9]+)+"
    r"|\$?\b\d+\.\d+\b"
    r"|\$?\b\d{1,3}(?:,\d{3})+\b"
    r"|\$?\b\d{2,}\b)"
)


def strip_control_tags(text: str) -> str:
    clean = re.sub(r"\[\[BEAT:[^\]]+\]\]", " ", text or "")
    clean = re.sub(r"\[\[PAUSE:[^\]]+\]\]", " ", clean)
    return re.sub(r"\s+", " ", clean).strip()


def count_spoken_words(text: str) -> int:
    clean = strip_control_tags(text)
    if not clean:
        return 0
    expanded = SPOKEN_COMPOUND_SEP_RX.sub(" ", clean)
    return len([w for w in expanded.split() if re.search(r"[A-Za-z0-9]", w)])


def first_sentence(text: str) -> str:
    clean = strip_control_tags(text)
    if not clean:
        return ""
    return re.split(r"(?<=[.!?])\s+", clean)[0].strip()


def score_hook_line(line: str) -> dict[str, Any]:
    if not line or not HOOKSCORE_PY.exists():
        return {"score": None, "verdict": "SKIPPED", "weakest": None, "properties": {}, "line": line}
    proc = subprocess.run(
        [sys.executable, str(HOOKSCORE_PY), "--json", "--hook", line],
        capture_output=True,
        text=True,
        check=False,
    )
    raw_out = (proc.stdout or "").strip()
    if raw_out.startswith("["):
        try:
            rows = json.loads(raw_out)
            if rows and isinstance(rows[0], dict):
                r = rows[0]
                props = r.get("properties") or {}
                weak_key = min(props, key=props.get) if props else None
                return {
                    "score": int(r["verdict"]) if r.get("verdict") is not None else None,
                    "verdict": str(r.get("band") or "UNKNOWN"),
                    "formula": r.get("formula"),
                    "weakest": weak_key,
                    "properties": props,
                    "line": line,
                }
        except Exception:
            pass
    # Fallback text parser
    proc2 = subprocess.run(
        [sys.executable, str(HOOKSCORE_PY), "--hook", line],
        capture_output=True,
        text=True,
        check=False,
    )
    out = (proc2.stdout or "") + "\n" + (proc2.stderr or "")
    m_verdict = re.search(r"VERDICT\s+(\d+)\s+([A-Z]+)", out)
    m_weak = re.search(r"weakest\s+(.+)", out)
    m_form = re.search(r"formula\s+(.+)", out)
    return {
        "score": int(m_verdict.group(1)) if m_verdict else None,
        "verdict": m_verdict.group(2) if m_verdict else "UNKNOWN",
        "formula": m_form.group(1).strip() if m_form else None,
        "weakest": m_weak.group(1).strip() if m_weak else None,
        "properties": {},
        "line": line,
    }


def _extract_short_raw_texts(spec: dict[str, Any]) -> dict[str, str]:
    raw_map: dict[str, str] = {}
    raw_shorts = spec.get("shorts") or {}
    if isinstance(raw_shorts, list):
        for idx, sh in enumerate(raw_shorts, start=1):
            sid = str(sh.get("id") or f"short{idx}")
            raw_map[sid] = str(sh.get("text") or "")
    elif isinstance(raw_shorts, dict):
        for sid, sh in raw_shorts.items():
            raw_map[str(sid)] = str(sh.get("text") or "")
    return raw_map


def extract_units_from_spec(spec: dict[str, Any]) -> tuple[int, dict[str, str], dict[str, str]]:
    m = re.search(r"(\d+)", str(spec.get("episode") or spec.get("episodeCode") or "0"))
    ep_num = int(m.group(1)) if m else 0
    chapters: dict[str, str] = {}
    for idx, ch in enumerate(spec.get("chapters") or [], start=1):
        cid = str(ch.get("id") or f"ch{idx:02d}")
        segs = ch.get("segments") or []
        if segs and any(seg.get("text") for seg in segs):
            txt = " ".join(strip_control_tags(str(seg.get("text") or "")) for seg in segs)
        else:
            words = ch.get("words") or []
            txt = strip_control_tags(str(ch.get("text") or " ".join(str(w.get("word", "")) for w in words)))
        chapters[cid] = txt.strip()

    shorts: dict[str, str] = {}
    raw_shorts = spec.get("shorts") or {}
    if isinstance(raw_shorts, list):
        for idx, sh in enumerate(raw_shorts, start=1):
            sid = str(sh.get("id") or f"short{idx}")
            shorts[sid] = strip_control_tags(str(sh.get("text") or ""))
    elif isinstance(raw_shorts, dict):
        for sid, sh in raw_shorts.items():
            words = sh.get("words") or []
            txt = strip_control_tags(str(sh.get("text") or " ".join(str(w.get("word", "")) for w in words)))
            shorts[str(sid)] = txt.strip()
    return ep_num, chapters, shorts


def _title_why_how_stem(title: str) -> bool:
    return bool(re.match(r"^\s*(?:why|how)\b", (title or "").strip(), re.IGNORECASE))


def _short_opener_signature(sentence: str) -> tuple[str, set[str], bool]:
    """Extract normalized opener lead pronoun, non-stopword content tokens, and ', but/yet' pivot."""
    clean = re.sub(r"[^a-z0-9,\s]", "", (sentence or "").lower()).strip()
    has_contrast_pivot = bool(re.search(r",\s*(?:but|yet)\b", clean))
    head_clause = re.split(r",\s*(?:but|yet)\b", clean, maxsplit=1)[0].strip()
    toks = [t for t in head_clause.split() if t]
    lead = toks[0] if toks else ""
    stop = {"a", "an", "the", "to", "of", "in", "on", "at", "from", "around", "today", "every", "this", "that", "is", "are", "was", "were", "it"}
    content = {t for t in toks[1:] if t not in stop and len(t) >= 3}
    return lead, content, has_contrast_pivot


def _opener_stem(sentence: str) -> tuple[str, bool, bool]:
    """Return `(first_two_words_lower, is_question, is_interrogative_lead)` for cross-episode/Short clone detection."""
    s = (sentence or "").strip()
    is_q = s.endswith("?")
    toks = re.findall(r"[a-z0-9']+", s.lower())
    first_two = " ".join(toks[:2]) if len(toks) >= 2 else (toks[0] if toks else "")
    interrogatives = {"why", "how", "what", "would", "could", "did", "does", "do", "can", "will", "if"}
    is_interrog = bool(toks and toks[0] in interrogatives and is_q)
    return first_two, is_q, is_interrog


def _detect_sentence_monotony(chapters: dict[str, str]) -> list[str]:
    """Detect robotic prose rhythm: >=3 identical sentence starters OR >=4 consecutive equal-length sentences."""
    hits: list[str] = []
    for cid, txt in chapters.items():
        sents = [s.strip() for s in re.split(r"(?<=[.!?])\s+", txt) if len(s.split()) >= 3]
        if len(sents) < 3:
            continue
        starters = [re.sub(r"[^a-z]", "", s.split()[0].lower()) for s in sents]
        lengths = [len(s.split()) for s in sents]
        # 3+ consecutive identical starters
        run = 1
        for i in range(1, len(starters)):
            if starters[i] and starters[i] == starters[i - 1]:
                run += 1
                if run == 3:
                    hits.append(f"{cid}: 3+ consecutive sentences start with '{starters[i]}'")
            else:
                run = 1
        # 4+ consecutive sentences within +/-1 word (range <= 2) at length >= 8
        for i in range(len(lengths) - 3):
            win = lengths[i : i + 4]
            if min(win) >= 8 and (max(win) - min(win)) <= 2:
                hits.append(f"{cid}: 4 consecutive monotonous-length sentences ({win} words)")
                break
    return hits


def _detect_arithmetic_rounding_warnings(chapters: dict[str, str]) -> list[str]:
    """Warn when a chapter states two opposing figures A and B followed by 'net C' whose rounding differs."""
    warns: list[str] = []
    net_rx = re.compile(r"\bnet\s+(?:of\s+)?([0-9]+(?:\.[0-9]+)?)\s*([a-z]+)?", re.IGNORECASE)
    for cid, txt in chapters.items():
        for m in net_rx.finditer(txt):
            net_val = float(m.group(1))
            unit = (m.group(2) or "").lower()
            prefix = txt[max(0, m.start() - 500) : m.start()]
            if unit and len(unit) >= 3:
                nums = [float(x) for x in re.findall(rf"([0-9]+(?:\.[0-9]+)?)\s+{re.escape(unit[:4])}[a-z]*", prefix, re.IGNORECASE)]
            else:
                nums = []
            if len(nums) >= 2:
                a, b = nums[-2], nums[-1]
                diff = abs(b - a)
                if 0.05 < abs(diff - net_val) < 1.0:
                    warns.append(
                        f"{cid}: arithmetic rounding clash ({b:g} - {a:g} = {diff:.2f} vs narrated 'net {net_val:g} {unit}' — use 2 decimals or exact matching figures)"
                    )
    return warns


def _extract_segments_from_spec(spec_or_timeline: dict[str, Any]) -> list[tuple[str, str]]:
    """Return [(segment_id, clean_text), ...] for every chapter segment and Short."""
    units: list[tuple[str, str]] = []
    for idx, ch in enumerate(spec_or_timeline.get("chapters") or [], start=1):
        cid = str(ch.get("id") or f"ch{idx:02d}")
        segs = ch.get("segments") or []
        if segs and any(seg.get("text") for seg in segs):
            for s_idx, seg in enumerate(segs, start=1):
                sid = str(seg.get("id") or f"{cid}_seg{s_idx}")
                units.append((sid, strip_control_tags(str(seg.get("text") or ""))))
        elif segs and ch.get("words") and all(seg.get("startSec") is not None and seg.get("endSec") is not None for seg in segs):
            words = ch.get("words") or []
            for s_idx, seg in enumerate(segs, start=1):
                sid = str(seg.get("id") or f"{cid}_seg{s_idx}")
                s0 = float(seg["startSec"])
                s1 = float(seg["endSec"])
                stxt = " ".join(
                    str(w.get("word", "")).strip()
                    for w in words
                    if s0 - 0.05 <= float(w.get("startSec", -1.0)) <= s1 + 0.05
                )
                units.append((sid, strip_control_tags(stxt)))
        else:
            words = ch.get("words") or []
            txt = strip_control_tags(str(ch.get("text") or " ".join(str(w.get("word", "")) for w in words)))
            units.append((cid, txt))

    raw_shorts = spec_or_timeline.get("shorts") or {}
    if isinstance(raw_shorts, list):
        for idx, sh in enumerate(raw_shorts, start=1):
            sid = str(sh.get("id") or f"short{idx}")
            units.append((sid, strip_control_tags(str(sh.get("text") or ""))))
    elif isinstance(raw_shorts, dict):
        for sid, sh in raw_shorts.items():
            words = sh.get("words") or []
            txt = strip_control_tags(str(sh.get("text") or " ".join(str(w.get("word", "")) for w in words)))
            units.append((str(sid), txt))
    return units


def _detect_dense_numeric_segments(
    spec_or_timeline: dict[str, Any],
    threshold: int = 8,
) -> tuple[list[str], list[dict[str, Any]]]:
    """Warn when any single chapter/short segment packs >= threshold hyphenated/multi-digit/decimal numeric tokens."""
    warns: list[str] = []
    hits: list[dict[str, Any]] = []
    for seg_id, txt in _extract_segments_from_spec(spec_or_timeline):
        matches = DENSE_NUMERIC_COMPOUND_RX.findall(txt)
        if len(matches) >= threshold:
            hits.append({"id": seg_id, "count": len(matches), "samples": matches[:8]})
            warns.append(
                f"{seg_id}: dense numeric cluster ({len(matches)} >= {threshold} hyphenated/multi-digit numeric tokens: "
                f"{matches[:6]}) — spread figures across segments or spell out small numbers to avoid Whisper ratio drift"
            )
    return warns, hits


def _load_prev_episode_ch01_opener(registry_path: Path | None, cur_ep_num: int) -> tuple[str | None, str | None]:
    if registry_path is None or not registry_path.exists():
        return None, None
    try:
        reg = json.loads(registry_path.read_text(encoding="utf-8"))
    except Exception:
        return None, None
    cur_id = f"ep{cur_ep_num:02d}" if cur_ep_num > 0 else ""
    completed = [
        e for e in (reg.get("episodes") or [])
        if e.get("status") == "completed" and str(e.get("id") or "").strip().lower() != cur_id
    ]
    if not completed:
        return None, None
    prev = completed[-1]
    prev_id = str(prev.get("id") or "").strip().lower()
    if prev.get("openingHook"):
        return prev_id, first_sentence(str(prev["openingHook"]))
    # Fallback: read first sentence from prior episode timeline words
    tl_path = registry_path.parent.parent / "src" / "data" / f"{prev_id}_timeline.json"
    if tl_path.exists():
        try:
            tl = json.loads(tl_path.read_text(encoding="utf-8"))
            ch0 = (tl.get("chapters") or [{}])[0]
            words = ch0.get("words") or []
            if words:
                head = " ".join(str(w.get("word", "")).strip() for w in words[:35])
                return prev_id, first_sentence(head)
        except Exception:
            pass
    return prev_id, None


def audit_script_craft(
    spec_or_timeline: dict[str, Any],
    *,
    strict: bool | None = None,
    registry_path: Path | None = None,
    min_hook_score: int = 65,
    max_ing_riders: int = 4,
    max_staged_runups: int = 2,
    min_you_chapters: int = 5,
    max_short_words: int = 165,
    min_short_words: int = 130,
    max_short_numbers: int = 8,
    min_curiosity_score: int = 70,
    dense_numeric_threshold: int = 8,
) -> tuple[list[str], list[str], dict[str, Any]]:
    ep_num, chapters, shorts = extract_units_from_spec(spec_or_timeline)
    short_raw = _extract_short_raw_texts(spec_or_timeline)
    pv = str(spec_or_timeline.get("pipelineVersion") or "").lower()
    enforce_strict = (ep_num >= 19) if strict is None else bool(strict)
    enforce_v12_diversity = enforce_strict and (ep_num >= 20)
    enforce_v124 = enforce_strict and (ep_num >= 23 or pv in {"v12.4", "v12.5", "v12.6"})
    enforce_v125 = enforce_strict and (ep_num >= 35 or pv in {"v12.5", "v12.6"})
    enforce_v126 = enforce_strict and (ep_num >= 36 or pv == "v12.6")

    errors: list[str] = []
    warnings: list[str] = []

    def _flag(msg: str, hard: bool = True) -> None:
        if enforce_strict and hard:
            errors.append(msg)
        else:
            warnings.append(msg)

    def _flag_v124(msg: str) -> None:
        if enforce_v124:
            errors.append(msg)
        else:
            warnings.append(msg)

    def _flag_v125(msg: str) -> None:
        if enforce_v125:
            errors.append(msg)
        else:
            warnings.append(msg)

    def _flag_v126(msg: str) -> None:
        if enforce_v126:
            errors.append(msg)
        else:
            warnings.append(msg)

    master_text = " ".join(chapters.values()).strip()
    all_text = " ".join([master_text, *shorts.values()]).strip()

    # 1. Hook scores + CURIOSITY sub-score + self-answering pivot check (Ch01 + Short1 + Short2)
    hooks: dict[str, Any] = {}
    first_ch_id = next(iter(chapters.keys()), None)
    if first_ch_id:
        ch_open = first_sentence(chapters[first_ch_id])
        h_long = score_hook_line(ch_open)
        hooks[first_ch_id] = h_long
        if h_long["score"] is not None and h_long["score"] < min_hook_score:
            _flag(f"{first_ch_id} hookscore {h_long['score']} < {min_hook_score} ({h_long['weakest']})")
        cur_val = (h_long.get("properties") or {}).get("CURIOSITY")
        if cur_val is not None:
            if cur_val < min_curiosity_score:
                _flag_v124(f"{first_ch_id} hook CURIOSITY sub-score {cur_val} < {min_curiosity_score} (open an unresolved tension gap)")
            elif cur_val < 80:
                warnings.append(f"{first_ch_id} hook CURIOSITY sub-score {cur_val} < 80 target")
        if SELF_ANSWERING_HOOK_RX.search(ch_open):
            _flag_v124(f"{first_ch_id} opening hook spoils/answers itself ('{SELF_ANSWERING_HOOK_RX.search(ch_open).group(0)}')")

    short_reports: dict[str, Any] = {}
    for sid, stxt in shorts.items():
        sh_open = first_sentence(stxt)
        h_sh = score_hook_line(sh_open)
        hooks[sid] = h_sh
        if h_sh["score"] is not None and h_sh["score"] < min_hook_score:
            _flag(f"{sid} hookscore {h_sh['score']} < {min_hook_score} ({h_sh['weakest']})")
        cur_val = (h_sh.get("properties") or {}).get("CURIOSITY")
        if cur_val is not None:
            if cur_val < min_curiosity_score:
                _flag_v124(f"{sid} hook CURIOSITY sub-score {cur_val} < {min_curiosity_score} (cut self-resolving half)")
            elif cur_val < 80:
                warnings.append(f"{sid} hook CURIOSITY sub-score {cur_val} < 80 target")
        if SELF_ANSWERING_HOOK_RX.search(sh_open):
            _flag_v124(f"{sid} opening hook answers itself ('{SELF_ANSWERING_HOOK_RX.search(sh_open).group(0)}')")

        toks = stxt.split()
        wc = count_spoken_words(stxt)
        nums = NUM_TOKEN_RX.findall(stxt)
        seam_tail = " ".join(toks[-12:]) if toks else ""
        seam_head = " ".join(toks[:12]) if toks else ""
        if enforce_v126:
            if wc > 125:
                _flag_v126(f"{sid}: {wc} spoken words > 125 v12.6 30-38s Short cap (target 90-115w)")
            elif wc < 75:
                _flag_v126(f"{sid}: {wc} spoken words < 75 v12.6 floor (target 90-115w)")
            elif wc < 90 or wc > 115:
                warnings.append(f"{sid}: {wc} spoken words outside ideal 90-115w v12.6 Short sweet spot")
            sh_open_wc = len(sh_open.split())
            sh_open_nums = NUM_TOKEN_RX.findall(sh_open)
            if sh_open_wc > 14:
                _flag_v126(f"{sid}: Short opener has {sh_open_wc}w > 14w v12.6 0-2s anti-swipe cap (target <= 11w)")
            elif sh_open_wc > 11:
                warnings.append(f"{sid}: Short opener has {sh_open_wc}w > 11w target (tighten for 0-2s scroll stop)")
            if len(sh_open_nums) >= 2:
                warnings.append(f"{sid}: Short opener packs {len(sh_open_nums)} numbers (keep <= 1 for 0-2s punch)")
        elif wc > max_short_words:
            _flag(f"{sid}: {wc} spoken words > {max_short_words} v11.3 crisp Short cap (target 135-160w)")
        elif wc < min_short_words:
            _flag_v124(f"{sid}: {wc} spoken words < {min_short_words} floor (target 135-160w for 50-58s runtime)")
        elif wc < 135 or wc > 160:
            warnings.append(f"{sid}: {wc} spoken words outside ideal 135-160w Short sweet spot")
        if len(nums) > max_short_numbers:
            _flag(f"{sid}: {len(nums)} number tokens > {max_short_numbers} cap (target <= 6 for breathability)")
        raw_s = short_raw.get(sid, "")
        sh_pauses = [float(x) for x in PAUSE_TAG_RX.findall(raw_s)]
        micro_pauses = [d for d in sh_pauses if 0.45 <= d <= 0.70]
        if raw_s and not (2 <= len(micro_pauses) <= 4):
            _flag_v124(
                f"{sid}: found {len(micro_pauses)} Short micro-pause(s) in 0.45-0.70s (need 2-4 [[PAUSE:0.50..0.65]] beats)"
            )
        has_related_pointer = bool(RELATED_POINTER_RX.search(" ".join(toks[-16:])))
        short_reports[sid] = {
            "words": wc,
            "numberCount": len(nums),
            "microPauseCount": len(micro_pauses),
            "hasRelatedPointer": has_related_pointer,
            "loopSeam": f"{seam_tail}  -->  {seam_head}",
        }

    # 2. §15 trailing -ing participle riders
    ing_hits = [m.group(0).strip() for m in ING_RIDER_RX.finditer(master_text)]
    if len(ing_hits) > max_ing_riders:
        _flag(f"§15 participle-rider monotony: {len(ing_hits)} trailing ', -ing' clauses > {max_ing_riders} cap")

    # 3. §4 staged run-ups & §3 aphorisms + §1 'not just X, it's Y'
    runup_hits = [m.group(0).strip() for m in STAGED_RUNUP_RX.finditer(master_text)]
    if len(runup_hits) > max_staged_runups:
        _flag(f"§4 staged run-ups: {len(runup_hits)} hits > {max_staged_runups} cap ({runup_hits[:4]})")
    not_just_hits = [m.group(0).strip() for m in NOT_JUST_RX.finditer(all_text)]
    if len(not_just_hits) > 1:
        _flag(f"§1 'not just X, it's Y' slogan spam: {len(not_just_hits)} hits > 1 cap ({not_just_hits[:3]})")

    # 4. §12 stock AI buzzwords
    buzz_hits = [m.group(0).lower() for m in AI_BUZZWORD_RX.finditer(all_text)]
    if buzz_hits:
        _flag(f"§12 stock AI buzzwords found ({len(buzz_hits)}): {sorted(set(buzz_hits))}")

    # 5. Recycled dramatic clichés & lazy loop tails (0-tolerance: cnt >= 1 hard error under strict!)
    cliche_counts: dict[str, int] = {}
    for label, rx in CLICHE_PATTERNS:
        cnt = len(rx.findall(all_text))
        if cnt > 0:
            cliche_counts[label] = cnt
            _flag(f"Recycled dramatic cliché / lazy loop tail '{label}' found {cnt}x across script (0 tolerance)")

    # 6. Per-chapter direct 'you' address coverage
    you_by_ch = {cid: len(YOU_RX.findall(txt)) for cid, txt in chapters.items()}
    ch_with_you = sum(1 for c in you_by_ch.values() if c > 0)
    if len(chapters) >= 6 and ch_with_you < min_you_chapters:
        missing = [cid for cid, cnt in you_by_ch.items() if cnt == 0]
        _flag(f"Direct 'you' engagement missing in {missing} ({ch_with_you}/{len(chapters)} chapters < {min_you_chapters})")

    # 7. Sentence-rhythm monotony guard (v12.4)
    monotony_hits = _detect_sentence_monotony(chapters)
    for mh in monotony_hits:
        _flag_v124(f"v12.4 sentence-rhythm monotony: {mh}")

    # 8. TTS pronunciation raw-symbol error + cross-number arithmetic rounding warning (v12.4)
    tts_symbol_hits = [m.group(0) for m in TTS_RAW_SYMBOL_RX.finditer(all_text)]
    if tts_symbol_hits:
        _flag(
            f"TTS pronunciation hazard: raw symbol/unit tokens in spoken narration {sorted(set(tts_symbol_hits))[:6]} "
            "(spell out 'microseconds', 'megahertz', 'degrees Celsius', 'kilometers per hour')"
        )
    arith_warnings = _detect_arithmetic_rounding_warnings(chapters)
    warnings.extend(arith_warnings)
    dense_numeric_warnings, dense_numeric_hits = _detect_dense_numeric_segments(
        spec_or_timeline,
        threshold=dense_numeric_threshold,
    )
    warnings.extend(dense_numeric_warnings)

    # 9. v12 Anti-Template Title Streak (>=3 consecutive completed 'Why/How' titles + current)
    title_streak = 0
    cur_title = str(spec_or_timeline.get("title") or (spec_or_timeline.get("metadata") or {}).get("primaryTitle") or "").strip()
    if registry_path is not None and registry_path.exists() and _title_why_how_stem(cur_title):
        try:
            reg = json.loads(registry_path.read_text(encoding="utf-8"))
            cur_id = f"ep{ep_num:02d}" if ep_num > 0 else ""
            completed = [
                e for e in (reg.get("episodes") or [])
                if e.get("status") == "completed" and str(e.get("id") or "").strip().lower() != cur_id
            ]
            for prev in reversed(completed):
                if _title_why_how_stem(str(prev.get("title") or "")):
                    title_streak += 1
                else:
                    break
        except Exception:
            pass
        if title_streak >= 3:
            msg = (
                f"v12 title template streak: {title_streak + 1} consecutive 'Why/How' titles ('{cur_title}') — "
                "break pattern with concrete object/stakes title"
            )
            if enforce_v12_diversity:
                errors.append(msg)
            else:
                warnings.append(msg)

    # 10. Prev-episode Ch01 opener syntax clone guard (v12.4)
    prev_opener_clone = False
    if first_ch_id and registry_path is not None:
        prev_id, prev_open = _load_prev_episode_ch01_opener(registry_path, ep_num)
        if prev_open:
            cur_two, cur_q, _ = _opener_stem(first_sentence(chapters[first_ch_id]))
            prev_two, prev_q, _ = _opener_stem(prev_open)
            if cur_two and cur_two == prev_two and cur_q == prev_q:
                prev_opener_clone = True
                _flag_v124(
                    f"v12.4 prev-episode Ch01 opener clone: '{cur_two}' (question={cur_q}) repeats {prev_id} opener syntax"
                )

    # 11. v12/v12.4 Duplicate Short1/Short2 Opening Clause Stem & Structural Clone Guard
    dup_short_opener = False
    short_items = list(shorts.items())
    if len(short_items) >= 2:
        s1_sent = first_sentence(short_items[0][1])
        s2_sent = first_sentence(short_items[1][1])
        lead1, c1, piv1 = _short_opener_signature(s1_sent)
        lead2, c2, piv2 = _short_opener_signature(s2_sent)
        two1, q1, inter1 = _opener_stem(s1_sent)
        two2, q2, inter2 = _opener_stem(s2_sent)
        shared_terms = c1 & c2
        if lead1 and lead1 == lead2 and ((piv1 and piv2 and len(shared_terms) >= 2) or len(shared_terms) >= 3):
            dup_short_opener = True
            msg = (
                f"v12 duplicate Short opener template: '{short_items[0][0]}' and '{short_items[1][0]}' share opening syntax "
                f"(lead='{lead1}', shared={sorted(shared_terms)})"
            )
            if enforce_v12_diversity:
                errors.append(msg)
            else:
                warnings.append(msg)
        elif (two1 and two1 == two2) or (inter1 and inter2) or (lead1 and lead1 == lead2 and piv1 and piv2):
            dup_short_opener = True
            _flag_v124(
                f"v12.4 structural Short opener clone: '{short_items[0][0]}' and '{short_items[1][0]}' share opening structure "
                f"(stems='{two1}' vs '{two2}', interrogative={inter1}/{inter2})"
            )

    # 12. v12.5 Natural Hardware Possessive, Closer Cliché & Anti-Metronome Chapter Rhythm Guards (EP35+)
    forced_your_hits: list[str] = []
    opener_units: list[tuple[str, str]] = ([(first_ch_id, chapters[first_ch_id])] if first_ch_id else []) + list(shorts.items())
    for uid_k, utxt in opener_units:
        for fm in FORCED_YOUR_HARDWARE_RX.finditer(utxt):
            forced_your_hits.append(f"{uid_k}: '{fm.group(0)}'")
    if forced_your_hits:
        _flag_v125(
            f"v12.5 unnatural hardware possessive ('your <heavy system>'): {forced_your_hits[:4]} "
            "(use third-person physical immersion instead of forcing 'your' onto military/industrial hardware)"
        )

    closer_cliche_hits: list[str] = []
    if chapters:
        last_ch_id = list(chapters.keys())[-1]
        tail55 = " ".join(chapters[last_ch_id].split()[-55:])
        closer_cliche_hits = [cm.group(0) for cm in CLOSER_CLICHE_RX.finditer(tail55)]
        if closer_cliche_hits:
            _flag_v125(
                f"v12.5 closing cliché in {last_ch_id}: {closer_cliche_hits} "
                "(replace 'Next time you...' wrap with a 10s End-Screen curiosity bridge)"
            )

    ch_word_counts = [len(txt.split()) for txt in chapters.values()]
    ch_word_stdev = round(statistics.stdev(ch_word_counts), 2) if len(ch_word_counts) >= 2 else 0.0
    if len(ch_word_counts) >= 6 and min(ch_word_counts) >= 100 and ch_word_stdev < 16.0:
        warnings.append(
            f"v12.5 metronomic chapter rhythm: 6-chapter word-count stdev {ch_word_stdev} < 16.0 "
            f"(counts={ch_word_counts}; vary act pacing with a brisk Ch01/Ch06 and deeper climax Ch03/Ch04)"
        )

    # 13. v12.6 Mid-video open-loop escalation check (Ch02-Ch04 anti-slide)
    mid_chs = [chapters[k] for k in ("ch02", "ch03", "ch04") if k in chapters]
    mid_escalation_hits = sum(len(MID_ESCALATION_RX.findall(t)) for t in mid_chs)
    if mid_chs and mid_escalation_hits == 0:
        warnings.append(
            "v12.6 mid-video slide risk: 0 open-loop escalation pivots found across ch02-ch04 "
            "(plant at least 2 nested mysteries/reversals to hold 0:30 -> 4:30 retention)"
        )

    report = {
        "episodeNum": ep_num,
        "strict": enforce_strict,
        "v124Strict": enforce_v124,
        "v125Strict": enforce_v125,
        "v126Strict": enforce_v126,
        "midEscalationHits": mid_escalation_hits,
        "hooks": hooks,
        "ingRiderCount": len(ing_hits),
        "ingRiderSamples": ing_hits[:6],
        "stagedRunupCount": len(runup_hits),
        "stagedRunupSamples": runup_hits[:6],
        "notJustCount": len(not_just_hits),
        "aiBuzzwords": dict(Counter(buzz_hits)),
        "clicheCounts": cliche_counts,
        "youByChapter": you_by_ch,
        "monotonyHits": monotony_hits,
        "ttsSymbolHits": sorted(set(tts_symbol_hits)),
        "arithmeticWarnings": arith_warnings,
        "denseNumericSegments": dense_numeric_hits,
        "titleTemplateStreak": title_streak,
        "prevOpenerClone": prev_opener_clone,
        "duplicateShortOpener": dup_short_opener,
        "forcedYourHardwareHits": forced_your_hits,
        "closerClicheHits": closer_cliche_hits,
        "chapterWordStdev": ch_word_stdev,
        "shorts": short_reports,
    }
    return errors, warnings, report


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(description="Blueprint Earth v11.3/v12 Pre-TTS Script Craft Auditor")
    group = ap.add_mutually_exclusive_group(required=True)
    group.add_argument("--spec", type=Path, help="Path to pre-TTS out/<ep>_script.json")
    group.add_argument("--timeline", type=Path, help="Path to src/data/<ep>_timeline.json")
    ap.add_argument("--registry", type=Path, default=None, help="Optional episode_registry.json for v12 title-streak check")
    ap.add_argument("--strict", action="store_true", help="Fail with exit code 1 on any rule breach")
    ap.add_argument("--warn-only", action="store_true", help="Report all findings as warnings (exit 0)")
    ap.add_argument("--min-hook-score", type=int, default=65)
    ap.add_argument("--json-out", type=Path, default=None, help="Optional file path to write JSON audit output")
    args = ap.parse_args(argv)

    src_path = args.spec or args.timeline
    data = json.loads(src_path.read_text(encoding="utf-8"))
    strict_flag = False if args.warn_only else (True if args.strict else None)
    default_reg = ROOT_DIR / "data" / "episode_registry.json"
    reg_path = args.registry if args.registry is not None else (default_reg if default_reg.exists() else None)
    errors, warnings, report = audit_script_craft(data, strict=strict_flag, registry_path=reg_path, min_hook_score=args.min_hook_score)
    payload = {"pass": len(errors) == 0, "errors": errors, "warnings": warnings, "report": report}
    rendered = json.dumps(payload, indent=2, ensure_ascii=False)
    if args.json_out is not None:
        args.json_out.parent.mkdir(parents=True, exist_ok=True)
        args.json_out.write_text(rendered + "\n", encoding="utf-8")
    print(rendered)
    if errors:
        sys.exit(1)


if __name__ == "__main__":
    main()
