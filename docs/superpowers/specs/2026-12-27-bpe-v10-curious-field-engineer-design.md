# Blueprint Earth v10 — "Curious Field Engineer" Design Specification

- **Status:** Approved (2026-12-27, with First-Class 9:16 Shorts Hook Upgrade & General Remote Prompt)
- **Date:** 2026-12-27
- **Target Repo:** `BlueprintEarth` (`syntheticae/blueprint-earth`) — applies to **`Ep17+`** (zero breaking changes to `Ep01–Ep16`)
- **Selected Approach:** **Option B — Structured v10 Kit + Curated Workshop Music Bank**
- **Creative Identity:** **Curious Field Engineer** (*Veritasium × Real Engineering*) — warm, curious, intelligent yet relaxed; Living Blueprint treated as a discovery workshop rather than a dark corporate slide deck.

> **Public-Repo Hygiene:** This specification contains zero API keys, secrets, `.env` values, VPS hostnames, or private spreadsheet IDs.

---

## 1. Intent & Why

An empirical audit of `Ep12–Ep16` vs Not Boring Economics (NBE) surfaced four root causes behind BPE feeling slower, less cohesive, and more repetitive than NBE:

1. **Slideshow plate repetition (`Ep16`):** Across `Ep16Chapter01.tsx–06.tsx`, `CinemaMediaPlate` appeared **104 times** cycling through only **7 unique static photos** (`plate_substation_500kv_daylight.jpg` **28×**, `plate_control_room_scada.jpg` **21×**, `plate_steam_turbine_hall.jpg` **19×**, `plate_substation_breaker_closeup.jpg` **16×**). Even with v9 components installed, ~70% of the visual runtime felt like a Ken Burns slideshow with disconnected overlays.
2. **Unpolished, sluggish, single-style voiceover:** `Charon` ran at **`121.6–144.3 WPM`** (`Ep16`: `123.5 WPM`, `Ep15`: `144.1 WPM`) vs NBE `Puck` at **`190.0–193.4 WPM`**. BPE had **no `tts_polish` stage** (only `highpass=f=60`), reused one static persona-heavy `style` prompt across all 12 chapter segments, and still allowed silent fallback to `edge-tts` / `gemini-3.8-flash-lite-tts`.
3. **Single-mood dark drone + Ep15 continuous water-ambience leak:**
   - `scripts/sound_design_engine.py` reused one dark D-minor cello + 96 BPM marimba ostinato across every chapter and every episode.
   - **Double-baked ambience bug:** `scripts/sound_design_engine.py:242-246` baked `cc0_ambience_wav` (`amb_waterfall_roar.mp3` / `amb_river_flow.mp3`) directly into `chXX_bgm.mp3` (`* 0.24 * pad_arc`), **and** `src/components/v9/CinemaAudioBedV9.tsx:76-78` played the exact same `ambienceFile` a **second time** at `volume={ambienceVolume}` (default `0.14`, `loop`), bypassing `getBgmVol` entirely. Result: continuous roaring water with zero ducking even during dry blueprint diagrams and studio canvases.
4. **Heavy spec-dump openings:** `Ep16` Ch01 opened with **8 numbers inside its first 50 spoken words** before establishing a physical object or curiosity gap.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- Build an unmistakable, non-monotonous **Living Blueprint + 3-World Contrast + `SpecimenSpine`** visual identity for `Ep17+`.
- Lock **`Zubenelgenubi`** (`gemini-3.8-flash-tts`, fail-closed single-voice lock) at **`173–178 WPM`** with broadcast polish, dynamic per-beat acting styles, and post-TTS `faster-whisper` anti-hallucination checks.
- Replace dark single-mood cello drones and leaking ambience loops with a **4-mood `bpe_workshop/` music bank** plus bounded tactile workshop foley cues (`<= 4.0s`, fade in/out).
- Enforce v10 invariants through **`scripts/audit_v82_pacing.py --v10`** (including `--pre-still`) and **`scripts/episode_audio_builder.py --lint-only --v10`**, and update studio docs so any AI model (including Gemini in Remote Antigravity) reproduces consistent v10 quality on `Ep17+`.

### Non-Goals
- Re-rendering or retrofitting `Ep01–Ep16`.
- Replacing BPE's **real-photo editorial thumbnails** (`BespokeThumbnailV2` stays; navy blueprint thumbnails are explicitly NOT used).
- Replacing custom per-episode `EpXXSims.tsx` physics simulators with a rigid JSON-only player.
- Modifying sibling workspaces (`NotBoringEconomics/`, `HarusnyaHorror/`, `Paijo/`) or resuming `NBH` (`Prototypes/` stays frozen as reference).

### Anti-Goals (Hard Failures Even If Builds Pass)
- **Zero continuous roaring ambience loops** (`waterfall`, `river`, `wind`, `hum`) under narration.
- **Zero double-baked ambience** inside `chXX_bgm.mp3`.
- **Zero `> 3×` static `plate_*.jpg` reuse** per episode.
- **Zero silent fallback** to `edge-tts` or `gemini-3.8-flash-lite-tts` when Gemini TTS keys are exhausted.
- **Zero `--gl=swangle` cloud render regressions** (Remote cycle stays `<= 85 min`; no `<ContactShadows>`, `<Environment>`, bloom, HDRI, `<MeshTransmissionMaterial>`, or wall-clock `useFrame`).
- **Zero public-repo leaks** (`node scripts/preflight-public-repo.js` passes with `0` hits; no `.wav` under `ep02+`, no `.mp4` outside `public/media/`, no files `> 50 MB`, no secrets).

---

## 3. Constraints

- **Runtimes:** Windows PowerShell 5.1 local (`py -3`) and Linux GitHub Actions (`python3`, `--gl=swangle`, `dpr={1}`, `30 fps`, `1920×1080` 16:9 + `1080×1920` 9:16).
- **TTS Quota:** 13 Gemini API keys; **`14` TTS calls/episode** (`12` chapter segments + `2` Standalone Explainer Shorts; `Teaser1` stays retired on `Ep17+`).
- **Repository Weight:** Committed `public/audio/bpe_workshop/` bank capped at **`<= 12 MB`** total (4 × 48 kHz stereo `192 kbps` MP3 loops, with license/provenance/SHA-256 recorded in `public/audio/bpe_workshop/manifest.json`).
- **Broadcast Mastering:** `-14.0 ± 0.5 LUFS`, true peak **`<= -1.5 dBTP`** (via `192 kHz` 4× oversampled limiter on **both** 16:9 Master and 9:16 Shorts), true mixed-master **`LRA >= 4.0 LU`**.

---

## 4. Approaches Considered

| Approach | Summary | Tradeoff | Decision |
|---|---|---|---|
| **Option A — Surgical Core + Procedural Synth** | Lock `Zubenelgenubi`, polish script, fix ambience leak, replace Python cello synth with lighter procedural synths, port `Living Blueprint` + basic lint caps. | Fastest & \$0, but procedural synth still feels less warm/produced than curated tracks, and free-form TSX leaves room for AI drift back into slideshows. | Rejected |
| **Option B — Structured v10 Kit + Curated Workshop Music Bank** | Everything in Option A, **plus** a permanent 4-track `bpe_workshop/` music bank, `SpecimenSpine`, 3 typed 3-World shot wrappers, strict `--v10` gates, and updated cross-model docs while keeping custom `EpXXSims.tsx`. | Moderate upfront build, then reusable across `Ep17+` with high cross-model consistency and zero YPP-template rigidity. | **Picked by user** |
| **Option C — Full JSON Declarative Engine** | Remove TSX chapters; AI outputs only `epXX_scene.json` into a single generic player. | Most rigid cross-model parity, but cannot express bespoke physics sims cleanly, risks YouTube "inauthentic/templated" review, and requires heavy pipeline refactor. | Rejected |

---

## 5. Pillar 1 — Voice, Pacing & Anti-Leak Audio Engine

### 5.1 Strict Single-Voice Lock & Anti-Hallucination Guard
- Files: `scripts/gemini_tts_pool.py`, `scripts/episode_audio_builder.py`
- Lock constants:
  - `LOCKED_BPE_V10_VOICE = "Zubenelgenubi"` (selected by user from the 5-voice audition spike; distinct from NBE's `Puck` and legacy BPE's `Charon`)
  - `LOCKED_BPE_V10_MODEL = "gemini-3.8-flash-tts"`
- Default `strict_single_voice=True` for v10 (`Ep17+`):
  - **AI Studio Interactions API only (`vertex_mode=False`) *[Our Call]*:** Disallow `vertex_mode=True` (`generate_content` passes `contents=f"{style}: {text}"` as raw text, risking spoken style leaks and losing `speech_metadata.style` control).
  - When all 13 keys return `429`/exhausted, raise **`DailyQuotaExhaustedError`** with countdown to `00:00 PST / 15:00 WIB` reset — **never** silently fall back to `edge-tts` or `gemini-3.8-flash-lite-tts`. Keep legacy fallback opt-in only (`strict_single_voice=False`) for backward compatibility with older scripts.
- **Post-TTS `faster-whisper` guard** (inside `episode_audio_builder.py` right after polishing and before saving segment cache):
  - Check `0.88 <= heard_words / expected_words <= 1.12` and `literalTagLeak == False` (verify tags like `"short pause"` were not read aloud).
  - Auto-retry once on drift/leak; fail loudly if the retry also fails (catches Gemini hallucinations in `~15s` instead of after a full render cycle).
- **Real `[[PAUSE:1.8..2.2]]` silence splicing *[Our Call]*:** Previously `gemini_tts_pool.py:382` stripped `[[PAUSE:...]]` without inserting silence, so **Ep16** reached only `2.90 LU` output LRA despite `9.31 LU` BGM LRA. In v10, `episode_audio_builder.py` splices real silence (`1.8–2.2s` PCM zeros with `20ms` micro-fades) into the polished WAV at the corresponding `faster-whisper` word boundaries (shifting subsequent word/beat timestamps forward cleanly, keeping total TTS calls at `14`). Stage A `silenceremove=stop_duration=0.30` runs **before** splicing so dead gaps tighten while intentional reveal holds remain intact.
- **Timeline telemetry additions (`epXX_timeline.json`):** Persist explicit `voice`, `wpm`, `musicMood`, and `deliveryPreset` on **both** chapter segments and `shorts{}` entries (legacy `ep16_timeline.json` lacked `voice`/`wpm` and `shorts[].segments[]`).

### 5.2 Documentary Audio Polish (`scripts/bpe_tts_polish.py`)
Create a dedicated reusable polish module modeled on NBE's `tts_polish.py` but tuned for BPE's Curious Field Engineer warmth:
- **Stage A (Trim dead air, preserve breaths):**
  `highpass=f=65,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.04:stop_periods=-1:stop_duration=0.30:stop_threshold=-42dB`
- **Stage B (Natural-speed targeting, *[Our Call]*):**
  Measure trimmed WPM (`expected_words / (trim_sec / 60.0)`), then compute bounded tempo:
  `atempo = clamp(175.0 / trim_wpm, 0.98, 1.08)` -> target **`173–178 WPM`** (audition spike confirmed `Zubenelgenubi` read `171.5 WPM` raw / `~178 WPM` trimmed at `0.30s`, so `atempo` lands at a virtually untouched `0.99–1.02×` — noticeably snappier than the `0.96×` / `169.2 WPM` audition preview while remaining clearly calmer than NBE's `190–193 WPM`).
- **Warm Broadcast EQ & Output:**
  `equalizer=f=150:width_type=q:w=1.0:g=1.2,equalizer=f=280:width_type=q:w=1.2:g=-1.4,equalizer=f=3200:width_type=q:w=1.2:g=1.6,alimiter=limit=0.95,apad=pad_dur=0.14`
  -> `48 kHz` stereo PCM16 WAV (intermediate in `out/`), encoded to `256 kbps` MP3 in `public/audio/<ep>/`.

### 5.3 Dynamic Per-Segment Delivery Presets
Short acting/pace directions ONLY (per Gemini 3.8 TTS best practice — zero persona/age/gender blocks inside `style`, and explicitly **banning** `"measured documentary pace"`, which slowed Gemini 3.8 TTS to `~118 WPM` during the spike). Script JSON segments specify `deliveryPreset` (default `"workshop"`, optional raw `style` override):

| Preset | When Used | `speech_metadata.style` |
|---|---|---|
| `hook` | `Ch01` opening, `Short1`/`Short2` Beat 01 | `"intrigued, warm, crisp conversational energy around 172 WPM, brisk forward pull, subtle lift on the paradox"` |
| `workshop` | Default explanation / blueprint dissection | `"warm, curious, relaxed practical engineer around 170 WPM, clear conversational wonder, natural emphasis on discoveries"` |
| `tension` | Failure cascades, breaking points, crisis | `"focused, taut, earnest intensity around 168 WPM, crisp consonants, grounded weight on stakes without shouting"` |
| `resolve` | Takeaways, modern breakthroughs, loop ending | `"warm, satisfied, conversational clarity around 168 WPM, gentle lift of wonder on the final insight"` |

### 5.4 Curated 4-Track Workshop Music Bank (`public/audio/bpe_workshop/`)
Replace the dark D-minor cello synth with 4 permanent, commercial-safe instrumental loops (`<= 12 MB` total, 48 kHz stereo `192 kbps` MP3, seamlessly crossfade-looped) tracked in `public/audio/bpe_workshop/manifest.json` (`id`, `file`, `mood`, `bpm`, `durationSec`, `license`, `sourceUrlOrGenerator`, `sha256`):
- `bgm_curious_workshop.mp3` (`musicMood: "workshop"`, default — warm, curious, modern discovery groove)
- `bgm_blueprint_focus.mp3` (`musicMood: "focus"` — clean minimal pulse for CAD cutaways & math comparisons)
- `bgm_tension_probe.mp3` (`musicMood: "tension"` — taut modern engineering pulse, zero horror cello)
- `bgm_discovery_lift.mp3` (`musicMood: "resolve"` — warm, uplifting resolution for final chapter/payoff)

**Sourcing Priority (*[Our Call]*):**
1. **Verified CC0 / Public Domain** instrumental tracks (Wikimedia Commons / Internet Archive / FreePD — \$0, audited for clean vocal pocket `300 Hz–3.5 kHz` and seamless looping).
2. **`lyria-4` / `lyria-3.5`** (one-time ~\$0.40 total generation for 4 permanent tracks) **only** if a paid-tier key is explicitly supplied by the user.
3. **Fallback:** Brand-new acoustic-plucked / warm electric-piano workshop groove generator inside `sound_design_engine.py` (retiring the dark D-minor cello recipe).

**Chapter BGM Mixer (`scripts/episode_audio_builder.py` + `scripts/sound_design_engine.py`):**
- Maps each chapter's `musicMood` to its bank track, crossfade-loops cleanly to chapter duration, applies vocal-pocket EQ (`equalizer=f=1500:width_type=q:w=0.8:g=-2.5`), carves smooth cosine breath dips (`-20 dB`) around `[[PAUSE:1.8..2.2]]` and climax reveals so mixed-master `LRA >= 4.0 LU`, and sets **`allow_baked_ambience=False`** by default in v10 so ambient loops are never baked into BGM.

### 5.5 Anti-Leak Playback (`src/components/v10/CinemaAudioBedV10.tsx`) & Workshop Foley
- **Compile-time Ep15 fix:** `CinemaAudioBedV10` intentionally **omits** `ambienceFile` and any infinite ambient `<Audio loop />` prop.
- Props: `narrationFile`, `bgmFile`, `pauseWindowsSec?`, `transitionTriggers?`, `openingSting?`, `baseBgmVolume?` (default `0.22`, ducking to `0.10` factor inside `pauseWindowsSec`), `sceneFoleyCues?` where each cue is `{ startFrame: number; durationFrames: number; file: string; volume?: number; fadeFrames?: number }` — runtime-clamped to `durationFrames <= 120` (`4.0s`), `volume <= 0.16`, linear fade-in/out `>= 10` frames.
- Add 4 procedural workshop micro-foley WAVs to `public/audio/sfx/` via `sound_design_engine.py`: `chalk_draw.wav`, `caliper_click.wav`, `breaker_snap.wav`, `blueprint_unfold.wav`.

### 5.6 Mastering (`scripts/master_v5_singlepass.py`)
`scripts/master_v5_singlepass.py:119` already applies the `192 kHz` 4× oversampled true-peak limiter (`alimiter=limit=0.70:attack=0.5:release=30:level=disabled`, `<= -1.5 dBTP`) to **both** 16:9 Master (`youtube`) and 9:16 Standalone Shorts (`reels`). Under v10, keep that shared limiter ceiling and `measure_output_ebur128` verification pass, and confirm post-mastered `output_lra >= 4.0 LU` (driven by §5.1's real spliced `1.8–2.2s` reveal silences + §5.4's `-20 dB` BGM breath dips). If linear `loudnorm` still compresses peaks slightly during final integration, the builder may tune `target_lra` / BGM bed depth during mastering without violating `-14.0 ± 0.5 LUFS` or `<= -1.5 dBTP`.

---

## 6. Pillar 2 — Visual Identity: Living Blueprint, 3-World Contrast & `SpecimenSpine`

All new components live in `src/components/v10/` (re-exported via `src/components/v10/index.ts`), accept `vertical?: boolean` (`SAFE_9X16`), use deterministic `useCurrentFrame()` animations only (zero `Math.random()`, zero CSS `blur()`, zero wall-clock `useFrame`), and reuse BPE brand constants from `src/design/tokens.ts`.

### 6.1 3-World Visual Budget (*[Our Call]*)
| World | Target Share (Hard Gate) | Palette & Surface | Narrative Role |
|---|---|---|---|
| **World 1 — Living Blueprint Navy** | `45–50%` (`>= 40%`) | `#0E2A4D` cyanotype paper, `#F4F1EA` bone-white CAD strokes (`1.5 / 2.5 / 4px`), `24/120px` grid; `#C81E1E` (`#EB4A4A` small text) strictly for stress/failure (`<= 15%` area); optional `#C89B54` brass strictly for measurement | Cutaways, flow/stress mechanisms, 3D CAD, `SpecimenSpine` |
| **World 2 — Bright Drafting Desk / Studio** | `20–25%` (`>= 15%`) | `#F4F1EA` / `#F7F6F2` warm paper + `#0E2A4D` / `#111318` ink | Pattern-break every 60–90s: human-scale math, failed naive fix vs real physics, primary-source proof cards |
| **World 3 — Real-World Proof** | `25–30%` (static photo `<= 30%`) | Daylight-balanced Full-HD `broll_*.mp4` (`<= 2×/ep`) + real `plate_*.jpg` (**hard cap `<= 3×/ep`**) | Grounding proof anchors, opening reality check, loupe zoom details |

### 6.2 Ported Primitives (from `Prototypes/src/living-blueprint/`)
Copy and adapt into `src/components/v10/` (keeping zero dependency on `Prototypes/`):
- `BlueprintPaper.tsx` (cyanotype radial wash `#0E2A4D` → `#0A1F3A`, `24/120px` grid, subtle drafting border/ticks — no heavy SVG noise filters; **keep approved `#0E2A4D` brand navy *[Our Call]*** rather than shifting to `#163C6B`)
- `DrawOnPath.tsx`, `DimensionLine.tsx`, `ForceVector.tsx`, `CalloutTag.tsx`, `MechanismPanel.tsx`
- `CadModel3D.tsx` ***[Our Call]*:** Note that `Prototypes/src/living-blueprint/CadModel3D.tsx` hardcoded `SpillwayAssembly`; do **not** hardcode it in `BlueprintEarth`. Build `src/components/v10/CadModel3D.tsx` as a **generic R3F shell** on `BlueprintPaper` (camera lerp, `clippingPlanes`, `dpr={1}`, `<Edges />` helper, zero forbidden R3F effects) accepting custom `children` from each episode's `EpXXSims.tsx`, while keeping existing `src/components/v9/Blueprint3DCutawayStage` (5 presets) & `Blueprint3DFieldStage` (4 modes) re-exported for preset reuse. Keep `SpillwayAssembly` strictly inside the `BpeV10Showcase` fixture.

### 6.3 Signature Motif — `SpecimenSpine.tsx`
Recurring hero blueprint dossier for each episode (`specimenCode`, `specimenName`, `stages: Array<{ id: string; label: string; metric?: string }>`, `activeStageIndex`, `stressLevel: number` `0..1`, `renderSpecimenSvg: (stageIndex: number, progress: number) => React.ReactNode`, `vertical?: boolean`).
- Must appear in **`>= 4` chapters** per episode with strictly advancing `activeStageIndex` as the viewer dives deeper into the structure/failure mechanism.

### 6.4 Three Typed Shot Templates
1. **`BlueprintMechanismBeat`:** Wraps `BlueprintPaper` + `DWG NO.` corner stamp + safe title zone + SVG/3D diagram slot + optional `MechanismPanel` + timed `CalloutTag`/`ForceVector`/`DimensionLine` overlays.
2. **`DraftingDeskCompareBeat`:** Warm bright `#F4F1EA` drafting desk canvas with subtle millimeter ruler margin framing `VisualMultiplicationStage`, naive-vs-real side-by-side comparison, or `PrimarySourceProofCard`.
3. **`RealWorldProofBeat`:** Daylight Full-HD B-roll or real photo plate with optional `CircularMagnifierLoupe` and restrained 1-line field stamp (zero dark vignette crush).

**Thumbnails:** Retain `BespokeThumbnailV2` real-photo editorial style (`0–4` words, `0%` title overlap, bottom-right `320px` safe zone).

### 6.5 9:16 Shorts Pattern-Interrupt Hook Upgrade (`ShortsParadoxHookV10.tsx`)
Empirical review of `Ep16Short1Vertical.tsx` and `Ep16Short2Vertical.tsx` exposed why Shorts hooks felt flat: Beat 01 held shots for `4.1s` each (too slow for the `1.5–2.5s` Shorts swipe window), reused `CinemaAudioBedV9` with looping ambience, lacked a frame-0 Living Blueprint X-ray / split-tension pattern-interrupt, and had no opening-sentence lint on Shorts.

Add **`src/components/v10/ShortsParadoxHookV10.tsx`** (`1080×1920`, `0–4.5s` / `0–135f`):
- **Phase A (`0–1.8s`, `f0–54`):** Full-bleed daylight HD B-roll or real photo + animated **Living Blueprint X-Ray Scan-Line Wipe** (`clipPath` revealing `#0E2A4D` CAD overlay) **or** **Split-Tension Counter Slam** + 2–4 word paradox headline positioned cleanly inside `SAFE_9X16` (above the bottom `karaoke9x16` caption band).
- **Phase B (`1.8–3.6s`, `f54–108`):** Snap-zoom + crimson `ForceVector` / `CalloutTag` locking straight onto the physical contradiction, paired with crisp frame-0 and ~frame-54 workshop micro-foley hits (`breaker_snap.wav` / `sub_drop.wav`).
- **3-World Shorts parity:** Every `EpXXShort*Vertical.tsx` carries the same Living Blueprint identity as the 16:9 Master (`>= 1×` `BlueprintMechanismBeat` `vertical` + `>= 1×` `DraftingDeskCompareBeat` `vertical`).

---

## 7. Pillar 3 — Script Gates, Automated v10 Audit & Cross-Model Docs

### 7.1 Pre-TTS Script Lint (`scripts/episode_audio_builder.py --lint-only --v10`)
Keep `14` TTS calls (`12` ch + `2` Standalone Shorts, `Teaser1` retired). **Auto-enable v10 when `ep_num >= 17` or `pipelineVersion == "v10"` *[Our Call]*** (matching existing `audit_v82_pacing.py:647` precedent for v9 at `ep_num >= 15`), with an explicit `--legacy-v9` opt-out strictly for legacy regression fixtures (e.g., update `tests/test_v92_efficiency.py:287-291`'s `"ep17"` test fixture to pass `--legacy-v9` or `pipelineVersion: "v9.2"`). Also replace `"Charon"` defaults at `episode_audio_builder.py:339,458` with `Zubenelgenubi` under v10. Under v10, promote these from warnings to **hard errors**:
- `openingNumbersFirst60w <= 2`
- `contractionRatePct >= 55%`
- `avgWordsPerSentence <= 19.0`
- `emDashes <= 6`
- Every chapter **and** Short defines `musicMood` in `{"workshop", "focus", "tension", "resolve"}`
- Every chapter & Short leaves `cc0Ambience` absent/`null` (hard error if set under v10)
- **Shorts hook gates:** `Short1` & `Short2` opening sentence `<= 16` spoken words, `<= 2` numbers in the opening sentence, concrete physical object before specs, `leadSec == 0.0` (voice hits frame `0–3`), and `deliveryPreset: "hook"` on Beat 01 / opening segment

### 7.2 Automated v10 Audit (`scripts/audit_v82_pacing.py --v10` & `--v10 --pre-still`)
Extend `audit_v82_pacing.py` cleanly (auto-enabling v10 at `ep_num >= 17` unless `--legacy-v9` or `--legacy-v82` is passed, preserving `--v9` behavior for `Ep15–Ep16`). Under v10:
1. **Inherited v9.2 symbol aliasing *[Our Call]*:** In `audit_v9_craft`, treat `SpecimenSpine` as satisfying `SpatialProgressAnchor`, `CadModel3D` as satisfying `Blueprint3D*`, and `DraftingDeskCompareBeat` as satisfying `StudioLightCanvas`/`VisualMultiplicationStage` (no redundant double-mounting).
2. **Intentional pause exemption in `audit_timeline_sync`:** Exempt silence spans matching declared `pauses[]` / `pauseWindowsSec` (`1.8–2.2s` reveal holds) from the `maxInternalSilenceSec > 1.6s` dead-air error, while keeping `<= 1.6s` enforced outside declared pause anchors.
3. **World-aware brightness gate *[Our Call]*:** Keep the episode average `mean luma >= 65.0` floor, **but** exempt tagged World 1 `BlueprintPaper` (`#0E2A4D`, `Y = 38.6`) stills from the `<= 35%` murky (`< 52.0`) tile cap — enforcing the `< 52.0` murky cap strictly on **World 3 real-world photo/B-roll stills** (so approved navy cyanotype never auto-fails while dark stock photos stay blocked).
4. **Static plate anti-slideshow cap (per-shot deduplication *[Our Call]*):** Parse each shot block inside `MultiAngleShotDirector` and count **distinct shot placements** of each `plate_*.jpg`/`.png` (deduplicating paired `CircularMagnifierLoupe` background+loupe uses and `videoSrc` fallback `imageSrc` inside the same shot). Any plate placed in **`> 3` distinct shots** across `EpXXChapter*.tsx` -> **hard error**.
5. **3-World shot ratio (by directed shot count *[Our Call]*):** World 1 (`BlueprintMechanismBeat` / sims / `CadModel3D` / `SpecimenSpine`) `>= 40%`; World 2 (`DraftingDeskCompareBeat` / `StudioLightCanvas` / `VisualMultiplicationStage` / `PrimarySourceProofCard`) `>= 15%`; static photo shots (either `CinemaMediaPlate` OR `RealWorldProofBeat` without `videoSrc`) `<= 30%`.
6. **`SpecimenSpine` progression:** Mounted in `>= 4` chapters with strictly increasing `activeStageIndex` values.
7. **Voice & WPM lock (chapters + Shorts *[Our Call]*):** Every chapter segment and Short uses `gemini:gemini-3.8-flash-tts:aistudio` (no `vertex`, no `lite`, no `edge-tts`) and `voice == "Zubenelgenubi"`, with chapter average WPM in **`164 <= WPM <= 184`** and Shorts WPM in **`168 <= WPM <= 188`**.
8. **Anti-leak audio check:** Every chapter mounts `CinemaAudioBedV10` (`0` `CinemaAudioBedV9`, `0` `ambienceFile` props, `0` `ambienceFile` fields in timeline JSON), and every `sceneFoleyCues` entry satisfies `durationFrames <= 120` and `volume <= 0.16`.
9. **v9.3 carryovers:** Static `fgBottomPx >= 615` vertical `DepthLayeredHero` check + `ffprobe nb_read_frames >= 60` check on episode B-roll clips.
10. **9:16 Shorts hook & 3-World parity:** Every `EpXXShort*Vertical.tsx` mounts `ShortsParadoxHookV10` (ensuring `>= 3` visual beats in the first `5.0s` and first pattern-interrupt `< 2.5s`), mounts `CinemaAudioBedV10` (`0` `CinemaAudioBedV9`, `0` `ambienceFile`), uses `Zubenelgenubi` (`168–188 WPM`), and includes `>= 1×` `BlueprintMechanismBeat` (`vertical`) + `>= 1×` `DraftingDeskCompareBeat` (`vertical`).

### 7.3 Studio Documentation Sync
Update `AGENTS.md` (`< 24,000` bytes), `.agents/skills/blueprint-earth-pipeline/SKILL.md` (`<= 12,500` bytes), `.agents/skills/blueprint-earth-pipeline/references/voice.md`, `scripts/next-remote-prompt.js` (emitting reusable v10 Remote Antigravity prompts), and add `.agents/skills/blueprint-earth-pipeline/references/v10-workshop-standards.md` so Remote Antigravity / Gemini runs `Ep17+` on v10 automatically without prompt drift.

---

## 8. Verification Plan

1. **Typecheck & Lint:** `npm run typecheck` (`tsc --noEmit`) + `eslint` on `src/components/v10/`.
2. **Unit & Negative Gate Tests (Python):** Test `bpe_tts_polish.py` (bounds & WPM), `episode_audio_builder.py --lint-only --v10` (fails on `cc0Ambience`, `openingNumbersFirst60w > 2`, missing `musicMood`), `gemini_tts_pool.py` (fails closed with `DailyQuotaExhaustedError` when keys exhausted; rejects fallback), and `audit_v82_pacing.py --v10` (negative fixtures confirm `4×` `plate_*`, `ambienceFile`, `< 4` `SpecimenSpine` chapters, and non-`Zubenelgenubi` voice all hard-fail).
3. **Visual `--gl=swangle` QA (`BpeV10Showcase`):** Render 16:9 and 9:16 proof stills for `BlueprintMechanismBeat`, `DraftingDeskCompareBeat`, `RealWorldProofBeat`, `SpecimenSpine`, and `CadModel3D` to confirm framing, color restraint, safe margins, and fast software WebGL render.
4. **Public-Repo Security Gate:** `node scripts/preflight-public-repo.js` passes with `0` leaks and `bpe_workshop/` `<= 12 MB`.
5. **Live End-to-End Check:** Full `Ep17` cycle proves `LRA >= 4.0 LU`, `<= -1.5 dBTP` (16:9 + 9:16), `173–178 WPM` narration, zero continuous ambient noise, and Remote cycle `<= 85 min`.

---

## 9. Explicit Calls & Builder Freedom

### `[Our Call]` Decisions Made for User Review
1. **Exact tempo band:** `Zubenelgenubi` targeted at **`173–178 WPM`** (`atempo` clamped `0.98–1.08×`, `0.30s` silence trim; Shorts allowed `168–188 WPM`) — slight nudge above the `0.96×` / `169.2 WPM` audition preview, cleanly below NBE's `190–193 WPM`, strictly over AI Studio Interactions API (`vertex_mode=False`).
2. **Real reveal silence splicing for `LRA >= 4.0 LU`:** Splice actual `1.8–2.2s` PCM silences at `[[PAUSE:...]]` word boundaries post-polish (exempting intentional holds from the `1.6s` dead-air lint) so Ep16's `2.90 LU` bottleneck is truly fixed.
3. **Keep approved `#0E2A4D` cyanotype navy:** Exempt World 1 `BlueprintPaper` stills from the `< 52.0` murky tile cap (keeping `mean luma >= 65.0` overall and `< 52.0` enforced on World 3 real photos/B-roll).
4. **4-track music bank sourcing priority:** CC0/PD verified tracks (`\$0`) first -> `lyria-4`/`lyria-3.5` only if paid key supplied -> upgraded acoustic workshop synth fallback (no dark cello).
5. **3-World & audit contracts:** Living Blueprint `>= 40%`, Bright Drafting Desk `>= 15%`, static photo `<= 30%` (by directed shot count, deduplicating loupe/fallback pairs), `plate_*` `<= 3×/ep`, generic `CadModel3D` R3F shell, v10 auto-enabled at `ep_num >= 17` (`--legacy-v9` opt-out for old fixtures), zero retrofits to `Ep01–Ep16`.

### Left to the Builder (During Planning / Implementation)
- Exact CSS spacing, stroke animations, and ruler tick aesthetics inside the 3 shot wrappers and `SpecimenSpine`.
- Exact Python implementation of the fallback acoustic-plucked/Rhodes workshop groove generator if CC0 track candidates fail vocal-pocket auditing.
- Exact `BpeV10Showcase` fixture subject (reusing cavitation cutaway geometry or neutral test shape).
- Exact FFmpeg filtergraph tuning so `LRA >= 4.0 LU` is reliably hit on both 16:9 and 9:16 exports without audible pumping.
