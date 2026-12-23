#!/usr/bin/env python3
"""Blueprint Earth v9.2 — Automated Episode Production-Duration Telemetry CLI.

Tracks exact wall-clock start, phase transitions, cloud render time, proof QA time,
Critic scores, and cycle-over-cycle efficiency delta (`deltaVsPrevMinutes`), then
persists structured `productionTiming` into:
  - data/episode_registry.json
  - Final/EpXX_Metadata.json (+ studio-brain/episodes/EpXX_Metadata.json when present)
  - studio-brain/state/pending_runs.json (when present)

Usage:
  python3 scripts/episode_timer.py start --episode ep16
  python3 scripts/episode_timer.py mark --episode ep16 --phase broll
  python3 scripts/episode_timer.py finish --episode ep16 --critic-r1 95 --critic-final 97 --polish-rounds 0 --cloud-sec 840 --apply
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
    "assets",
    "audio",
    "broll",
    "tsx",
    "stills_critic",
    "cloud_dispatch",
    "cloud_done",
    "qa_handoff",
)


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


def start_timer(
    episode: str,
    started_utc: str | None = None,
    state_path: Path | None = None,
    force: bool = False,
) -> dict[str, Any]:
    ep_low, _ = canonical_episode(episode)
    path = state_path or default_state_path(ep_low)
    if path.exists() and not force:
        return json.loads(path.read_text(encoding="utf-8"))
    now = started_utc or utc_now_iso()
    state: dict[str, Any] = {
        "schemaVersion": 1,
        "episode": ep_low,
        "startedUtc": now,
        "dispatchedUtc": None,
        "cloudDoneUtc": None,
        "completedUtc": None,
        "currentPhase": "bootstrap",
        "currentPhaseStartedUtc": now,
        "phases": {},
    }
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")
    return state


def _close_active_phase(state: dict[str, Any], at_utc: str) -> None:
    cur = state.get("currentPhase")
    cur_start = state.get("currentPhaseStartedUtc")
    if cur and cur_start:
        elapsed = minutes_between(cur_start, at_utc)
        phases = state.setdefault("phases", {})
        phases[cur] = round(float(phases.get(cur, 0.0)) + elapsed, 1)


def mark_phase(
    episode: str,
    phase: str,
    at_utc: str | None = None,
    state_path: Path | None = None,
) -> dict[str, Any]:
    ep_low, _ = canonical_episode(episode)
    path = state_path or default_state_path(ep_low)
    now = at_utc or utc_now_iso()
    if not path.exists():
        state = start_timer(ep_low, started_utc=now, state_path=path)
    else:
        state = json.loads(path.read_text(encoding="utf-8"))

    _close_active_phase(state, now)
    if phase == "cloud_dispatch":
        state["dispatchedUtc"] = now
        state["currentPhase"] = "cloud_render"
    elif phase == "cloud_done":
        state["cloudDoneUtc"] = now
        state["currentPhase"] = "qa_handoff"
    else:
        state["currentPhase"] = phase
    state["currentPhaseStartedUtc"] = now
    path.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")
    return state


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


def build_production_timing(
    state: dict[str, Any],
    *,
    completed_utc: str | None = None,
    critic_r1: int | None = None,
    critic_final: int | None = None,
    polish_rounds: int | None = None,
    cloud_sec: float | None = None,
    top_bottleneck: str | None = None,
    prev_cycle_minutes: float | None = None,
) -> dict[str, Any]:
    now = completed_utc or utc_now_iso()
    working = json.loads(json.dumps(state))
    _close_active_phase(working, now)
    working["completedUtc"] = now
    working["currentPhase"] = None
    working["currentPhaseStartedUtc"] = None

    started = working["startedUtc"]
    dispatched = working.get("dispatchedUtc")
    cloud_done = working.get("cloudDoneUtc")

    total_min = minutes_between(started, now)
    phases = dict(working.get("phases") or {})

    if cloud_sec is not None and cloud_sec >= 0:
        cloud_min = round(float(cloud_sec) / 60.0, 1)
    elif dispatched and cloud_done:
        cloud_min = minutes_between(dispatched, cloud_done)
    elif "cloud_render" in phases:
        cloud_min = round(float(phases["cloud_render"]), 1)
    else:
        cloud_min = 0.0

    if dispatched:
        pre_prod_min = minutes_between(started, dispatched)
    else:
        pre_prod_min = round(max(0.0, total_min - cloud_min), 1)

    if cloud_done:
        proof_qa_min = minutes_between(cloud_done, now)
    elif dispatched:
        proof_qa_min = round(max(0.0, total_min - pre_prod_min - cloud_min), 1)
    else:
        proof_qa_min = round(float(phases.get("qa_handoff", 0.0)), 1)

    if cloud_min > 0:
        phases["cloudRender"] = cloud_min
        phases.pop("cloud_render", None)

    delta_vs_prev = round(total_min - prev_cycle_minutes, 1) if prev_cycle_minutes is not None else None

    if not top_bottleneck and phases:
        non_cloud = [(k, v) for k, v in phases.items() if k not in ("cloudRender", "cloud_render")]
        if non_cloud:
            top_k, top_v = max(non_cloud, key=lambda kv: kv[1])
            top_bottleneck = f"{top_k} ({top_v:.1f}m)"

    timing: dict[str, Any] = {
        "startedUtc": started,
        "dispatchedUtc": dispatched,
        "completedUtc": now,
        "totalCycleMinutes": total_min,
        "preProdMinutes": pre_prod_min,
        "cloudRenderMinutes": cloud_min,
        "proofQaMinutes": proof_qa_min,
        "criticRound1Score": critic_r1,
        "criticFinalScore": critic_final,
        "polishRounds": polish_rounds,
        "phaseBreakdownMinutes": phases,
        "topBottleneck": top_bottleneck or "",
        "deltaVsPrevMinutes": delta_vs_prev,
    }
    return timing


def format_timing_summary(timing: dict[str, Any], prev_ep: str | None = None) -> str:
    tot = timing.get("totalCycleMinutes")
    pre = timing.get("preProdMinutes")
    cld = timing.get("cloudRenderMinutes")
    qa = timing.get("proofQaMinutes")
    delta = timing.get("deltaVsPrevMinutes")
    parts = [f"Total: {tot}m (Pre {pre}m | Cloud {cld}m | QA {qa}m)"]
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


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(description="Blueprint Earth v9.2 Production-Duration Telemetry CLI")
    sub = ap.add_subparsers(dest="cmd", required=True)

    p_start = sub.add_parser("start", help="Start episode production timer")
    p_start.add_argument("--episode", required=True)
    p_start.add_argument("--started-utc", default="")
    p_start.add_argument("--state-path", default="")
    p_start.add_argument("--force", action="store_true")

    p_mark = sub.add_parser("mark", help="Mark transition to a new production phase")
    p_mark.add_argument("--episode", required=True)
    p_mark.add_argument("--phase", required=True, help=f"Phase name (standard: {', '.join(VALID_PHASES)})")
    p_mark.add_argument("--at-utc", default="")
    p_mark.add_argument("--state-path", default="")

    p_fin = sub.add_parser("finish", help="Finalize episode timing and optionally apply to registry/metadata/brain")
    p_fin.add_argument("--episode", required=True)
    p_fin.add_argument("--completed-utc", default="")
    p_fin.add_argument("--state-path", default="")
    p_fin.add_argument("--critic-r1", type=int, default=None)
    p_fin.add_argument("--critic-final", type=int, default=None)
    p_fin.add_argument("--polish-rounds", type=int, default=None)
    p_fin.add_argument("--cloud-sec", type=float, default=None)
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

    if args.cmd == "finish":
        ep_low, _ = canonical_episode(args.episode)
        path = sp or default_state_path(ep_low)
        if not path.exists():
            print(f"ERROR: Timing state file not found: {path}. Run 'start' first.", file=sys.stderr)
            sys.exit(2)
        state = json.loads(path.read_text(encoding="utf-8"))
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
            top_bottleneck=args.top_bottleneck or None,
            prev_cycle_minutes=prev_min,
        )
        state["finalTiming"] = timing
        state["completedUtc"] = timing["completedUtc"]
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
