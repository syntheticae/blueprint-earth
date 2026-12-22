"""Blueprint Earth v2 — Cinema Documentary Underscore & Foley SFX Engine.

100% copyright-safe, zero-strike procedural dark-orchestral documentary score inspired by
BBC Blue Planet x Neo x Hans Zimmer: detuned cello-bass string ensemble, evolving D-minor/A-minor
harmonic chord swells, subtle stereo analog pulse, atmospheric abyssal rumble, and crisp cinema SFX.
"""

from __future__ import annotations

import json
import wave
from pathlib import Path

import numpy as np

SAMPLE_RATE = 48000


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
