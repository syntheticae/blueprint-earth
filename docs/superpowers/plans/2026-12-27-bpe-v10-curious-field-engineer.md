# Blueprint Earth v10 ("Curious Field Engineer") Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and verify the Blueprint Earth v10 ("Curious Field Engineer") audio, visual, Shorts-hook, automated audit, and cross-model docs upgrade for `Ep17+` without modifying `Ep01–Ep16` or sibling repos.

**Architecture:** Pair a strict `Zubenelgenubi` AI Studio TTS pipeline (`173–178 WPM` 16:9 / `168–188 WPM` Shorts, `bpe_tts_polish.py`, real `[[PAUSE:1.8..2.2]]` silence splicing, and a 4-track `public/audio/bpe_workshop/` music bank with zero continuous ambience loops) with a typed `src/components/v10/` Living Blueprint kit (`BlueprintPaper`, generic `CadModel3D` shell, `SpecimenSpine`, 3-World shot wrappers, `CinemaAudioBedV10`, and `ShortsParadoxHookV10`), enforced automatically for `ep_num >= 17` by `episode_audio_builder.py` and `audit_v82_pacing.py`.

**Tech Stack:** Remotion `4.0.549`, React `19.3.1`, TypeScript `5.9.3`, Three.js `0.187.0` / `@react-three/drei` `10.7.9` (`--gl=swangle`, `dpr={1}`), Python 3 (`py -3` on Windows / `python3` on Linux), FFmpeg, `faster-whisper`, Node `test` runner, `unittest`.

**Spec:** `docs/superpowers/specs/2026-12-27-bpe-v10-curious-field-engineer-design.md`

## Global Constraints

- **Target scope:** `Ep17+` only; zero breaking changes or retrofits to `Ep01–Ep16`, sibling repos, or `Prototypes/`.
- **Voice lock:** `LOCKED_BPE_V10_VOICE = "Zubenelgenubi"`, `LOCKED_BPE_V10_MODEL = "gemini-3.8-flash-tts"`, AI Studio Interactions API only (`vertex_mode=False`), fail-closed `DailyQuotaExhaustedError` (no `edge-tts` or `gemini-3.8-flash-lite-tts` fallback under v10).
- **Tempo & TTS budget:** `14` TTS calls/ep (`12` ch + `2` Standalone Explainer Shorts; `Teaser1` retired); `173–178 WPM` target (`164 <= WPM <= 184` audit gate) for 16:9, `168–188 WPM` for Shorts; `atempo` clamped `0.98–1.08×` after `0.30s` silence trim.
- **Anti-leak audio:** `0` continuous ambience loops (`waterfall`/`river`/`wind`/`hum`), `allow_baked_ambience=False`, `CinemaAudioBedV10` omits `ambienceFile`, `sceneFoleyCues` clamped `<= 120` frames (`4.0s`) and `volume <= 0.16` with `>= 10f` fade in/out.
- **Music bank & mastering:** `public/audio/bpe_workshop/` `<= 12 MB` total (4 × 48 kHz stereo `192 kbps` MP3 + `manifest.json`); `-14.0 ± 0.5 LUFS`, `<= -1.5 dBTP` (`192 kHz` 4× oversampled limiter on both 16:9 and 9:16), true mixed-master `LRA >= 4.0 LU`.
- **Visual identity:** Brand navy `#0E2A4D` → `#0A1F3A`, bone white `#F4F1EA` (`1.5 / 2.5 / 4px` strokes, `24/120px` grid), Signal Crimson `#C81E1E` (`#EB4A4A` small text) strictly for stress/failure (`<= 15%` area), optional brass `#C89B54`; `BespokeThumbnailV2` real-photo editorial thumbnails kept.
- **Anti-slideshow & 3-World floors:** World 1 Living Blueprint `>= 40%`, World 2 Bright Drafting Desk `>= 15%`, static photo shots `<= 30%` (by directed shot count), `plate_*` reuse `<= 3×/ep` (deduplicated per shot), `SpecimenSpine` in `>= 4` chapters with strictly increasing `activeStageIndex`.
- **9:16 Shorts hook:** `ShortsParadoxHookV10` on Beat 01 (`>= 3` visual beats in `0–5s`, first interrupt `< 2.5s`), `leadSec == 0.0`, opening sentence `<= 16` words & `<= 2` numbers, `deliveryPreset: "hook"`, plus `>= 1×` `BlueprintMechanismBeat` (`vertical`) and `>= 1×` `DraftingDeskCompareBeat` (`vertical`).
- **Cloud WebGL & repo hygiene:** `--gl=swangle`, `dpr={1}`, zero `<ContactShadows>`, `<Environment>`, `<MeshTransmissionMaterial>`, bloom, HDRI, `useFrame`, `Math.random()`, or CSS `blur()`. `node scripts/preflight-public-repo.js` passes with `0` leaks. `AGENTS.md < 24,000` bytes; `SKILL.md <= 12,500` bytes.
- **Shell invocations:** Local Windows uses `py -3`; Linux uses `python3`.

## Review Focus

1. **Empty/near-zero WAV or punctuation-only text passed to `bpe_tts_polish.py`:** `silenceremove` could shrink audio near `0s` and cause division-by-zero WPM — guard against `trim_sec <= 0.05` / `expected_words <= 0` and pin with a unit test in **Task 1**.
2. **Multiple `[[PAUSE:...]]` markers inside a single segment:** inserting silence at marker #1 shifts sample offsets for marker #2 and all downstream word/beat timestamps — accumulate splice offsets monotonically and pin with a multi-pause unit test in **Task 2**.
3. **Oversized or overly loud `sceneFoleyCues` (or cues past chapter end) passed to `CinemaAudioBedV10`:** runtime helper must clamp `durationFrames <= 120`, `volume <= 0.16`, `fadeFrames >= 10` (and `<= durationFrames / 2`) — pin with contract/unit tests in **Task 4**.
4. **`plate_*` double-counting inside `CircularMagnifierLoupe` and `videoSrc` fallback `imageSrc`:** raw regex counting burns 2–3 uses on one shot — deduplicate per `MultiAngleShotDirector` shot block and pin both a compliant loupe+fallback fixture (PASS) and a 4-shot duplicate fixture (FAIL) in **Task 5**.
5. **Existing `tests/test_v92_efficiency.py` (`"ep17"` fixture + `AGENTS.md`/`SKILL.md` byte budgets):** auto-enabling v10 at `ep_num >= 17` or expanding docs breaks CI unless the legacy fixture opts into `pipelineVersion: "v9.2"` and docs stay inside byte limits — update in **Task 2** and verify full suite in **Task 7**.

---

### Task 1: Documentary TTS Polish & Strict `Zubenelgenubi` Single-Voice Lock

**Files:**
- Create: `scripts/bpe_tts_polish.py`
- Modify: `scripts/gemini_tts_pool.py`
- Test: `tests/test_v10_audio_polish.py`

**Interfaces:**
- Produces in `scripts/bpe_tts_polish.py`:
  - `polish_bpe_narration(in_wav: Path, out_wav: Path, expected_words: int, target_wpm: float = 175.0, min_tempo: float = 0.98, max_tempo: float = 1.08, max_silence: float = 0.30, silence_db: float = -42.0) -> dict[str, Any]` (returns `ok`, `inSec`, `trimSec`, `outSec`, `tempo`, `outWpm`, `eqApplied`)
- Produces in `scripts/gemini_tts_pool.py`:
  - `LOCKED_BPE_V10_VOICE = "Zubenelgenubi"`
  - `LOCKED_BPE_V10_MODEL = "gemini-3.8-flash-tts"`
  - `DailyQuotaExhaustedError(RuntimeError)`
  - `DELIVERY_STYLE_PRESETS: dict[str, str]` with keys `"hook"`, `"workshop"`, `"tension"`, `"resolve"` (using exact strings from Spec §5.3; zero `"measured documentary pace"`)
  - `synthesize_segment(..., strict_single_voice: bool = False) -> dict[str, Any]` (when `True`: forces `voice=LOCKED_BPE_V10_VOICE`, `model=LOCKED_BPE_V10_MODEL`, `vertex_mode=False` only, raises `DailyQuotaExhaustedError` with `00:00 PST / 15:00 WIB` countdown when all keys exhaust, never falls back to `edge-tts` or `gemini-3.8-flash-lite-tts`; records `"voice"` in returned metadata)

- [ ] **Step 1: Write failing tests in `tests/test_v10_audio_polish.py`**
  - `test_polish_bpe_narration_bounds_and_wpm`: generate synthetic 48 kHz WAV with internal 1.2s dead silence, assert silence trimmed (`outSec < inSec`), `0.98 <= tempo <= 1.08`, valid 48 kHz stereo output WAV.
  - `test_polish_bpe_narration_handles_near_zero_audio_safely`: pass 0.02s silence WAV and `expected_words=0`, assert `ValueError` or safe non-zero guard with no `ZeroDivisionError`.
  - `test_delivery_presets_exclude_measured_documentary_pace`: assert all 4 preset keys exist and `"measured documentary pace"` does not appear in any value.
  - `test_strict_single_voice_disallows_vertex_and_edge_fallback`: monkeypatch `_load_keys` / `_synthesize_gemini_tts_once` returning `429` for every key; assert `DailyQuotaExhaustedError` raised with `"15:00 WIB"`, `vertex_mode=True` was never attempted, and `edge-tts` was never called.
  - `test_legacy_non_strict_signature_preserved`: verify `strict_single_voice=False` keeps default existing behavior.

- [ ] **Step 2: Run tests to verify failure**
  Run: `py -3 -m unittest tests/test_v10_audio_polish.py -v`
  Expected: FAIL (`ModuleNotFoundError: bpe_tts_polish` / missing symbols).

- [ ] **Step 3: Implement `scripts/bpe_tts_polish.py` and extend `scripts/gemini_tts_pool.py`**
  - `bpe_tts_polish.py`: Stage A `highpass=f=65,silenceremove=start_periods=1:start_threshold={silence_db}dB:start_silence=0.04:stop_periods=-1:stop_duration={max_silence:.2f}:stop_threshold={silence_db}dB` -> probe `trim_sec` (guard `expected_words <= 0` or `trim_sec <= 0.05` -> raise `ValueError`) -> compute `tempo = clamp(target_wpm / (expected_words / (trim_sec / 60.0)), min_tempo, max_tempo)` -> Stage B `atempo={tempo:.4f},equalizer=f=150:width_type=q:w=1.0:g=1.2,equalizer=f=280:width_type=q:w=1.2:g=-1.4,equalizer=f=3200:width_type=q:w=1.2:g=1.6,alimiter=limit=0.95,apad=pad_dur=0.14` to 48 kHz stereo PCM16 WAV.
  - `gemini_tts_pool.py`: Add constants, `DailyQuotaExhaustedError`, `_reset_countdown_str`, `DELIVERY_STYLE_PRESETS`, and `strict_single_voice` branch in `synthesize_segment` (preserving backward compatibility when `False`).

- [ ] **Step 4: Run tests to verify pass**
  Run: `py -3 -m unittest tests/test_v10_audio_polish.py tests/test_beat_markers.py -v`
  Expected: PASS.

- [ ] **Step 5: Commit**
  ```bash
  git add scripts/bpe_tts_polish.py scripts/gemini_tts_pool.py tests/test_v10_audio_polish.py
  git commit -m "feat(v10): add documentary TTS polish and strict Zubenelgenubi lock"
  ```

---

### Task 2: 4-Track Workshop Music Bank, Micro-Foley & Anti-Leak Audio Builder (`v10`)

**Files:**
- Create: `public/audio/bpe_workshop/bgm_curious_workshop.mp3`, `bgm_blueprint_focus.mp3`, `bgm_tension_probe.mp3`, `bgm_discovery_lift.mp3`, `manifest.json`
- Create: `tests/test_v10_audio_builder.py`
- Modify: `scripts/sound_design_engine.py`, `scripts/episode_audio_builder.py`, `tests/test_v92_efficiency.py`

**Interfaces:**
- Consumes: Task 1 (`polish_bpe_narration`, `LOCKED_BPE_V10_VOICE`, `DELIVERY_STYLE_PRESETS`, `synthesize_segment(..., strict_single_voice=True)`)
- Produces:
  - `scripts/sound_design_engine.py`:
    - `WORKSHOP_MOOD_TRACKS: dict[str, str]` (`"workshop"`, `"focus"`, `"tension"`, `"resolve"`)
    - `build_workshop_music_bank(bank_dir: Path) -> dict[str, Any]` (sources CC0/PD tracks first if reachable & verified commercial-safe, otherwise generates 4 warm acoustic-plucked/electric-piano modern workshop groove loops — zero dark D-minor cello — writes `manifest.json` with `id`, `file`, `mood`, `bpm`, `durationSec`, `license`, `sourceUrlOrGenerator`, `sha256`, total `<= 12 MB`)
    - `build_workshop_chapter_bgm(dst_wav: Path, duration_sec: float, mood: str, pause_windows_sec: list[tuple[float, float]] | None = None, bank_dir: Path | None = None, allow_baked_ambience: bool = False, cc0_ambience_wav: Path | None = None) -> None` (crossfade-loops bank track, applies `-2.5dB @ 1.5kHz Q=0.8` vocal-pocket EQ, carves `-20 dB` cosine breath dips around `pause_windows_sec`, raises `ValueError` if `cc0_ambience_wav` passed while `allow_baked_ambience=False`)
    - Extended `build_shared_sfx_library(sfx_dir)` adding `chalk_draw.wav`, `caliper_click.wav`, `breaker_snap.wav`, `blueprint_unfold.wav`
  - `scripts/episode_audio_builder.py`:
    - `is_v10_mode(spec: dict[str, Any], force_v10: bool = False, legacy_v9: bool = False) -> bool` (`True` if `not legacy_v9 and (force_v10 or spec.get("pipelineVersion") == "v10" or ep_num >= 17)`)
    - `splice_pauses_into_wav(src_wav: Path, dst_wav: Path, words: list[dict[str, Any]], pauses: list[dict[str, Any]]) -> tuple[float, list[dict[str, Any]], list[dict[str, Any]]]` (splices real PCM silence with `20ms` micro-fades at sorted word boundaries, accumulates offset monotonically for multiple pauses in one segment, returns new duration, shifted `words[]`, and realized `pause_anchors[]`)
    - `lint_episode_script_spec(spec: dict[str, Any], *, v10_mode: bool | None = None) -> tuple[list[str], dict[str, Any]]` (under v10: hard-errors on `openingNumbersFirst60w > 2`, `contractionRatePct < 55`, `avgWordsPerSentence > 19.0`, `emDashes > 6`, missing/invalid `musicMood` on any chapter OR Short, any non-null `cc0Ambience`, Shorts opening sentence `> 16` words or `> 2` numbers, Shorts `leadSec != 0.0`, Shorts Beat 01 `deliveryPreset != "hook"`)
    - CLI flags `--v10` and `--legacy-v9`; v10 build runs `polish_bpe_narration` -> `faster-whisper` ratio check (`0.88–1.12`, `literalTagLeak == False`, 1 auto-retry on drift) -> `splice_pauses_into_wav` -> `build_workshop_chapter_bgm(..., allow_baked_ambience=False)` -> writes `voice`, `wpm`, `musicMood`, `deliveryPreset` into `epXX_timeline.json` (both chapters and `shorts{}`) with `ambienceFile: None`.

- [ ] **Step 1: Write failing tests in `tests/test_v10_audio_builder.py`**
  - `test_v10_lint_auto_enables_for_ep17_and_rejects_ambience_and_bad_short_hook`: assert `ep17` spec with `cc0Ambience`, missing `musicMood`, `openingNumbersFirst60w == 3`, or Short `leadSec == 0.3` / 20-word opening sentence / 3 numbers fails `--v10`, while clean v10 spec passes with `14` calls.
  - `test_v10_lint_legacy_v9_opt_out`: assert `ep17` fixture with `pipelineVersion: "v9.2"` skips v10-only hard errors.
  - `test_splice_pauses_multiple_markers_shifts_offsets_monotonically`: build synthetic 4s WAV + 8 words + 2 pause markers (`wordIndex=2` `1.8s`, `wordIndex=6` `2.0s`); assert output duration grew by `~3.8s` (`±0.05s`), words stay strictly monotonic, and marker #2 lands after marker #1's spliced gap.
  - `test_workshop_bgm_rejects_baked_ambience_when_disabled`: assert `build_workshop_chapter_bgm(..., allow_baked_ambience=False, cc0_ambience_wav=Path("x.wav"))` raises `ValueError`.
  - `test_workshop_music_bank_manifest_and_size_cap`: verify 4 MP3s exist in `public/audio/bpe_workshop/`, total bytes `<= 12 * 1024 * 1024`, valid SHA-256 entries, zero dark cello generator tag.
  - `test_shared_sfx_includes_four_workshop_foley_files`: assert `chalk_draw.wav`, `caliper_click.wav`, `breaker_snap.wav`, `blueprint_unfold.wav` exist and are non-empty 48 kHz stereo WAVs.
  - `test_timeline_records_voice_wpm_music_mood_and_no_ambience`: monkeypatch `synthesize_segment` + `align_words_acoustic` and run `build_episode_audio` on minimal v10 fixture (with `run_srt=False`); assert `voice == "Zubenelgenubi"`, `wpm > 0`, `musicMood` present, and `ambienceFile is None` on both chapters and shorts.

- [ ] **Step 2: Run tests to verify failure**
  Run: `py -3 -m unittest tests/test_v10_audio_builder.py -v`
  Expected: FAIL (missing `bpe_workshop/` bank and v10 builder/BGM functions).

- [ ] **Step 3: Implement workshop bank, foley WAVs, `build_workshop_chapter_bgm`, and `episode_audio_builder.py` v10 upgrade**
  - In `sound_design_engine.py`: add 4 workshop micro-foley WAVs to `build_shared_sfx_library`, implement `build_workshop_music_bank` (check FreePD/Wikimedia CC0 first; if unreachable or failing vocal-pocket audit, synthesize 4 distinct warm acoustic-plucked/Rhodes modern grooves in major/Dorian/suspended voicings with crisp stereo pulse — zero dark D-minor cello — encode 48 kHz `192 kbps` MP3 `<= 12 MB`), and add `build_workshop_chapter_bgm`. Preserve `build_chapter_ambient_bgm` for `Ep01–Ep16` tests.
  - In `episode_audio_builder.py`: add `is_v10_mode`, `splice_pauses_into_wav`, v10 lint rules (including Shorts hook rules), post-TTS polish + `faster-whisper` anti-hallucination 1× retry, replace `"Charon"` defaults under v10 with `LOCKED_BPE_V10_VOICE`, and persist `voice`/`wpm`/`musicMood`/`deliveryPreset` (`ambienceFile: None`) in `epXX_timeline.json`.
  - In `tests/test_v92_efficiency.py`: add `"pipelineVersion": "v9.2"` to the legacy `ep17_spec` fixture at lines 287–291 so legacy v9.2 behavior stays covered.

- [ ] **Step 4: Run audio builder & regression tests**
  Run: `py -3 -m unittest tests/test_v10_audio_builder.py tests/test_v92_efficiency.py tests/test_sound_design_v8.py tests/test_audio_cc0_and_lra.py -v`
  Expected: PASS.

- [ ] **Step 5: Commit**
  ```bash
  git add public/audio/bpe_workshop public/audio/sfx scripts/sound_design_engine.py scripts/episode_audio_builder.py tests/test_v10_audio_builder.py tests/test_v92_efficiency.py
  git commit -m "feat(v10): add workshop music bank, foley, real pause splicing, and anti-leak builder"
  ```

---

### Task 3: Living Blueprint Primitives, Generic `CadModel3D` Shell & `CinemaAudioBedV10`

**Files:**
- Create: `src/components/v10/tokens.ts`, `BlueprintPaper.tsx`, `DrawOnPath.tsx`, `DimensionLine.tsx`, `ForceVector.tsx`, `CalloutTag.tsx`, `MechanismPanel.tsx`, `CadModel3D.tsx`, `foleyMath.ts`, `CinemaAudioBedV10.tsx`

**Interfaces:**
- Consumes: `src/design/tokens.ts` (`EDITORIAL`, `FONTS`, `SAFE_16X9`, `SAFE_9X16`), `Prototypes/src/living-blueprint/*.tsx` (port & adapt; zero import dependency on `Prototypes/`)
- Produces:
  - `src/components/v10/tokens.ts`: `V10_COLORS` (`paper: "#0E2A4D"`, `paperEdge: "#0A1F3A"`, `line: "#F4F1EA"`, `crimson: "#C81E1E"`, `crimsonText: "#EB4A4A"`, `brass: "#C89B54"`, `deskPaper: "#F4F1EA"`, `deskInk: "#111318"`), `V10_STROKE` (`1.5 / 2.5 / 4`), `V10_GRID` (`24 / 120`), `V10_WORLD_LIMITS`
  - `BlueprintPaper`, `DrawOnPath`, `DimensionLine`, `ForceVector`, `CalloutTag`, `MechanismPanel` (all deterministic `useCurrentFrame()`, zero `Math.random()`, zero CSS `blur()`)
  - `CadModel3D`: generic R3F shell on `BlueprintPaper` accepting `children: React.ReactNode`, `cameraFrom`, `cameraTo`, `target?`, `fov?`, `clipPlane?`, `eyebrow?`, `title?`, `drawingNumber?`, `vertical?: boolean` (`dpr={1}`, `localClippingEnabled`, `<Edges />` helper exported as `CadBlueprintEdges`, zero `<ContactShadows>`/`<Environment>`/`useFrame`/bloom/HDRI)
  - `clampFoleyCue(cue: SceneFoleyCue, maxDurationFrames?: number): NormalizedFoleyCue` (exported pure helper enforcing `durationFrames <= 120`, `volume <= 0.16`, `fadeFrames >= 10` and `<= floor(durationFrames / 2)`)
  - `CinemaAudioBedV10`: props `{ narrationFile: string; bgmFile: string; pauseWindowsSec?: Array<[number, number]>; transitionTriggers?: number[]; macroSfxFiles?: string[]; openingSting?: string; baseBgmVolume?: number; sceneFoleyCues?: SceneFoleyCue[] }` — **no `ambienceFile` prop, no infinite `<Audio loop />`**

- [ ] **Step 1: Port & adapt `tokens.ts`, `BlueprintPaper.tsx`, `DrawOnPath.tsx`, `DimensionLine.tsx`, `ForceVector.tsx`, `CalloutTag.tsx`, and `MechanismPanel.tsx`**
  Copy geometry/drawing logic from `Prototypes/src/living-blueprint/`, rebinding fonts to `FONTS` from `src/design/tokens.ts` and ensuring zero cross-repo imports.

- [ ] **Step 2: Build generic `CadModel3D.tsx` shell (do NOT hardcode `SpillwayAssembly`)**
  Wrap `@react-three/fiber` `<Canvas dpr={1} gl={{ antialias: true, localClippingEnabled: true }}>` over `BlueprintPaper` with deterministic `useCurrentFrame()` camera interpolation, optional clipping plane, and `CadBlueprintEdges` helper using `@react-three/drei` `<Edges />`.

- [ ] **Step 3: Build `foleyMath.ts` (`clampFoleyCue`) and `CinemaAudioBedV10.tsx`**
  Put pure zero-JSX `clampFoleyCue` in `src/components/v10/foleyMath.ts` (so Node tests run it directly without TSX bundling) and consume it inside `CinemaAudioBedV10.tsx`. Default `baseBgmVolume = 0.22`, ducking smoothly to `0.10` factor inside `pauseWindowsSec`. Render `sceneFoleyCues` strictly bounded by `clampFoleyCue` (`durationFrames <= 120`, `volume <= 0.16`, linear fade-in/out `>= 10f`), clamped inside composition duration, and keep macro SFX spaced `>= 6s`.

- [ ] **Step 4: Run typecheck**
  Run: `npm run typecheck`
  Expected: PASS (`0` TypeScript errors).

- [ ] **Step 5: Commit**
  ```bash
  git add src/components/v10
  git commit -m "feat(v10): add Living Blueprint primitives, generic CadModel3D, and CinemaAudioBedV10"
  ```

---

### Task 4: `SpecimenSpine`, 3-World Shot Templates, `ShortsParadoxHookV10` & Contract Tests

**Files:**
- Create: `src/components/v10/SpecimenSpine.tsx`, `BlueprintMechanismBeat.tsx`, `DraftingDeskCompareBeat.tsx`, `RealWorldProofBeat.tsx`, `ShortsParadoxHookV10.tsx`, `src/components/v10/index.ts`
- Test: `tests/test_v10_components_contract.mjs`

**Interfaces:**
- Consumes: Task 3 (`BlueprintPaper`, `V10_COLORS`, `DrawOnPath`, `ForceVector`, `CalloutTag`, `MechanismPanel`, `CinemaAudioBedV10`, `clampFoleyCue`)
- Produces (exported from `src/components/v10/index.ts`):
  - `SpecimenSpine`: `{ specimenCode: string; specimenName: string; stages: Array<{ id: string; label: string; metric?: string }>; activeStageIndex: number; stressLevel: number; renderSpecimenSvg: (stageIndex: number, progress: number) => React.ReactNode; vertical?: boolean }`
  - `BlueprintMechanismBeat`: `{ drawingNumber: string; eyebrow: string; headline: string; children: React.ReactNode; mechanismPanel?: React.ReactNode; vertical?: boolean }`
  - `DraftingDeskCompareBeat`: `{ eyebrow: string; headline: string; accent?: string; children: React.ReactNode; vertical?: boolean }`
  - `RealWorldProofBeat`: `{ videoSrc?: string; imageSrc: string; fieldStamp?: string; loupe?: Omit<Parameters<typeof CircularMagnifierLoupe>[0], "imageSrc">; vertical?: boolean }`
  - `ShortsParadoxHookV10`: `{ videoSrc?: string; imageSrc: string; blueprintOverlaySvg: React.ReactNode; headline: string; eyebrow?: string; forceLabel?: string; targetX?: number; targetY?: number; variant?: "xray-wipe" | "split-tension"; vertical?: true }` (`1080×1920`, Phase A `f0–54` X-ray scan-line wipe or split-tension counter slam + 2–4 word paradox headline inside `SAFE_9X16`; Phase B `f54–108` snap-zoom + crimson `ForceVector`/`CalloutTag` + short micro-foley hits `breaker_snap.wav` / `sub_drop.wav`)
  - Re-exports `Blueprint3DCutawayStage` and `Blueprint3DFieldStage` from `../v9` for preset convenience.

- [ ] **Step 1: Write failing contract test `tests/test_v10_components_contract.mjs`**
  - Verify `src/components/v10/index.ts` exports all required primitives, `SpecimenSpine`, 3-World templates, `CinemaAudioBedV10`, `ShortsParadoxHookV10`, `Blueprint3DCutawayStage`, `Blueprint3DFieldStage`.
  - Verify `CinemaAudioBedV10.tsx` source contains ZERO occurrences of `ambienceFile` and ZERO `<Audio ... loop`.
  - Verify `clampFoleyCue` clamps `{ durationFrames: 400, volume: 0.9, fadeFrames: 2 }` to `{ durationFrames: 120, volume: 0.16, fadeFrames: 10 }` and trims cues exceeding `totalFrames` (import/transpile pure helper cleanly via Node or regex-check + pure `.ts` test helper).
  - Verify `CadModel3D.tsx` contains `dpr={1}`, `localClippingEnabled`, and ZERO `<ContactShadows`, `<Environment`, `<MeshTransmissionMaterial`, `useFrame(`, or `Math.random(`.
  - Verify `ShortsParadoxHookV10.tsx` references `SAFE_9X16`, `clipPath` / X-ray wipe, `breaker_snap.wav` or `sub_drop.wav`, and `ForceVector` / `CalloutTag`.

- [ ] **Step 2: Run test to verify failure**
  Run: `node --test tests/test_v10_components_contract.mjs`
  Expected: FAIL (files not created yet).

- [ ] **Step 3: Implement `SpecimenSpine.tsx`, the 3-World wrappers, `ShortsParadoxHookV10.tsx`, and `index.ts`**
  Ensure every component handles `vertical?: boolean` (`SAFE_9X16` keeping bottom `karaoke9x16` band completely unobstructed), deterministic `useCurrentFrame()` easing, and zero CSS `blur()`.
  *(Keep `clampFoleyCue` in a small zero-JSX `src/components/v10/foleyMath.ts` if needed so Node tests execute it directly without TSX bundling.)*

- [ ] **Step 4: Run typecheck & contract tests**
  Run: `npm run typecheck; node --test tests/test_v10_components_contract.mjs`
  Expected: PASS (`0` errors, all assertions green).

- [ ] **Step 5: Commit**
  ```bash
  git add src/components/v10 tests/test_v10_components_contract.mjs
  git commit -m "feat(v10): add SpecimenSpine, 3-World shot templates, and ShortsParadoxHookV10"
  ```

---

### Task 5: Automated v10 Audit Gates (`scripts/audit_v82_pacing.py`)

**Files:**
- Modify: `scripts/audit_v82_pacing.py`
- Test: `tests/test_v10_audit.py`

**Interfaces:**
- Consumes: Task 2 (`epXX_timeline.json` `voice`, `wpm`, `musicMood`, `pauses[]`, `ambienceFile: None`), Task 4 (`src/components/v10/` symbol names)
- Produces in `scripts/audit_v82_pacing.py`:
  - CLI flags `--v10` and `--legacy-v9` (auto-enable v10 when `ep_num >= 17` and not `legacy_v9` / `legacy_v82`, mirroring v9's `ep_num >= 15` precedent)
  - `audit_v10_craft(timeline: dict[str, Any], episode_dir: Path, pre_still: bool = False) -> tuple[list[str], dict[str, Any]]` implementing ALL 10 v10 rules from Spec §7.2:
    1. v9.2 symbol aliasing (`SpecimenSpine` -> `SpatialProgressAnchor`, `CadModel3D` -> `Blueprint3D*`, `DraftingDeskCompareBeat` -> `StudioLightCanvas`/`VisualMultiplicationStage`).
    2. Intentional `pauses[]` / `pauseWindowsSec` exemption inside `audit_timeline_sync` (`maxInternalSilenceSec <= 1.6s` enforced outside declared pause anchors).
    3. World-aware brightness gate in `audit_still_brightness`: keep episode `mean luma >= 65.0`, exempt World 1 `BlueprintPaper` stills (`#0E2A4D`) from `<= 35%` murky (`< 52.0`) tile cap, keep `< 52.0` cap strictly enforced on World 3 photo/B-roll stills.
    4. Per-shot deduplicated `plate_*` reuse cap (`<= 3` distinct shots across `EpXXChapter*.tsx`, deduplicating identical plate inside one `MultiAngleShotDirector` shot block — loupe & video fallback count as `1`).
    5. 3-World shot ratio by directed shot count: World 1 `>= 40%`, World 2 `>= 15%`, static photo (`CinemaMediaPlate` or `RealWorldProofBeat` without `videoSrc`) `<= 30%`.
    6. `SpecimenSpine` mounted in `>= 4` chapters with strictly increasing `activeStageIndex`.
    7. Voice & WPM lock: chapters AND Shorts use `gemini:gemini-3.8-flash-tts:aistudio` + `voice == "Zubenelgenubi"`, chapters `164 <= WPM <= 184`, Shorts `168 <= WPM <= 188`.
    8. Anti-leak audio check: every chapter & Short mounts `CinemaAudioBedV10` (`0` `CinemaAudioBedV9`, `0` `ambienceFile` props/timeline fields), all literal `sceneFoleyCues` have `durationFrames <= 120` & `volume <= 0.16`.
    9. v9.3 carryovers: vertical `DepthLayeredHero` `fgBottomPx >= 615` + `ffprobe nb_read_frames >= 60` check on episode B-roll clips (skipped only when clip file absent in synthetic unit tests without `--check-media`).
    10. **9:16 Shorts hook & parity:** every `EpXXShort*Vertical.tsx` mounts `ShortsParadoxHookV10` (`>= 3` visual beats in `0–5s`, first interrupt `< 2.5s`), `>= 1×` `BlueprintMechanismBeat` (`vertical`), `>= 1×` `DraftingDeskCompareBeat` (`vertical`), and `CinemaAudioBedV10`.

- [ ] **Step 1: Write failing tests in `tests/test_v10_audit.py`**
  - `test_plate_dedup_passes_loupe_and_fallback_but_fails_four_distinct_shots`: assert 1 shot with `plate_dam.jpg` in both `CinemaMediaPlate` and `CircularMagnifierLoupe` + 2 more shots = `3` (PASS), while adding a 4th distinct shot = FAIL.
  - `test_ambience_file_or_bed_v9_hard_fails_v10`: assert either `CinemaAudioBedV9` in TSX or `ambienceFile` in timeline JSON hard-fails.
  - `test_specimen_spine_progression_requires_four_increasing_chapters`: assert 3 chapters or non-increasing `activeStageIndex` (`0, 1, 1, 2`) fails; `0, 1, 2, 3` passes.
  - `test_voice_lock_rejects_charon_vertex_and_out_of_band_wpm`: assert `Charon`, `:vertex`, chapter `145 WPM`, or Short `198 WPM` fail.
  - `test_shorts_missing_paradox_hook_or_world_parity_fails`: assert Short without `ShortsParadoxHookV10` or missing `DraftingDeskCompareBeat` fails.
  - `test_brightness_exempts_world1_blueprint_but_fails_murky_world3_photos`: generate synthetic `#0E2A4D` blueprint stills + bright `#F4F1EA` World 2 stills (PASS with mean luma `>= 65.0`), then make World 3 photo stills dark `Y = 30` (FAIL).
  - `test_intentional_pause_exempted_from_dead_air_lint`: assert `maxInternalSilenceSec = 2.1` inside a declared `2.0s` pause anchor passes while `2.1` with no pause anchor fails.
  - `test_v10_symbol_aliasing_satisfies_v9_craft_requirements`: verify compliant v10 chapter fixture passes without mounting redundant v9 wrappers.

- [ ] **Step 2: Run tests to verify failure**
  Run: `py -3 -m unittest tests/test_v10_audit.py -v`
  Expected: FAIL (`audit_v10_craft` missing / `--v10` flag missing).

- [ ] **Step 3: Implement v10 audit rules in `scripts/audit_v82_pacing.py`**
  Preserve existing `--v9` and `--legacy-v82` code paths untouched for `Ep01–Ep16`; wire `use_v10` cleanly into `main()`.

- [ ] **Step 4: Run audit test suite**
  Run: `py -3 -m unittest tests/test_v10_audit.py tests/test_v9_audit.py tests/test_v82_audit.py -v`
  Expected: PASS.

- [ ] **Step 5: Commit**
  ```bash
  git add scripts/audit_v82_pacing.py tests/test_v10_audit.py
  git commit -m "feat(v10): enforce anti-slideshow, 3-World, Zubenelgenubi, anti-leak, and Shorts hook gates"
  ```

---

### Task 6: `BpeV10Showcase` Visual Proof (`--gl=swangle`, 16:9 + 9:16)

**Files:**
- Create: `src/components/v10/BpeV10Showcase.tsx`
- Modify: `src/Root.tsx` (append `<Folder name="BlueprintEarth-v10-Showcase">` only; do NOT modify `Ep01–Ep16` compositions)

**Interfaces:**
- Consumes: Task 3 & Task 4 (`BlueprintMechanismBeat`, `DraftingDeskCompareBeat`, `RealWorldProofBeat`, `SpecimenSpine`, `CadModel3D`, `CadBlueprintEdges`, `ShortsParadoxHookV10`)
- Produces: Remotion compositions `BpeV10Showcase16x9` (`1920×1080`, `300f`, `30fps`) and `BpeV10Showcase9x16` (`1080×1920`, `150f`, `30fps`)

- [ ] **Step 1: Implement `src/components/v10/BpeV10Showcase.tsx` and wire into `src/Root.tsx`**
  - `BpeV10Showcase16x9`: 5 × 60f demo beats showcasing (1) `BlueprintMechanismBeat` + `DrawOnPath`/`ForceVector`/`MechanismPanel`, (2) `DraftingDeskCompareBeat` + `VisualMultiplicationStage`, (3) `RealWorldProofBeat` using an existing `public/media/ep15/` or `ep16/` daylight plate, (4) `SpecimenSpine` progressive anatomy stage, (5) `CadModel3D` generic shell holding a local demo cavitation spillway mesh (`SpillwayAssembly` lives only in this showcase file).
  - `BpeV10Showcase9x16`: `ShortsParadoxHookV10` (`f0–135`, X-ray wipe -> snap-zoom crimson `ForceVector`) demonstrating safe clearance above `karaoke9x16` caption area.

- [ ] **Step 2: Run typecheck & render `--gl=swangle` proof stills into gitignored `out/v10_showcase/`**
  Run:
  ```powershell
  npm run typecheck
  npx remotion still src/index.ts BpeV10Showcase16x9 out/v10_showcase/w1_blueprint.png --frame=35 --gl=swangle
  npx remotion still src/index.ts BpeV10Showcase16x9 out/v10_showcase/w2_desk.png --frame=95 --gl=swangle
  npx remotion still src/index.ts BpeV10Showcase16x9 out/v10_showcase/w3_proof.png --frame=155 --gl=swangle
  npx remotion still src/index.ts BpeV10Showcase16x9 out/v10_showcase/spine.png --frame=215 --gl=swangle
  npx remotion still src/index.ts BpeV10Showcase16x9 out/v10_showcase/cad3d.png --frame=275 --gl=swangle
  npx remotion still src/index.ts BpeV10Showcase9x16 out/v10_showcase/short_hook_f18.png --frame=18 --gl=swangle
  npx remotion still src/index.ts BpeV10Showcase9x16 out/v10_showcase/short_hook_f68.png --frame=68 --gl=swangle
  npx remotion still src/index.ts BpeV10Showcase9x16 out/v10_showcase/short_hook_f112.png --frame=112 --gl=swangle
  ```
  Expected: All 8 PNGs render cleanly with `--gl=swangle` (note wall-clock time per still).

- [ ] **Step 3: Visually inspect all 8 PNGs via `read_file`**
  Verify: `#0E2A4D` cyanotype navy clarity, bone-white CAD crispness, crimson restraint (`<= 15%`), bright `#F4F1EA` drafting desk contrast, zero clipped labels/overlaps, and clean `SAFE_9X16` caption clearance on `short_hook_*.png`. Fix any layout defect before committing.

- [ ] **Step 4: Commit**
  ```bash
  git add src/components/v10/BpeV10Showcase.tsx src/Root.tsx
  git commit -m "feat(v10): add BpeV10Showcase 16x9 and 9x16 swangle proof compositions"
  ```

---

### Task 7: Cross-Model Docs Sync, v10 Remote Prompt & Full Regression Gate

**Files:**
- Create: `.agents/skills/blueprint-earth-pipeline/references/v10-workshop-standards.md`
- Modify: `AGENTS.md` (must stay `< 24,000` bytes), `.agents/skills/blueprint-earth-pipeline/SKILL.md` (must stay `<= 12,500` bytes), `.agents/skills/blueprint-earth-pipeline/references/voice.md`, `scripts/next-remote-prompt.js`

**Interfaces:**
- Consumes: Final verified APIs/flags from Tasks 1–6
- Produces: Complete cross-model v10 playbook (`Zubenelgenubi` lock, `173–178 WPM` / `168–188 WPM` Shorts, `bpe_workshop/` 4-mood bank, zero ambience leaks, `SpecimenSpine`, 3-World templates, `ShortsParadoxHookV10`, `audit_v82_pacing.py --v10`) and updated `node scripts/next-remote-prompt.js` output.

- [ ] **Step 1: Author `references/v10-workshop-standards.md` and update `references/voice.md`, `AGENTS.md`, `SKILL.md`, and `scripts/next-remote-prompt.js`**
  Keep `AGENTS.md < 24,000` bytes and `SKILL.md <= 12,500` bytes (move verbose v10 component API tables into `references/v10-workshop-standards.md`). Ensure `AGENTS.md` still retains `episode_timer.py`, `productionTiming`, `--pre-still`, and `LRA >= 4.0 LU` checked by `test_v92_efficiency.py`. Ensure `scripts/next-remote-prompt.js` emits a v10 Remote Antigravity prompt enforcing `Zubenelgenubi`, `bpe_workshop/`, zero `cc0Ambience`, `ShortsParadoxHookV10`, `SpecimenSpine`, `plate_* <= 3×`, and `--v10` gates.

- [ ] **Step 2: Run full repository verification suite**
  ```powershell
  npm run typecheck
  node --test tests/*.mjs
  py -3 -m unittest discover -s tests -p "test_*.py"
  node scripts/preflight-public-repo.js
  node scripts/next-remote-prompt.js
  ```
  Expected: `0` TypeScript errors, all Node tests pass, all Python tests pass (including byte-budget checks on `AGENTS.md`/`SKILL.md`), `preflight-public-repo.js` passes with `0 leaks`, and `next-remote-prompt.js` prints the v10 prompt cleanly.

- [ ] **Step 3: Verify `Ep01–Ep16` untouched & commit**
  ```bash
  git diff --name-only HEAD~6..HEAD -- src/episodes public/audio/ep*
  git add AGENTS.md .agents/skills/blueprint-earth-pipeline scripts/next-remote-prompt.js
  git commit -m "docs(v10): sync BPE v10 workshop standards, Shorts hook rules, and Remote prompt"
  ```
  Expected: `git diff` returns empty for `src/episodes` and `public/audio/ep*`.

*(Note: After Task 7 passes, deliver the standalone **general copy-paste Remote Antigravity prompt** in chat so the user can reuse it for `Ep17`, `Ep18`, and beyond.)*
