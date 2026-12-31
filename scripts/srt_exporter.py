#!/usr/bin/env python3
"""Blueprint Earth v9.0 — Clean 16:9 Dual-Language Auto-SRT Exporter (EN + ID).

Reads exact acoustic word timestamps (`faster-whisper` / `acoustic-vad`) from
`src/data/<ep>_timeline.json`, accumulates exact sequential chapter concat offsets
matching `scripts/master_v5_singlepass.py`, wraps broadcast-standard cues
(<= 42 chars/line, max 2 lines, strictly monotonic non-overlapping timestamps),
and exports:
  - `Final/<EpCap>_Master_16x9.en.srt` (exact verbatim English)
  - `Final/<EpCap>_Master_16x9.id.srt` (natural Indonesian via Gemini Flash API)

Usage:
  py scripts/srt_exporter.py --episode ep15
  py scripts/srt_exporter.py --episode ep15 --skip-id
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
DEFAULT_GEMINI_MODELS = ("gemini-2.5-flash", "gemini-2.0-flash")


def format_srt_timestamp(sec: float) -> str:
    """Format seconds into standard SubRip timestamp `HH:MM:SS,mmm`."""
    safe = max(0.0, float(sec))
    total_ms = int(round(safe * 1000.0))
    hours, rem = divmod(total_ms, 3_600_000)
    minutes, rem = divmod(rem, 60_000)
    seconds, millis = divmod(rem, 1_000)
    return f"{hours:02d}:{minutes:02d}:{seconds:02d},{millis:03d}"


def wrap_caption_lines(text: str, max_chars_per_line: int = 42, max_lines: int = 2) -> list[str]:
    """Wrap cue text neatly into at most `max_lines` balanced lines of <= `max_chars_per_line` chars."""
    words = [w for w in str(text).split() if w]
    if not words:
        return []
    joined = " ".join(words)
    if len(joined) <= max_chars_per_line or max_lines <= 1:
        return [joined]

    if max_lines == 2:
        # Choose split point minimizing line-length imbalance while obeying max_chars_per_line
        best_split = None
        best_score = 10_000
        for idx in range(1, len(words)):
            l1 = " ".join(words[:idx])
            l2 = " ".join(words[idx:])
            if len(l1) <= max_chars_per_line and len(l2) <= max_chars_per_line:
                score = abs(len(l1) - len(l2))
                if score < best_score:
                    best_score = score
                    best_split = (l1, l2)
        if best_split is not None:
            return [best_split[0], best_split[1]]

    # Greedy fallback if text exceeds balanced 2-line fit
    lines: list[str] = []
    current: list[str] = []
    for w in words:
        candidate = " ".join(current + [w])
        if current and len(candidate) > max_chars_per_line and len(lines) + 1 < max_lines:
            lines.append(" ".join(current))
            current = [w]
        else:
            current.append(w)
    if current:
        lines.append(" ".join(current))
    return lines[:max_lines]


def _should_flush_group(
    group: list[dict[str, Any]],
    next_word: dict[str, Any] | None,
    max_chars_total: int,
    max_cue_sec: float,
    min_cue_sec: float,
) -> bool:
    if not group:
        return False
    text_now = " ".join(str(w.get("word", "")).strip() for w in group).strip()
    start_s = float(group[0].get("startSec", 0.0))
    end_s = max(start_s, float(group[-1].get("endSec", start_s)))
    dur = end_s - start_s
    last_tok = str(group[-1].get("word", "")).strip()

    ends_sentence = bool(re.search(r"[.!?]+[\"'”’)]*$", last_tok))
    ends_clause = bool(re.search(r"[,;:—–]$", last_tok))

    if next_word is None:
        return True
    next_start = float(next_word.get("startSec", end_s))
    next_tok = str(next_word.get("word", "")).strip()
    projected_len = len(text_now) + 1 + len(next_tok)
    pause_gap = next_start - end_s

    if ends_sentence:
        return True
    if pause_gap >= 0.45 and dur >= min_cue_sec * 0.6:
        return True
    if ends_clause and (dur >= 2.2 or len(text_now) >= int(max_chars_total * 0.58)):
        return True
    if projected_len > max_chars_total:
        return True
    if (float(next_word.get("endSec", next_start)) - start_s) > max_cue_sec and dur >= min_cue_sec:
        return True
    return False


def words_to_srt_cues(
    words: list[dict[str, Any]],
    time_offset_sec: float = 0.0,
    max_chars_per_line: int = 42,
    max_lines: int = 2,
    max_cue_sec: float = 5.2,
    min_cue_sec: float = 1.0,
) -> list[dict[str, Any]]:
    """Group aligned word timestamps into clean, non-overlapping broadcast SRT cues."""
    clean_words = [
        w for w in words
        if str(w.get("word", "")).strip()
    ]
    if not clean_words:
        return []

    max_chars_total = max_chars_per_line * max_lines
    raw_cues: list[dict[str, Any]] = []
    buf: list[dict[str, Any]] = []

    for i, w in enumerate(clean_words):
        buf.append(w)
        nxt = clean_words[i + 1] if i + 1 < len(clean_words) else None
        if _should_flush_group(buf, nxt, max_chars_total, max_cue_sec, min_cue_sec):
            s = max(0.0, float(buf[0].get("startSec", 0.0)) + time_offset_sec)
            e = max(s + 0.25, float(buf[-1].get("endSec", s)) + time_offset_sec)
            text = " ".join(str(x.get("word", "")).strip() for x in buf)
            raw_cues.append({"startSec": s, "endSec": e, "text": text})
            buf = []

    # Enforce minimum readability window & strictly monotonic non-overlapping bounds
    cues: list[dict[str, Any]] = []
    for idx, cue in enumerate(raw_cues):
        s = float(cue["startSec"])
        e = float(cue["endSec"])
        if cues and s < cues[-1]["endSec"]:
            s = cues[-1]["endSec"]
        desired_end = max(e, s + min_cue_sec)
        if idx + 1 < len(raw_cues):
            next_s = float(raw_cues[idx + 1]["startSec"])
            # Keep a tiny 20ms visual breath when adjacent cues are tight, never overlap
            if next_s > s + 0.15:
                e = min(desired_end, next_s - 0.02)
                e = max(e, s + 0.15)
            else:
                e = max(e, s + 0.12)
        else:
            e = desired_end
        if e - s > max_cue_sec + 1.0:
            e = s + max_cue_sec
        wrapped = wrap_caption_lines(cue["text"], max_chars_per_line=max_chars_per_line, max_lines=max_lines)
        cues.append({
            "index": idx + 1,
            "startSec": round(s, 3),
            "endSec": round(e, 3),
            "text": "\n".join(wrapped),
        })
    return cues


def build_master_cues_from_timeline(timeline: dict[str, Any]) -> list[dict[str, Any]]:
    """Accumulate sequential chapter offsets matching `master_v5_singlepass.py` concat order."""
    all_cues: list[dict[str, Any]] = []
    offset_sec = 0.0
    fps = float(timeline.get("fps", 30.0))

    for ch in timeline.get("chapters") or []:
        ch_dur = float(ch.get("durationSec") or (float(ch.get("durationFrames", 0)) / fps))
        ch_cues = words_to_srt_cues(ch.get("words") or [], time_offset_sec=offset_sec)
        for c in ch_cues:
            # Clamp cue tail to chapter end so concat boundaries never drift into next chapter
            c_end = min(float(c["endSec"]), offset_sec + ch_dur)
            c_start = min(float(c["startSec"]), max(offset_sec, c_end - 0.12))
            if all_cues and c_start < all_cues[-1]["endSec"]:
                c_start = all_cues[-1]["endSec"]
            if c_end <= c_start:
                continue
            all_cues.append({
                "index": len(all_cues) + 1,
                "startSec": round(c_start, 3),
                "endSec": round(c_end, 3),
                "text": c["text"],
            })
        offset_sec += ch_dur
    return all_cues


def render_srt(cues: list[dict[str, Any]]) -> str:
    """Serialize cues list into valid UTF-8 SubRip (.srt) text."""
    blocks: list[str] = []
    for idx, cue in enumerate(cues, start=1):
        ts_line = f"{format_srt_timestamp(cue['startSec'])} --> {format_srt_timestamp(cue['endSec'])}"
        blocks.append(f"{idx}\n{ts_line}\n{str(cue['text']).strip()}")
    return "\n\n".join(blocks) + ("\n" if blocks else "")


def _load_gemini_keys(explicit_key: str | None = None) -> list[str]:
    if explicit_key and explicit_key.strip():
        return [explicit_key.strip()]
    env_path = ROOT_DIR / ".env"
    if env_path.exists():
        for raw in env_path.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            if k and k not in os.environ:
                os.environ[k] = v
    raw_keys = os.getenv("GEMINI_API_KEYS", "") or os.getenv("GEMINI_API_KEY", "")
    return [tok.strip() for tok in raw_keys.split(",") if tok.strip()]


def _load_gemini_key(explicit_key: str | None = None) -> str | None:
    keys = _load_gemini_keys(explicit_key)
    return keys[0] if keys else None


def _call_gemini_translate_batch(items: list[dict[str, Any]], api_key: str, model: str) -> dict[int, str]:
    prompt = (
        "Translate these English engineering documentary subtitles into natural, crisp, engaging Indonesian "
        "(Netflix/Kurzgesagt documentary style). Preserve ALL numbers, scientific units (km, MW, GHz, Hz, bar, °C), "
        "equations, and proper nouns verbatim. Render spelled-out units cleanly in Indonesian "
        "(e.g. 'sixty-hertz' -> '60 Hz', 'sixty times every second' -> '60 kali per detik'). "
        "Translate idioms naturally (e.g. 'software alarm race condition' -> 'konflik alarm perangkat lunak'). "
        "STRICT 1-TO-1 CUE ALIGNMENT: NEVER merge two cues, NEVER skip a cue, and NEVER shift text from id=N+1 into id=N — "
        "every output object {\"id\": N, \"text\": ...} MUST translate ONLY the exact English text of input id=N, even if id=N is a 1-word tail like 'once?' -> 'sekaligus?'. "
        "Keep each translated cue concise (<= 42 chars/line, max 2 lines). "
        "Return STRICT JSON array of objects with the exact same count and IDs: [{\"id\": <int>, \"text\": \"<indonesian>\"}].\n\n"
        + json.dumps(items, ensure_ascii=False)
    )
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
    gen_cfg: dict[str, Any] = {"temperature": 0.15, "responseMimeType": "application/json"}
    if model.startswith("gemini-2.5"):
        gen_cfg["thinkingConfig"] = {"thinkingBudget": 0}
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": gen_cfg,
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    raw_text = data["candidates"][0]["content"]["parts"][0]["text"]
    parsed = json.loads(raw_text)
    if not isinstance(parsed, list):
        raise ValueError("Expected JSON array from Gemini SRT translator")
    out: dict[int, str] = {}
    for row in parsed:
        out[int(row["id"])] = str(row["text"]).strip()
    return out


def _validate_translated_batch(req_items: list[dict[str, Any]], mapping: dict[int, str]) -> None:
    expected_ids = {int(item["id"]) for item in req_items}
    got_ids = set(mapping.keys())
    if got_ids != expected_ids:
        missing = sorted(expected_ids - got_ids)
        extra = sorted(got_ids - expected_ids)
        raise ValueError(f"Cue ID mismatch (missing={missing}, extra={extra})")
    for item in req_items:
        cid = int(item["id"])
        en_txt = str(item["text"]).strip()
        id_txt = str(mapping.get(cid, "")).strip()
        if not id_txt:
            raise ValueError(f"Empty Indonesian translation for cue {cid}")
        en_words = [w for w in en_txt.split() if w]
        id_words = [w for w in id_txt.split() if w]
        if len(en_words) >= 4 and id_txt.lower() == en_txt.lower():
            raise ValueError(f"Cue {cid} returned verbatim untranslated English")
        # Catch classic 1-cue shift where a 1-2 word tail cue absorbs the entire next sentence
        if len(en_words) <= 2 and len(id_words) >= 8:
            raise ValueError(f"Cue {cid} length anomaly ({len(en_words)} EN -> {len(id_words)} ID words; likely cue shift)")


def _translate_batch_with_bisect(
    batch: list[dict[str, Any]],
    keys: list[str],
    models: tuple[str, ...],
    key_state: list[int],
) -> dict[int, str]:
    req_items = [{"id": c["index"], "text": c["text"].replace("\n", " ")} for c in batch]
    last_err: Exception | None = None
    max_attempts = min(len(keys) * len(models), 4)
    for attempt in range(max_attempts):
        k = keys[(key_state[0] + attempt) % len(keys)]
        model = models[attempt % len(models)]
        try:
            mapping = _call_gemini_translate_batch(req_items, k, model)
            _validate_translated_batch(req_items, mapping)
            key_state[0] = (key_state[0] + attempt + 1) % len(keys)
            return mapping
        except (urllib.error.URLError, KeyError, ValueError, TimeoutError) as exc:
            last_err = exc
            continue

    if len(batch) > 1:
        mid = len(batch) // 2
        left = _translate_batch_with_bisect(batch[:mid], keys, models, key_state)
        right = _translate_batch_with_bisect(batch[mid:], keys, models, key_state)
        left.update(right)
        return left

    raise RuntimeError(f"Gemini ID translation failed on cue {batch[0]['index']}: {last_err}")


def translate_cues_to_indonesian(
    cues: list[dict[str, Any]],
    api_key: str | None = None,
    batch_size: int = 20,
) -> list[dict[str, Any]]:
    """Translate cues to natural Indonesian via Gemini Flash API, enforcing strict 1-to-1 cue alignment."""
    keys = _load_gemini_keys(api_key)
    if not keys:
        raise RuntimeError("No GEMINI_API_KEYS / GEMINI_API_KEY configured for Indonesian SRT translation.")

    models = ("gemini-2.5-flash", "gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-flash-latest")
    translated: list[dict[str, Any]] = []
    key_state = [0]
    for start in range(0, len(cues), batch_size):
        batch = cues[start : start + batch_size]
        mapping = _translate_batch_with_bisect(batch, keys, models, key_state)

        for c in batch:
            id_text = mapping[c["index"]]
            id_text = re.sub(r"sixty[\-\s]hertz", "60 Hz", id_text, flags=re.IGNORECASE)
            id_text = re.sub(r"60\s*Hz\s+per\s+detik", "60 kali per detik", id_text, flags=re.IGNORECASE)
            wrapped = wrap_caption_lines(id_text.replace("\n", " "), max_chars_per_line=42, max_lines=2)
            translated.append({
                "index": c["index"],
                "startSec": c["startSec"],
                "endSec": c["endSec"],
                "text": "\n".join(wrapped),
            })
    return translated


def export_episode_srts(
    timeline_path: Path,
    final_dir: Path,
    ep_cap: str,
    skip_id: bool = True,
) -> dict[str, Any]:
    """Export English-only `<EpCap>_Master_16x9.en.srt` by default (`.id.srt` only when `skip_id=False`)."""
    timeline = json.loads(timeline_path.read_text(encoding="utf-8"))
    en_cues = build_master_cues_from_timeline(timeline)
    if not en_cues:
        raise ValueError(f"No word timestamps found in {timeline_path}")

    final_dir.mkdir(parents=True, exist_ok=True)
    en_path = final_dir / f"{ep_cap}_Master_16x9.en.srt"
    en_path.write_text(render_srt(en_cues), encoding="utf-8")

    result: dict[str, Any] = {
        "episode": ep_cap.lower(),
        "cueCount": len(en_cues),
        "enSrtPath": str(en_path),
        "idSrtPath": None,
        "idWarning": None,
    }
    if not skip_id:
        try:
            id_cues = translate_cues_to_indonesian(en_cues)
            id_path = final_dir / f"{ep_cap}_Master_16x9.id.srt"
            id_path.write_text(render_srt(id_cues), encoding="utf-8")
            result["idSrtPath"] = str(id_path)
        except Exception as exc:
            result["idWarning"] = str(exc)
            print(f"[srt_exporter] WARNING: Indonesian translation skipped ({exc})", file=sys.stderr)
    return result


def main() -> None:
    ap = argparse.ArgumentParser(description="Blueprint Earth English-Only SRT Exporter (EN default; --include-id opt-in)")
    ap.add_argument("--episode", required=True, help="Episode id, e.g. ep15")
    ap.add_argument("--timeline", type=Path, default=None)
    ap.add_argument("--out-dir", type=Path, default=None, help="Override output dir (defaults to Final/Episode XX)")
    ap.add_argument("--skip-id", action="store_true", help="Backward-compatible no-op (EN-only is now the default)")
    ap.add_argument("--include-id", action="store_true", help="Opt-in legacy flag to also generate Indonesian .id.srt")
    args = ap.parse_args()

    ep = args.episode.strip().lower()
    ep_cap = ep.capitalize()
    tl_path = args.timeline or (ROOT_DIR / "src" / "data" / f"{ep}_timeline.json")
    if not tl_path.exists():
        print(f"ERROR: Timeline not found: {tl_path}", file=sys.stderr)
        sys.exit(2)

    ep_num = int("".join(ch for ch in ep if ch.isdigit()) or "0")
    out_dir = args.out_dir if args.out_dir is not None else (ROOT_DIR / "Final" / f"Episode {ep_num:02d}" if ep_num > 0 else ROOT_DIR / "Final")
    res = export_episode_srts(tl_path, out_dir, ep_cap, skip_id=(args.skip_id or not args.include_id))
    print(json.dumps(res, indent=2))


if __name__ == "__main__":
    main()
