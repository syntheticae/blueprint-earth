#!/usr/bin/env python3
"""Blueprint Earth v12.4 — Automated Episode Production-Duration & Concurrent Span Telemetry CLI (v2).

Tracks exact wall-clock start, phase transitions, concurrent named spans (`compute|review|wait|authoring`),
cloud queue/active/retry separation (zero phantom gap), proof QA time, Critic scores & review round counts,
and cycle-over-cycle efficiency delta (`deltaVsPrevMinutes`), then persists structured `productionTiming` into:
  - data/episode_registry.json
  - Final/Episode XX/EpXX_Metadata.json (+ studio-brain/episodes/EpXX_Metadata.json when present)
  - studio-brain/state/pending_runs.json (when present)

Usage:
  python3 scripts/episode_timer.py start --episode ep23
  python3 scripts/episode_timer.py mark --episode ep23 --phase broll
  python3 scripts/episode_timer.py span-start --episode ep23 --name gate_a_thumb --category review
  python3 scripts/episode_timer.py span-end --episode ep23 --name gate_a_thumb
  python3 scripts/episode_timer.py finish --episode ep23 --critic-r1 93 --critic-final 95 --polish-rounds 0 --cloud-sec 798 --apply
"""

from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent

VALID_PHASES = (
    "bootstrap",
    "gate_a_thumb",
    "assets",
    "script_critic",
    "audio",
    "tts_whisper",
    "broll",
    "tsx",
    "stills_render",
    "visual_critic",
    "stills_critic",
    "cloud_dispatch",
    "cloud_queue",
    "cloud_retry",
    "cloud_done",
    "qa_handoff",
)

VALID_SPAN_CATEGORIES = (
    "compute",
    "review",
    "wait",
    "authoring",
)

# Soft milestone ordering for non-fatal skipped-phase warnings (canonical phase -> prerequisite groups).
_PREREQ_GROUPS: dict[str, tuple[tuple[str, ...], ...]] = {
    "tsx": (("audio", "tts_whisper"), ("broll",)),
    "stills_critic": (("tsx",),),
    "stills_render": (("tsx",),),
    "visual_critic": (("stills_render", "stills_critic", "tsx"),),
    "cloud_dispatch": (("stills_critic", "visual_critic", "stills_render"),),
}


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def parse_utc(ts: str) -> datetime:
    return datetime.fromisoformat(ts.strip().replace("Z", "+00:00"))


def minutes_between(start_iso: str, end_iso: str) -> float:
    secs = max(0.0, (parse_utc(end_iso) - parse_utc(start_iso)).total_seconds())
    return round(secs / 60.0, 1)


def canonical_episode(ep: str) -> tuple[str, str]:
    ep_low = ep.strip().lower()
    ep_cap = ep_low[:1].upper() + ep_low[1:]
    return ep_low, ep_cap


def default_state_path(ep: str, root: Path = ROOT_DIR) -> Path:
    ep_low, _ = canonical_episode(ep)
    return root / "out" / f"timing_{ep_low}.json"


def _ensure_v2_fields(state: dict[str, Any]) -> dict[str, Any]:
    state.setdefault("schemaVersion", 2)
    state.setdefault("firstDispatchedUtc", state.get("dispatchedUtc"))
    state.setdefault("cloudDispatches", 1 if state.get("dispatchedUtc") else 0)
    state.setdefault("phases", {})
    state.setdefault("spans", [])
    state.setdefault("openSpans", {})
    state.setdefault("warnings", [])
    return state


def start_timer(
    episode: str,
    started_utc: str | None = None,
    state_path: Path | None = None,
    force: bool = False,
) -> dict[str, Any]:
    ep_low, _ = canonical_episode(episode)
    path = state_path or default_state_path(ep_low)
    if path.exists() and not force:
        return _ensure_v2_fields(json.loads(path.read_text(encoding="utf-8")))
    now = started_utc or utc_now_iso()
    state: dict[str, Any] = {
        "schemaVersion": 2,
        "episode": ep_low,
        "startedUtc": now,
        "firstDispatchedUtc": None,
        "dispatchedUtc": None,
        "cloudDoneUtc": None,
        "completedUtc": None,
        "cloudDispatches": 0,
        "currentPhase": "bootstrap",
        "currentPhaseStartedUtc": now,
        "phases": {},
        "spans": [],
        "openSpans": {},
        "warnings": [],
    }
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")
    return state


def _close_active_phase(state: dict[str, Any], at_utc: str) -> None:
    cur = state.get("currentPhase")
    cur_start = state.get("currentPhaseStartedUtc")
    if cur and cur != "completed" and cur_start:
        elapsed = minutes_between(cur_start, at_utc)
        phases = state.setdefault("phases", {})
        phases[cur] = round(float(phases.get(cur, 0.0)) + elapsed, 1)


def _recorded_activity_names(state: dict[str, Any]) -> set[str]:
    seen = {str(k) for k, v in (state.get("phases") or {}).items() if float(v or 0.0) >= 0.0}
    cur = state.get("currentPhase")
    if cur:
        seen.add(str(cur))
    for sp in state.get("spans") or []:
        name = str(sp.get("name", ""))
        if name:
            seen.add(name)
            for token in VALID_PHASES:
                if token in name:
                    seen.add(token)
    for name in (state.get("openSpans") or {}).keys():
        seen.add(str(name))
        for token in VALID_PHASES:
            if token in str(name):
                seen.add(token)
    return seen


def mark_phase(
    episode: str,
    phase: str,
    at_utc: str | None = None,
    state_path: Path | None = None,
) -> dict[str, Any]:
    if phase not in VALID_PHASES:
        raise ValueError(f"Invalid phase {phase!r}. Expected one of: {', '.join(VALID_PHASES)}")
    ep_low, _ = canonical_episode(episode)
    path = state_path or default_state_path(ep_low)
    now = at_utc or utc_now_iso()
    if not path.exists():
        state = start_timer(ep_low, started_utc=now, state_path=path)
    else:
        state = _ensure_v2_fields(json.loads(path.read_text(encoding="utf-8")))

    _close_active_phase(state, now)

    # Non-fatal skipped-phase diagnostic (checks both phases and concurrent spans).
    seen = _recorded_activity_names(state)
    for prereq_group in _PREREQ_GROUPS.get(phase, ()):
        if not any(p in seen for p in prereq_group):
            msg = f"phase '{phase}' marked without prior {'/'.join(prereq_group)} phase or span"
            if msg not in state["warnings"]:
                state["warnings"].append(msg)
            print(f"[episode_timer WARN] {ep_low}: {msg}", file=sys.stderr)

    if phase == "cloud_dispatch":
        if not state.get("firstDispatchedUtc"):
            state["firstDispatchedUtc"] = now
        state["dispatchedUtc"] = now
        state["cloudDispatches"] = int(state.get("cloudDispatches") or 0) + 1
        state["currentPhase"] = "cloud_render"
    elif phase == "cloud_done":
        state["cloudDoneUtc"] = now
        state["currentPhase"] = "qa_handoff"
    else:
        state["currentPhase"] = phase
    state["currentPhaseStartedUtc"] = now
    path.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")
    return state


def start_span(
    episode: str,
    name: str,
    category: str,
    at_utc: str | None = None,
    meta: dict[str, Any] | None = None,
    *,
    state_path: Path | None = None,
) -> dict[str, Any] | None:
    if category not in VALID_SPAN_CATEGORIES:
        raise ValueError(f"Invalid span category {category!r}. Expected one of: {', '.join(VALID_SPAN_CATEGORIES)}")
    ep_low, _ = canonical_episode(episode)
    path = state_path or default_state_path(ep_low)
    if not path.exists():
        return None
    state = _ensure_v2_fields(json.loads(path.read_text(encoding="utf-8")))
    now = at_utc or utc_now_iso()
    entry = {
        "name": name.strip(),
        "category": category,
        "startUtc": now,
        "meta": dict(meta or {}),
    }
    state["openSpans"][entry["name"]] = entry
    path.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")
    return entry


def end_span(
    episode: str,
    name: str,
    at_utc: str | None = None,
    meta: dict[str, Any] | None = None,
    *,
    state_path: Path | None = None,
) -> dict[str, Any] | None:
    ep_low, _ = canonical_episode(episode)
    path = state_path or default_state_path(ep_low)
    if not path.exists():
        return None
    state = _ensure_v2_fields(json.loads(path.read_text(encoding="utf-8")))
    open_entry = (state.get("openSpans") or {}).pop(name.strip(), None)
    if not open_entry:
        return None
    now = at_utc or utc_now_iso()
    merged_meta = dict(open_entry.get("meta") or {})
    if meta:
        merged_meta.update(meta)
    span = {
        "name": open_entry["name"],
        "category": open_entry["category"],
        "startUtc": open_entry["startUtc"],
        "endUtc": now,
        "durMin": minutes_between(open_entry["startUtc"], now),
        "meta": merged_meta,
    }
    state["spans"].append(span)
    path.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")
    return span


def record_span(
    episode: str,
    name: str,
    category: str,
    start_utc: str,
    end_utc: str,
    meta: dict[str, Any] | None = None,
    *,
    state_path: Path | None = None,
    allow_completed: bool = False,
) -> dict[str, Any] | None:
    """Append a completed concurrent timing span into out/timing_<ep>.json.

    Safe no-op (returns None) when the episode timer file does not exist or has already
    been finalized (unless allow_completed=True), so pipeline scripts can instrument
    automatically without breaking standalone runs or polluting archived episodes.
    """
    if category not in VALID_SPAN_CATEGORIES:
        raise ValueError(f"Invalid span category {category!r}. Expected one of: {', '.join(VALID_SPAN_CATEGORIES)}")
    ep_low, _ = canonical_episode(episode)
    path = state_path or default_state_path(ep_low)
    if not path.exists():
        return None
    state = _ensure_v2_fields(json.loads(path.read_text(encoding="utf-8")))
    if state.get("completedUtc") and not allow_completed:
        return None
    span = {
        "name": name.strip(),
        "category": category,
        "startUtc": start_utc,
        "endUtc": end_utc,
        "durMin": minutes_between(start_utc, end_utc),
        "meta": dict(meta or {}),
    }
    state["spans"].append(span)
    path.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")
    return span


def find_previous_cycle_minutes(registry: dict[str, Any], current_ep: str) -> tuple[str | None, float | None]:
    ep_low, _ = canonical_episode(current_ep)
    episodes = registry.get("episodes") or []
    prev_id: str | None = None
    prev_min: float | None = None
    for ep in episodes:
        if ep.get("id") == ep_low:
            break
        pt = ep.get("productionTiming") or {}
        tot = pt.get("totalCycleMinutes")
        if isinstance(tot, (int, float)) and tot > 0:
            prev_id = str(ep.get("id"))
            prev_min = float(tot)
    return prev_id, prev_min


def _infer_review_round_count(spans: list[dict[str, Any]], prefixes: tuple[str, ...]) -> int | None:
    matched = [
        sp for sp in spans
        if sp.get("category") == "review" and any(str(sp.get("name", "")).startswith(p) for p in prefixes)
    ]
    return len(matched) if matched else None


def build_production_timing(
    state: dict[str, Any],
    *,
    completed_utc: str | None = None,
    critic_r1: int | None = None,
    critic_final: int | None = None,
    polish_rounds: int | None = None,
    cloud_sec: float | None = None,
    cloud_queue_sec: float | None = None,
    cloud_retry_sec: float | None = None,
    gate_a_rounds: int | None = None,
    script_rounds: int | None = None,
    visual_rounds: int | None = None,
    top_bottleneck: str | None = None,
    prev_cycle_minutes: float | None = None,
) -> dict[str, Any]:
    now = completed_utc or utc_now_iso()
    working = _ensure_v2_fields(json.loads(json.dumps(state)))
    _close_active_phase(working, now)

    # Auto-close any open spans cleanly at completion time.
    for open_name, open_entry in list((working.get("openSpans") or {}).items()):
        merged_meta = dict(open_entry.get("meta") or {})
        merged_meta["autoClosedOnFinish"] = True
        working["spans"].append(
            {
                "name": open_name,
                "category": open_entry.get("category", "wait"),
                "startUtc": open_entry["startUtc"],
                "endUtc": now,
                "durMin": minutes_between(open_entry["startUtc"], now),
                "meta": merged_meta,
            }
        )
    working["openSpans"] = {}
    working["completedUtc"] = now
    working["currentPhase"] = "completed"
    working["currentPhaseStartedUtc"] = None

    started = working["startedUtc"]
    first_dispatched = working.get("firstDispatchedUtc") or working.get("dispatchedUtc")
    dispatched = working.get("dispatchedUtc")
    cloud_done = working.get("cloudDoneUtc")
    cloud_dispatches = int(working.get("cloudDispatches") or (1 if first_dispatched else 0))

    total_min = minutes_between(started, now)
    phases = dict(working.get("phases") or {})
    spans = list(working.get("spans") or [])

    # Total cloud window from initial dispatch to final cloud completion.
    if first_dispatched and cloud_done:
        cloud_wall_min = minutes_between(first_dispatched, cloud_done)
    else:
        cloud_wall_min = round(
            float(phases.get("cloud_render", 0.0))
            + float(phases.get("cloud_queue", 0.0))
            + float(phases.get("cloud_retry", 0.0)),
            1,
        )

    # Explicit retry and queue durations from CLI flags, marked phases, or recorded spans.
    span_retry_min = round(
        sum(float(sp.get("durMin", 0.0)) for sp in spans if str(sp.get("name", "")) in ("cloud_retry", "cloud_queue_retry")),
        1,
    )
    span_queue_min = round(
        sum(float(sp.get("durMin", 0.0)) for sp in spans if str(sp.get("name", "")) == "cloud_queue"),
        1,
    )

    explicit_retry_min = (
        round(float(cloud_retry_sec) / 60.0, 1)
        if (cloud_retry_sec is not None and cloud_retry_sec >= 0)
        else round(max(float(phases.get("cloud_retry", 0.0)), span_retry_min), 1)
    )
    explicit_queue_min = (
        round(float(cloud_queue_sec) / 60.0, 1)
        if (cloud_queue_sec is not None and cloud_queue_sec >= 0)
        else round(max(float(phases.get("cloud_queue", 0.0)), span_queue_min), 1)
    )

    if cloud_sec is not None and cloud_sec >= 0:
        cloud_active_min = round(float(cloud_sec) / 60.0, 1)
    elif cloud_wall_min > 0:
        cloud_active_min = round(max(0.0, cloud_wall_min - explicit_queue_min - explicit_retry_min), 1)
    else:
        cloud_active_min = 0.0

    # Preserve 100% of non-active cloud wall-clock time (zero phantom gap when --cloud-sec < cloud_wall_min!).
    residual_cloud_min = round(max(0.0, cloud_wall_min - cloud_active_min - explicit_queue_min - explicit_retry_min), 1)
    if residual_cloud_min > 0:
        if cloud_dispatches > 1 and explicit_queue_min == 0.0:
            cloud_retry_min = round(explicit_retry_min + residual_cloud_min, 1)
            cloud_queue_min = explicit_queue_min
        else:
            cloud_queue_min = round(explicit_queue_min + residual_cloud_min, 1)
            cloud_retry_min = explicit_retry_min
    else:
        cloud_queue_min = explicit_queue_min
        cloud_retry_min = explicit_retry_min

    # Cap explicit queue/retry if they somehow exceeded cloud_wall_min when cloud_wall_min is known.
    cloud_total_accounted = round(cloud_active_min + cloud_queue_min + cloud_retry_min, 1)

    if first_dispatched:
        pre_prod_min = minutes_between(started, first_dispatched)
    else:
        pre_prod_min = round(max(0.0, total_min - cloud_total_accounted), 1)

    if cloud_done:
        proof_qa_min = minutes_between(cloud_done, now)
    elif first_dispatched:
        proof_qa_min = round(max(0.0, total_min - pre_prod_min - cloud_total_accounted), 1)
    else:
        proof_qa_min = round(float(phases.get("qa_handoff", 0.0)), 1)

    # Normalize cloud breakdown keys cleanly without dropping queue/retry minutes.
    phases.pop("cloud_render", None)
    phases.pop("cloud_queue", None)
    phases.pop("cloud_retry", None)
    if cloud_done and proof_qa_min >= 0:
        phases["qa_handoff"] = proof_qa_min
    if cloud_active_min > 0:
        phases["cloudRender"] = cloud_active_min
    if cloud_queue_min > 0:
        phases["cloudQueue"] = cloud_queue_min
    if cloud_retry_min > 0:
        phases["cloudRetry"] = cloud_retry_min

    phantom_gap_min = round(
        total_min - (pre_prod_min + cloud_queue_min + cloud_active_min + cloud_retry_min + proof_qa_min),
        1,
    )
    delta_vs_prev = round(total_min - prev_cycle_minutes, 1) if prev_cycle_minutes is not None else None

    # Allow cloudQueue / cloudRetry stalls to surface automatically as topBottleneck when dominant.
    if not top_bottleneck and phases:
        candidates = [(k, v) for k, v in phases.items() if k != "cloudRender"]
        if candidates:
            top_k, top_v = max(candidates, key=lambda kv: kv[1])
            top_bottleneck = f"{top_k} ({top_v:.1f}m)"

    resolved_gate_a = gate_a_rounds if gate_a_rounds is not None else _infer_review_round_count(spans, ("gate_a",))
    resolved_script = script_rounds if script_rounds is not None else _infer_review_round_count(spans, ("script_critic",))
    resolved_visual = visual_rounds if visual_rounds is not None else _infer_review_round_count(spans, ("visual_critic",))

    category_summary: dict[str, float] = {}
    for sp in spans:
        cat = str(sp.get("category", "other"))
        category_summary[cat] = round(category_summary.get(cat, 0.0) + float(sp.get("durMin", 0.0)), 1)

    timing: dict[str, Any] = {
        "schemaVersion": 2,
        "startedUtc": started,
        "firstDispatchedUtc": first_dispatched,
        "dispatchedUtc": dispatched,
        "completedUtc": now,
        "totalCycleMinutes": total_min,
        "preProdMinutes": pre_prod_min,
        "cloudRenderMinutes": cloud_active_min,
        "cloudActiveMinutes": cloud_active_min,
        "cloudQueueMinutes": cloud_queue_min,
        "cloudRetryMinutes": cloud_retry_min,
        "proofQaMinutes": proof_qa_min,
        "phantomGapMinutes": phantom_gap_min,
        "criticRound1Score": critic_r1,
        "criticFinalScore": critic_final,
        "polishRounds": polish_rounds,
        "reviewRounds": {
            "gateA": resolved_gate_a,
            "scriptCritic": resolved_script,
            "visualCritic": resolved_visual,
        },
        "phaseBreakdownMinutes": phases,
        "spans": spans,
        "categorySummaryMinutes": category_summary,
        "topBottleneck": top_bottleneck or "",
        "deltaVsPrevMinutes": delta_vs_prev,
    }
    return timing


def format_timing_summary(timing: dict[str, Any], prev_ep: str | None = None) -> str:
    tot = timing.get("totalCycleMinutes")
    pre = timing.get("preProdMinutes")
    cld = timing.get("cloudActiveMinutes", timing.get("cloudRenderMinutes"))
    q_min = float(timing.get("cloudQueueMinutes") or 0.0)
    r_min = float(timing.get("cloudRetryMinutes") or 0.0)
    qa = timing.get("proofQaMinutes")
    delta = timing.get("deltaVsPrevMinutes")
    cloud_bits = f"Cloud {cld}m"
    if q_min > 0:
        cloud_bits += f" + Queue {q_min}m"
    if r_min > 0:
        cloud_bits += f" + Retry {r_min}m"
    parts = [f"Total: {tot}m (Pre {pre}m | {cloud_bits} | QA {qa}m)"]
    if delta is not None:
        sign = "+" if delta > 0 else ""
        ref = f" vs {prev_ep.upper()}" if prev_ep else ""
        parts.append(f"Delta: {sign}{delta}m{ref}")
    if timing.get("criticFinalScore") is not None:
        r1 = timing.get("criticRound1Score")
        rf = timing.get("criticFinalScore")
        pr = timing.get("polishRounds")
        if r1 is not None and r1 != rf:
            parts.append(f"Critic: {r1}->{rf}/100 ({pr} polish)")
        else:
            parts.append(f"Critic: {rf}/100 ({pr or 0} polish)")
    return " | ".join(parts)


def apply_production_timing(
    episode: str,
    timing: dict[str, Any],
    *,
    registry_path: Path | None = None,
    metadata_paths: list[Path] | None = None,
    pending_runs_path: Path | None = None,
) -> dict[str, list[str]]:
    ep_low, ep_cap = canonical_episode(episode)
    updated: list[str] = []
    skipped: list[str] = []

    reg_p = registry_path or (ROOT_DIR / "data" / "episode_registry.json")
    if reg_p.exists():
        reg = json.loads(reg_p.read_text(encoding="utf-8"))
        matched = False
        for ep in reg.get("episodes") or []:
            if ep.get("id") == ep_low:
                ep["productionTiming"] = timing
                matched = True
                break
        if matched:
            reg_p.write_text(json.dumps(reg, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
            updated.append(str(reg_p))
        else:
            skipped.append(f"{reg_p} (episode {ep_low} not yet registered)")

    ep_num = int("".join(ch for ch in ep_low if ch.isdigit()) or "0")
    sub_meta = ROOT_DIR / "Final" / f"Episode {ep_num:02d}" / f"{ep_cap}_Metadata.json"
    flat_meta = ROOT_DIR / "Final" / f"{ep_cap}_Metadata.json"
    meta_targets = metadata_paths or [
        sub_meta if (ep_num > 0 and (sub_meta.exists() or not flat_meta.exists())) else flat_meta,
        ROOT_DIR / "studio-brain" / "episodes" / f"{ep_cap}_Metadata.json",
    ]
    for mp in meta_targets:
        if mp.exists():
            meta = json.loads(mp.read_text(encoding="utf-8"))
            meta["productionTiming"] = timing
            mp.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
            updated.append(str(mp))
        else:
            skipped.append(f"{mp} (missing)")

    pr_p = pending_runs_path or (ROOT_DIR / "studio-brain" / "state" / "pending_runs.json")
    if pr_p.exists():
        pr = json.loads(pr_p.read_text(encoding="utf-8"))
        compact = {
            "startedUtc": timing.get("startedUtc"),
            "totalCycleMinutes": timing.get("totalCycleMinutes"),
            "preProdMinutes": timing.get("preProdMinutes"),
            "cloudRenderMinutes": timing.get("cloudRenderMinutes"),
            "cloudActiveMinutes": timing.get("cloudActiveMinutes", timing.get("cloudRenderMinutes")),
            "cloudQueueMinutes": timing.get("cloudQueueMinutes", 0.0),
            "cloudRetryMinutes": timing.get("cloudRetryMinutes", 0.0),
            "proofQaMinutes": timing.get("proofQaMinutes"),
            "criticFinalScore": timing.get("criticFinalScore"),
            "polishRounds": timing.get("polishRounds"),
            "deltaVsPrevMinutes": timing.get("deltaVsPrevMinutes"),
        }
        matched_run = False
        for run in reversed(pr.get("runs") or []):
            if str(run.get("episode", "")).lower() == ep_low:
                run["productionTiming"] = compact
                matched_run = True
                break
        if matched_run:
            pr_p.write_text(json.dumps(pr, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
            updated.append(str(pr_p))
        else:
            skipped.append(f"{pr_p} (run for {ep_low} not found)")

    return {"updated": updated, "skipped": skipped}


def _parse_meta_json(raw: str) -> dict[str, Any]:
    if not raw or not raw.strip():
        return {}
    parsed = json.loads(raw)
    if not isinstance(parsed, dict):
        raise ValueError("--meta-json must decode to a JSON object")
    return parsed


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(description="Blueprint Earth v12.4 Production-Duration & Concurrent Span Telemetry CLI")
    sub = ap.add_subparsers(dest="cmd", required=True)

    p_start = sub.add_parser("start", help="Start episode production timer")
    p_start.add_argument("--episode", required=True)
    p_start.add_argument("--started-utc", default="")
    p_start.add_argument("--state-path", default="")
    p_start.add_argument("--force", action="store_true")

    p_mark = sub.add_parser("mark", help="Mark transition to a new production phase")
    p_mark.add_argument("--episode", required=True)
    p_mark.add_argument("--phase", required=True, choices=VALID_PHASES, help=f"Phase name ({', '.join(VALID_PHASES)})")
    p_mark.add_argument("--at-utc", default="")
    p_mark.add_argument("--state-path", default="")

    p_sstart = sub.add_parser("span-start", help="Start a concurrent named timing span")
    p_sstart.add_argument("--episode", required=True)
    p_sstart.add_argument("--name", required=True)
    p_sstart.add_argument("--category", required=True, choices=VALID_SPAN_CATEGORIES)
    p_sstart.add_argument("--at-utc", default="")
    p_sstart.add_argument("--meta-json", default="")
    p_sstart.add_argument("--state-path", default="")

    p_send = sub.add_parser("span-end", help="End a previously started concurrent timing span")
    p_send.add_argument("--episode", required=True)
    p_send.add_argument("--name", required=True)
    p_send.add_argument("--at-utc", default="")
    p_send.add_argument("--meta-json", default="")
    p_send.add_argument("--state-path", default="")

    p_fin = sub.add_parser("finish", help="Finalize episode timing and optionally apply to registry/metadata/brain")
    p_fin.add_argument("--episode", required=True)
    p_fin.add_argument("--completed-utc", default="")
    p_fin.add_argument("--state-path", default="")
    p_fin.add_argument("--critic-r1", type=int, default=None)
    p_fin.add_argument("--critic-final", type=int, default=None)
    p_fin.add_argument("--polish-rounds", type=int, default=None)
    p_fin.add_argument("--gate-a-rounds", type=int, default=None)
    p_fin.add_argument("--script-rounds", type=int, default=None)
    p_fin.add_argument("--visual-rounds", type=int, default=None)
    p_fin.add_argument("--cloud-sec", type=float, default=None)
    p_fin.add_argument("--cloud-queue-sec", type=float, default=None)
    p_fin.add_argument("--cloud-retry-sec", type=float, default=None)
    p_fin.add_argument("--top-bottleneck", default="")
    p_fin.add_argument("--apply", action="store_true")
    p_fin.add_argument("--registry-path", default="")
    p_fin.add_argument("--pending-runs-path", default="")

    args = ap.parse_args(argv)
    sp = Path(args.state_path) if getattr(args, "state_path", "") else None

    if args.cmd == "start":
        st = start_timer(args.episode, started_utc=args.started_utc or None, state_path=sp, force=args.force)
        print(json.dumps(st, indent=2))
        return

    if args.cmd == "mark":
        st = mark_phase(args.episode, args.phase, at_utc=args.at_utc or None, state_path=sp)
        print(json.dumps(st, indent=2))
        return

    if args.cmd == "span-start":
        entry = start_span(
            args.episode,
            args.name,
            args.category,
            at_utc=args.at_utc or None,
            meta=_parse_meta_json(args.meta_json),
            state_path=sp,
        )
        print(json.dumps({"started": entry}, indent=2))
        return

    if args.cmd == "span-end":
        span = end_span(
            args.episode,
            args.name,
            at_utc=args.at_utc or None,
            meta=_parse_meta_json(args.meta_json),
            state_path=sp,
        )
        print(json.dumps({"ended": span}, indent=2))
        return

    if args.cmd == "finish":
        ep_low, _ = canonical_episode(args.episode)
        path = sp or default_state_path(ep_low)
        if not path.exists():
            print(f"ERROR: Timing state file not found: {path}. Run 'start' first.", file=sys.stderr)
            sys.exit(2)
        state = _ensure_v2_fields(json.loads(path.read_text(encoding="utf-8")))
        reg_path = Path(args.registry_path) if args.registry_path else (ROOT_DIR / "data" / "episode_registry.json")
        prev_ep: str | None = None
        prev_min: float | None = None
        if reg_path.exists():
            prev_ep, prev_min = find_previous_cycle_minutes(json.loads(reg_path.read_text(encoding="utf-8")), ep_low)

        timing = build_production_timing(
            state,
            completed_utc=args.completed_utc or None,
            critic_r1=args.critic_r1,
            critic_final=args.critic_final,
            polish_rounds=args.polish_rounds,
            cloud_sec=args.cloud_sec,
            cloud_queue_sec=args.cloud_queue_sec,
            cloud_retry_sec=args.cloud_retry_sec,
            gate_a_rounds=args.gate_a_rounds,
            script_rounds=args.script_rounds,
            visual_rounds=args.visual_rounds,
            top_bottleneck=args.top_bottleneck or None,
            prev_cycle_minutes=prev_min,
        )
        state["finalTiming"] = timing
        state["completedUtc"] = timing["completedUtc"]
        state["currentPhase"] = "completed"
        state["currentPhaseStartedUtc"] = None
        state["openSpans"] = {}
        state["spans"] = timing["spans"]
        state["phases"] = timing["phaseBreakdownMinutes"]
        path.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")

        applied: dict[str, list[str]] = {"updated": [], "skipped": []}
        if args.apply:
            pr_path = Path(args.pending_runs_path) if args.pending_runs_path else None
            applied = apply_production_timing(
                ep_low,
                timing,
                registry_path=reg_path,
                pending_runs_path=pr_path,
            )

        print(
            json.dumps(
                {
                    "episode": ep_low,
                    "summary": format_timing_summary(timing, prev_ep),
                    "productionTiming": timing,
                    "applied": applied,
                },
                indent=2,
            )
        )


if __name__ == "__main__":
    main()
