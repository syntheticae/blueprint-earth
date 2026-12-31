#!/usr/bin/env python3
"""Blueprint Earth v12.4 — Fast Single-Browser JPEG Audit Grids & Delta-Only Polish Stills Renderer.

Features:
  - Crisp JPEG q=90 primary audit grids (`chapters_grid.jpg`, `sims_audit_grid.jpg`,
    `shorts_all_subbeats_grid.jpg`) at enlarged 640x360 (16:9) / 360x640 (9:16) tile sizes
    (pass `--legacy-png` for PNG grids; redundant `teasers_grid` omitted unless `--include-teasers`).
  - `--changed-only`: auto-detect modified `src/episodes/<ep>/*.tsx` via git diff (or combine with
    `--only <tag_or_shot_id>`) and auto-reuse fresh bundles when untouched.
  - `--diff-grid`: emit compact `polish_delta_grid.jpg` containing ONLY re-rendered tiles for fast
    Delta-Only R2 Visual Critic re-audits.
  - Best-effort `episode_timer.record_span(..., "stills_render", "compute", ...)` instrumentation.

Usage:
  python3 scripts/render_episode_stills.py --episode ep23
  python3 scripts/render_episode_stills.py --episode ep23 --changed-only --only ch03_relativity_barchart
"""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import numpy as np
from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parent.parent
NPX = "npx.cmd" if sys.platform == "win32" else "npx"
NODE = "node.exe" if sys.platform == "win32" else "node"
GL_ARG = "angle" if sys.platform == "win32" else "swangle"
GL_FLAG = f"--gl={GL_ARG}"
FAST_RENDERER = ROOT / "scripts" / "render_stills_fast.mjs"
DEFAULT_WORKERS = min(4, max(1, os.cpu_count() or 2))


def _utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def run_cmd(cmd: list[str], label: str) -> None:
    proc = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        print(f"FAILED [{label}]:\n{proc.stdout}\n{proc.stderr}", file=sys.stderr)
        sys.exit(proc.returncode)


def render_still(bundle_dir: Path, comp_id: str, out_path: Path, frame: int, fmt: str = "jpeg") -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        NPX,
        "remotion",
        "still",
        str(bundle_dir),
        comp_id,
        str(out_path),
        f"--frame={frame}",
        GL_FLAG,
        f"--image-format={fmt}",
    ]
    run_cmd(cmd, f"{comp_id}@{frame}")


def measure_luma_spread(img_path: Path) -> dict[str, float]:
    arr = np.asarray(Image.open(img_path).convert("RGB"), dtype=np.float32)
    luma = 0.2126 * arr[:, :, 0] + 0.7152 * arr[:, :, 1] + 0.0722 * arr[:, :, 2]
    return {
        "mean": round(float(luma.mean()), 2),
        "std": round(float(luma.std()), 2),
        "p95_p05": round(float(np.percentile(luma, 95) - np.percentile(luma, 5)), 2),
    }


def make_grid(
    paths: list[tuple[str, Path]],
    cols: int,
    tile_w: int,
    tile_h: int,
    out_path: Path,
    *,
    jpeg_quality: int = 90,
    aspect_fit: bool = False,
) -> None:
    if not paths:
        return
    cols = max(1, min(cols, len(paths)))
    rows = (len(paths) + cols - 1) // cols
    label_h = 30
    bg = (9, 13, 20)
    canvas = Image.new("RGB", (cols * tile_w, rows * (tile_h + label_h)), bg)
    draw = ImageDraw.Draw(canvas)
    max_lbl_chars = max(32, (tile_w - 20) // 7)
    for i, (label, p) in enumerate(paths):
        raw = Image.open(p).convert("RGB")
        if aspect_fit:
            im = ImageOps.pad(raw, (tile_w, tile_h), method=Image.Resampling.LANCZOS, color=bg)
        else:
            im = raw.resize((tile_w, tile_h), Image.Resampling.LANCZOS)
        r, c = divmod(i, cols)
        x = c * tile_w
        y = r * (tile_h + label_h)
        canvas.paste(im, (x, y))
        draw.rectangle([x, y + tile_h, x + tile_w, y + tile_h + label_h], fill=(14, 42, 77))
        draw.text((x + 10, y + tile_h + 8), label[:max_lbl_chars], fill=(242, 237, 228))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    if out_path.suffix.lower() in (".jpg", ".jpeg"):
        canvas.save(out_path, format="JPEG", quality=jpeg_quality, optimize=True, subsampling=0)
    else:
        canvas.save(out_path, optimize=True)


def make_mobile_thumb_qa(thumb_path: Path, out_path: Path, duration_label: str) -> None:
    full = Image.open(thumb_path).convert("RGB")
    draw_full = ImageDraw.Draw(full)
    x1, y1 = 1280 - 16 - 140, 720 - 16 - 44
    x2, y2 = 1280 - 16, 720 - 16
    draw_full.rounded_rectangle([x1, y1, x2, y2], radius=8, fill=(10, 10, 12), outline=(220, 60, 60), width=2)
    draw_full.text((x1 + 36, y1 + 14), duration_label, fill=(255, 255, 255))
    mobile = full.resize((320, 180), Image.Resampling.LANCZOS)
    sheet = Image.new("RGB", (1280, 940), (14, 18, 26))
    sheet.paste(full, (0, 0))
    sheet.paste(mobile, (480, 740))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, optimize=True)


def _sample_beats(beats: list[dict[str, Any]], target_count: int) -> list[tuple[int, float]]:
    """Deterministically spread `target_count` samples across all beats of a unit."""
    n = len(beats)
    if n == 0:
        return []
    if n >= target_count:
        idxs = [min(n - 1, int(round(i * (n - 1) / max(1, target_count - 1)))) for i in range(target_count)]
        return [(idx, 0.35 if idx > 0 else 0.14) for idx in idxs]
    picks: list[tuple[int, float]] = []
    for idx in range(n):
        picks.append((idx, 0.18 if idx == 0 else 0.32))
    extra = target_count - len(picks)
    for e in range(extra):
        b_idx = min(n - 1, (e + 1) % n)
        picks.append((b_idx, 0.72))
    picks.sort(key=lambda t: (t[0], t[1]))
    return picks


def _settled_local_offset(dur: int, frac: float, min_local: int = 38) -> int:
    """Return a settled local frame offset (>= min_local when beat duration allows, clamped to dur - 8)
    so CAD plotter reveals, BlueprintBarChart rows, and staggered Card-2 reveals are fully legible."""
    safe_dur = max(1, int(dur))
    hi = max(0, safe_dur - 8)
    raw = int(round(safe_dur * frac))
    return min(hi, max(min(min_local, hi), raw))


def build_still_plan(ep: str, timeline: dict[str, Any], stills_dir: Path) -> tuple[list[tuple[str, str, Path, int, str]], list[tuple[str, str, Path, int, str]], list[tuple[str, str, Path, int, str]]]:
    ep_low = ep.strip().lower()
    ep_cap = ep_low[:1].upper() + ep_low[1:]

    ch_jobs: list[tuple[str, str, Path, int, str]] = []
    for ch in timeline.get("chapters") or []:
        cid = ch["id"]
        num = cid.replace("ch", "")
        comp = f"{ep_cap}Ch{num}"
        beats = ch.get("beats") or []
        for idx_p, (b_idx, frac) in enumerate(_sample_beats(beats, 4), start=1):
            b = beats[b_idx]
            dur = int(b["durationFrames"])
            local_off = int(dur * frac) if b_idx == 0 else _settled_local_offset(dur, frac, min_local=38)
            fr = int(b["startFrame"]) + local_off
            tag = f"{cid}_p{idx_p}_b{b_idx + 1:02d}_{b.get('role', 'beat')}"
            ch_jobs.append((f"{comp} · {tag} @{fr}", comp, stills_dir / f"{tag}.jpg", fr, tag))

    ts_jobs: list[tuple[str, str, Path, int, str]] = []
    f0_jobs: list[tuple[str, str, Path, int, str]] = [
        (f"{ep_cap}Ch01_f0", f"{ep_cap}Ch01", stills_dir / "frame0_ch01.jpg", 0, "frame0_ch01"),
    ]
    for group in ("teasers", "shorts"):
        raw = timeline.get(group) or {}
        if not isinstance(raw, dict):
            continue
        for vid, vdata in raw.items():
            v_cap = vid[:1].upper() + vid[1:]
            comp = f"{ep_cap}{v_cap}Vertical"
            f0_jobs.append((f"{ep_cap}_{vid}_f0", comp, stills_dir / f"frame0_{vid}.jpg", 0, f"frame0_{vid}"))
            beats = vdata.get("beats") or []
            for slot_i, (b_idx, frac) in enumerate(_sample_beats(beats, 6), start=1):
                b = beats[b_idx]
                fr = int(b["startFrame"] + b["durationFrames"] * frac)
                tag = f"{vid}_s{slot_i:02d}_b{b_idx + 1}_{b.get('role', 'beat')}"
                ts_jobs.append((f"{vid.upper()} B{b_idx + 1} ({int(frac * 100)}%) @{fr}", comp, stills_dir / f"{tag}.jpg", fr, tag))

    return ch_jobs, ts_jobs, f0_jobs


def _resolve_sequence_windows(
    src: str,
    beats: list[dict[str, Any]],
    seq_count: int,
    total_frames: int,
) -> list[tuple[int, int]]:
    """Compute exact (startFrame, durationFrames) for each <TransitionSeries.Sequence>,
    accounting for splitBeats (e.g. Beat i split 40/60 or 50/50 into two consecutive sequences)
    and transition overlap padding."""
    if seq_count <= 0:
        return []
    if len(beats) == seq_count:
        return [(int(b["startFrame"]), max(1, int(b["durationFrames"]))) for b in beats]

    # Parse `splitBeats = [ ... ]` entries when present in the TSX file
    m_sb = re.search(r"const\s+splitBeats\s*=\s*\[([\s\S]*?)\];", src)
    if m_sb:
        body = m_sb.group(1)
        # Parse each item in splitBeats in declaration order
        raw_durs: list[int] = []
        # Map split helper variables like `const b3HalfA = Math.round(ch.beats[3].durationFrames * 0.4);`
        half_vars: dict[str, int] = {}
        for hm in re.finditer(
            r"const\s+(\w+)\s*=\s*Math\.round\(\s*(?:ch|short)\.beats\[(\d+)\]\.durationFrames\s*\*\s*([0-9.]+)\s*\)",
            src,
        ):
            vname, b_i, frac = hm.group(1), int(hm.group(2)), float(hm.group(3))
            if b_i < len(beats):
                half_vars[vname] = int(round(int(beats[b_i]["durationFrames"]) * frac))

        for line in body.splitlines():
            ln = line.strip()
            if not ln or ln.startswith("//"):
                continue
            m_plain = re.match(r"^(?:ch|short)\.beats\[(\d+)\]\s*,?$", ln)
            if m_plain:
                bi = int(m_plain.group(1))
                if bi < len(beats):
                    raw_durs.append(max(1, int(beats[bi]["durationFrames"])))
                continue
            m_half = re.search(r"durationFrames\s*:\s*(?:ch|short)\.beats\[(\d+)\]\.durationFrames\s*-\s*(\w+)", ln)
            if m_half:
                bi, vn = int(m_half.group(1)), m_half.group(2)
                if bi < len(beats):
                    raw_durs.append(max(1, int(beats[bi]["durationFrames"]) - half_vars.get(vn, int(beats[bi]["durationFrames"]) // 2)))
                continue
            m_var = re.search(r"durationFrames\s*:\s*(\w+)", ln)
            if m_var and m_var.group(1) in half_vars:
                raw_durs.append(max(1, half_vars[m_var.group(1)]))
                continue

        if len(raw_durs) == seq_count:
            # Compute cumulative start frames directly from raw_durs (exact timeline positions!)
            windows: list[tuple[int, int]] = []
            cursor = 0
            for d in raw_durs:
                windows.append((cursor, d))
                cursor += d
            return windows

    # Support helper `splitBeatsToFive(ch.beats)` which splits the single longest beat 50/50
    if re.search(r"\bsplitBeatsToFive\s*\(", src) and 0 < len(beats) < seq_count and len(beats) + 1 == seq_count:
        longest_idx = max(range(len(beats)), key=lambda i: int(beats[i]["durationFrames"]))
        raw_durs = []
        for idx, b in enumerate(beats):
            d = max(1, int(b["durationFrames"]))
            if idx == longest_idx:
                half = int(round(d / 2.0))
                raw_durs.extend([half, max(1, d - half)])
            else:
                raw_durs.append(d)
        windows = []
        cursor = 0
        for d in raw_durs:
            windows.append((cursor, d))
            cursor += d
        return windows

    # Fallback: proportional partition of total_frames across seq_count
    step = max(1, total_frames // seq_count)
    return [(i * step, step if i < seq_count - 1 else max(1, total_frames - i * step)) for i in range(seq_count)]


def _split_shot_blocks(blk: str) -> list[str]:
    """Split a <TransitionSeries.Sequence> block into per-shot slices preserving `id:` and JSX body."""
    id_matches = list(re.finditer(r'\bid\s*:\s*"([^"]+)"', blk))
    if id_matches:
        slices: list[str] = []
        for i, m in enumerate(id_matches):
            start = m.start()
            end = id_matches[i + 1].start() if i + 1 < len(id_matches) else len(blk)
            chunk = blk[start:end]
            if "render" in chunk:
                slices.append(chunk)
        if slices:
            return slices
    shot_parts = re.split(r"(?=\bstartFrame\s*:)", blk)
    shots = [p for p in shot_parts[1:] if "render" in p]
    return shots or [blk]


def _discover_sim_and_spine_jobs(
    ep: str,
    timeline: dict[str, Any],
    stills_dir: Path,
) -> list[tuple[str, str, Path, int, str]]:
    """v12.4: Auto-sample EVERY custom <*Sim mode="...">, <*Cad3D>, <*Svg>, & <SpecimenSpine activeStageIndex={...}>
    shot using exact splitBeats sequence windows so 100% of custom SVG/3D modes appear in sims_audit_grid.jpg."""
    ep_low = ep.strip().lower()
    ep_cap = ep_low[:1].upper() + ep_low[1:]
    ep_dir = ROOT / "src" / "episodes" / ep_low
    if not ep_dir.exists():
        return []
    jobs: list[tuple[str, str, Path, int, str]] = []
    seen_keys: set[str] = set()
    for ch in timeline.get("chapters") or []:
        cid = ch["id"]
        num = cid.replace("ch", "")
        comp = f"{ep_cap}Ch{num}"
        ch_file = ep_dir / f"{ep_cap}Chapter{num}.tsx"
        if not ch_file.exists():
            continue
        src = ch_file.read_text(encoding="utf-8")
        beats = ch.get("beats") or []
        seq_blocks = list(re.finditer(r"<TransitionSeries\.Sequence\b[\s\S]*?</TransitionSeries\.Sequence>", src))
        windows = _resolve_sequence_windows(src, beats, len(seq_blocks), int(ch["durationFrames"]))
        for b_idx, seq_m in enumerate(seq_blocks):
            if b_idx >= len(windows):
                break
            b_start, b_dur = windows[b_idx]
            blk = seq_m.group(0)
            shots = _split_shot_blocks(blk)
            n_shots = max(1, len(shots))
            for s_idx, s_blk in enumerate(shots):
                sim_m = re.search(r"<([A-Za-z0-9_]*(?:Sim|Svg))\b([^>]*)/?>", s_blk)
                spine_m = re.search(r"<SpecimenSpine\b[\s\S]{0,400}?activeStageIndex=\{\s*(\d+)\s*\}", s_blk)
                cad_m = re.search(r"<([A-Za-z0-9_]*Cad3D)\b", s_blk)
                chart_m = re.search(r"<(StagedBlueprintChart|BlueprintMapCanvas|BlueprintBarChart|BlueprintCompareBeat|BlueprintVersusBeat)\b", s_blk)
                kind_key = None
                if sim_m:
                    mode_m = re.search(r'mode="([^"]+)"', sim_m.group(2))
                    mode_val = mode_m.group(1) if mode_m else "default"
                    kind_key = f"sim_{sim_m.group(1)}_{mode_val}"
                elif spine_m:
                    kind_key = f"spine_stage{spine_m.group(1)}"
                elif cad_m:
                    kind_key = f"cad_{cad_m.group(1)}"
                elif chart_m:
                    kind_key = f"{cid}_v11_{chart_m.group(1)}"
                if not kind_key or kind_key in seen_keys:
                    continue
                seen_keys.add(kind_key)
                # Sample at >= 38 local frames (or 68%, clamped to dur - 8) so animated ForceVectors,
                # BlueprintBarChart rows, and staggered Card-2 reveals (revealStartFrame=26) are fully settled.
                shot_start = b_start + int(round((s_idx / float(n_shots)) * b_dur))
                shot_dur = max(1, int(round(b_dur / float(n_shots))))
                fr = min(int(ch["durationFrames"]) - 1, shot_start + _settled_local_offset(shot_dur, 0.68, min_local=38))
                safe_tag = re.sub(r"[^A-Za-z0-9_]+", "_", f"{cid}_{kind_key}").lower()
                jobs.append((f"{comp} · {kind_key} @{fr}", comp, stills_dir / f"{safe_tag}.jpg", fr, safe_tag))
    return jobs


def _discover_chapter_shot_jobs(
    ep: str,
    timeline: dict[str, Any],
    stills_dir: Path,
) -> list[tuple[str, str, Path, int, str]]:
    """Discover every named MultiAngleShotDirector shot (`id: "..."`) in EpXXChapter01..06.tsx
    so targeted `--only <shot_id>` delta renders work for any chapter shot."""
    ep_low = ep.strip().lower()
    ep_cap = ep_low[:1].upper() + ep_low[1:]
    ep_dir = ROOT / "src" / "episodes" / ep_low
    if not ep_dir.exists():
        return []
    jobs: list[tuple[str, str, Path, int, str]] = []
    seen_ids: set[str] = set()
    for ch in timeline.get("chapters") or []:
        cid = ch["id"]
        num = cid.replace("ch", "")
        comp = f"{ep_cap}Ch{num}"
        ch_file = ep_dir / f"{ep_cap}Chapter{num}.tsx"
        if not ch_file.exists():
            continue
        src = ch_file.read_text(encoding="utf-8")
        beats = ch.get("beats") or []
        seq_blocks = list(re.finditer(r"<TransitionSeries\.Sequence\b[\s\S]*?</TransitionSeries\.Sequence>", src))
        windows = _resolve_sequence_windows(src, beats, len(seq_blocks), int(ch["durationFrames"]))
        for b_idx, seq_m in enumerate(seq_blocks):
            if b_idx >= len(windows):
                break
            b_start, b_dur = windows[b_idx]
            shots = _split_shot_blocks(seq_m.group(0))
            n_shots = max(1, len(shots))
            for s_idx, s_blk in enumerate(shots):
                id_m = re.search(r'\bid\s*:\s*"([^"]+)"', s_blk)
                if not id_m:
                    continue
                shot_id = id_m.group(1)
                safe_tag = re.sub(r"[^A-Za-z0-9_]+", "_", shot_id).lower()
                if safe_tag in seen_ids:
                    continue
                seen_ids.add(safe_tag)
                shot_start = b_start + int(round((s_idx / float(n_shots)) * b_dur))
                shot_dur = max(1, int(round(b_dur / float(n_shots))))
                fr = min(int(ch["durationFrames"]) - 1, shot_start + _settled_local_offset(shot_dur, 0.68, min_local=38))
                jobs.append((f"{comp} · {shot_id} @{fr}", comp, stills_dir / f"{safe_tag}.jpg", fr, safe_tag))
    return jobs


def _discover_short_subbeat_jobs(
    ep: str,
    timeline: dict[str, Any],
    stills_dir: Path,
) -> list[tuple[str, str, Path, int, str]]:
    """v12.4: Auto-sample EVERY MultiAngleShotDirector sub-shot across Short1 & Short2
    using exact splitBeats sequence windows into shorts_all_subbeats_grid.jpg."""
    ep_low = ep.strip().lower()
    ep_cap = ep_low[:1].upper() + ep_low[1:]
    ep_dir = ROOT / "src" / "episodes" / ep_low
    if not ep_dir.exists():
        return []
    jobs: list[tuple[str, str, Path, int, str]] = []
    raw_shorts = timeline.get("shorts") or {}
    if not isinstance(raw_shorts, dict):
        return []
    for sid, sdata in raw_shorts.items():
        s_cap = sid[:1].upper() + sid[1:]
        comp = f"{ep_cap}{s_cap}Vertical"
        tsx = ep_dir / f"{comp}.tsx"
        if not tsx.exists():
            continue
        src = tsx.read_text(encoding="utf-8")
        beats = sdata.get("beats") or []
        total_frames = int(sdata.get("durationFrames") or 1)
        seq_blocks = list(re.finditer(r"<TransitionSeries\.Sequence\b[\s\S]*?</TransitionSeries\.Sequence>", src))
        windows = _resolve_sequence_windows(src, beats, len(seq_blocks), total_frames)
        for b_idx, seq_m in enumerate(seq_blocks):
            if b_idx >= len(windows):
                break
            b_start, b_dur = windows[b_idx]
            blk = seq_m.group(0)
            shot_ids = re.findall(r'id\s*:\s*"([^"]+)"', blk)
            n_shots = max(1, len(shot_ids))
            for s_idx in range(n_shots):
                shot_start = b_start + int(round((s_idx / float(n_shots)) * b_dur))
                shot_dur = max(1, int(round(b_dur / float(n_shots))))
                frac = 0.72 if (b_idx == 0 and s_idx == 0) else 0.60
                fr = min(total_frames - 1, shot_start + int(round(shot_dur * frac)))
                shot_lbl = shot_ids[s_idx] if s_idx < len(shot_ids) else f"b{b_idx + 1}_s{s_idx + 1}"
                safe_tag = re.sub(r"[^A-Za-z0-9_]+", "_", f"sub_{sid}_b{b_idx + 1}_{s_idx + 1}_{shot_lbl}").lower()
                jobs.append((f"{sid.upper()} B{b_idx + 1}.{s_idx + 1} {shot_lbl} @{fr}", comp, stills_dir / f"{safe_tag}.jpg", fr, safe_tag))
    return jobs


def detect_changed_episode_files(ep: str, root: Path = ROOT) -> list[str]:
    """Return sorted repo-relative paths of modified/untracked TSX/TS files for `ep` or shared components."""
    ep_low = ep.strip().lower()
    targets = [f"src/episodes/{ep_low}", "src/components"]
    found: set[str] = set()
    for cmd in (
        ["git", "diff", "--name-only", "HEAD", "--", *targets],
        ["git", "status", "--porcelain", "--", *targets],
    ):
        proc = subprocess.run(cmd, cwd=root, capture_output=True, text=True, check=False)
        if proc.returncode != 0:
            continue
        for raw in (proc.stdout or "").splitlines():
            ln = raw.strip()
            if not ln:
                continue
            if cmd[1] == "status":
                # Porcelain format: XY <path> (or XY <old> -> <new>)
                path_part = raw[3:].strip()
                if " -> " in path_part:
                    path_part = path_part.split(" -> ", 1)[1].strip()
                ln = path_part
            if ln.endswith((".ts", ".tsx")):
                found.add(ln)
    return sorted(found)


def map_changed_files_to_tokens(ep: str, changed_files: list[str]) -> tuple[set[str], bool]:
    """Map changed episode/component files to still-job filter tokens.

    Returns `(tokens, impacts_all_episode)`.
    """
    ep_low = ep.strip().lower()
    tokens: set[str] = set()
    impacts_all = False
    for rel in changed_files:
        norm = rel.replace("\\", "/")
        name = Path(norm).name
        if norm.startswith("src/components/"):
            impacts_all = True
            continue
        if not norm.startswith(f"src/episodes/{ep_low}/"):
            continue
        m_ch = re.search(r"Chapter(\d{2})\.tsx$", name, re.IGNORECASE)
        if m_ch:
            tokens.add(f"ch{m_ch.group(1)}")
            continue
        m_sh = re.search(r"Short(\d+)Vertical\.tsx$", name, re.IGNORECASE)
        if m_sh:
            tokens.add(f"short{m_sh.group(1)}")
            continue
        m_ts = re.search(r"Teaser(\d+)Vertical\.tsx$", name, re.IGNORECASE)
        if m_ts:
            tokens.add(f"teaser{m_ts.group(1)}")
            continue
        low_name = name.lower()
        if "sims" in low_name:
            tokens.add("sim_")
        elif "cad3d" in low_name:
            tokens.add("cad_")
        elif "specimen" in low_name:
            tokens.add("spine_")
        elif "thumbnail" in low_name:
            tokens.add("thumbnail")
        else:
            impacts_all = True
    return tokens, impacts_all


def select_jobs_for_filters(
    base_jobs: list[tuple[str, str, Path, int, str]],
    chapter_shot_jobs: list[tuple[str, str, Path, int, str]],
    *,
    only_tags: set[str] | None = None,
    changed_tokens: set[str] | None = None,
    changed_only: bool = False,
    impacts_all: bool = False,
) -> list[tuple[str, str, Path, int, str]]:
    """Select and deduplicate still jobs for `--only` and/or `--changed-only` filters."""
    if not only_tags and not changed_only:
        return list(base_jobs)

    if only_tags:
        low_only = {t.lower() for t in only_tags}
        matched: list[tuple[str, str, Path, int, str]] = []
        seen_cf: set[tuple[str, int]] = set()
        # Check exact/substring chapter shot IDs first so `--only ch03_relativity_barchart` resolves cleanly.
        for j in chapter_shot_jobs:
            if any(t in j[4].lower() for t in low_only):
                key = (j[1], j[3])
                if key not in seen_cf:
                    seen_cf.add(key)
                    matched.append(j)
        for j in base_jobs:
            if any(t in j[4].lower() or t in j[1].lower() for t in low_only):
                key = (j[1], j[3])
                if key not in seen_cf:
                    seen_cf.add(key)
                    matched.append(j)
        return matched

    # changed_only without --only
    if impacts_all:
        return list(base_jobs)
    if not changed_tokens:
        return []
    low_ch = {t.lower() for t in changed_tokens}
    return [j for j in base_jobs if any(t in j[4].lower() for t in low_ch)]


def _bundle_is_fresh(ep: str, bundle_dir: Path, root: Path = ROOT) -> bool:
    idx = bundle_dir / "index.html"
    if not idx.exists():
        return False
    bundle_mtime = idx.stat().st_mtime
    ep_low = ep.strip().lower()
    watch_paths = [
        root / "src" / "episodes" / ep_low,
        root / "src" / "components",
        root / "src" / "data" / f"{ep_low}_timeline.json",
    ]
    for wp in watch_paths:
        if wp.is_file():
            if wp.stat().st_mtime > bundle_mtime:
                return False
        elif wp.is_dir():
            for child in wp.rglob("*"):
                if child.is_file() and child.suffix in (".ts", ".tsx", ".json"):
                    if child.stat().st_mtime > bundle_mtime:
                        return False
    return True


def build_polish_delta_grid(
    rendered_jobs: list[tuple[str, str, Path, int, str]],
    out_path: Path,
    *,
    jpeg_quality: int = 90,
) -> Path | None:
    """Compose a compact `polish_delta_grid.jpg` containing ONLY re-rendered non-thumbnail tiles."""
    delta_tiles = [(lbl, p, comp) for lbl, comp, p, _, tag in rendered_jobs if tag != "thumbnail" and p.exists()]
    if not delta_tiles:
        return None
    vertical_flags = [("vertical" in comp.lower()) for _, _, comp in delta_tiles]
    all_vertical = all(vertical_flags)
    all_landscape = not any(vertical_flags)
    pairs = [(lbl, p) for lbl, p, _ in delta_tiles]
    if all_vertical:
        make_grid(pairs, cols=min(6, len(pairs)), tile_w=360, tile_h=640, out_path=out_path, jpeg_quality=jpeg_quality)
    elif all_landscape:
        make_grid(pairs, cols=min(4, len(pairs)), tile_w=640, tile_h=360, out_path=out_path, jpeg_quality=jpeg_quality)
    else:
        make_grid(
            pairs,
            cols=min(4, len(pairs)),
            tile_w=640,
            tile_h=360,
            out_path=out_path,
            jpeg_quality=jpeg_quality,
            aspect_fit=True,
        )
    return out_path


def render_stills_batch_fast(
    bundle_dir: Path,
    jobs: list[tuple[str, str, Path, int, str]],
    stills_dir: Path,
    workers: int,
    fmt_override: dict[str, str] | None = None,
) -> dict[str, Any]:
    """Run all still renders inside ONE Chromium instance via scripts/render_stills_fast.mjs."""
    jobs_file = stills_dir / "_fast_jobs.json"
    payload = [
        {
            "compId": comp,
            "outPath": str(out_p),
            "frame": int(fr),
            "fmt": (fmt_override or {}).get(tag, "jpeg"),
            "jpegQuality": 90,
        }
        for _, comp, out_p, fr, tag in jobs
    ]
    jobs_file.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    proc = subprocess.run(
        [
            NODE,
            str(FAST_RENDERER),
            "--bundle",
            str(bundle_dir),
            "--jobs",
            str(jobs_file),
            "--gl",
            GL_ARG,
            "--concurrency",
            str(max(1, workers)),
        ],
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"render_stills_fast.mjs failed:\n{proc.stdout}\n{proc.stderr}")
    lines = [ln.strip() for ln in (proc.stdout or "").splitlines() if ln.strip().startswith("{")]
    return json.loads(lines[-1]) if lines else {"renderedCount": len(jobs)}


def _record_stills_span(ep: str, start_utc: str, end_utc: str, meta: dict[str, Any]) -> None:
    try:
        sys.path.insert(0, str(ROOT / "scripts"))
        import episode_timer  # noqa: PLC0415

        episode_timer.record_span(ep, "stills_render", "compute", start_utc, end_utc, meta=meta)
    except Exception:
        pass


def main(argv: list[str] | None = None) -> None:
    start_utc = _utc_now_iso()
    ap = argparse.ArgumentParser(description="Blueprint Earth v12.4 Fast JPEG Audit Grids & Delta-Only Stills Renderer")
    ap.add_argument("--episode", required=True, help="Episode id, e.g. ep23")
    ap.add_argument("--only", default="", help="Comma-separated tag or shot-id substrings (e.g. ch03_relativity_barchart)")
    ap.add_argument(
        "--changed-only",
        action="store_true",
        help="Auto-detect modified src/episodes/<ep>/*.tsx via git diff (or combine with --only) and emit polish_delta_grid.jpg",
    )
    ap.add_argument(
        "--diff-grid",
        action="store_true",
        help="Emit compact polish_delta_grid.jpg containing ONLY re-rendered tiles for Delta-Only R2 Visual Critic",
    )
    ap.add_argument("--include-teasers", action="store_true", help="Include legacy teasers_grid (redundant with shorts_all_subbeats_grid on Ep17+)")
    ap.add_argument("--legacy-png", action="store_true", help="Save contact grids as PNG instead of default JPEG q=90")
    ap.add_argument("--reuse-bundle", action="store_true", help="Reuse existing out/<ep>_preview_bundle without re-bundling")
    ap.add_argument("--skip-tsc", action="store_true", help="Skip npx tsc --noEmit check")
    ap.add_argument("--skip-thumb", action="store_true", help="Skip Remotion EpXXThumbnailA render (use pre-installed Nano Banana PNG)")
    ap.add_argument("--legacy-cli", action="store_true", help="Fallback to per-still npx remotion still subprocesses")
    ap.add_argument("--workers", type=int, default=DEFAULT_WORKERS, help=f"Parallel Remotion still workers (default {DEFAULT_WORKERS})")
    args = ap.parse_args(argv)

    ep = args.episode.strip().lower()
    ep_cap = ep[:1].upper() + ep[1:]
    ep_num = int("".join(ch for ch in ep if ch.isdigit()) or "0")
    bundle_dir = ROOT / "out" / f"{ep}_preview_bundle"
    stills_dir = ROOT / "out" / f"stills_{ep}"
    thumb_dir = ROOT / "Final" / f"Episode {ep_num:02d}" if ep_num > 0 else ROOT / "Final"
    thumb_out = thumb_dir / f"{ep_cap}_Thumbnail_A_EditorialCollage.png"
    timeline_path = ROOT / "src" / "data" / f"{ep}_timeline.json"
    entry_path = ROOT / "src" / "episodes" / ep / "entry.ts"
    entry_arg = str(entry_path.relative_to(ROOT)) if entry_path.exists() else "src/index.ts"
    grid_ext = "png" if args.legacy_png else "jpg"

    only_tags = {t.strip() for t in args.only.split(",") if t.strip()} or None
    stills_dir.mkdir(parents=True, exist_ok=True)
    thumb_out.parent.mkdir(parents=True, exist_ok=True)
    timeline = json.loads(timeline_path.read_text(encoding="utf-8"))

    changed_files: list[str] = []
    changed_tokens: set[str] = set()
    impacts_all = False
    if args.changed_only:
        changed_files = detect_changed_episode_files(ep, ROOT)
        changed_tokens, impacts_all = map_changed_files_to_tokens(ep, changed_files)

    ch_jobs, ts_jobs, f0_jobs = build_still_plan(ep, timeline, stills_dir)
    sim_jobs = _discover_sim_and_spine_jobs(ep, timeline, stills_dir)
    short_sub_jobs = _discover_short_subbeat_jobs(ep, timeline, stills_dir)
    chapter_shot_jobs = _discover_chapter_shot_jobs(ep, timeline, stills_dir)

    has_legacy_teasers = bool(timeline.get("teasers"))
    include_teasers = bool(args.include_teasers or has_legacy_teasers)
    want_thumb = (not only_tags and not args.changed_only) or (
        bool(only_tags) and any("thumb" in t.lower() for t in only_tags)
    ) or ("thumbnail" in changed_tokens)
    ep_src_dir = ROOT / "src" / "episodes" / ep
    has_thumb_tsx = ep_src_dir.exists() and any(ep_src_dir.glob("*Thumbnail*.tsx"))
    thumb_job = (
        [(f"{ep_cap}ThumbnailA", f"{ep_cap}ThumbnailA", thumb_out, 0, "thumbnail")]
        if (want_thumb and (not args.skip_thumb) and has_thumb_tsx)
        else []
    )

    active_ts_jobs = ts_jobs if (include_teasers or (only_tags and any("teaser" in t.lower() for t in only_tags))) else []
    base_jobs = thumb_job + ch_jobs + active_ts_jobs + f0_jobs + sim_jobs + short_sub_jobs
    to_run = select_jobs_for_filters(
        base_jobs,
        chapter_shot_jobs,
        only_tags=only_tags,
        changed_tokens=changed_tokens,
        changed_only=bool(args.changed_only),
        impacts_all=impacts_all,
    )

    # Auto-reuse bundle when --reuse-bundle is set OR when --changed-only finds the bundle already newer than TSX.
    reused_bundle = bool(
        (bundle_dir / "index.html").exists()
        and (args.reuse_bundle or (args.changed_only and _bundle_is_fresh(ep, bundle_dir, ROOT)))
    )

    if to_run:
        if not args.skip_tsc and not reused_bundle:
            run_cmd([NPX, "tsc", "--noEmit"], "tsc --noEmit")
        if not reused_bundle:
            run_cmd([NPX, "remotion", "bundle", entry_arg, "--out-dir", str(bundle_dir)], f"remotion bundle {ep}")

    total_s = int(round(float(timeline.get("totalDurationSec", 600))))
    dur_lbl = f"{total_s // 60}:{total_s % 60:02d}"
    mobile_qa = stills_dir / "thumb_mobile_320_qa.png"

    fast_stats: dict[str, Any] = {"engine": "skipped" if not to_run else "legacy-cli"}
    if to_run:
        if (not args.legacy_cli) and FAST_RENDERER.exists():
            fast_stats = render_stills_batch_fast(
                bundle_dir,
                to_run,
                stills_dir,
                workers=args.workers,
                fmt_override={"thumbnail": "png"},
            )
            fast_stats["engine"] = "single-browser"
        else:
            with ThreadPoolExecutor(max_workers=max(1, args.workers)) as ex:
                futs = [
                    ex.submit(render_still, bundle_dir, comp, out_p, fr, "png" if tag == "thumbnail" else "jpeg")
                    for _, comp, out_p, fr, tag in to_run
                ]
                for fut in futs:
                    fut.result()

    if want_thumb and thumb_out.exists():
        make_mobile_thumb_qa(thumb_out, mobile_qa, dur_lbl)

    rendered_paths = {p for _, _, p, _, _ in to_run}
    is_partial_run = bool(only_tags or args.changed_only)

    chapters_grid = stills_dir / f"chapters_grid.{grid_ext}"
    if ch_jobs and all(p.exists() for _, _, p, _, _ in ch_jobs):
        if (not is_partial_run) or any(p in rendered_paths for _, _, p, _, _ in ch_jobs):
            make_grid([(lbl, p) for lbl, _, p, _, _ in ch_jobs], cols=4, tile_w=640, tile_h=360, out_path=chapters_grid)

    teasers_grid = stills_dir / f"teasers_grid.{grid_ext}"
    if include_teasers and ts_jobs and all(p.exists() for _, _, p, _, _ in ts_jobs):
        if (not is_partial_run) or any(p in rendered_paths for _, _, p, _, _ in ts_jobs):
            cols = 6 if len(ts_jobs) >= 12 else min(4, len(ts_jobs))
            make_grid([(lbl, p) for lbl, _, p, _, _ in ts_jobs], cols=cols, tile_w=360, tile_h=640, out_path=teasers_grid)

    sims_grid = stills_dir / f"sims_audit_grid.{grid_ext}"
    if sim_jobs and all(p.exists() for _, _, p, _, _ in sim_jobs):
        if (not is_partial_run) or any(p in rendered_paths for _, _, p, _, _ in sim_jobs):
            make_grid([(lbl, p) for lbl, _, p, _, _ in sim_jobs], cols=min(4, len(sim_jobs)), tile_w=640, tile_h=360, out_path=sims_grid)

    shorts_sub_grid = stills_dir / f"shorts_all_subbeats_grid.{grid_ext}"
    if short_sub_jobs and all(p.exists() for _, _, p, _, _ in short_sub_jobs):
        if (not is_partial_run) or any(p in rendered_paths for _, _, p, _, _ in short_sub_jobs):
            make_grid([(lbl, p) for lbl, _, p, _, _ in short_sub_jobs], cols=6, tile_w=360, tile_h=640, out_path=shorts_sub_grid)

    delta_grid_path = stills_dir / f"polish_delta_grid.{grid_ext}"
    built_delta: Path | None = None
    if (args.diff_grid or args.changed_only or bool(only_tags)) and to_run:
        built_delta = build_polish_delta_grid(to_run, delta_grid_path)

    end_utc = _utc_now_iso()
    _record_stills_span(
        ep,
        start_utc,
        end_utc,
        {
            "renderedCount": len(to_run),
            "changedOnly": bool(args.changed_only),
            "reusedBundle": reused_bundle,
            "workers": args.workers,
            "gridFormat": grid_ext,
        },
    )

    luma_report = {lbl: measure_luma_spread(p) for lbl, _, p, _, _ in f0_jobs if p.exists()}
    print(
        json.dumps(
            {
                "episode": ep,
                "reusedBundle": reused_bundle,
                "changedOnly": bool(args.changed_only),
                "changedFiles": changed_files,
                "renderedCount": len(to_run),
                "renderedTags": [j[4] for j in to_run],
                "simAuditCount": len(sim_jobs),
                "shortSubBeatAuditCount": len(short_sub_jobs),
                "gridFormat": grid_ext,
                "renderEngine": fast_stats,
                "thumbnail": str(thumb_out),
                "mobileThumbQa": str(mobile_qa) if mobile_qa.exists() else None,
                "chaptersGrid": str(chapters_grid) if chapters_grid.exists() else None,
                "teasersGrid": str(teasers_grid) if (include_teasers and teasers_grid.exists()) else None,
                "simsAuditGrid": str(sims_grid) if sims_grid.exists() else None,
                "shortsAllSubBeatsGrid": str(shorts_sub_grid) if shorts_sub_grid.exists() else None,
                "polishDeltaGrid": str(built_delta) if built_delta and built_delta.exists() else None,
                "frame0Luma": luma_report,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
