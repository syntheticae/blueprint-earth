# Blueprint Earth v6 — Hybrid Cinema, Live Market Intelligence & Fast Cloud Factory Design

**Date:** 2026-12-19
**Status:** Approved by User (2026-12-19)
**Workspace:** `D:\Project\Facebook\BlueprintEarth` (strictly isolated from `HarusnyaHorror/` and `Paijo/`)

---

## 1. Intent & Why

An evidence-based audit of Episodes 01–03 (`Ep01` Undersea Cables, `Ep02` Panama Canal, `Ep03` ASML EUV), their chapter/teaser contact sheets, Remotion compositions, GitHub Actions render logs, and VPS `topic_scout.py` revealed four root causes holding Blueprint Earth back from top global engineering documentary retention (*Neo × Real Engineering × Vox × Johnny Harris × Fern*):

1. **Opening & Template Monotony:** All 6 vertical teasers (Ep01–Ep03) opened on Frame 0 with the exact same cream beige newspaper (`TiltShiftNewspaperSpread`) + tilted red stamp, and all 3 `Ch01` scripts repeated the exact same 5-beat loop (`Dark dolly-in` → `Cream broadsheet` → `MapLibre` → `DepthLayeredHero` → `Grey workbench / red ScribbleCircle` → `BLUEPRINT` outro).
2. **Slideshow Feel & Weak Visual Explanations:** `CinemaMediaPlate` ran slow linear Ken Burns over static JPGs with **0 seconds of real moving video** (despite already supporting `videoSrc`), cutouts floated on flat radial gradients without ground contact shadows or environmental light-wrap, only 3 blur-heavy transitions (`zoomBlur`/`whipPan`/`pushThrough`) were looped, and narration used 2 long 45-second monologue blocks per chapter that *described* mechanisms verbally instead of *simulating* them visually.
3. **Non-Market Topic Selection:** `blueprint-vps:/srv/blueprint-earth-worker/topic_scout.py` had a broken `IEEE Spectrum` feed (`HTTP 403`), off-topic `HackerNews` coding/gaming items, and a 100% hardcoded backlog (`Ep04–Ep06`) with zero YouTube outlier velocity or Google Trends signals.
4. **Speed Bottlenecks & Repo Bloat Time Bomb:** Heavy per-frame CSS blur transitions + live `gradeFilter` + stacked `MapLibre + clipPath` pushed `Ep03Ch01` to `32m 50s`; sequential mastering took `23m 12s`; 8 GitHub Actions runners reinstalled `npm ci` + `apt-get` Chromium libs every run and checked out ALL historical `public/media/` + `public/audio/` folders (which will grow to gigabytes by Ep10+); and beat frame math was hand-calculated in `.tsx`.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- Make every new episode feel unmistakably fresh in the first 3 seconds (both 16:9 long-form and 9:16 teasers) and deliver at least 1 elevated visual/motion signature beyond prior episodes.
- Combine **100% free, copyright-safe moving video B-roll** with **spatial motion graphics, grounded cutouts, fast non-blur transitions, and animated physics simulators** that genuinely teach *how* engineering systems work.
- Drive episode topic selection from **live market demand & YouTube outlier performance** rather than a static hardcoded list.
- Cut cloud render + mastering wall-clock time from `35–57m` down to **`~15–22m` flat per episode** while preventing GitHub Actions checkout bloat as the episode library scales past Ep20+.
- Persist all v6 rules, skills (condensed cleanly via progressive disclosure), and critic gates via `/learn`.

### Non-Goals
- Paid stock video subscriptions (Storyblocks, Envato, Artgrid, Shutterstock) or paid AI video generation APIs.
- Full 3D PBR Blender/Three.js scenes rendered per frame on CPU-only GitHub Actions runners.
- Re-rendering or modifying already-shipped Ep01–Ep03 final MP4 masters.
- Touching `HarusnyaHorror/`, `Paijo/`, their rules/skills, or their Google Sheet tabs.

### Anti-Goals (Hard Failures Even If Technical QA Passes)
- **NEVER** open any 9:16 teaser (Frame 0) or the first 25 seconds of any 16:9 episode on a cream/beige newspaper background (`TiltShiftNewspaperSpread`).
- **NEVER** repeat the same opening visual archetype across two consecutive episodes.
- **NEVER** use Unsplash as a video source (Unsplash has no stock video API and requires strict API photo attribution).
- **NEVER** commit un-trimmed raw B-roll videos (`> 20 MB/episode` total) or allow GitHub Actions runners to check out unrelated historical episode media folders.
- **NEVER** commit `.env`, raw API keys, `out/`, or `Final/*.mp4`.

---

## 3. Constraints

- **Cost:** Strictly **\$0 incremental cost** (100% free B-roll APIs/public domain, GitHub Actions Free tier 20-runner / 2,000-min/month budget, existing 8-account Gemini TTS pool + `edge-tts` fallback, existing Singapore VPS `2 vCPU / 1.9 GiB RAM`).
- **Platform & Runtime:** Local workstation is Windows (`PowerShell 5.1`, explicit Python `C:\Users\afa\AppData\Local\Python\bin\python.exe`); cloud render runs on `ubuntu-latest` 4-vCPU `--gl=swangle` (no GPU).
- **Broadcast Spec:** `1920×1080` (16:9) & `1080×1920` (9:16), `30fps CFR`, `bt709/bt709`, `-14.0 LUFS` (`±0.5`), `<= -1.0 dBTP`, `0 failed` / `0 flashes` / `0 frame timing gaps` / `0 dropouts` via `ffmpeg-skill`.
- **Brand Continuity:** Keep official Blueprint Earth thumbnail palette (**Blueprint Navy `#0E2A4D`**, **Pitch Black `#111318`**, **Warm Archival Cream `#F2EDE4`**) and Theme-First Unified 2-Tier Lockup rules locked in `AGENTS.md`.
- **Customization Budget:** Keep `AGENTS.md` strictly `< 24 KB` and condense `SKILL.md` (currently `20.3 KB`) to `~9–11 KB` by archiving Ep01–Ep03 historical logs under `.agents/skills/blueprint-earth-pipeline/references/evolution-log.md`.

---

## 4. Approaches Considered

| Approach | Summary | Trade-Offs | Verdict |
| :--- | :--- | :--- | :--- |
| **A. v6 Spatial Motion-Graphics Only** | Remotion continuous camera, physics simulators, grounded cutouts, fast non-blur transitions, live topic scout, sparse-checkout CI. | \$0 cost, fastest cloud render (`~14–18m`), but 0s of real moving video — risk of still feeling static in 0–5s hooks. | Not selected |
| **B. v6 Hybrid Cinema (Free B-Roll + Spatial Motion-Graphics)** | Everything in A **plus** 4–6 curated 100% free moving HD video B-roll clips per episode (mandatory on 0–5s 16:9 hooks & Frame 0 9:16 teasers) sourced via Pexels/Pixabay + zero-key NASA/Wikimedia/Internet Archive. | \$0 cost, eliminates slideshow feel at critical scroll-stop moments, adds only ~5–8m pre-prod + `< 18 MB` H.264 clips/ep; cloud render stays `~16–20m`. | **SELECTED (User Approved)** |
| **C. Full 3D CGI Pipeline (Blender / Heavy Three.js)** | Full 3D PBR dioramas per scene (*Fern / Branch Education*). | 90–150+ min/ep on CPU `--gl=swangle`, burns monthly free quota in 2–3 episodes. | Rejected |

---

## 5. System Design (6 Core Pillars)

### Pillar 1 — Anti-Monotony Opening & Visual Rotation System
- **Hard Cream-Opening Ban:** `TiltShiftNewspaperSpread` is **FORBIDDEN** on Frame 0 of any 9:16 teaser and anywhere inside the opening 25 seconds of any 16:9 episode. For modern/cleanroom/aerospace/energy topics, cream broadsheets are banned completely (`0×`); for archival/historical episodes, capped at **max 1×** mid-episode only when directly quoting a historical newspaper/blueprint.
- **5 Rotating Signature Opening Archetypes** (tracked in `topic_queue.json` / episode metadata so consecutive episodes NEVER repeat an archetype):
  1. `LiveFootageKineticSlam` — Real moving B-roll (`videoSrc`) + bold rhythmic headline words slamming in on bass drop + crisp telemetry counter.
  2. `MacroPortalZoom` — Tight live/photoreal macro detail that rapidly pulls back or match-cut dives into an animated engineering cross-section.
  3. `TelemetryCountdownHook` — Deep obsidian/navy architectural HUD with animated live pressure/temperature/speed gauge racing to the paradox number over moving B-roll.
  4. `SplitCompareReveal` — Dynamic vertical/diagonal split comparing two moving worlds (e.g., calm surface vs. subterranean flood chamber / failed naive design vs. real solution).
  5. `BlueprintUnfoldStage` — Blueprint Navy (`#0E2A4D`) technical schematic drawing itself via animated vector stroke (`strokeDashoffset`) then cross-fading cleanly into live footage.
- **Outro Variety:** Retire the identical `BLUEPRINT` text-behind-cutout outro used in Ep01–Ep03; match each episode's outro to its world (e.g., wide moving B-roll pullback + clean end-card telemetry bar + Blueprint Earth mark).

### Pillar 2 — 100% Free Commercial-Safe Hybrid B-Roll Engine (`scripts/broll_fetcher.py`)
- **Explicit Source Policy:** **Unsplash is excluded** (photos only, no stock video API, strict attribution). Every clip is strictly \$0 and cleared for monetized YouTube/Reels:
  - **Tier 1 (Active Free Commercial Video API — Provisioned in untracked `.env`):**
    - `PIXABAY_API_KEY` — **ACTIVE & VERIFIED** in untracked `.env` (100% free commercial YouTube license, HD/4K modern industrial, cleanroom, datacenter, infrastructure, city, and nature clips).
    - `PEXELS_API_KEY` — Supported automatically if added to `.env` in the future (currently Pexels has paused new API key issuance; pipeline works seamlessly without it).
  - **Tier 2 (Zero-Key 100% Public Domain / CC0 — Works Immediately Out of the Box!):**
    - **NASA Image & Video Library API** (`images-api.nasa.gov/search?media_type=video`) — US Public Domain HD MP4 (Earth observation, oceanography, satellites, weather, cleanrooms, propulsion, lasers).
    - **Wikimedia Commons API** (`commons.wikimedia.org/w/api.php`) — Filtered strictly to `Public domain` / `CC0` video files (megaprojects, dams, canals, CERN, heavy machinery, historical clips).
    - **Internet Archive API** (`archive.org/advancedsearch.php`) — Public-domain industrial/USACE/NOAA/DOE archival video reels.
- **Automated Normalization & Repo Budget (100% Autonomous for `produce_batch.py`):**
  - `scripts/broll_fetcher.py` runs strictly non-interactively (zero stdin prompts) in two steps:
    1. `--mode search --episode <ep> --queries ...` downloads candidate thumbnails/4-frame strips + `candidates.json` (resolution, duration, aspect, license, sourceUrl) into untracked `out/broll_candidates/<ep>/` so the producer subagent inspects candidates visually via `read_file`.
    2. `--mode trim --episode <ep> --selections <json>` trims & transcodes selected clips non-interactively into `public/media/<ep>/broll_*.mp4`:
       - `3–6 seconds` duration, muted (`-an`), `30fps CFR`, `H.264 High yuv420p`, `CRF 23`, `1280×720` (for full-bleed motion backgrounds) or `1080×1920` crop for vertical hooks, pre-baked editorial contrast/desaturation LUT (`eq=contrast=1.10:saturation=0.72` — **eliminating runtime CSS `filter:`!**).
       - **Hard Episode Budget:** 4–6 clips per episode, total `<= 18 MB` per episode.
       - Writes `public/media/<ep>/broll_manifest.json` storing `{file, source, license, sourceUrl, query, startSec, durationSec}` for Content ID dispute readiness and attribution audit.
  - **Hard B-Roll Requirement & Fallback:** With `PIXABAY_API_KEY` active + Tier-2 Public Domain APIs, every episode MUST ship **>= 4 moving HD B-roll clips** (mandatory on Frame 0 of both 9:16 teasers and 0–5s of 16:9 `Ch01`). Only if an ultra-niche abstract beat has zero authentic HD matches across all 4 sources may a beat fall back to `BlueprintUnfoldStage` / `MacroPortalZoom` animated motion (still strictly 0% cream newspaper!).
- **Remotion Playback (`CinemaMediaPlate` upgrade):** Upgrade `CinemaMediaPlate` to play `videoSrc` via `@remotion/media` `<Video muted loop />` seamlessly with subtle camera push + atmospheric grade overlay and graceful poster fallback for single-frame still QA grids.

### Pillar 3 — Elevated Motion, Grounded Cutouts, Fast Transitions & Physics Simulators (`src/components/v6/`)
1. **Continuous World Camera (`src/components/v6/ContinuousCameraStage.tsx`):**
   - Implements `.agents/skills/cinematic-camera` directly as a reusable Remotion stage: a `2.2×–2.5×` viewport unified world where focal coordinates `(fx, fy, zoom)` glide smoothly along cubic-eased keyframes across connected callouts, blueprints, and cutouts — plus optional `remotion-bits` `Scene3D` perspective planes (`rotateX`/`rotateY`/`translateZ`) for spatial card depth.
2. **Fast Non-Blur Transition Kit (`src/components/v6/v6Transitions.tsx`):**
   - Retires the repetitive 3-transition CSS-blur loop (`zoomBlur` / `whipPan` / `pushThrough`) as defaults because per-frame `filter: blur(14–24px)` over 1080p frames stalls `--gl=swangle` CPU rendering AND looks uniform.
   - Ships **6 GPU-fast, zero-blur editorial transitions** (used selectively alongside intentional hard cuts on audio transients):
     - `matchCutZoom`: scale-locked focal zoom diving into a detail and emerging into the next shot.
     - `shutterIrisWipe`: crisp mechanical `clip-path` aperture / camera shutter wipe.
     - `architecturalSplitPush`: precision slide with a thin Blueprint Navy/Brass hairline rule separating frames.
     - `hardBeatFlashCut`: 2-frame dark-or-brass luminance punch synced to `seismic_impact.wav` / `shutter-modern.wav`.
     - `blueprintFoldReveal`: crisp `perspective` + `rotateY` folding sheet reveal (without Gaussian blur).
     - `directionalMaskSweep`: diagonal `clip-path: polygon(...)` wipe matching object motion direction.
   - **Variety Rule:** Every chapter MUST mix at least **4 distinct transition types** (including rhythmic hard cuts) and never repeat the same transition back-to-back.
3. **Grounded Cutout Rig (`src/components/v6/GroundedCutout.tsx`):**
   - Replaces floating single-PNG cutouts over bare grey vignettes:
     - Adds soft directional floor/surface **contact shadow plane** (`radial-gradient` skewed ellipse grounded under base edge),
     - Adds subtle **environmental light-wrap rim** (`inset` / layered silhouette mask tinted to background ambient light),
     - Supports **articulated multi-part cutouts** (`baseSrc` + optional `movingParts[]` with independent pivot/rotation/translation springs — e.g., swinging crane arm, rising gate, spinning turbine, pulsing laser beam).
4. **Animated Physics & Mechanism Simulator Kit (`src/components/v6/MechanismSimKit.tsx`):**
   - Reusable SVG/Canvas engineering explanation primitives: animated `FlowStream` (fluid/electrons/photons moving along SVG paths with pressure arrows), `ForceVectorOverlay` (live animated tension/compression/gravity arrows), `ScaleComparator` (human-scale silhouette/landmark sliding bar), and `StepMechanismStage` (synchronized 3–4 step cause-and-effect state machine).
   - **Hard Episode Rule:** Every episode MUST build **>= 2 custom animated physics/mechanism simulations** that visually *prove* how the system works (e.g., floodwater hydro-surge + pressure relief shafts, counterweight cable kinematics, plasma pulse timing) — NEVER substituting a static photo + red `ScribbleCircle` for a mechanism explanation!

### Pillar 4 — Micro-Beat "Aha!" Storytelling & Auto-Synced Beat Engine
- **Narrative Arc Rewrite (Replacing Encyclopedic Monologues — Architect Call on TTS Quota & Pacing):**
  - Keep **2–3 continuous narration TTS segments per chapter** (preserving smooth human cadence without splice artifacts and keeping total TTS calls at ~14–18/episode within the 8-key Gemini pool), while authoring the prose internally around **5–6 curiosity micro-beats (`10–18s` each)** marked via explicit `[[BEAT:role]]` markers (stripped prior to TTS):
    1. **Paradox / Stakes Hook** (visual surprise + concrete contradiction, zero slow preamble)
    2. **Failed Naive Solution** (*"Why didn't engineers just build X?"* — triggers cognitive curiosity)
    3. **Physical Mechanism ("Aha!" Reveal)** (paired directly with an animated physics simulator)
    4. **Human-Scale Analogy** (translates raw meters/megawatts/tons into intuitive everyday scale)
    5. **Extreme Failure Mode / Hidden Trade-Off** (tension peak + real-world stakes)
    6. **Bridge to Next Chapter** (open curiosity loop carrying retention across chapter joins)
  - **2-Tier Pacing Hierarchy (Resolving 10–18s Narrative Beats vs. 3–6s Visual Pacing):**
    - `<TransitionSeries>` fires purposeful editorial transitions at **Narrative Micro-Beat boundaries (`10–18s`)** or explicit visual sub-beats (`subBeats[]`), while inside any `10–18s` beat `ContinuousCameraStage` keyframes, `MechanismSimKit` stage progressions, or moving B-roll cuts guarantee a fresh visual stimulus every **3–5 seconds** (zero static holds!).
  - Maintain continuous ambient BGM bed across the entire chapter to frame end (`0 dropouts`).
- **Auto-Synced Beat Timeline (`src/lib/autoBeatTimeline.ts` + Alignment in `scripts/gemini_tts_pool.py`):**
  - Upgrade `scripts/gemini_tts_pool.py` to strip `[[BEAT:role]]` markers before TTS, map their exact word indices, and align spoken word/beat boundaries using `GEMINI_TRANSCRIBE_MODEL` (`gemini-transcribe-1` when quota allows, falling back deterministically to punctuation-weighted word timestamps).
  - Emit explicit `beats: [{ id, role, startFrame, endFrame, durationFrames, subBeats? }]` directly in `src/data/<ep>_timeline.json`.
  - Chapter `.tsx` components consume `computeTransitionDurations(ch.beats, transitionFrames)` so beat visuals lock automatically to spoken sentences with **ZERO manual frame arithmetic** (`260+320+... - 7*18`)!

### Pillar 5 — Live Market-Driven Topic Intelligence (`scripts/topic_scout_v2.py` + Canonical Registry)
- **Canonical State Split (Architect Call — Eliminating VPS/Local Drift):**
  - **`data/episode_registry.json` (Git-Tracked Single Source of Truth):** Stores `completedEpisodes[]`, `openingArchetype` per episode (for consecutive non-repetition checks), and `signatureTechniques[]`. Read directly by local `workflows/produce_batch.py`, Critic Gate, and `scripts/topic_scout_v2.py` (and synced to VPS on deploy).
  - **`scripts/topic_scout_v2.py` (Git-Tracked & Deployed to `blueprint-vps:/srv/blueprint-earth-worker/topic_scout.py`):** Produces ephemeral `topic_queue.json` (`out/topic_queue.json` locally; `/srv/blueprint-earth-worker/topic_queue.json` on VPS) preserving backward-compatible keys (`updatedUtc`, `completedEpisodes`, `curatedBacklog`, `rankedCandidates`, `liveFeeds`):
  - **Source 1 — YouTube Engineering Competitor Outlier Feed (100% Free, Zero API Key):** Polls official YouTube channel Atom XML feeds (`/feeds/videos.xml?channel_id=...`) + public watch-page view count metadata for 10 Tier-1 benchmark channels (*Real Engineering, Neo, The B1M, Veritasium, Practical Engineering, Fern, Cleo Abram, Kurzgesagt, MegaBuilds, Mustard*). Computes **Outlier Velocity** (`views / days_since_publish` relative to channel median) to surface themes exploding *right now*.
  - **Source 2 — Google Trends Rising Queries (Free RSS):** Polls Google Trends Daily/Realtime RSS feeds filtered for infrastructure, energy, AI hardware, megaprojects, aerospace, climate engineering, and defense tech keywords.
  - **Source 3 — Reddit Public JSON Signals (Free, Custom User-Agent):** Pulls top weekly posts (`sort=top&t=week`) from `r/engineering`, `r/megaprojects`, `r/energy`, and `r/InfrastructurePorn` to catch emerging engineering feats before mainstream YouTube saturates them.
  - **Automated Scoring & Output (`topic_queue.json`):** Ranks top 10 fresh candidate topics using:
    `TotalScore = 0.40 * MarketVelocity + 0.30 * RPMTier + 0.30 * VisualPhysicsPotential`
    Automatically excludes topics already in `data/episode_registry.json` and recommends the **Top 2–3 market-backed picks** (with exact competitor outlier proof, suggested title, opening archetype, and B-roll keywords) before every batch.

### Pillar 6 — Cloud Render Speed & Anti-Bloat Infrastructure
1. **Sparse-Checkout per Episode (`.github/workflows/render-episode.yml`):**
   - Replace full `actions/checkout@v4` on `bundle` and `render-matrix` jobs with `sparse-checkout` limited to:
     `package.json`, `package-lock.json`, `tsconfig.json`, `remotion.config.*`, `src/`, `scripts/`, `public/audio/sfx/`, `public/media/film_grain_256.png`, `public/media/ep01_thumbs/navy_brush_ribbon.png`, `public/media/<episode>/`, and `public/audio/<episode>/`.
   - Eliminates downloading/bundling old episodes' media as Blueprint Earth grows from Ep04 to Ep50+!
   - *(Note: `src/Root.tsx` will support an optional env-selected or lazy-clean episode registry / episode-specific entry `src/episodes/<ep>/_render_entry.ts` during cloud bundle so `remotion bundle` ONLY bundles the target episode's static assets and code!)*
2. **Chromium & Dependency Caching:**
   - Cache Remotion's headless Chrome binary (`~/.cache/remotion` / `node_modules/.remotion`) via `actions/cache@v4` keyed on `package-lock.json` + OS, avoiding redownloading Chromium across all 8 matrix runners.
3. **Parallel Mastering (`master-16x9` + `master-teasers` jobs) + Faster x264 Preset + Downloader Contract:**
   - Split the single `23m` sequential `master-and-qa` job into two parallel jobs (`master-16x9` uploading `blueprint-<ep>-final-16x9-<run_id>` and `master-teasers` uploading `blueprint-<ep>-final-teasers-<run_id>`) and add `--x264-preset faster` (defaulting to `faster` on CI, `medium` optional locally) to `scripts/master_v5_singlepass.py` while keeping identical `-crf 18`, `-maxrate 18M`, `bt709/bt709`, `-14 LUFS`, and `alimiter=0.79` (`<= -1.0 dBTP`). Expected cloud mastering drops from **`23m` → `~6–8m`**.
   - Update BOTH local `scripts/pull_cloud_artifacts.py` and VPS `/srv/blueprint-earth-worker/pull_and_sync.py` to match the prefix `blueprint-<ep>-final-` (downloading both 16:9 and teaser artifacts seamlessly without breaking single-artifact legacy runs).
4. **Pre-Baked Plate Color Grading & Chapter Weight Balancing:**
   - Bake editorial desaturation/contrast directly into generated plates & B-roll clips during asset prep (`prep_epXX_assets.py` / `broll_fetcher.py`) so Remotion renders ZERO runtime CSS `filter: saturate(...) contrast(...)`.
   - Enforce a **max 1 heavy composited scene (`MapLibre` OR complex multi-mask simulator)** per chapter so all 6 cloud matrix runners finish evenly in **`~12–16m`** (total cloud wall-clock **`~18–22m`** end-to-end!).

---

## 6. `/learn` Persistence Plan (Rules, Skills & Critic Gate)

To ensure every future Blueprint Earth episode enforces v6 automatically while respecting Antigravity's customization budgets:
1. **Update `AGENTS.md`** (`5.7 KB → ~7.8 KB`, well below `24 KB` limit): add hard v6 invariants (Zero Cream Opening Law, Opening Archetype Non-Repetition, 100% Free B-Roll Policy excluding Unsplash video, Grounded Cutouts & >= 2 Physics Simulators per episode, Fast Non-Blur Transitions, Micro-Beat Auto-Timing, Live Market Topic Gate).
2. **Condense & Upgrade `.agents/skills/blueprint-earth-pipeline/SKILL.md`** (`20.3 KB → ~10 KB`): move historical Ep01–Ep03 benchmarks & older Continuous Evolution Log rows into `.agents/skills/blueprint-earth-pipeline/references/evolution-log.md` (progressive disclosure!), leaving `SKILL.md` as a razor-sharp v6 Hybrid Cinema playbook referencing `scripts/broll_fetcher.py`, `scripts/topic_scout_v2.py`, `src/components/v6/`, `src/lib/autoBeatTimeline.ts`, and sparse-checkout cloud rendering.
3. **Upgrade `workflows/produce_batch.py`**: update Producer & Adversarial Art Director Critic Gate (`>= 85/100`) to score & reject any episode that violates v6 (cream opening, < 4 moving B-roll clips, < 2 physics simulators, repeating transitions, floating ungrounded cutouts, or non-market topic).

---

## 7. What's Left to the Builder

- Exact CSS/SVG bezier timing curves, spring stiffness/damping parameters, and helper prop names inside `src/components/v6/*`.
- Exact XML/JSON retry backoff, HTTP timeout values, and FFmpeg crop/scale filter flags inside `scripts/broll_fetcher.py` and `scripts/topic_scout_v2.py`.
- Exact GitHub Actions cache key hashing format and sparse-checkout path syntax inside `.github/workflows/render-episode.yml`.
- Specific episode topic selection for Ep04+ (will be generated live once `topic_scout_v2.py` runs after implementation!).
