import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp25Short } from "./ep25Data";
import { GasTurbinePumpCad3D } from "./Ep25Cad3D";
import { GasTurbinePumpFlowSim } from "./Ep25Sims";

const TRANS = 10;

export const Ep25Short2Vertical: React.FC = () => {
  const short = getEp25Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 3+6+6+5+2 = 22 shots (~1.8..3.2s each, strictly <= 3.6s, 0 adjacent vertical B-roll repeats!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 6);
  const g2 = buildShotGrid(seqDur[2], 6);
  const g3 = buildShotGrid(seqDur[3], 5);
  const g4 = buildShotGrid(seqDur[4], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/breaker_snap.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          {
            file: "audio/sfx/metal_clank.wav",
            startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]),
            durationFrames: 30,
            volume: 0.13,
          },
          {
            file: "audio/sfx/hud_tick.wav",
            startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[0]),
            durationFrames: 30,
            volume: 0.12,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (hook): With Your Grid Dead, 4 Tokyo Turbines Stop 200 t/s */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep25/broll_v05.mp4"
                    imageSrc="media/ep25/broll_v05_poster.jpg"
                    eyebrow="OFF-GRID TYPHOON SHIELD"
                    headline="4 BURIED JET CORES"
                    forceLabel=""
                    targetX={540}
                    targetY={920}
                    counterFrom="0 MW"
                    counterTo="200 t/s"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={86} y={135} width={286} height={240} rx={12} fill="rgba(217,30,54,0.34)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={229} y={242} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          CITY GRID
                        </text>
                        <text x={229} y={294} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          TYPHOON BLACKOUT
                        </text>

                        <line x1={410} y1={115} x2={410} y2={395} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />

                        <rect x={448} y={135} width={286} height={240} rx={12} fill="rgba(20,86,166,0.78)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={591} y={242} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.brass}>
                          56,000 hp
                        </text>
                        <text x={591} y={294} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          4 JET TURBINES
                        </text>

                        <text x={410} y={465} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                          200 TONS/SEC UPHILL
                        </text>
                        <text x={410} y={508} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={21} fontWeight={700} fill="#FFFFFF">
                          ON-SITE BURIED FUEL TANKS
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_tunnel_broll_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_v03.mp4"
                    imageSrc="media/ep25/broll_v03_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="50 m UNDER SAITAMA"
                      value="200 TONS/SEC"
                      sublabel="LIFTED UPHILL EVEN IN TOTAL BLACKOUT"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={58}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b1_grid_vs_jet_v",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="STORM PROPULSION"
                    headline="WHY JET TURBINES BEAT ELECTRIC MOTORS"
                    drawingNumber="S2-01"
                    tone="lit-drafting"
                    cutoutSrc="media/ep25/cutout_02_pump_impeller.png"
                    connectorLabel="VS"
                    vertical
                    leftCard={{
                      eyebrow: "CITY POWER",
                      title: "GRID BLACKOUT",
                      statBadge: "RISKY",
                      accent: "crimson",
                      debunked: true,
                      body: "Winds snap towers while startup surges trip substations.",
                    }}
                    rightCard={{
                      eyebrow: "AIRCRAFT CORES",
                      title: "56,000 hp ON-SITE",
                      statBadge: "OFF-GRID",
                      accent: "brass",
                      body: "4 remodeled jet turbines burn dedicated buried fuel.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (a): Gravity Fills the Tunnel Fast, But Can't Push Water Uphill */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_river_broll_v",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_v01.mp4"
                    imageSrc="media/ep25/broll_v01_poster.jpg"
                    fieldStamp="FIVE OVERFLOWING RIVERS -> EDO RIVER"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_b2_gravity_limit_compare_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="S2-02"
                    eyebrow="THE ELEVATION TRAP"
                    headline="GRAVITY FILLS — PUMPS MUST LIFT"
                    tone="cyanotype"
                    vertical
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="INFLOW (-50 m)" title="GRAVITY DROP" statBadge="AUTOMATIC" accent="brass" width={720}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.32 }}>
                        Swollen rivers spill passively down five deep concrete silos.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_02_pump_impeller.png")}
                      style={{ width: 170, height: 170, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="OUTLET (+14 m)" title="4-STORY LIFT" statBadge="NEEDS POWER" accent="crimson" width={720} revealStartFrame={8}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.32 }}>
                        Trapped storm water sits far below the elevated Edo River.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b2_bridge_broll_v",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_v04.mp4"
                    imageSrc="media/ep25/broll_v04_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="VERTICAL HEAD"
                      value="+14 METERS"
                      sublabel="OVER HIGH EDO RIVER FLOOD LEVEES"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_grid_fail_sim_v",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S2-A"
                    eyebrow="BLACKOUT-PROOF DESIGN"
                    headline="ZERO GRID DEPENDENCE"
                    tone="deep-lab"
                    vertical
                  >
                    <GasTurbinePumpFlowSim mode="grid_failure" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_canal_broll_v",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_v02.mp4"
                    imageSrc="media/ep25/broll_v02_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="PEAK STORM LOAD"
                      value="6.3 km PIPE"
                      sublabel="FILLS FAST WHEN TYPHOONS STALL OVER KANTO"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_showa_plate_v",
                startFrame: g1[5],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep25/plate_02_showa_turbine_hall.jpg"
                    fieldStamp="SHOWA DRAINAGE PUMP STATION · SAITAMA"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (b): Typhoon Winds Snap Lines & Motor Startup Surges Trip Substations */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_rain_stagger_v",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_v05.mp4"
                    imageSrc="media/ep25/broll_v05_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.6}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="TYPHOON GUSTS"
                      value="GRID HAZARD"
                      sublabel="UTILITY POLES SNAP RIGHT AT FLOOD PEAK"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_inrush_versus_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    drawingNumber="S2-03"
                    eyebrow="WHY ELECTRIC PUMPS LOSE"
                    headline="TWO GRID KILLERS IN ONE STORM"
                    tone="lit-drafting"
                    cutoutSrc="media/ep25/cutout_02_pump_impeller.png"
                    connectorLabel="+"
                    vertical
                    leftCard={{
                      eyebrow: "OVERHEAD LINES",
                      title: "WIND BLACKOUT",
                      statBadge: "ZERO POWER",
                      accent: "crimson",
                      debunked: true,
                      body: "Falling trees and typhoon gusts sever transmission towers.",
                    }}
                    rightCard={{
                      eyebrow: "MOTOR INRUSH",
                      title: "SUBSTATION TRIP",
                      statBadge: "SURGE SPIKE",
                      accent: "crimson",
                      body: "Starting 40 MW of electric pumps shakes fragile storm grids.",
                    }}
                  />
                ),
              },
              {
                id: "s2_b3_tunnel_stagger_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_v03.mp4"
                    imageSrc="media/ep25/broll_v03_poster.jpg"
                    fieldStamp="ON-SITE UNDERGROUND JET FUEL BUNKERS"
                    loopVideo={false}
                    startFromSec={1.6}
                    vertical
                  />
                ),
              },
              {
                id: "s2_b3_pump_cad3d_v",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <GasTurbinePumpCad3D
                    vertical
                    eyebrow="3D PUMP CUTAWAY"
                    title="14,000 hp GAS-TURBINE PUMP"
                    drawingNumber="CAD S2-01"
                  />
                ),
              },
              {
                id: "s2_b3_hp_splitflap_v",
                startFrame: g2[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="S2-04"
                    eyebrow="FOUR AIRCRAFT CORES"
                    headline="56,000 HORSEPOWER UNDERGROUND"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="POWER PER CORE" fromValue="0 hp" toValue="4 × 14K hp" accent="crimson" fontSize={72} width={620} flipFrame={6} />
                      <Img
                        src={staticFile("media/ep25/cutout_02_pump_impeller.png")}
                        style={{ width: 200, height: 200, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <BlueprintSplitFlap label="TOTAL DRIVE" fromValue="0 hp" toValue="56,000 hp" accent="brass" fontSize={72} width={620} flipFrame={14} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_river_stagger_v",
                startFrame: g2[5],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_v01.mp4"
                    imageSrc="media/ep25/broll_v01_poster.jpg"
                    fieldStamp="HEAVY REDUCTION GEARBOXES -> VERTICAL SHAFTS"
                    loopVideo={false}
                    startFromSec={1.6}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "horizontal" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (c): 56,000 hp -> 3.8 m Mixed-Flow Impellers -> 200 t/s Up 14 m */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_bridge_stagger_v",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_v04.mp4"
                    imageSrc="media/ep25/broll_v04_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.6}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="EBARA VLZGT ROTOR"
                      value="3.8 m WIDE"
                      sublabel="BRONZE-STEEL MIXED-FLOW IMPELLERS"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_lift_sim_v",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S2-B"
                    eyebrow="MIXED-FLOW LIFT"
                    headline="200 t/s LIFTED 14 METERS"
                    tone="lit-drafting"
                    vertical
                  >
                    <GasTurbinePumpFlowSim mode="mixed_flow_lift" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_impeller_versus_v",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="FOUR-STORY WATER LIFT"
                    headline="AXIAL FLOW + RADIAL HEAD"
                    drawingNumber="S2-05"
                    tone="cyanotype"
                    cutoutSrc="media/ep25/cutout_02_pump_impeller.png"
                    connectorLabel="+"
                    vertical
                    leftCard={{
                      eyebrow: "PER PUMP UNIT",
                      title: "50 t/s FLOW",
                      statBadge: "3.8 m ROTOR",
                      accent: "brass",
                      body: "Curved vanes hoist muddy storm water without stalling.",
                    }}
                    rightCard={{
                      eyebrow: "ALL 4 ACTIVE",
                      title: "200 t/s PEAK",
                      statBadge: "1 POOL / SEC",
                      accent: "crimson",
                      body: "Empties a 25-meter school pool uphill every heartbeat.",
                    }}
                  />
                ),
              },
              {
                id: "s2_b4_canal_stagger_v",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_v02.mp4"
                    imageSrc="media/ep25/broll_v02_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.6}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="EDO RIVER OUTLET"
                      value="4 × 50 t/s"
                      sublabel="200 METRIC TONS PER SECOND"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_discharge_flap_v",
                startFrame: g3[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="S2-06"
                    eyebrow="FULL TYPHOON OUTPUT"
                    headline="ONE SWIMMING POOL EVERY SECOND"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="DISCHARGE" fromValue="0 t/s" toValue="200 t/s" accent="crimson" fontSize={76} width={620} flipFrame={6} />
                      <Img
                        src={staticFile("media/ep25/cutout_02_pump_impeller.png")}
                        style={{ width: 200, height: 200, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <BlueprintSplitFlap label="UPHILL LIFT" fromValue="0 m" toValue="+14 m" accent="brass" fontSize={74} width={620} flipFrame={14} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (loop): Dedicated On-Site Jet Fuel -> Seamless Loop Back Into Opener */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_cad_loop_v",
                startFrame: g4[0],
                render: () => (
                  <GasTurbinePumpCad3D
                    vertical
                    eyebrow="ON-SITE FUEL TANKS"
                    title="100% GRID INDEPENDENT"
                    drawingNumber="CAD S2 // LOOP"
                  />
                ),
              },
              {
                id: "s2_b5_showa_loop_v",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep25/plate_02_showa_turbine_hall.jpg"
                    fieldStamp="4 JET CORES · 56,000 hp · 200 t/s"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
