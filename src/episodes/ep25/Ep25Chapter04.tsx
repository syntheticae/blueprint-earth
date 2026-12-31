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
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, buildWeightedGrid, getEp25Chapter } from "./ep25Data";
import { GCansTempleVaultCad3D } from "./Ep25Cad3D";
import { SurgeBuoyancyTankSim } from "./Ep25Sims";
import { EP25_SPECIMEN_STAGES, renderEp25SpecimenSvg } from "./Ep25Specimen";

const TRANS = 16;

export const Ep25Chapter04: React.FC = () => {
  const ch = getEp25Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 17 shots total, 6 live B-roll (broll_10, broll_14 1st-use + broll_01, broll_08, broll_09, broll_12 staggered — 0 Ch03 overlap!), 10 W1, 1 Versus; every shot <= 6.96s!
  const g0 = buildWeightedGrid(seqDur[0], [4.6, 6.2, 4.6, 5.8]); // 4 shots (21.2/4=5.30s): broll_14, water_hammer sim, broll_12(1.6), surge expansion BlueprintCompareBeat
  const g1 = buildWeightedGrid(seqDur[1], [4.8, 7.6, 4.8]); // 3 shots (18.6/3=6.20s <= 6.60s): broll_10, GCansTempleVaultCad3D, broll_08(1.6)
  const g2 = buildShotGrid(seqDur[2], 3); // 3 shots (8.57/3=2.86s <= 4.94s broll_09!): broll_01(1.6), pillar paradox versus, broll_09(0.8)
  const g3 = buildWeightedGrid(seqDur[3], [5.8, 6.4, 6.8, 6.8]); // 4 shots (27.27/4=6.82s <= 7.5s, pure W1!)
  const g4 = buildShotGrid(seqDur[4], 3); // 3 shots (20.87/3=6.96s <= 7.5s, pure W1!): ballast bars, 59x500t BlueprintCompareBeat, 29,500 t flap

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
          { file: "audio/sfx/metal_clank.wav", startFrame: g0[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/blueprint_unfold.wav", startFrame: seqDur[0] + g1[1], durationFrames: 36, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 32, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Freight-Train Momentum & Water-Hammer Emergency-Brake Shock */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_spillway_momentum_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_14.mp4"
                    imageSrc="media/ep25/broll_14_poster.jpg"
                    fieldStamp="HIGH-MOMENTUM DISCHARGE • 6.3 km PRESSURIZED COLUMN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WATER-HAMMER HAZARD"
                      value="FREIGHT TRAIN"
                      sublabel="SUDDEN PUMP BRAKE SHATTERS RIGID PIPES"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_water_hammer_sim",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 25-04A"
                    eyebrow="HYDRAULIC SURGE BUFFER PHYSICS"
                    headline="CALMING A 10.6 m RIVER BEFORE PUMPS"
                    tone="cyanotype"
                  >
                    <SurgeBuoyancyTankSim mode="water_hammer" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_weir_calm_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_12.mp4"
                    imageSrc="media/ep25/broll_12_poster.jpg"
                    fieldStamp="EXPANDED HYDRAULIC FOOTPRINT • SMOOTH PUMP SUCTION"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="VELOCITY DROP"
                      value="177 m × 78 m"
                      sublabel="BACKFLOW SURGES DISSIPATE SAFELY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_surge_expansion_compare",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="HYD 25-04A"
                    eyebrow="WHY DIRECT PUMPING FAILS"
                    headline="PRESSURE-ADJUSTING TANK CUSHIONS SHOCK"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="DIRECT TUNNEL TO PUMP" title="WATER-HAMMER BLAST" statBadge="PIPE RUPTURE" accent="crimson" debunked width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Emergency valve shutdown sends a brutal shock wave slamming backward along 6.3 km of rings.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_02_pump_impeller.png")}
                      style={{ width: 225, height: 225, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="SURGE HALL EXPANSION" title="AIR-CUSHIONED BUFFER" statBadge="SMOOTH FLOW" accent="brass" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Opening into a massive 177 m × 78 m tank bleeds flow speed and lets backflow rebound harmlessly.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Shaft One Up into the Pressure-Adjusting Water Tank (3D CAD!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_city_river_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_10.mp4"
                    imageSrc="media/ep25/broll_10_poster.jpg"
                    fieldStamp="SHAFT ONE RISER • CONNECTING -50 m TUNNEL TO -22 m VAULT"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep25/cutout_01_concrete_pillar.png"
                      position="bottom-left"
                      label="PRESSURE-ADJUSTING TANK"
                      sublabel="FLOOR 22 m BELOW PARK · 18 m CEILING"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_temple_vault_cad3d",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => <GCansTempleVaultCad3D />,
              },
              {
                id: "ch04_watertable_rain_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_08.mp4"
                    imageSrc="media/ep25/broll_08_poster.jpg"
                    fieldStamp="SAITAMA SHALLOW WATER TABLE • SATURATED SUBSOIL"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={490}
                      y={220}
                      width={520}
                      height={340}
                      label="7 m × 2 m × 18 m · 500 t EACH"
                      color={V10_COLORS.brass}
                      startFrame={6}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: The Pillar Paradox — Holding the Park Up vs Pinning It Down */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_soccer_surface_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_01.mp4"
                    imageSrc="media/ep25/broll_01_poster.jpg"
                    fieldStamp="KASUKABE SOCCER FIELD • OVERBURDEN BALLAST DECK"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE INTUITION TRAP"
                      value="ONLY HALF RIGHT"
                      sublabel="THE BIGGER FORCE PUSHES STRAIGHT UPWARD"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={72}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_pillar_paradox_versus",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat rightRevealStartFrame={6}
                    eyebrow="THE ARCHIMEDES SUBMARINE PARADOX"
                    headline="WHY 59 PILLARS PULL GRAVITY TO BATTLE"
                    drawingNumber="CMP 25-04B"
                    tone="lit-drafting"
                    cutoutSrc="media/ep25/cutout_01_concrete_pillar.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "WHAT VISITORS GUESS",
                      title: "HOLD ROOF UP",
                      statBadge: "HALF THE STORY",
                      accent: "crimson",
                      debunked: true,
                      body: "Most assume 59 thick columns only carry the grass soccer field resting above the ceiling.",
                    }}
                    rightCard={{
                      eyebrow: "THE REAL PHYSICS",
                      title: "PIN VAULT DOWN",
                      statBadge: "29,500 t ANCHOR",
                      accent: "brass",
                      body: "Empty concrete chambers buried in wet clay float upward unless weighted down like submarine ballast.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_surge_torrent_broll",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_09.mp4"
                    imageSrc="media/ep25/broll_09_poster.jpg"
                    fieldStamp="SUBSURFACE WATER TABLE • BUOYANT UPLIFT HAZARD"
                    loopVideo={false}
                    startFromSec={0.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="95% OF THE YEAR"
                      value="248,500 m³ AIR"
                      sublabel="EMPTY VAULT ACTS LIKE A SUBMARINE HULL"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={72}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "horizontal" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 248,500 m³ Empty Submarine Uplift (~250,000 t Groundwater Push! 27.27s -> 4 pure W1 shots <= 6.82s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_specimen_stage2",
                startFrame: g3[0],
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-25"
                    specimenName="G-CANS SUBTERRANEAN FLOOD DISCHARGE SYSTEM"
                    stages={EP25_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.72}
                    renderSpecimenSvg={renderEp25SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_buoyancy_ballast_sim",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 25-04B"
                    eyebrow="ARCHIMEDES BUOYANCY FORCE BALANCE"
                    headline="~250,000 t OF GROUNDWATER PUSHES UP"
                    tone="deep-lab"
                  >
                    <SurgeBuoyancyTankSim mode="buoyancy_ballast" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_volume_splitflap",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CALC 25-04"
                    eyebrow="DISPLACED GROUNDWATER VOLUME"
                    headline="177 × 78 × 18 m = 248,500 m³ OF LIFT"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 42, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="AIR VOLUME" fromValue="0 m³" toValue="248,500 m³" accent="brass" fontSize={64} width={450} flipFrame={10} />
                      <Img
                        src={staticFile("media/ep25/cutout_01_concrete_pillar.png")}
                        style={{ width: 145, height: 255, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <BlueprintSplitFlap label="UPLIFT PUSH" fromValue="0 t" toValue="~250,000 t" accent="crimson" fontSize={64} width={450} flipFrame={18} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_submarine_pop_compare",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="BUO 25-04"
                    eyebrow="WHY UNANCHORED TANKS POP OUT"
                    headline="DRY SUBTERRANEAN BOX = GIANT SUBMARINE"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="UNWEIGHTED SHELL" title="SLAB BUCKLES UP" statBadge="CATASTROPHE" accent="crimson" debunked width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Saturated clay shoves upward on the empty concrete box until joints crack and the roof heaves.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_01_concrete_pillar.png")}
                      style={{ width: 155, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="DEAD-WEIGHT DESIGN" title="GRAVITY ANCHORED" statBadge="ZERO FLOAT" accent="brass" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Engineers poured colossal concrete columns and thick overburden sand to keep it pinned.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: 59 × 500 t = 29,500 t Pillars + Roof Beams & Soil Ballast */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_ballast_bars",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 25-04"
                    eyebrow="ANTI-FLOTATION DEAD-WEIGHT BUDGET"
                    headline="PILLARS + SLAB + SAND PIN VAULT DOWN"
                    tone="lit-drafting"
                  >
                    <BlueprintBarChart
                      title="G-CANS STRUCTURAL BALLAST SCALE (METRIC TONS)"
                      subtitle="59 PILLARS × 500 t = 29,500 t CONCRETE COLUMNS ALONE"
                      rows={[
                        { label: "SINGLE PILLAR (7×2×18 m)", value: 500, displayValue: "500 t", tone: "cyan" },
                        { label: "ALL 59 CONCRETE PILLARS", value: 29500, displayValue: "29,500 t", tone: "brass" },
                        { label: "BUOYANT WATER UPLIFT", value: 250000, displayValue: "~250,000 t", tone: "crimson" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_ballast_system_compare",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="STR 25-04C"
                    eyebrow="COMBINED ANTI-FLOAT ANCHOR SYSTEM"
                    headline="LOCKED BELOW THE SOCCER PITCH"
                    tone="cyanotype"
                  >
                    <BlueprintSpecCard staggerFrames={2} eyebrow="INTERIOR ANCHORS" title="59 × 500 t COLUMNS" statBadge="29,500 t" accent="brass" width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Massive rectangular columns tie the floor slab to the roof deck while resisting hydrostatic buckle.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_01_concrete_pillar.png")}
                      style={{ width: 155, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={2} eyebrow="ROOF OVERBURDEN" title="BEAMS & SAND CAP" statBadge="ZERO FLOAT" accent="brass" width={460} revealStartFrame={3}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Thick concrete ceiling girders plus compacted park soil supply the remaining dead weight.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch04_pillar_math_flap",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SPEC 25-04D"
                    eyebrow="COLUMN DEAD-WEIGHT EQUATION"
                    headline="59 PILLARS × 500 t = 29,500 TONS"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="PILLARS" fromValue="0" toValue="59" accent="brass" fontSize={72} width={360} flipFrame={8} />
                      <BlueprintSplitFlap label="EACH COLUMN" fromValue="0 t" toValue="500 t" accent="brass" fontSize={72} width={380} flipFrame={15} />
                      <BlueprintSplitFlap label="PILLAR MASS" fromValue="0 t" toValue="29,500 t" accent="crimson" fontSize={70} width={420} flipFrame={22} />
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
