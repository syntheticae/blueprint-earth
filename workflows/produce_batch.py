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
            "Mandatory v5 standards:\n"
            "- Strict 2-color editorial palette (World A warm newsprint #F2EDE4 + #111318 + #D91E36; "
            "World B obsidian #090D14 + #F4F1EA + #C89B54 / #C81E1E). ZERO neon yellow+red+cyan.\n"
            "- Official Concept A Editorial Collage thumbnail (1280x720).\n"
            "- ZERO Three.js toy cylinders; use CssPaperJitter (NEVER SVG PaperWobble) and pre-baked blurred BGs.\n"
            "- Cap every foreground cutout to max 1-2 appearances across the entire episode.\n"
            "- Pair DepthLayeredHero cutouts ONLY with empty environmental plates (zero double-subject ghosting).\n"
            f"- Introduce this episode's elevated craft upgrade: {new_tech}.\n"
            "- Generate scripts, 8-account Gemini TTS + cello BGM, photoreal plates & spill-suppressed chroma cutouts, "
            "all chapter + 2 teaser TSX compositions, register in src/Root.tsx, pass `npx tsc --noEmit`, "
            "and render the full pre-render still grid + Concept A thumbnail."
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
            "(1) Anti-Toy Photorealism & Clean Matte, (2) Cutout Novelty (max 1-2 uses/ep) & No Ghosting, "
            "(3) Strict 2-Color Editorial Restraint & Concept A Thumbnail CTR, "
            "(4) Framing, Safe Zones & Arrow/Label Precision, (5) Elevated Technique Over Previous Episode. "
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

phase("2. Dispatch Cloud Render Matrix (GitHub Actions) & Summarize")
summary = []
for item in results:
    ep_id = item["build"]["episode_id"]
    ok = item["review"]["approved"]
    comps = item["build"]["compositions"]
    dispatched = False
    if ok and dispatch_cloud:
        dispatcher = agent(
            prompt=(
                f"Commit new {ep_id} source & media files in D:/Project/Facebook/BlueprintEarth "
                "(NEVER commit .env or Final/*.mp4), push to origin, and dispatch GitHub Actions render:\n"
                f"gh workflow run render-episode.yml -R syntheticae/blueprint-earth -f episode={ep_id} "
                f"-f master_chapters={','.join(c for c in comps if 'Teaser' not in c)} "
                f"-f teasers={','.join(c for c in comps if 'Teaser' in c)}"
            ),
            role=f"Cloud Dispatcher {ep_id.upper()}",
            type_name="self",
            workspace="inherit",
            model="flash",
        )
        await dispatcher(f"Push {ep_id} and trigger render-episode.yml. Return the run URL or status.", {"type": "string"})
        del dispatcher
        dispatched = True
    summary.append({
        "episode": ep_id,
        "critic_score": item["review"]["score"],
        "approved": ok,
        "dispatched_to_github_actions": dispatched,
    })
    log(f"Done {ep_id}: score={item['review']['score']} dispatched={dispatched}")

print(summary)
