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
  BlueprintCompareBeat,
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildWeightedGrid, getEp26Chapter } from "./ep26Data";
import { TwoFlowMocvdReactorCad3D } from "./Ep26Cad3D";
import { CrystalLatticeMismatchSim } from "./Ep26Sims";
import { EP26_SPECIMEN_STAGES, renderEp26SpecimenSvg } from "./Ep26Specimen";

const TRANS = 16;

export const Ep26Chapter03: React.FC = () => {
  const ch = getEp26Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beats: [18.9, 25.0, 15.8, 20.63, 11.17] -> 3+4+3+4+2 = 16 shots (all <= 6.3s < 6.8s; 6 B-roll: 09, 13, 15 1st + 01, 02, 05 2nd @1.8!)
  const g0 = buildWeightedGrid(seqDur[0], [6.2, 6.4, 6.2]);
  const g1 = buildWeightedGrid(seqDur[1], [6.2, 6.2, 6.2, 6.2]);
  const g2 = buildWeightedGrid(seqDur[2], [5.2, 5.4, 5.2]);
  const g3 = buildWeightedGrid(seqDur[3], [5.4, 5.0, 5.2, 5.0]);
  const g4 = buildWeightedGrid(seqDur[4], [5.6, 5.6]);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[0], durationFrames: 32, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 1986 Nagoya University — Akasaki & Amano's 500°C Cold AlN Buffer */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_nasa_cleanroom_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_09.mp4"
                    imageSrc="media/ep26/broll_09_poster.jpg"
                    fieldStamp="PRECISION OPTICAL CLEANROOM · VAPOR EPITAXY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NAGOYA UNIVERSITY · 1986"
                      value="500°C AlN"
                      sublabel="COLD 20 nm BUFFER BEFORE 1,050°C GROWTH"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_japan_research_map",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="JAPAN'S TWO BLUE-LED HUBS"
                    title="NAGOYA UNIVERSITY & RURAL TOKUSHIMA"
                    center={[135.8, 34.7]}
                    scale={4200}
                    pins={[
                      { name: "NAGOYA UNIV.", lon: 136.906, lat: 35.181, tag: "1986 AlN BUFFER", accent: false, labelSide: "right" },
                      { name: "NICHIA TOKUSHIMA", lon: 134.559, lat: 34.066, tag: "1991 TWO-FLOW MOCVD", accent: true, labelSide: "left" },
                    ]}
                    arcs={[
                      { from: [136.906, 35.181], to: [134.559, 34.066], label: "260 km" },
                    ]}
                  />
                ),
              },
              {
                id: "ch03_crystal_prism_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_13.mp4"
                    imageSrc="media/ep26/broll_13_poster.jpg"
                    fieldStamp="TRANSPARENT SINGLE CRYSTAL · OPTICAL CLARITY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FIRST TIME ON EARTH"
                      value="GLASS CLEAR"
                      sublabel="CRACKED RUBBLE -> MIRROR-SMOOTH GaN"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: How the 20 nm Compliant Cushion Absorbs 16% Strain */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_buffer_cushion_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STRAIN-ABSORBING BUFFER PHYSICS"
                    headline="20 nm CHILLY CUSHION SOAKS UP 16% STRAIN"
                    drawingNumber="BPE-26-20"
                    tone="deep-lab"
                  >
                    <CrystalLatticeMismatchSim mode="buffer_cushion" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_wafer_inspect_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_01.mp4"
                    imageSrc="media/ep26/broll_01_poster.jpg"
                    fieldStamp="OPTICAL INSPECTION · MIRROR EPITAXIAL FILM"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep26/cutout_01_gan_wafer.png"
                      position="bottom-left"
                      label="BUFFER TRANSFORM"
                      sublabel="LEFT: SHATTERED · RIGHT: MIRROR GaN"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_specimen_stage1",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-26"
                    specimenName="GaN BLUE LED EPITAXIAL CRYSTAL STACK"
                    stages={EP26_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.44}
                    renderSpecimenSvg={renderEp26SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch03_mortar_versus",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="COMPLIANT BUFFER ISLANDS"
                    headline="SOFT 500°C MORTAR BETWEEN STIFF CRYSTALS"
                    drawingNumber="BPE-26-20B"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard
                      eyebrow="DIRECT 1,050°C"
                      title="FROSTY POLYCRYSTAL"
                      statBadge="CRACKED"
                      accent="crimson"
                      debunked
                      revealStartFrame={2}
                      width={460}
                    >
                      Direct growth forced rigid GaN straight onto +16% wider sapphire, shredding the wafer.
                    </BlueprintSpecCard>
                    <Img src={staticFile("media/ep26/cutout_01_gan_wafer.png")} style={{ width: 250, height: 185, objectFit: "contain", alignSelf: "center" }} />
                    <BlueprintSpecCard
                      eyebrow="20 nm BUFFER FIRST"
                      title="MIRROR SINGLE CRYSTAL"
                      statBadge="CLEAR AS GLASS"
                      accent="brass"
                      revealStartFrame={8}
                      width={460}
                    >
                      Tiny aligned islands absorbed lattice stress so top GaN layers grew optically transparent.
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Shuji Nakamura in Tokushima — Handmade Quartz Tubes & $3M Shoestring Budget */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_mocvd_lab_plate",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep26/plate_01_mocvd_reactor.jpg"
                    fieldStamp="HAND-BLOWN QUARTZ MOCVD REACTOR · TOKUSHIMA"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NICHIA CHEMICAL · 1991"
                      value="$3 MILLION"
                      sublabel="SHOESTRING BUDGET BEAT BILLION-DOLLAR LABS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_lab_researcher_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_15.mp4"
                    imageSrc="media/ep26/broll_15_poster.jpg"
                    fieldStamp="HANDS-ON BENCH REBUILD · QUARTZ GLASS TORCH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ONE-MAN HARDWARE SHOP"
                      value="DAILY REBUILDS"
                      sublabel="CUSTOM WELDED GLASS & GAS MANIFOLDS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_convection_problem_versus",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="REACTOR FLUID DYNAMICS"
                    headline="CONVECTION BOUNCED VAPORS OFF THE WAFER"
                    drawingNumber="BPE-26-21"
                    tone="lit-drafting"
                    cutoutSrc="media/ep26/cutout_01_gan_wafer.png"
                    connectorLabel="FIX"
                    leftCard={{
                      eyebrow: "STANDARD 1-FLOW OVEN",
                      title: "RISING HEAT PLUME",
                      statBadge: "VAPOR DEFLECTED",
                      accent: "crimson",
                      debunked: true,
                      body: "At 1,050°C, hot buoyancy pushed incoming gallium vapor up and away from the substrate.",
                    }}
                    rightCard={{
                      eyebrow: "NAKAMURA TWO-FLOW",
                      title: "DOWNWARD GAS CURTAIN",
                      statBadge: "N2/H2 SUBFLOW",
                      accent: "brass",
                      body: "A vertical inert jet pressed metal-organic reactants flat onto the spinning wafer surface.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Sculpted Live 3D CAD Stage — Two-Flow MOCVD Reactor */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_twoflow_cad3d",
                startFrame: g3[0],
                render: () => <TwoFlowMocvdReactorCad3D />,
              },
              {
                id: "ch03_furnace_ramp_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_05.mp4"
                    imageSrc="media/ep26/broll_05_poster.jpg"
                    fieldStamp="THERMAL GROWTH RAMP · 510°C -> 1,050°C"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="NAKAMURA RECIPE"
                      value="510°C GaN"
                      sublabel="LOW-TEMP GaN BUFFER -> 1,050°C CRYSTAL"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_temp_ramp_chart",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TWO-STAGE EPITAXIAL THERMAL PROFILE"
                    headline="510°C CUSHION THEN 1,050°C SINGLE CRYSTAL"
                    drawingNumber="BPE-26-22"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="MOCVD FURNACE TEMPERATURE PROFILE (°C)"
                      subtitle="510°C BUFFER CUSHION FOLLOWED BY 1,050°C GROWTH RAMP"
                      maxValue={1200}
                      calloutText="1,050°C MIRROR GaN EPITAXY"
                      calloutFrame={22}
                      series={[
                        {
                          name: "REACTOR TEMP (°C)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 4,
                          revealDurationFrames: 24,
                          points: [
                            { label: "H2 CLEAN", value: 1050, displayValue: "1,050°C" },
                            { label: "BUFFER", value: 510, displayValue: "510°C" },
                            { label: "RAMP", value: 780, displayValue: "780°C" },
                            { label: "EPITAXY", value: 1050, displayValue: "1,050°C" },
                            { label: "COOL", value: 300, displayValue: "300°C" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_rgb_diode_broll",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_02.mp4"
                    imageSrc="media/ep26/broll_02_poster.jpg"
                    fieldStamp="HALFWAY TO BLUE · CLEAN WAFER UNLOCKED"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="LOCK 01 CRACKED"
                      value="CLEAR GaN"
                      sublabel="RECORD ELECTRON MOBILITY MEASURED IN 1991"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Record Electron Mobility Achieved — Bridge to P-Type Wall */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_twoflow_cad3d_outro",
                startFrame: g4[0],
                render: () => <TwoFlowMocvdReactorCad3D />,
              },
              {
                id: "ch03_temp_splitflap_bridge",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NEXT · THE 20-YEAR INSULATOR MYSTERY"
                    headline="WHY CLEAR Mg-DOPED GaN REFUSED CURRENT"
                    drawingNumber="BPE-26-24"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap fromValue="510°C" toValue="1,050°C" label="LOCK 01 SOLVED · MIRROR GaN" accent="brass" flipFrame={4} flipDuration={18} width={450} />
                      <BlueprintSplitFlap fromValue="n-TYPE" toValue="10⁸ Ω·cm" label="NEXT · p-TYPE DEADLOCK" accent="crimson" flipFrame={12} flipDuration={18} width={450} />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
