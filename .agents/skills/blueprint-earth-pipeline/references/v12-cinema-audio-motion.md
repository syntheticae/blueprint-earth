# Blueprint Earth v12.4 — Authoritative Audio, Structural Visual Safety, Cloud CI & Telemetry Spec (`Ep21+`)

> Progressive-disclosure deep technical reference for `AGENTS.md` and `.agents/skills/blueprint-earth-pipeline/SKILL.md`.
> Single-track BGM + locked VO tempo auto-enforce at `Ep21+`; structural visual safety & `startFromSec` reuse stagger hard-enforce at `Ep23+` (`Ep01–Ep22` remain backward-compatible).

## 1. Curated 3-Track Full-Groove CC0 Bank (`public/audio/bpe_workshop/`, `version: "v12"`)
100% **FreePD CC0 1.0 Universal Public Domain** (zero vocals, zero attribution, vocal-pocket EQ `-3 dB @ 1.6 kHz`, 2-pass `-16.0 LUFS`, `128 kbps` 48 kHz stereo, zero baked outro fade-out, `8.88 MB <= 12 MB`, **0% overlap with NBE**):

| Slot | ID | File | Title | Artist | Duration | `loopStartSec` | Editorial Role |
|---|---|---|---|---|---:|---:|---|
| A | `bpe_anchor` | `bgm_bpe_anchor.mp3` | **Planeteer Reaction** | Bryan Teoh | `239.5s` | `6.0s` | Primary rhythmic science & engineering groove (EP20 Act-1, EP23) |
| B | `bpe_drive` | `bgm_bpe_drive.mp3` | **Driving Concern** | Kevin MacLeod | `186.5s` | `6.0s` | Focused investigative engineering drive (EP21 all 6 ch) |
| C | `bpe_resolve` | `bgm_bpe_resolve.mp3` | **Arpent** | Kevin MacLeod | `155.5s` | `4.0s` | Clean crystalline arpeggio precision (EP22 all 6 ch) |

- **Permanently Deleted & Banned Legacy Tracks (`7`):** `bgm_blueprint_focus.mp3` (*Chronos*), `bgm_tension_probe_b.mp3` (*Hidden Truth*), `bgm_curious_workshop.mp3` (*Limit 70*), `bgm_blueprint_focus_b.mp3` (*Screen Saver*), `bgm_discovery_lift.mp3` (*Meditating Beat*), `bgm_curious_workshop_b.mp3` (*From Page to Practice*), `bgm_discovery_lift_b.mp3` (*Horizon Flare*).
- **Strict Single-Track Master `qsin` BGM (`Ep21+`):** `MAX_EPISODE_BGM_TRACKS = 1` across `Ch01–Ch06` (zero mid-episode track swaps, zero committed `*_bgm.mp3`, zero `cc0Ambience`). Mount `<CinemaAudioBedV10 bgmMode="master" openingSting={null} />` on `Ch02–Ch06` (subtle sting only on `Ch01` & Shorts). `master_v5_singlepass.py --bgm-timeline src/data/<ep>_timeline.json --bgm-root public` synthesizes one unbroken equal-power `qsin` groove loop (`+2.1 dB` pause blooms, `--bgm-vol 0.34`, `-14.0 LUFS`, `<= -1.5 dBTP`, target `LRA >= 4.0 LU`). Record `bgmActs: ["bgm_bpe_*.mp3"]` in `data/episode_registry.json`; hard-fail if repeating `N-1`.

## 2. Pass-1 Locked Two-Sided VO Tempo (`v12.4`, Zero Manual Re-Synths)
- **Voice Lock:** Strictly `14` calls/ep (`12` ch + `2` Shorts) on **`Zubenelgenubi`** (`gemini-3.8-flash-tts`, AI Studio `vertex_mode=False`, fail-closed).
- **`scripts/bpe_tts_polish.py` Fixes:**
  1. Adaptive Stage-A silence trim (`max_silence=0.18s` fallback when `trim_wpm < target_wpm / 1.10`) recovers `+4–6 WPM` cleanly before pushing `atempo`.
  2. Exact `+0.14s apad` compensation inside `tempo` calculation eliminates the `-0.7 WPM` low bias.
- **`scripts/episode_audio_builder.py` Fixes:**
  1. Unified strict Pre-TTS lint (`audit_script_craft(spec, strict=True)` errors promoted into `--lint-only`; Shorts checked for `RAW_SUBSCRIPT_TEXT_RX` & `2–4` micro-pauses `0.45–0.70s`; v12 master `< 1,580w` warning).
  2. Pitch-safe WSOLA bounds: chapters `0.86–1.15×` (`~188 WPM`), Shorts `0.86–1.14×` (`~176 WPM`).
  3. **True active-speech `ch_wpm`:** Excludes `leadSec` and inter-segment `gapAfter` silences (eliminates `-3.5 WPM` phantom drag).
  4. Auto-retry at `wpm_drift > 8.0` on BOTH chapters AND `_synth_vertical()` Shorts (persisting `trimWpm`/`polishTempo`).
- **Audit Gate (`audit_v82_pacing.py`, `Ep21+`):** Chapters `178–198 WPM`, segments `176–200 WPM`, intra-episode chapter spread `<= 12 WPM`, adjacent chapter jump `<= 10 WPM`, adjacent segment jump `<= 14 WPM`.

## 3. Structural Visual Safety, CAD Kinetic Motion & Craft Primitives (`v12.4`)
All primitives remain 100% `--gl=swangle` safe (zero CSS `blur()`, zero `<feTurbulence>`, zero `mixBlendMode: "multiply"`, zero `Math.random()`):
- **SI-Safe Display Text (`src/components/v10/siText.ts`):** `formatBlueprintCaps(text)` replaces CSS `textTransform: "uppercase"` across v10/v11/v6 components, preserving exact scientific SI symbols (`μs, ms, ns, mHz, kHz, MHz, GHz, cm, mm, μm, km/h, m/s, MW, GW, MPa, °C, Δt, Rb-87, H2O`).
- **Zero-Vibration Crimson & Safe Badges:** `BlueprintMapCanvas` accent pin tags, `BlueprintSpecCard` `statBadge` / crimson eyebrows, `CalloutTag`, `MechanismPanel`, `ShortsParadoxHookV10`, `BrollOverlayKit`, and `PrimarySourceProofCard` (`theme="blueprint"`) render warnings on high-contrast Signal Crimson pills (`#D91E36` bg + `#FFFFFF` ink) instead of bare `#FF5C5C`/`#FF8585` on blue.
- **Safe Card & Diagram Defaults (`TactileDiagramKit.tsx`, `SvgPrimitives.tsx`):**
  - `BlueprintMarkerAnnotate` `kind="x-slash"` defaults to `placement="corner-badge"` (`92×74` top-right safe corner); `BlueprintSpecCard` exposes `statBadge` & `debunked` directly.
  - `BlueprintSplitFlap` uses `tileH = Math.round(fontSize * 1.62)` + `lineHeight: 1.18` + bottom padding (zero `μ`/`g`/`p` descender clipping).
  - `<BlueprintVersusBeat>` encapsulates the 3-column compare pattern with breathing center cutout; `<SvgLabelPill>` & `<SvgHaloText>` eliminate custom sim box overflows & line-over-text collisions; `StagedBlueprintChart` adds translucent area fill; `BlueprintBarChart` adds caliper tick; `BlueprintHeadlineReveal` adds `textWrap: "balance"` + `0.90×` auto-fit (`> 36` chars).
- **Live 3D-Tracked CAD (`calloutMath.ts`, `CadCalloutOverlay.tsx`, `CadModel3D.tsx`):** `projectCadPoint3D` maps 3D `anchor3D` world coordinates through the active animated `THREE.PerspectiveCamera` into frame-exact `{ tx, ty }`, auto-clamping card rails inside `SAFE_16X9` / `SAFE_9X16` (`lx + boxW <= 905` on 9:16), plus optional `showTelemetry` azimuth/elevation stamp.
- **Staggered Single-Pass B-Roll (`RealWorldProofBeat.tsx`, `CinemaCameraRig.tsx`, `broll_fetcher.py`):**
  - `startFromSec?: number` forwards `@remotion/media` `trimBefore` frames (`computeReuseStartSec` staggers 2nd reuse cleanly; hard-enforced on `Ep23+`).
  - `broll_fetcher.py` runs `analyze_clip_visual_health` (`greenScreenRatio > 0.18` fail, `darkFrameWarn < 45`, `highSatNeonRatio`), emits `landscape_trim_qa.jpg` + `vertical_crop_qa.jpg`, enforces `>= 1080p` on Pixabay/Pexels, skips `auto_cropdetect` on `< 1080p`, and records `safeStaggerSec` in `broll_manifest.json`.
- **Living Motion Targets:** `BlueprintMechanismBeat`/`BlueprintCompareBeat` documentary camera drift + optional `BlueprintPaper` `driftFactor` parallax + `ForceVector` traveling pulse beads (target `tempo.py` median `>= 1.8%`, `< 1%` ratio `<= 32%` without fake grid jitter).

## 4. Fast JPEG Stills, Cloud Dispatch Guard, CI Speedups & Concurrent Span Telemetry
- **Fast Single-Browser JPEG Stills (`render_episode_stills.py`, `render_stills_fast.mjs`):** Parallel `selectComposition()`, default `--workers min(4, cpus)`, emits **3 crisp JPEG `q=90` grids** (`chapters_grid.jpg`, `sims_audit_grid.jpg`, `shorts_all_subbeats_grid.jpg`, `640×360`/`360×640` tiles; redundant `teasers_grid` omitted by default), plus `--changed-only --diff-grid` emitting **`polish_delta_grid.jpg` (~400 KB)** for Delta-Only R2 Visual Critic.
- **Deterministic Cloud Dispatch (`scripts/cloud_dispatch.py`):** Dispatches `render-episode.yml`, resolves exact `run_id` by `headSha`+timestamp, polls `/jobs` every `15s` up to `180s`. On `jobs: []` ghost-queue timeout, sends `/cancel` (+ `/force-cancel` fallback), records `cloud_queue_retry` span, re-dispatches (max 2 retries), watches to completion, and sweeps any orphaned artifacts on superseded runs.
- **CI Workflow Contract (`.github/workflows/render-episode.yml`):**
  - `concurrency: { group: render-${{ inputs.episode }}, cancel-in-progress: true }` auto-cancels superseded runs of the same episode.
  - Parallel `typecheck` job moved out of serial `bundle` (`-18s` critical path), gated into `master-16x9` & `master-teasers`.
  - `npm ci --no-audit --no-fund --prefer-offline`; `dpkg -s` guard + `--no-upgrade --no-install-recommends` on Chromium shared libs (`0.1s` fast path on `ubuntu-26.04`).
  - Cached static GPL `ffmpeg`+`ffprobe` (`actions/cache@v6` `~/.cache/bpe-ffmpeg-static`, self-verifying `acrossfade`/`alimiter`/`ebur128`/`tile`/`loudnorm`) with timeout-guarded (`Acquire::http::Timeout=15`) `--no-install-recommends` apt fallback (eliminates EP21's `4m18s` apt mirror stall!).
- **Concurrent Span Telemetry (`scripts/episode_timer.py` v2):** Supports append-only concurrent `spans` (`span-start`/`span-end` + importable `record_span()`), preserves `cloudQueueMinutes` + `cloudActiveMinutes` + `cloudRetryMinutes` separately (`0.0m` phantom gap!), tracks `reviewRounds: {gateA, scriptCritic, visualCritic}`, and closes `currentPhase = "completed"` on `finish`.
