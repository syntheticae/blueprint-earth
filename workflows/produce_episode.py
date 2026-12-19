"""Blueprint Earth v7 — Single-Episode Flagship Craft Workflow & >= 90/100 Critic Gate.

Produces ONE deeply crafted flagship episode at a time so every release strictly
surpasses the prior episode (`Ep(N) > Ep(N-1)`) through mandatory Pre-Flight
Lesson-Learned Inheritance + up to 2 Adversarial Art Director polish rounds.

Usage via Antigravity `run_workflow`:
  run_workflow(
    ScriptPath="D:/Project/Facebook/BlueprintEarth/workflows/produce_episode.py",
    Args={
      "episode": {
        "id": "ep06",
        "title": "...",
        "opening_archetype": "TelemetryCountdownHook",
        "new_technique": "...",
        "angle_brief": "Optional narrative/physics focus"
      },
      "dispatch_cloud": True
    },
    Description="Produce 1 Blueprint Earth v7 flagship episode with Pre-Flight Lesson Inheritance & >=90/100 Critic Gate"
  )
"""

import json
from pathlib import Path

ep = args.get("episode") or {}
dispatch_cloud = bool(args.get("dispatch_cloud", True))
min_critic_score = int(args.get("min_critic_score", 90))

if not ep or not ep.get("id") or not ep.get("title"):
    raise ValueError("Provide args['episode'] as {id, title, new_technique, [opening_archetype], [angle_brief]}.")

ROOT = Path("D:/Project/Facebook/BlueprintEarth")
REG_PATH = ROOT / "data" / "episode_registry.json"
EVO_PATH = ROOT / ".agents" / "skills" / "blueprint-earth-pipeline" / "references" / "evolution-log.md"

phase("0. Pre-Flight Lesson Inheritance, Opening Rotation & Registry Validation")

_reg = json.loads(REG_PATH.read_text(encoding="utf-8")) if REG_PATH.exists() else {}
_pool = _reg.get("openingArchetypes") or [
    "LiveFootageKineticSlam",
    "MacroPortalZoom",
    "TelemetryCountdownHook",
    "SplitCompareReveal",
    "BlueprintUnfoldStage",
]
_completed_eps = [e for e in (_reg.get("episodes") or []) if e.get("status") == "completed"]
_prev_ep = _completed_eps[-1] if _completed_eps else {}
_prev_archetype = _prev_ep.get("openingArchetype", "")
_prior_techniques = [t for e in _completed_eps for t in (e.get("signatureTechniques") or [])]

requested_arch = ep.get("opening_archetype") or ep.get("openingArchetype")
if requested_arch and requested_arch in _pool and requested_arch != _prev_archetype:
    assigned_archetype = requested_arch
else:
    assigned_archetype = next((a for a in _pool if a != _prev_archetype), _pool[0])

# Extract latest critique row from evolution-log.md so Producer & Critic inherit N-1 lessons automatically
_latest_critique = "(No prior critique row found)"
if EVO_PATH.exists():
    _table_rows = [
        ln.strip()
        for ln in EVO_PATH.read_text(encoding="utf-8").splitlines()
        if ln.strip().startswith("| **")
    ]
    if _table_rows:
        _latest_critique = _table_rows[-1]

ep_id = ep["id"]
title = ep["title"]
new_tech = ep.get("new_technique", "At least one brand-new elevated visual or physics simulator mechanic")
angle_brief = ep.get("angle_brief", "")

log(
    f"[{ep_id}] Pre-flight locked: openingArchetype={assigned_archetype} "
    f"(prev={_prev_archetype}), criticBar>={min_critic_score}/100"
)
log(f"[{ep_id}] Inherited N-1 critique row: {_latest_critique[:260]}")

phase("1. Single-Episode Deep Flagship Pre-Production (Scripts, Audio, Seamless B-Roll, Physics Sims, TSX & Stills)")

builder = agent(
    prompt=(
        f"You are the Blueprint Earth v7 Flagship Producer for {ep_id.upper()} ('{title}').\n"
        "Strictly follow AGENTS.md and .agents/skills/blueprint-earth-pipeline/SKILL.md.\n"
        "ENVIRONMENT & PUBLIC-REPO HYGIENE:\n"
        "- On Windows, ALWAYS invoke Python via `C:\\Users\\afa\\AppData\\Local\\Python\\bin\\python.exe`.\n"
        "- Work strictly inside this repository; NEVER commit `.env`, API keys, private spreadsheet IDs, VPS hostnames, or `Final/*.mp4`.\n"
        "- Export a self-contained `<EpXXCompositions />` from `src/episodes/" + ep_id + "/compositions.tsx` AND a standalone `src/episodes/" + ep_id + "/entry.ts` "
        "(do NOT edit `src/Root.tsx` yet; Phase 3 integrates cleanly after Critic approval).\n\n"
        "MANDATORY PRE-FLIGHT LESSON INHERITANCE (EP(N) MUST STRICTLY BEAT EP(N-1)):\n"
        f"- Latest prior episode critique row to inherit & surpass:\n  {_latest_critique}\n"
        f"- Prior signature techniques already shipped (invent something genuinely fresher): {_prior_techniques[-6:]}\n"
        f"- This episode's mandatory flagship upgrade: {new_tech}\n"
        + (f"- Editorial angle brief: {angle_brief}\n" if angle_brief else "")
        + "\nMANDATORY v7 FLAGSHIP CRAFT STANDARDS:\n"
        f"- Opening Rotation: Use `{assigned_archetype}` from `src/components/v6/OpeningArchetypes.tsx` (prev was `{_prev_archetype}`). "
        "ZERO cream/beige newspaper (`TiltShiftNewspaperSpread`) on Frame 0 of teasers or the first 25s of Ch01.\n"
        "- 100% Free Full-HD 1080p+ Seamless-Loop Moving B-Roll (`scripts/broll_fetcher.py`): Run `--mode search`, visually inspect candidates via `read_file`, "
        "STRICTLY select crisp Full-HD (`1920x1080` or `4K 3840x2160`) sources ONLY (NEVER buriq/soft 720p upscales; for 9:16 vertical teasers REQUIRE native portrait HD or 4K `height >= 1080` sources). "
        "Keep sets focused at **8–10 razor-sharp clips (`3.5–4.5s` each)** so `CRF 18` fits inside the `<= 45 MB` total budget with ZERO auto-bump to CRF 21! "
        "Run `--mode trim --seamless-loop` (`CRF 18`, `-preset medium`, `1920x1080` / `1080x1920` lanczos+unsharp) to produce pre-graded muted 30fps H.264 Full-HD clips "
        f"in `public/media/{ep_id}/broll_*.mp4` + `broll_manifest.json` (Pixabay `large` + NASA `~orig` + Wikimedia/IA HD only; NEVER Unsplash video). "
        "Use `preset='slow-dolly'` on calmer archival Wikimedia/NASA footage for constant visual velocity. "
        "Also ensure ALL still photographic plates (`public/media/" + ep_id + "/*.jpg`) are crisp Full-HD `1920x1080` (quality >= 92, never blurry upscales). "
        "Use moving Full-HD B-roll (`videoSrc`) on Frame 0 of BOTH 9:16 teasers and 0-5s of 16:9 Ch01.\n"
        "- Elevated Physics Simulators, Grounded Cutouts & Spatial Motion (`src/components/v6/`): Build >= 4 bespoke animated physics/mechanism simulators "
        "using `MechanismSimKit` (including v7.2 `ThermalGradientTube` & `LiveTelemetryWaveform` where applicable), use `GroundedCutout` (floor shadow + environmental light-wrap, max 1-2 appearances/cutout), use `ContinuousCameraStage`, "
        "and mix >= 4 distinct zero-blur transitions from `v6Transitions.tsx` per chapter (zero runtime CSS `blur()`/`gradeFilter`, zero Three.js toys).\n"
        "- Caption & Title Hygiene: Write 4-digit years (`2025`, `2026`) directly in TTS scripts so captions never split compound years, and avoid Python `.title()` apostrophe bugs.\n"
        "- Sweet-Spot Runtime & Micro-Beat Auto-Timing: Target **9–12 min** total across 6 tight high-retention chapters (2–3 continuous TTS segments/ch "
        "with 5–6 `[[BEAT:role]]` markers -> `src/data/" + ep_id + "_timeline.json` -> `computeTransitionDurations` from `src/lib/autoBeatTimeline.ts`, "
        "compact 256kbps `.mp3` narration & continuous ambient BGM in `public/audio/" + ep_id + "/`, zero `.wav` tracked).\n"
        "- Theme-First Bespoke Thumbnail (1280x720, strictly Blueprint Navy #0E2A4D + Pitch Black #111318 + Warm Cream #F2EDE4): "
        "untouched theme-matched full-bleed or tailored physical medium (ZERO edge-pad, ZERO rigid CSS boxes, ZERO AI-slop stickers), "
        "tight unified 2-tier bold typography glued via `public/media/ep01_thumbs/navy_brush_ribbon.png`, max 1 restrained engineering visual cue, "
        "100% clear of YouTube's bottom-right 140x44px duration badge verified at 320px mobile width.\n"
        "- Deliverables to verify before returning:\n"
        f"  1) `scripts/{ep_id}_script_and_audio.py`, `public/audio/{ep_id}/*.mp3`, `src/data/{ep_id}_timeline.json`, `Final/{ep_id.capitalize()}_Metadata.json`\n"
        f"  2) `public/media/{ep_id}/broll_*.mp4`, `broll_manifest.json`, photoreal plates & spill-suppressed RGBA cutouts\n"
        f"  3) `src/episodes/{ep_id}/` (6 chapters, Master16x9, Teaser1Vertical, Teaser2Vertical, ThumbnailA_Collage, data module, `compositions.tsx`, `entry.ts`)\n"
        f"  4) `scripts/render_{ep_id}_stills.py` -> `Final/{ep_id.capitalize()}_Thumbnail_A_EditorialCollage.png`, `out/stills_{ep_id}/chapters_grid.png`, "
        f"`out/stills_{ep_id}/teasers_grid.png`, `npx tsc --noEmit` (0 errors), and self-inspection of ALL stills via `read_file`."
    ),
    role=f"Flagship Producer {ep_id.upper()}",
    type_name="self",
    workspace="inherit",
)

build_out = await builder(
    f"Complete full v7 flagship pre-production and render the beat still grids + Concept A thumbnail for {ep_id}. "
    "Return paths to the thumbnail, chapter still grid, teaser still grid, compositions list, and a 1-sentence summary of how N-1 lessons were inherited.",
    schema={
        "type": "object",
        "properties": {
            "episode_id": {"type": "string"},
            "thumbnail_path": {"type": "string"},
            "chapter_grid_path": {"type": "string"},
            "teaser_grid_path": {"type": "string"},
            "compositions": {"type": "array", "items": {"type": "string"}},
            "lessons_inherited_summary": {"type": "string"},
        },
        "required": [
            "episode_id",
            "thumbnail_path",
            "chapter_grid_path",
            "teaser_grid_path",
            "compositions",
            "lessons_inherited_summary",
        ],
    },
)

phase(f"2. Strict Flagship Adversarial Art Director Critic Gate (>= {min_critic_score}/100, up to 2 polish rounds)")

critic = agent(
    prompt=(
        "You are a ruthless Tier-1 Documentary Art Director (Netflix / Vox / Veritasium / Real Engineering standard) auditing Blueprint Earth v7 stills & manifests. "
        f"Inspect EVERY image via `read_file` plus `public/media/{ep_id}/broll_manifest.json` and `data/episode_registry.json`, scoring 0-100 across 5 axes (20 pts each):\n"
        f"1) Anti-Monotony Opening, True Full-HD Anti-Buriq Video & Seamless B-Roll (AUTO-FAIL if ANY cream newspaper appears on Frame 0 teasers or first 25s of Ch01, "
        f"if opening != `{assigned_archetype}`, if < 5 verified free B-roll clips exist in `broll_manifest.json`, if ANY 16:9 clip is < 1920x1080 or ANY 9:16 clip was stretched from < 1080p source or looks soft/blurry/buriq, or if atmospheric loop clips lack `seamlessLoop: true`),\n"
        "2) Show-How-It-Works Physics Simulators & Grounded Cutouts (>= 3 custom animated MechanismSimKit simulations, grounded shadows/light-wrap, max 1-2 uses/cutout, zero double-subject ghosting or green halo),\n"
        "3) Theme-First Bespoke Thumbnail & Unified Lockup (strictly Navy #0E2A4D + Black #111318 + Warm Cream #F2EDE4; unified tight 2-tier bold typography via brushed Navy ribbon; zero rigid boxes/stickers; clear of bottom-right 140x44px pill at 320px),\n"
        "4) Motion Variety, Framing & Safe Zones (ContinuousCameraStage spatial movement, >= 4 zero-blur transitions/ch, 9:16 right-rail clearance & crisp karaoke spacing),\n"
        f"5) Lesson-Learned Inheritance & Measurable Craft Leap Over N-1 (AUTO-FAIL if ANY defect from prior critique row recurs or if this episode does not visibly surpass prior episodes:\n  {_latest_critique}).\n"
        f"Approve ONLY if score >= {min_critic_score} AND zero auto-fail defects exist."
    ),
    role=f"Flagship Critic {ep_id.upper()}",
    type_name="self",
    workspace="inherit",
)

review_schema = {
    "type": "object",
    "properties": {
        "score": {"type": "number"},
        "approved": {"type": "boolean"},
        "fixes": {"type": "array", "items": {"type": "string"}},
    },
    "required": ["score", "approved", "fixes"],
}

review = await critic(
    f"Inspect these stills via read_file:\n"
    f"- Thumbnail: {build_out['thumbnail_path']}\n"
    f"- Chapters grid: {build_out['chapter_grid_path']}\n"
    f"- Teasers grid: {build_out['teaser_grid_path']}\n"
    f"Producer claims N-1 lessons inherited: {build_out['lessons_inherited_summary']}\n"
    f"Score ruthlessly against >= {min_critic_score}/100 and list exact pixel/file fixes if not approved.",
    schema=review_schema,
)
log(f"[{ep_id}] Critic Round 1: score={review['score']} approved={review['approved']}")

for polish_round in (1, 2):
    if review["approved"] and review["score"] >= min_critic_score:
        break
    await builder(
        f"Art Director Polish Round {polish_round} (score {review['score']}/100, bar is {min_critic_score}/100). "
        f"Fix EVERY item below, re-verify `npx tsc --noEmit`, re-bundle & re-render all stills/thumbnail, and confirm:\n{review['fixes']}",
        schema={"type": "string"},
    )
    review = await critic(
        f"Re-inspect updated stills after Polish Round {polish_round} "
        f"({build_out['thumbnail_path']}, {build_out['chapter_grid_path']}, {build_out['teaser_grid_path']}) and give verdict.",
        schema=review_schema,
    )
    log(f"[{ep_id}] Critic Round {polish_round + 1}: score={review['score']} approved={review['approved']}")

del builder
del critic

approved = bool(review["approved"] and review["score"] >= min_critic_score)

phase("3. Wire Root.tsx, Public-Repo Zero-Leak Verify & Unlimited Cloud Dispatch")
dispatch_report = "skipped (not approved or dispatch_cloud=False)"
if approved and dispatch_cloud:
    integrator = agent(
        prompt=(
            "You are the Blueprint Earth v7 Release Integrator & Public-Cloud Dispatcher.\n"
            "1. Wire `src/episodes/" + ep_id + "/compositions.tsx` cleanly into `src/Root.tsx`, confirm `src/episodes/" + ep_id + "/entry.ts` exists, "
            "and append `{id, title, status: 'in_progress', pipelineVersion: 'v7', openingArchetype, signatureTechniques}` to `data/episode_registry.json`.\n"
            "2. Run `npx tsc --noEmit` (0 errors) and verify zero `.wav` files in `public/audio/ep02+` and zero secrets/private Sheet IDs in staged diff.\n"
            "3. Stage & commit ONLY the new episode code/media/audio/scripts/Final thumbnails & metadata (NEVER `.env`, `out/`, or `Final/*.mp4`) and `git push origin main`.\n"
            "4. Dispatch GitHub Actions public cloud render:\n"
            f"   `gh workflow run render-episode.yml -R syntheticae/blueprint-earth -f episode={ep_id} "
            "-f master_chapters=<comma-separated-ch-ids> -f teasers=<comma-separated-teaser-ids>`\n"
            "5. Wait 5s and return the triggered GitHub Actions run ID and URL via `gh run list -R syntheticae/blueprint-earth --limit 3`."
        ),
        role="Integrator & Cloud Dispatcher",
        type_name="self",
        workspace="inherit",
        model="flash",
    )
    dispatch_report = await integrator(
        f"Integrate, push, and dispatch cloud render for approved flagship episode:\n"
        f"{json.dumps({'episode_id': ep_id, 'title': title, 'opening_archetype': assigned_archetype, 'signature_techniques': [new_tech], 'compositions': build_out['compositions']}, indent=2)}",
        schema={"type": "string"},
    )
    del integrator
    log(f"[{ep_id}] Cloud dispatch: {dispatch_report}")

result = {
    "episode": ep_id,
    "opening_archetype": assigned_archetype,
    "critic_score": review["score"],
    "approved": approved,
    "thumbnail_path": build_out["thumbnail_path"],
    "chapter_grid_path": build_out["chapter_grid_path"],
    "teaser_grid_path": build_out["teaser_grid_path"],
    "compositions": build_out["compositions"],
    "dispatched_to_github_actions": bool(approved and dispatch_cloud),
    "dispatch_report": dispatch_report,
}
print(result)
