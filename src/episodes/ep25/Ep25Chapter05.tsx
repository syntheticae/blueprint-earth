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
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollMarkerHighlight,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, buildWeightedGrid, getEp25Chapter, splitBeatsToFive } from "./ep25Data";
import { GasTurbinePumpCad3D } from "./Ep25Cad3D";
import { GasTurbinePumpFlowSim } from "./Ep25Sims";

const TRANS = 16;

export const Ep25Chapter05: React.FC = () => {
  const ch = getEp25Chapter("ch05");
  const fiveBeats = splitBeatsToFive(ch.beats); // [17.87, 24.97, 14.77, 13.3, 13.3] -> 5 sequences -> 4 transitions!
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 16 shots total, 6 live B-roll (broll_17 1st-use + broll_06, 11, 13, 15, 18 staggered 1.6s — 0 Ch04 overlap!), 1 plate, 8 W1, 1 Versus!
  // IMPORTANT: g3 (raw ch05.b04 = 26.6s) has 4 shots (26.6/4 = 6.65s <= 6.80s broll_06)! broll_11 (6.60s) placed in g2 (14.77/3 = 4.92s <= 6.60s)!
  const g0 = buildWeightedGrid(seqDur[0], [4.6, 7.2, 5.2]); // 3 shots (17.87/3=5.96s <= 6.60s): broll_15(1.6), grid_failure sim, broll_17 (jet engine!)
  const g1 = buildWeightedGrid(seqDur[1], [5.8, 6.8, 5.4, 6.2]); // 4 shots (24.97/4=6.24s <= 6.60s): plate_02 showa hall, GasTurbinePumpCad3D, broll_18(1.6), gearbox BlueprintCompareBeat
  const g2 = buildWeightedGrid(seqDur[2], [4.4, 5.6, 4.4]); // 3 shots (14.77/3=4.92s <= 6.60s): broll_13(1.6), impeller versus, broll_11(1.6) (churning 200 t/s whitewater!)
  const g3 = buildShotGrid(seqDur[3], 4); // 4 shots (raw 26.6/4=6.65s <= 6.80s broll_06; live 3.4s each!): broll_06(1.6), mixed_flow_lift sim, 56K hp flap, pump output bars
  const g4 = buildShotGrid(seqDur[4], 2); // 2 shots (~6.8s each): pool analogy BlueprintCompareBeat, 200 t/s bridge flap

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
          { file: "audio/sfx/breaker_snap.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/blueprint_unfold.wav", startFrame: seqDur[0] + g1[1], durationFrames: 36, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 34, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Why Commercial Power Grids Fail During Peak Typhoons */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_station_foundation_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_15.mp4"
                    imageSrc="media/ep25/broll_15_poster.jpg"
                    fieldStamp="SHOWA DRAINAGE PUMP STATION • 14 m LIFT TO EDO RIVER"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="TYPHOON BLACKOUT RISK"
                      value="ZERO GRID TRUST"
                      sublabel="WINDS SNAP TOWERS · MOTORS TRIP SUBSTATIONS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_grid_failure_sim",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 25-05A"
                    eyebrow="BLACKOUT-PROOF PUMP PROPULSION"
                    headline="WHY ENGINEERS DITCHED CITY POWER LINES"
                    tone="cyanotype"
                  >
                    <GasTurbinePumpFlowSim mode="grid_failure" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_jet_nacelle_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_17.mp4"
                    imageSrc="media/ep25/broll_17_poster.jpg"
                    fieldStamp="REMODELED AIRCRAFT GAS TURBINE • 14,000 hp PER CORE"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="AVIATION HARDWARE"
                      value="4 JET CORES"
                      sublabel="FED FROM DEDICATED BURIED FUEL TANKS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Inside Showa Drainage Pump Station & Sculpted 3D Jet-Pump CAD */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_showa_hall_plate",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep25/plate_02_showa_turbine_hall.jpg"
                    fieldStamp="SHOWA MACHINERY HALL • 4 × 14,000 hp GAS-TURBINE UNITS"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={280}
                      y={270}
                      width={520}
                      height={360}
                      label="EBARA VLZGT VERTICAL PUMP DRIVES"
                      color={V10_COLORS.brass}
                      startFrame={6}
                      durationFrames={105}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_gas_turbine_cad3d",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => <GasTurbinePumpCad3D />,
              },
              {
                id: "ch05_control_monitors_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_18.mp4"
                    imageSrc="media/ep25/broll_18_poster.jpg"
                    fieldStamp="AUTOMATED TURBINE TELEMETRY • GEARBOX ENGAGEMENT"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep25/cutout_02_pump_impeller.png"
                      position="bottom-left"
                      label="56,000 hp COMBINED"
                      sublabel="4 CORES × 14,000 hp REDUCTION DRIVE"
                      accent="brass"
                      startFrame={5}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_gearbox_reduction_compare",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="TRQ 25-05"
                    eyebrow="CONVERTING JET SPEED INTO HYDRAULIC TORQUE"
                    headline="BEVEL GEARBOXES STEP DOWN JET RPM"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="JET TURBINE SHAFT" title="HIGH-SPEED SPIN" statBadge="14,000 hp" accent="crimson" width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Aircraft cores spin too fast for submerged pump rotors without shredding blades in vapor cavities.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_02_pump_impeller.png")}
                      style={{ width: 225, height: 225, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="REDUCTION GEARBOX" title="VERTICAL PUMP TORQUE" statBadge="50 t/s DRIVE" accent="brass" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Heavy steel bevel gears turn horizontal jet speed into colossal low-RPM vertical shaft torque.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 3.8 m EBARA Mixed-Flow Impeller vs Ordinary Propeller */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_discharge_lip_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_13.mp4"
                    imageSrc="media/ep25/broll_13_poster.jpg"
                    fieldStamp="EBARA MIXED-FLOW SUCTION • 3.8 m BRONZE-STEEL VANES"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="ROTOR DIAMETER"
                      value="3.8 METERS"
                      sublabel="HOISTS MUDDY FLOODWATER 4 STORIES UP"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_impeller_versus",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat rightRevealStartFrame={3}
                    eyebrow="HYDRODYNAMIC ROTOR GEOMETRY"
                    headline="WHY MIXED-FLOW VANES BEAT PROPELLERS"
                    drawingNumber="CMP 25-05B"
                    tone="lit-drafting"
                    cutoutSrc="media/ep25/cutout_02_pump_impeller.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "AXIAL PROPELLER",
                      title: "STALLS AT 14 m HEAD",
                      statBadge: "CAVITATES",
                      accent: "crimson",
                      debunked: true,
                      body: "Standard flat propellers move volume horizontally but lose grip lifting water four stories vertically.",
                    }}
                    rightCard={{
                      eyebrow: "MIXED-FLOW IMPELLER",
                      title: "AXIAL + RADIAL LIFT",
                      statBadge: "50 t/s EACH",
                      accent: "brass",
                      body: "Curved 3.8 m bronze-and-steel vanes blend massive throughput with high lifting pressure.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_turbulent_discharge_broll",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_11.mp4"
                    imageSrc="media/ep25/broll_11_poster.jpg"
                    fieldStamp="CHURNING MIXED-FLOW DISCHARGE • ZERO CAVITATION STALL"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="COMBINED THRUST"
                      value="56,000 hp"
                      sublabel="4 AIRCRAFT CORES × 50 t/s EACH"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "vertical" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 4 × 50 t/s = 200 t/s Lifted 14 Meters into the Edo River (4 shots -> raw 26.6/4=6.65s <= 6.80s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_edo_river_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_06.mp4"
                    imageSrc="media/ep25/broll_06_poster.jpg"
                    fieldStamp="EDO RIVER DISCHARGE CHANNEL • WIDE OUTLET TO TOKYO BAY"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="VERTICAL LIFT"
                      value="+14 METERS"
                      sublabel="4 STORIES STRAIGHT UP INTO EDO RIVER"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={76}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_mixed_flow_lift_sim",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 25-05B"
                    eyebrow="SHOWA DRAINAGE LIFT HYDRAULICS"
                    headline="200 METRIC TONS PER SECOND UPHILL"
                    tone="lit-drafting"
                  >
                    <GasTurbinePumpFlowSim mode="mixed_flow_lift" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_horsepower_flap",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SPEC 25-05C"
                    eyebrow="TOTAL PROPULSION OUTPUT"
                    headline="FOUR AIRCRAFT CORES UNLEASH 56,000 hp"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 42, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="POWER PER JET" fromValue="0 hp" toValue="14,000 hp" accent="crimson" fontSize={66} width={440} flipFrame={8} />
                      <Img
                        src={staticFile("media/ep25/cutout_02_pump_impeller.png")}
                        style={{ width: 215, height: 215, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <BlueprintSplitFlap label="TOTAL DRIVE" fromValue="14K hp" toValue="56,000 hp" accent="brass" fontSize={66} width={440} flipFrame={14} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_pump_output_bars",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 25-05"
                    eyebrow="CUMULATIVE PUMPING CAPACITY"
                    headline="FOUR PUMPS STACK TO 200 m³/s PEAK"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="SHOWA STATION DISCHARGE STAGING (t/s)"
                      subtitle="EACH EBARA VLZGT UNIT = 50 METRIC TONS PER SECOND"
                      rows={[
                        { label: "1 GAS-TURBINE PUMP", value: 50, displayValue: "50 t/s", tone: "cyan" },
                        { label: "2 PUMPS ACTIVE", value: 100, displayValue: "100 t/s", tone: "cyan" },
                        { label: "3 PUMPS ACTIVE", value: 150, displayValue: "150 t/s", tone: "brass" },
                        { label: "ALL 4 PUMPS FULL THROTTLE", value: 200, displayValue: "200 t/s", tone: "crimson" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: One 25-Meter School Swimming Pool Every Second */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_pool_analogy_compare",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="ANL 25-05D"
                    eyebrow="HUMAN-SCALE DISCHARGE ANALOGY"
                    headline="ONE 25 m SWIMMING POOL EVERY SECOND"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="SINGLE PUMP" title="50 t/s · 3.8 m ROTOR" statBadge="14,000 hp" accent="brass" width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Lifts fifty metric tons of muddy typhoon runoff four stories up into the sluiceway every second.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_02_pump_impeller.png")}
                      style={{ width: 225, height: 225, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="FULL FOUR-UNIT BANK" title="200 t/s DISCHARGE" statBadge="1 POOL / SEC" accent="crimson" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Empties an entire 25-meter school swimming pool straight into the Edo River with every watch tick.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_bridge_to_hagibis_flap",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SPEC 25-05E"
                    eyebrow="NEXT: THE REAL-TIME RIVER CHESS MATCH"
                    headline="WHY YOU CAN'T JUST FLOOR ALL 4 PUMPS"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="PEAK FLOW" fromValue="0 t/s" toValue="200 t/s" accent="crimson" fontSize={72} width={380} flipFrame={8} />
                      <BlueprintSplitFlap label="UPHILL LIFT" fromValue="0 m" toValue="+14 m" accent="brass" fontSize={72} width={380} flipFrame={15} />
                      <BlueprintSplitFlap label="HAGIBIS RUN" fromValue="0 HR" toValue="68 HR" accent="brass" fontSize={72} width={380} flipFrame={22} />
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
