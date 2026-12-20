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

### Step 1 — Micro-Beat Curiosity Script, Dramatic Breaths & Multi-Section 256kbps Audio (v8)
- Author **2–3 continuous TTS segments per chapter** (~14–18 Gemini TTS calls/episode via 8-key `scripts/gemini_tts_pool.py`, auto-fallback `edge-tts`), structured into **5–6 curiosity beats** via `[[BEAT:role]]` markers (*Paradox → Naive Fail → Mechanism Sim → Human Analogy → Stakes → Bridge*) plus optional `[[PAUSE:0.8]]` dramatic breaths before key reveals.
- `gemini_tts_pool.py` strips markers, aligns words, and emits both `beats[]` AND clause-snapped `subBeats[]` (`3.5–5.0s`) into `src/data/<ep>_timeline.json`. Score with v8 multi-section `build_chapter_ambient_bgm(..., beat_boundaries_sec=...)` (intro → build → pre-climax breath → surge → outro), encode to `256kbps` `.mp3` in `public/audio/<ep>/`, and schedule 4s micro-SFX via `computeMicroSfxFrames()` (`micro_tick`, `micro_pop`, `paper_snap`, `metal_clank`, `sub_drop`, `short_riser`).

### Step 2 — 100% Free Full-HD B-Roll (`maxClipMB`) & Pre-Graded Assets
1. **Free Video B-Roll (`scripts/broll_fetcher.py`):** Non-interactive 2-step CLI using active `PIXABAY_API_KEY` (+ optional `PEXELS_API_KEY`) and zero-key PD APIs (**NASA**, **Wikimedia Commons CC0/PD**, **Internet Archive** — NEVER Unsplash for video):
   - `--mode search --episode <ep> --queries ...` → contact sheet & metadata in `out/broll_candidates/<ep>/`.
   - `--mode trim --episode <ep> --selections <json> --seamless-loop --max-clip-mb 6.5` → trims `8–12` true Full-HD/4K clips (`3–5s`, muted `-an`, `30fps CFR`, `CRF 18`, `<= 45 MB/ep`, `0 strobeFlashes`, `--crop-x` vertical focal framing + auto `vertical_crop_qa.jpg` + incremental `--only-clip`) into `public/media/<ep>/broll_*.mp4` + `broll_manifest.json`.
2. **Photoreal Plates & Cutouts:** Generate crisp `1920×1080` plates & `#00FF00` subjects (including visual metaphor objects!), extract zero-halo RGBA PNGs (`scripts/prep_v3_cutouts.py`), pre-bake grades & `*_blur.jpg` variants, cap each cutout to `<= 2` uses/episode, and pair `DepthLayeredHero` ONLY with `empty_*` plates.

### Step 3 — Remotion v8 Visual-First Cinema, Sub-Shots & Anti-PPT Diversity (`src/components/v6/` + `v8/`)
- **Word-Synced Sub-Shot Velocity (`src/lib/autoBeatTimeline.ts`):** Use `computeTransitionDurations()` for beats AND `computeSubShots()` / `findWordFrame()` so visuals shift every **3–5s** in 16:9 (`2.5–3.8s` in 9:16) — NEVER freeze on one layout for `15–20s`.
- **v8 Visual-First Components (Re-exported from `src/components/v6` & `src/components/v8`):**
  - `BrollMontageReel`: sequences 2–4 distinct HD clips/plates (`3–5s` each) inside one beat (kills 4s loop fatigue).
  - `KineticPhraseSlam`: 1 bold metric or 2–5 punchy words synced to `findWordFrame()` — **ZERO 3-line prose paragraphs**! Use `CinemaMediaPlate` `leftScrim` over bright daytime footage.
  - `GuidedCameraTour`: flies macro zoom (`1.04× → 1.55×`) across 3–4 hardware stops on one cutaway plate (replaces repetitive full-frame workbenches).
  - `VisualMetaphorStage`: animates physical analogies & real-world scale comparisons visually (show, don't tell!).
  - `AnnotatedCutawayOverlay`: overlays live `MechanismSimKit` physics vectors directly onto full-bleed photoreal hardware (zero rigid SCADA boxes/HUD clutter).
- **Anti-Template Diversity & Grounded Craft:** Mix `>= 4` distinct zero-blur `v6Transitions`/chapter, ship `>= 2` custom animated physics sims (`MechanismSimKit`), cap `WorkbenchDissection` & `DepthLayeredHero` to **2–3×/episode** each (varying chapter structure!), omit `CinemaMinimalHud` on story/montage beats, and commit `src/episodes/<ep>/entry.ts` + wire `<EpXXCompositions />` into `src/Root.tsx`.

### Step 4 — Theme-First Bespoke Thumbnail & `>= 90/100` Flagship Critic Gate
- Lock `1280×720` thumbnails strictly to **Blueprint Navy (`#0E2A4D`) + Pitch Black (`#111318`) + Warm Cream (`#F2EDE4`)** with untouched theme-matched photography (never `np.pad` edge-pad), unified tight 2-tier bold lockup glued with `public/media/ep01_thumbs/navy_brush_ribbon.png`, max 1 engineering visual cue, and verified `140×44px` bottom-right pill clearance on a `320px` mobile preview.
- Run single-episode flagship orchestrator `workflows/produce_episode.py` (**Adversarial Art Director Critic Gate `>= 90/100`** with up to 2 polish rounds + mandatory `N-1` lesson inheritance check) inspecting beat still grids + thumbnail via `read_file` BEFORE dispatching cloud render.

### Step 5 — Encrypted Unlimited Cloud Render, VPS Parking Relay & Local Auto-Sync (v7.4)
- **Public-Repo Preflight & Private Brain:** Run `node scripts/preflight-public-repo.js` (0 leaks) before every push. Private operational state (`runbook/cycle.md`, `state/lock.json` Smart Queue Cap, `state/pending_runs.json`, `episodes/EpXX_Metadata.json`) lives exclusively in gitignored `studio-brain/` (`syntheticae/blueprint-earth-brain`).
- **GitHub Actions (`syntheticae/blueprint-earth` `.github/workflows/render-episode.yml`):**
  - Top-level `permissions: contents: read`, `preflight-public-repo.js` gate, sparse-checkout, Chromium cache, `--gl=swangle --concurrency=2`, and parallel `master-16x9` + `master-teasers` via `scripts/master_v5_singlepass.py --x264-preset faster` (`-14 LUFS`, `<= -1.0 dBTP`, `bt709`).
  - Encrypts all mastered MP4s with streaming **`AES-256-GCM`** (`scripts/artifact-crypto.js` + `secrets.ARTIFACT_PASSPHRASE`, `retention-days: 1`), splits lightweight `blueprint-<ep>-proof-*` (`*_qa_sheet.png` + `manifest_*.json`) from `blueprint-<ep>-final-*` (`*.mp4.enc`), and deletes raw chunks via `cleanup-chunks`.
- **Remote QA (`--proof-only --keep-cloud`) & VPS Relay:** Remote Neon XHigh sessions pull ONLY `proof-*` (`scripts/pull_cloud_artifacts.py --proof-only --keep-cloud`), inspect `4×3` QA sheets, log the **4-Pillar Self-Critique** into [references/evolution-log.md](./references/evolution-log.md) + `data/episode_registry.json` + Engram (`project: "facebook"`), and set `qaApproved: true` in `studio-brain/state/pending_runs.json`. The 15-min VPS `flock` relay decrypts & parks MP4s into `/home/ubuntu/blueprint-staging/` and wipes GitHub artifacts (`remaining_artifacts = 0`). On laptop, run `BlueprintEarth_Sync.bat` (`scripts/sync-to-laptop.js --clean-vps`) for resumable `.part` transfer, SHA-256 + `ffprobe` verification, and idempotent `$BLUEPRINT_SHEET_ID` sync.
