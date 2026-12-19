"""Blueprint Earth v5 — Antigravity `run_workflow` Multi-Episode Parallel Factory & Adversarial Critic Gate.

Invoked via Antigravity's `run_workflow` tool:
  run_workflow(
    ScriptPath="D:/Project/Facebook/BlueprintEarth/workflows/produce_batch.py",
    Args={
      "episodes": [
        {"id": "ep02", "title": "...", "new_technique": "Animated archival timeline bar"},
        {"id": "ep03", "title": "...", "new_technique": "Split-screen archival before/after wipe"}
      ],
      "dispatch_cloud": True
    },
    Description="Produce 2-3 Blueprint Earth episodes in parallel with Adversarial Critic QA"
  )
"""

import json
from pathlib import Path

episodes = args.get("episodes", [])
dispatch_cloud = bool(args.get("dispatch_cloud", True))

if not episodes:
    raise ValueError("Provide args['episodes'] as a list of {id, title, new_technique} dicts.")

# Pre-assign distinct non-repeating openingArchetype per episode BEFORE parallel fan-out
_reg_path = Path("D:/Project/Facebook/BlueprintEarth/data/episode_registry.json")
_reg = json.loads(_reg_path.read_text(encoding="utf-8")) if _reg_path.exists() else {}
_pool = _reg.get("openingArchetypes") or [
    "LiveFootageKineticSlam",
    "MacroPortalZoom",
    "TelemetryCountdownHook",
    "SplitCompareReveal",
    "BlueprintUnfoldStage",
]
_completed_eps = [e for e in (_reg.get("episodes") or []) if e.get("status") == "completed"]
_prev_archetype = _completed_eps[-1].get("openingArchetype", "") if _completed_eps else ""
_used_in_batch: list[str] = []
for _ep in episodes:
    requested = _ep.get("opening_archetype") or _ep.get("openingArchetype")
    if requested and requested in _pool and requested != _prev_archetype and requested not in _used_in_batch:
        chosen = requested
    else:
        chosen = next((a for a in _pool if a != _prev_archetype and a not in _used_in_batch), _pool[0])
    _ep["assigned_archetype"] = chosen
    _prev_archetype = chosen
    _used_in_batch.append(chosen)

phase("1. Parallel Pre-Production (Scripts + 8-Acct TTS + Cutouts + TSX + Still QA Grids)")


async def build_and_critique_episode(ep: dict) -> dict:
    ep_id = ep["id"]
    title = ep["title"]
    new_tech = ep.get("new_technique", "One brand-new elevated tactile motion mechanic")
    assigned_archetype = ep["assigned_archetype"]

    builder = agent(
        prompt=(
            f"You are the Blueprint Earth v6 Hybrid Cinema Producer for {ep_id} ('{title}').\n"
            "Strictly follow D:/Project/Facebook/BlueprintEarth/AGENTS.md and "
            "D:/Project/Facebook/BlueprintEarth/.agents/skills/blueprint-earth-pipeline/SKILL.md.\n"
            "CRITICAL ENVIRONMENT RULE:\n"
            "- On Windows, ALWAYS invoke Python via `C:\\Users\\afa\\AppData\\Local\\Python\\bin\\python.exe` "
            "(NEVER bare `python` or `python3`, which hit the Microsoft Store stub).\n"
            "- NEVER touch HarusnyaHorror/ or Paijo/, and NEVER edit src/Root.tsx directly during parallel pre-prod "
            "(instead export a self-contained `<EpXXCompositions />` React fragment from "
            f"`src/episodes/{ep_id}/compositions.tsx` so Phase 2 wires all episodes into src/Root.tsx cleanly).\n"
            "Mandatory v6 Hybrid Cinema standards:\n"
            "- Canonical Registry & Opening Rotation: Your batch-assigned `openingArchetype` is `" + assigned_archetype + "` "
            "(pre-validated against `data/episode_registry.json` so parallel sibling episodes never collide). Use `" + assigned_archetype + "` from "
            "`src/components/v6/OpeningArchetypes.tsx`. ZERO cream/beige newspaper (`TiltShiftNewspaperSpread`) on Frame 0 of teasers or the first 25s of Ch01 "
            "(ban cream broadsheets 0x on modern tech/cleanroom/aerospace/energy topics; max 1x mid-episode ONLY for authentic historical print).\n"
            "- 100% Free Moving B-Roll (`scripts/broll_fetcher.py`): Run non-interactive `--mode search` then visually inspect candidates via `read_file` "
            "and run `--mode trim` to produce >= 4 pre-graded muted 30fps H.264 clips (`<= 18 MB/ep` total) in `public/media/" + ep_id + "/broll_*.mp4` "
            "plus `public/media/" + ep_id + "/broll_manifest.json` (Pixabay API + zero-key NASA/Wikimedia/Internet Archive; NEVER Unsplash for video). "
            "Use moving B-roll (`videoSrc`) on Frame 0 of BOTH 9:16 teasers and 0-5s of 16:9 Ch01.\n"
            "- Elevated v6 Motion, Grounded Cutouts & Physics Simulators (`src/components/v6/`): Build >= 2 custom animated physics/mechanism simulators "
            "using `MechanismSimKit` (NEVER replace a mechanism explanation with a static photo + red ScribbleCircle), use `GroundedCutout` (contact shadow + "
            "environmental light-wrap), use `ContinuousCameraStage` spatial movement, and mix >= 4 distinct zero-blur transitions from `v6Transitions.tsx` "
            "per chapter (retiring the slow 3-blur loop; zero runtime CSS `gradeFilter`).\n"
            "- Micro-Beat Curiosity & Auto-Timing: Write 2-3 smooth continuous TTS segments/chapter embedded with 5-6 `[[BEAT:role]]` curiosity markers "
            "(Paradox -> Naive Fail -> Mechanism Sim -> Human Analogy -> Stakes -> Bridge), emit `beats[]` in `src/data/" + ep_id + "_timeline.json`, "
            "and drive `<TransitionSeries>` via `computeTransitionDurations` from `src/lib/autoBeatTimeline.ts` (zero manual frame arithmetic).\n"
            "- Strict Color Restraint & Theme-First Bespoke Thumbnail (1280x720, strictly Blueprint Navy #0E2A4D + Pitch Black #111318 + "
            "Warm Archival Cream #F2EDE4 — ZERO floating HTML stickers, ZERO rigid PowerPoint rectangle bars, ZERO pasted CG cutouts, "
            "ZERO forced cookie-cutter repetition, ZERO unnecessary paper grunge, and 100% clear of YouTube's bottom-right 140x44px duration badge verified at 320px mobile scale):\n"
            "  * Match the physical medium to the episode's subject (never edge-pad photographs upward).\n"
            "  * Keep headline and bold sans kicker/subline GLUED tightly together as ONE unified 2-tier visual unit using the organic brushed Blueprint Navy ribbon "
            "(`public/media/ep01_thumbs/navy_brush_ribbon.png`) — NEVER split headline at top and subline 450px away at bottom, and avoid ornate serif kickers.\n"
            "  * Add at most 1 restrained engineering visual cue directly onto the photograph when it sharpens instant comprehension.\n"
            "- Compact Git Audio Rule: store final narration & continuous ambient BGM in `public/audio/" + ep_id + "/` as 256kbps `.mp3` "
            "(via `encode_wav_to_mp3` from `scripts/gemini_tts_pool.py`; keep raw `.wav` only inside ignored `out/`).\n"
            "- ZERO Three.js toy cylinders; use CssPaperJitter (NEVER SVG PaperWobble) and pre-baked `*_blur.jpg` BGs.\n"
            "- Cap every foreground cutout to max 1-2 appearances across the entire episode; pair DepthLayeredHero cutouts ONLY with empty environmental plates.\n"
            "- MapLibre GL flyovers MUST mount once (`useEffect(..., [])`), use `failIfMajorPerformanceCaveat: false`, and max 1 heavy MapLibre/mask beat per chapter.\n"
            f"- Introduce this episode's elevated craft upgrade: {new_tech}.\n"
            "- Deliver 6 full chapters (~8–11 min total runtime) + 2 native 9:16 teasers (~40–50s each) + 1280x720 thumbnail:\n"
            f"  1) `scripts/{ep_id}_script_and_audio.py` -> `public/audio/{ep_id}/*.mp3`, `src/data/{ep_id}_timeline.json` (with `beats[]`), `Final/{ep_id.capitalize()}_Metadata.json`\n"
            f"  2) Run `scripts/broll_fetcher.py` (`--mode search` + `--mode trim`) -> `public/media/{ep_id}/broll_*.mp4` + `broll_manifest.json`, plus photoreal plates & spill-suppressed RGBA cutouts.\n"
            f"  3) Build `src/episodes/{ep_id}/` (6 chapters, Master16x9, Teaser1Vertical, Teaser2Vertical, ThumbnailA_Collage, data module, `compositions.tsx`, AND committed `entry.ts` calling `registerRoot` with `<EpXXCompositions />` for CI sparse-checkout bundling).\n"
            f"  4) Write & run a still renderer (`scripts/render_{ep_id}_stills.py`) bundling `src/episodes/{ep_id}/entry.ts` to `out/{ep_id}_preview_bundle`, render full thumbnail "
            f"(`Final/{ep_id.capitalize()}_Thumbnail_A_EditorialCollage.png`) + beat-by-beat chapter & teaser contact sheets "
            f"(`out/stills_{ep_id}/chapters_grid.png`, `out/stills_{ep_id}/teasers_grid.png`), verify `npx tsc --noEmit` passes, "
            f"and inspect all stills via `read_file` before returning."
        ),
        role=f"Producer {ep_id.upper()}",
        type_name="self",
        workspace="inherit",
    )

    build_out = await builder(
        f"Complete full pre-production and render the pre-render beat still grid + Concept A thumbnail for {ep_id}. "
        "Return paths to the thumbnail, chapter still grid, teaser still grid, and list of Remotion composition IDs.",
        schema={
            "type": "object",
            "properties": {
                "episode_id": {"type": "string"},
                "thumbnail_path": {"type": "string"},
                "chapter_grid_path": {"type": "string"},
                "teaser_grid_path": {"type": "string"},
                "compositions": {"type": "array", "items": {"type": "string"}},
            },
            "required": ["episode_id", "thumbnail_path", "chapter_grid_path", "teaser_grid_path", "compositions"],
        },
    )

    # Mandatory Adversarial Art Director Critic Gate (Fresh Context!)
    critic = agent(
        prompt=(
            "You are a ruthless Netflix/Vox/Johnny Harris/Real Engineering Art Director reviewing Blueprint Earth v6 pre-render stills & manifests. "
            "Inspect EVERY image via read_file plus `public/media/<ep>/broll_manifest.json` and `data/episode_registry.json`, scoring 0-100 across 5 axes (20 pts each): "
            "(1) Anti-Monotony Opening & Moving B-Roll (AUTO-FAIL if ANY cream newspaper appears on Frame 0 teasers or first 25s of Ch01, if opening does not match assigned `openingArchetype` `" + assigned_archetype + "`, or if < 4 verified free B-roll clips exist in `public/media/" + ep_id + "/broll_manifest.json`), "
            "(2) Show-How-It-Works Physics Simulators & Grounded Cutouts (>= 2 custom animated MechanismSimKit simulations, grounded shadows/light-wrap, max 1-2 uses/cutout, zero double-subject ghosting or green halo), "
            "(3) Theme-First Bespoke Thumbnail & Unified Lockup (visual medium matches topic with ZERO forced templates/grunge/pasted CG cutouts; "
            "strictly Navy #0E2A4D + Pitch Black #111318 + Warm Cream #F2EDE4; unified tight 2-tier bold typography lockup using brushed Navy ribbon with ZERO disconnected top/bottom text split "
            "and ZERO rigid CSS boxes; 100% clear of YouTube bottom-right 140x44px timestamp badge at 320px mobile preview), "
            "(4) Motion Variety, Framing & Safe Zones (ContinuousCameraStage spatial movement, >= 4 zero-blur transitions/ch, 9:16 right-rail clearance & karaoke spacing, arrow/label precision), "
            "(5) Elevated Craft & Storytelling Leap Over Prior Episodes (curiosity micro-beats with auto-timing via `autoBeatTimeline.ts`, committed `entry.ts`). "
            "Approve ONLY if score >= 85 and zero auto-fail defects exist."
        ),
        role=f"Art Director Critic {ep_id.upper()}",
        type_name="self",
        workspace="inherit",
    )

    review = await critic(
        f"Inspect these stills via read_file:\n"
        f"- Thumbnail: {build_out['thumbnail_path']}\n"
        f"- Chapters grid: {build_out['chapter_grid_path']}\n"
        f"- Teasers grid: {build_out['teaser_grid_path']}\n"
        "Score honestly and list exact pixel/file fixes if score < 85.",
        schema={
            "type": "object",
            "properties": {
                "score": {"type": "number"},
                "approved": {"type": "boolean"},
                "fixes": {"type": "array", "items": {"type": "string"}},
            },
            "required": ["score", "approved", "fixes"],
        },
    )
    log(f"[{ep_id}] Critic Round 1 score={review['score']} approved={review['approved']}")

    if not review["approved"]:
        await builder(
            f"The Art Director rejected your stills (score {review['score']}/100). Fix ALL issues listed below, "
            f"re-run tsc + bundle + still grids, and return updated status:\n{review['fixes']}",
            schema={"type": "string"},
        )
        review = await critic(
            f"Re-inspect updated stills ({build_out['thumbnail_path']}, {build_out['chapter_grid_path']}, "
            f"{build_out['teaser_grid_path']}) and give final verdict.",
            schema={
                "type": "object",
                "properties": {
                    "score": {"type": "number"},
                    "approved": {"type": "boolean"},
                    "fixes": {"type": "array", "items": {"type": "string"}},
                },
                "required": ["score", "approved", "fixes"],
            },
        )
        log(f"[{ep_id}] Critic Round 2 score={review['score']} approved={review['approved']}")

    del builder
    del critic
    return {"ep": ep, "build": build_out, "review": review}


results = await parallel(episodes, build_and_critique_episode)

phase("2. Wire Root.tsx, Verify Bundle & Dispatch Cloud Render Matrix (GitHub Actions)")
approved_items = [item for item in results if item["review"]["approved"]]
summary = []

if approved_items and dispatch_cloud:
    ep_specs = [
        {
            "episode_id": item["build"]["episode_id"],
            "title": item["ep"]["title"],
            "opening_archetype": item["ep"]["assigned_archetype"],
            "signature_techniques": [item["ep"].get("new_technique", "")],
            "compositions": item["build"]["compositions"],
        }
        for item in approved_items
    ]
    integrator = agent(
        prompt=(
            "You are the Blueprint Earth Release Integrator & Cloud Render Dispatcher.\n"
            "Working in D:/Project/Facebook/BlueprintEarth:\n"
            "1. Wire every approved episode's `compositions.tsx` cleanly into `src/Root.tsx`, verify `src/episodes/<ep>/entry.ts` exists for each episode, and append each episode's `{id, title, status: 'in_progress', pipelineVersion: 'v6', openingArchetype, signatureTechniques}` record to `data/episode_registry.json` (marked `completed` after final QA).\n"
            "2. Run `npx tsc --noEmit` and verify zero TypeScript errors.\n"
            "3. Verify audio files for the new episodes are compact 256kbps `.mp3` (no large `.wav` tracked in public/audio/ep02+).\n"
            "4. Stage and commit ONLY the new episode source/media/audio/scripts/Final thumbnails & metadata "
            "(NEVER commit `.env`, `out/`, or `Final/*.mp4`), and `git push origin main`.\n"
            "5. For EACH approved episode, dispatch GitHub Actions parallel cloud render:\n"
            "   `gh workflow run render-episode.yml -R syntheticae/blueprint-earth -f episode=<ep_id> "
            "-f master_chapters=<comma-separated-ch-ids> -f teasers=<comma-separated-teaser-ids>`\n"
            "6. Wait 5s and list the newly triggered run IDs/URLs via `gh run list -R syntheticae/blueprint-earth --limit 5`."
        ),
        role="Integrator & Cloud Dispatcher",
        type_name="self",
        workspace="inherit",
        model="flash",
    )
    dispatch_report = await integrator(
        f"Integrate into src/Root.tsx, push, and dispatch cloud renders for these approved episodes:\n{ep_specs}",
        schema={"type": "string"},
    )
    del integrator
    log(f"Cloud dispatch report: {dispatch_report}")

for item in results:
    ep_id = item["build"]["episode_id"]
    ok = item["review"]["approved"]
    dispatched = bool(ok and dispatch_cloud)
    summary.append({
        "episode": ep_id,
        "critic_score": item["review"]["score"],
        "approved": ok,
        "thumbnail_path": item["build"]["thumbnail_path"],
        "chapter_grid_path": item["build"]["chapter_grid_path"],
        "teaser_grid_path": item["build"]["teaser_grid_path"],
        "compositions": item["build"]["compositions"],
        "dispatched_to_github_actions": dispatched,
    })
    log(f"Done {ep_id}: score={item['review']['score']} dispatched={dispatched}")

print(summary)
