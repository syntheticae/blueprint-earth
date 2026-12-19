---
name: blueprint-earth-pipeline
description: Production playbook for Blueprint Earth — global English 16:9 long-form (10–14 min) & native 9:16 teaser documentary pipeline using Tactile Editorial Cinema (World A warm newsprint/workbench + World B desaturated deep-ocean depth-layered parallax), Concept A Editorial Collage thumbnails, spill-suppressed chroma PNG cutouts, zero-flash MapLibre flyovers, 8-account Gemini 3.8 TTS, and FFmpeg broadcast mastering.
---

# Blueprint Earth — Production Playbook

## 1. Brand Identity & Isolation Rules
- **Workspace:** `D:\Project\Facebook\BlueprintEarth` (NEVER touch `HarusnyaHorror` or `Paijo`, nor their Google Sheet tabs).
- **Niche:** Global English *Extreme Engineering, Hidden Systems & Impossible Places* (`Neo × Real Engineering × Exploded Works × The B1M`).
- **Secrets Hygiene:** All Google AI Studio API keys live ONLY in untracked `.env` (`.gitignore`). Never commit keys to code, docs, or Engram.

## 2. Tactile Editorial Cinema Architecture v3 (Anti-Slideshow & Anti-Toy Standard)
- **Hard Pacing Law:** NEVER hold a static dark-UI KPI dashboard or flat diagram on screen (> 5–7s). Cut or advance physical camera/beat every **4–6 seconds**, locked to spoken sentence timestamps.
- **Strict Color Restraint (see `AGENTS.md`):** Max **1 base ink** + **1 restrained editorial accent** per scene/thumbnail (`Warm Archival Paper #F2EDE4` + `Charcoal #111318` + `Signal Crimson #C81E1E`, OR `Deep Obsidian #0A0F18` + `Bone White #F4F1EA` + `Signal Crimson #C81E1E` / `Oxidized Brass #C89B54`). ZERO bright yellow + red + neon blue circus!
- **Anti-Toy Visual Stack (No Plastic Three.js Primitives!):**
  - **Tactile Print & Engineer's Desk World:** Fibrous archival newsprint clippings with macro tilt-shift DOF blur + live translucent ink highlighter sweeps, Polaroid/archival cutouts landing with physical cast shadows, and physical paper blueprints taped onto a workbench surrounded by real calipers/specimens.
  - **Photorealistic Layered Cutout Anatomy:** Replace plastic procedural 3D cylinders with ultra-photorealistic macro studio cutouts layered in 2.5D/3D parallax depth with realistic cast shadows, rim lighting, and **Depth-Layered Giant Typography BEHIND Hero Subjects** (elevating `Alexander 1917` / `WORSE` / `Starlink Editorial Collage`).
  - **Zero-Flash MapLibre GL + Turf.js** dark-cartographic flyover (`src/components/MapLibreCableFlyover.tsx` on CARTO Dark Matter style).
- **Photoreal Cutout Extraction & Pre-Render QA Workflow:**
  1. Generate hero subjects on solid `#00FF00` chroma-green studio plates via Nano Banana (`image-generator`) with strict zero-text prompts.
  2. Extract transparent RGBA PNGs using `scripts/prep_v3_cutouts.py` (spill-suppressed green matting) and visually verify zero green halo on a 50/50 dark-obsidian / warm-cream QA split before wiring into Remotion.
  3. Always run `scripts/render_v3_milestone_stills.py` (or chapter equivalent) and inspect every beat still + full-res Concept A thumbnail via `read_file` BEFORE video rendering.
- **v4 Efficiency & Framing Standard (Active from Ep01 Ch02–Ch06 & Ep02+):**
  - Replace live per-frame CSS `backdropFilter: "blur(...)"` and animated `filter: blur(...)` with static pre-blurred plate cross-fades (targeting `<250s` per 75s chapter).
  - Keep `+30px` extra right margin on vertical `TiltShiftNewspaperSpread` so archival text/photos stay clear of Reels/Shorts right-side UI icons.
  - Trigger workbench specimen lift early (`f=10`) so scene openings feel immediate and dynamic.
- **Installed Open-Source GitHub Skills & Libraries (MIT):**
  - `.agents/skills/cinematic-camera`, `motion-graphics`, `article-highlights` (`Liamrjohnston/remotion-motion-graphics-skill`)
  - `.agents/skills/remotion-bits` + `remotion-bits` npm package (`av/remotion-bits`)
  - `src/components/remocn/` (`Remocn/remocn` MIT registry via `scripts/install_remocn.py`: `whip-pan`, `zoom-blur`, `push-through`, `impact-shake`, `scribble-circle`, `ink-arrow`)
  - `@remotion/transitions`, `@remotion/effects` (`lightLeak()`), `@remotion/motion-blur`, `@remotion/media`, `maplibre-gl`, `@turf/turf`.
  - Every scene transition uses `<TransitionSeries>` (`whipPan`, `zoomBlur`, `pushThrough`, `CinemaLightLeakOverlay`) paired with synced Foley SFX (`whoosh.wav`, `whip.wav`, `shutter-modern.wav`, `switch.wav`, `page-turn.wav`, `sonar_ping.wav`, `cinema_riser.wav`, `seismic_impact.wav`).

## 3. Audio Pipeline (8-Account Gemini 3.8 TTS + Cinema Underscore)
- **Primary Engine:** `scripts/gemini_tts_pool.py` rotates across 8 separate Google AI Studio accounts/projects stored in untracked `.env` via `gemini-3.8-flash-tts` (`speech_metadata` annotations), falling back automatically to `edge-tts` (`en-US-AndrewMultilingualNeural`).
- **Underscore & Foley:** `scripts/sound_design_engine.py` generates a 100% copyright-safe dark-orchestral cello-ensemble & subtle ostinato pulse underscore + cinema risers/impacts, layered with downloaded Foley transitions in `public/audio/sfx/`.

## 4. Chunked Local Render, Mastering & Critical Performance Gotchas
- Always run `npx tsc --noEmit`, bundle once to `out/shared_bundle`, inspect diagnostic stills across EVERY beat before video render, then render chunks (`--gl=angle --concurrency=2 --timeout=60000`) + FFmpeg `color.py --legalize bt709 --fast` → `export.py --normalize` (`-14 LUFS`, `<= -1.0 dBTP`) → `check.py --content` (`0 failed`, `0 flashes`) → `look.py` QA sheets.
- **Measured Local Benchmarks v4 Full Ep01 (`Ryzen 5 7520U`, `7.3 GB RAM`, `--gl=angle --concurrency=2`):**
  - `Ep01_Master_16x9.mp4` (Full 6 chapters, `475.07s` / `7m 55s`, `1920×1080`, `257.21 MB`, `-14.2 LUFS` / `-1.2 dBTP`, YouTube `0 failed` / `0 flashes`): Ch01 reused (`325.5s`), Ch02 `401.9s`, Ch03 `436.3s`, Ch04 `452.6s`, Ch05 `385.4s`, Ch06 `341.2s`.
  - `Ep01_Teaser2_9x16.mp4` (`41.60s`, `1080×1920`, `16.62 MB`, `-14.1 LUFS` / `-1.0 dBTP`, Reels & Shorts `0 failed` / `0 flashes`, `0 warnings` except burned-in subs): `269.2s`.
- **v5 Permanent Bottleneck Fixes Identified from Full Ep01 Audit (MANDATORY for Ep02+):**
  - **Replace `PaperWobble` SVG Filter with Pure CSS GPU Jitter:** `PaperWobble` wraps large `1400px` cutouts in SVG `<feTurbulence>` / `<feDisplacementMap>` running on CPU every stepped frame (explaining why chapters still averaged 6–7m!). Replace with pure CSS GPU `translate`/`rotate` jitter keyed on `Math.floor(frame / 4)` to slash Remotion render time ~35–45%.
  - **Eliminate Chapter-Join AAC Seam Warnings:** Joining separately encoded MP4 chunks via `-f concat -c copy` caused 2 minor `frame timing` (1-frame) and 2 `32–38ms` audio seam warnings at chapter joins (`75.10s`, `237.10s`, `398.50s`). In Ep02+, concat chunks via FFmpeg `concat=n=N:v=1:a=1` filter with `fps=30` during a single combined legalization + export pass (also eliminating the double x264 re-encode that took ~30m!).
  - **1 Unique Hero Cutout per Chapter Rule:** Limit any recurring cutout (`cable_ship_cutout.png`) to max 1–2 appearances per full episode so every chapter delivers fresh visual discovery.
- **Verified Critical Engineering Gotchas:**
  - **MapLibre Zero-Flash Rule:** NEVER pass inline prop arrays into MapLibre's init `useEffect` or call `map.jumpTo()` per frame under `--concurrency=2` (re-creates WebGL contexts & causes 1-frame black flashes!). Freeze config in `useRef`, mount MapLibre ONCE (`useEffect(..., [])`) over the full corridor viewport, update ONLY the GeoJSON `cable-trace` source on GPU (`map.once("render", ...)`), and drive smooth camera flight with CSS 2.5D `translate`/`scale`.
  - **GPU Film Grain Speed Rule:** NEVER use full-screen SVG `<feTurbulence>` per frame in Remotion (causes ~3x CPU render slowdown: 917s vs 303s!). Always use a tiny tiled PNG noise texture (`public/media/film_grain_256.png`) shifted via CSS `backgroundPosition`.
  - **CSS Live Blur & Backdrop-Filter Cost Rule (v3 Discovery):** Animating `filter: blur(...)` on full-res backgrounds (`TapedDeskCableAnatomy`) and stacking live `backdropFilter: "blur(...)"` bands (`TiltShiftNewspaperSpread`) adds ~22s per chapter (~7–12%) even after removing Three.js WebGL. For Ch02–Ch06, cross-fade to a pre-blurred static image or lightweight opacity scrim instead of per-frame CSS blur.
  - **Depth-Layered Background Hygiene Rule (v3 Discovery):** NEVER place a foreground hero PNG cutout (`cable_ship_cutout.png`, `titanic_bow_cutout.png`) in front of a background plate that already contains the same object — it creates a "double ghost ship/wreck" behind the giant typography! Always pair foreground cutouts with pure empty environmental plates (`stormy_atlantic_sea.jpg`, `shot03_ocean_surface_dive.jpg`).
  - **CSS Multi-Background Rule:** In `backgroundImage`, never mix bare `rgba(...)` color strings with `linear-gradient(...)` layers — wrap solid tints as `linear-gradient(rgba(...), rgba(...))` or Chromium silently drops the entire scrim!
  - **Subtitle Spacing Rule:** Keep 9:16 karaoke `gap: "10px 24px"` and `scale(1.04)` so long words (`atmospheres`) never touch neighbors.

## 5. Episode Inventory
- **Ep01 (COMPLETE — Full Master + 2 Vertical Teasers + Official Concept A Thumbnail Verified):** *"How Undersea Internet Cables Survive 8km Below the Ocean"* — `Final/Ep01_Master_16x9.mp4` (`7m 55s`, `257.21 MB`, `-14.2 LUFS`, YouTube `0 failed`/`0 flashes`), `Final/Ep01_Teaser1_9x16.mp4` (`47.3s`, Reels/Shorts `0 failed`/`0 flashes`), `Final/Ep01_Teaser2_9x16.mp4` (`41.6s`, Reels/Shorts `0 failed`/`0 flashes`), and `Final/Ep01_Thumbnail_A_EditorialCollage.png`. Logged in `Blueprint Earth` tab of Google Sheet.

## 6. Continuous Evolution Log (Mandatory Post-Video Self-Critique Ledger)
| Build | Render Speed | What Looked Weak | Concrete Upgrade Shipped | Next Bottleneck / Upgrade |
| :--- | :--- | :--- | :--- | :--- |
| **Ep01 Milestone v1** | Ch01 `236s`, T1 `186s` | Only 2 static dark-UI KPI dashboards across 75s, hard cuts, thin sine BGM. | Installed Remocn + `remotion-bits` + `cinematic-camera` + MapLibre + 9 cinema plates + dark cello score. | Eliminate MapLibre flashes + SVG grain lag. |
| **Ep01 Milestone v2** | Ch01 `303s` (3× faster vs `917s`), T1 `180s` | Multi-color neon thumbnail (yellow+red+cyan), toy-like procedural Three.js cable cylinder, lacks tactile newspaper/desk/cutout depth. | Fixed MapLibre mount-once (`0 flashes`) + GPU PNG grain (`3×` speedup); created permanent `AGENTS.md` evolution rule. | **v3:** Strict 2-color editorial palette, depth-layered/collage thumbnail, photoreal layered cutouts + macro tilt-shift print/desk motion. |
| **Ep01 Milestone v3** | Ch01 `325.5s`, T1 `201.6s` | Live CSS `backdropFilter` & animated `filter: blur()` added ~22s render overhead vs v2; vertical newsprint right edge slightly tight against Reels icon rail; Beat 10 specimen lifts at f=22 (slight 0.7s hold on bare desk). | 100% eliminated toy Three.js & neon colors; built `TactilePrintEngine` + `DepthLayeredHero` + spill-suppressed chroma PNG cutouts + ship-free `stormy_atlantic_sea.jpg` + Dual A/B Studio Thumbnails (`0 failed`, `0 flashes`). | **v4 (Ch02–Ch06):** Pre-baked blurred plates (no live CSS blur), `+30px` right margin on vertical newsprint, earlier specimen lift (`f=10`). |
| **Ep01 Full v4 (Ch01–Ch06 + T1 + T2)** | Ch02–Ch06 `341–453s`/ch, T2 `269s`, total `1h14m` | `PaperWobble` SVG displacement filter kept chapters at 6–7.5m; `-f concat -c copy` created 2 minor 1-frame / 32ms AAC seam warnings at chapter joins; double x264 encode slowed FFmpeg mastering; `cable_ship_cutout.png` reused 4× across chapters. | Built full 6-chapter Tactile Editorial Cinema Master (`7m 55s`, `0 failed`/`0 flashes`) + Teaser 2 (`41.6s`, `0 failed`/`0 flashes`) + 10 new photoreal plates/cutouts (repeater, grapnel, anchor, landslide, cleanroom arc) + Indo-Pacific & Taiwan MapLibre + locked Concept A Thumbnail. | **v5 (Ep02+):** Pure CSS GPU jitter replacing SVG `PaperWobble` (~40% faster), single-pass FFmpeg `concat` filter (zero seam warnings + 2× faster mastering), max 1–2 uses per cutout for nonstop visual novelty. |
