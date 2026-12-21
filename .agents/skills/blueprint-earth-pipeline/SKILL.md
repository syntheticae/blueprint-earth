---
name: blueprint-earth-pipeline
description: Production playbook for Blueprint Earth v7 Single-Episode Flagship Craft — global English 16:9 documentaries (9–12 min) & native 9:16 Reels/Shorts teasers combining Pre-Flight Lesson Inheritance, 100% free seamless-loop commercial video B-roll (Pixabay + NASA/Wikimedia/Internet Archive), spatial motion graphics, custom animated physics simulators, grounded cutouts, zero-blur transitions, auto-synced micro-beat timing, live viral topic scouting, >=90/100 Critic Gate, and unlimited public-repo sparse-checkout cloud rendering.
---

# Blueprint Earth — Production Playbook (v7 Single-Episode Flagship Craft)

> Historical Ep01–Ep05 inventory, local/cloud benchmarks, and Continuous Evolution Log are archived in [references/evolution-log.md](./references/evolution-log.md).

## 1. Brand Identity, Environment & Public-Repo Hygiene Rules
- **Workspace:** Dedicated Blueprint Earth repository only (never modify unrelated local workspaces or spreadsheets).
- **Niche & Benchmark:** Global English *Extreme Engineering, Hidden Systems & Impossible Places* (`Neo × Real Engineering × Vox × Johnny Harris × Fern`).
- **Windows Python Path:** Always invoke `C:\Users\afa\AppData\Local\Python\bin\python.exe` (never bare `python`/`python3`, which hit the Microsoft Store stub).
- **Public-Repo Secrets Hygiene:** Because `syntheticae/blueprint-earth` is **Public** (unlimited GitHub Actions minutes), ALL secrets and private config (`GEMINI_API_KEYS`, `PIXABAY_API_KEY`, `BLUEPRINT_SHEET_ID`, optional `PEXELS_API_KEY`, `BLUEPRINT_SCOUT_DIR`) live ONLY in untracked `.env`. Never commit keys, private spreadsheet URLs, VPS hostnames/IPs, `out/`, or `Final/*.mp4`.
- **Official Brand Kit (`Final/Brand/`):** `BlueprintEarth_Logo_1x1.png` (`#0E2A4D`), `BlueprintEarth_Banner_YouTube_2560x1440.png`, `BlueprintEarth_Banner_Facebook_1640x624.png`, `BlueprintEarth_Watermark_150x150.png`.
- **Official Production Hub Spreadsheet:** Read the spreadsheet ID from untracked `.env` (`BLUEPRINT_SHEET_ID`, tabs: `Dashboard`, `Content Library`, `Topic Pipeline`). Always append new episode Masters & Teasers into `'Content Library'` (`A:M`, 3-row episode cluster format) and update `'Topic Pipeline'`.

## 2. v7 Single-Episode Flagship Craft Pipeline (1 Episode at a Time)

### Step 0 — Pre-Flight Lesson Inheritance, Quota Check & Viral Topic Pick
1. **Inherit Prior Lessons First (MANDATORY):** Read the latest row in [references/evolution-log.md](./references/evolution-log.md) and `data/episode_registry.json`. Commit to fixing **100% of logged defects from Episode `N-1`** plus shipping **>= 1 brand-new elevated visual/physics/motion upgrade** in Episode `N`.
2. **Check Gemini TTS Quota:** Run `C:\Users\afa\AppData\Local\Python\bin\python.exe scripts/gemini_tts_pool.py --quota` to confirm remaining daily quota across the 8-key pool (15 calls/episode; resets daily at `15:00 WIB` / Midnight PT).
3. **Live Viral Topic Pick:** Run `C:\Users\afa\AppData\Local\Python\bin\python.exe scripts/topic_scout_v2.py --out out/topic_queue.json`, pick **1 high-velocity viral topic**, and assign the next non-repeating `openingArchetype` from `data/episode_registry.json` (`LiveFootageKineticSlam`, `MacroPortalZoom`, `TelemetryCountdownHook`, `SplitCompareReveal`, `BlueprintUnfoldStage`). Never repeat consecutively and never open teasers (Frame 0) or `Ch01` (first 25s) on cream newsprint.

### Step 1 — Micro-Beat Script, Acoustic Forced Alignment & Multi-Section 256kbps Audio (v8.2)
- Author **2–3 continuous TTS segments per chapter** (~14–16 Gemini TTS calls/episode via 8-key `scripts/gemini_tts_pool.py`, auto-fallback `edge-tts`), structured via `[[BEAT:role]]` markers (*Paradox → Naive Fail → Mechanism Sim → Human Analogy → Stakes → Bridge*) plus optional `[[PAUSE:0.8]]` dramatic breaths.
- `gemini_tts_pool.py` runs **`align_words_acoustic()`** (`faster-whisper` `base.en` mapped 1:1 onto verbatim script tokens at `±40ms` precision → pure-NumPy RMS VAD fallback; never blind character-weighted drift!), logs `alignmentEngine` & `maxInternalSilenceSec` (`<= 1.3s`), emits `beats[]` + clause-snapped `subBeats[]` into `src/data/<ep>_timeline.json`, scores with v8 multi-section `build_chapter_ambient_bgm(..., beat_boundaries_sec=...)`, encodes `256kbps` `.mp3`, and schedules micro-SFX via `computeMicroSfxFrames()`.

### Step 2 — 100% Free Full-HD Daylight B-Roll (`--grade balanced`) & Pre-Graded Assets
1. **Free Video B-Roll (`scripts/broll_fetcher.py`):** Non-interactive 2-step CLI using active `PIXABAY_API_KEY` (+ optional `PEXELS_API_KEY`) and zero-key PD APIs (**NASA**, **Wikimedia Commons CC0/PD**, **Internet Archive** — NEVER Unsplash for video):
   - `--mode search --episode <ep> --queries ...` → contact sheet & metadata in `out/broll_candidates/<ep>/`.
   - `--mode trim --episode <ep> --selections <json> --seamless-loop --grade balanced --max-clip-mb 4.5` → trims `8–12` true Full-HD/4K clips (`3–4.5s`, muted `-an`, `30fps CFR`, native `CRF 18`, vivid `saturation=0.90–0.96`, `<= 45 MB/ep`, `0 strobeFlashes`, `--crop-x` + `vertical_crop_qa.jpg` + `--only-clip`, logging `meanLuma`) into `public/media/<ep>/broll_*.mp4` + `broll_manifest.json`.
2. **Bright Photoreal Plates & Cutouts:** Generate crisp `1920×1080` daylight/studio plates & `#00FF00` subjects, extract zero-halo RGBA PNGs (`scripts/prep_v3_cutouts.py`), cap cutouts to `<= 2` uses/ep, and pair `DepthLayeredHero` ONLY with `empty_*` plates.

### Step 3 — Remotion v8.2 Daylight Multi-Angle Cinema & `< 7.5s` Velocity (`src/components/v6/` + `v8/`)
- **Hard `< 7.5s` Single-Shot Ceiling (`src/lib/autoBeatTimeline.ts`):** Combine `computeTransitionDurations()`, `computeSubShots()`, and `findWordFrame()` so EVERY visual framing/angle changes every **`3.5–6.0s`** in 16:9 (`2.2–3.8s` in 9:16) — **ZERO** static single-shot holds `> 7.5s` (`5.0s` vertical)! Pair with zero-lag, sentence-chunked `DocumentarySubtitles`.
- **v8.2 Daylight-Balanced Editing Kit (`src/components/v8/` & `v6/`):**
  - `MultiAngleShotDirector`: interleaves heterogeneous word-synced shots (`B-roll` ↔ `SplitScreenEvidence` ↔ `Simulator Phase` ↔ `KineticMatchCutCard` ↔ `GuidedCameraTour`) inside any beat so no shot exceeds `7.5s`.
  - `SplitScreenEvidence`: Vox/Johnny-Harris dual-panel split pairing bright 4K footage beside live physics schematics/specimens, shifting spotlight cleanly every `3.5–5s`.
  - `KineticMatchCutCard`: `1.8–2.5s` high-impact Blueprint Navy or mid-episode Warm Cream (`#F2EDE4`) typographic reset cards snapping straight into bright 4K footage.
  - `BrollMontageReel` (supports explicit `startFrames[]`), `KineticPhraseSlam`, `GuidedCameraTour`, 2-phase `VisualMetaphorStage` (`phase2Frame` camera punch), `AnnotatedCutawayOverlay` (localized slate-navy glass backdrop over bright plates — never whole-screen mud!), and `DepthLayeredHero` (`vertical` axis symmetry + `lightingMode="daylight"|"balanced"`).
- **Anti-Template Craft:** Mix `>= 4` distinct zero-blur transitions/chapter from 8 GPU `v6Transitions` (`+ whipPanSlide`, `+ splitShutterReveal`), `>= 2` custom physics sims (`MechanismSimKit`), cap `WorkbenchDissection` (`2×`) & `DepthLayeredHero` (`2–3×`, `<= 6.5s` each), omit `CinemaMinimalHud` on story/montage beats, and wire `src/episodes/<ep>/entry.ts` + `src/Root.tsx`.

### Step 4 — Theme-First Thumbnail, Automated `audit_v82_pacing.py` & `>= 90/100` Critic Gate
- Lock `1280×720` thumbnails to **Blueprint Navy (`#0E2A4D`) + Pitch Black (`#111318`) + Warm Cream (`#F2EDE4`)** with untouched theme-matched photography, tight 2-tier lockup glued with `navy_brush_ribbon.png`, max 1 engineering cue, and `320px` bottom-right pill clearance.
- Run **`python3 scripts/audit_v82_pacing.py --episode <ep>`** (`alignmentEngine != "weighted"`, `0` visual holds `> 7.5s`, `0` dead air `> 1.3s`, still `mean luma >= 65`), inspect beat grids + thumbnail via `read_file`, then pass fresh-context **Adversarial Art Director Critic Gate `>= 90/100`** BEFORE cloud render.

### Step 5 — Encrypted Unlimited Cloud Render, VPS Parking Relay & Local Auto-Sync (v7.4)
- **Public-Repo Preflight & Private Brain:** Run `node scripts/preflight-public-repo.js` (0 leaks) before every push. Private operational state (`runbook/cycle.md`, `state/lock.json` Smart Queue Cap, `state/pending_runs.json`, `episodes/EpXX_Metadata.json`) lives exclusively in gitignored `studio-brain/` (`syntheticae/blueprint-earth-brain`).
- **GitHub Actions (`syntheticae/blueprint-earth` `.github/workflows/render-episode.yml`):**
  - Top-level `permissions: contents: read`, `preflight-public-repo.js` gate, sparse-checkout, Chromium cache, `--gl=swangle --concurrency=2`, and parallel `master-16x9` + `master-teasers` via `scripts/master_v5_singlepass.py --x264-preset faster` (`-14 LUFS`, `<= -1.0 dBTP`, `bt709`).
  - Encrypts all mastered MP4s with streaming **`AES-256-GCM`** (`scripts/artifact-crypto.js` + `secrets.ARTIFACT_PASSPHRASE`, `retention-days: 1`), splits lightweight `blueprint-<ep>-proof-*` (`*_qa_sheet.png` + `manifest_*.json`) from `blueprint-<ep>-final-*` (`*.mp4.enc`), and deletes raw chunks via `cleanup-chunks`.
- **Remote QA (`--proof-only --keep-cloud`) & VPS Relay:** Remote Neon XHigh sessions pull ONLY `proof-*` (`scripts/pull_cloud_artifacts.py --proof-only --keep-cloud`), inspect `4×3` QA sheets, log the **4-Pillar Self-Critique** into [references/evolution-log.md](./references/evolution-log.md) + `data/episode_registry.json` + Engram (`project: "facebook"`), and set `qaApproved: true` in `studio-brain/state/pending_runs.json`. The 15-min VPS `flock` relay decrypts & parks MP4s into `/home/ubuntu/blueprint-staging/` and wipes GitHub artifacts (`remaining_artifacts = 0`). On laptop, run `BlueprintEarth_Sync.bat` (`scripts/sync-to-laptop.js --clean-vps`) for resumable `.part` transfer, SHA-256 + `ffprobe` verification, and idempotent `$BLUEPRINT_SHEET_ID` sync.
