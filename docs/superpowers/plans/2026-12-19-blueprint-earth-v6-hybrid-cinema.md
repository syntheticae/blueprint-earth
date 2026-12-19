# Blueprint Earth v6 — Hybrid Cinema, Live Market Intelligence & Fast Cloud Factory Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade Blueprint Earth from v5.1 to v6 Hybrid Cinema — eliminating repetitive cream openings and static slideshow feel, adding a 100% free multi-source moving B-roll pipeline, spatial motion/physics-simulator/zero-blur transition kits, auto-synced micro-beat timing, live market-driven topic scouting, sparse-checkout parallel cloud rendering, and condensed `/learn` governance rules.

**Architecture:** Six cleanly decoupled subsystems wired together through canonical JSON contracts (`data/episode_registry.json`, `broll_manifest.json`, `*_timeline.json`, `topic_queue.json`) so local Windows pre-production, autonomous `workflows/produce_batch.py` subagents, GitHub Actions 4-vCPU `--gl=swangle` matrix runners, and the Singapore VPS worker (`blueprint-vps`) stay 100% synchronized with zero manual frame arithmetic and zero repo checkout bloat.

**Tech Stack:** TypeScript / React 19 / Remotion 4 (`@remotion/media`, `@remotion/transitions`, `remotion-bits`), Python 3.14 (`C:\Users\afa\AppData\Local\Python\bin\python.exe`, stdlib + `numpy` + FFmpeg), GitHub Actions (`ubuntu-latest`), SSH/Cron on `blueprint-vps`.

**Spec:** [2026-12-19-blueprint-earth-v6-hybrid-cinema-design.md](file:///d:/Project/Facebook/BlueprintEarth/docs/superpowers/specs/2026-12-19-blueprint-earth-v6-hybrid-cinema-design.md)

## Global Constraints

- **Workspace Isolation:** Work exclusively inside `D:\Project\Facebook\BlueprintEarth`; never modify `HarusnyaHorror/`, `Paijo/`, their rules/skills, or their Google Sheet tabs.
- **Zero Incremental Cost:** Use strictly \$0 B-roll sources (`PIXABAY_API_KEY` active in untracked `.env`, optional `PEXELS_API_KEY`, zero-key NASA / Wikimedia Commons / Internet Archive — NEVER Unsplash for video).
- **Secrets Hygiene:** Never print, log, or commit `.env`, raw API keys, `out/`, or `Final/*.mp4`.
- **Windows Python Path:** Invoke Python explicitly as `C:\Users\afa\AppData\Local\Python\bin\python.exe` (never bare `python`/`python3`).
- **Broadcast Spec:** `1920×1080` & `1080×1920`, `30fps CFR`, `bt709/bt709`, `-14.0 LUFS` (`±0.5`), `<= -1.0 dBTP`, `0 failed` / `0 flashes` / `0 frame timing gaps` / `0 dropouts`.
- **Customization Budgets:** `AGENTS.md` `< 24 KB`; `SKILL.md` condensed to `~9–11 KB` via `.agents/skills/blueprint-earth-pipeline/references/evolution-log.md`.

## Review Focus

1. **B-Roll Episode Byte Budget Overflow & Source Outage:** If a candidate clip is 4K/90 MB or one upstream API (`Pixabay`, `NASA`, `Wikimedia`, `Internet Archive`) returns HTTP 403/429/timeout, `broll_fetcher.py` must skip gracefully to remaining tiers and reject or downscale any selection that would exceed `18 MB` total for the episode (pinned in Task 2).
2. **Beat Marker Leakage Into TTS Audio or Misaligned Frame Sums:** `[[BEAT:role]]` markers must never reach Gemini/`edge-tts` spoken text, and `computeTransitionDurations(beats, transitionFrames)` must produce exact `sum(durations) - (N-1)*transitionFrames === totalFrames` with minimum safe beat length (`> transitionFrames`) even when a marker falls near the end of a segment (pinned in Task 3).
3. **Consecutive Opening Archetype Repeat & Cream-Opening Regression:** `data/episode_registry.json` helper must detect consecutive archetype reuse across episodes, and `AGENTS.md` + `workflows/produce_batch.py` must enforce the zero-cream-opening ban without exceeding Antigravity's 24 KB rule limit or breaking top-level `await` workflow syntax (pinned in Task 1).
4. **Live Scraper Partial Network Failures on VPS/Local:** If YouTube Atom XML, Google Trends RSS, or Reddit JSON returns 429/timeout/malformed XML, `topic_scout_v2.py` must continue scoring surviving sources, preserve backward-compatible `topic_queue.json` keys, and exclude all `completedEpisodes` from `data/episode_registry.json` (pinned in Task 5).
5. **Cloud Split-Artifact Backward Compatibility & Sparse-Checkout Completeness:** Parallel `master-16x9` + `master-teasers` jobs must not break `pull_cloud_artifacts.py` or VPS `pull_and_sync.py` on either split (`blueprint-<ep>-final-16x9-*` + `*-teasers-*`) or legacy single-artifact runs, and sparse-checkout must always include shared `public/audio/sfx/`, `film_grain_256.png`, and `navy_brush_ribbon.png` (pinned in Task 6).

---

### Task 1: Canonical Episode Registry & `/learn` Rule/Skill Condensation

**Files:**
- Create: `data/episode_registry.json`
- Create: `.agents/skills/blueprint-earth-pipeline/references/evolution-log.md`
- Modify: `AGENTS.md`
- Modify: `.agents/skills/blueprint-earth-pipeline/SKILL.md`
- Modify: `workflows/produce_batch.py`
- Test: `tests/test_v6_governance.py`

**Interfaces:**
- Consumes: Existing Ep01–Ep03 inventory and Continuous Evolution Log in `.agents/skills/blueprint-earth-pipeline/SKILL.md`.
- Produces:
  - `data/episode_registry.json` schema: `{ schemaVersion: 1, openingArchetypes: string[], episodes: [{ id, title, status, openingArchetype, signatureTechniques: string[], completedUtc }] }`.
  - `AGENTS.md` (`< 24000` bytes) with v6 Anti-Monotony, Free B-Roll, Show-How-It-Works, and Market-First invariants.
  - Condensed `.agents/skills/blueprint-earth-pipeline/SKILL.md` (`<= 12500` bytes) linking to `./references/evolution-log.md`.
  - Updated `workflows/produce_batch.py` Producer & Critic Gate (`>= 85/100`) checking all v6 requirements.

- [ ] **Step 1: Write failing governance tests in `tests/test_v6_governance.py`**
  - Assert `data/episode_registry.json` parses cleanly, lists `ep01`, `ep02`, `ep03`, defines all 5 opening archetypes (`LiveFootageKineticSlam`, `MacroPortalZoom`, `TelemetryCountdownHook`, `SplitCompareReveal`, `BlueprintUnfoldStage`), and exposes helper logic asserting no two consecutive v6 episodes share an `openingArchetype`.
  - Assert `AGENTS.md` size `< 24000` bytes and contains the zero-cream-opening ban, Pixabay/NASA/Wikimedia/Internet Archive free B-roll rule (excluding Unsplash video), and `>= 2` physics simulator requirement.
  - Assert `.agents/skills/blueprint-earth-pipeline/SKILL.md` size `<= 12500` bytes, links to `references/evolution-log.md`, and `.agents/skills/blueprint-earth-pipeline/references/evolution-log.md` contains Ep01–Ep03 historical logs.
  - Assert `workflows/produce_batch.py` compiles under `ast.PyCF_ALLOW_TOP_LEVEL_AWAIT` and its Producer/Critic Gate rubric mandates `broll_manifest.json`, `openingArchetype`, zero cream openings, and a committed episode bundle entry `src/episodes/<ep>/entry.ts`.
- [ ] **Step 2: Run test to verify it fails**
  - Run: `C:\Users\afa\AppData\Local\Python\bin\python.exe -m unittest tests/test_v6_governance.py -v`
  - Expected: FAIL (`FileNotFoundError` for `data/episode_registry.json` and `references/evolution-log.md`, size assertion fail on `SKILL.md`).
- [ ] **Step 3: Create `data/episode_registry.json` & `.agents/skills/blueprint-earth-pipeline/references/evolution-log.md`, then update `AGENTS.md`, condense `SKILL.md`, and upgrade `workflows/produce_batch.py`**
  - Preserve all existing Ep01–Ep03 thumbnails/brand kit rules and channel isolation rules verbatim while adding the v6 Hybrid Cinema invariants from Spec Section 6.
- [ ] **Step 4: Run test to verify it passes**
  - Run: `C:\Users\afa\AppData\Local\Python\bin\python.exe -m unittest tests/test_v6_governance.py -v`
  - Expected: PASS (all assertions green).
- [ ] **Step 5: Commit**
  - `git add data/episode_registry.json AGENTS.md .agents/skills/blueprint-earth-pipeline/ workflows/produce_batch.py tests/test_v6_governance.py`
  - `git commit -m "chore(v6): add episode registry, condense SKILL.md via progressive disclosure, and enforce v6 /learn rules"`

---

### Task 2: 100% Free Multi-Source Autonomous B-Roll Fetcher (`scripts/broll_fetcher.py`)

**Files:**
- Create: `scripts/broll_fetcher.py`
- Test: `tests/test_broll_fetcher.py`

**Interfaces:**
- Consumes: `.env` (`PIXABAY_API_KEY`, optional `PEXELS_API_KEY`), local FFmpeg (`ffmpeg`, `ffprobe`).
- Produces:
  - CLI: `scripts/broll_fetcher.py --mode search --episode <ep> --queries "q1" "q2" [--per-query 4]` → writes `out/broll_candidates/<ep>/candidates.json` and contact-sheet thumbnails (`out/broll_candidates/<ep>/sheet.png`).
  - CLI: `scripts/broll_fetcher.py --mode trim --episode <ep> --selections <path-to-json>` → outputs pre-graded `3–6s` muted `30fps CFR` `H.264 yuv420p` clips (`public/media/<ep>/broll_*.mp4`, total `<= 18 MB`) + `public/media/<ep>/broll_manifest.json`.
  - Functions: `search_all_sources(query: str, limit: int, env: dict) -> list[dict]`, `enforce_episode_budget(clips: list[Path], max_mb: float = 18.0) -> None`, `trim_and_grade_clip(src: Path, dst: Path, start_sec: float, duration_sec: float, vertical: bool = False) -> dict`.

- [ ] **Step 1: Write failing tests in `tests/test_broll_fetcher.py`**
  - `test_search_falls_back_when_tier_fails`: mock Pixabay HTTP 429 and NASA HTTP 200; verify `search_all_sources` returns valid normalized candidate records without crashing and never calls Unsplash.
  - `test_wikimedia_filters_non_public_domain`: verify only `Public domain` / `CC0` entries pass the Wikimedia license filter.
  - `test_enforce_episode_budget_rejects_oversize`: create dummy files totaling `> 18 MB`; verify `enforce_episode_budget` raises `ValueError` naming total MB.
  - `test_trim_and_grade_clip_produces_muted_30fps_cfr`: generate a 4-second synthetic FFmpeg testsrc2 clip with audio, run `trim_and_grade_clip(..., duration_sec=3.0)`, verify via `ffprobe` that output has `0` audio streams, `30/1` fps, `yuv420p`, and duration `2.8..3.2s`.
- [ ] **Step 2: Run test to verify it fails**
  - Run: `C:\Users\afa\AppData\Local\Python\bin\python.exe -m unittest tests/test_broll_fetcher.py -v`
  - Expected: FAIL (`ModuleNotFoundError: No module named 'broll_fetcher'`).
- [ ] **Step 3: Implement `scripts/broll_fetcher.py`**
  - Implement Tier-1 (`Pixabay Videos API`, optional `Pexels Videos API`) + Tier-2 zero-key (`NASA Image & Video Library`, `Wikimedia Commons` CC0/PD filter, `Internet Archive`), contact-sheet preview builder using `Pillow`, and FFmpeg pre-grade filter (`eq=contrast=1.10:saturation=0.72`, `fps=30`, `-an`, `-crf 23`, `-movflags +faststart`) + `broll_manifest.json` writer.
- [ ] **Step 4: Run unit tests + live smoke test**
  - Run: `C:\Users\afa\AppData\Local\Python\bin\python.exe -m unittest tests/test_broll_fetcher.py -v`
  - Run live search dry-run: `C:\Users\afa\AppData\Local\Python\bin\python.exe scripts/broll_fetcher.py --mode search --episode _smoke --queries "hydroelectric dam" "ocean storm" --per-query 2`
  - Expected: All unit tests PASS, `out/broll_candidates/_smoke/candidates.json` lists `>= 4` free HD video candidates, then clean up `out/broll_candidates/_smoke`.
- [ ] **Step 5: Commit**
  - `git add scripts/broll_fetcher.py tests/test_broll_fetcher.py`
  - `git commit -m "feat(v6): add autonomous 100% free multi-source B-roll fetcher with pre-baked FFmpeg grading"`

---

### Task 3: Micro-Beat Marker Parser, Alignment & Auto-Beat Timeline

**Files:**
- Modify: `scripts/gemini_tts_pool.py:268-395`
- Create: `src/lib/autoBeatTimeline.ts`
- Test: `tests/test_beat_markers.py`
- Test: `tests/test_auto_beat_timeline.mjs`

**Interfaces:**
- Consumes: Spoken word events `{ word: string; startSec: number; endSec: number }[]` produced by `synthesize_segment()` in `scripts/gemini_tts_pool.py`.
- Produces:
  - Python (`scripts/gemini_tts_pool.py`):
    - `parse_beat_markers(raw_text: str) -> tuple[str, list[dict[str, Any]]]` (strips `[[BEAT:role]]` markers before TTS; returns clean text + `{role, wordIndex}` anchors).
    - `build_beats_from_words(words: list[dict], markers: list[dict], total_frames: int, fps: int = 30, min_beat_frames: int = 45) -> list[dict[str, Any]]`.
    - `align_words_with_transcribe(wav_path: Path, clean_text: str, total_dur_sec: float) -> list[dict[str, Any]]` (attempts `GEMINI_TRANSCRIBE_MODEL` word alignment when enabled, falling back cleanly to `_weighted_word_timestamps`).
  - TypeScript (`src/lib/autoBeatTimeline.ts`):
    - `export type BeatSpec = { id: string; role: string; startFrame: number; endFrame: number; durationFrames: number; subBeats?: { id: string; startFrame: number; durationFrames: number }[] };`
    - `export function computeTransitionDurations(beats: BeatSpec[], transitionFrames: number, totalFrames: number): number[]` (computes exact `<TransitionSeries.Sequence>` durations so `sum(durations) - (N - 1) * transitionFrames === totalFrames` with zero manual frame arithmetic).

- [ ] **Step 1: Write failing Python & Node tests**
  - `tests/test_beat_markers.py`: test `parse_beat_markers` strips all `[[BEAT:...]]` tokens completely from TTS text (zero leakage!), preserves exact `wordIndex`, handles trailing marker near end without producing `< min_beat_frames`, and ensures final beat `endFrame === total_frames`.
  - `tests/test_auto_beat_timeline.mjs`: test `computeTransitionDurations` across 1-beat, 5-beat, and 6-beat inputs with `transitionFrames=12` and `transitionFrames=0`, asserting exact sum identity `sum(d) - (n-1)*t === totalFrames` and every duration `> transitionFrames`.
- [ ] **Step 2: Run tests to verify they fail**
  - Run: `C:\Users\afa\AppData\Local\Python\bin\python.exe -m unittest tests/test_beat_markers.py -v` and `node --test tests/test_auto_beat_timeline.mjs`
  - Expected: FAIL (`ImportError` / `ERR_MODULE_NOT_FOUND`).
- [ ] **Step 3: Implement beat marker parser + optional aligner in `scripts/gemini_tts_pool.py` and `computeTransitionDurations` in `src/lib/autoBeatTimeline.ts`**
  - Keep `synthesize_segment()` 100% backward-compatible (when no `[[BEAT:...]]` markers are present, returns identical schema; when markers are present, strips them before API call and appends `beats` metadata).
- [ ] **Step 4: Run tests + TypeScript check to verify pass**
  - Run: `C:\Users\afa\AppData\Local\Python\bin\python.exe -m unittest tests/test_beat_markers.py -v`, `npx tsc --noEmit`, and `node --test tests/test_auto_beat_timeline.mjs`
  - Expected: All PASS, `0` TypeScript errors.
- [ ] **Step 5: Commit**
  - `git add scripts/gemini_tts_pool.py src/lib/autoBeatTimeline.ts tests/test_beat_markers.py tests/test_auto_beat_timeline.mjs`
  - `git commit -m "feat(v6): add micro-beat marker parser, auto-beat alignment, and zero-math transition duration solver"`

---

### Task 4: Remotion v6 Spatial Motion, Zero-Blur Transitions, Grounded Cutouts, Physics Simulators & Opening Archetypes

**Files:**
- Modify: `src/components/CinemaCameraRig.tsx:107-222` (default `gradeFilter` to `undefined` for pre-graded assets; add `stillPosterSrc` fallback on `videoSrc` for static QA still rendering)
- Create: `src/components/v6/v6Transitions.tsx`
- Create: `src/components/v6/ContinuousCameraStage.tsx`
- Create: `src/components/v6/GroundedCutout.tsx`
- Create: `src/components/v6/MechanismSimKit.tsx`
- Create: `src/components/v6/OpeningArchetypes.tsx`
- Create: `src/components/v6/index.ts`
- Test: `tests/test_v6_components_contract.mjs`

**Interfaces:**
- Consumes: `EDITORIAL`, `FONTS` from `src/design/tokens.ts`; `CinemaMediaPlate` from `src/components/CinemaCameraRig.tsx`; `@remotion/transitions` `TransitionPresentation`.
- Produces (exported from `src/components/v6/index.ts`):
  - **Transitions (`v6Transitions.tsx`, zero CSS `blur()`):** `matchCutZoom`, `shutterIrisWipe`, `architecturalSplitPush`, `hardBeatFlashCut`, `blueprintFoldReveal`, `directionalMaskSweep`.
  - **Camera (`ContinuousCameraStage.tsx`):** `<ContinuousCameraStage worldWidth worldHeight keyframes={[{ frame, fx, fy, zoom }]} backgroundColor>` + `interpolateCameraKeyframes(...)`.
  - **Cutouts (`GroundedCutout.tsx`):** `<GroundedCutout baseSrc widthPx bottomPx lightWrapTint contactShadowOpacity movingParts={[{ src, pivotX, pivotY, rotateDeg, dx, dy }]} />`.
  - **Physics Simulators (`MechanismSimKit.tsx`):** `<FlowStream />`, `<ForceVectorOverlay />`, `<ScaleComparator />`, `<StepMechanismStage />`.
  - **5 Non-Cream Cold Opens (`OpeningArchetypes.tsx`):** `<LiveFootageKineticSlam />`, `<MacroPortalZoom />`, `<TelemetryCountdownHook />`, `<SplitCompareReveal />`, `<BlueprintUnfoldStage />` + `OPENING_ARCHETYPES` constant matching `data/episode_registry.json`.

- [ ] **Step 1: Write failing contract tests in `tests/test_v6_components_contract.mjs`**
  - Verify `v6Transitions.tsx` exports all 6 zero-blur transition factories and contains ZERO `filter:.*blur\(` strings (preventing CPU `--gl=swangle` regressions).
  - Verify `OpeningArchetypes.tsx` exports all 5 archetypes matching `data/episode_registry.json`'s `openingArchetypes` list and contains zero `#F2EDE4` cream-newspaper full-bleed defaults.
  - Verify `ContinuousCameraStage` keyframe interpolation helper clamps cleanly at frame `0`, mid-hold keyframes, and final frame.
- [ ] **Step 2: Run test to verify it fails**
  - Run: `node --test tests/test_v6_components_contract.mjs`
  - Expected: FAIL (files do not exist yet).
- [ ] **Step 3: Implement `CinemaCameraRig.tsx` pre-grade optimization and all 6 modules in `src/components/v6/`**
  - Keep every module concise (`<= 180` lines each), GPU-composited (`transform`, `opacity`, `clipPath`), strictly aligned with Blueprint Earth color restraint (`#0E2A4D`, `#111318`, `#F4F1EA`, `#C89B54`, `#C81E1E`).
- [ ] **Step 4: Run tests + `npx tsc --noEmit` to verify pass**
  - Run: `npx tsc --noEmit` and `node --test tests/test_v6_components_contract.mjs`
  - Expected: `0` TypeScript errors, all contract tests PASS.
- [ ] **Step 5: Commit**
  - `git add src/components/CinemaCameraRig.tsx src/components/v6/ tests/test_v6_components_contract.mjs`
  - `git commit -m "feat(v6): add zero-blur transition kit, continuous camera stage, grounded cutouts, physics sims, and 5 non-cream openings"`

---

### Task 5: Live Market-Driven Topic Scout v2 (`scripts/topic_scout_v2.py` + VPS Deploy)

**Files:**
- Create: `scripts/topic_scout_v2.py`
- Deploy (via SSH): `blueprint-vps:/srv/blueprint-earth-worker/topic_scout.py` + `blueprint-vps:/srv/blueprint-earth-worker/episode_registry.json`
- Test: `tests/test_topic_scout_v2.py`

**Interfaces:**
- Consumes: `data/episode_registry.json` (`completedEpisodes`, `openingArchetypes`).
- Produces:
  - `out/topic_queue.json` (local) / `/srv/blueprint-earth-worker/topic_queue.json` (VPS) with backward-compatible keys: `{ updatedUtc, completedEpisodes, curatedBacklog, rankedCandidates: [{ title, source, sourceUrl, marketVelocity, rpmTier, visualPhysicsPotential, totalScore, suggestedOpeningArchetype, brollQueries }], liveFeeds }`.
  - Functions: `score_candidate(...) -> float`, `fetch_youtube_channel_outliers(channels: list[dict]) -> list[dict]`, `fetch_google_trends_rising() -> list[dict]`, `fetch_reddit_engineering() -> list[dict]`, `run_scout(registry_path: Path, out_path: Path) -> dict`.

- [ ] **Step 1: Write failing tests in `tests/test_topic_scout_v2.py`**
  - `test_score_candidate_weights`: verify exact formula `0.40 * market + 0.30 * rpm + 0.30 * visual`.
  - `test_partial_network_failure_survives`: mock Google Trends raising `TimeoutError` and Reddit raising HTTP `429`, while YouTube Atom returns valid XML; verify `run_scout` succeeds, records errors under `liveFeeds`, still produces `rankedCandidates`, and filters out topics matching `ep01` (undersea cables), `ep02` (Panama Canal), `ep03` (ASML EUV) from `data/episode_registry.json`.
  - `test_opening_archetype_never_repeats_latest`: verify top recommended candidate's `suggestedOpeningArchetype` differs from the latest completed episode's archetype.
- [ ] **Step 2: Run test to verify it fails**
  - Run: `C:\Users\afa\AppData\Local\Python\bin\python.exe -m unittest tests/test_topic_scout_v2.py -v`
  - Expected: FAIL (`ModuleNotFoundError: No module named 'topic_scout_v2'`).
- [ ] **Step 3: Implement `scripts/topic_scout_v2.py`**
  - Poll official YouTube Atom XML feeds (`/feeds/videos.xml?channel_id=...`) for 10 verified engineering/explainer benchmark channels + Google Trends Daily RSS + Reddit public JSON (`r/engineering`, `r/megaprojects`, `r/energy`, `r/InfrastructurePorn`), compute outlier velocity & RPM/visual scores, deduplicate against `data/episode_registry.json`, and emit `topic_queue.json`.
- [ ] **Step 4: Run unit tests, live local scout, and deploy to `blueprint-vps`**
  - Run: `C:\Users\afa\AppData\Local\Python\bin\python.exe -m unittest tests/test_topic_scout_v2.py -v`
  - Run live locally: `C:\Users\afa\AppData\Local\Python\bin\python.exe scripts/topic_scout_v2.py --out out/topic_queue.json`
  - Deploy `scripts/topic_scout_v2.py` + `data/episode_registry.json` to `blueprint-vps:/srv/blueprint-earth-worker/` via `scp` and run remote smoke verification via `ssh -o ConnectTimeout=8 blueprint-vps "python3 /srv/blueprint-earth-worker/topic_scout.py"`.
  - Expected: Unit tests PASS; live run outputs `>= 10` market-ranked engineering topics both locally and on VPS!
- [ ] **Step 5: Commit**
  - `git add scripts/topic_scout_v2.py tests/test_topic_scout_v2.py`
  - `git commit -m "feat(v6): add live market-driven Topic Scout v2 (YouTube outliers + Google Trends + Reddit) and deploy to VPS"`

---

### Task 6: Cloud Render Farm Speed & Anti-Bloat Upgrade

**Files:**
- Modify: `scripts/master_v5_singlepass.py:54-205` (add `--x264-preset` flag defaulting to `medium`, supporting `faster` on CI)
- Modify: `.github/workflows/render-episode.yml` (per-episode `sparse-checkout`, Chromium binary cache, episode-scoped bundle entry fallback, parallel `master-16x9` + `master-teasers` jobs using `--x264-preset faster`)
- Modify: `scripts/pull_cloud_artifacts.py` (support prefix matching `blueprint-<ep>-final-` to download both 16:9 and teaser artifacts from a run ID, while keeping exact-name legacy CLI compatible)
- Deploy (via SSH): update `blueprint-vps:/srv/blueprint-earth-worker/pull_and_sync.py` to support multi-artifact downloads cleanly
- Test: `tests/test_cloud_pipeline_contracts.py`

**Interfaces:**
- Consumes: GitHub Actions `workflow_dispatch` inputs (`episode`, `master_chapters`, `teasers`).
- Produces:
  - `master_v5_singlepass.py --x264-preset faster|medium`
  - Parallel CI artifacts: `blueprint-<ep>-final-16x9-<run_id>` and `blueprint-<ep>-final-teasers-<run_id>`
  - `pull_cloud_artifacts.py --run-id <id> --episode <ep> --out <dir>` (auto-pulls all `blueprint-<ep>-final-*` artifacts in parallel!).

- [ ] **Step 1: Write failing contract tests in `tests/test_cloud_pipeline_contracts.py`**
  - Verify `render-episode.yml` configures `sparse-checkout` including `src`, `scripts`, `public/audio/sfx`, `public/media/film_grain_256.png`, `public/media/ep01_thumbs/navy_brush_ribbon.png`, `public/media/${{ inputs.episode }}`, and `public/audio/${{ inputs.episode }}`.
  - Verify `render-episode.yml` caches Remotion Chromium (`actions/cache@v4`) and splits mastering into parallel `master-16x9` and `master-teasers` jobs passing `--x264-preset faster`.
  - Verify `master_v5_singlepass.py --help` accepts `--x264-preset faster`.
  - Verify `pull_cloud_artifacts.py` `select_matching_artifacts(arts, prefix_or_name)` matches BOTH split artifacts (`blueprint-ep04-final-16x9-123` + `blueprint-ep04-final-teasers-123`) AND legacy single artifacts (`blueprint-ep02-final-50449130901`).
- [ ] **Step 2: Run test to verify it fails**
  - Run: `C:\Users\afa\AppData\Local\Python\bin\python.exe -m unittest tests/test_cloud_pipeline_contracts.py -v`
  - Expected: FAIL (`sparse-checkout` missing, `--x264-preset` missing, `select_matching_artifacts` missing).
- [ ] **Step 3: Implement updates to `scripts/master_v5_singlepass.py`, `.github/workflows/render-episode.yml`, `scripts/pull_cloud_artifacts.py`, and VPS `pull_and_sync.py`**
  - Ensure `bundle` job uses committed episode entry `src/episodes/${{ inputs.episode }}/entry.ts` when present (so sparse-checkout without older `public/media/ep01..` bundles cleanly!) and falls back to `src/index.ts` for legacy Ep01–Ep03 episodes.
- [ ] **Step 4: Run tests to verify pass**
  - Run: `C:\Users\afa\AppData\Local\Python\bin\python.exe -m unittest tests/test_cloud_pipeline_contracts.py -v`
  - Expected: All PASS.
- [ ] **Step 5: Commit**
  - `git add scripts/master_v5_singlepass.py .github/workflows/render-episode.yml scripts/pull_cloud_artifacts.py tests/test_cloud_pipeline_contracts.py`
  - `git commit -m "perf(v6): add sparse-checkout CI, Chromium cache, parallel mastering jobs, and multi-artifact puller"`

---

### Task 7: Full End-to-End Verification, Live Ep04+ Market Recommendations & Push

**Files:**
- Verify all tests & `npx tsc --noEmit` across the entire repo
- Commit design doc & plan (`docs/superpowers/specs/...`, `docs/superpowers/plans/...`) and push all v6 commits to `origin/main`

- [ ] **Step 1: Run complete verification suite**
  - Run: `npx tsc --noEmit`
  - Run: `C:\Users\afa\AppData\Local\Python\bin\python.exe -m unittest discover -s tests -v`
  - Run: `node --test tests/test_auto_beat_timeline.mjs tests/test_v6_components_contract.mjs`
  - Expected: `0` TypeScript errors, 100% Python + Node tests PASS.
- [ ] **Step 2: Inspect live `out/topic_queue.json` top market-ranked Ep04+ candidates**
  - Read top 5 ranked candidates from `out/topic_queue.json` (generated in Task 5) so we present real market-backed Ep04 + Ep05 recommendations right at the finish line.
- [ ] **Step 3: Commit docs & push to `origin/main` + update Engram**
  - Verify `git status --short` has ZERO `.env`, raw keys, `out/`, or `Final/*.mp4`.
  - `git add docs/superpowers/specs/2026-12-19-blueprint-earth-v6-hybrid-cinema-design.md docs/superpowers/plans/2026-12-19-blueprint-earth-v6-hybrid-cinema.md`
  - `git commit -m "docs(v6): add approved Blueprint Earth v6 Hybrid Cinema spec and implementation plan"`
  - `git push origin main`
  - Persist completion summary in Engram (`project: "facebook"`).
