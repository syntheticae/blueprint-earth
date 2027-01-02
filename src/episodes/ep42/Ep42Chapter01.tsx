import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  SplitCompareReveal,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintBarChart,
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintMarkerAnnotate, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp42Chapter } from "./ep42Data";
import { IcebreakerSpoonBowCad3D } from "./Ep42Cad3D";
import { IceFlexureVsWedgeSim } from "./Ep42Sims";

const TRANS = 16;

export const Ep42Chapter01: React.FC = () => {
  const ch = getEp42Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 5+4+3+4+3 = 19 shots (8+ rapid cuts in 0-30s >= 7, max hold < 5.5s)
  // 7 live B-roll clips (all 1st uses: 01, 02 in SplitCompareReveal + 03, 04, 06, 07, 08)
  const g0 = buildShotGrid(seqDur[0] ?? 506, 5);
  const g1 = buildShotGrid(seqDur[1] ?? 473, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 518, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 268, 4);
  const g4 = buildShotGrid(seqDur[4] ?? 211, 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 506) + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 506) + (seqDur[1] ?? 473) + (seqDur[2] ?? 518) + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: SplitCompareReveal Rotated Cold Open (75° Knife Bow vs 20° Blunt Spoon Bow) — 5 rapid cuts */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 506}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b01_split_compare_open",
                startFrame: g0[0],
                render: () => (
                  <SplitCompareReveal
                    leftVideoSrc="media/ep42/broll_02.mp4"
                    leftImageSrc="media/ep42/broll_02_poster.jpg"
                    rightVideoSrc="media/ep42/broll_01.mp4"
                    rightImageSrc="media/ep42/broll_01_poster.jpg"
                    leftTag="75° SHARP KNIFE BOW · JAMS DEAD"
                    rightTag="20° BLUNT SPOON BOW · CLIMBS UP"
                    headline="30,000 TONS NEVER SLICE ICE"
                  />
                ),
              },
              {
                id: "ch01_b01_sharp_bow_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_03.mp4"
                    imageSrc="media/ep42/broll_03_poster.jpg"
                    fieldStamp="DESTROYER & FREIGHTER BOW · BUILT TO SLICE OPEN WATER"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE INTUITIVE TRAP"
                      value="75° KNIFE BOW"
                      sublabel="BUILT FOR WAVES — FATAL IN 3 m PACK ICE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_wedge_lock_sim",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WEDGE GEOMETRY FAILURE"
                    headline="WHY A RAZOR BOW LOCKS SOLID"
                    drawingNumber="BPE-42-01"
                    tone="obsidian-lab"
                  >
                    <IceFlexureVsWedgeSim mode="wedge_lock" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b01_cracked_ice_broll",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_04.mp4"
                    imageSrc="media/ep42/broll_04_poster.jpg"
                    fieldStamp="MULTI-YEAR ARCTIC SEA ICE · 3 m THICK FLOATING SLABS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="POLAR BARRIER"
                      value="3.0 m ICE"
                      sublabel="920 kg/m³ FROZEN SEA RESISTS LIKE CONCRETE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_spoon_preview_cad",
                startFrame: g0[4],
                render: () => <IcebreakerSpoonBowCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Paradox Flip — Narrow Hull Wedges Dead Solid in Pack Ice (4 rapid cuts) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 473}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b02_versus_knife_vs_spoon",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE POLAR HULL PARADOX"
                    headline="SHARP STEEL WEDGE vs BLUNT SOUP SPOON"
                    drawingNumber="BPE-42-02"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep42/cutout_spoon_bow.png"
                    leftCard={{
                      eyebrow: "RAZOR CARGO STEM (75°)",
                      title: "WEDGES SHUT LIKE A BENCH VISE",
                      statBadge: "JAMS DEAD",
                      accent: "crimson",
                      debunked: true,
                      body: "Shoves frozen ice banks sideways until crushing friction locks both cheeks so tight full reverse cannot escape.",
                    }}
                    rightCard={{
                      eyebrow: "POLAR SPOON BOW (20°)",
                      title: "RIDES ON TOP & SNAPS BY WEIGHT",
                      statBadge: "8x EASIER",
                      accent: "brass",
                      body: "Turns forward propeller thrust upward so 30,000 tons of steel bend the floating slab until its wet underside cracks.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_b02_polar_ship_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_06.mp4"
                    imageSrc="media/ep42/broll_06_poster.jpg"
                    fieldStamp="EARLY POLAR EXPEDITIONS · ORDINARY HULLS TRAPPED FOR MONTHS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FULL REVERSE FAILS"
                      value="VISE LOCK"
                      sublabel="STATIC ICE FRICTION GRIPS BOTH HULL CHEEKS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b02_knife_myth_card",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY AXE PHYSICS FAILS AT SEA"
                    headline="NO BLADE CAN SLICE A 3 m FLOATING SLAB"
                    drawingNumber="BPE-42-03"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 420, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard
                          eyebrow="HISTORICAL POLAR LESSON"
                          title="SHARP V-HULLS GET CRUSHED OR STUCK"
                          statBadge="6.0 MPa WALL"
                          accent="crimson"
                          debunked
                          width={580}
                          revealStartFrame={2}
                        >
                          Squeezing solid sea ice horizontally pits your engines against concrete-grade compressive resistance across both flanks.
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", top: 14, right: 14, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" placement="corner-badge" width={88} height={70} startFrame={4} />
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b02_wedge_encore_sim",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FULL REVERSE CANNOT ESCAPE"
                    headline="FROZEN ICE CHEEKS CLAMP LIKE A VISE"
                    drawingNumber="BPE-42-03B"
                    tone="obsidian-lab"
                  >
                    <IceFlexureVsWedgeSim mode="wedge_lock" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 1899 Yermak Spoon Bow Reveal */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 518}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b03_spoon_cad",
                startFrame: g2[0],
                render: () => <IcebreakerSpoonBowCad3D />,
              },
              {
                id: "ch01_b03_aerial_greenland_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_07.mp4"
                    imageSrc="media/ep42/broll_07_poster.jpg"
                    fieldStamp="1899 YERMAK DESIGN LINEAGE · ROUNDED SPOON FOREFOOT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FIRST POLAR ICEBREAKER · 1899"
                      value="YERMAK"
                      sublabel="THREW OUT THE KNIFE BLADE FOR A SOUP-SPOON BELLY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b03_angle_flap",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NAVAL ARCHITECTURE REVOLUTION"
                    headline="75° KNIFE STEM -> 20° CLIMBING SPOON"
                    drawingNumber="BPE-42-04"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 370, height: 290, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="BOW STEM SLOPE"
                        fromValue="75 deg"
                        toValue="20 deg"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="BLUNT STEEL BELLY"
                        title="ZERO CUTTING EDGES"
                        statBadge="1899 -> TODAY"
                        accent="brass"
                        width={440}
                        revealStartFrame={3}
                      >
                        Instead of slicing forward like an axe, the curved underside glides onto the ice sheet and brings gravity to bear.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Riding Up On Top Until Pure Gravity Snaps the Ice Sheet */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 420}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b04_spoon_flexure_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GRAVITY AS A HYDRAULIC HAMMER"
                    headline="CLIMB ON TOP · BEND DOWN · SNAP FROM BELOW"
                    drawingNumber="BPE-42-05"
                    tone="obsidian-lab"
                  >
                    <IceFlexureVsWedgeSim mode="spoon_flexure" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b04_plate_channel",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep42/plate_01_arctic_icebreaker.jpg"
                    fieldStamp="POLAR ICEBREAKING MECHANICS · ZERO CHAINSAWS · ZERO EXPLOSIVES"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep42/cutout_spoon_bow.png"
                      label="GRAVITY SNAP"
                      sublabel="30,000 t WEIGHT LEVER"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b04_aerial_floe_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_08.mp4"
                    imageSrc="media/ep42/broll_08_poster.jpg"
                    fieldStamp="ARCTIC SEA ICE SHEET · RADIAL FRACTURE UNDER BOW LOAD"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PURE DOWNWARD BENDING"
                      value="0.7 MPa"
                      sublabel="UNDERSIDE TENSION CRACKS CLEANLY UNDER HULL WEIGHT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b04_weight_flap",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TURNING DISPLACEMENT INTO FORCE"
                    headline="30,000 TONS PRESSED STRAIGHT DOWNWARD"
                    drawingNumber="BPE-42-06"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 380, height: 290, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="HULL DISPLACEMENT"
                        fromValue="00,000 t"
                        toValue="30,000 t"
                        flipFrame={2}
                        accent="brass"
                        width={430}
                        fontSize={62}
                      />
                      <BlueprintSpecCard
                        eyebrow="NO BRUTE BLADE"
                        title="GRAVITY DOES THE CRACKING"
                        statBadge="3.0 m SLAB"
                        accent="brass"
                        width={440}
                        revealStartFrame={3}
                      >
                        Propeller thrust slides the bow ramp onto the ice ledge so pure ship weight bends the sheet to failure.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Stakes Bridge — How Frozen Seawater Actually Fails */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 300}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b05_strength_preview_chart",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE DIRECTIONAL FLAW IN SEA ICE"
                    headline="WHY BLUNT STEEL BEATS A RAZOR WEDGE"
                    drawingNumber="BPE-42-07"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, width: "100%" }}>
                      <BlueprintBarChart
                        title="SEA ICE FAILURE STRENGTH BY LOAD AXIS (MPa)"
                        subtitle="HORIZONTAL COMPRESSION vs DOWNWARD FLEXURAL BENDING"
                        maxValue={7.0}
                        width={840}
                        height={430}
                        rows={[
                          { label: "HORIZONTAL CRUSHING (SHARP BOW)", value: 6.0, displayValue: "6.0 MPa", tone: "crimson" },
                          { label: "DOWNWARD FLEXURE (SPOON BOW)", value: 0.7, displayValue: "0.7 MPa", tone: "cyan" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, width: 380 }}>
                        <Img
                          src={staticFile("media/ep42/cutout_spoon_bow.png")}
                          style={{ width: 340, height: 260, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                        />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 18, fontWeight: 700, color: V10_COLORS.brass, textAlign: "center" }}>
                          8x WEAKER IN BENDING
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b05_cad_bridge",
                startFrame: g4[1],
                render: () => <IcebreakerSpoonBowCad3D />,
              },
              {
                id: "ch01_b05_bridge_card",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · INSIDE FROZEN SEAWATER"
                    headline="CONCRETE HORIZONTALLY · GLASS IN BENDING"
                    drawingNumber="BPE-42-08"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_heeling_bubbler.png")}
                        style={{ width: 390, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="MATERIAL ANISOTROPY"
                        title="ONE 90° FORCE ROTATION CHANGES EVERYTHING"
                        statBadge="6.0 -> 0.7 MPa"
                        accent="brass"
                        width={580}
                        revealStartFrame={2}
                      >
                        Microscopic brine pockets hidden inside sea ice turn a concrete-hard wall into brittle glass the instant you bend it downward.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
