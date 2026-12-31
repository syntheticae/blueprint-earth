---
name: bpe-scriptwriter
description: >-
  Draft high-retention, natural human-sounding Blueprint Earth long-form
  (6-chapter) and standalone Shorts scripts before TTS. Use before authoring
  out/<ep>_script.json for any Blueprint Earth episode to generate 5 scored
  hooks, enforce Curious Field Engineer spoken rhythm, eliminate AI prose
  tells, enforce TTS spoken-unit spelling and arithmetic consistency, and
  verify logical Short loops.
---

# Blueprint Earth Scriptwriter (`v12.6`)

Write scripts people finish listening to — never museum audioguides or textbook abstracts. Every draft MUST clear strict deterministic pre-flight checks AND an independent `bpe-script-reviewer` audit (`<= 2` passes) **before spending a single Gemini TTS call**.

## 1. Load Channel Voice Profile (Modular Slot)
Read `.agents/skills/blueprint-earth-pipeline/references/voice.md` first.
*(Decoupled from channel voice rules so this workflow clones cleanly across channels by swapping `voice.md`.)*

## 2. 5-Hook Competition & Anti-Template Diversity (Long-Form + Both Shorts)
Never settle for the first opening sentence. For **each** of `Ch01`, `Short1`, and `Short2`:
1. Draft **5 distinct opening sentences** (`9–22` spoken words, concrete physical object before specs, `<= 2` numbers) across different formulas (*The Warning*, *The Impossible Claim*, *The Paradox*, *The Question*, *The Contrarian Bet*).
2. Score all 5 via `python3 .agents/skills/blueprint-earth-pipeline/scripts/hookscore.py --hook "<candidate>" --json`.
3. Pick ONLY a hook with total **`>= 65`** (target `>= 72`), **`CURIOSITY >= 70` (target `>= 80`)**, and **ZERO self-answering pivots in line 1** (ban `"because"`, `"so that"`, `"which means"`, `"and that's why"` inside sentence 1!).
   - **Natural Address Rule (`v12.5`):** Use `"you"` only on viewer-touched hardware (phones, GPS, LEDs, cars). On heavy military/industrial/aerospace hardware, write vivid third-person physical scale/action (`hookscore.py` grants physical immersion credit automatically) — **NEVER force absurd possessives** like `"your twin afterburners"`, `"your submarine"`, `"your carrier deck"`, or `"your oil rig"` (hard ERROR on `EP35+`).
4. **Hard Anti-Template Gates (`Ep20+`):**
   - Never extend a `>= 3`-ep consecutive `"Why ..."` / `"How ..."` title streak against `data/episode_registry.json`.
   - Never clone the previous episode's `Ch01` opening syntax AND never give `Short1` and `Short2` identical clause stems or both `Why/Would/Could/What` questions.
   - **Strict Single-Track BGM (`Ep21+`):** Declare top-level `bgmActs` with **strictly `1` continuous track across all 6 chapters** (`MAX_EPISODE_BGM_TRACKS = 1`) rotated away from the prior episode across `bgm_bpe_anchor.mp3` (*Planeteer Reaction*) → `bgm_bpe_drive.mp3` (*Driving Concern*) → `bgm_bpe_resolve.mp3` (*Arpent*), plus 1 `bgmTrack` per Short.

## 3. Long-Form Structure (`6` Chapters, `~1,580–1,680` Words, `9m15s–10m15s` @ `188 WPM`)
- **Dynamic Act Rhythm, Mid-Video Open Loops & End-Screen Bridge (`v12.6`):** Vary chapter weights instead of flat `1.50m × 6` metronomic blocks (`Ch01` brisk `~1.1–1.3m`, climax `Ch03/Ch04` deep `~1.8–2.1m`, `Ch06` crisp payoff + **10s End-Screen curiosity bridge**). Plant **at least 2 nested open-loop escalations / reversals inside `Ch02` and `Ch03/Ch04`** (before viewers hit the `0:30 → 4:30` slide) so curiosity re-arms mid-video. **BAN** closed poetic wraps (`"Next time you watch/look/see..."`) in `Ch06` (`EP35+` hard ERROR).
- **Engagement Metadata (`v12.6`):** Emit a crisp 1-line debate question in `pinnedComment` inside the episode metadata pack (`EpXX_Metadata.json`) so every upload ships ready to pin.
- **2 continuous TTS segments/chapter (`12` calls)** with `4–6` `[[BEAT:role]]` markers (*Paradox → Failed Naive Idea → Mechanism → Human-Scale Analogy → Failure Stakes → Bridge*) and **`>= 6` crisp visual beat pauses `[[PAUSE:1.0]]`–`[[PAUSE:1.4]]`** (never `> 1.6s`).
- **Spoken Rhythm & Anti-Slop Invariants (Enforced Deterministically):**
  - Sentence average `12–18w` (`<= 19.0w` ceiling), contractions `>= 60%`, `<= 6` em-dashes (`—`).
  - **Zero sentence-rhythm monotony:** Never write `>= 3` consecutive sentences starting with the same word (`The/Every/This/It`) or `>= 4` consecutive sentences within `±2` words of each other.
  - **Hard Slop Caps:** `<= 4` `§15` trailing `", -ing"` riders; `<= 2` `§4` staged signposts (`"Here's the catch."`, `"Here's why."`); `<= 1` `§1` `"not just X, it's Y"`; **`0`** `§3` (`fundamentally`), **`0`** `§12` AI buzzwords (`delve`, `tapestry`, `pivotal`, `crucial`, `underscores`, `testament`, `meticulously`, `quietly`, `intricate`, `robust`, `showcase`, `landscape`), and **`0`** clichés (`"every single"`, `"snapped like dry chalk"`, `"which still makes you wonder"`).
  - Keep direct **`"you"` engagement** in **`>= 5/6` chapters** with authentic engineering perspective/friction.
- **TTS Spoken-Unit Spelling & Cross-Unit Arithmetic Law (`v12.4`):**
  - **Spell out ALL scientific symbols & abbreviated units in narration text** (`chapters` AND `shorts`) so `Zubenelgenubi` speaks naturally and word counts stay accurate: write `"microseconds"`, `"megahertz"`, `"gigahertz"`, `"kilometers per hour"`, `"degrees Celsius"`, `"nanoseconds"`, `"4-digit years"` — **NEVER raw `μ`, `°C`, `Ω`, `Δ`, `MHz`, `GHz`, `km/h`, `_` subscripts, or `4.46E-10` in spoken narration!**
  - **Exact Arithmetic Consistency:** Whenever narration states parts `A`, `B`, and net `C` (across chapters AND Shorts), verify `|B ± A| == C` to the exact spoken decimal place (e.g., `-7.21 + 45.85 = +38.64`, NEVER `-7.2 + 45.9 = 38.6`!).

## 4. Standalone Shorts Craft (`2` Shorts, `90–115` Words Each, `30–38s` @ `176 WPM`, `v12.6`)
- **Anti-Swipe `0–2s` Hook (`v12.6`, `EP36+`):** First sentence strictly **`<= 11w` (`6–9w` target, `<= 1` number)** with immediate physical tension on Frame 1 (`> 14w` hard ERROR). Keep **`<= 6` number tokens**, `leadSec: 0.0`, `deliveryPreset: "hook"`, zero `"Part 1 / Part 2"`, zero spammy `"subscribe"` / `"link in bio"` outros.
- **Embed `2–4` crisp micro-pauses `[[PAUSE:0.50]]`–`[[PAUSE:0.65]]`** at story turns.
- **Option 1A Closing Choice (Pick One):** Either end with ONE natural 2-second cliffhanger pointer to the Related Video (`"linked right below"`) **OR** end on a seamless open loop where `[last 12 words] + [first 12 words]` reads aloud as ONE grammatically smooth, factually true sentence (zero lazy `"which still makes you wonder"` / `"leaving one question"` connectors).

## 5. Mandatory `< 1s` Pre-Review Verification Gate
Pass BOTH deterministic commands with `0` errors BEFORE calling `bpe-script-reviewer`:
```bash
python3 scripts/audit_script_craft.py --spec out/<ep>_script.json --strict --json-out out/<ep>_craft_lint.json
python3 scripts/episode_audio_builder.py --spec out/<ep>_script.json --lint-only
```
Pass `out/<ep>_craft_lint.json` directly into `bpe-script-reviewer` so zero time is wasted re-running scripts.
