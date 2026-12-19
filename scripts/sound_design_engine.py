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
) -> None:
    """Synthesize a cinematic Neo x BBC Earth dark-orchestral documentary underscore."""
    n = int(np.ceil(duration_sec * SAMPLE_RATE))
    t = np.arange(n, dtype=np.float64) / SAMPLE_RATE
    rng = np.random.default_rng(seed)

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
    pad_l = lowpass_biquad(pad_l, 680.0 + tension * 220.0)
    pad_r = lowpass_biquad(pad_r, 680.0 + tension * 220.0)

    # Driving subtle documentary ostinato pulse (92 BPM muted analog bass-pluck + high clock tick)
    ostinato_l = np.zeros(n, dtype=np.float64)
    ostinato_r = np.zeros(n, dtype=np.float64)
    step_sec = 60.0 / 92.0 / 2.0  # eighth notes
    arp = [2.0, 3.0, 2.378, 3.0, 4.0, 3.0, 2.378, 1.5]
    bt = 0.5
    step = 0
    while bt < duration_sec - 1.0:
        idx = int(bt * SAMPLE_RATE)
        # Dynamic intensity builds cleanly across the chapter
        prog = bt / max(duration_sec, 1.0)
        energy = 0.55 + 0.45 * np.sin(np.pi * prog) * (0.6 + 0.4 * tension)

        # Warm muted analog bass throb on quarter beats
        if step % 2 == 0:
            blen = min(int(0.24 * SAMPLE_RATE), n - idx)
            if blen > 0:
                pt = np.arange(blen, dtype=np.float64) / SAMPLE_RATE
                bass = np.sin(2.0 * np.pi * (root_hz * 2.0) * pt) * np.exp(-pt / 0.085) * (1.0 - np.exp(-pt / 0.006))
                amp = (0.085 if step % 4 == 0 else 0.048) * energy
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
            amp = (0.038 if step % 4 == 0 else 0.022) * energy
            if step % 2 == 0:
                ostinato_l[idx : idx + plen] += pluck * amp * 1.1
                ostinato_r[idx : idx + plen] += pluck * amp * 0.72
            else:
                ostinato_l[idx : idx + plen] += pluck * amp * 0.72
                ostinato_r[idx : idx + plen] += pluck * amp * 1.1

        bt += step_sec
        step += 1

    # Deep abyssal ocean air bed (wide stereo filtered pink-ish texture)
    air_l = bandpass_fft(rng.normal(0.0, 0.14, n), 45.0, 320.0) * 0.24
    air_r = bandpass_fft(rng.normal(0.0, 0.14, n), 45.0, 320.0) * 0.24

    env = np.ones(n, dtype=np.float64)
    fin = min(int(0.75 * SAMPLE_RATE), n // 4)
    fout = min(int(1.25 * SAMPLE_RATE), n // 4)
    if fin > 0:
        env[:fin] = np.linspace(0.0, 1.0, fin)
    if fout > 0:
        env[-fout:] *= np.linspace(1.0, 0.0, fout)

    left = (pad_l + ostinato_l + air_l) * env
    right = (pad_r + ostinato_r + air_r) * env
    norm = 0.62 / max(float(np.max(np.abs(left))), float(np.max(np.abs(right))), 1e-6)
    write_wav_stereo(dst_wav, left * norm, right * norm)


def build_shared_sfx_library(sfx_dir: Path) -> None:
    """Generate/refresh cinema documentary SFX in public/audio/sfx/ (preserves downloaded Foley)."""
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
