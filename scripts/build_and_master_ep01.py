"""Blueprint Earth Ep01 — Single-Bundle, 18-Still QA, Chapter-Chunked Render & FFmpeg Mastering Pipeline.

Usage:
  py scripts/build_and_master_ep01.py --stills
  py scripts/build_and_master_ep01.py --milestone
  py scripts/build_and_master_ep01.py --full
"""

from __future__ import annotations

import json
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "out"
FINAL = ROOT / "Final"
FFMPEG_SCRIPTS = Path(r"C:\Users\afa\.gemini\config\plugins\ffmpeg-skill\scripts")
NPX = "npx.cmd" if sys.platform == "win32" else "npx"


def run_cmd(cmd: list[str], capture: bool = False) -> subprocess.CompletedProcess:
    proc = subprocess.run(cmd, cwd=ROOT, capture_output=capture, text=True, check=False)
    if proc.returncode != 0:
        print(f"FAILED ({proc.returncode}): {' '.join(cmd)}", file=sys.stderr)
        if capture:
            print(proc.stdout, file=sys.stderr)
            print(proc.stderr, file=sys.stderr)
        sys.exit(proc.returncode)
    return proc


def run_ffskill_json(script_name: str, args: list[str]) -> dict:
    proc = run_cmd([sys.executable, str(FFMPEG_SCRIPTS / script_name), *args, "--json"], capture=True)
    raw = proc.stdout.strip()
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        return {"raw": raw}


def bundle_once() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    FINAL.mkdir(parents=True, exist_ok=True)
    run_cmd([NPX, "remotion", "bundle", "src/index.ts", "--out-dir", "out/shared_bundle"])


def render_stills_and_thumbnail() -> None:
    timeline = json.loads((ROOT / "src" / "data" / "ep01_timeline.json").read_text(encoding="utf-8"))
    stills_dir = OUT / "stills_ep01"
    stills_dir.mkdir(parents=True, exist_ok=True)

    # Render High-CTR 16:9 Thumbnail
    thumb_path = FINAL / "Ep01_Thumbnail_16x9.png"
    run_cmd([
        NPX, "remotion", "still", "out/shared_bundle", "Ep01Thumbnail", str(thumb_path),
        "--frame=0", "--gl=angle", "--image-format=png",
    ])

    # Render 18 Diagnostic Stills (3 key frames per chapter) + 2 teaser stills
    rendered: list[str] = [str(thumb_path)]
    for ch in timeline["chapters"]:
        cid = ch["id"]
        comp_id = f"Ep01Ch{ch['num']}"
        total = int(ch["durationFrames"])
        picks = [
            ("a", min(total - 10, 32)),
            ("b", min(total - 10, int(total * 0.34))),
            ("c", min(total - 10, int(total * 0.78))),
        ]
        for tag, fr in picks:
            out_jpg = stills_dir / f"{cid}_{tag}.jpg"
            run_cmd([
                NPX, "remotion", "still", "out/shared_bundle", comp_id, str(out_jpg),
                f"--frame={fr}", "--gl=angle", "--image-format=jpeg",
            ])
            rendered.append(str(out_jpg))

    for tid, comp_id in [("teaser1", "Ep01Teaser1Vertical"), ("teaser2", "Ep01Teaser2Vertical")]:
        t_total = int(timeline["teasers"][tid]["durationFrames"])
        out_jpg = stills_dir / f"{tid}_mid.jpg"
        run_cmd([
            NPX, "remotion", "still", "out/shared_bundle", comp_id, str(out_jpg),
            f"--frame={int(t_total * 0.52)}", "--gl=angle", "--image-format=jpeg",
        ])
        rendered.append(str(out_jpg))

    print(json.dumps({"stillsRendered": len(rendered), "paths": rendered}, indent=2))


def render_comp(comp_id: str, out_mp4: Path) -> float:
    out_mp4.parent.mkdir(parents=True, exist_ok=True)
    t0 = time.perf_counter()
    run_cmd([
        NPX, "remotion", "render", "out/shared_bundle", comp_id, str(out_mp4),
        "--gl=angle", "--concurrency=2", "--timeout=60000", "--overwrite",
    ])
    return round(time.perf_counter() - t0, 2)


def master_and_verify(raw_mp4: Path, final_mp4: Path, preset: str, check_platforms: list[str], sheet_png: Path) -> dict:
    legal_mp4 = OUT / f"{raw_mp4.stem}_legal.mp4"
    run_ffskill_json("color.py", [str(raw_mp4), "--correct", "--legalize", "bt709", "--fast", "-o", str(legal_mp4), "--overwrite"])
    exp = run_ffskill_json("export.py", [str(legal_mp4), "-o", str(final_mp4), "--preset", preset, "--normalize", "--overwrite"])

    st = final_mp4.stat()
    identity = f"{st.st_size}:{st.st_mtime_ns}"
    checks = {}
    measured: dict[str, object] = {}
    for plat in check_platforms:
        args = [str(final_mp4), "--platform", plat, "--expect-identity", identity]
        if plat in ("youtube", "reels"):
            args.append("--content")
        res = run_ffskill_json("check.py", args)
        rows = res.get("checks") or []
        warn_rows = [r for r in rows if r.get("status") == "WARN"]
        checks[plat] = {
            "failed": res.get("failed"),
            "warnings": res.get("warnings"),
            "ok": res.get("ok"),
            "warnDetails": [{"check": r.get("check"), "value": r.get("value")} for r in warn_rows],
        }
        if not measured:
            by_name = {r.get("check"): r.get("value") for r in rows}
            measured = {
                "duration": by_name.get("duration"),
                "resolution": by_name.get("frame size") or by_name.get("resolution"),
                "lufs": by_name.get("loudness"),
                "truePeak": by_name.get("true peak"),
            }

    safe_flag = "reels" if preset == "reels" else "youtube"
    run_ffskill_json("look.py", [str(final_mp4), "--tiles", "4x3", "--safe", safe_flag, "-o", str(sheet_png), "--overwrite"])

    return {
        "finalPath": str(final_mp4),
        "sizeBytes": st.st_size,
        "measured": measured,
        "checks": checks,
        "qaSheet": str(sheet_png),
    }


def run_milestone() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    FINAL.mkdir(parents=True, exist_ok=True)

    ch1_raw = OUT / "ep01_ch01_raw.mp4"
    t1_raw = OUT / "ep01_teaser1_raw.mp4"

    ch1_sec = render_comp("Ep01Ch01", ch1_raw)
    t1_sec = render_comp("Ep01Teaser1Vertical", t1_raw)

    ch1_res = master_and_verify(
        ch1_raw,
        FINAL / "Ep01_Ch01_Preview_16x9.mp4",
        preset="youtube",
        check_platforms=["youtube"],
        sheet_png=OUT / "ep01_ch01_qa_sheet.png",
    )
    t1_res = master_and_verify(
        t1_raw,
        FINAL / "Ep01_Teaser1_9x16.mp4",
        preset="reels",
        check_platforms=["reels", "shorts"],
        sheet_png=OUT / "ep01_teaser1_qa_sheet.png",
    )
    print(json.dumps({"milestone": {"ch01RenderSec": ch1_sec, "ch01": ch1_res, "teaser1RenderSec": t1_sec, "teaser1": t1_res}}, indent=2))


def run_full() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    FINAL.mkdir(parents=True, exist_ok=True)

    render_times: dict[str, float] = {}
    chunk_paths: list[Path] = []
    for num in ("01", "02", "03", "04", "05", "06"):
        raw = OUT / f"ep01_ch{num}_raw.mp4"
        if not raw.exists():
            render_times[f"ch{num}"] = render_comp(f"Ep01Ch{num}", raw)
        else:
            render_times[f"ch{num}"] = 0.0
        chunk_paths.append(raw)

    # Lossless concat of identical-spec chunks
    concat_list = OUT / "ep01_concat.txt"
    concat_list.write_text("\n".join(f"file '{p.as_posix()}'" for p in chunk_paths), encoding="utf-8")
    master_raw = OUT / "ep01_master_raw.mp4"
    run_cmd(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_list), "-c", "copy", str(master_raw)])

    t2_raw = OUT / "ep01_teaser2_raw.mp4"
    render_times["teaser2"] = render_comp("Ep01Teaser2Vertical", t2_raw)

    master_res = master_and_verify(
        master_raw,
        FINAL / "Ep01_Master_16x9.mp4",
        preset="youtube",
        check_platforms=["youtube"],
        sheet_png=OUT / "ep01_master_qa_sheet.png",
    )
    t2_res = master_and_verify(
        t2_raw,
        FINAL / "Ep01_Teaser2_9x16.mp4",
        preset="reels",
        check_platforms=["reels", "shorts"],
        sheet_png=OUT / "ep01_teaser2_qa_sheet.png",
    )
    print(json.dumps({"full": {"renderTimesSec": render_times, "master": master_res, "teaser2": t2_res}}, indent=2))


if __name__ == "__main__":
    if "--stills" in sys.argv:
        bundle_once()
        render_stills_and_thumbnail()
    elif "--milestone" in sys.argv:
        run_milestone()
    elif "--full" in sys.argv:
        run_full()
    else:
        print("Usage: py scripts/build_and_master_ep01.py [--stills | --milestone | --full]")
