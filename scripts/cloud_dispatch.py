#!/usr/bin/env python3
"""Blueprint Earth v12.4 — Deterministic GitHub Actions Cloud Dispatch & 3-Min Ghost-Queue Guard.

Dispatches `.github/workflows/render-episode.yml`, resolves the exact new `run_id`,
polls `/actions/runs/{id}/jobs` up to `--ghost-timeout` (default 180s), and if GitHub
ghost-queues the run with `jobs: []` (like EP22 run 52444058020), automatically:
  1. Cancels the ghost run (`/cancel` with `/force-cancel` fallback),
  2. Logs a `cloud_queue_retry` span into `episode_timer` (best-effort),
  3. Re-dispatches cleanly (up to `--max-retries`),
  4. Optionally watches the active run to completion and sweeps any orphaned artifacts
     from superseded ghost-cancelled runs.
"""

from __future__ import annotations

import argparse
import datetime
import json
import subprocess
import sys
import time
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_REPO = "syntheticae/blueprint-earth"
DEFAULT_WORKFLOW = "render-episode.yml"


def utc_now() -> datetime.datetime:
    return datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0)


def utc_iso(dt: datetime.datetime | None = None) -> str:
    val = dt or utc_now()
    return val.isoformat().replace("+00:00", "Z")


def parse_utc(ts: str) -> datetime.datetime:
    return datetime.datetime.fromisoformat(ts.strip().replace("Z", "+00:00"))


def default_episode_comps(episode: str) -> tuple[str, str]:
    ep_low = episode.strip().lower()
    ep_cap = ep_low[:1].upper() + ep_low[1:]
    chapters = ",".join(f"{ep_cap}Ch{i:02d}" for i in range(1, 7))
    teasers = f"{ep_cap}Short1Vertical,{ep_cap}Short2Vertical"
    return chapters, teasers


def _run_cmd(cmd: list[str], *, check: bool = True, cwd: Path = ROOT) -> subprocess.CompletedProcess[str]:
    return subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, check=check)


def _gh_api_json(endpoint: str, *, method: str = "GET", paginate: bool = False) -> Any:
    cmd = ["gh", "api"]
    if method != "GET":
        cmd.extend(["-X", method])
    if paginate:
        cmd.append("--paginate")
    cmd.append(endpoint)
    proc = _run_cmd(cmd, check=True)
    raw = (proc.stdout or "").strip()
    if not raw:
        return {}
    if paginate and "\n" in raw:
        # Handle concatenated JSON objects from `gh api --paginate`
        decoder = json.JSONDecoder()
        idx = 0
        objs: list[Any] = []
        while idx < len(raw):
            while idx < len(raw) and raw[idx].isspace():
                idx += 1
            if idx >= len(raw):
                break
            obj, end = decoder.raw_decode(raw, idx)
            objs.append(obj)
            idx = end
        if len(objs) == 1:
            return objs[0]
        merged_arts: list[Any] = []
        for obj in objs:
            if isinstance(obj, dict) and isinstance(obj.get("artifacts"), list):
                merged_arts.extend(obj["artifacts"])
        if merged_arts:
            return {"artifacts": merged_arts}
        return objs
    return json.loads(raw)


def _record_timer_span(
    episode: str,
    name: str,
    category: str,
    start_utc: str,
    end_utc: str,
    meta: dict[str, Any] | None = None,
) -> None:
    try:
        sys.path.insert(0, str(ROOT / "scripts"))
        import episode_timer  # type: ignore

        fn = getattr(episode_timer, "record_span", None)
        if callable(fn):
            fn(episode, name, category, start_utc, end_utc, meta=meta)
    except Exception:
        pass


def _mark_timer_phase(episode: str, phase: str) -> None:
    try:
        sys.path.insert(0, str(ROOT / "scripts"))
        import episode_timer  # type: ignore

        fn = getattr(episode_timer, "mark_phase", None)
        if callable(fn):
            fn(episode, phase)
    except Exception:
        pass


def resolve_head_sha(cwd: Path = ROOT) -> str:
    proc = _run_cmd(["git", "rev-parse", "HEAD"], check=True, cwd=cwd)
    return proc.stdout.strip()


def dispatch_workflow(
    repo: str,
    workflow: str,
    episode: str,
    chapters: str,
    teasers: str,
    ref: str = "main",
) -> None:
    cmd = [
        "gh",
        "workflow",
        "run",
        workflow,
        "-R",
        repo,
        "--ref",
        ref,
        "-f",
        f"episode={episode}",
        "-f",
        f"master_chapters={chapters}",
        "-f",
        f"teasers={teasers}",
    ]
    _run_cmd(cmd, check=True)


def find_dispatched_run(
    repo: str,
    workflow: str,
    head_sha: str,
    not_before: datetime.datetime,
    exclude_ids: set[int],
    *,
    timeout_sec: int = 60,
    poll_sec: int = 3,
    sleep_fn: Any = time.sleep,
) -> dict[str, Any]:
    deadline = time.monotonic() + max(1, timeout_sec)
    cutoff = not_before - datetime.timedelta(seconds=10)
    while True:
        data = _gh_api_json(
            f"repos/{repo}/actions/workflows/{workflow}/runs?event=workflow_dispatch&per_page=15"
        )
        runs = data.get("workflow_runs") or []
        for run in runs:
            rid = int(run.get("id") or 0)
            if rid <= 0 or rid in exclude_ids:
                continue
            if head_sha and run.get("head_sha") and str(run["head_sha"]) != head_sha:
                continue
            created = run.get("created_at")
            if created and parse_utc(created) < cutoff:
                continue
            return run
        if time.monotonic() >= deadline:
            raise RuntimeError(
                f"Timed out after {timeout_sec}s waiting to resolve dispatched run_id for {workflow} (sha={head_sha[:8]})"
            )
        sleep_fn(poll_sec)


def wait_for_job_expansion(
    repo: str,
    run_id: int,
    *,
    ghost_timeout_sec: int = 180,
    poll_interval_sec: int = 15,
    sleep_fn: Any = time.sleep,
    clock_fn: Any = time.monotonic,
) -> dict[str, Any]:
    t0 = clock_fn()
    deadline = t0 + max(1, ghost_timeout_sec)
    while True:
        jobs_doc = _gh_api_json(f"repos/{repo}/actions/runs/{run_id}/jobs?per_page=30")
        jobs = jobs_doc.get("jobs") or []
        elapsed = round(max(0.0, clock_fn() - t0), 1)
        if len(jobs) > 0:
            return {"expanded": True, "jobs": jobs, "elapsedSec": elapsed, "status": "expanded"}

        run_doc = _gh_api_json(f"repos/{repo}/actions/runs/{run_id}")
        status = str(run_doc.get("status") or "")
        conclusion = run_doc.get("conclusion")
        if status == "completed":
            return {
                "expanded": False,
                "jobs": [],
                "elapsedSec": elapsed,
                "status": f"completed:{conclusion}",
            }

        remaining = deadline - clock_fn()
        if remaining <= 0:
            return {"expanded": False, "jobs": [], "elapsedSec": elapsed, "status": "ghost_timeout"}
        sleep_fn(min(poll_interval_sec, remaining))


def cancel_ghost_run(
    repo: str,
    run_id: int,
    *,
    force_wait_sec: int = 15,
    sleep_fn: Any = time.sleep,
) -> dict[str, Any]:
    force_used = False
    try:
        _gh_api_json(f"repos/{repo}/actions/runs/{run_id}/cancel", method="POST")
    except Exception:
        pass

    if force_wait_sec > 0:
        sleep_fn(force_wait_sec)

    run_doc = _gh_api_json(f"repos/{repo}/actions/runs/{run_id}")
    status = str(run_doc.get("status") or "")
    conclusion = str(run_doc.get("conclusion") or "")
    if status != "completed" and conclusion != "cancelled":
        force_used = True
        try:
            _gh_api_json(f"repos/{repo}/actions/runs/{run_id}/force-cancel", method="POST")
        except Exception:
            pass
        run_doc = _gh_api_json(f"repos/{repo}/actions/runs/{run_id}")
        status = str(run_doc.get("status") or "")
        conclusion = str(run_doc.get("conclusion") or "")

    return {
        "runId": run_id,
        "status": status,
        "conclusion": conclusion,
        "forceCancelUsed": force_used,
    }


def cleanup_run_artifacts(repo: str, run_id: int) -> list[str]:
    doc = _gh_api_json(f"repos/{repo}/actions/runs/{run_id}/artifacts", paginate=True)
    arts = doc.get("artifacts") or [] if isinstance(doc, dict) else []
    deleted: list[str] = []
    for art in arts:
        if art.get("expired"):
            continue
        art_id = art.get("id")
        name = str(art.get("name") or art_id)
        if art_id:
            _gh_api_json(f"repos/{repo}/actions/artifacts/{art_id}", method="DELETE")
            deleted.append(name)
    return deleted


def watch_run(repo: str, run_id: int) -> dict[str, Any]:
    proc = _run_cmd(["gh", "run", "watch", str(run_id), "-R", repo, "--exit-status"], check=False)
    run_doc = _gh_api_json(f"repos/{repo}/actions/runs/{run_id}")
    jobs_doc = _gh_api_json(f"repos/{repo}/actions/runs/{run_id}/jobs?per_page=30")
    jobs = jobs_doc.get("jobs") or []
    created_times = [parse_utc(j["created_at"]) for j in jobs if j.get("created_at")]
    done_times = [parse_utc(j["completed_at"]) for j in jobs if j.get("completed_at")]
    active_sec = 0.0
    if created_times and done_times:
        active_sec = round(max(0.0, (max(done_times) - min(created_times)).total_seconds()), 1)
    elif run_doc.get("created_at") and run_doc.get("updated_at"):
        active_sec = round(
            max(0.0, (parse_utc(run_doc["updated_at"]) - parse_utc(run_doc["created_at"])).total_seconds()),
            1,
        )
    conclusion = str(run_doc.get("conclusion") or ("success" if proc.returncode == 0 else "failure"))
    if proc.returncode != 0:
        raise RuntimeError(
            f"Cloud render run {run_id} failed (conclusion={conclusion}): {(proc.stderr or proc.stdout).strip()[:400]}"
        )
    return {
        "runId": run_id,
        "status": str(run_doc.get("status") or "completed"),
        "conclusion": conclusion,
        "activeSec": active_sec,
        "jobCount": len(jobs),
    }


def dispatch_and_guard(
    *,
    episode: str,
    chapters: str,
    teasers: str,
    repo: str = DEFAULT_REPO,
    workflow: str = DEFAULT_WORKFLOW,
    ref: str = "main",
    head_sha: str = "",
    ghost_timeout_sec: int = 180,
    poll_interval_sec: int = 15,
    max_retries: int = 2,
    watch: bool = True,
    cleanup_superseded: bool = True,
    mark_timer: bool = True,
    sleep_fn: Any = time.sleep,
    clock_fn: Any = time.monotonic,
) -> dict[str, Any]:
    ep_low = episode.strip().lower()
    sha = head_sha.strip() or resolve_head_sha()
    overall_t0 = clock_fn()
    seen_ids: set[int] = set()
    ghost_cancelled: list[dict[str, Any]] = []
    cleaned_artifacts: list[str] = []
    active_run_id: int | None = None
    attempts = 0

    if mark_timer:
        _mark_timer_phase(ep_low, "cloud_dispatch")

    total_attempts = 1 + max(0, max_retries)
    for attempt in range(1, total_attempts + 1):
        attempts = attempt
        attempt_start_dt = utc_now()
        attempt_start_iso = utc_iso(attempt_start_dt)
        print(
            f"[cloud_dispatch] Attempt {attempt}/{total_attempts}: dispatching {workflow} for {ep_low} (sha={sha[:8]})...",
            file=sys.stderr,
            flush=True,
        )
        dispatch_workflow(repo, workflow, ep_low, chapters, teasers, ref=ref)
        run_obj = find_dispatched_run(
            repo,
            workflow,
            sha,
            attempt_start_dt,
            seen_ids,
            sleep_fn=sleep_fn,
        )
        run_id = int(run_obj["id"])
        seen_ids.add(run_id)
        print(
            f"[cloud_dispatch] Resolved run_id={run_id}; guarding job expansion (timeout={ghost_timeout_sec}s)...",
            file=sys.stderr,
            flush=True,
        )
        exp = wait_for_job_expansion(
            repo,
            run_id,
            ghost_timeout_sec=ghost_timeout_sec,
            poll_interval_sec=poll_interval_sec,
            sleep_fn=sleep_fn,
            clock_fn=clock_fn,
        )
        if exp["expanded"]:
            active_run_id = run_id
            print(
                f"[cloud_dispatch] Run {run_id} expanded {len(exp['jobs'])} jobs in {exp['elapsedSec']}s.",
                file=sys.stderr,
                flush=True,
            )
            break

        print(
            f"[cloud_dispatch] Ghost-queue detected on run {run_id} ({exp['status']} after {exp['elapsedSec']}s, jobs=[]). Cancelling...",
            file=sys.stderr,
            flush=True,
        )
        cancel_res = cancel_ghost_run(repo, run_id, sleep_fn=sleep_fn)
        ghost_cancelled.append(cancel_res)
        if mark_timer:
            _record_timer_span(
                ep_low,
                "cloud_queue_retry",
                "wait",
                attempt_start_iso,
                utc_iso(),
                meta={"cancelledRunId": run_id, "attempt": attempt, "forceCancelUsed": cancel_res["forceCancelUsed"]},
            )
        if cleanup_superseded:
            cleaned_artifacts.extend(cleanup_run_artifacts(repo, run_id))

    if active_run_id is None:
        raise RuntimeError(
            f"All {total_attempts} cloud dispatch attempts ghost-queued with jobs=[] for {ep_low}: "
            f"{[g['runId'] for g in ghost_cancelled]}"
        )

    watch_res: dict[str, Any] | None = None
    if watch:
        render_start_iso = utc_iso()
        watch_res = watch_run(repo, active_run_id)
        if mark_timer:
            _record_timer_span(
                ep_low,
                "cloud_render",
                "compute",
                render_start_iso,
                utc_iso(),
                meta={"runId": active_run_id, "conclusion": watch_res["conclusion"], "activeSec": watch_res["activeSec"]},
            )
            _mark_timer_phase(ep_low, "cloud_done")
        # Post-watch sweep: if any previously ghost-cancelled run woke up late and uploaded artifacts, delete them now
        if cleanup_superseded:
            for g in ghost_cancelled:
                cleaned_artifacts.extend(cleanup_run_artifacts(repo, int(g["runId"])))

    return {
        "episode": ep_low,
        "repo": repo,
        "workflow": workflow,
        "headSha": sha,
        "runId": str(active_run_id),
        "attempts": attempts,
        "ghostCancelledRunIds": [str(g["runId"]) for g in ghost_cancelled],
        "ghostCancelDetails": ghost_cancelled,
        "cleanedArtifacts": cleaned_artifacts,
        "watched": watch,
        "conclusion": watch_res["conclusion"] if watch_res else "in_progress",
        "activeSec": watch_res["activeSec"] if watch_res else None,
        "totalElapsedSec": round(max(0.0, clock_fn() - overall_t0), 1),
    }


def main() -> None:
    ap = argparse.ArgumentParser(
        description="Blueprint Earth v12.4 Deterministic Cloud Dispatch & 3-Min Ghost-Queue Guard"
    )
    ap.add_argument("--episode", required=True, help="Episode id, e.g. ep23")
    ap.add_argument("--chapters", default=None, help="Comma-separated 16:9 chapter comp IDs")
    ap.add_argument("--teasers", default=None, help="Comma-separated 9:16 vertical comp IDs")
    ap.add_argument("--workflow", default=DEFAULT_WORKFLOW)
    ap.add_argument("--repo", default=DEFAULT_REPO)
    ap.add_argument("--ref", default="main")
    ap.add_argument("--head-sha", default="")
    ap.add_argument("--ghost-timeout", type=int, default=180, help="Max seconds with jobs=[] before auto-cancel & retry")
    ap.add_argument("--poll-interval", type=int, default=15, help="Seconds between job-expansion polls")
    ap.add_argument("--max-retries", type=int, default=2, help="Max re-dispatch retries after ghost-queue cancel")
    ap.add_argument("--no-watch", action="store_true", help="Exit once jobs expand instead of watching to completion")
    ap.add_argument("--no-cleanup-superseded", action="store_true", help="Skip cleaning artifacts on ghost-cancelled runs")
    ap.add_argument("--no-mark-timer", action="store_true", help="Skip episode_timer.py hooks")
    args = ap.parse_args()

    def_ch, def_ts = default_episode_comps(args.episode)
    chapters = args.chapters if args.chapters is not None else def_ch
    teasers = args.teasers if args.teasers is not None else def_ts

    res = dispatch_and_guard(
        episode=args.episode,
        chapters=chapters,
        teasers=teasers,
        repo=args.repo,
        workflow=args.workflow,
        ref=args.ref,
        head_sha=args.head_sha,
        ghost_timeout_sec=args.ghost_timeout,
        poll_interval_sec=args.poll_interval,
        max_retries=args.max_retries,
        watch=not args.no_watch,
        cleanup_superseded=not args.no_cleanup_superseded,
        mark_timer=not args.no_mark_timer,
    )
    print(json.dumps(res, indent=2))


if __name__ == "__main__":
    main()
