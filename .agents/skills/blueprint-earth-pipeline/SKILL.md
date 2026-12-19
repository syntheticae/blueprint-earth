---
name: blueprint-earth-pipeline
description: Production playbook for Blueprint Earth v6 Hybrid Cinema — global English 16:9 documentaries (8–14 min) & native 9:16 Reels/Shorts teasers combining 100% free commercial video B-roll (Pixabay + NASA/Wikimedia/Internet Archive), spatial motion graphics, animated physics simulators, grounded cutouts, zero-blur transitions, auto-synced micro-beat timing, live market topic scouting, and sparse-checkout parallel cloud rendering.
---

# Blueprint Earth — Production Playbook (v6 Hybrid Cinema)

> Historical Ep01–Ep03 inventory, local Ryzen benchmarks, and Continuous Evolution Log (v1–v5.1) are archived in [references/evolution-log.md](./references/evolution-log.md).

## 1. Brand Identity, Environment & Isolation Rules
- **Workspace:** `D:\Project\Facebook\BlueprintEarth` (NEVER touch `HarusnyaHorror/`, `Paijo/`, their rules/skills, or their Google Sheet tabs).
- **Niche & Benchmark:** Global English *Extreme Engineering, Hidden Systems & Impossible Places* (`Neo × Real Engineering × Vox × Johnny Harris × Fern`).
- **Windows Python Path:** Always invoke `C:\Users\afa\AppData\Local\Python\bin\python.exe` (never bare `python`/`python3`, which hit the Microsoft Store stub).
- **Secrets Hygiene:** All API keys (`GEMINI_API_KEYS`, `PIXABAY_API_KEY`, optional `PEXELS_API_KEY`) live ONLY in untracked `.env`. Never log, echo, or commit keys, `out/`, or `Final/*.mp4`.
- **Official Brand Kit (`Final/Brand/`):** `BlueprintEarth_Logo_1x1.png` (`#0E2A4D`), `BlueprintEarth_Banner_YouTube_2560x1440.png`, `BlueprintEarth_Banner_Facebook_1640x624.png`, `BlueprintEarth_Watermark_150x150.png`.
- **Official Production Hub Spreadsheet (Dedicated):** `https://docs.google.com/spreadsheets/d/1KjYLpFgZC2-Gu3WH6NDDvBqgRzG2281wWWJtjrCSq-M/edit` (`Blueprint Earth — Production Hub`; tabs: `Dashboard`, `Content Library`, `Topic Pipeline`). Always append new episode Masters & Teasers into `'Content Library'` (`A:M`, preserving 3-row episode cluster styling) and keep `'Topic Pipeline'` synced.

## 2. v6 Hybrid Cinema End-to-End Pipeline

### Step 0 — Live Market Topic Intelligence & Opening Rotation
1. Run `C:\Users\afa\AppData\Local\Python\bin\python.exe scripts/topic_scout_v2.py --out out/topic_queue.json` (also running via cron on `blueprint-vps:/srv/blueprint-earth-worker/topic_scout.py`).
2. Pulls zero-key YouTube benchmark channel outlier velocity + Google Trends RSS + Reddit (`r/engineering`, `r/megaprojects`, `r/energy`, `r/InfrastructurePorn`), deduplicated against canonical `data/episode_registry.json`.
3. Pick Top 2–3 ranked candidates and assign each a distinct `openingArchetype` from `data/episode_registry.json` (`LiveFootageKineticSlam`, `MacroPortalZoom`, `TelemetryCountdownHook`, `SplitCompareReveal`, `BlueprintUnfoldStage`) — NEVER repeat consecutively and NEVER open teasers (Frame 0) or `Ch01` (first 25s) on cream newsprint.

### Step 1 — Micro-Beat Curiosity Script & Compact 256kbps Audio
- Author **2–3 continuous TTS segments per chapter** (smooth human voice cadence, ~14–18 Gemini TTS calls/episode via 8-key `scripts/gemini_tts_pool.py`, auto-fallback `edge-tts`), structured internally into **5–6 curiosity micro-beats** using `[[BEAT:role]]` markers (*Paradox → Naive Fail → Mechanism Sim → Human Analogy → Stakes → Bridge*).
- `scripts/gemini_tts_pool.py` strips `[[BEAT:...]]` before TTS, aligns beat boundaries (via `GEMINI_TRANSCRIBE_MODEL` with deterministic weighted fallback), and emits `beats[]` into `src/data/<ep>_timeline.json`.
- Encode narration & continuous ambient BGM (running to exact chapter end frame for `0 dropouts`) to `256kbps` `.mp3` in `public/audio/<ep>/` (`~14 MB/ep`); keep raw `.wav` only in ignored `out/`.

### Step 2 — 100% Free Autonomous Moving B-Roll & Pre-Graded Assets
1. **Free Video B-Roll (`scripts/broll_fetcher.py`):** Non-interactive 2-step CLI using active `PIXABAY_API_KEY` (+ optional `PEXELS_API_KEY`) and zero-key Public Domain APIs (**NASA**, **Wikimedia Commons CC0/PD**, **Internet Archive** — NEVER Unsplash for video):
   - `--mode search --episode <ep> --queries ...` → candidate contact sheet & metadata in `out/broll_candidates/<ep>/`.
   - `--mode trim --episode <ep> --selections <json>` → trims `4–6` clips (`3–6s`, muted `-an`, `30fps CFR`, `H.264 yuv420p CRF 23`, pre-baked contrast/desat LUT, total `<= 18 MB/ep`) into `public/media/<ep>/broll_*.mp4` + `public/media/<ep>/broll_manifest.json`.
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

### Step 4 — Theme-First Bespoke Thumbnail & Pre-Render QA Gate
- Lock `1280×720` thumbnails strictly to **Blueprint Navy (`#0E2A4D`) + Pitch Black (`#111318`) + Warm Cream (`#F2EDE4`)** with untouched theme-matched photography (never `np.pad` edge-pad), unified tight 2-tier bold lockup glued with `public/media/ep01_thumbs/navy_brush_ribbon.png`, max 1 engineering visual cue, and verified `140×44px` bottom-right pill clearance on a `320px` mobile preview.
- Run `workflows/produce_batch.py` (**Adversarial Art Director Critic Gate `>= 85/100`**) inspecting beat still grids + thumbnail via `read_file` BEFORE dispatching cloud renders.

### Step 5 — Sparse-Checkout Cloud Render, Parallel Mastering & Post-Video Critique
- **GitHub Actions (`syntheticae/blueprint-earth` `.github/workflows/render-episode.yml`):**
  - Uses per-episode `sparse-checkout` (only target `public/media/<ep>/`, `public/audio/<ep>/`, shared `sfx/`, `film_grain_256.png`, `navy_brush_ribbon.png`, `src/`, `scripts/`) + Chromium binary cache (`actions/cache@v4`) + `--gl=swangle --concurrency=2`.
  - Runs **`master-16x9` and `master-teasers` in parallel** via `scripts/master_v5_singlepass.py --x264-preset faster` (`concat=n=N:v=1:a=1`, `-fps_mode cfr`, `setparams=bt709`, 2-pass loudnorm `TP=-2.0`, `alimiter=0.79`, target `-14 LUFS`, `<= -1.0 dBTP`).
- **Artifact Pull & Broadcast QA:** Download both parallel artifacts via 12-stream `scripts/pull_cloud_artifacts.py --run-id <id> --episode <ep> --out out/cloud_<ep>` (or VPS `pull_and_sync.py`), verify `ffmpeg-skill/scripts/check.py --content` (`0 failed`, `0 flashes`, `0 timing gaps`, `0 dropouts`), visually inspect `4×3` QA contact sheets, update Google Sheet `Blueprint Earth` tab + `data/episode_registry.json`, and log the mandatory **4-Pillar Self-Critique** into [references/evolution-log.md](./references/evolution-log.md) + Engram (`project: "facebook"`).
