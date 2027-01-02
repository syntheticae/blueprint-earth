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
import math
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
FFMPEG_SKILL_WIN = Path(r"C:\Users\afa\.gemini\config\plugins\ffmpeg-skill\scripts")

BANNED_BGM_FILES: set[str] = {
    "bgm_curious_workshop.mp3",
    "bgm_curious_workshop_b.mp3",
    "bgm_blueprint_focus.mp3",
    "bgm_blueprint_focus_b.mp3",
    "bgm_tension_probe_b.mp3",
    "bgm_discovery_lift.mp3",
    "bgm_discovery_lift_b.mp3",
}
MAX_EPISODE_BGM_TRACKS = 3
MOOD_FALLBACK_TRACKS: dict[str, str] = {
    "anchor": "audio/bpe_workshop/bgm_bpe_anchor.mp3",
    "drive": "audio/bpe_workshop/bgm_bpe_drive.mp3",
    "resolve": "audio/bpe_workshop/bgm_bpe_resolve.mp3",
    "workshop": "audio/bpe_workshop/bgm_bpe_anchor.mp3",
    "focus": "audio/bpe_workshop/bgm_bpe_drive.mp3",
    "tension": "audio/bpe_workshop/bgm_bpe_drive.mp3",
}


def run_capture(cmd: list[str]) -> subprocess.CompletedProcess:
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        print(f"COMMAND FAILED ({proc.returncode}): {' '.join(cmd)}", file=sys.stderr)
        print(proc.stderr[-3000:], file=sys.stderr)
        sys.exit(proc.returncode)
    return proc


def probe_media_duration(path: Path) -> float:
    proc = run_capture([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=nw=1:nk=1", str(path),
    ])
    return max(0.1, float(proc.stdout.strip()))


def _load_manifest_loop_starts(bgm_root: Path) -> dict[str, float]:
    m_path = bgm_root / "audio" / "bpe_workshop" / "manifest.json"
    if not m_path.exists():
        return {}
    try:
        data = json.loads(m_path.read_text(encoding="utf-8"))
        return {
            str(t.get("file") or "").lower(): float(t.get("loopStartSec", 6.0))
            for t in (data.get("tracks") or [])
            if t.get("file")
        }
    except Exception:
        return {}


def _match_short_unit(inp: Path, shorts_raw: object, unit_kind: str) -> dict | None:
    shorts_map: dict[str, dict] = {}
    if isinstance(shorts_raw, dict):
        shorts_map = {str(k).lower(): v for k, v in shorts_raw.items() if isinstance(v, dict)}
    elif isinstance(shorts_raw, list):
        for idx, item in enumerate(shorts_raw, start=1):
            if isinstance(item, dict):
                shorts_map[str(item.get("id") or f"short{idx}").lower()] = item
    if not shorts_map:
        return None
    if unit_kind.lower() in shorts_map:
        return shorts_map[unit_kind.lower()]
    m = re.search(r"short(\d+)", inp.stem, re.I)
    if m:
        key = f"short{m.group(1)}"
        if key in shorts_map:
            return shorts_map[key]
    return None


def _match_chapter_for_input(inp: Path, idx: int, chapters: list[dict]) -> dict:
    stem = re.sub(r"_raw$", "", inp.stem, flags=re.I)
    for ch in chapters:
        if str(ch.get("compId") or "").lower() == stem.lower():
            return ch
    m = re.search(r"ch(\d+)", stem, re.I)
    if m:
        target = f"ch{int(m.group(1)):02d}"
        for ch in chapters:
            if str(ch.get("id") or "").lower() == target:
                return ch
    if idx < len(chapters):
        return chapters[idx]
    raise ValueError(f"Could not match input '{inp.name}' to any chapter in timeline")


def _resolve_unit_bgm_src(unit: dict) -> str:
    bgm_src = str(unit.get("bgmSrc") or "").strip()
    if bgm_src:
        return bgm_src
    mood = str(unit.get("musicMood") or "").strip().lower()
    if mood in MOOD_FALLBACK_TRACKS:
        return MOOD_FALLBACK_TRACKS[mood]
    legacy = str(unit.get("bgmFile") or "").strip()
    if legacy and "bpe_workshop/" in legacy:
        return legacy
    raise ValueError(f"Unit '{unit.get('id')}' missing bgmSrc in timeline")


def build_bgm_acts(
    inputs: list[Path],
    timeline_path: Path,
    bgm_root: Path,
    *,
    unit_kind: str = "auto",
    probed_durations: list[float] | None = None,
) -> tuple[list[dict], list[tuple[float, float]], list[tuple[float, float]]]:
    """Match 16:9 chapters or a single 9:16 Short to timeline, enforce v12 ban & <=3 cap, and coalesce acts."""
    tl = json.loads(timeline_path.read_text(encoding="utf-8"))
    durs = probed_durations if probed_durations is not None else [probe_media_duration(p) for p in inputs]
    if len(durs) != len(inputs):
        raise ValueError("probed_durations length must match inputs length")
    loop_starts = _load_manifest_loop_starts(bgm_root)

    matched_rows: list[tuple[dict, float]] = []
    if len(inputs) == 1 and unit_kind.lower() != "master":
        wants_short = unit_kind.lower().startswith("short") or bool(re.search(r"short\d+", inputs[0].stem, re.I))
        short_unit = _match_short_unit(inputs[0], tl.get("shorts"), unit_kind)
        if short_unit is not None:
            matched_rows.append((short_unit, float(durs[0])))
        elif wants_short:
            raise ValueError(
                f"Could not match Short input '{inputs[0].name}' (unit_kind={unit_kind!r}) to any short in {timeline_path}"
            )

    if not matched_rows:
        chapters = tl.get("chapters") or []
        if not chapters:
            raise ValueError(f"Timeline {timeline_path} contains no chapters")
        for idx, (inp, dur) in enumerate(zip(inputs, durs)):
            matched_rows.append((_match_chapter_for_input(inp, idx, chapters), float(dur)))

    distinct_tracks: set[str] = set()
    acts: list[dict] = []
    blooms: list[tuple[float, float]] = []
    dips: list[tuple[float, float]] = []
    cursor = 0.0
    for unit, dur in matched_rows:
        bgm_src = _resolve_unit_bgm_src(unit)
        bgm_name = Path(bgm_src).name.lower()
        if bgm_name in BANNED_BGM_FILES:
            raise ValueError(f"Banned legacy BGM track '{bgm_name}' referenced by unit '{unit.get('id')}'")
        bgm_path = bgm_root / bgm_src
        if not bgm_path.exists():
            raise FileNotFoundError(f"Missing workshop BGM file: {bgm_path}")
        distinct_tracks.add(bgm_src)

        if acts and acts[-1]["bgmSrc"] == bgm_src:
            acts[-1]["durationSec"] = round(acts[-1]["durationSec"] + dur, 4)
            acts[-1]["units"].append(unit.get("id"))
        else:
            acts.append({
                "bgmSrc": bgm_src,
                "path": bgm_path,
                "durationSec": round(dur, 4),
                "loopStartSec": loop_starts.get(bgm_name, 6.0),
                "units": [unit.get("id")],
            })

        for win in unit.get("pauseWindowsSec") or []:
            if isinstance(win, (list, tuple)) and len(win) >= 2:
                ps = max(0.0, min(dur, float(win[0])))
                pe = max(0.0, min(dur, float(win[1])))
                if pe > ps + 0.1:
                    blooms.append((round(cursor + ps, 3), round(cursor + pe, 3)))
        for dip in unit.get("dramaticSilenceSec") or []:
            if isinstance(dip, (list, tuple)) and len(dip) >= 2:
                ds = max(0.0, min(dur, float(dip[0])))
                de = max(0.0, min(dur, float(dip[1])))
                if de > ds + 0.05:
                    dips.append((round(cursor + ds, 3), round(cursor + de, 3)))
        cursor += dur

    ep_m = re.search(r"ep(\d+)", str(tl.get("episodeCode") or tl.get("episode") or timeline_path.stem), re.I)
    ep_num = int(ep_m.group(1)) if ep_m else 0
    max_tracks = 1 if ep_num >= 21 else MAX_EPISODE_BGM_TRACKS
    if len(distinct_tracks) > max_tracks:
        raise ValueError(
            f"Episode uses {len(distinct_tracks)} distinct BGM tracks (> {max_tracks} max for ep{ep_num:02d}): "
            f"{sorted(distinct_tracks)}"
        )
    return acts, blooms, dips


def _build_volume_envelope_expr(
    total_dur: float,
    bgm_vol: float,
    blooms: list[tuple[float, float]],
    dips: list[tuple[float, float]],
) -> str:
    """Build deterministic FFmpeg volume expression: gentle intro swell, +2.1 dB pause blooms, dramatic dips, smooth outro."""
    intro_vol = round(min(0.46, bgm_vol * 1.15), 4)
    outro_st = max(0.5, total_dur - 2.2)
    base_expr = (
        f"if(lt(t,2.5),{intro_vol:.4f}+({bgm_vol:.4f}-{intro_vol:.4f})*(t/2.5),"
        f"if(gt(t,{outro_st:.3f}),{bgm_vol:.4f}*max(0,({total_dur:.3f}-t)/2.2),{bgm_vol:.4f}))"
    )
    parts = [f"({base_expr})"]
    if blooms:
        ramp = 0.20
        bloom_terms: list[str] = []
        for s, e in blooms[:48]:
            b0 = max(0.0, s - ramp)
            b1 = min(total_dur, e + ramp)
            bloom_terms.append(
                f"if(between(t,{s:.3f},{e:.3f}),1,"
                f"if(between(t,{b0:.3f},{s:.3f}),(t-{b0:.3f})/{ramp:.3f},"
                f"if(between(t,{e:.3f},{b1:.3f}),({b1:.3f}-t)/{ramp:.3f},0)))"
            )
        parts.append(f"(1+0.28*min(1,{'+'.join(bloom_terms)}))")
    for ds, de in dips[:24]:
        ramp = 0.16
        r0 = max(0.0, ds - ramp)
        r1 = min(total_dur, de + ramp)
        dip_expr = (
            f"if(between(t,{ds:.3f},{de:.3f}),0.08,"
            f"if(between(t,{r0:.3f},{ds:.3f}),0.08+0.92*({ds:.3f}-t)/{ramp:.3f},"
            f"if(between(t,{de:.3f},{r1:.3f}),0.08+0.92*(t-{de:.3f})/{ramp:.3f},1)))"
        )
        parts.append(f"({dip_expr})")
    return "*".join(parts)


def synthesize_continuous_bgm_wav(
    acts: list[dict],
    total_dur: float,
    out_wav: Path,
    *,
    bgm_vol: float = 0.34,
    blooms: list[tuple[float, float]] | None = None,
    dips: list[tuple[float, float]] | None = None,
    crossfade_sec: float = 3.0,
) -> dict:
    """Build ONE seamless 48kHz stereo WAV bed across 1-3 acts using equal-power qsin loop & act crossfades."""
    if not acts:
        raise ValueError("acts cannot be empty")
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    k = len(acts)
    min_act_dur = min(float(a["durationSec"]) for a in acts)
    xf = min(crossfade_sec, max(0.25, min_act_dur * 0.25)) if k > 1 else 0.0

    with tempfile.TemporaryDirectory() as td:
        tmp_dir = Path(td)
        act_wavs: list[Path] = []
        for idx, act in enumerate(acts):
            src_mp3 = Path(act["path"])
            src_dur = probe_media_duration(src_mp3)
            trim_start = 0.1 if src_dur > 10.0 else 0.0
            loop_start = min(float(act.get("loopStartSec", 6.0)), max(trim_start, src_dur * 0.25))
            trim_end = max(loop_start + 3.0, src_dur - 0.15) if src_dur > 10.0 else src_dur
            first_len = trim_end - trim_start
            loop_len = trim_end - loop_start
            loop_xf = min(2.0, max(0.25, loop_len * 0.15))

            raw_act_dur = float(act["durationSec"])
            if k == 1:
                req_dur = raw_act_dur
            elif idx == 0 or idx == k - 1:
                req_dur = raw_act_dur + xf * 0.5
            else:
                req_dur = raw_act_dur + xf

            step_len = max(0.5, loop_len - loop_xf)
            padded_req = req_dur + 0.5
            copies = 1 if padded_req <= first_len else 1 + int(math.ceil((padded_req - first_len) / step_len))
            copies = max(1, copies)

            act_out = tmp_dir / f"act_{idx:02d}.wav"
            fc_parts: list[str] = []
            if copies == 1:
                fc_parts.append(
                    f"[0:a]aresample=48000,aformat=channel_layouts=stereo,"
                    f"atrim=start={trim_start:.3f}:end={trim_end:.3f},asetpts=PTS-STARTPTS[merged]"
                )
            else:
                fc_parts.append(
                    f"[0:a]aresample=48000,aformat=channel_layouts=stereo,asplit={copies}"
                    + "".join(f"[s{i}]" for i in range(copies))
                )
                fc_parts.append(f"[s0]atrim=start={trim_start:.3f}:end={trim_end:.3f},asetpts=PTS-STARTPTS[c0]")
                for i in range(1, copies):
                    fc_parts.append(f"[s{i}]atrim=start={loop_start:.3f}:end={trim_end:.3f},asetpts=PTS-STARTPTS[c{i}]")
                prev = "[c0]"
                for i in range(1, copies):
                    nxt = f"[m{i}]" if i < copies - 1 else "[merged]"
                    fc_parts.append(f"{prev}[c{i}]acrossfade=d={loop_xf:.3f}:c1=qsin:c2=qsin{nxt}")
                    prev = nxt
            fc_parts.append(f"[merged]atrim=start=0:duration={req_dur:.4f},asetpts=PTS-STARTPTS[actout]")

            run_capture([
                "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                "-i", str(src_mp3),
                "-filter_complex", ";".join(fc_parts),
                "-map", "[actout]",
                "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le",
                str(act_out),
            ])
            act_wavs.append(act_out)

        vol_expr = _build_volume_envelope_expr(total_dur, bgm_vol, blooms or [], dips or [])
        cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"]
        for aw in act_wavs:
            cmd.extend(["-i", str(aw)])

        join_parts: list[str] = []
        if k == 1:
            src_lbl = "[0:a]"
        else:
            prev = "[0:a]"
            for i in range(1, k):
                nxt = f"[j{i}]" if i < k - 1 else "[joined]"
                join_parts.append(f"{prev}[{i}:a]acrossfade=d={xf:.3f}:c1=qsin:c2=qsin{nxt}")
                prev = nxt
            src_lbl = "[joined]"
        join_parts.append(
            f"{src_lbl}atrim=start=0:duration={total_dur:.4f},asetpts=PTS-STARTPTS,"
            f"afade=t=in:st=0:d=0.35,"
            f"volume='{vol_expr}':eval=frame,"
            "aformat=sample_fmts=s16:sample_rates=48000:channel_layouts=stereo[bgmout]"
        )
        cmd.extend([
            "-filter_complex", ";".join(join_parts),
            "-map", "[bgmout]",
            "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le",
            str(out_wav),
        ])
        run_capture(cmd)

    return {
        "actCount": k,
        "crossfadeSec": round(xf, 3),
        "totalDurSec": round(total_dur, 3),
        "acts": [{"bgmSrc": a["bgmSrc"], "durationSec": a["durationSec"]} for a in acts],
    }


def measure_loudnorm(
    inputs: list[Path],
    target_i: float = -14.0,
    target_tp: float = -1.8,
    target_lra: float = 11.0,
    bgm_wav: Path | None = None,
) -> dict:
    cmd = ["ffmpeg", "-hide_banner", "-nostats"]
    for p in inputs:
        cmd.extend(["-i", str(p)])
    if bgm_wav is not None:
        cmd.extend(["-i", str(bgm_wav)])
    n = len(inputs)
    parts: list[str] = []
    if n > 1:
        streams = "".join(f"[{i}:a]" for i in range(n))
        parts.append(f"{streams}concat=n={n}:v=0:a=1[acat]")
        a_src = "[acat]"
    else:
        a_src = "[0:a]"
    if bgm_wav is not None:
        parts.append(f"{a_src}aresample=48000,asetpts=PTS-STARTPTS[avo]")
        parts.append(f"[{n}:a]aresample=48000,asetpts=PTS-STARTPTS[abgm]")
        parts.append("[avo][abgm]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[amix]")
        # Pre-loudnorm transparent peak-headroom guard (Ep43 N-1 fix): tame stray 2ms SFX+VO spikes
        # below -2.1 dBTP so single-pass linear=true loudnorm lands cleanly at -14.0 LUFS instead of backing off.
        parts.append(
            "[amix]aresample=192000,"
            "alimiter=limit=0.78:attack=5:release=60:level=disabled:latency=1,"
            "aresample=48000[apre]"
        )
        a_src = "[apre]"
    parts.append(f"{a_src}loudnorm=I={target_i}:TP={target_tp}:LRA={target_lra}:print_format=json")
    cmd.extend(["-filter_complex", ";".join(parts), "-vn", "-f", "null", "NUL" if sys.platform == "win32" else "/dev/null"])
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
    target_tp: float = -1.8,
    target_lra: float = 11.0,
    x264_preset: str = "medium",
    bgm_wav: Path | None = None,
) -> float:
    output.parent.mkdir(parents=True, exist_ok=True)
    n = len(inputs)
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-threads", "0"]
    for p in inputs:
        cmd.extend(["-i", str(p)])
    if bgm_wav is not None:
        cmd.extend(["-i", str(bgm_wav)])

    # Seamless concat filter with exact 30fps CFR + BT.709 legalization + optional continuous BGM mix + exact linear EBU R128 loudnorm in ONE x264 pass!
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

    if bgm_wav is not None:
        parts.append(f"[{n}:a]aresample=48000,asetpts=PTS-STARTPTS[abgm]")
        parts.append(f"{a_src}[abgm]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[amix]")
        parts.append(
            "[amix]aresample=192000,"
            "alimiter=limit=0.78:attack=5:release=60:level=disabled:latency=1,"
            "aresample=48000[apre]"
        )
        a_src = "[apre]"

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
    # Transparent 4x-oversampled true-peak ceiling without crushing dialogue dynamics (parity with NBE 0e7cac9)
    parts.append(
        f"{a_src}{ln},aresample=192000,"
        "alimiter=limit=0.80:attack=5:release=60:level=disabled:latency=1,"
        "aresample=48000,"
        "alimiter=limit=0.85:attack=2:release=40:level=disabled:latency=1[aout]"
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


def rescue_audio_true_peak(output: Path, measured_tp: float) -> dict[str, str | None]:
    """Fast -c:v copy audio-only trim + dual-stage lookahead limiter retry."""
    trim_db = min(-1.2, round(-2.0 - measured_tp, 2))
    tmp_out = output.with_suffix(".tpfix.mp4")
    af = (
        f"volume={trim_db}dB,aresample=192000,"
        "alimiter=limit=0.76:attack=5:release=60:level=disabled:latency=1,"
        "aresample=48000,"
        "alimiter=limit=0.82:attack=2:release=40:level=disabled:latency=1"
    )
    run_capture([
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-i", str(output),
        "-c:v", "copy",
        "-af", af,
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
        "-movflags", "+faststart",
        str(tmp_out),
    ])
    tmp_out.replace(output)
    return measure_output_ebur128(output)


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
    parser.add_argument("--bgm-timeline", default="", help="Optional epXX_timeline.json for v12 seamless continuous master BGM")
    parser.add_argument("--bgm-root", default=str(ROOT_DIR / "public"), help="Root directory containing audio/bpe_workshop/")
    parser.add_argument("--bgm-vol", type=float, default=0.34, help="Master continuous BGM gain under VO (default 0.34)")
    parser.add_argument("--bgm-unit", default="auto", help="Unit hint: auto, master, short1, short2")
    args = parser.parse_args()

    inputs = [Path(p) for p in args.inputs]
    output = Path(args.output)
    qa_sheet = Path(args.qa_sheet) if args.qa_sheet else None
    bgm_timeline = Path(args.bgm_timeline) if args.bgm_timeline else None
    bgm_root = Path(args.bgm_root)

    t_start = time.perf_counter()
    bgm_meta: dict | None = None
    with tempfile.TemporaryDirectory() as bgm_td:
        bgm_wav: Path | None = None
        if bgm_timeline is not None:
            if not bgm_timeline.exists():
                raise FileNotFoundError(f"Missing --bgm-timeline file: {bgm_timeline}")
            acts, blooms, dips = build_bgm_acts(inputs, bgm_timeline, bgm_root, unit_kind=args.bgm_unit)
            total_dur = sum(float(a["durationSec"]) for a in acts)
            bgm_wav = Path(bgm_td) / "master_bgm_bed.wav"
            bgm_meta = synthesize_continuous_bgm_wav(
                acts, total_dur, bgm_wav, bgm_vol=args.bgm_vol, blooms=blooms, dips=dips
            )

        measured_ln = measure_loudnorm(inputs, bgm_wav=bgm_wav)
        encode_sec = single_pass_encode(
            inputs,
            output,
            measured_ln,
            preset=args.preset,
            x264_preset=args.x264_preset,
            bgm_wav=bgm_wav,
        )
    output_ln = measure_output_ebur128(output)
    attempts = 0
    while output_ln.get("output_tp") is not None and float(output_ln["output_tp"]) > -1.5 and attempts < 2:
        attempts += 1
        output_ln = rescue_audio_true_peak(output, float(output_ln["output_tp"]))
    if output_ln.get("output_tp") is not None and float(output_ln["output_tp"]) > -1.0:
        print(
            f"ERROR: Post-mastered true peak {output_ln['output_tp']} dBTP still exceeds -1.0 dBTP after {attempts} rescue retries.",
            file=sys.stderr,
        )
        sys.exit(2)

    qa = run_qa_if_available(output, args.preset, qa_sheet)
    total_sec = round(time.perf_counter() - t_start, 2)

    print(json.dumps({
        "output": str(output),
        "sizeBytes": output.stat().st_size,
        "encodeSec": encode_sec,
        "totalSec": total_sec,
        "audioRescueAttempts": attempts,
        "bgmMasterApplied": bgm_meta is not None,
        "bgmActCount": bgm_meta["actCount"] if bgm_meta else 0,
        "bgmMeta": bgm_meta,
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
