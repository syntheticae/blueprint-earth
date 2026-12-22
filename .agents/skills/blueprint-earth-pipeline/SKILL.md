---
name: blueprint-earth-pipeline
description: Production playbook for Blueprint Earth v9.0 Flagship Cinema Craft — global English 16:9 documentaries (9.5–11 min, clean frame + EN/ID .srt) & native 9:16 Reels/Shorts combining Pre-Flight Lesson Inheritance, anti-slideshow visual storytelling + single-pass Drei 3D CAD wireframes, 3 rotating <=4-word thumbnail archetypes, CC0 breathing audio (LRA >= 3.4 LU), cropdetect/anti-AI Full-HD B-roll, >=90/100 Critic Gate, and unlimited public-repo encrypted cloud rendering.
---

# Blueprint Earth — Production Playbook (v9.0 Flagship Cinema Craft)

> Historical Ep01–Ep14 inventory, benchmarks, and Continuous Evolution Log live in [references/evolution-log.md](./references/evolution-log.md).
> Detailed v9 component APIs, 3D `--gl=swangle` guardrails, thumbnail archetypes, and audio/SRT commands live in [references/v9-cinema-standards.md](./references/v9-cinema-standards.md).

## 1. Brand Identity, Environment & Public-Repo Hygiene Rules
- **Workspace:** Dedicated Blueprint Earth repository only (never modify unrelated local workspaces or spreadsheets).
- **Niche & Benchmark:** Global English *Extreme Engineering, Hidden Systems & Impossible Places* (`Veritasium × Fern × Neo × Real Engineering × Physik`).
- **Windows Python Path:** Always invoke `C:\Users\afa\AppData\Local\Python\bin\python.exe` (never bare `python`/`python3`).
- **Public-Repo Secrets Hygiene:** Because `syntheticae/blueprint-earth` is **Public** (unlimited GitHub Actions minutes), ALL secrets (`GEMINI_API_KEYS`, `PIXABAY_API_KEY`, `BLUEPRINT_SHEET_ID`, optional `PEXELS_API_KEY`/`FREESOUND_API_KEY`, `BLUEPRINT_SCOUT_DIR`) stay ONLY in untracked `.env`. Never commit keys, spreadsheet URLs, VPS hostnames/IPs, `out/`, or `Final/*.mp4`.
- **Official Brand Kit (`Final/Brand/`):** `BlueprintEarth_Logo_1x1.png` (`#0E2A4D`), `BlueprintEarth_Banner_YouTube_2560x1440.png`, `BlueprintEarth_Banner_Facebook_1640x624.png`, `BlueprintEarth_Watermark_150x150.png`.
- **Official Production Hub Spreadsheet:** Read `BLUEPRINT_SHEET_ID` from `.env` (tabs: `Dashboard`, `Content Library`, `Topic Pipeline`). Append Masters & Teasers into `'Content Library'` (`A:M`).

## 2. v9.0 Flagship Cinema Pipeline (`Ep15+`, 1 Episode at a Time)

### Step 0 — Lesson Inheritance, Quota Check & Outlier/Packaging Topic Pick
1. **Inherit Prior Lessons First:** Read the latest row in [references/evolution-log.md](./references/evolution-log.md) and `data/episode_registry.json`. Fix **100% of logged defects from Episode `N-1`** and ship **>= 1 measurable craft upgrade** in Episode `N`.
2. **Check Gemini TTS Quota:** `C:\Users\afa\AppData\Local\Python\bin\python.exe scripts/gemini_tts_pool.py --quota` (15 calls/episode in v9.1; resets `15:00 WIB`).
3. **Market-First Outlier Pick & Curiosity Packaging:** Run `scripts/topic_scout_v2.py --out out/topic_queue.json` (plus optional `--mine-hooks` when `yt-dlp` is installed). Target **`50–65` char concrete curiosity-gap titles** (no `— The Impossible ___ Physics` suffix, zero jargon wall). Assign the next non-repeating `openingArchetype` (`LiveFootageKineticSlam`, `MacroPortalZoom`, `TelemetryCountdownHook`, `SplitCompareReveal`, `BlueprintUnfoldStage`). Never open teasers (Frame 0) or `Ch01` (first 25s) on cream newsprint.

### Step 1 — Micro-Beat Script, Exact Acoustic Alignment, Dual `.srt` & CC0 Breathing Audio
- Author **~1,450–1,650 spoken words (`9m 30s–11m 00s`)**, **2 continuous TTS segments/chapter** (`12` calls) with `[[BEAT:role]]` markers + intentional `[[PAUSE:0.8]]` breaths. For **v9.1 3-verticals (`3` calls -> `15` total)**: `1×` **Launch Funnel Teaser** (`32–42s`, object-paradox hook + Related Video CTA) + `2×` **Standalone Explainer Shorts** (`50–68s`, *NOT* Part 1/2, seamless loop, **0 dead-stop promo outro**; see [references/v9-cinema-standards.md](./references/v9-cinema-standards.md)).
- `gemini_tts_pool.py` aligns words via `faster-whisper` (`±40ms` → RMS VAD fallback; never blind weighted drift!) into `src/data/<ep>_timeline.json`.
- **Export Clean 16:9 Sidecars:** Run `scripts/srt_exporter.py --episode <ep>` → `Final/EpXX_Master_16x9.en.srt` & `.id.srt` (broadcast `<= 42` chars/line, max 2 lines, zero overlap).
- **Dynamic CC0 Audio (`LRA >= 3.4 LU`):** Cache CC0/PD foley & ambience via `scripts/audio_cc0_fetcher.py --mode fetch --preset documentary-starter` (`public/audio/cc0_bank/`, `<= 8 MB`). Score chapters with `sound_design_engine.build_chapter_ambient_bgm(..., pause_windows_sec=..., cc0_ambience_wav=...)` carving genuine `-22 dB` breath dips around `[[PAUSE:...]]` moments.

### Step 2 — Full-HD Anti-Slop B-Roll (`cropdetect` + Anti-AI) & Photoreal Plates
1. **Free Video B-Roll (`scripts/broll_fetcher.py`):** Approved `$0` sources ONLY (`PIXABAY_API_KEY`, optional `PEXELS_API_KEY`, NASA, Wikimedia Commons CC0/PD, Internet Archive; **NEVER Unsplash video**).
   - Search auto-rejects Pixabay `"ai generated"` / `"ai art"` tags.
   - `--mode trim --seamless-loop --grade balanced --max-clip-mb 4.5` automatically strips black letterbox bars via `ffmpeg cropdetect`, enforces native Full-HD/4K (`<= 45 MB/ep`, `0 strobeFlashes`, `--crop-x` + `vertical_crop_qa.jpg`), and logs `autoCrop` + `meanLuma` in `public/media/<ep>/broll_manifest.json`.
2. **Plates & Cutouts:** Crisp `1920×1080` plates (`quality >= 92`) + zero-halo `#00FF00` cutouts (`scripts/prep_v3_cutouts.py`, `<= 2` uses/cutout, `empty_*` bg for `DepthLayeredHero`).

### Step 3 — Remotion v9 Cinema Kit, Single-Pass 3D CAD & Clean 16:9 (`src/components/v9/`)
- **Hard Pacing & Anti-Slideshow Caps (`src/lib/autoBeatTimeline.ts` + `MultiAngleShotDirector`):**
  - `>= 7` distinct visual changes in `Ch01` `0–30s`; hard `< 7.5s` shot ceiling in 16:9 (`< 5.0s` in 9:16).
  - Cap `KineticMatchCutCard` to **`<= 2×/episode`** (16:9) and **`0×` in first `15s` of 9:16 Shorts** (`<= 1×` total, `<= 2.2s`).
  - Cap `KineticPhraseSlam` to **`<= 35%` of directed shots**; cap every `broll_*.mp4` reuse to **`<= 2×/episode`**.
- **Mandatory v9 Storytelling Diversity (combine all 4 every episode!):**
  - `SpatialProgressAnchor` (recurring depth/altitude/scale spine across chapters)
  - `Blueprint3DFieldStage` or `Blueprint3DCutawayStage` (`@react-three/drei` `<Edges />`/`clippingPlanes`, `dpr={1}`, NO `ContactShadows`/bloom/HDRI!)
  - `StudioLightCanvas` / `VisualMultiplicationStage` (bright `#F7F6F2` studio canvas + animated unit-march / clean silhouette scale)
  - `PrimarySourceProofCard` (`roughjs` highlighter) or `ScientificEvidenceOverlay` (`CircularMagnifierLoupe`, `PeriodicElementTile`, `CleanSpectrumChart`, `LogScaleRuler`)
- **Subtitles & Audio Bed:** **ZERO burned-in subtitles on `Ep15+` 16:9** (`mode="none"` or omitted); keep `karaoke9x16` strictly on 9:16 Shorts. Mount `CinemaAudioBedV9` with `pauseWindowsSec` & sparse `>= 6s` SFX. Mix `>= 4` zero-blur `v6Transitions`/ch + `>= 2` `MechanismSimKit` sims + wire `src/episodes/<ep>/entry.ts` & `src/Root.tsx`.

### Step 4 — `BespokeThumbnailV2`, Automated `audit_v82_pacing.py --v9` & `>= 90/100` Critic Gate
- Build `1280×720` thumbnails via `BespokeThumbnailV2` (**`0–4` words max**, zero boxed stickers, rotating `VisualParadoxSplit` / `XRayGlowCutaway` / `ImpossibleScaleArrow`, bottom-right `320px` clear).
- Run **`scripts/audit_v82_pacing.py --episode <ep> --v9 --check-audio`** (`0` errors: sync, holds, `luma >= 65`, anti-slideshow, clean 16:9 + `.en.srt`/`.id.srt`, B-roll reuse, diversity, `BGM LRA >= 3.4 LU`, v9.1 1 Teaser + 2 Standalone Shorts with 0 promo outro). Inspect stills + thumbnail via `read_file`, then pass fresh-context **Adversarial Art Director Critic Gate `>= 90/100`**.

### Step 5 — Encrypted Unlimited Cloud Render, VPS Parking Relay & Local Auto-Sync
- Pass `node scripts/preflight-public-repo.js` (`0 leaks`) before every push; operational state stays in gitignored `studio-brain/` (`syntheticae/blueprint-earth-brain`).
- `.github/workflows/render-episode.yml`: `permissions: contents: read`, sparse-checkout (including `public/audio/cc0_bank`), Chromium cache, `--gl=swangle --concurrency=2`, parallel `master-16x9` + `master-teasers` via `master_v5_singlepass.py --x264-preset faster` (`-14 LUFS`, `<= -1.0 dBTP`, `bt709`), streaming **`AES-256-GCM`** encryption (`retention-days: 1`), split `proof-*` sheets for Remote QA (`pull_cloud_artifacts.py --proof-only --keep-cloud`), `cleanup-chunks`, 15-min VPS parking relay (`remaining_artifacts = 0`), and `BlueprintEarth_Sync.bat` (`scripts/sync-to-laptop.js --clean-vps`).
