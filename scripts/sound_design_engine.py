"""Blueprint Earth v2 — Cinema Documentary Underscore & Foley SFX Engine.

100% copyright-safe, zero-strike procedural dark-orchestral documentary score inspired by
BBC Blue Planet x Neo x Hans Zimmer: detuned cello-bass string ensemble, evolving D-minor/A-minor
harmonic chord swells, subtle stereo analog pulse, atmospheric abyssal rumble, and crisp cinema SFX.
"""

from __future__ import annotations

import hashlib
import json
import subprocess
import tempfile
import wave
from pathlib import Path

import numpy as np

SAMPLE_RATE = 48000

WORKSHOP_MOOD_TRACKS: dict[str, str] = {
    "anchor": "bgm_bpe_anchor.mp3",
    "drive": "bgm_bpe_drive.mp3",
    "resolve": "bgm_bpe_resolve.mp3",
    # Legacy mood aliases mapped cleanly to the 3 approved v12 tracks (zero banned legacy files!)
    "workshop": "bgm_bpe_anchor.mp3",
    "focus": "bgm_bpe_drive.mp3",
    "tension": "bgm_bpe_drive.mp3",
}

WORKSHOP_MOOD_TRACK_VARIANTS: dict[str, tuple[str, str]] = {
    "anchor": ("bgm_bpe_anchor.mp3", "bgm_bpe_anchor.mp3"),
    "drive": ("bgm_bpe_drive.mp3", "bgm_bpe_drive.mp3"),
    "resolve": ("bgm_bpe_resolve.mp3", "bgm_bpe_resolve.mp3"),
    "workshop": ("bgm_bpe_anchor.mp3", "bgm_bpe_anchor.mp3"),
    "focus": ("bgm_bpe_drive.mp3", "bgm_bpe_drive.mp3"),
    "tension": ("bgm_bpe_drive.mp3", "bgm_bpe_drive.mp3"),
}


def lowpass_biquad(x: np.ndarray, cutoff_hz: float, q: float = 0.707) -> np.ndarray:
    """Fast vectorized FFT-domain smooth lowpass filter (zero Python loop lag)."""
    n = len(x)
    freqs = np.fft.rfftfreq(n, d=1.0 / SAMPLE_RATE)
    spec = np.fft.rfft(x)
    # 2nd-order smooth Butterworth magnitude roll-off
    ratio = freqs / max(cutoff_hz, 20.0)
    h = 1.0 / np.sqrt(1.0 + (ratio ** 4))
    return np.fft.irfft(spec * h, n=n)


def bandpass_fft(x: np.ndarray, lo_hz: float, hi_hz: float) -> np.ndarray:
    n = len(x)
    freqs = np.fft.rfftfreq(n, d=1.0 / SAMPLE_RATE)
    spec = np.fft.rfft(x)
    h_hi = 1.0 / np.sqrt(1.0 + (freqs / max(hi_hz, 50.0)) ** 4)
    h_lo = 1.0 / np.sqrt(1.0 + (max(lo_hz, 10.0) / np.maximum(freqs, 1.0)) ** 4)
    return np.fft.irfft(spec * h_hi * h_lo, n=n)


def warm_cello_voice(t: np.ndarray, freq_hz: float, detune_cents: float = 0.0) -> np.ndarray:
    """Warm bowed low-string synthesis via band-limited additive saw harmonics."""
    f = freq_hz * (2.0 ** (detune_cents / 1200.0))
    vib = 1.0 + 0.0022 * np.sin(2.0 * np.pi * 4.6 * t + detune_cents)
    phase = 2.0 * np.pi * np.cumsum(f * vib) / SAMPLE_RATE
    out = np.zeros_like(t)
    # First 7 harmonics with warm natural cello roll-off
    for k, amp in [(1, 1.0), (2, 0.56), (3, 0.34), (4, 0.19), (5, 0.11), (6, 0.06), (7, 0.035)]:
        out += amp * np.sin(k * phase)
    return out


def write_wav_stereo(path: Path, left: np.ndarray, right: np.ndarray) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    peak = max(float(np.max(np.abs(left))), float(np.max(np.abs(right))), 1e-6)
    scale = 0.90 / peak if peak > 0.90 else 1.0
    l16 = np.clip(left * scale * 32767.0, -32767, 32767).astype(np.int16)
    r16 = np.clip(right * scale * 32767.0, -32767, 32767).astype(np.int16)
    interleaved = np.column_stack((l16, r16)).ravel()
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(interleaved.tobytes())


def build_chapter_ambient_bgm(
    dst_wav: Path,
    duration_sec: float,
    root_hz: float = 55.0,
    seed: int = 101,
    tension: float = 0.55,
    beat_boundaries_sec: list[float] | None = None,
    pause_windows_sec: list[tuple[float, float]] | None = None,
    cc0_ambience_wav: Path | None = None,
    dynamic_breath: bool = True,
) -> None:
    """Synthesize a v9 dynamic breathing dark-orchestral documentary underscore.

    Dynamic section arc prevents flat drone fatigue and raises LRA into 3.8-5.5 LU:
      - 0-16%: Sparse investigative sub + quiet room space
      - 16-54%: Warm cello ensemble + rhythmic ostinato build
      - 54-62%: Dramatic silence breath (-20 dB) so key reveal lands with impact
      - 62-88%: High-drive mechanism surge with subtle percussive pulse
      - 88-100%: Editorial resolve outro
    Optional `pause_windows_sec` carve smooth cosine dips around `[[PAUSE:...]]` moments,
    and optional `cc0_ambience_wav` blends real-world CC0 acoustic/environmental texture.
    """
    n = int(np.ceil(duration_sec * SAMPLE_RATE))
    t = np.arange(n, dtype=np.float64) / SAMPLE_RATE
    rng = np.random.default_rng(seed)

    # Multi-section energy envelope across chapter runtime (v9 wider breathing contrast)
    u_glob = t / max(duration_sec, 1.0)
    if dynamic_breath:
        pad_arc = np.where(
            u_glob < 0.16,
            0.38 + 0.34 * (u_glob / 0.16),
            np.where(
                (u_glob >= 0.54) & (u_glob < 0.62),
                0.10,  # dramatic silence breath before climax surge!
                np.where(u_glob >= 0.62, 1.18, 0.72),
            ),
        )
    else:
        pad_arc = np.where(
            u_glob < 0.16,
            0.58 + 0.35 * (u_glob / 0.16),
            np.where(
                (u_glob >= 0.54) & (u_glob < 0.62),
                0.46,
                np.where(u_glob >= 0.62, 1.08, 0.92),
            ),
        )

    # Carve explicit smooth cosine breath dips for narrated [[PAUSE:...]] reveal windows
    if pause_windows_sec:
        for p_start, p_end in pause_windows_sec:
            ps = float(p_start)
            pe = max(ps + 0.25, float(p_end))
            ramp = 0.35
            mask = np.ones(n, dtype=np.float64)
            in_dip = (t >= ps) & (t <= pe)
            mask[in_dip] = 0.08
            in_down = (t >= ps - ramp) & (t < ps)
            if np.any(in_down):
                w = (t[in_down] - (ps - ramp)) / ramp
                mask[in_down] = 0.08 + 0.92 * 0.5 * (1.0 + np.cos(np.pi * w))
            in_up = (t > pe) & (t <= pe + ramp)
            if np.any(in_up):
                w = (t[in_up] - pe) / ramp
                mask[in_up] = 0.08 + 0.92 * 0.5 * (1.0 - np.cos(np.pi * w))
            pad_arc = pad_arc * mask

    # Smooth section transitions over ~1.0s so arcs breathe organically without clicks
    pad_arc = lowpass_biquad(pad_arc, 0.9)

    # Harmonic progression every ~14s: i -> VI -> III -> VII (dark cinematic minor lift)
    chord_len = 14.0
    ratios_seq = [
        (1.0, 1.5, 2.378, 3.0),     # minor 9th anchor
        (0.7937, 1.189, 2.0, 2.378),  # bVI dramatic depth
        (1.189, 1.5, 2.378, 3.567),   # III wide expanse
        (0.8909, 1.335, 2.0, 2.669),  # bVII tension resolve
    ]

    pad_l = np.zeros(n, dtype=np.float64)
    pad_r = np.zeros(n, dtype=np.float64)

    seg_idx = 0
    cur_t = 0.0
    while cur_t < duration_sec:
        s0 = int(cur_t * SAMPLE_RATE)
        s1 = min(n, int((cur_t + chord_len + 2.5) * SAMPLE_RATE))
        if s1 <= s0:
            break
        lt = t[s0:s1] - cur_t
        dur_local = (s1 - s0) / SAMPLE_RATE
        # Smooth overlapping crossfade envelope for lush chord transitions
        win = np.minimum(lt / 2.2, 1.0) * np.minimum(np.maximum(dur_local - lt, 0.0) / 2.5, 1.0)
        win = np.sin(win * (np.pi / 2.0)) ** 1.4

        r0, r1, r2, r3 = ratios_seq[seg_idx % len(ratios_seq)]
        # Stereo detuned cello & contrabass ensemble
        c_sub = warm_cello_voice(lt, root_hz * r0, -4.0) * 0.30
        c_sub_r = warm_cello_voice(lt, root_hz * r0, +4.0) * 0.30
        c_mid_l = warm_cello_voice(lt, root_hz * r1 * 2.0, -7.0) * 0.16 + warm_cello_voice(lt, root_hz * r2 * 2.0, +5.0) * 0.11
        c_mid_r = warm_cello_voice(lt, root_hz * r1 * 2.0, +7.0) * 0.16 + warm_cello_voice(lt, root_hz * r3 * 2.0, -5.0) * 0.10

        pad_l[s0:s1] += (c_sub + c_mid_l) * win
        pad_r[s0:s1] += (c_sub_r + c_mid_r) * win
        cur_t += chord_len
        seg_idx += 1

    # Warm analog lowpass to keep midrange crystal clear for voiceover
    pad_l = lowpass_biquad(pad_l, 680.0 + tension * 240.0) * pad_arc
    pad_r = lowpass_biquad(pad_r, 680.0 + tension * 240.0) * pad_arc

    # Driving documentary ostinato pulse (96 BPM muted analog bass-pluck + high clock tick + climax drive)
    ostinato_l = np.zeros(n, dtype=np.float64)
    ostinato_r = np.zeros(n, dtype=np.float64)
    step_sec = 60.0 / 96.0 / 2.0  # eighth notes
    arp = [2.0, 3.0, 2.378, 3.0, 4.0, 3.0, 2.378, 1.5]
    bt = 0.5
    step = 0
    while bt < duration_sec - 1.0:
        idx = int(bt * SAMPLE_RATE)
        prog = bt / max(duration_sec, 1.0)
        # Drop ostinato cleanly during dramatic pre-climax breath (54-61%), then surge on climax!
        if 0.54 <= prog < 0.61:
            energy = 0.22
        elif prog >= 0.62 and prog < 0.88:
            energy = 1.15 * (0.72 + 0.35 * tension)
        else:
            energy = (0.58 + 0.42 * np.sin(np.pi * prog)) * (0.65 + 0.35 * tension)

        # Warm muted analog bass throb on quarter beats (tightens on climax)
        if step % 2 == 0 or (0.62 <= prog < 0.86 and step % 4 == 3):
            blen = min(int(0.24 * SAMPLE_RATE), n - idx)
            if blen > 0:
                pt = np.arange(blen, dtype=np.float64) / SAMPLE_RATE
                bass = np.sin(2.0 * np.pi * (root_hz * 2.0) * pt) * np.exp(-pt / 0.085) * (1.0 - np.exp(-pt / 0.006))
                amp = (0.090 if step % 4 == 0 else 0.048) * energy
                ostinato_l[idx : idx + blen] += bass * amp
                ostinato_r[idx : idx + blen] += bass * amp

        # Subtle crisp stereo investigative marimba/clock ping
        plen = min(int(0.18 * SAMPLE_RATE), n - idx)
        if plen > 0:
            pt = np.arange(plen, dtype=np.float64) / SAMPLE_RATE
            freq = root_hz * arp[step % len(arp)] * 4.0
            pluck = (
                np.sin(2.0 * np.pi * freq * pt) * 0.7
                + np.sin(2.0 * np.pi * freq * 2.0 * pt) * 0.22
            ) * np.exp(-pt / 0.065) * (1.0 - np.exp(-pt / 0.004))
            amp = (0.040 if step % 4 == 0 else 0.022) * energy
            if step % 2 == 0:
                ostinato_l[idx : idx + plen] += pluck * amp * 1.1
                ostinato_r[idx : idx + plen] += pluck * amp * 0.72
            else:
                ostinato_l[idx : idx + plen] += pluck * amp * 0.72
                ostinato_r[idx : idx + plen] += pluck * amp * 1.1

        bt += step_sec
        step += 1

    # Optional subtle musical sub-accent aligned to chapter beat boundaries
    if beat_boundaries_sec:
        for b_sec in beat_boundaries_sec:
            if 1.0 < b_sec < duration_sec - 1.5:
                s0 = int(b_sec * SAMPLE_RATE)
                alen = min(int(0.55 * SAMPLE_RATE), n - s0)
                if alen > 0:
                    at = np.arange(alen, dtype=np.float64) / SAMPLE_RATE
                    accent_sub = np.sin(2.0 * np.pi * np.cumsum(92.0 * np.exp(-at / 0.22) + root_hz) / SAMPLE_RATE) * np.exp(-at / 0.28) * 0.14
                    ostinato_l[s0 : s0 + alen] += accent_sub
                    ostinato_r[s0 : s0 + alen] += accent_sub

    # Deep atmospheric air bed (wide stereo filtered pink-ish texture)
    air_l = bandpass_fft(rng.normal(0.0, 0.14, n), 45.0, 320.0) * 0.22 * pad_arc
    air_r = bandpass_fft(rng.normal(0.0, 0.14, n), 45.0, 320.0) * 0.22 * pad_arc

    # Optional real-world CC0 acoustic/environmental ambience stem blend (48kHz stereo WAV)
    if cc0_ambience_wav is not None and Path(cc0_ambience_wav).exists():
        try:
            with wave.open(str(cc0_ambience_wav), "rb") as awf:
                ach = awf.getnchannels()
                araw = np.frombuffer(awf.readframes(awf.getnframes()), dtype=np.int16).astype(np.float64) / 32768.0
                if ach == 2 and len(araw) >= 2:
                    al = araw[0::2]
                    ar = araw[1::2]
                else:
                    al = araw
                    ar = araw
                if len(al) > 100:
                    reps = int(np.ceil(n / len(al)))
                    air_l = air_l + np.tile(al, reps)[:n] * 0.24 * pad_arc
                    air_r = air_r + np.tile(ar, reps)[:n] * 0.24 * pad_arc
        except Exception:
            pass

    env = np.ones(n, dtype=np.float64)
    fin = min(int(0.75 * SAMPLE_RATE), n // 4)
    fout = min(int(1.25 * SAMPLE_RATE), n // 4)
    if fin > 0:
        env[:fin] = np.linspace(0.0, 1.0, fin)
    if fout > 0:
        env[-fout:] *= np.linspace(1.0, 0.0, fout)

    left = (pad_l + ostinato_l * pad_arc + air_l) * env
    right = (pad_r + ostinato_r * pad_arc + air_r) * env
    norm = 0.68 / max(float(np.max(np.abs(left))), float(np.max(np.abs(right))), 1e-6)
    write_wav_stereo(dst_wav, left * norm, right * norm)


def build_shared_sfx_library(sfx_dir: Path) -> None:
    """Generate/refresh v8 cinema documentary SFX + 6 tactile micro-SFX in public/audio/sfx/."""
    sfx_dir.mkdir(parents=True, exist_ok=True)
    rng = np.random.default_rng(2026)

    # 1. Chapter Whoosh + Deep Sub Sting (1.6s)
    n1 = int(1.6 * SAMPLE_RATE)
    t1 = np.arange(n1, dtype=np.float64) / SAMPLE_RATE
    whoosh = bandpass_fft(rng.normal(0.0, 0.9, n1), 180.0, 2400.0) * np.exp(-((t1 - 0.34) ** 2) / (2.0 * 0.13 ** 2)) * 0.55
    sub = np.sin(2.0 * np.pi * np.cumsum(105.0 * np.exp(-t1 / 0.42) + 32.0) / SAMPLE_RATE) * np.exp(-t1 / 0.58) * 0.72
    s1 = whoosh + sub
    write_wav_stereo(sfx_dir / "chapter_sting.wav", s1, np.roll(s1, 24))

    # 2. Cinema Sub-Riser Swell (2.2s leading into impact)
    nr = int(2.2 * SAMPLE_RATE)
    tr = np.arange(nr, dtype=np.float64) / SAMPLE_RATE
    u = tr / 2.2
    riser_noise = bandpass_fft(rng.normal(0.0, 0.9, nr), 220.0, 3200.0) * (u ** 2.4) * 0.45
    riser_tone = np.sin(2.0 * np.pi * np.cumsum(48.0 + 180.0 * (u ** 2.2)) / SAMPLE_RATE) * (u ** 1.8) * 0.58
    riser = (riser_noise + riser_tone) * np.minimum((2.2 - tr) / 0.06, 1.0)
    write_wav_stereo(sfx_dir / "cinema_riser.wav", riser, np.roll(riser, 32))

    # 3. Abyssal Sonar Ping (2.0s)
    n3 = int(2.0 * SAMPLE_RATE)
    t3 = np.arange(n3, dtype=np.float64) / SAMPLE_RATE
    ping = (
        0.65 * np.sin(2.0 * np.pi * 1180.0 * t3) * np.exp(-t3 / 0.44) * (1.0 - np.exp(-t3 / 0.008))
        + 0.24 * np.sin(2.0 * np.pi * 1180.0 * np.maximum(0.0, t3 - 0.55)) * np.exp(-np.maximum(0.0, t3 - 0.55) / 0.48) * (t3 >= 0.55)
    )
    write_wav_stereo(sfx_dir / "sonar_ping.wav", ping, np.roll(ping, 36))

    # 4. Seismic / Hull Implosion Boom (1.8s)
    n4 = int(1.8 * SAMPLE_RATE)
    t4 = np.arange(n4, dtype=np.float64) / SAMPLE_RATE
    rumble = lowpass_biquad(rng.normal(0.0, 1.0, n4), 240.0) * np.exp(-t4 / 0.65) * 0.72
    crack = bandpass_fft(rng.normal(0.0, 1.0, n4), 600.0, 4200.0) * np.exp(-((t4 - 0.07) ** 2) / (2.0 * 0.020 ** 2)) * 0.64
    drop = np.sin(2.0 * np.pi * np.cumsum(155.0 * np.exp(-t4 / 0.30) + 26.0) / SAMPLE_RATE) * np.exp(-t4 / 0.72) * 0.72
    s4 = rumble + crack + drop
    write_wav_stereo(sfx_dir / "seismic_impact.wav", s4, np.roll(s4, 28))

    # --- Blueprint Earth v8 Tactile Micro-SFX Pack (triggered every 3-5s on sub-shots!) ---

    # 5. Micro Chronograph Tick (80ms crisp precision clock/counter tick)
    nt = int(0.08 * SAMPLE_RATE)
    tt = np.arange(nt, dtype=np.float64) / SAMPLE_RATE
    tick = (
        bandpass_fft(rng.normal(0.0, 0.85, nt), 1800.0, 6200.0) * np.exp(-tt / 0.009) * 0.72
        + np.sin(2.0 * np.pi * 2400.0 * tt) * np.exp(-tt / 0.007) * 0.45
    )
    write_wav_stereo(sfx_dir / "micro_tick.wav", tick, np.roll(tick, 6))

    # 6. Micro Editorial Pop (110ms soft warm callout/reticle pop)
    npop = int(0.11 * SAMPLE_RATE)
    tpop = np.arange(npop, dtype=np.float64) / SAMPLE_RATE
    pop_freq = 420.0 * np.exp(-tpop / 0.028) + 140.0
    pop = np.sin(2.0 * np.pi * np.cumsum(pop_freq) / SAMPLE_RATE) * np.exp(-tpop / 0.032) * (1.0 - np.exp(-tpop / 0.003)) * 0.82
    write_wav_stereo(sfx_dir / "micro_pop.wav", pop, np.roll(pop, 8))

    # 7. Tactile Blueprint Paper Snap (160ms crisp cardstock / archival fold)
    nps = int(0.16 * SAMPLE_RATE)
    tps = np.arange(nps, dtype=np.float64) / SAMPLE_RATE
    snap = (
        bandpass_fft(rng.normal(0.0, 1.0, nps), 750.0, 4800.0) * np.exp(-((tps - 0.032) ** 2) / (2.0 * 0.014 ** 2)) * 0.78
        + lowpass_biquad(rng.normal(0.0, 0.6, nps), 420.0) * np.exp(-tps / 0.045) * 0.35
    )
    write_wav_stereo(sfx_dir / "paper_snap.wav", snap, np.roll(snap, 12))

    # 8. Mechanical Hardware Clank (240ms subtle resonant precision latch for macro zooms)
    nmc = int(0.24 * SAMPLE_RATE)
    tmc = np.arange(nmc, dtype=np.float64) / SAMPLE_RATE
    clank = (
        (0.55 * np.sin(2.0 * np.pi * 620.0 * tmc) + 0.35 * np.sin(2.0 * np.pi * 1390.0 * tmc) + 0.22 * np.sin(2.0 * np.pi * 2210.0 * tmc))
        * np.exp(-tmc / 0.065)
        + bandpass_fft(rng.normal(0.0, 0.7, nmc), 1200.0, 5000.0) * np.exp(-tmc / 0.015) * 0.45
    )
    write_wav_stereo(sfx_dir / "metal_clank.wav", clank, np.roll(clank, 14))

    # 9. Tight Sub-Bass Reveal Drop (650ms punchy metric slam impact)
    nsd = int(0.65 * SAMPLE_RATE)
    tsd = np.arange(nsd, dtype=np.float64) / SAMPLE_RATE
    sub_drop = (
        np.sin(2.0 * np.pi * np.cumsum(118.0 * np.exp(-tsd / 0.16) + 36.0) / SAMPLE_RATE) * np.exp(-tsd / 0.24) * 0.85
        + bandpass_fft(rng.normal(0.0, 0.5, nsd), 160.0, 950.0) * np.exp(-tsd / 0.07) * 0.38
    )
    write_wav_stereo(sfx_dir / "sub_drop.wav", sub_drop, np.roll(sub_drop, 18))

    # 10. Short Snappy Sub-Shot Riser (900ms tension breath into reveals)
    nsr = int(0.90 * SAMPLE_RATE)
    tsr = np.arange(nsr, dtype=np.float64) / SAMPLE_RATE
    usr = tsr / 0.90
    s_riser = (
        bandpass_fft(rng.normal(0.0, 0.85, nsr), 280.0, 3400.0) * (usr ** 2.2) * 0.46
        + np.sin(2.0 * np.pi * np.cumsum(62.0 + 210.0 * (usr ** 2.0)) / SAMPLE_RATE) * (usr ** 1.7) * 0.52
    ) * np.minimum((0.90 - tsr) / 0.04, 1.0)
    write_wav_stereo(sfx_dir / "short_riser.wav", s_riser, np.roll(s_riser, 16))

    # --- Blueprint Earth v10 Workshop Micro-Foley Pack ---
    # 11. Chalk Draw (320ms dry tactile line-stroke sweep)
    ncd = int(0.32 * SAMPLE_RATE)
    tcd = np.arange(ncd, dtype=np.float64) / SAMPLE_RATE
    chalk_env = np.sin(np.pi * (tcd / 0.32)) ** 0.7 * (0.78 + 0.22 * np.sin(2.0 * np.pi * 29.0 * tcd))
    chalk = bandpass_fft(rng.normal(0.0, 0.8, ncd), 1400.0, 5200.0) * chalk_env * 0.55
    write_wav_stereo(sfx_dir / "chalk_draw.wav", chalk, np.roll(chalk, 10))

    # 12. Caliper Click (70ms crisp vernier metal click)
    ncc = int(0.07 * SAMPLE_RATE)
    tcc = np.arange(ncc, dtype=np.float64) / SAMPLE_RATE
    caliper = (
        (0.65 * np.sin(2.0 * np.pi * 1850.0 * tcc) + 0.40 * np.sin(2.0 * np.pi * 3420.0 * tcc)) * np.exp(-tcc / 0.008)
        + bandpass_fft(rng.normal(0.0, 0.9, ncc), 2400.0, 7200.0) * np.exp(-tcc / 0.005) * 0.5
    )
    write_wav_stereo(sfx_dir / "caliper_click.wav", caliper, np.roll(caliper, 4))

    # 13. Breaker Snap (140ms solid electromechanical relay snap)
    nbs = int(0.14 * SAMPLE_RATE)
    tbs = np.arange(nbs, dtype=np.float64) / SAMPLE_RATE
    breaker = (
        np.sin(2.0 * np.pi * np.cumsum(340.0 * np.exp(-tbs / 0.015) + 95.0) / SAMPLE_RATE) * np.exp(-tbs / 0.022) * 0.82
        + bandpass_fft(rng.normal(0.0, 1.0, nbs), 900.0, 4800.0) * np.exp(-tbs / 0.012) * 0.65
    )
    write_wav_stereo(sfx_dir / "breaker_snap.wav", breaker, np.roll(breaker, 7))

    # 14. Blueprint Unfold (380ms crisp heavy drafting sheet snap & slide)
    nbu = int(0.38 * SAMPLE_RATE)
    tbu = np.arange(nbu, dtype=np.float64) / SAMPLE_RATE
    unfold_env = np.exp(-((tbu - 0.11) ** 2) / (2.0 * 0.045 ** 2)) + 0.55 * np.exp(-((tbu - 0.25) ** 2) / (2.0 * 0.055 ** 2))
    unfold = bandpass_fft(rng.normal(0.0, 0.9, nbu), 520.0, 3800.0) * unfold_env * 0.52
    write_wav_stereo(sfx_dir / "blueprint_unfold.wav", unfold, np.roll(unfold, 14))


def _rhodes_voice(t: np.ndarray, freq: float, bright: float = 0.25) -> np.ndarray:
    """Warm electric-piano tine tone (FM harmonic bell + mellow fundamental)."""
    mod = np.sin(2.0 * np.pi * freq * 2.0 * t) * bright * np.exp(-t / 0.35)
    body = np.sin(2.0 * np.pi * freq * t + mod) * np.exp(-t / 1.45)
    tine = 0.14 * np.sin(2.0 * np.pi * freq * 3.0 * t) * np.exp(-t / 0.14)
    return (body + tine) * (1.0 - np.exp(-t / 0.008))


def _plucked_note(freq: float, dur_s: float, bright: float = 0.45) -> np.ndarray:
    """Clean modern acoustic-pluck / marimba-like workshop note (no dark strings)."""
    n = max(1, int(dur_s * SAMPLE_RATE))
    t = np.arange(n, dtype=np.float64) / SAMPLE_RATE
    env = np.exp(-t / 0.26) * (1.0 - np.exp(-t / 0.004))
    return (
        np.sin(2.0 * np.pi * freq * t) * 0.72
        + np.sin(2.0 * np.pi * freq * 2.0 * t) * (0.22 * bright) * np.exp(-t / 0.11)
        + np.sin(2.0 * np.pi * freq * 3.0 * t) * (0.08 * bright) * np.exp(-t / 0.06)
    ) * env


def _synth_workshop_groove_wav(dst_wav: Path, mood: str, duration_sec: float = 90.0) -> dict:
    """Synthesize a clean, warm modern Curious Field Engineer loop (zero dark cello)."""
    presets = {
        "workshop": {"bpm": 106, "root": 146.83, "chords": [(1.0, 1.25, 1.5, 1.875), (0.891, 1.122, 1.335, 1.682), (0.749, 0.944, 1.122, 1.498), (0.891, 1.189, 1.335, 1.682)], "arp": [2, 3, 4, 3, 2, 4, 5, 3], "kick": True, "shaker": 0.11, "bright": 0.48, "seed": 1001},
        "focus": {"bpm": 112, "root": 130.81, "chords": [(1.0, 1.189, 1.5, 1.782), (0.891, 1.122, 1.498, 1.682), (0.794, 1.0, 1.189, 1.498), (0.891, 1.122, 1.335, 1.782)], "arp": [2, 4, 3, 2, 4, 3, 2, 5], "kick": False, "shaker": 0.08, "bright": 0.34, "seed": 1002},
        "tension": {"bpm": 118, "root": 110.0, "chords": [(1.0, 1.189, 1.5, 1.782), (0.944, 1.189, 1.414, 1.782), (0.891, 1.122, 1.335, 1.682), (0.794, 1.059, 1.189, 1.5)], "arp": [2, 2, 3, 2, 4, 2, 3, 2.5], "kick": True, "shaker": 0.13, "bright": 0.56, "seed": 1003},
        "resolve": {"bpm": 98, "root": 164.81, "chords": [(1.0, 1.26, 1.498, 1.888), (0.749, 0.944, 1.122, 1.498), (0.891, 1.122, 1.335, 1.682), (1.0, 1.26, 1.498, 1.888)], "arp": [2, 3, 4, 5, 4, 3, 2, 3], "kick": False, "shaker": 0.07, "bright": 0.40, "seed": 1004},
    }
    mood_key = {"anchor": "workshop", "drive": "tension"}.get(mood, mood)
    cfg = presets[mood_key]
    rng = np.random.default_rng(cfg["seed"])
    n = int(round((duration_sec + 3.0) * SAMPLE_RATE))
    left = np.zeros(n, dtype=np.float64)
    right = np.zeros(n, dtype=np.float64)
    beat_s = 60.0 / float(cfg["bpm"])
    bar_s = beat_s * 4.0

    # 1. Warm Rhodes chord swells (1 bar per chord, leaving midrange uncluttered for VO)
    bar = 0
    while bar * bar_s < duration_sec + 2.0:
        s0 = int(bar * bar_s * SAMPLE_RATE)
        clen = min(int((bar_s + 0.6) * SAMPLE_RATE), n - s0)
        if clen <= 0:
            break
        lt = np.arange(clen, dtype=np.float64) / SAMPLE_RATE
        ratios = cfg["chords"][bar % len(cfg["chords"])]
        ch_l = sum(_rhodes_voice(lt, cfg["root"] * r, cfg["bright"] * 0.45) for r in ratios[:2]) * 0.14
        ch_r = sum(_rhodes_voice(lt, cfg["root"] * r, cfg["bright"] * 0.45) for r in ratios[1:]) * 0.11
        left[s0 : s0 + clen] += ch_l + 0.06 * ch_r
        right[s0 : s0 + clen] += ch_r + 0.06 * ch_l
        bar += 1

    # 2. Acoustic-pluck curiosity motif + subtle warm bass pulse + crisp brush shaker
    step_s = beat_s / 2.0
    step = 0
    while step * step_s < duration_sec + 2.0:
        idx = int(step * step_s * SAMPLE_RATE)
        if idx >= n:
            break
        bar_idx = int((step * step_s) // bar_s)
        ratios = cfg["chords"][bar_idx % len(cfg["chords"])]
        if step % 2 == 0 or (mood in ("workshop", "tension") and step % 4 == 3):
            note_f = cfg["root"] * ratios[step % len(ratios)] * (2.0 if step % 4 != 0 else 1.5)
            pl = _plucked_note(note_f, min(0.55, (n - idx) / SAMPLE_RATE), bright=cfg["bright"]) * 0.12
            pan_l = 0.85 if step % 2 == 0 else 0.52
            pan_r = 0.52 if step % 2 == 0 else 0.85
            left[idx : idx + len(pl)] += pl * pan_l
            right[idx : idx + len(pl)] += pl * pan_r
        if step % 4 == 0:
            blen = min(int(0.32 * SAMPLE_RATE), n - idx)
            bt = np.arange(blen, dtype=np.float64) / SAMPLE_RATE
            bass = np.sin(2.0 * np.pi * (cfg["root"] * ratios[0] * 0.5) * bt) * np.exp(-bt / 0.16) * (1.0 - np.exp(-bt / 0.008)) * 0.24
            left[idx : idx + blen] += bass
            right[idx : idx + blen] += bass
        if cfg["kick"] and step % 4 == 0:
            klen = min(int(0.14 * SAMPLE_RATE), n - idx)
            kt = np.arange(klen, dtype=np.float64) / SAMPLE_RATE
            kick = np.sin(2.0 * np.pi * np.cumsum(92.0 * np.exp(-kt / 0.032) + 46.0) / SAMPLE_RATE) * np.exp(-kt / 0.055) * 0.22
            left[idx : idx + klen] += kick
            right[idx : idx + klen] += kick
        slen = min(int(0.055 * SAMPLE_RATE), n - idx)
        st = np.arange(slen, dtype=np.float64) / SAMPLE_RATE
        sh = bandpass_fft(rng.normal(0.0, 0.5, slen), 4200.0, 9600.0) * np.exp(-st / 0.015) * cfg["shaker"]
        sh_amp = 0.55 if step % 2 == 0 else 1.0
        left[idx : idx + slen] += sh * sh_amp * 0.8
        right[idx : idx + slen] += sh * sh_amp * 1.0
        step += 1

    # Gentle warm roll-off + seamless crossfade wrap to exact duration_sec
    target_n = int(round(duration_sec * SAMPLE_RATE))
    xfade_n = int(round(2.5 * SAMPLE_RATE))
    lp_l = lowpass_biquad(left, 5200.0)
    lp_r = lowpass_biquad(right, 5200.0)
    out_l = lp_l[:target_n].copy()
    out_r = lp_r[:target_n].copy()
    w = np.linspace(0.0, 1.0, xfade_n, dtype=np.float64)
    out_l[:xfade_n] = out_l[:xfade_n] * w + lp_l[target_n : target_n + xfade_n] * (1.0 - w)
    out_r[:xfade_n] = out_r[:xfade_n] * w + lp_r[target_n : target_n + xfade_n] * (1.0 - w)
    write_wav_stereo(dst_wav, out_l, out_r)
    return {"bpm": cfg["bpm"], "durationSec": round(duration_sec, 2)}


def build_workshop_music_bank(bank_dir: Path, duration_sec: float = 90.0) -> dict:
    """Create the procedural workshop MP3 loops + SHA-256 manifest (deduplicated by filename)."""
    bank_dir.mkdir(parents=True, exist_ok=True)
    tracks = []
    seen_files: set[str] = set()
    with tempfile.TemporaryDirectory() as td:
        for mood, fname in WORKSHOP_MOOD_TRACKS.items():
            if fname in seen_files:
                continue
            seen_files.add(fname)
            tmp_wav = Path(td) / f"{mood}.wav"
            out_mp3 = bank_dir / fname
            meta = _synth_workshop_groove_wav(tmp_wav, mood=mood, duration_sec=duration_sec)
            proc = subprocess.run(
                [
                    "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                    "-i", str(tmp_wav),
                    "-af", "equalizer=f=1500:width_type=q:w=0.8:g=-1.8,loudnorm=I=-16:TP=-2.0:LRA=7",
                    "-ar", str(SAMPLE_RATE), "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k", str(out_mp3),
                ],
                capture_output=True, text=True, check=False,
            )
            if proc.returncode != 0:
                raise RuntimeError(f"FFmpeg encode failed for {fname}: {proc.stderr.strip()}")
            digest = hashlib.sha256(out_mp3.read_bytes()).hexdigest()
            tracks.append({
                "id": f"bpe_{mood}",
                "file": fname,
                "mood": mood,
                "bpm": meta["bpm"],
                "durationSec": meta["durationSec"],
                "license": "Original procedural composition (100% commercial-safe, zero copyright risk)",
                "sourceUrlOrGenerator": "scripts/sound_design_engine.py::_synth_workshop_groove_wav (acoustic-pluck & electric-piano)",
                "sha256": digest,
            })
    manifest = {"version": "v10", "totalBytes": sum((bank_dir / t["file"]).stat().st_size for t in tracks), "tracks": tracks}
    (bank_dir / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    return manifest


def resolve_workshop_track_path(mood: str, bank_dir: Path, variant: str = "a") -> Path:
    """Resolve mood + A/B variant track path, falling back cleanly to primary A track if B is absent."""
    if mood not in WORKSHOP_MOOD_TRACKS:
        raise ValueError(f"Unknown workshop musicMood '{mood}' (expected one of {sorted(WORKSHOP_MOOD_TRACKS)})")
    pair = WORKSHOP_MOOD_TRACK_VARIANTS[mood]
    want_b = str(variant or "a").strip().lower() in ("b", "1", "2")
    cand = bank_dir / (pair[1] if want_b else pair[0])
    if cand.exists():
        return cand
    fallback = bank_dir / pair[0]
    if not fallback.exists():
        raise FileNotFoundError(f"Missing workshop bank track: {fallback}")
    return fallback


def build_workshop_chapter_bgm(
    dst_wav: Path,
    duration_sec: float,
    mood: str = "workshop",
    pause_windows_sec: list[tuple[float, float]] | None = None,
    dramatic_silence_sec: list[tuple[float, float]] | None = None,
    variant: str = "a",
    pause_bloom_gain: float = 1.28,
    bank_dir: Path | None = None,
    allow_baked_ambience: bool = False,
    cc0_ambience_wav: Path | None = None,
) -> None:
    """Loop selected workshop bank MP3 with vocal-pocket EQ, positive pause bloom, and optional dramatic drops."""
    if cc0_ambience_wav is not None and not allow_baked_ambience:
        raise ValueError("Baked cc0_ambience_wav is forbidden under Blueprint Earth v10/v11 (allow_baked_ambience=False)")
    bdir = bank_dir or (Path(__file__).resolve().parent.parent / "public" / "audio" / "bpe_workshop")
    src_mp3 = resolve_workshop_track_path(mood, bdir, variant=variant)

    with tempfile.TemporaryDirectory() as td:
        loop_wav = Path(td) / "loop.wav"
        proc = subprocess.run(
            [
                "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                "-stream_loop", "-1", "-i", str(src_mp3),
                "-t", f"{duration_sec:.3f}",
                "-af", "equalizer=f=1600:width_type=q:w=0.9:g=-2.5",
                "-ar", str(SAMPLE_RATE), "-ac", "2", "-c:a", "pcm_s16le", str(loop_wav),
            ],
            capture_output=True, text=True, check=False,
        )
        if proc.returncode != 0:
            raise RuntimeError(f"FFmpeg loop decode failed: {proc.stderr.strip()}")
        with wave.open(str(loop_wav), "rb") as wf:
            raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float64) / 32768.0
    left = raw[0::2].copy()
    right = raw[1::2].copy()
    n = len(left)
    t = np.arange(n, dtype=np.float64) / SAMPLE_RATE
    # Musical documentary phrasing swell so EBU R128 LRA breathes organically without hollowing out
    phrase_period = max(14.0, min(22.0, duration_sec / 4.2))
    env = 0.72 + 0.16 * np.sin(2.0 * np.pi * t / phrase_period - 0.6)

    # v11 Positive Pause Bloom: music gently swells UP (+2.1 dB default) into visual pauses instead of dying!
    if pause_windows_sec and pause_bloom_gain > 1.0:
        bloom_delta = min(0.55, max(0.0, float(pause_bloom_gain) - 1.0))
        bloom = np.ones(n, dtype=np.float64)
        for p_start, p_end in pause_windows_sec:
            ps = float(p_start)
            pe = max(ps + 0.25, float(p_end))
            ramp = 0.28
            local = np.ones(n, dtype=np.float64)
            local[(t >= ps) & (t <= pe)] = 1.0 + bloom_delta
            up = (t >= ps - ramp) & (t < ps)
            if np.any(up):
                w = (t[up] - (ps - ramp)) / ramp
                local[up] = 1.0 + bloom_delta * 0.5 * (1.0 - np.cos(np.pi * w))
            down = (t > pe) & (t <= pe + ramp)
            if np.any(down):
                w = (t[down] - pe) / ramp
                local[down] = 1.0 + bloom_delta * 0.5 * (1.0 + np.cos(np.pi * w))
            bloom = np.maximum(bloom, local)
        env *= bloom

    # Explicit dramatic silence drops ONLY when requested (e.g. 0.4-0.8s pre-twist breath)
    if dramatic_silence_sec:
        for d_start, d_end in dramatic_silence_sec:
            ds = float(d_start)
            de = max(ds + 0.15, float(d_end))
            ramp = 0.18
            mask = np.ones(n, dtype=np.float64)
            mask[(t >= ds) & (t <= de)] = 0.08
            down = (t >= ds - ramp) & (t < ds)
            if np.any(down):
                w = (t[down] - (ds - ramp)) / ramp
                mask[down] = 0.08 + 0.92 * 0.5 * (1.0 + np.cos(np.pi * w))
            up = (t > de) & (t <= de + ramp)
            if np.any(up):
                w = (t[up] - de) / ramp
                mask[up] = 0.08 + 0.92 * 0.5 * (1.0 - np.cos(np.pi * w))
            env *= mask

    fin = min(int(0.5 * SAMPLE_RATE), n // 4)
    fout = min(int(1.0 * SAMPLE_RATE), n // 4)
    if fin > 0:
        env[:fin] *= np.linspace(0.0, 1.0, fin)
    if fout > 0:
        env[-fout:] *= np.linspace(1.0, 0.0, fout)
    write_wav_stereo(dst_wav, left * env, right * env)


if __name__ == "__main__":
    root = Path(__file__).resolve().parent.parent
    sfx_out = root / "public" / "audio" / "sfx"
    build_shared_sfx_library(sfx_out)

    # Also regenerate rich cinema BGM for Ep01 Chapter 1 & Teaser 1 using exact timeline durations
    tl_path = root / "src" / "data" / "ep01_timeline.json"
    if tl_path.exists():
        tl = json.loads(tl_path.read_text(encoding="utf-8"))
        ch1 = tl["chapters"][0]
        build_chapter_ambient_bgm(
            root / "public" / "audio" / "ep01" / "ch01_bgm.wav",
            duration_sec=float(ch1["durationSec"]) + 0.6,
            root_hz=55.0,
            seed=101,
            tension=0.68,
        )
        t1 = tl["teasers"]["teaser1"]
        build_chapter_ambient_bgm(
            root / "public" / "audio" / "ep01" / "teaser1_bgm.wav",
            duration_sec=float(t1["durationSec"]) + 0.6,
            root_hz=58.27,
            seed=201,
            tension=0.82,
        )
        print("Rebuilt cinema documentary BGM for Ep01 Ch01 & Teaser 1 + SFX library.")
