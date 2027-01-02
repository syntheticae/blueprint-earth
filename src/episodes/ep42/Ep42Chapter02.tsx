import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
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
  SpecimenSpine,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp42Chapter } from "./ep42Data";
import { IcebreakerSpoonBowCad3D } from "./Ep42Cad3D";
import { IceFlexureVsWedgeSim } from "./Ep42Sims";
import { EP42_SPECIMEN_STAGES, renderEp42SpecimenSvg } from "./Ep42Specimen";

const TRANS = 16;

export const Ep42Chapter02: React.FC = () => {
  const ch = getEp42Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+4+3+4+3 = 18 shots (all holds < 6.0s)
  // 7 live B-roll clips (all 1st uses: 05, 09, 10, 11, 12, 14, 15 — 0 overlap with Ch01!)
  const g0 = buildShotGrid(seqDur[0] ?? 609, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 669, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 404, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 635, 4);
  const g4 = buildShotGrid(seqDur[4] ?? 402, 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting={null}
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 609) + g1[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 609) + (seqDur[1] ?? 669) + (seqDur[2] ?? 404) + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 6.0 MPa Horizontal Compression Wall + SpecimenSpine Stage 0 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 609}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_broken_slabs_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_05.mp4"
                    imageSrc="media/ep42/broll_05_poster.jpg"
                    fieldStamp="MULTI-YEAR ARCTIC SEA ICE · UNIAXIAL COMPRESSIVE STRENGTH ~6.0 MPa"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="EDGE-TO-EDGE CRUSHING"
                      value="6.0 MPa"
                      sublabel="RIVALS LOW-GRADE STRUCTURAL CONCRETE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_specimen_s0",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-42"
                    specimenName="POLAR ICEBREAKER ARCHITECTURE"
                    stages={EP42_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.82}
                    renderSpecimenSvg={renderEp42SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_b01_glacier_wall_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_09.mp4"
                    imageSrc="media/ep42/broll_09_poster.jpg"
                    fieldStamp="VERTICAL CARGO STEM IMPACT · STOPPED DEAD BY COMPRESSION"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch02_b01_concrete_card",
                startFrame: g0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="UNIAXIAL CRUSHING RESISTANCE"
                    headline="VERTICAL BOWS HIT A CONCRETE WALL"
                    drawingNumber="BPE-42-09"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 390, height: 300, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="EDGE-TO-EDGE SEA ICE"
                        title="6.0 MPa COMPRESSIVE STRENGTH"
                        statBadge="CONCRETE WALL"
                        accent="crimson"
                        width={560}
                        revealStartFrame={2}
                      >
                        Squeezing multi-year sea ice straight ahead pits vertical steel stems against low-grade structural concrete resistance.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Wedge Clamp — Sharp V-Bow Hammered Into Green Oak */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 520}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_wedge_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FORCE VECTOR DECOMPOSITION"
                    headline="FORWARD THRUST TURNS INTO A SIDEWAYS VISE"
                    drawingNumber="BPE-42-10"
                    tone="obsidian-lab"
                  >
                    <IceFlexureVsWedgeSim mode="wedge_lock" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b02_ridge_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_10.mp4"
                    imageSrc="media/ep42/broll_10_poster.jpg"
                    fieldStamp="PACK ICE PRESSURE RIDGE · LATERAL CLAMPING LOCKS SHARP CHEEKS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE BENCH-VISE EFFECT"
                      value="CLAMP LOCK"
                      sublabel="HARDER THRUST = HIGHER SIDEWAYS NORMAL FORCE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_wedge_versus",
                startFrame: g1[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="FRICTION MULTIPLICATION TRAP"
                    headline="WHY FULL THROTTLE MAKES ESCAPE WORSE"
                    drawingNumber="BPE-42-11"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep42/cutout_spoon_bow.png"
                    leftCard={{
                      eyebrow: "FORWARD SHAFT THRUST",
                      title: "WEDGES CHEEKS INTO SOLID WALLS",
                      statBadge: "HIGH DRAG",
                      accent: "crimson",
                      debunked: true,
                      body: "Every extra kilonewton of forward push amplifies outward normal pressure against both frozen ice walls.",
                    }}
                    rightCard={{
                      eyebrow: "FULL REVERSE ATTEMPT",
                      title: "STATIC FRICTION HOLDS THE BOW",
                      statBadge: "STUCK SOLID",
                      accent: "brass",
                      body: "Once forward momentum stalls, static ice-on-steel grip exceeds reverse propeller pull until pressure eases.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_b02_winter_swells_broll",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_15.mp4"
                    imageSrc="media/ep42/broll_15_poster.jpg"
                    fieldStamp="NORTHERN SEA PACK ICE · IMMOVABLE LATERAL CONFINEMENT"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Rotate the Force 90 Degrees — Wooden Ruler Bending Secret */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 404}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_rotate_flap",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ROTATING THE LOAD AXIS"
                    headline="END-ON: SOLID · DOWNWARD: SNAP"
                    drawingNumber="BPE-42-12"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 380, height: 290, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="LOAD ROTATION"
                        fromValue="00 deg"
                        toValue="90 deg"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="WOODEN RULER ANALOGY"
                        title="FLEXURAL BENDING WINS EVERY TIME"
                        statBadge="PURE TENSION"
                        accent="brass"
                        width={440}
                        revealStartFrame={3}
                      >
                        Press a ruler across two books and its bottom fibers stretch apart in tension until it snaps cleanly in half.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b03_flexure_sim",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DOWNWARD FLEXURAL FAILURE"
                    headline="UNDERSIDE STRETCHES UNTIL IT CRACKS"
                    drawingNumber="BPE-42-13"
                    tone="obsidian-lab"
                  >
                    <IceFlexureVsWedgeSim mode="spoon_flexure" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b03_icy_slush_broll",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_12.mp4"
                    imageSrc="media/ep42/broll_12_poster.jpg"
                    fieldStamp="FLOATING ICE SLAB · WATER SUPPORTED FROM BELOW, FREE TO DEFLECT"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep42/cutout_spoon_bow.png"
                      label="90° FLIP"
                      sublabel="CRUSH -> BEND"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Microscopic Brine Pockets — 0.7 MPa (8x Weaker) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 635}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_strength_bar_chart",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TIMCO & WEEKS · SEA ICE ENGINEERING PROPERTIES"
                    headline="BRINE POCKETS MAKE FLEXURE 8x WEAKER"
                    drawingNumber="BPE-42-14"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, width: "100%" }}>
                      <BlueprintBarChart
                        title="ARCTIC SEA ICE FAILURE THRESHOLDS (MPa)"
                        subtitle="SALTY LIQUID BRINE POCKETS ACT AS STARTER CRACKS UNDER TENSION"
                        maxValue={7.0}
                        width={860}
                        height={440}
                        rows={[
                          { label: "HORIZONTAL COMPRESSION (EDGE-ON)", value: 6.0, displayValue: "6.0 MPa", tone: "crimson" },
                          { label: "CONFINED SHEAR / RIDGE CORE", value: 2.8, displayValue: "2.8 MPa", tone: "brass" },
                          { label: "DOWNWARD FLEXURAL BENDING", value: 0.7, displayValue: "0.7 MPa", tone: "cyan" },
                        ]}
                      />
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 340, height: 270, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_brine_ratio_flap",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MICROSCOPIC STARTER CRACKS"
                    headline="6.0 MPa CONCRETE DROPS TO 0.7 MPa GLASS"
                    drawingNumber="BPE-42-15"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_heeling_bubbler.png")}
                        style={{ width: 360, height: 300, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="REQUIRED BREAK STRESS"
                        fromValue="6.0 MPa"
                        toValue="0.7 MPa"
                        flipFrame={2}
                        accent="brass"
                        width={430}
                        fontSize={62}
                      />
                      <BlueprintSpecCard
                        eyebrow="SALT REJECTION PHYSICS"
                        title="LIQUID BRINE VOIDS WEAKEN THE BOTTOM"
                        statBadge="8.5x DROP"
                        accent="brass"
                        width={440}
                        revealStartFrame={3}
                      >
                        When seawater freezes, trapped salt forms liquid brine pockets along crystal boundaries that unzip under tension.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_blowing_snow_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_11.mp4"
                    imageSrc="media/ep42/broll_11_poster.jpg"
                    fieldStamp="BRITTLE UNDERSIDE FAILURE · CRACKS PROPAGATE UPWARD FROM WATER"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FLEXURAL ADVANTAGE"
                      value="8x WEAKER"
                      sublabel="0.7 MPa TENSILE SNAP vs 6.0 MPa CRUSHING WALL"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b04_flexure_encore_sim",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CLEAN RADIAL FRACTURE"
                    headline="SNAP THE SHEET FROM ITS WARM WET BOTTOM"
                    drawingNumber="BPE-42-16"
                    tone="obsidian-lab"
                  >
                    <IceFlexureVsWedgeSim mode="spoon_flexure" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Open Loop Escalation — Wet Spring Snow Stalls a 60 MW Nuclear Giant */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 402}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b05_snowstorm_ship_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_14.mp4"
                    imageSrc="media/ep42/broll_14_poster.jpg"
                    fieldStamp="SPRING ARCTIC SNOW COVER · EVEN 60 MW NUCLEAR SHIPS CAN STALL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE HIDDEN POLAR TRAP"
                      value="60 MW STALLED"
                      sublabel="WET SPRING SNOW ON JUST 1 m OF SEA ICE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b05_snow_loop_card",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OPEN LOOP · WHY GEOMETRY ALONE ISN'T ENOUGH"
                    headline="DAMP SNOW STOPS NUCLEAR POWER DEAD"
                    drawingNumber="BPE-42-17"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_heeling_bubbler.png")}
                        style={{ width: 390, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="COMING UP · FRICTION & HULL SHAPING"
                        title="FIRST THE 20° SPOON — THEN THE SNOW BRAKE"
                        statBadge="1.0 m STALL"
                        accent="crimson"
                        width={580}
                        revealStartFrame={2}
                      >
                        Tilting the bow solves crushing strength, yet damp polar snow turns bare steel into an emergency brake unless you flood it.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_spoon_preview_cad",
                startFrame: g4[2],
                render: () => <IcebreakerSpoonBowCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
