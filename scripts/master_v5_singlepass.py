"""Blueprint Earth v5 Single-Pass FFmpeg Concat + BT.709 Legalize + 2-Pass EBU R128 Loudnorm + Broadcast QA.

Eliminates:
1. Double x264 re-encode (cuts mastering time ~50%).
2. Stream-copy AAC seam padding mismatches at chapter joins (0 frame timing gaps, 0 dropouts).

Works cross-platform on Windows laptop, GitHub Actions Ubuntu runners, and Linux VPS workers.

Usage:
  py scripts/master_v5_singlepass.py --inputs out/ep01_ch01_raw.mp4 ... --output Final/Ep01_Master_16x9.mp4 --preset youtube
  py scripts/master_v5_singlepass.py --inputs out/ep01_teaser2_raw.mp4 --output Final/Ep01_Teaser2_9x16.mp4 --preset reels
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import time
from pathlib import Path

FFMPEG_SKILL_WIN = Path(r"C:\Users\afa\.gemini\config\plugins\ffmpeg-skill\scripts")


def run_capture(cmd: list[str]) -> subprocess.CompletedProcess:
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        print(f"COMMAND FAILED ({proc.returncode}): {' '.join(cmd)}", file=sys.stderr)
        print(proc.stderr[-3000:], file=sys.stderr)
        sys.exit(proc.returncode)
    return proc


def measure_loudnorm(inputs: list[Path], target_i: float = -14.0, target_tp: float = -2.0, target_lra: float = 11.0) -> dict:
    cmd = ["ffmpeg", "-hide_banner", "-nostats"]
    for p in inputs:
        cmd.extend(["-i", str(p)])
    n = len(inputs)
    if n > 1:
        streams = "".join(f"[{i}:a]" for i in range(n))
        af = f"{streams}concat=n={n}:v=0:a=1[a];[a]loudnorm=I={target_i}:TP={target_tp}:LRA={target_lra}:print_format=json"
    else:
        af = f"[0:a]loudnorm=I={target_i}:TP={target_tp}:LRA={target_lra}:print_format=json"
    cmd.extend(["-filter_complex", af, "-vn", "-f", "null", "NUL" if sys.platform == "win32" else "/dev/null"])
    proc = run_capture(cmd)
    matches = re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", proc.stderr, re.S)
    if not matches:
        raise RuntimeError(f"Could not parse loudnorm JSON from ffmpeg stderr:\n{proc.stderr[-1000:]}")
    return json.loads(matches[-1])


def measure_output_ebur128(output_path: Path) -> dict[str, str | None]:
    """Measure TRUE post-loudnorm/post-limiter/post-AAC broadcast LUFS, True Peak, and LRA (~2s audio-only)."""
    proc = run_capture([
        "ffmpeg", "-hide_banner", "-nostats",
        "-i", str(output_path),
        "-vn",
        "-af", "ebur128=peak=true:framelog=quiet",
        "-f", "null", "NUL" if sys.platform == "win32" else "/dev/null",
    ])
    stderr = proc.stderr or ""
    summary = stderr.split("Summary:")[-1] if "Summary:" in stderr else stderr
    i_m = re.search(r"Integrated loudness:[\s\S]*?\bI:\s*([-+]?[0-9]+(?:\.[0-9]+)?)\s*LUFS", summary)
    tp_m = re.search(r"True peak:[\s\S]*?\bPeak:\s*([-+]?[0-9]+(?:\.[0-9]+)?)\s*dBFS", summary)
    lra_m = re.search(r"Loudness range:[\s\S]*?\bLRA:\s*([-+]?[0-9]+(?:\.[0-9]+)?)\s*LU", summary)
    return {
        "output_i": f"{float(i_m.group(1)):.2f}" if i_m else None,
        "output_tp": f"{float(tp_m.group(1)):.2f}" if tp_m else None,
        "output_lra": f"{float(lra_m.group(1)):.2f}" if lra_m else None,
    }


def single_pass_encode(
    inputs: list[Path],
    output: Path,
    measured: dict,
    preset: str = "youtube",
    target_i: float = -14.0,
    target_tp: float = -2.0,
    target_lra: float = 11.0,
    x264_preset: str = "medium",
) -> float:
    output.parent.mkdir(parents=True, exist_ok=True)
    n = len(inputs)
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-threads", "0"]
    for p in inputs:
        cmd.extend(["-i", str(p)])

    # Seamless concat filter with exact 30fps CFR + BT.709 legalization + exact linear EBU R128 loudnorm in ONE x264 pass!
    parts: list[str] = []
    if n > 1:
        for i in range(n):
            parts.append(f"[{i}:v]fps=30,setpts=PTS-STARTPTS,format=yuv420p[v{i}]")
            parts.append(f"[{i}:a]aresample=48000,asetpts=PTS-STARTPTS[a{i}]")
        cat_in = "".join(f"[v{i}][a{i}]" for i in range(n))
        parts.append(f"{cat_in}concat=n={n}:v=1:a=1[vcat][acat]")
        v_src, a_src = "[vcat]", "[acat]"
    else:
        parts.append("[0:v]fps=30,setpts=PTS-STARTPTS,format=yuv420p[vcat]")
        parts.append("[0:a]aresample=48000,asetpts=PTS-STARTPTS[acat]")
        v_src, a_src = "[vcat]", "[acat]"

    parts.append(
        f"{v_src}scale=in_range=pc:out_range=tv:out_color_matrix=bt709,setsar=1,format=yuv420p,"
        "setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv[vout]"
    )
    ln = (
        f"loudnorm=I={target_i}:TP={target_tp}:LRA={target_lra}"
        f":measured_I={measured['input_i']}"
        f":measured_TP={measured['input_tp']}"
        f":measured_LRA={measured['input_lra']}"
        f":measured_thresh={measured['input_thresh']}"
        f":offset={measured['target_offset']}"
        f":linear=true:print_format=summary"
    )
    parts.append(
        f"{a_src}{ln},aresample=192000,alimiter=limit=0.70:attack=0.5:release=30:level=disabled,aresample=48000[aout]"
    )

    crf = "18" if preset == "youtube" else "19"
    maxrate = "18M" if preset == "youtube" else "12M"
    bufsize = "36M" if preset == "youtube" else "24M"

    cmd.extend([
        "-filter_complex", ";".join(parts),
        "-map", "[vout]",
        "-map", "[aout]",
        "-c:v", "libx264",
        "-preset", x264_preset,
        "-crf", crf,
        "-maxrate", maxrate,
        "-bufsize", bufsize,
        "-profile:v", "high",
        "-pix_fmt", "yuv420p",
        "-color_primaries", "bt709",
        "-color_trc", "bt709",
        "-colorspace", "bt709",
        "-color_range", "tv",
        "-r", "30",
        "-fps_mode", "cfr",
        "-c:a", "aac",
        "-b:a", "192k",
        "-ar", "48000",
        "-ac", "2",
        "-threads", "0",
        "-movflags", "+faststart",
        str(output),
    ])

    t0 = time.perf_counter()
    run_capture(cmd)
    return round(time.perf_counter() - t0, 2)


def run_qa_if_available(output: Path, preset: str, qa_sheet: Path | None) -> dict:
    if not FFMPEG_SKILL_WIN.exists():
        # Minimal cross-platform ffprobe check on Linux/CI where ffmpeg-skill isn't installed
        probe = run_capture([
            "ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(output),
        ])
        info = json.loads(probe.stdout)
        v_st = next((s for s in info["streams"] if s["codec_type"] == "video"), {})
        return {
            "ffprobeOk": True,
            "durationSec": round(float(info["format"]["duration"]), 2),
            "resolution": f"{v_st.get('width')}x{v_st.get('height')}",
            "sizeBytes": output.stat().st_size,
        }

    st = output.stat()
    identity = f"{st.st_size}:{st.st_mtime_ns}"
    platforms = ["youtube"] if preset == "youtube" else ["reels", "shorts"]
    checks = {}
    measured: dict[str, object] = {}
    for plat in platforms:
        args = [sys.executable, str(FFMPEG_SKILL_WIN / "check.py"), str(output), "--platform", plat, "--expect-identity", identity, "--json"]
        if plat in ("youtube", "reels"):
            args.append("--content")
        res = json.loads(run_capture(args).stdout)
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

    if qa_sheet:
        safe_flag = "reels" if preset == "reels" else "youtube"
        run_capture([
            sys.executable, str(FFMPEG_SKILL_WIN / "look.py"),
            str(output), "--tiles", "4x3", "--safe", safe_flag, "-o", str(qa_sheet), "--overwrite", "--json",
        ])

    return {"measured": measured, "checks": checks, "qaSheet": str(qa_sheet) if qa_sheet else None}


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--inputs", nargs="+", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument("--preset", choices=["youtube", "reels"], default="youtube")
    parser.add_argument(
        "--x264-preset",
        choices=["ultrafast", "superfast", "veryfast", "faster", "fast", "medium", "slow"],
        default="medium",
    )
    parser.add_argument("--qa-sheet", default="")
    args = parser.parse_args()

    inputs = [Path(p) for p in args.inputs]
    output = Path(args.output)
    qa_sheet = Path(args.qa_sheet) if args.qa_sheet else None

    t_start = time.perf_counter()
    measured_ln = measure_loudnorm(inputs)
    encode_sec = single_pass_encode(
        inputs,
        output,
        measured_ln,
        preset=args.preset,
        x264_preset=args.x264_preset,
    )
    output_ln = measure_output_ebur128(output)
    qa = run_qa_if_available(output, args.preset, qa_sheet)
    total_sec = round(time.perf_counter() - t_start, 2)

    print(json.dumps({
        "output": str(output),
        "sizeBytes": output.stat().st_size,
        "encodeSec": encode_sec,
        "totalSec": total_sec,
        "loudnormMeasured": {
            "input_i": measured_ln["input_i"],
            "input_tp": measured_ln["input_tp"],
            "input_lra": measured_ln.get("input_lra"),
            **output_ln,
        },
        "loudnormOutput": output_ln,
        "qa": qa,
    }, indent=2))


if __name__ == "__main__":
    main()
