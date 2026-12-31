#!/usr/bin/env python3
"""Blueprint Earth — Safe Rolling-Window Archived Episode Media Pruner.

Removes heavy historical rendered assets under `public/audio/epXX/` and
`public/media/epXX/` for archived completed episodes so `syntheticae/blueprint-earth`
stays fast to clone (< 250 MB) and fast to bundle in Remotion, while strictly
preserving:
  - All shared assets (`bpe_workshop`, `sfx`, `cc0_bank`, `brand`, `ep01_thumbs`,
    `ep01_v3`, `film_grain_256.png`) via exact `^ep\\d{2}$` folder matching.
  - The latest `--keep-latest N` completed episodes (default: 2).
  - Any episode not marked `status: "completed"` in `data/episode_registry.json`.
  - Any episode still in `"dispatched"` state in `studio-brain/state/pending_runs.json`.
  - 100% of `src/episodes/`, `src/data/`, and `Final/Episode XX/` files.

Usage:
  python3 scripts/prune_archived_episode_media.py --keep-latest 2 --dry-run
  python3 scripts/prune_archived_episode_media.py --keep-latest 2 --apply
"""
from __future__ import annotations

import argparse
import json
import re
import shutil
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
EP_DIR_RX = re.compile(r"^ep(\d{2,})$")
SAFE_PENDING_STATES = {"qa_approved", "parked", "synced_to_laptop"}


def _dir_stats(path: Path) -> tuple[int, int]:
    file_count = 0
    total_bytes = 0
    for item in path.rglob("*"):
        if item.is_file() or item.is_symlink():
            file_count += 1
            try:
                total_bytes += item.stat().st_size
            except OSError:
                pass
    return file_count, total_bytes


def _load_completed_episodes(registry_path: Path) -> list[str]:
    if not registry_path.exists():
        return []
    reg = json.loads(registry_path.read_text(encoding="utf-8"))
    completed: list[tuple[int, str]] = []
    for entry in reg.get("episodes") or []:
        if str(entry.get("status") or "").strip().lower() != "completed":
            continue
        ep_id = str(entry.get("id") or "").strip().lower()
        m = EP_DIR_RX.match(ep_id)
        if m:
            completed.append((int(m.group(1)), ep_id))
    completed.sort(key=lambda pair: pair[0])
    # Deduplicate preserving numeric ascending order
    seen: set[str] = set()
    ordered: list[str] = []
    for _, ep_id in completed:
        if ep_id not in seen:
            seen.add(ep_id)
            ordered.append(ep_id)
    return ordered


def _load_in_flight_episodes(pending_runs_path: Path | None) -> set[str]:
    if pending_runs_path is None or not pending_runs_path.exists():
        return set()
    data = json.loads(pending_runs_path.read_text(encoding="utf-8"))
    in_flight: set[str] = set()
    for run in data.get("runs") or []:
        ep_id = str(run.get("episode") or "").strip().lower()
        status = str(run.get("status") or "").strip().lower()
        if ep_id and status and status not in SAFE_PENDING_STATES:
            in_flight.add(ep_id)
    return in_flight


def plan_prune(
    root_dir: Path = ROOT_DIR,
    keep_latest: int = 2,
    registry_path: Path | None = None,
    pending_runs_path: Path | None = None,
) -> dict[str, Any]:
    if keep_latest < 0:
        raise ValueError("keep_latest must be >= 0")

    reg_path = registry_path or (root_dir / "data" / "episode_registry.json")
    pr_path = pending_runs_path if pending_runs_path is not None else (root_dir / "studio-brain" / "state" / "pending_runs.json")

    completed = _load_completed_episodes(reg_path)
    completed_set = set(completed)
    kept_episodes = set(completed[-keep_latest:]) if keep_latest > 0 else set()
    in_flight = _load_in_flight_episodes(pr_path)
    protected_episodes = kept_episodes | in_flight

    targets: list[dict[str, Any]] = []
    skipped: list[dict[str, Any]] = []

    for rel_parent in ("public/audio", "public/media"):
        parent = root_dir / rel_parent
        if not parent.exists():
            continue
        for child in sorted(parent.iterdir(), key=lambda p: p.name):
            if not child.is_dir():
                continue
            name = child.name
            if not EP_DIR_RX.match(name):
                # Shared asset folders (bpe_workshop, sfx, cc0_bank, brand, ep01_thumbs, ep01_v3)
                skipped.append({"path": f"{rel_parent}/{name}", "reason": "shared_or_non_episode"})
                continue
            if name in protected_episodes:
                reason = "in_flight_pending_run" if name in in_flight else "within_keep_latest"
                skipped.append({"path": f"{rel_parent}/{name}", "reason": reason})
                continue
            if name not in completed_set:
                skipped.append({"path": f"{rel_parent}/{name}", "reason": "not_completed_in_registry"})
                continue
            fcount, total_bytes = _dir_stats(child)
            targets.append(
                {
                    "episode": name,
                    "path": f"{rel_parent}/{name}",
                    "absPath": str(child),
                    "fileCount": fcount,
                    "bytes": total_bytes,
                    "mb": round(total_bytes / 1_000_000, 2),
                }
            )

    total_files = sum(t["fileCount"] for t in targets)
    total_bytes = sum(t["bytes"] for t in targets)
    return {
        "keepLatest": keep_latest,
        "completedCount": len(completed),
        "keptEpisodes": sorted(kept_episodes),
        "inFlightProtected": sorted(in_flight),
        "pruneDirCount": len(targets),
        "pruneFileCount": total_files,
        "reclaimMB": round(total_bytes / 1_000_000, 2),
        "targets": targets,
        "skipped": skipped,
    }


def execute_prune(plan: dict[str, Any]) -> dict[str, Any]:
    removed: list[str] = []
    for t in plan["targets"]:
        p = Path(t["absPath"])
        if p.exists() and p.is_dir():
            shutil.rmtree(p)
            removed.append(t["path"])
    return {
        "applied": True,
        "removedCount": len(removed),
        "removedPaths": removed,
        "reclaimedMB": plan["reclaimMB"],
    }


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(description="Blueprint Earth Rolling-Window Archived Episode Media Pruner")
    ap.add_argument("--root", type=Path, default=ROOT_DIR, help="Repository root directory")
    ap.add_argument("--keep-latest", type=int, default=2, help="Number of most recent completed episodes to retain in public/")
    ap.add_argument("--registry", type=Path, default=None, help="Override path to episode_registry.json")
    ap.add_argument("--pending-runs", type=Path, default=None, help="Override path to pending_runs.json")
    mode = ap.add_mutually_exclusive_group()
    mode.add_argument("--dry-run", action="store_true", help="Preview directories to prune without deleting (default)")
    mode.add_argument("--apply", action="store_true", help="Delete archived episode media/audio directories")
    args = ap.parse_args(argv)

    plan = plan_prune(
        root_dir=args.root,
        keep_latest=args.keep_latest,
        registry_path=args.registry,
        pending_runs_path=args.pending_runs,
    )
    out: dict[str, Any] = {"plan": {k: v for k, v in plan.items() if k != "skipped"}, "skippedCount": len(plan["skipped"])}
    if args.apply:
        out["result"] = execute_prune(plan)
    else:
        out["result"] = {"applied": False, "dryRun": True}
    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main()
