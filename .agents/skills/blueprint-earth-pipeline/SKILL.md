---
name: blueprint-earth-pipeline
description: Production playbook for Blueprint Earth v12.4 Flagship Cinema Craft — Wave 0-5 parallel execution (<=75m target), Bright Architectural Cyanotype + SI-safe CAD kinetic text + single-pass Daylight B-Roll + EN-only .en.srt & 2 Standalone Shorts, strictly 1 continuous rotated CC0 BGM track/ep, Pass-1 locked VO tempo, VISUAL-ONLY JPEG Critic (>=90/100), and 3-min ghost-guarded cloud render.
---

# Blueprint Earth — Production Playbook (`v12.4` Parallel Flagship Engine)

> Progressive-disclosure references (load on demand):
> - **Authoritative `v12.4` Spec** (3-track CC0 bank, Pass-1 VO tempo lock, SI-safe visual safety kit, CI/dispatch contract, span telemetry): [references/v12-cinema-audio-motion.md](./references/v12-cinema-audio-motion.md)
> - **Voice Profile & Evolution Log:** [references/voice.md](./references/voice.md) | [references/evolution-log.md](./references/evolution-log.md)
> - **Legacy Compat (`Ep01–Ep20`):** [references/v11-workshop-standards.md](./references/v11-workshop-standards.md), [references/v10-workshop-standards.md](./references/v10-workshop-standards.md), [references/v9-cinema-standards.md](./references/v9-cinema-standards.md)
> - **Domain Skills:** `bpe-thumbnail-art` (Gate A), `bpe-scriptwriter`, `bpe-script-reviewer` (Gate B), `bpe-visual-critic` (Gate C).

## 1. Environment, Secrets & Brand Hygiene
- **Workspace & Niche:** Blueprint Earth repo only — global English *Extreme Engineering, Hidden Systems & Impossible Places* (`Veritasium × Fern × Neo × Real Engineering × Physik`).
- **Python Path:** Remote Linux runs `bash scripts/bootstrap_remote_env.sh` once then `python3`; Windows laptop runs `C:\Users\afa\AppData\Local\Python\bin\python.exe`.
- **Public-Repo Zero-Leak:** Keep ALL secrets (`GEMINI_API_KEYS`, `PIXABAY_API_KEY`, `BLUEPRINT_SHEET_ID`, `ARTIFACT_PASSPHRASE`) untracked; never commit `.env`, `studio-brain/`, VPS hosts/IPs, `out/`, or `Final/**/*.mp4`. Pass `node scripts/preflight-public-repo.js` (`0 leaks`). Brand kit lives in `Final/Brand/`; hub sync uses `scripts/sync-sheet-episode.js`.

## 2. Wave 0–5 Parallel Flagship Pipeline (`<= 75m` Target / `<= 90m` Ceiling, `R1 Critic >= 92/100`)

### Wave 0 — Parallel Bootstrap, Queue Gate, Lesson Inheritance & Topic Pick (`1–3m`)
1. Run concurrently from `syntheticae/blueprint-earth`: `git pull --rebase origin main`, `bash scripts/bootstrap_remote_env.sh` (auto-links sibling `../blueprint-earth-brain` → `studio-brain`, installs only missing deps, verifies `public/audio/bpe_workshop/` & `sfx/`), `git -C studio-brain pull --rebase origin main`, `python3 scripts/gemini_tts_pool.py --quota` (`14` calls/ep), and `python3 scripts/topic_scout_v2.py --out out/topic_queue.json`.
2. Check `studio-brain/state/lock.json` (Smart Queue Cap; heal locks `> 3h`; claim `activeSession`), then start `python3 scripts/episode_timer.py start --episode <ep>`.
3. Read `data/episode_registry.json`, `data/curated_slate.json`, and latest row in [references/evolution-log.md](./references/evolution-log.md). Fix **100% of `N-1` defects** and self-initiate **`>= 1` craft elevation**.
4. Lock `ep(N)`, `<= 58`-char non-streak curiosity title (`0%` overlap via `scripts/title.py`), `0–3` word thumbnail text, rotated `openingArchetype`, non-repeating `thumbnailFamily`, and next single continuous BGM track (`anchor → drive → resolve`).

### Wave 1 — 3-Way Parallel Pre-Production Fan-Out (`18–22m` Critical Path)
Once Title + 6-chapter visual outline lock, execute **Lanes A, B, and C concurrently**:
- **Lane A (Critical Path — Script, Gate B & 14-Call Audio):**
  1. Mark `episode_timer.py mark --episode <ep> --phase audio`. Draft `out/<ep>_script.json` via `bpe-scriptwriter/SKILL.md` (`1,580–1,680w` master, `>= 6` `[[PAUSE:1.0..1.4]]`, `2×` Standalone Shorts `135–160w`, `<= 6` numbers, `2–4` micro-pauses, spelled-out spoken units, exact arithmetic, logical seamless loops).
  2. **Deterministic Pre-TTS Gate (`< 1s`):** Pass `audit_script_craft.py --spec out/<ep>_script.json --strict --json-out out/<ep>_craft_lint.json` AND `episode_audio_builder.py --spec out/<ep>_script.json --lint-only` (`0` errors).
  3. **Gate B (`bpe-script-reviewer/SKILL.md`):** Fresh-context review (`>= 88/100`, `0` AFs) using pre-computed lint JSON, exact drop-in fixes, Delta-Only R2, cap `<= 2` passes.
  4. Synthesize via `python3 scripts/episode_audio_builder.py --spec out/<ep>_script.json` (`14/14` fail-closed `Zubenelgenubi`, Pass-1 locked `188/176 WPM` with true active-speech WPM & `wpm_drift > 8.0` auto-retry, `bgmMode: "master"`, strictly `1` track, EN-only `.en.srt`).
  5. *Overlap during TTS (~8–10m):* Scaffold timeline-independent modules (`epXXData.ts`, `EpXXSims.tsx`, `EpXXCad3D.tsx`, `EpXXSpecimen.tsx`).
- **Lane B (Parallel — Gate A Nano Banana Thumbnail, `0m` Critical-Path Cost):**
  - Generate **2 orthogonal `16:9` candidates in parallel** via `bpe-thumbnail-art/SKILL.md` (distinct families, physical analog for abstract physics, zero neon lasers/NBE cream/navy blueprint).
  - Run `qa_thumbnail.py --episode <ep> --compare <OptA> <OptB> --title "..." --thumb "..." --prev-thumbs <last3>` → ONE `EpXX_GateA_Sheet.jpg` (~300 KB) + `< 1s` firewall checks. Clear Gate A Critic before `--install` (`Final/Episode XX/EpXX_Thumbnail_A_EditorialCollage.png`).
- **Lane C (Parallel — Single-Pass B-Roll, Plates & Cutouts, `0m` Critical-Path Cost):**
  - Trim `10–20` single-pass `6.0–8.5s` Full-HD clips (`seamlessLoop: false`, `$0` Pixabay/Pexels/NASA/Wikimedia/IA ONLY) via `scripts/broll_fetcher.py --mode trim --workers 3 --grade balanced --max-clip-mb 4.2` (`<= 45 MB` Pass 1, `analyze_clip_visual_health`, `landscape_trim_qa.jpg` + `vertical_crop_qa.jpg`, `safeStaggerSec`) + daylight plates & RGBA cutouts (`prep_v3_cutouts.py --transparent-alpha`).

### Wave 2 — Parallel Disjoint TSX Assembly (`8–10m`)
- Mark `episode_timer.py mark --episode <ep> --phase tsx`. Author disjoint batches in parallel (`Ch01–Ch03` | `Ch04–Ch06` | `Short1–Short2 + Master + compositions.tsx + entry.ts`), wiring `src/lib/autoBeatTimeline.ts`, `MultiAngleShotDirector`, and `src/Root.tsx`.
- **2-World v12.4 Identity:** World 1 Bright Cyanotype (`>= 45%`, borderless direct-on-grid charts/cards, `BlueprintVersusBeat`, `formatBlueprintCaps`, `SvgLabelPill`/`SvgHaloText`, `#D91E36` crimson pills, corner `x-slash`, `SpecimenSpine` `>= 4` ch, `CadModel3D` + `CadCalloutOverlay` `anchor3D`) + World 2 Daylight B-Roll (`>= 35%`, `>= 2`/ch, `loopVideo={false}`, staggered `startFromSec` on 2nd reuse, `>= 6` overlays, static photos `<= 20%`). Zero burned 16:9 subs; `<CinemaAudioBedV10 bgmMode="master" openingSting={null} />` on `Ch02–Ch06`; Shorts `<= 3.6s` hold + `karaoke9x16`.

### Wave 3 — Pipelined `< 2s` Static Gate, Fast JPEG Stills & VISUAL-ONLY Gate C (`14–22m`)
- Mark `episode_timer.py mark --episode <ep> --phase stills_critic`.
- **Pre-Still Gate BEFORE Browser Render:** Pass `audit_v82_pacing.py --episode <ep> --pre-still`, `npx tsc --noEmit`, and `preflight-public-repo.js` (`0` errors).
- Render **3 crisp JPEG `q=90` grids** (`chapters_grid.jpg`, `sims_audit_grid.jpg`, `shorts_all_subbeats_grid.jpg`, `640×360`/`360×640` tiles) in one Chromium session via `python3 scripts/render_episode_stills.py --episode <ep>` (~45–60s) while running `node --test tests/*.mjs` & `python3 -m unittest` concurrently.
- Run `audit_v82_pacing.py --episode <ep> --check-audio --check-media`, then clear **Gate C (`bpe-visual-critic/SKILL.md`, `>= 90/100`)** — strictly VISUAL-ONLY (3 JPEG grids, max 4 spot-zooms, zero `.tsx` reads). If R2 is needed, re-render ONLY changed frames via `--changed-only --diff-grid` (`polish_delta_grid.jpg`) and run Delta-Only R2 (cap 2 rounds).

### Wave 4–5 — Ghost-Guarded Cloud Render, Overlapped Wrap & Proof-Only QA (`14–17m`)
- Push `origin/main` after `preflight-public-repo.js` (`0 leaks`), then dispatch & watch via `python3 scripts/cloud_dispatch.py --episode <ep>` (3-min `jobs: []` ghost-queue cancel/`force-cancel` + re-dispatch, orphan sweep, span logging). Register active `runId` in `studio-brain/state/pending_runs.json`.
- **Overlap During Cloud Wait (~12–13m):** Pre-draft `EpXX_Metadata.json`, `topic_scout_v2.py` dedup entities, and non-proof sections of `episode_registry.json` & `references/evolution-log.md`.
- **Proof-Only QA (`2–3m`):** Pull proofs via `pull_cloud_artifacts.py --run-id <RUN_ID> --episode <ep> --out out/proof_<ep> --proof-only --keep-cloud`, inspect 3 QA sheets + manifests (`bgmMasterApplied: true`, `bgmActCount: 1`, `-14.0 LUFS`, `<= -1.5 dBTP`), run `episode_timer.py finish --episode <ep> --critic-r1 <R1> --critic-final <RF> --polish-rounds <P> --cloud-sec <S> --apply`, run `python3 scripts/prune_archived_episode_media.py --keep-latest 2 --apply` to keep repo clones `< 250 MB`, log 4-Pillar Self-Critique, set `qaApproved: true`, release `activeSession`, and push both repos.
