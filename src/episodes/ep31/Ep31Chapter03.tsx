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
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp31Chapter } from "./ep31Data";
import { TensionLegPlatformCad3D } from "./Ep31Cad3D";
import { TensionLegBuoyancySim } from "./Ep31Sims";
import { EP31_SPECIMEN_STAGES, renderEp31SpecimenSvg } from "./Ep31Specimen";

const TRANS = 16;

export const Ep31Chapter03: React.FC = () => {
  const ch = getEp31Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 3+4+2+4+4 = 17 shots (all <= 5.88s < 6.20s; 0 overlap with Ch02!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 2);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 4);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        openingSting={null}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        sceneFoleyCues={[
          { file: "audio/sfx/caliper_click.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Submerged Beach Ball Analogy & TLP Invention */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_tlp_sim_beachball",
                startFrame: g0[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE SUBMERGED BEACH-BALL TRICK"
                    headline="TAUT TETHER LOCKS VERTICAL MOTION"
                    drawingNumber="BPE-31-15"
                  >
                    <TensionLegBuoyancySim mode="tension_legs" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b01_ocean_swells_broll",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_02_open_ocean_swells.mp4"
                    imageSrc="media/ep31/broll_02_open_ocean_swells_poster.jpg"
                    fieldStamp="HUTTON NORTH SEA (1984) → URSA (1,200 m) & BIG FOOT (1,580 m)"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="FIRST COMMERCIAL TLP"
                      value="1984"
                      sublabel="HUTTON FIELD · NORTH SEA BREAKTHROUGH"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_tlp_plate",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep31/plate_01_tlp_gulf.jpg"
                    fieldStamp="4 BUOYANT COLUMNS + SUBMERGED RING PONTOONS"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="BIG FOOT TLP"
                      sublabel="1,580 m GULF OF MEXICO DEPTH"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep31/cutout_tlp_hull.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: Live 3D CAD TLP Hull & Steel Tendon Fabrication */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_cad_hull",
                startFrame: g1[0],
                render: () => <TensionLegPlatformCad3D focus="hull" />,
              },
              {
                id: "ch03_b02_weld_close_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_07_steel_weld_close.mp4"
                    imageSrc="media/ep31/broll_07_steel_weld_close_poster.jpg"
                    fieldStamp="HOLLOW STEEL TENDONS · 80 cm OD × 38 mm WALL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HOLLOW STEEL PIPES"
                      value="80 cm OD"
                      sublabel="38 mm HIGH-STRENGTH MARINE STEEL WALL"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_versus_comp_tens",
                startFrame: g1[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="COMPRESSION vs PURE TENSION"
                    headline="STEEL BUCKLES PUSHED, DOMINATES PULLED"
                    drawingNumber="BPE-31-16"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "COMPRESSION LEGS",
                      title: "INSTANT BUCKLING",
                      statBadge: "FAILS > 500 m",
                      debunked: true,
                      accent: "crimson",
                      body: "Pushing a 1.5 km hollow tube from above triggers catastrophic sideways Euler bowing.",
                    }}
                    rightCard={{
                      eyebrow: "TENSION TENDONS",
                      title: "18,000 t STRAIGHT PULL",
                      statBadge: "ZERO BUCKLING",
                      accent: "brass",
                      body: "Excess hull buoyancy stretches all 16 pipes taut so compression can never develop, even in troughs.",
                    }}
                    cutoutSrc="media/ep31/cutout_tlp_hull.png"
                    cutoutWidth={330}
                    cutoutHeight={300}
                  />
                ),
              },
              {
                id: "ch03_b02_welder_fab_broll",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_08_welder_fabrication.mp4"
                    imageSrc="media/ep31/broll_08_welder_fabrication_poster.jpg"
                    fieldStamp="OFFSHORE FABRICATION YARD · RING PONTOON HULLS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HULL DISPLACEMENT"
                      value="78,000 t"
                      sublabel="INTENTIONALLY 30% TOO BUOYANT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 03: Ballast-Down Preload Sequence & SpecimenSpine Stage 1 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03_cargo_hull_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_03_cargo_hull_ocean.mp4"
                    imageSrc="media/ep31/broll_03_cargo_hull_ocean_poster.jpg"
                    fieldStamp="OFFSHORE HOOKUP · HEAVY MARINE CRANE INSTALLATION"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="HOOKUP SEQUENCE"
                      value="BALLAST → LOCK"
                      sublabel="DE-BALLASTING PULLS ALL 16 PIPES TAUT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03_specimen_s1",
                startFrame: g2[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-31"
                    specimenName="DEEPWATER TLP ARCHITECTURE"
                    stages={EP31_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.52}
                    renderSpecimenSvg={renderEp31SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 04: 16 Tendon Guitar-String Tension & Never-Slack Law */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_cad_tendons",
                startFrame: g3[0],
                render: () => <TensionLegPlatformCad3D focus="tendons" />,
              },
              {
                id: "ch03_b04_harbor_cranes_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_14_harbor_cranes_wide.mp4"
                    imageSrc="media/ep31/broll_14_harbor_cranes_wide_poster.jpg"
                    fieldStamp="PRE-STRESSED MARINE STEEL · ZERO SLACK IN TROUGHS"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="LOAD PER TENDON"
                      value="1,125 t"
                      sublabel="NEVER GOES SLACK IN HURRICANE TROUGHS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_tlp_sim_reprise",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="INVERTED PENDULUM KINEMATICS"
                    headline="STIFF VERTICALLY, COMPLIANT SIDEWAYS"
                    drawingNumber="BPE-31-18"
                  >
                    <TensionLegBuoyancySim mode="tension_legs" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b04_cad_hull_reprise",
                startFrame: g3[3],
                render: () => <TensionLegPlatformCad3D focus="hull" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Inverted Pendulum Payoff (< 3 cm Heave, ±25 m Surge) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05_versus_axes",
                startFrame: g4[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="DECOUPLED OCEAN MOTION"
                    headline="HEAVE < 3 cm · SIDEWAYS SURGE ±25 m"
                    drawingNumber="BPE-31-19"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "VERTICAL HEAVE AXIS",
                      title: "< 3 cm MOTION",
                      statBadge: "STEEL STIFFNESS",
                      accent: "brass",
                      body: "Direct axial stiffness of 16 pre-stretched steel pipes protects live production well risers.",
                    }}
                    rightCard={{
                      eyebrow: "HORIZONTAL SURGE AXIS",
                      title: "±25 m PENDULUM",
                      statBadge: "SOFT COMPLIANCE",
                      accent: "brass",
                      body: "Hull glides calmly sideways with storm gusts instead of fighting lateral wave drag head-on.",
                    }}
                    cutoutSrc="media/ep31/cutout_flex_joint.png"
                    cutoutWidth={320}
                    cutoutHeight={300}
                    connectorLabel="+"
                  />
                ),
              },
              {
                id: "ch03_b05_tlp_sea_broll",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_01_offshore_tlp_sea.mp4"
                    imageSrc="media/ep31/broll_01_offshore_tlp_sea_poster.jpg"
                    fieldStamp="NEXT PUZZLE · WHAT HOLDS 18,000 t IN SOFT CLAY?"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="CHAPTER 04 NEXT"
                      value="SOFT MUD"
                      sublabel="HOW ANCHORS HOLD 18,000 t OF UPLIFT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b05_suction_plate_tease",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep31/plate_02_suction_pile.jpg"
                    fieldStamp="SUCTION CAISSON ANCHOR · 6 m WIDE × 30 m TALL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SEABED FOUNDATION"
                      value="> 3,000 t"
                      sublabel="PER UPSIDE-DOWN STEEL SUCTION BUCKET"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b05_preload_splitflap",
                startFrame: g4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EXACT BUOYANCY BALANCE"
                    headline="78,000 t LIFT − 60,000 t = 18,000 t"
                    drawingNumber="BPE-31-17"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 44, padding: "18px 36px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep31/cutout_tlp_hull.png")} style={{ width: 240, height: 240, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            DE-BALLAST PRETENSION SEQUENCE // 16 TENDONS
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05, marginBottom: 8 }}>
                            FLOOD TANKS → LATCH PIPES → PUMP DRY TO LOCK
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: "#E2E8F0", lineHeight: 1.35 }}>
                            Pumping ballast water out loads 18,000 tons of permanent upward pull evenly across 16 hollow pipes: 1,125 tons each.
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
                        <BlueprintSplitFlap label="BUOYANCY" fromValue="00,000 t" toValue="78,000 t" accent="brass" flipFrame={4} width={440} fontSize={56} />
                        <BlueprintSplitFlap label="NET TENSION" fromValue="00,000 t" toValue="18,000 t" accent="crimson" flipFrame={8} width={440} fontSize={56} />
                        <BlueprintSplitFlap label="PER TENDON (÷16)" fromValue="0,000 t" toValue="1,125 t" accent="brass" flipFrame={12} width={440} fontSize={56} />
                      </div>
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
