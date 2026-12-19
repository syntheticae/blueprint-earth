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

episodes = args.get("episodes", [])
dispatch_cloud = bool(args.get("dispatch_cloud", True))

if not episodes:
    raise ValueError("Provide args['episodes'] as a list of {id, title, new_technique} dicts.")

phase("1. Parallel Pre-Production (Scripts + 8-Acct TTS + Cutouts + TSX + Still QA Grids)")


async def build_and_critique_episode(ep: dict) -> dict:
    ep_id = ep["id"]
    title = ep["title"]
    new_tech = ep.get("new_technique", "One brand-new elevated tactile motion mechanic")

    builder = agent(
        prompt=(
            f"You are the Blueprint Earth v5 Producer for {ep_id} ('{title}').\n"
            "Strictly follow D:/Project/Facebook/BlueprintEarth/AGENTS.md and "
            "D:/Project/Facebook/BlueprintEarth/.agents/skills/blueprint-earth-pipeline/SKILL.md.\n"
            "CRITICAL ENVIRONMENT RULE:\n"
            "- On Windows, ALWAYS invoke Python via `C:\\Users\\afa\\AppData\\Local\\Python\\bin\\python.exe` "
            "(NEVER bare `python` or `python3`, which hit the Microsoft Store stub).\n"
            "- NEVER touch HarusnyaHorror/ or Paijo/, and NEVER edit src/Root.tsx directly during parallel pre-prod "
            "(instead export a self-contained `<EpXXCompositions />` React fragment from "
            f"`src/episodes/{ep_id}/compositions.tsx` so Phase 2 wires all episodes into src/Root.tsx cleanly).\n"
            "Mandatory v5 standards:\n"
            "- Strict 2-color editorial palette (World A warm archival newsprint #F2EDE4 + #111318 + #D91E36; "
            "World B desaturated obsidian #090D14 + #F4F1EA + #C89B54 / #C81E1E). ZERO neon yellow+red+cyan.\n"
            "- Official Alternating Dual-Archetype Thumbnail Standard (1280x720, strictly Blueprint Navy #0E2A4D + Pitch Black #111318 + "
            "Warm Archival Cream #F2EDE4 — ZERO floating HTML stickers, ZERO tilted generic boxes, ZERO pasted CG cutouts, and 100% clear of "
            "YouTube's bottom-right 140x44px duration badge):\n"
            "  * ODD episodes (ep01, ep03, ep05...) MUST use Archetype V3.2 (Tactile Torn-Paper Blueprint Reveal — matching Ep01ThumbV3_TornBlueprint.tsx): "
            "heavy woven dark Blueprint Navy cotton paper physically ripped wide open across upper-center revealing the real-world hidden environment & macro specimen, "
            "with Warm Cream 2-line poster headline + tilted Pitch Black micro-tag + wide-tracked subline + paper-weave soft-light ink fusion.\n"
            "  * EVEN episodes (ep02, ep04, ep06...) MUST use Archetype V2.2 (35mm Photojournalistic Folded Depth Poster — matching Ep01ThumbV2_FoldedDepth.tsx): "
            "ONE unified 35mm Tri-X monochrome documentary photograph against a pale overcast sky, surgical flood-fill sky matte slipping colossal Blueprint Navy "
            "multiply-fused display typography directly BEHIND the real foreground silhouette, Pitch Black serif kicker above, organic fractal hand-torn cream deckle edge "
            "(`public/media/ep01_thumbs/v2_torn_paper_band.png`) revealing a solid Navy bottom bar (spec text left-of-center), and physical cross-fold poster creases "
            "(`public/media/ep01_thumbs/folded_poster_overlay.jpg`).\n"
            "- Compact Git Audio Rule: store final narration & BGM in `public/audio/" + ep_id + "/` as 256kbps `.mp3` "
            "(via `encode_wav_to_mp3` from `scripts/gemini_tts_pool.py`; keep raw `.wav` only inside ignored `out/`).\n"
            "- ZERO Three.js toy cylinders; use CssPaperJitter (NEVER SVG PaperWobble) and pre-baked `*_blur.jpg` BGs.\n"
            "- Cap every foreground cutout to max 1-2 appearances across the entire episode (generate fresh chapter-specific cutouts).\n"
            "- Pair DepthLayeredHero cutouts ONLY with empty environmental plates (zero double-subject ghosting).\n"
            "- MapLibre GL flyovers MUST mount once (`useEffect(..., [])`), use `failIfMajorPerformanceCaveat: false`, "
            "and drive camera movement via CSS 2.5D transform (zero per-frame `jumpTo`).\n"
            f"- Introduce this episode's elevated craft upgrade: {new_tech}.\n"
            "- Deliver 6 full chapters (~8–11 min total runtime) + 2 native 9:16 teasers (~40–50s each) + 1280x720 thumbnail:\n"
            f"  1) `scripts/{ep_id}_script_and_audio.py` -> `public/audio/{ep_id}/*.mp3`, `src/data/{ep_id}_timeline.json`, `Final/{ep_id.capitalize()}_Metadata.json`\n"
            f"  2) Generate photoreal plates & solid #00FF00 chroma-green studio subjects via image-generator, extract spill-suppressed RGBA cutouts "
            f"and pre-baked `*_blur.jpg` plates into `public/media/{ep_id}/`, visually verify cutouts.\n"
            f"  3) Build `src/episodes/{ep_id}/` (6 chapters, Master16x9, Teaser1Vertical, Teaser2Vertical, ThumbnailA_Collage, data module, `compositions.tsx`).\n"
            f"  4) Write & run a still renderer (`scripts/render_{ep_id}_stills.py`) using a temporary entry or after checking types, "
            f"wait: to render diagnostic stills cleanly without editing src/Root.tsx, temporarily create `src/episodes/{ep_id}/_preview_entry.ts` "
            f"calling `registerRoot` with `EpXXCompositions`, bundle to `out/{ep_id}_preview_bundle`, render full thumbnail "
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
            "You are a ruthless Netflix/Vox/Johnny Harris Art Director reviewing Blueprint Earth pre-render stills. "
            "Inspect EVERY image via read_file and score 0-100 across 5 axes (20 pts each): "
            "(1) Anti-Toy Photorealism & Clean Chroma Matte (zero green halo, zero AI garbled text), "
            "(2) Cutout Novelty (max 1-2 uses/ep) & No Double-Subject Ghosting, "
            "(3) Official Alternating V3.2/V2.2 Thumbnail & Color Restraint (Odd=V3.2 Torn Blueprint Navy Reveal with authentic environment inside rip; "
            "Even=V2.2 Unified 35mm Folded Depth Poster with clean sky-masked Blueprint Navy giant type & organic torn bottom band; strictly Navy #0E2A4D + "
            "Pitch Black #111318 + Warm Cream #F2EDE4; ZERO floating stickers/CG cutouts/neon circus; bottom-right YouTube timestamp safe zone clear), "
            "(4) Framing, Safe Zones (especially 9:16 Reels right-rail margin & karaoke spacing) & Arrow/Label Precision, "
            "(5) Elevated New Visual/Motion Technique Over Ep01. "
            "Approve ONLY if score >= 85 and zero critical visual defects exist."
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
    return {"build": build_out, "review": review}


results = await parallel(episodes, build_and_critique_episode)

phase("2. Wire Root.tsx, Verify Bundle & Dispatch Cloud Render Matrix (GitHub Actions)")
approved_items = [item for item in results if item["review"]["approved"]]
summary = []

if approved_items and dispatch_cloud:
    ep_specs = [
        {
            "episode_id": item["build"]["episode_id"],
            "compositions": item["build"]["compositions"],
        }
        for item in approved_items
    ]
    integrator = agent(
        prompt=(
            "You are the Blueprint Earth Release Integrator & Cloud Render Dispatcher.\n"
            "Working in D:/Project/Facebook/BlueprintEarth:\n"
            "1. Wire every approved episode's `compositions.tsx` cleanly into `src/Root.tsx`.\n"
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
