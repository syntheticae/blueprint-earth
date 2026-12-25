# Blueprint Earth — Spoken Voice & Packaging Profile (`voice.md`)

Read before writing ANY Blueprint Earth script, title, or thumbnail hook (`Ep16+`). Every sentence is spoken aloud in English to a global US/UK/EU engineering-curious audience — write for the **ear**, never like an encyclopedia or lab abstract.

## Who we are talking to
One curious **25–44 global viewer** (US/UK/EU/CA) who loves *Veritasium × Real Engineering × Fern* — smart enough for real physics, impatient with jargon walls or textbook openings.

## Spoken narration rhythm
- **Target cadence:** `12–18` words per sentence (keep `<= 20%` over `25` words; never a `35–48` word run-on sentence).
- **Mandatory natural contractions:** target **`>= 60%`** (`don't`, `it's`, `doesn't`, `won't`, `can't`, `that's`, `we're`). Zero uncontracted lecture tone (`0%` sounds robotic in TTS).
- **Concrete physical object BEFORE numbers:** Open the first 15 seconds on one unmistakable object + contradiction/stakes (`<= 2` numbers in the opening 60 words). Reveal the pressure, temperature, and meter specs *after* the curiosity gap opens.
- **Causal turns:** Use **`but` / `so` / `yet`** tension across beats (*paradox → failed naive fix → real physics → stakes*).
- **Score Ch01 opening sentence** with `python3 .agents/skills/blueprint-earth-pipeline/scripts/hookscore.py --hook "..."` before spending TTS quota.

## Selective `humanizer` Pass-2 (Strip AI tells, KEEP tension)
Clean ONLY these patterns from `blader/humanizer` (override its flat Wikipedia tone — keep dramatic contrast and awe!):
- **§1 Not X, but Y:** cut empty `"not just X, it's Y"` slogans.
- **§2 Empty one-line closers:** cut lines that just repeat the example before them.
- **§3 Deep-sounding aphorisms:** cut `"fundamentally"`, `"at its core"`, `"the real question is"`.
- **§4 Staged run-ups:** cut `"Here is the part..."`, `"Let's dive in"`, `"In reality"`.
- **§6 Forced triads:** keep threes only when physics truly has 3 parts.
- **§8 Em-dash spam:** **hard budget `<= 6` em-dashes (`—`) per episode** — replace the rest with periods or commas so narration breathes cleanly.
- **§12 Stock AI words:** ban `delve`, `tapestry`, `pivotal`, `crucial`, `underscores`, `testament`, `quietly`, `meticulously`.
- **§15 Shallow `-ing` riders:** cut trailing `"...highlighting/underscoring/reflecting..."` clauses.

## Packaging rules (Zero truncation, zero word duplication)
- **Titles (`<= 58` chars):** concrete curiosity gap + **1 anchor number** (e.g., `Why Tiny Water Bubbles Can Break a 200-Meter Mega-Dam`). Ban `— The Impossible ___ Physics` suffixes.
- **Thumbnails (`<= 3` words):** **`0%` word overlap** with the title! Always lint the pair with:
  `python3 .agents/skills/blueprint-earth-pipeline/scripts/title.py --title "..." --thumb "..."`
- **Shorts titles (`<= 65` chars):** **`Teaser1` is retired (`Ep17+`) — produce 2 standalone Shorts only**; **BAN `"— Launch Teaser"`** suffix and write a standalone concrete physical paradox.
