# Blueprint Earth — Historical Episode Inventory, Benchmarks & Continuous Evolution Log (v1–v5.1)

This archive preserves full episode deliverables, local Ryzen/Cloud benchmarks, and post-video self-critique lessons extracted from `SKILL.md` for progressive disclosure. Append every new episode critique row here AND upsert Engram (`project: "facebook"`, `topic_key: "pipeline/blueprint-earth-evolution"`).

## 1. Completed Episode Inventory

- **Ep01 (COMPLETE — v4 Local + Official V3.2 Torn Blueprint Ocean Thumbnail):** *"How Undersea Internet Cables Survive 8km Below the Ocean"* — `Final/Ep01_Master_16x9.mp4` (`7m 55s`, `257.21 MB`, `-14.2 LUFS`, YouTube `0 failed`/`0 flashes`), `Final/Ep01_Teaser1_9x16.mp4` (`47.3s`), `Final/Ep01_Teaser2_9x16.mp4` (`41.6s`), `Final/Ep01_Thumbnail_A_EditorialCollage.png` (Torn Blueprint Navy + Deep Ocean Reveal: `99% THE HIDDEN INTERNET`). Logged in `Blueprint Earth` tab of Google Sheet.
- **Ep02 (COMPLETE — v5.1 Cloud Matrix + Clean Full-Bleed 35mm Canal Thumbnail):** *"How the Panama Canal Lifts 100,000-Ton Ships Over Mountains Without Pumps"* — `Final/Ep02_Master_16x9.mp4` (`8m 32s`, `251.5 MB`, `bt709/bt709`, `-14.1 LUFS`/`-1.4 dBTP`, `0 failed`/`0 flashes`/`0 timing gaps`), `Final/Ep02_Teaser1_9x16.mp4` (`49.1s`), `Final/Ep02_Teaser2_9x16.mp4` (`44.3s`), `Final/Ep02_Thumbnail_A_EditorialCollage.png` (`ZERO PUMPS` + brushed Navy ribbon `LIFTING 100,000 TONS` + `+26M ↑`). Logged in Google Sheet Rows 5–7.
- **Ep03 (COMPLETE — v5.1 Cloud Matrix + Full-Bleed Symmetrical ASML Cleanroom Thumbnail):** *"Why the World's Most Important Machine Is Made by Only One Company (ASML EUV)"* — `Final/Ep03_Master_16x9.mp4` (`8m 09s`, `212.0 MB`, `bt709/bt709`, `-14.2 LUFS`/`-1.0 dBTP`, `0 failed`/`0 flashes`/`0 timing gaps`/`0 dropouts`), `Final/Ep03_Teaser1_9x16.mp4` (`47.3s`), `Final/Ep03_Teaser2_9x16.mp4` (`52.3s`), `Final/Ep03_Thumbnail_A_EditorialCollage.png` (`$380 MILLION MACHINE` brushed Navy ribbon glued above `ONLY ONE COMPANY`). Logged in Google Sheet Rows 8–10.

## 2. Historical Local Benchmarks (`Ryzen 5 7520U`, `7.3 GB RAM`, `--gl=angle --concurrency=2`)
- `Ep01_Master_16x9.mp4` (`475.07s`, 6 chapters): Ch01 `325.5s`, Ch02 `401.9s`, Ch03 `436.3s`, Ch04 `452.6s`, Ch05 `385.4s`, Ch06 `341.2s`; `Ep01_Teaser2_9x16.mp4` `269.2s`.
- Verified bottleneck lessons carried into v6:
  - Never use CPU SVG `<feTurbulence>` (`PaperWobble` / SVG film grain caused ~3× slowdown: `917s` vs `303s`). Use `CssPaperJitter` and tiled `public/media/film_grain_256.png`.
  - Never animate CSS `filter: blur(...)` or `backdropFilter` per frame, and avoid default CSS `gradeFilter` on `CinemaMediaPlate` (pre-bake LUTs during asset prep).
  - Never use `np.pad(..., mode="edge")` on photographs (creates visible top-edge streak artifacts).
  - Never pass bare `rgba(...)` alongside `linear-gradient(...)` in CSS `backgroundImage`.
  - Never call `map.jumpTo()` per frame in MapLibre; mount once with `failIfMajorPerformanceCaveat: false` and pan via CSS 2.5D transform.

## 3. Continuous Evolution Log (v1–v6)

| Build | Render Speed | What Looked Weak | Concrete Upgrade Shipped | Next Bottleneck / Upgrade |
| :--- | :--- | :--- | :--- | :--- |
| **Ep01 Milestone v1** | Ch01 `236s`, T1 `186s` | Static dark-UI KPI dashboards, hard cuts, thin sine BGM. | Installed Remocn + `remotion-bits` + `cinematic-camera` + MapLibre + dark cello score. | Eliminate MapLibre flashes + SVG grain lag. |
| **Ep01 Milestone v2** | Ch01 `303s` (3× faster vs `917s`) | Neon yellow+red+cyan thumbnail, toy Three.js cylinder, flat scenes. | Fixed MapLibre mount-once (`0 flashes`) + GPU PNG grain (`3×` speedup); created `AGENTS.md`. | **v3:** 2-color editorial restraint, photoreal cutouts + depth-layered text. |
| **Ep01 Milestone v3** | Ch01 `325.5s`, T1 `201.6s` | Live CSS blur overhead (~22s/ch); tight vertical newsprint right edge. | Eliminated Three.js toys & neon; built `TactilePrintEngine` + `DepthLayeredHero` + spill-suppressed chroma PNGs. | **v4:** Pre-baked blurred plates, `+30px` vertical margin, early lift (`f=10`). |
| **Ep01 Full v4** | `341–453s`/ch, total `1h14m` | SVG `PaperWobble` lag; `-c copy` concat AAC seam warnings; `cable_ship_cutout.png` reused 4×. | Full 6-ch Master + 2 Teasers (`0 failed`/`0 flashes`) + Indo-Pacific MapLibre. | **v5:** CSS GPU jitter, single-pass FFmpeg concat, GitHub Actions matrix, VPS worker. |
| **v5 Factory + Cloud Smoke** | Cloud `Ep01Ch01` `16m43s` + `1m56s` master | Legacy `--gl=swiftshader` WebGL2 error; `180 MB` `.wav` git push took 6m. | Brand Kit, `CssPaperJitter`, `master_v5_singlepass.py`, `produce_batch.py` + Critic Gate, `--gl=swangle` matrix, `blueprint-vps`. | **v5.1:** `256kbps .mp3` audio (`<5s` push), parallel Ep02+Ep03 batch. |
| **Ep02 + Ep03 Batch (v5.1)** | Pre-prod `55m`; Cloud **Ep02 `35m27s`**, **Ep03 `57m34s`** (`Ch01` `32m50s` straggler, `master` `23m12s`) | Repetitive cream `TiltShiftNewspaperSpread` on Frame 0 of all 6 teasers & early `Ch01`; `0s` moving footage; floating single-PNG cutouts; looped 3 CSS-blur transitions; 2 encyclopedic 45s script blocks/ch; hardcoded broken `topic_scout.py`; impending `public/media/` git bloat. | Shipped Ep02 & Ep03 (`0 failed`, `bt709/bt709`, bespoke solid Navy/Black/Cream thumbnails), patched `master_v5_singlepass.py` (`setparams=bt709`, `TP=-2.0`, `alimiter=0.79`), 12-stream `pull_cloud_artifacts.py`. | **v6 Hybrid Cinema:** Zero cream openings, 5 rotating openings, free Pixabay+NASA/Wikimedia/IA B-roll (`broll_fetcher.py`), `src/components/v6/` (continuous camera, grounded cutouts, physics sims, 6 zero-blur transitions), `[[BEAT:role]]` auto-timing, live `topic_scout_v2.py`, sparse-checkout + parallel faster CI mastering. |
