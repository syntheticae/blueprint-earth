---
name: bpe-thumbnail-art
description: >-
  Design, generate, and Gate-A QA bespoke high-CTR 16:9 YouTube thumbnails for
  Blueprint Earth directly via Nano Banana (image-generator). Use whenever
  creating, auditing, or remaking a Blueprint Earth episode thumbnail so every
  episode delivers unmistakable engineering scale, physical materiality, and
  zero template repetition.
---

# Blueprint Earth — Bespoke Engineering Thumbnail Art Direction (`v12.6`)

## 1. Core Principle, Channel Firewall & Abstract-Physics Physical-Analog Law
- **Channel Firewall:** Blueprint Earth owns **Cinematic Engineering Documentary & Extreme Physical Materiality** — sunlit/atmospheric documentary photography, real titanium/steel/concrete/water/heat/space-hardware textures, dramatic structural cutaways, Warm Off-White (`#F2EDE4`) + Signal Crimson (`#D91E36`), Oxidized Brass (`#D99B26`), or Electric Cyan (`#2FB7FF`) accent.
- **STRICTLY BANNED:**
  - Not Boring Economics archival cream ledger paper (`#FAFAF7`), paper receipts, or red masking-tape collage aesthetics.
  - Flat dark-navy cyanotype blueprint thumbnails.
  - Generic Remotion SVG overlays (skinny yellow stick arrows, dashed orange reticles covering subjects, plain text over dead sky/tarmac).
  - Cartoon 3D stickers, plastic clipart, or **glowing neon laser cones / sci-fi beams / holographic HUD slop**.
- **Abstract-Physics Physical-Analog Law (`v12.4`, Fixes EP22 R1 Laser Slop):** When the episode covers invisible physics (relativity, radio frequency, gravity, magnetic fields, voltage, software drift), **NEVER ask Nano Banana to draw "signals", "beams", "waves", or "lasers"** — it defaults to glowing neon-cyan/red sci-fi laser cones! Instead, translate the invisible phenomenon into ONE **unmistakable physical mechanical analog** directly attached to real hardware (e.g., an oversized physical white analog clock face mounted inside a gold-foil GPS satellite bus above Earth's limb; a real brushed-steel gauge needle slamming past redline; cracked glass/bent steel showing the physical consequence).
- **Start from the Physical Paradox:** Distill the engineering contradiction into ONE tactile physical scene readable in `< 0.3 seconds` at `160×90` without reading the title.
- **0–3 Bold Words, Zero-Jargon Consumer Hook & 0% Title Overlap (`v12.6`):** Keep thumbnail copy to `0–3` punchy words (`0%` overlap with the title — verified by `qa_thumbnail.py --title ... --thumb ...`). **BAN** dry textbook/engineering jargon labels (`TENSION LEGS`, `SEALED VAULT`, `NOT ABSORBED`, `SILENT HULL`, `M9.0 PROOF`) — translate them into instant human tension/consequence, and pair with mobile-safe **`<= 40–44c` titles (`<= 2` anchor figures, never spec-sheet stacks)**.

## 2. The 6 Non-Repeating Engineering Visual Families
Read the last 3 episodes in `data/episode_registry.json` (`thumbnailFamily`) and pick families NOT used in the last 3 episodes:
1. **`ThermalMaterialReveal`** — Visible extreme heat, cryogenic frost, or phase change on real hardware (glowing titanium seam, furnace turbine blade with cooling film jets).
2. **`MacroStructuralCutaway`** — Photoreal architectural/geotechnical/waterline slice exposing hidden internal mechanism beneath surface.
3. **`MonumentalScaleContrast`** — Dramatic wide/low-angle scale clash pitting a colossal structure against an immediately recognizable human/natural reference.
4. **`SplitFailureVsSurvival`** — Crisp physical failure-vs-engineered-fix contrast within one unified photographic frame.
5. **`ExtremeEnvironmentHero`** — High-shutter field action in punishing physical terrain (space limb, gravel arrestor bed, storm sea) where the hero fills `>= 65%` of the frame.
6. **`TactileEngineeringArtifact`** — Razor-sharp macro hero shot of ONE iconic physical component under unmistakable active stress (analog clock/gauge, cracked eggshell vs tower, blasted concrete rebar).

## 3. Orthogonal Parallel R1 Prompt Blueprint (Wave 1 Parallel with Script Draft)
Invoke `generate_image` / `image-generator` in **Wave 1 IN PARALLEL with Script Drafting** (`0m` critical-path drag!) to produce **2 genuinely orthogonal `16:9` candidates (`OptA` & `OptB`)**:
- **Orthogonal R1 Diversity Rule:** `OptA` and `OptB` MUST use **2 DIFFERENT Engineering Visual Families AND 2 DIFFERENT Layout Geometries** (NEVER two minor wording tweaks of the same composition — prevents EP22's duplicate R1 laser failure!).
- **Rotate 4 Layout Geometries** (never repeat back-to-back): `Z-Depth Breakthrough`, `Diagonal Close-Up`, `Asymmetric Split`, `Macro Edge-to-Edge`.
- **Materiality & Active Verb:** Specify real photographic lenses, natural/industrial key lighting, cast shadows, brushed metal/concrete/water/gold-foil MLI textures, real physical gravity, and an active verb (`dripping`, `glowing`, `sinking`, `slicing`, `imploding`, `cracking`, `ticking`).
- **Massive Straight Solid Typography & Text-Zone Rotation (`v12.5`):** Exact `1–3` words in double quotes, ultra-heavy straight condensed sans-serif, Warm Off-White (`#F2EDE4`) + ONE solid accent block (`#D91E36`, `#D99B26`, or `#2FB7FF`). Rotate text placement across **`Top-Left`**, **`Top-Center Banner`**, **`Left-Side Stack`**, and **`Top-Right`** — **NEVER place typography in the exact same quadrant for `> 2` consecutive episodes**.
- **Bottom-Right Safe Zone (`140x44`):** Keep the bottom-right `15% × 15%` calm and clear of text or focal action so YouTube's duration pill never collides.

## 4. Deterministic `< 1s` Pre-Flight & Single-Sheet Gate A Blind Critic
1. **Normalize, Lint & Build Single Combined Audit Sheet (`< 1s`):**
   ```bash
   python3 scripts/qa_thumbnail.py --episode epXX \
     --compare <OptA_png> <OptB_png> \
     --title "<exact video title>" --thumb "<exact 0-3 word thumb text>" \
     --prev-thumbs <last3_shipped_thumbnails...>
   ```
   - Runs `title.py` (`0%` overlap, `<= 58` chars, `<= 3` words) + deterministic pixel checks (bottom-right `140x44` edge-density clash, NBE cream firewall `> 35%`, flat navy-blueprint firewall `> 45%`, bright neon-cyan/magenta laser cluster `> 2.5%`).
   - Emits **ONE compact `out/thumb_qa_epXX/EpXX_GateA_Sheet.jpg` (~300 KB)** showing `OptA` and `OptB` side-by-side (`640×360` with `140x44` safe-zone box + `160×90` mobile insets) above the 3 prior shipped thumbnails (`320×180`).
2. **Gate A — Fast Fresh-Context Blind Packaging Critic (Evaluates BOTH Candidates in 1 Pass!):**
   Invoke `invoke_subagent` (`TypeName: "research"`, `Model: "inherit"`, read-only, **VISUAL-ONLY — zero code/chat history**) passing ONLY:
   - Exact `title`, `thumbText`, and deterministic `qa_thumbnail.py` JSON output
   - Raw path to the **ONE** combined sheet `out/thumb_qa_epXX/EpXX_GateA_Sheet.jpg` (replaces 6 separate ~7 MB PNGs!)

   **5 Hard Binary VETO Rules** (any `true` vetoes that option):
   1. **AI Slop / Laser Chaos:** Neon laser cones/beams, cartoon/plastic render, floating sci-fi fragments, or cluttered micro-details.
   2. **Cropped / Unrecognizable Hero:** Hero `< 50%` visual impact, dull wide shot, or illegible at `160×90` in `< 0.3s`.
   3. **Weak / Warped Typography:** Misspelled/garbled char (e.g. `°C`), low contrast, tilted text, or unreadable at `160×90`.
   4. **Repeat / Firewall Leak:** Repeats family/layout of the bottom 3 thumbnails OR leaks NBE cream paper / flat navy blueprint.
   5. **Overlap / Safe-Zone Violation:** `> 0%` title overlap OR text/hero colliding with bottom-right `140x44` pill box.

   Required compact JSON reply (`<= 250` tokens):
   ```json
   {"winner":"OptA|OptB|NONE","verdict":"PASS|VETO","score":92,"vetoReasons":[],"concreteFix":""}
   ```
3. **Install & Tiebreaker (Target 1 Pass; Hard Cap 2–3 Rounds):**
   - On `PASS` (`score >= 88`, `0` VETO), immediately run:
     ```bash
     python3 scripts/qa_thumbnail.py --episode epXX --src <winner_png> --install
     ```
     *(Writes `Final/Episode XX/EpXX_Thumbnail_A_EditorialCollage.png`; never create legacy `EpXXThumbnailA.tsx`.)*
   - If R1 vetoes both, regenerate `1–2` targeted fixes addressing `concreteFix` directly into a fresh `EpXX_GateA_Sheet.jpg`.
   - **Autonomous Round-3 Tiebreaker (Zero AFK Deadlock):** If Round 3 still vetoes strictly on subjective taste while **0 Hard Objective Blockers** exist (exact spelling, `0%` overlap, `140x44` clear, unmistakable `160×90` hero, zero slop/lasers), pick the highest-scoring clean candidate, run `--install`, log transparently in `evolution-log.md`, and record `thumbnailFamily` in `data/episode_registry.json`.
