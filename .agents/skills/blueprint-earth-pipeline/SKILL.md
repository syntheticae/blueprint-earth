---
name: blueprint-earth-pipeline
description: Production playbook for Blueprint Earth v9.2 Flagship Cinema Craft — global English 16:9 documentaries (9.5–11 min, clean frame + EN/ID .srt) & 3-vertical funnel (1 Teaser + 2 Standalone Shorts) with mandatory productionTiming telemetry, Pre-TTS & Pre-Still static gates, parallel Full-HD B-roll, single-pass Drei 3D CAD, post-mastered breathing audio (LRA >= 4.0 LU), >=90/100 Critic Gate, and fast encrypted cloud rendering.
---

# Blueprint Earth — Production Playbook (v9.2 Flagship Cinema Craft)

> Historical Ep01–Ep15 inventory, timing benchmarks, and Continuous Evolution Log live in [references/evolution-log.md](./references/evolution-log.md).
> Detailed v9/v9.2 component APIs, 3D `--gl=swangle` guardrails, thumbnail archetypes, Pre-Still static checks, and `productionTiming` schema live in [references/v9-cinema-standards.md](./references/v9-cinema-standards.md).

## 1. Brand Identity, Environment & Public-Repo Hygiene Rules
- **Workspace:** Dedicated Blueprint Earth repository only (never modify unrelated local workspaces or spreadsheets).
- **Niche & Benchmark:** Global English *Extreme Engineering, Hidden Systems & Impossible Places* (`Veritasium × Fern × Neo × Real Engineering × Physik`).
- **Python Path:** On Windows laptop invoke `C:\Users\afa\AppData\Local\Python\bin\python.exe`; in Remote Linux containers run `bash scripts/bootstrap_remote_env.sh` once and use `python3`.
- **Public-Repo Secrets Hygiene:** Because `syntheticae/blueprint-earth` is **Public** (unlimited GitHub Actions minutes), ALL secrets (`GEMINI_API_KEYS`, `PIXABAY_API_KEY`, `BLUEPRINT_SHEET_ID`, optional `PEXELS_API_KEY`/`FREESOUND_API_KEY`, `BLUEPRINT_SCOUT_DIR`) stay ONLY in untracked `.env`. Never commit keys, spreadsheet URLs, VPS hostnames/IPs, `out/`, or `Final/**/*.mp4`.
- **Official Brand Kit (`Final/Brand/`):** `BlueprintEarth_Logo_1x1.png` (`#0E2A4D`), `BlueprintEarth_Banner_YouTube_2560x1440.png`, `BlueprintEarth_Banner_Facebook_1640x624.png`, `BlueprintEarth_Watermark_150x150.png`.
- **Official Production Hub Spreadsheet:** Read `BLUEPRINT_SHEET_ID` from `.env` (tabs: `Dashboard`, `Content Library`, `Topic Pipeline`). Append Masters & Verticals via `scripts/sync-sheet-episode.js` (auto-appends `productionTiming` summary in Master `Notes`).

## 2. v9.2 Flagship Cinema Pipeline (`Ep16+`, Target `<= 85 min` Cycle, `Round-1 Critic >= 95/100`)

### Step 0 — Bootstrap, Timer Start, Lesson Inheritance & Outlier Topic Pick
1. **Bootstrap & Start Production Timer:** Run `bash scripts/bootstrap_remote_env.sh` (idempotent; verifies committed `public/audio/cc0_bank/` ready for reuse) and **`python3 scripts/episode_timer.py start --episode <ep>`** immediately after claiming `activeSession`.
2. **Inherit Prior Lessons First:** Read the latest row in [references/evolution-log.md](./references/evolution-log.md) and `data/episode_registry.json` (including `productionTiming.topBottleneck`). Fix **100% of logged defects from Episode `N-1`** and ship **>= 1 measurable craft upgrade** in Episode `N`.
3. **Check Gemini TTS Quota:** `scripts/gemini_tts_pool.py --quota` (`15` calls/episode; resets `15:00 WIB`).
4. **Market-First Outlier Pick & Curiosity Packaging:** Run `scripts/topic_scout_v2.py --out out/topic_queue.json` (target **`<= 58` char concrete curiosity-gap titles**, **`<= 3`-word thumbnail**, **`0%` title–thumb overlap** verified via `.agents/skills/blueprint-earth-pipeline/scripts/title.py --title "..." --thumb "..."`; ban `— The Impossible ___ Physics` & `"— Launch Teaser"` on Shorts). Assign the next non-repeating `openingArchetype` (`LiveFootageKineticSlam`, `MacroPortalZoom`, `TelemetryCountdownHook`, `SplitCompareReveal`, `BlueprintUnfoldStage`). Never open verticals (Frame 0) or `Ch01` (first 25s) on cream newsprint.

### Step 1 — Pre-TTS Script Lint, Shared Audio Builder, Dual `.srt` & CC0 Reuse
- Mark phase: `episode_timer.py mark --episode <ep> --phase audio`.
- Author `out/<ep>_script.json` following [references/voice.md](./references/voice.md) (`12–18w` sentences, contractions `>= 60%`, `<= 6` em-dashes, concrete object before numbers): **~1,450–1,650 spoken words (`9m 30s–11m 00s`)**, **2 continuous TTS segments/chapter** (`12` calls) with `[[BEAT:role]]` markers + **`>= 6` dramatic reveal holds `[[PAUSE:1.8]]`–`[[PAUSE:2.2]]`** (so EBU R128's 3-sec window reaches mixed-master `LRA 4.0–5.2 LU`), plus **3 verticals (`3` calls -> `15` total)**: `1×` Launch Funnel Teaser (`32–42s`, standalone paradox hook, NO `"— Launch Teaser"` title suffix) + `2×` independent Standalone Explainer Shorts (`50–68s`, *NOT* Part 1/2, seamless loop, **0 dead-stop promo outro**). Score Ch01 opening sentence via `scripts/hookscore.py --hook "..."` and run selective `humanizer` Pass-2 (§1,2,3,4,6,8,12,15 only).
- **Zero-Waste Pre-TTS Lint -> Build:** Run `scripts/episode_audio_builder.py --spec out/<ep>_script.json --lint-only` (`0` errors & review Spoken-Ear warnings before spending quota!), then run without `--lint-only` to execute `gemini_tts_pool.py` + `faster-whisper` alignment (`src/data/<ep>_timeline.json`) + `sound_design_engine.py` reusing `public/audio/cc0_bank/` (only run `audio_cc0_fetcher.py` if new theme ambience is missing) + `scripts/srt_exporter.py` (`Final/Episode XX/EpXX_Master_16x9.en.srt` & `.id.srt`).

### Step 2 — Parallel Fail-Fast Full-HD B-Roll (`--workers 3`) & Photoreal Plates
1. Mark phase: `episode_timer.py mark --episode <ep> --phase broll`.
2. **Free Video B-Roll (`scripts/broll_fetcher.py`):** Approved `$0` sources ONLY (`PIXABAY_API_KEY`, optional `PEXELS_API_KEY`, NASA, Wikimedia Commons CC0/PD, Internet Archive; **NEVER Unsplash video**).
   - Search auto-rejects Pixabay `"ai generated"` / `"ai art"` tags.
   - Trim with **`--mode trim --workers 3 --seamless-loop --grade balanced --max-clip-mb 4.5`** (auto pre-trim `ffprobe` integrity/startSec clamp, `-maxrate 10M`, smooth CRF `18->20->22->24`, strict `--only-clip` isolation, auto `cropdetect`, `<= 45 MB/ep`, `0 strobeFlashes`, `vertical_crop_qa.jpg`).
3. **Plates & Cutouts:** Crisp `1920×1080` daylight plates (`quality >= 92`) + zero-halo `#00FF00` cutouts (`scripts/prep_v3_cutouts.py`, `<= 2` uses/cutout, `empty_*` bg for `DepthLayeredHero`).

### Step 3 — Daylight-First Remotion v9 Cinema Kit, Single-Pass 3D CAD & Clean 16:9
- Mark phase: `episode_timer.py mark --episode <ep> --phase tsx`.
- **Hard Pacing & Anti-Slideshow Caps (`src/lib/autoBeatTimeline.ts` + `MultiAngleShotDirector`):** `>= 7` visual cuts in `Ch01` `0–30s`; `< 7.5s` per-beat hold ceiling in 16:9 (`< 5.0s` in 9:16); `KineticMatchCutCard <= 2×` (16:9) & `0×` in Shorts `0–15s`; `KineticPhraseSlam <= 35%`; `broll_*.mp4` reuse `<= 2×`.
- **Mandatory v9 Diversity + Daylight-First Sims:** Combine `SpatialProgressAnchor`, `Blueprint3DFieldStage`/`Blueprint3DCutawayStage` (`<Edges />` + open-ended cutaway shells, `dpr={1}`, NO `ContactShadows`/bloom/HDRI), `StudioLightCanvas`/`VisualMultiplicationStage`, and `PrimarySourceProofCard`/`ScientificEvidenceOverlay`. Author custom `MechanismSimKit` sims on **Museum Paper (`#F4F1EA`/`#F7F6F2`) or bright Cyanotype (`#163C6B`)** on Pass 1 (avoid murky `#081222` first passes!).
- **Clean 16:9 & Audio Bed:** **ZERO burned-in subtitles on 16:9** (`mode="none"` or omitted); keep `karaoke9x16` strictly on 9:16. Mount `CinemaAudioBedV9` with `pauseWindowsSec` & sparse `>= 6s` SFX. Wire `src/episodes/<ep>/entry.ts` & `src/Root.tsx`.

### Step 4 — `< 2s` Pre-Still Static Gate, Fast Stills & `>= 90/100` Critic Gate
- Mark phase: `episode_timer.py mark --episode <ep> --phase stills_critic`.
- Build `1280×720` thumbnail via `BespokeThumbnailV2` (**`0–4` words max**, zero boxed stickers, rotating 3 archetypes, `320px` pill clear).
- **Mandatory Pre-Still Gate BEFORE rendering stills:** Run **`scripts/audit_v82_pacing.py --episode <ep> --v9 --pre-still`** (`< 2s`: auto-catches `>4`-word thumb, per-beat `>7.5s`/`>5.0s` holds, `<7` Ch01 30s cuts, dev-jargon/raw `_` subscript leaks, dark sim dominance, `<6` reveal pauses).
- Render stills & 320px mobile QA via **`scripts/render_episode_stills.py --episode <ep>`** (use `--reuse-bundle --only ...` for fast partial polish!), run `scripts/audit_v82_pacing.py --episode <ep> --v9 --check-audio`, inspect all sheets via `read_file`, then pass fresh-context **Adversarial Art Director Critic Gate `>= 90/100`** (target `>= 95/100` on Round 1!).

### Step 5 — Fast Encrypted Cloud Render, Post-Mastered Proof QA & Timing Persistence
- Pass `node scripts/preflight-public-repo.js` (`0 leaks`), push public repo, dispatch `render-episode.yml`, and mark `episode_timer.py mark --episode <ep> --phase cloud_dispatch`.
- `.github/workflows/render-episode.yml`: sparse-checkout, Chromium cache, `--gl=swangle --concurrency=2`, parallel `master-16x9` (`--x264-preset veryfast` CRF 18 `bt709`) + `master-teasers` (`faster` CRF 19) with **post-mastered `ebur128` output LUFS/TP/LRA verification** (`master_v5_singlepass.py`), **`AES-256-GCM`** (`retention-days: 1`), split `proof-*` sheets (`pull_cloud_artifacts.py --proof-only --keep-cloud`), `cleanup-chunks`, and 15-min VPS parking relay.
- After inspecting 4 proof contact sheets & post-mastered `manifest_*.json` (`output_lufs ~ -14.0`, `output_tp <= -1.5 dBTP`, `output_lra >= 3.4 LU`), run **`scripts/episode_timer.py finish --episode <ep> --critic-r1 <R1> --critic-final <RF> --polish-rounds <P> --cloud-sec <S> --apply`** to persist `productionTiming` into `episode_registry.json`, `EpXX_Metadata.json`, and `studio-brain/state/pending_runs.json`, append the 4-Pillar Self-Critique row to `references/evolution-log.md`, and push both repos.

