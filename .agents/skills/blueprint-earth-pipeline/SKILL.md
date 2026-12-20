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

### Step 1 — Micro-Beat Curiosity Script & Compact 256kbps Audio
- Author **2–3 continuous TTS segments per chapter** (smooth human voice cadence, ~14–18 Gemini TTS calls/episode via 8-key `scripts/gemini_tts_pool.py`, auto-fallback `edge-tts`), structured internally into **5–6 curiosity micro-beats** using `[[BEAT:role]]` markers (*Paradox → Naive Fail → Mechanism Sim → Human Analogy → Stakes → Bridge*).
- `scripts/gemini_tts_pool.py` strips `[[BEAT:...]]` before TTS, aligns beat boundaries (via `GEMINI_TRANSCRIBE_MODEL` with deterministic weighted fallback), and emits `beats[]` into `src/data/<ep>_timeline.json`.
- Encode narration & continuous ambient BGM (running to exact chapter end frame for `0 dropouts`) to `256kbps` `.mp3` in `public/audio/<ep>/` (`~14 MB/ep`); keep raw `.wav` only in ignored `out/`.

### Step 2 — 100% Free Autonomous Moving B-Roll & Pre-Graded Assets
1. **Free Video B-Roll (`scripts/broll_fetcher.py`):** Non-interactive 2-step CLI using active `PIXABAY_API_KEY` (+ optional `PEXELS_API_KEY`) and zero-key Public Domain APIs (**NASA**, **Wikimedia Commons CC0/PD**, **Internet Archive** — NEVER Unsplash for video):
   - `--mode search --episode <ep> --queries ...` → candidate contact sheet & metadata in `out/broll_candidates/<ep>/`.
   - `--mode trim --episode <ep> --selections <json>` → trims `4–6` clips (`3–6s`, muted `-an`, `30fps CFR`, `H.264 yuv420p CRF 23`, pre-baked contrast/desat LUT, total `<= 18 MB/ep`) into `public/media/<ep>/broll_*.mp4` + `public/media/<ep>/broll_manifest.json`. Set `"seamlessLoop": true` (or pass `--seamless-loop`) on any atmospheric clip held over >6s beats for 0.5s crossfade-wrapped zero-seam looping (`0` flash warnings).
2. **Photoreal Plates & Cutouts:** Generate still plates & `#00FF00` chroma-green subjects via `image-generator`, extract spill-suppressed RGBA PNGs (`scripts/prep_v3_cutouts.py`), pre-bake color grades & `*_blur.jpg` variants (zero runtime CSS `filter:`), cap each cutout to `1–2` uses/episode, and pair `DepthLayeredHero` ONLY with empty environmental plates.

### Step 3 — Remotion v6 Spatial Motion, Simulators & Auto-Timing (`src/components/v6/`)
- **Zero-Math Timing:** Always pass `ch.beats` to `computeTransitionDurations(ch.beats, transitionFrames, ch.durationFrames)` from `src/lib/autoBeatTimeline.ts`.
- **2-Tier Pacing:** `<TransitionSeries>` transitions at narrative beat boundaries (`10–18s`) while `ContinuousCameraStage` keyframes, `MechanismSimKit` step animations, or moving `CinemaMediaPlate` (`videoSrc`) keep visual stimuli changing every **3–5s**.
- **Required Craft Components:**
  - `OpeningArchetypes.tsx`: 5 non-cream cold opens (mandatory moving B-roll on Frame 0 teasers & 0–5s `Ch01`).
  - `v6Transitions.tsx`: 6 zero-blur GPU-fast transitions (`matchCutZoom`, `shutterIrisWipe`, `architecturalSplitPush`, `hardBeatFlashCut`, `blueprintFoldReveal`, `directionalMaskSweep`) — mix `>= 4` distinct transitions/chapter (plus rhythmic hard cuts synced to `public/audio/sfx/`).
  - `ContinuousCameraStage.tsx`: 2.5× viewport unified camera stage (`cinematic-camera` pattern) + optional `remotion-bits` `Scene3D`.
  - `GroundedCutout.tsx`: Directional contact shadow plane + environmental light-wrap + optional articulated `movingParts[]` (with `CssPaperJitter` — NEVER CPU SVG `PaperWobble`).
  - `MechanismSimKit.tsx`: `FlowStream`, `ForceVectorOverlay`, `ScaleComparator`, `StepMechanismStage` — build **`>= 2` custom animated physics simulators per episode**!
- **Chapter Weight Balance:** Max 1 heavy composited beat (`MapLibre` mount-once with `failIfMajorPerformanceCaveat: false` OR complex multi-mask simulator) per chapter so cloud runners finish evenly in `~12–16m`.
- **Episode Bundle Entry:** Commit `src/episodes/<ep>/entry.ts` calling `registerRoot` with `<EpXXCompositions />` AND wire `<EpXXCompositions />` into `src/Root.tsx` so CI sparse-checkout bundles only the target episode.

### Step 4 — Theme-First Bespoke Thumbnail & `>= 90/100` Flagship Critic Gate
- Lock `1280×720` thumbnails strictly to **Blueprint Navy (`#0E2A4D`) + Pitch Black (`#111318`) + Warm Cream (`#F2EDE4`)** with untouched theme-matched photography (never `np.pad` edge-pad), unified tight 2-tier bold lockup glued with `public/media/ep01_thumbs/navy_brush_ribbon.png`, max 1 engineering visual cue, and verified `140×44px` bottom-right pill clearance on a `320px` mobile preview.
- Run single-episode flagship orchestrator `workflows/produce_episode.py` (**Adversarial Art Director Critic Gate `>= 90/100`** with up to 2 polish rounds + mandatory `N-1` lesson inheritance check) inspecting beat still grids + thumbnail via `read_file` BEFORE dispatching cloud render.

### Step 5 — Encrypted Unlimited Cloud Render, VPS Parking Relay & Local Auto-Sync (v7.4)
- **Public-Repo Preflight & Private Brain:** Run `node scripts/preflight-public-repo.js` (0 leaks) before every push. Private operational state (`runbook/cycle.md`, `state/lock.json` Smart Queue Cap, `state/pending_runs.json`, `episodes/EpXX_Metadata.json`) lives exclusively in gitignored `studio-brain/` (`syntheticae/blueprint-earth-brain`).
- **GitHub Actions (`syntheticae/blueprint-earth` `.github/workflows/render-episode.yml`):**
  - Top-level `permissions: contents: read`, `preflight-public-repo.js` gate, sparse-checkout, Chromium cache, `--gl=swangle --concurrency=2`, and parallel `master-16x9` + `master-teasers` via `scripts/master_v5_singlepass.py --x264-preset faster` (`-14 LUFS`, `<= -1.0 dBTP`, `bt709`).
  - Encrypts all mastered MP4s with streaming **`AES-256-GCM`** (`scripts/artifact-crypto.js` + `secrets.ARTIFACT_PASSPHRASE`, `retention-days: 1`), splits lightweight `blueprint-<ep>-proof-*` (`*_qa_sheet.png` + `manifest_*.json`) from `blueprint-<ep>-final-*` (`*.mp4.enc`), and deletes raw chunks via `cleanup-chunks`.
- **Remote QA (`--proof-only --keep-cloud`) & VPS Relay:** Remote Neon XHigh sessions pull ONLY `proof-*` (`scripts/pull_cloud_artifacts.py --proof-only --keep-cloud`), inspect `4×3` QA sheets, log the **4-Pillar Self-Critique** into [references/evolution-log.md](./references/evolution-log.md) + `data/episode_registry.json` + Engram (`project: "facebook"`), and set `qaApproved: true` in `studio-brain/state/pending_runs.json`. The 15-min VPS `flock` relay decrypts & parks MP4s into `/home/ubuntu/blueprint-staging/` and wipes GitHub artifacts (`remaining_artifacts = 0`). On laptop, run `BlueprintEarth_Sync.bat` (`scripts/sync-to-laptop.js --clean-vps`) for resumable `.part` transfer, SHA-256 + `ffprobe` verification, and idempotent `$BLUEPRINT_SHEET_ID` sync.
