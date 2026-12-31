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
import { PrimarySourceProofCard } from "../../components/v9/PrimarySourceProofCard";
import {
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp31Chapter } from "./ep31Data";
import { ColumnBucklingDepthSim, TensionLegBuoyancySim } from "./Ep31Sims";
import { EP31_SPECIMEN_STAGES, renderEp31SpecimenSvg } from "./Ep31Specimen";

const TRANS = 16;

export const Ep31Chapter02: React.FC = () => {
  const ch = getEp31Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+3+2+3+3 = 15 shots (all B-roll <= 6.0s < 6.20s; 6 first-use B-roll: 05,06,09,12,15,16; 0 overlap with Ch01!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 2);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 3);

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
          { file: "audio/sfx/metal_clank.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Bullwinkle 412 m Fixed Steel Jacket Limit */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_crane_top_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_09_gantry_crane_top.mp4"
                    imageSrc="media/ep31/broll_09_gantry_crane_top_poster.jpg"
                    fieldStamp="FIXED STEEL JACKET FABRICATION · EXTREME TONNAGE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SHELL BULLWINKLE (1988)"
                      value="412 m"
                      sublabel="77,000 t STEEL · 10× EIFFEL TOWER"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_buckling_sim",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NAIVE FIX // RIGID SEABED STILTS"
                    headline="EULER BUCKLING PENALIZES LENGTH BY L²"
                    drawingNumber="BPE-31-09"
                  >
                    <ColumnBucklingDepthSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b01_dock_aerial_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_15_vessel_dock_aerial.mp4"
                    imageSrc="media/ep31/broll_15_vessel_dock_aerial_poster.jpg"
                    fieldStamp="HEAVY MARINE STEEL TRUSSES · 500 m PRACTICAL WALL"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="10× EIFFEL MASS"
                      sublabel="JUST TO REACH 412 m"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep31/cutout_tlp_hull.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_buckling_zoom_sim",
                startFrame: g0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="500 m COMPRESSION WALL"
                    headline="DEAD WEIGHT CRUSHES TALL STEEL LEGS"
                    drawingNumber="BPE-31-09B"
                  >
                    <ColumnBucklingDepthSim />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 02: Exponential Steel Weight Curve vs Water Depth */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_tonnage_chart",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="QUADRATIC COLUMN TONNAGE"
                    headline="FIXED STEEL MASS EXPLODES PAST 500 m"
                    drawingNumber="BPE-31-10"
                  >
                    <StagedBlueprintChart
                      title="REQUIRED STRUCTURAL STEEL TONNAGE (THOUSAND TONS)"
                      maxValue={550}
                      calloutText="TLP STAYS ~60 kt!"
                      calloutFrame={26}
                      series={[
                        {
                          name: "FIXED SEABED JACKET",
                          color: "#D91E36",
                          revealStartFrame: 6,
                          points: [
                            { label: "150 m", value: 18, displayValue: "18 kt" },
                            { label: "412 m", value: 77, displayValue: "77 kt" },
                            { label: "900 m", value: 240, displayValue: "240 kt" },
                            { label: "1,500 m", value: 520, displayValue: ">500 kt" },
                          ],
                        },
                        {
                          name: "FLOATING TLP HULL + TENDONS",
                          color: V10_COLORS.brass,
                          revealStartFrame: 22,
                          points: [
                            { label: "150 m", value: 42, displayValue: "42 kt" },
                            { label: "412 m", value: 48, displayValue: "48 kt" },
                            { label: "900 m", value: 54, displayValue: "54 kt" },
                            { label: "1,500 m", value: 60, displayValue: "60 kt" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b02_storm_swells_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_05_churning_dark_swells.mp4"
                    imageSrc="media/ep31/broll_05_churning_dark_swells_poster.jpg"
                    fieldStamp="WINTER FRONT WAVE LOAD · LATERAL DRAG ON LEGS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1,500 m FIXED JACKET"
                      value="> 500,000 t"
                      sublabel="CRUSHES OWN BASE CROSS-BRACES"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={0}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_versus_fixed_slack",
                startFrame: g1[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="TWO NAIVE DEAD ENDS"
                    headline="FIXED LEGS CRUSH vs SLACK CHAINS HEAVE"
                    drawingNumber="BPE-31-11"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "RIGID SEABED STILTS",
                      title: "500 kt SELF-CRUSH",
                      statBadge: "EULER BUCKLE",
                      debunked: true,
                      accent: "crimson",
                      body: "Column buckling scales with length squared, burning half a million tons of steel before 1,500 m.",
                    }}
                    rightCard={{
                      eyebrow: "SLACK CATENARY CHAINS",
                      title: "10 m VERTICAL HEAVE",
                      statBadge: "RISER SNAP",
                      debunked: true,
                      accent: "crimson",
                      body: "Curved mooring chains only tighten sideways, giving zero vertical restraint in 15 m storm swells.",
                    }}
                    cutoutSrc="media/ep31/cutout_tlp_hull.png"
                    cutoutWidth={320}
                    cutoutHeight={300}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: SpecimenSpine Stage 0 & Slack Anchor Chain */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_specimen_s0",
                startFrame: g2[0],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-31"
                    specimenName="DEEPWATER TLP ARCHITECTURE"
                    stages={EP31_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.3}
                    renderSpecimenSvg={renderEp31SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_b03_anchor_chain_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_06_anchor_chain_water.mp4"
                    imageSrc="media/ep31/broll_06_anchor_chain_water_poster.jpg"
                    fieldStamp="SLACK CATENARY MOORING CHAIN · ZERO VERTICAL CLAMP"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SLACK CHAIN TRAP"
                      value="0% HEAVE LOCK"
                      sublabel="ONLY TIGHTENS ON SIDEWAYS DRIFT"
                      position="bottom-left"
                      accent="crimson"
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

        {/* BEAT 04: Loose Catenary Heave & API RP 2T Primary Source */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_slack_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NAIVE FIX #2 // LOOSE ANCHOR CHAINS"
                    headline="10 m WAVE HEAVE BENDS RISERS TO FAILURE"
                    drawingNumber="BPE-31-12"
                  >
                    <TensionLegBuoyancySim mode="slack_chain" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_foam_turbulence_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_12_ocean_foam_turbulence.mp4"
                    imageSrc="media/ep31/broll_12_ocean_foam_turbulence_poster.jpg"
                    fieldStamp="CHAOTIC SURFACE LIFT · EVERY 12 SECONDS"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="PAPERCLIP FATIGUE"
                      sublabel="10 m UP/DOWN CYCLIC FLEX"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep31/cutout_flex_joint.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b04_api_proof",
                startFrame: g3[2],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="API RECOMMENDED PRACTICE 2T"
                    dateLabel="TLP DESIGN STANDARD"
                    headline="DEEPWATER COMPLIANT PLATFORM PHYSICS"
                    quoteLines={[
                      "Conventional fixed jackets become economically and structurally",
                      "unfeasible past ~450 m as wave overturning and column buckling dominate.",
                    ]}
                    highlightPhrase="column buckling dominate"
                    citation="API RP 2T · SECTION 1 & 4"
                    companionStickerSrc="media/ep31/cutout_tlp_hull.png"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: SplitFlap Summary & Bridge to Excess Buoyancy */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b05_splitflaps",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DEAD-END TELEMETRY"
                    headline="BOTH CONVENTIONAL APPROACHES BREAK"
                    drawingNumber="BPE-31-14"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 44, padding: "18px 36px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep31/cutout_tlp_hull.png")} style={{ width: 240, height: 240, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            THE STRUCTURAL INVERSION SOLUTION
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05 }}>
                            STOP STANDING ON LEGS — START PULLING DOWN ON THEM
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
                        <BlueprintSplitFlap label="FIXED JACKET" fromValue="412 m" toValue="> 500 kt" accent="crimson" flipFrame={4} width={440} fontSize={56} />
                        <BlueprintSplitFlap label="SLACK CHAINS" fromValue="0 m" toValue="10 m HEAVE" accent="crimson" flipFrame={8} width={440} fontSize={56} />
                        <BlueprintSplitFlap label="NEXT: TLP FLIP" fromValue="PUSH" toValue="PULL" accent="brass" flipFrame={12} width={440} fontSize={56} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_slack_final",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT: CHAPTER 03 // GRAVITY FLIPPED"
                    headline="THE SUBMERGED BEACH-BALL PRINCIPLE"
                    drawingNumber="BPE-31-14B"
                  >
                    <TensionLegBuoyancySim mode="tension_legs" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_storm_bridge_broll",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_16_pounding_storm_sea.mp4"
                    imageSrc="media/ep31/broll_16_pounding_storm_sea_poster.jpg"
                    fieldStamp="15 m HURRICANE SWELLS · CHAPTER 03 NEXT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE BREAKTHROUGH"
                      value="+18,000 t"
                      sublabel="EXCESS BUOYANCY LOCKS STEEL TAUT"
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
      </TransitionSeries>
    </AbsoluteFill>
  );
};
