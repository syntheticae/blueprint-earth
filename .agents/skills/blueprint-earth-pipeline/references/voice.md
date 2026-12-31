# Blueprint Earth — Spoken Voice & Packaging Profile (`voice.md`)

Read before writing ANY Blueprint Earth script, title, or thumbnail hook (`Ep16+`). Every sentence is spoken aloud in English to a global US/UK/EU engineering-curious audience — write for the **ear**, never like an encyclopedia or lab abstract.

## Who we are talking to
One curious **25–44 global viewer** (US/UK/EU/CA) who loves *Veritasium × Real Engineering × Fern* — smart enough for real physics, impatient with jargon walls or textbook openings.

## Narrator Identity & Spoken Rhythm (`v12.3`: Unified Steady Tempo Lock)
- **Locked Voice:** **`Zubenelgenubi`** (`gemini-3.8-flash-tts`, AI Studio Interactions API only, strict fail-closed — no `edge-tts`/lite/vertex fallback).
  - **Long-Form 16:9:** target steady **`~188 WPM`** across EVERY chapter and segment (two-sided post-trim polish `min_tempo=0.88`, `max_tempo=1.10`, `max_silence=0.25s`; audit band `178–198` ch / `176–200` seg, intra-episode chapter spread **`<= 12 WPM`**, adjacent chapter jump **`<= 10 WPM`**) — lively, warm, and rhythmically consistent from minute 0 to finale.
  - **Standalone Shorts 9:16:** target **`~176 WPM`** (audit band `168–186`, `min_tempo=0.88`, `max_tempo=1.08`, `max_silence=0.30s`), **`135–155` spoken words**, `<= 6` number tokens, and **`2–3` crisp `0.45–0.65s` micro-pauses** (`[[PAUSE:0.55]]`) at key twists so viewers never feel rushed.
- **Delivery presets (`deliveryPreset`):** `hook`, `workshop` (default), `tension`, `resolve` — all 4 lock to steady `188 WPM` and modulate vocal tone/warmth/focus ONLY (never speed up or slow down between chapters).
- **Crisp Visual Beat Pauses (`v11.3`):** Author `>= 6` short **`[[PAUSE:1.0]]`–`[[PAUSE:1.4]]`** visual reveal beats across 16:9 chapters (NEVER awkward `2.0–2.7s` dead narration stalls — v11 caps spliced pauses at `<= 1.45s` and lets real CC0 music bloom gently into each beat).
- **Target cadence:** `12–18` words per sentence (`avg <= 19.0w` hard error; keep `<= 20%` over `25` words).
- **Mandatory natural contractions:** **`>= 55%` hard floor** (target `>= 60%`: `don't`, `it's`, `doesn't`, `won't`, `can't`, `that's`, `we're`).
- **Direct `"you"` engagement:** Keep conversational `"you"` / `"your"` connection alive in **`>= 5/6` chapters** (never drop into sterile audioguide narration).
- **Concrete physical object BEFORE numbers:** Open the first 15 seconds on one unmistakable object + contradiction/stakes (**`<= 2` numbers in the opening 60 words**).
- **Shorts Beat 01 Hook & Logical Loop Rule (`v11.3`):** `leadSec == 0.0`, opening sentence **`<= 16` spoken words** and **`<= 2` numbers**, `deliveryPreset: "hook"`, paired visually with `<ShortsParadoxHookV10 />`. The seam `[final 12 words] -> [opening 12 words]` MUST read as one grammatically AND logically true sentence (ban vague `"which still makes you wonder,"` or mismatched causal tails).
- **Causal turns:** Use **`but` / `so` / `yet`** tension across beats (*paradox → failed naive fix → real physics → stakes*).
- **Mandatory 5-Hook Competition + Pre-TTS Script Review (`v11.3`):** Draft with `.agents/skills/bpe-scriptwriter/SKILL.md`, score **Ch01, Short1, AND Short2** opening lines (`hookscore.py >= 65`), run `python3 scripts/audit_script_craft.py --spec out/<ep>_script.json --strict`, and pass fresh-context `.agents/skills/bpe-script-reviewer/SKILL.md` (`>= 88/100`) before spending TTS quota.

## Selective `humanizer` Pass-2 (Strip AI tells, KEEP tension)
Clean ONLY these patterns from `blader/humanizer` (override its flat Wikipedia tone — keep dramatic contrast and awe!):
- **§1 Not X, but Y:** cut empty `"not just X, it's Y"` slogans.
- **§2 Empty one-line closers:** cut lines that just repeat the example before them.
- **§3 Deep-sounding aphorisms:** cut `"fundamentally"`, `"at its core"`, `"the real question is"`.
- **§4 Staged run-ups (`<= 2`/ep hard cap):** cut `"Here's the hidden catch"`, `"The scariest part?"`, `"Let's dive in"`, `"Here's why"`.
- **§6 Forced triads:** keep threes only when physics truly has 3 parts.
- **§8 Em-dash spam:** **hard budget `<= 6` em-dashes (`—`) per episode** — replace the rest with periods or commas so narration breathes cleanly.
- **§12 Stock AI words (`0` tolerance):** ban `delve`, `tapestry`, `pivotal`, `crucial`, `underscores`, `testament`, `quietly`, `meticulously`, `intricate`, `robust`, `showcase`, `landscape`.
- **§15 Trailing `-ing` participle riders (`<= 4`/ep hard cap):** break repetitive `", letting/locking/creating/concentrating/bringing/triggering..."` sentence tails into varied clean stops and causal turns; ban recycled clichés (`"every single ___"`, `"snapped like dry chalk"`, `"exploded into dust with zero warning"`).

## Packaging rules (Zero truncation, zero word duplication)
- **Titles (`<= 58` chars):** concrete curiosity gap + **1 anchor number** (e.g., `Why Tiny Water Bubbles Can Break a 200-Meter Mega-Dam`). Ban `— The Impossible ___ Physics` suffixes.
- **Thumbnails (`<= 3` words):** **`0%` word overlap** with the title! Always lint the pair with:
  `python3 .agents/skills/blueprint-earth-pipeline/scripts/title.py --title "..." --thumb "..."`
- **Shorts titles (`<= 65` chars):** **`Teaser1` is retired (`Ep17+`) — produce 2 standalone Shorts only**; **BAN `"— Launch Teaser"`** suffix and write a standalone concrete physical paradox.
