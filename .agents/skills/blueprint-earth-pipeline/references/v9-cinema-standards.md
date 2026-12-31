# Blueprint Earth v9.0 — Cinema Kit, 3D CAD, Thumbnail V2 & Audio/SRT Reference

> Progressive-disclosure manual for `SKILL.md`. Loaded on-demand when authoring `Ep15+` episodes or running v9 audits.

## 1. Why v9.0 Exists (Empirical Grounding — Dec 2026 Audit)
- **YouTube Studio (`UC6NdVqlEpIOuOTbEuHZnMxw`):** Long-form CTR averaged `1.3%` (`0.7%–1.8%`) due to template-fatigued 12–15 word thumbnails and `75–90` char jargon titles. Once viewers survived `0–60s`, `Ep04` held **flat `25%–38%` retention to `14:09`**.
- **Shorts Hook Swing:** Concrete real-world object paradoxes hit **`64.9%–66.8%` stayed-to-watch** (*deleted tailfin*, *3 Boeing 747s hauling one chip machine*, *drought stalling 100 ships*), whereas abstract jargon/cream-newspaper openings dropped to **`5.7%–10.5%`**.
- **6 Viral References vs `Ep13`/`Ep14`:** `Ep13` had `30%` blank `KineticMatchCutCard` slides, repeated `KineticPhraseSlam` + bottom subtitle clutter, `4×` reused Mt. Fuji B-roll, flat `2.3 LU` synthetic audio, and bullet-list SVG boxes.

## 2. `src/components/v9/` Component API Quick Reference
Re-exported from both `src/components/v9` and `src/components/v6`. Every component supports `vertical?: boolean` (`SAFE_9X16`).

| Component | Purpose | Key Props |
|---|---|---|
| `SpatialProgressAnchor` | Recurring chapter-to-chapter map/depth/scale spine | `title`, `axis: "depth" \| "altitude" \| "scale" \| "stages"`, `milestones[]`, `activeIndex`, `theme`, `vertical` |
| `StudioLightCanvas` | Crisp museum-white `#F7F6F2` canvas alternating vs dark/daylight | `eyebrow`, `headline`, `accent`, `showGrid`, `vertical`, `children` |
| `VisualMultiplicationStage` | Animated unit-march (`30×` Earths) or clean silhouette scale comparison | `mode: "unit-march" \| "silhouette-scale"`, `bgTheme`, `punchWord`, `metricLabel`, `unitCount`, `unitShape`, `leftItem`, `rightItem` |
| `PrimarySourceProofCard` | 2.5D tilted paper/headline proof with `roughjs` highlighter & evolved arrow | `sourceName`, `dateLabel`, `headline`, `quoteLines[]`, `highlightPhrase`, `citation`, `pointerLabel`, `theme` |
| `CircularMagnifierLoupe` | Circular zoom inset + leader line over real footage/plate | `imageSrc`, `targetX`, `targetY`, `loupeX`, `loupeY`, `loupeRadius`, `zoom`, `label` |
| `PeriodicElementTile` | Element badge (`26 Fe`, `41 Nb`, `14 Si`) + compound pills | `atomicNumber`, `symbol`, `name`, `compounds[]`, `theme` |
| `CleanSpectrumChart` | `d3-scale` + `d3-shape` + `@remotion/paths` spectrum peak | `title`, `peakLabel`, `axisLabel`, `samples[]`, `peakIndex`, `theme` |
| `LogScaleRuler` | `d3-scale` logarithmic vertical ruler with animated marker | `title`, `domainMin`, `domainMax`, `markers[]`, `activeValue` |
| `Blueprint3DFieldStage` | Deformable 3D quad-grid field mesh (`@remotion/noise`) | `mode: "gravity-well" \| "wave-interference" \| "magnetic-flux" \| "stress-bend"`, `eyebrow`, `title`, `formula`, `metricTag` |
| `Blueprint3DCutawayStage` | `@react-three/drei` `<Edges />` + `clippingPlanes` (monochrome CAD, zero `<Wireframe />` debug colors in `--gl=swangle`) | `preset: "borehole-strata" \| "turbine-ring" \| "pressure-vessel" \| "bridge-box-girder" \| "coil-torus"`, `labels[]` |
| `BespokeThumbnailV2` | `1280×720`, `0–4` words max, zero boxes, bottom-right `320px` clear | `archetype: "VisualParadoxSplit" \| "XRayGlowCutaway" \| "ImpossibleScaleArrow"`, `primaryImageSrc`, `headline`, `subTag` |
| `CinemaAudioBedV9` | Breathing dynamic audio bed + CC0 ambience + pause silence dips | `narrationFile`, `bgmFile`, `ambienceFile`, `pauseWindowsSec`, `transitionTriggers` |

## 3. Software WebGL (`--gl=swangle`) 3D Guardrails
- Always use `dpr={1}`, single-pass geometry, `localClippingEnabled: true` only on cutaways, and drive 100% of camera/mesh animation from Remotion's `useCurrentFrame()`.
- **BANNED in cloud renders:** `<ContactShadows>`, `<Environment>`, `<MeshTransmissionMaterial>`, post-processing bloom, and wall-clock `useFrame`.

## 4. Packaging, Titles & Shorts Object-Paradox Checklist
1. **16:9 Titles (`50–65` chars):** Concrete subject + tension/paradox (*"Why B-2 Bombers Can't Be Parked Outside"*). Ban `— The Impossible ___ Physics` suffixes and `> 70`-char academic walls.
2. **Thumbnails (`BespokeThumbnailV2`):** Strictly `0–4` words, rotate across all 3 archetypes across consecutive episodes, NEVER repeat the title text verbatim, zero white-bordered opaque boxes, clear `x >= 1040, y >= 610`.
3. **9:16 Shorts (`0–3s` Rule):** Open on a **physical real-world object + shocking visual contradiction** (e.g., plane with no tailfin, 3 jumbo jets loading 1 machine). **`0`** blank `KineticMatchCutCard` slides in the first `15s` (`<= 1` total, `<= 2.2s`). Keep burned-in `karaoke9x16` captions strictly on 9:16.

## 5. Clean 16:9 + EN-Only `.en.srt` + CC0 Dynamic Audio Commands
- **Export `.en.srt` (EN-only; `.id.srt` retired)** (after `faster-whisper` timeline JSON is generated):
  `py scripts/srt_exporter.py --episode ep15` → writes `Final/Ep15_Master_16x9.en.srt` (English-only default; never generate `.id.srt`).
- **Fetch CC0/PD Audio Bank** (`public/audio/cc0_bank/`, `<= 8 MB`):
  `py scripts/audio_cc0_fetcher.py --mode fetch --preset documentary-starter`
- **Dynamic Breathing BGM (`LRA 3.8–5.5 LU`):**
  Pass `pause_windows_sec=[...]` and optional `cc0_ambience_wav=...` into `sound_design_engine.build_chapter_ambient_bgm(...)`, and mount `CinemaAudioBedV9` in every `Ep15+` chapter (`sparse` transition SFX `>= 6s` apart).
- **Automated v9 Quality Gate:**
  `py scripts/audit_v82_pacing.py --episode ep15 --v9 --check-audio`
  Verifies: `KineticMatchCutCard <= 2×` (16:9) & `0×` in Shorts `0–15s`, `KineticPhraseSlam <= 35%`, `0` burned-in 16:9 subtitles, `.en.srt` present (EN-only; `.id.srt` not required), `broll_*.mp4` reuse `<= 2×`, `>= 7` visual cues in `Ch01` `0–30s`, all 4 v9 diversity categories present, `mean luma >= 65`, `BGM LRA >= 3.4 LU`, and v9.1 3-vertical rules below.

## 6. 2-Standalone-Shorts Strategy (`Ep17+`: `Teaser1` Retired → `2× Standalone Explainer Shorts`)
- **Total TTS Budget:** **`14` calls/episode** (`12` chapter calls + `2` Standalone Explainer Shorts; legacy `Ep15–16` used `15` calls with optional `teaser1`).
- **Why `Teaser1` Was Retired:** Launch funnel teasers suffered high swipe-away (`76–81%` vs `~40%` on standalone paradox Shorts) and are dropped under our alternating 1-day YouTube cadence. Pure promo outros kill APV/loop, and `Part 1 / Part 2` breaks cold feed impressions when YouTube/Reels serves Part 2 first.
- **Role Split (100% asset reuse from parent episode, 8 parallel cloud jobs, `Rp 0`):**
  1. **`EpXX_Short1_9x16.mp4` (`50–68s`, `~135–165` words — Standalone Explainer A):** Independently answers ONE discrete physical mechanism (e.g., *why lasers scatter while 170 GHz waves pierce rock dust*). Uses **4-beat Seamless Loop**:
     - `BEAT 01 (0–4s)`: Concrete object paradox hook (0 blank cards).
     - `BEAT 02 (4–22s)`: Why the naive/obvious idea fails (visual sim/diagram).
     - `BEAT 03 (22–50s)`: Real mechanism payoff (3D CAD `<Edges />` or `StudioLightCanvas`).
     - `BEAT 04 (50–68s)`: Crisp "aha!" resolution that grammatically loops straight back into Beat 01's opening line — **ZERO dead-stop promo outro** (*no* `"watch the full episode"`, `"subscribe"`, or 5s static logo!). Attach parent Master via YouTube Studio **Related Video** once Master is `Public`.
  2. **`EpXX_Short2_9x16.mp4` (`50–68s`, `~135–165` words — Standalone Explainer B):** Completely independent second micro-mechanism/analogy from the same episode (never depends on `Short1`!).
- **Alternating 1-Day Posting Cadence (WIB / GMT+07:00):** **Hari 1 `22:00 WIB`:** Master 16:9 (0 Shorts); **Hari 2 `18:00 WIB`:** `Short1` + **`22:00 WIB`:** `Short2` (link `Related video` → Master once `Public`). Upload clean unwatermarked MP4s natively to YouTube Shorts, IG Reels, and FB Reels.
- **Metadata Fields (`EpXX_Metadata.json` -> dynamic 3-row Sheet cluster via `sync-sheet-episode.js`):**
  `short1Title`, `short1Caption`, `short2Title`, `short2Caption` (maps automatically to `EPXX`, `EPXX-S1`, `EPXX-S2` and Dashboard `"2 Standalone Shorts"` for `Ep17+`; legacy `Ep15–16` keep 4-row with `Teaser1` MP4, `Ep01–14` keep 3-row!).

## 7. v9.2 Efficiency, Pre-Still Static Gate, True Output LRA & Production-Duration Telemetry (`Ep16+`)
1. **Mandatory Production-Duration Telemetry (`scripts/episode_timer.py`):**
   - Start immediately after claiming `activeSession`: `python3 scripts/episode_timer.py start --episode <ep>`.
   - Mark phase boundaries: `episode_timer.py mark --episode <ep> --phase <assets|audio|broll|tsx|stills_critic|cloud_dispatch|cloud_done>`.
   - Finalize & persist: `episode_timer.py finish --episode <ep> --critic-r1 <R1> --critic-final <RF> --polish-rounds <P> --cloud-sec <S> --apply` → automatically populates structured `productionTiming` (`totalCycleMinutes`, `preProdMinutes`, `cloudRenderMinutes`, `proofQaMinutes`, `phaseBreakdownMinutes`, `topBottleneck`, `deltaVsPrevMinutes`) in `data/episode_registry.json`, `Final/EpXX_Metadata.json`, `studio-brain/episodes/EpXX_Metadata.json`, and `studio-brain/state/pending_runs.json` (and enriches Master `Notes` in `sync-sheet-episode.js`).
2. **Zero-Waste Pre-TTS Script Lint (`scripts/episode_audio_builder.py --lint-only`):**
   - Validates `<= 15` TTS calls, `1,450–1,650` master words, `>= 6` dramatic reveal holds (`[[PAUSE:1.8..2.2]]`), `0` dead-stop promo outros / `Part 1/2` tags in Shorts, and clean spoken text BEFORE spending a single Gemini TTS call.
3. **`< 2s` Pre-Still Static Gate (`scripts/audit_v82_pacing.py --episode <ep> --v9 --pre-still`):**
   - Must PASS before calling `scripts/render_episode_stills.py --episode <ep>` or spawning Critic:
     1. `BespokeThumbnailV2` combined `headline + subTag <= 4` words.
     2. Zero leaked dev jargon (`SINGLE-PASS 3D`, `dpr={1}`, `swangle`, etc.) or raw underscore math (`P_v`, `T_max`) in viewer UI props.
     3. Per-beat shot hold ceiling (`beatDurationSec / beatShots <= 7.5s` in 16:9; `<= 5.0s` in 9:16).
     4. True `Ch01 0–30s >= 7` visual cuts.
     5. Daylight-first custom sims (`<= 50%` dark canvases; default to Museum Paper `#F4F1EA/#F7F6F2` or bright Cyanotype `#163C6B`).
     6. `>= 6` reveal pause windows (`>= 1.6s`) across chapters so EBU R128's 3-second sliding window registers true mixed-master `LRA 4.0–5.2 LU`.
4. **True Post-Mastered Audio Verification (`master_v5_singlepass.py` + `render-episode.yml`):**
   - `master_v5_singlepass.py` runs an audio-only `ebur128=peak=true` verification pass (`~2s`) on the final mastered MP4 and outputs `loudnormOutput` (`output_i`, `output_tp`, `output_lra`) so `manifest_16x9.json` and `manifest_teasers.json` report true broadcast levels (`~ -14.0 LUFS`, `<= -1.5 dBTP`, `LRA >= 3.4 LU`) alongside `inputLoudness*` diagnostics.
   - `master-16x9` runs `--x264-preset veryfast` at `CRF 18` (`-maxrate 18M`, `bt709 tv`, `-threads 0`) to cut single-node cloud mastering from `~10 min` to `~4.5 min` with visually transparent YouTube quality.

