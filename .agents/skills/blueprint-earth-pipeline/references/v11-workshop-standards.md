# Blueprint Earth v11 — Audible Music, Crisp Tempo & Tactile Visual Standards (`Ep18+`)

> Progressive-disclosure reference for `AGENTS.md` and `SKILL.md`. Auto-enabled for **`Ep18+`** (`Ep17` remains valid under `--legacy-v10`, `Ep01–Ep16` under legacy `--v9` / `--legacy-v82`).

## 1. Real Studio CC0 Music Bank & Audible Mix (Fixes Ep17 Silent-BGM Bug)
- **8-Track Curated CC0 1.0 Public Domain Bank (`public/audio/bpe_workshop/`, `<= 12 MB`, `manifest.json` `version: "v11"`):**
  - `workshop`: `bgm_curious_workshop.mp3` (*Limit 70*) & `bgm_curious_workshop_b.mp3` (*From Page to Practice*)
  - `focus`: `bgm_blueprint_focus.mp3` (*Chronos*) & `bgm_blueprint_focus_b.mp3` (*Screen Saver*)
  - `tension`: `bgm_tension_probe.mp3` (*Driving Concern*) & `bgm_tension_probe_b.mp3` (*Hidden Truth*)
  - `resolve`: `bgm_discovery_lift.mp3` (*Meditating Beat*) & `bgm_discovery_lift_b.mp3` (*Horizon Flare*)
  - Rebuild/refresh via `scripts/build_workshop_music_bank.py --mode cc0-curated` (or `--mode import-dir` for local private tracks). Every committed public-repo track is strictly verified **CC0 1.0 Universal Public Domain** (zero attribution, zero Content ID, zero vocals, vocal-pocket EQ `-3 dB @ 1.6 kHz`, `-16 LUFS`).
- **Deterministic A/B Rotation:** `episode_audio_builder.py` rotates `variant="a"` / `"b"` per mood across chapters so repeating moods never replay the same track back-to-back.
- **Audible Level & Positive Pause Bloom:**
  - `CinemaAudioBedV10` default `baseBgmVolume = 0.42` (hard floor `>= 0.35` in `audit_v82_pacing.py` v11).
  - Legacy `-40 dB` double-ducking bug is removed: `build_workshop_chapter_bgm()` gently **blooms UP (`+2.1 dB`, `1.28×`)** during visual `pause_windows_sec` and ducks (`0.08×`) ONLY on explicit `dramatic_silence_sec` / `dramaticSilenceWindowsSec` (`0.4–0.8s` pre-twist drops).
  - Zero continuous water/wind ambience loops (`cc0Ambience` remains forbidden).

## 2. Faster, Crisper `Zubenelgenubi` Cadence & Tighter Visual Pauses
- **Voice & Model Lock:** `Zubenelgenubi` on `gemini-3.8-flash-tts` via AI Studio Interactions API (`vertex_mode=False`, fail-closed).
- **WPM Targets:**
  - `DELIVERY_STYLE_PRESETS`: `186–194 WPM` crisp curious forward energy.
  - `bpe_tts_polish.py`: `target_wpm=192.0` (16:9 chapters, audit band **`182–202 WPM`**) and `target_wpm=196.0` (9:16 Shorts, audit band **`186–206 WPM`**), bounded `1.00–1.14×`, `max_silence=0.22s`.
- **Tighter Pause Splicing (`1.0–1.5s`, NEVER `2.2–2.7s`):** Under v11, author `>= 6` crisp visual beat markers `[[PAUSE:1.0]]`–`[[PAUSE:1.4]]` across chapters. `episode_audio_builder.py` clamps spliced holds to `0.85–1.45s` (`0.75–1.25s` in Shorts) and rejects awkward `> 1.6s` narration stalls.

## 3. 2-World "Bright Cyanotype Blueprint + Daylight B-Roll" Identity (`v11.2`, `Ep18+`)
To keep **Blueprint Earth** 100% visually unmistakable (zero overlap with Not Boring Economics' full-screen cream/newspaper identity) and eliminate ugly "frame-inside-frame" boxes, `Ep18+` uses a unified **2-World Bright Architectural Cyanotype Architecture**:
- **World 1 — Living Bright Blueprint Family (`>= 45%` of total shots, target `50–55%`):**
  - ALL motion diagrams, maps, charts, split-flaps, comparisons, and 3D CAD scenes live on a bright, vibrant **3-tone Architectural Cyanotype family** (`BlueprintPaper tone=` with outer dimension-arrow margin rails):
    - `cyanotype` (`#1456A6 → #0E4185`): classic bright blueprint blue for primary diagrams, `BlueprintMapCanvas`, borderless `StagedBlueprintChart`, `SpecimenSpine` (`>= 4` strictly increasing stages).
    - `lit-drafting` (`#1A67B8 → #125096`): luminous cerulean cyanotype for **`BlueprintCompareBeat`** (comparisons & reveals; required `>= 1×` across 16:9 chapters & `>= 1×` `vertical` per Short).
    - `deep-lab` (`#0F3E7E → #0A2D60`): rich royal blueprint for `CadModel3D`, `Blueprint3DFieldStage`/`Blueprint3DCutawayStage`, and peak stress/failure moments.
  - **Borderless Direct-on-Grid Rule (Zero Frame-in-Frame Boxes):** Charts (`StagedBlueprintChart`, default `framed={false}`) and callout/myth annotations (`BlueprintSpecCard`, default `surface="direct-grid"`) draw directly onto the blueprint grid in crisp white (`#F8FAFD`), warm drafting yellow-gold (`#F5C84B`), and coral-red (`#FF5C5C`) with subtle dashed extension guides and corner crop ticks — **never wrap charts or diagrams inside opaque boxes or tilted paper rectangles on top of the blueprint grid** unless intentionally presenting a rare historical patent cutout. Full-screen `<DraftingDeskCompareBeat>` and `<StudioLightCanvas>` remain **forbidden in `Ep18+`**.
- **World 2 — Daylight Real-World Proof (`>= 35%` Live Video B-Roll AND `>= 2` live video B-roll shots per chapter):**
  - Daylight HD footage acts as the natural bright-luma reset every 20–30s (eliminating mid-chapter slide droughts). Static photos stay capped at **`<= 20%`** (`plate_* <= 3×`, `broll_*.mp4 <= 2×`).
- **B-Roll Overlay Richness (`>= 3` overlays/episode + `>= 2` transparent cutouts + `>= 1` v11 tactile diagram):**
  - Mount `BrollStickerCallout`, `BrollFloatingChart`, and `BrollMarkerHighlight` cleanly inside `<RealWorldProofBeat>`'s `children` slot over live HD footage for 2–4s visual punctuation.
  - Use `BlueprintMapCanvas` (merged 2-path `topojson.merge` + `topojson.mesh` `d3-geo`), `BlueprintSplitFlap`, `BlueprintMarkerAnnotate`, and `StagedBlueprintChart` for high-density motion graphics (zero CSS `blur()`, zero `<feTurbulence>`, zero `mixBlendMode: "multiply"`).
- **Layout Guards Inherited from Ep17 Audit:**
  - `ForceVector` defaults to `labelPlacement="above"` so right-edge vectors never clip labels.
  - `Blueprint3DFieldStage` auto-stacks `formula` below `title` whenever combined length exceeds `34` chars on 16:9.
  - `prep_v3_cutouts.py --transparent-alpha` fast-crops native RGBA Nano Banana 3 transparent cutouts cleanly.

## 4. Upgraded 9:16 Shorts Velocity (`<= 3.6s` Hold Ceiling)
- Every 9:16 Short enforces `<= 3.6s` per-shot / subBeat hold ceiling (tightened from `5.0s`), `leadSec == 0.0`, `deliveryPreset: "hook"`, `ShortsParadoxHookV10` (with optional concrete `stickerSrc` + `metricBadge` over bright footage before Phase B's X-ray wipe locks in), `>= 1×` `<BlueprintMechanismBeat vertical />`, and `>= 1×` `<BlueprintCompareBeat vertical />` (zero full-screen cream backgrounds).

## 5. Critic Gate Visual-Density Rule (`Ep18+`)
- The Adversarial Art Director Critic MUST inspect diagram ink fill on every contact sheet and **deduct 8–12 points** for sparse/empty-slide frames (`< 40%` visual canvas density with floating thin lines) or chapters lacking live video B-roll variety.

## 6. v11.3 Upgrades — Decoupled Shorts Tempo, Single-Pass B-Roll, Hybrid 3D/2.5D, Script Skills & Fast Stills (`Ep19+` + `Ep18` Patch)
- **Decoupled Shorts vs Long Tempo:** Keep Long-Form warm & crisp at **`~188 WPM`** (`178–198` band, `max_tempo=1.10`, `max_silence=0.25s`), while slowing Standalone Shorts to **`~176 WPM`** (`168–186` band, `min_tempo=0.96`, `max_tempo=1.06`, `max_silence=0.30s`), **`135–155` spoken words**, `<= 6` numbers, and **`2–3` crisp `0.45–0.65s` micro-pauses** at twists.
- **Single-Pass `6.0–8.5s` B-Roll (Zero `2.5s` Loop Dissolves):** Retire `--seamless-loop` xfade wrapping on moving landscape B-roll (`seamlessLoop: false` default). Fetch **`10–12` single-pass clips** (`6.0–8.5s` each, `CRF 21`, `-maxrate 6M -bufsize 12M`, `maxClipMB <= 4.2`, total `<= 45 MB` on Pass 1 with zero budget-retry squeezes). `RealWorldProofBeat` defaults to `loopVideo={false}` so every B-roll scene plays **1 uncut footage clip** cleanly.
- **NBE-Grade B-Roll Overlay Richness (`>= 6` overlays/ep):** Mount `BrollStickerCallout`, `BrollFloatingChart`, `BrollMarkerHighlight`, or **`BrollKineticStatPill`** on `>= 50%` of B-roll shots `>= 4.5s` (hard floor `>= 6`/ep in `audit_v82_pacing.py`).
- **Hybrid 3D/2.5D Anti-Primitive Rule & High-Contrast Crimson Pill Badges:**
  - `CadModel3D` adds hemisphere + rim lighting, but **ban primitive untextured cylinder/box/sphere 3D blocks**. Use 3D CAD only for genuinely sculpted/curved meshes; use **layered 2.5D transparent Nano Banana cutaway plates + animated SVG vectors** for complex architectural/mechanical cross-sections.
  - Eliminate vibrating red-on-blue text (`#FF5C5C` on `#1456A6`): accented `ForceVector` labels render inside a crisp Signal Crimson pill (`#D91E36` bg + `#FFFFFF` text), and `DimensionLine` supports explicit `side="left"|"right"|"above"|"below"` to prevent inward flips.
  - Enforce **`>= 50%` active visual subject coverage** on every blueprint beat (ban sparse `-45 CM` or lone floating quote-card slides).
- **Mandatory Pre-TTS Script Workflow (`bpe-scriptwriter` + `bpe-script-reviewer`):** Author scripts via `.agents/skills/bpe-scriptwriter/SKILL.md`, run `scripts/audit_script_craft.py --spec out/<ep>_script.json --strict` (`hookscore.py >= 65` on Ch01 + Short1 + Short2, `<= 4` `§15` `-ing` riders, `<= 2` `§4` signposts, `>= 5/6` `"you"` chapters, logical Short loops), and clear fresh-context `bpe-script-reviewer` (`>= 88/100`) BEFORE spending TTS quota.
- **Single-Browser Fast Stills & Zero Cloud Re-Renders (`<= 75 min` Total Cycle):** `render_episode_stills.py` runs `scripts/render_stills_fast.mjs` (1 Chromium boot via `@remotion/renderer` `openBrowser()` + `renderStill()` → ~45–90s vs ~15–20m/round!) and auto-renders **100% of custom `<*Sim mode="...">` & `<SpecimenSpine>` stages** into `sims_audit_grid.png` before Round-1 Critic.

### 6B. Post-EP18 Playback Craft Invariants (Mandatory `Ep19+`)
1. **Zero Static Text-Only Blueprint Slides (`00:36–00:39` & `01:01–01:05` Fix):** Never render a bare text-only `BlueprintSpecCard`, `BlueprintCompareBeat`, or lone `PrimarySourceProofCard` sitting motionless for `4–7s`. Every spec/comparison/source beat MUST include (a) **at least 1 visual companion** (mini animated SVG diagram, scale silhouette, gauge bar, transparent 3D cutout, or live mini-chart achieving `>= 50%` visual canvas fill), AND (b) **progressive staggered text reveal** (`BlueprintSpecCard` defaults `staggerFrames={8}` + pass staggered `revealStartFrame` on Card 2 in 2-card layouts synced to narration).
2. **Mandatory Callout Arrows & Labels on Rotating 3D CAD Scenes (`00:56` Upgrade):** Keep rotating 3D architectural/mechanical models (viewers love live 3D motion), and ALWAYS overlay **`2–4` narration-synced animated pointer arrows + concise labels** (`ForceVector` or SVG CAD leader tags) pointing to specific structural parts and dimensions as the model rotates. Never leave a 3D turntable completely unannotated.
3. **Zero Overlapping Map Pin Labels (`BlueprintMapCanvas`):** `BlueprintMapCanvas` now enforces automatic greedy 2D bounding-box collision avoidance with dashed CAD leader lines (plus optional `labelSide="left"|"right"|"top"|"bottom"` per pin). Still visually verify every map beat on `chapters_grid.png` before cloud render.
4. **Active Visual Motion on Long B-Roll (`>= 4.5s`):** Pair `>= 50%` of B-roll shots `>= 4.5s` with a transient overlay (`BrollStickerCallout`, `BrollKineticStatPill`, `BrollMarkerHighlight`, or `BrollFloatingChart`) so live footage never feels like bare stock filler.

## 7. Automated v11.3 Commands
- `py -3 scripts/audit_script_craft.py --spec out/<ep>_script.json --strict` (pre-TTS anti-slop & hook check)
- `py -3 scripts/episode_audio_builder.py --spec out/<ep>_script.json --lint-only` (auto-v11 at `ep18+`, `--legacy-v10` opt-out)
- `py -3 scripts/audit_v82_pacing.py --episode <ep> --pre-still` (auto-v11 at `ep18+`)
- `py -3 scripts/render_episode_stills.py --episode <ep>` (single-browser `render_stills_fast.mjs` + `sims_audit_grid.png`)
- `py -3 scripts/audit_v82_pacing.py --episode <ep> --check-audio --check-media`
- `node scripts/preflight-public-repo.js` (`0 leaks`)
- `node scripts/next-remote-prompt.js --general` (emits clean plain-text English v11.3 Remote prompt)
