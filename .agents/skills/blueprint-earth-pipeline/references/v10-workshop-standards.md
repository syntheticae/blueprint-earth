# Blueprint Earth v10 — "Curious Field Engineer" Workshop Standards (`Ep17+`)

> Progressive-disclosure reference for `AGENTS.md` and `SKILL.md`. Applies automatically to **`Ep17+`** (`Ep01–Ep16` remain untouched under legacy `--v9` / `--legacy-v82`).

## 1. Creative Identity & Audio Lock
- **Soul:** *Curious Field Engineer* (`Veritasium × Real Engineering`) — warm, curious, practical, blueprint-as-discovery-workshop.
- **Locked Voice:** **`Zubenelgenubi`** on **`gemini-3.8-flash-tts`**, AI Studio Interactions API ONLY (`vertex_mode=False`, fail-closed `DailyQuotaExhaustedError` — ZERO fallback to `edge-tts` or `gemini-3.8-flash-lite-tts`).
- **Tempo & Polish (`scripts/bpe_tts_polish.py`):** Stage A trims dead air `> 0.30s` (`-42 dB`, `start_silence=0.04`); Stage B bounds `atempo` to `0.98–1.08×` targeting **`173–178 WPM`** (16:9 audit band `164–184`) and **`178 WPM`** (Shorts audit band `168–188`), plus warm broadcast EQ (`+1.2dB @ 150Hz`, `-1.4dB @ 280Hz`, `+1.6dB @ 3.2kHz`).
- **4 Per-Segment `deliveryPreset` Values:** `hook`, `workshop` (default), `tension`, `resolve` (`DELIVERY_STYLE_PRESETS` in `scripts/gemini_tts_pool.py`). Never pass `"measured documentary pace"`.
- **Anti-Hallucination & Real Pause Splicing:** `episode_audio_builder.py` verifies post-TTS `faster-whisper` ratio `0.88–1.12` + `literalTagLeak == False` (1× auto-retry), then splices real `1.8–2.2s` PCM silence at `[[PAUSE:...]]` word boundaries (shifting downstream word timestamps monotonically) so true mixed-master **`LRA >= 4.0 LU`**, `-14.0 ± 0.5 LUFS`, `<= -1.5 dBTP`.

## 2. Workshop Music Bank & Zero-Ambience-Leak Law
- **4 Permanent Loops (`public/audio/bpe_workshop/`, `8.24 MB <= 12 MB`):**
  - `bgm_curious_workshop.mp3` (`musicMood: "workshop"`) — warm Rhodes + acoustic pluck groove
  - `bgm_blueprint_focus.mp3` (`musicMood: "focus"`) — crisp minimal mechanism pulse
  - `bgm_tension_probe.mp3` (`musicMood: "tension"`) — clean modern engineering tension (zero dark cello)
  - `bgm_discovery_lift.mp3` (`musicMood: "resolve"`) — warm discovery resolve
- **Zero Continuous Ambience:** `cc0Ambience` is forbidden in `out/<ep>_script.json` under v10. `allow_baked_ambience=False` in `build_workshop_chapter_bgm`. `CinemaAudioBedV10` omits `ambienceFile` and any `<Audio loop />`. Short `sceneFoleyCues` (`chalk_draw.wav`, `caliper_click.wav`, `breaker_snap.wav`, `blueprint_unfold.wav`) are hard-clamped `<= 120` frames (`4.0s`), `volume <= 0.16`, `fadeFrames >= 10`.

## 3. `src/components/v10/` API & 3-World Shot Budget
- **World 1 — Living Blueprint Navy (`>= 40%` directed shots, target `45–50%`):** `#0E2A4D → #0A1F3A`, bone-white `#F4F1EA` CAD lines (`1.5 / 2.5 / 4px`, `24/120px` grid), Signal Crimson `#C81E1E` (`#EB4A4A` small text) strictly for stress/failure (`<= 15%` area), optional Brass `#C89B54`. Exempt from murky `< 52.0` still cap while keeping overall episode `mean luma >= 65.0`.
- **World 2 — Bright Drafting Desk (`>= 15%` directed shots, target `20–25%`):** `#F4F1EA` paper + ruler ticks every 60–90s for scale math, failed naive fixes, and primary-source proofs.
- **World 3 — Real-World Proof (`static photo <= 30%`, `plate_* <= 3×/ep` dedup per shot, `broll_*.mp4 <= 2×/ep`):** Daylight-balanced HD footage/photos with optional loupe.
- **Key Exports (`src/components/v10/index.ts`):**
  - Primitives: `BlueprintPaper`, `DrawOnPath`, `DimensionLine`, `ForceVector`, `CalloutTag`, `MechanismPanel`
  - 3D CAD: `CadModel3D` (generic single-pass R3F shell, `dpr={1}`, `localClippingEnabled`, zero forbidden R3F effects) + `CadBlueprintEdges` (plus re-exported `Blueprint3DCutawayStage`, `Blueprint3DFieldStage`)
  - Motif: `SpecimenSpine` (`>= 4` chapters with strictly increasing `activeStageIndex` + rising `stressLevel`)
  - Wrappers: `BlueprintMechanismBeat` *(pass full-frame `<CalloutTag />` in `overlays`, not inside inset `children`)*, `DraftingDeskCompareBeat` *(do NOT nest full-screen `VisualMultiplicationStage` inside `DraftingDeskCompareBeat` — use compact cards/SVG children or mount `VisualMultiplicationStage` standalone)*, `RealWorldProofBeat`
  - Audio & Shorts: `CinemaAudioBedV10`, `ShortsParadoxHookV10`
- **Thumbnails:** Keep `BespokeThumbnailV2` real-photo editorial style (`0–4` words, `0%` overlap with title, clear bottom-right `320px`).

## 4. First-Class 9:16 Shorts Hook Upgrade (`Short1` & `Short2`)
- **Pre-TTS Shorts Rules:** `leadSec == 0.0` (voice hits frame `0–3`), `deliveryPreset: "hook"`, `musicMood` required, opening sentence `<= 16` spoken words & `<= 2` numbers, concrete object before specs, `50–68s`, seamless loop, `0` dead-stop promo outro, `14` TTS calls/ep (`Teaser1` retired).
- **Visual Hook (`ShortsParadoxHookV10`):** Beat 01 uses `variant="xray-wipe"` or `"split-tension"`: Phase A (`f0–54`) full-bleed HD proof + animated Living Blueprint X-ray scan-line wipe (`clipPath`) + 2–4 word paradox headline inside `SAFE_9X16`; Phase B (`f54–108`) snap-zoom + crimson `ForceVector` & `CalloutTag` + `breaker_snap.wav` / `sub_drop.wav` micro-foley.
- **3-World Shorts Parity:** Every `EpXXShort*Vertical.tsx` mounts `ShortsParadoxHookV10`, `>= 1×` `BlueprintMechanismBeat` (`vertical`), `>= 1×` `DraftingDeskCompareBeat` (`vertical`), and `CinemaAudioBedV10`.

## 5. Automated Commands (Pre-TTS & Audit)
- `py -3 scripts/episode_audio_builder.py --spec out/<ep>_script.json --lint-only` (auto-v10 at `ep17+`, `--legacy-v9` opt-out)
- `py -3 scripts/audit_v82_pacing.py --episode <ep> --pre-still` (auto-v10 at `ep17+`)
- `py -3 scripts/audit_v82_pacing.py --episode <ep> --check-audio --check-media`
- `node scripts/preflight-public-repo.js` (`0 leaks`)
- `node scripts/next-remote-prompt.js` (prints ready-to-paste v10 Remote prompt)
