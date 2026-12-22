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

## 5. Clean 16:9 + Dual `.srt` + CC0 Dynamic Audio Commands
- **Export `.srt` EN + ID** (after `faster-whisper` timeline JSON is generated):
  `py scripts/srt_exporter.py --episode ep15` → writes `Final/Ep15_Master_16x9.en.srt` + `.id.srt` (use `--skip-id` offline).
- **Fetch CC0/PD Audio Bank** (`public/audio/cc0_bank/`, `<= 8 MB`):
  `py scripts/audio_cc0_fetcher.py --mode fetch --preset documentary-starter`
- **Dynamic Breathing BGM (`LRA 3.8–5.5 LU`):**
  Pass `pause_windows_sec=[...]` and optional `cc0_ambience_wav=...` into `sound_design_engine.build_chapter_ambient_bgm(...)`, and mount `CinemaAudioBedV9` in every `Ep15+` chapter (`sparse` transition SFX `>= 6s` apart).
- **Automated v9 Quality Gate:**
  `py scripts/audit_v82_pacing.py --episode ep15 --v9 --check-audio`
  Verifies: `KineticMatchCutCard <= 2×` (16:9) & `0×` in Shorts `0–15s`, `KineticPhraseSlam <= 35%`, `0` burned-in 16:9 subtitles, `.en.srt` + `.id.srt` present, `broll_*.mp4` reuse `<= 2×`, `>= 7` visual cues in `Ch01` `0–30s`, all 4 v9 diversity categories present, `mean luma >= 65`, `BGM LRA >= 3.4 LU`, and v9.1 3-vertical rules below.

## 6. v9.1 3-Vertical Strategy (`Ep15+`: `1× Funnel Teaser` + `2× Standalone Explainer Shorts`)
- **Total TTS Budget:** **`15` calls/episode** (`12` chapter calls + `1` Launch Funnel Teaser + `2` Standalone Explainer Shorts — still **5 episodes/day** inside 80 daily calls!).
- **Why Not 2 Promo Teasers or `Part 1 / Part 2`:** Pure promo outros trigger instant swipe-aways before video end (killing APV/loop), and `Part 1 / Part 2` breaks cold feed impressions when YouTube/Reels serves Part 2 first.
- **Role Split (100% asset reuse from parent episode, 9 parallel cloud jobs, `Rp 0`):**
  1. **`EpXX_Teaser1_9x16.mp4` (`32–42s`, `~85–105` words — Launch Funnel):** Single vivid paradox hook → rapid visual escalation → contextual CTA pointing to YouTube **Related Video** (Master 16:9).
  2. **`EpXX_Short1_9x16.mp4` (`50–68s`, `~135–165` words — Standalone Explainer A):** Independently answers ONE discrete physical mechanism (e.g., *why lasers scatter while 170 GHz waves pierce rock dust*). Uses **4-beat Seamless Loop**:
     - `BEAT 01 (0–4s)`: Concrete object paradox hook (0 blank cards).
     - `BEAT 02 (4–22s)`: Why the naive/obvious idea fails (visual sim/diagram).
     - `BEAT 03 (22–50s)`: Real mechanism payoff (3D CAD `<Edges />` or `StudioLightCanvas`).
     - `BEAT 04 (50–68s)`: Crisp "aha!" resolution that grammatically loops straight back into Beat 01's opening line — **ZERO dead-stop promo outro** (*no* `"watch the full episode"`, `"subscribe"`, or 5s static logo!). Attach parent Master via YouTube Studio **Related Video**.
  3. **`EpXX_Short2_9x16.mp4` (`50–68s`, `~135–165` words — Standalone Explainer B):** Completely independent second micro-mechanism/analogy from the same episode (never depends on `Short1`!).
- **Recommended 3-Day Posting Cadence:** **Day 0:** Master 16:9 + `Teaser1` (Related Video → Master); **Day +2:** `Short1` (Related Video → Master); **Day +4:** `Short2` (Related Video → Master). Always upload clean unwatermarked MP4s natively to YouTube Shorts, IG Reels, and FB Reels.
- **Metadata Fields (`EpXX_Metadata.json` -> dynamic 4-row Sheet cluster via `sync-sheet-episode.js`):**
  `short1Title`, `short1Caption`, `short2Title`, `short2Caption` (maps automatically to `EPXX`, `EPXX-T1`, `EPXX-S1`, `EPXX-S2` and Dashboard `"1 Teaser + 2 Shorts"`, while `Ep01–Ep14` stay 3-row!).
