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
import { buildShotGrid, buildWeightedGrid, getEp25Chapter } from "./ep25Data";
import { VortexDropShaftSim } from "./Ep25Sims";

const TRANS = 16;

export const Ep25Chapter02: React.FC = () => {
  const ch = getEp25Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 15 shots total, 5 live B-roll (broll_06, broll_09 [~2.8s < 4.94s!], broll_11, broll_12, broll_13 — all 1st use!), 9 W1, 1 Versus; every shot <= 6.8s!
  const g0 = buildWeightedGrid(seqDur[0], [5.8, 7.2, 7.2]); // 3 shots (20.27/3=6.76s <= 6.80s broll_06): broll_06, weir vs gate BlueprintCompareBeat, passive trigger flap
  const g1 = buildWeightedGrid(seqDur[1], [5.6, 7.0, 5.6]); // 3 shots (19.73/3=6.58s <= 6.60s): broll_12, Space Shuttle scale bars, broll_13
  const g2 = buildWeightedGrid(seqDur[2], [2.8, 3.1]); // 5.9s seq: broll_09 (2.8s <= 4.94s!) + freefall_shock sim
  const g3 = buildWeightedGrid(seqDur[3], [6.0, 5.2, 6.8]); // cavitation vs geyser versus, broll_11, spiral_vortex sim
  const g4Safe = buildShotGrid(seqDur[4], 4); // ~5.7s each: vortex energy BlueprintCompareBeat, drop velocity bars, tunnel mouth flap, bridge BlueprintCompareBeat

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
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[2], durationFrames: 30, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Passive Concrete Overflow Weirs Along Urban Rivers */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_japan_river_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_06.mp4"
                    imageSrc="media/ep25/broll_06_poster.jpg"
                    fieldStamp="SAITAMA SUBURBAN WATERWAYS • FIVE FEEDER RIVERS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="AUTOMATIC INTAKE"
                      value="ZERO GATES"
                      sublabel="GRAVITY SKIMS FLOOD CRESTS PASSIVELY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_weir_vs_gate_compare",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="BLACKOUT-PROOF RIVER CAPTURE"
                    headline="WHY CONCRETE WEIRS BEAT MOTOR GATES"
                    drawingNumber="CMP 25-02A"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="ELECTRIC SLUICE GATE" title="JAM & BLACKOUT RISK" statBadge="FRAGILE" accent="crimson" debunked width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Motorized actuators can stall on storm debris or lose grid power right at peak surge.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_01_concrete_pillar.png")}
                      style={{ width: 155, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="FIXED OVERFLOW WEIR" title="PURE GRAVITY CREST" statBadge="FAIL-SAFE" accent="brass" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Swollen water simply spills over a precision concrete lip whenever river elevation crosses redline.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_passive_trigger_flap",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SPEC 25-02A"
                    eyebrow="ZERO-ELECTRONICS STORM CAPTURE"
                    headline="ELEVATION ITSELF OPENS THE DRAIN"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="ELECTRIC GATES" fromValue="12" toValue="0 GATES" accent="crimson" fontSize={72} width={410} flipFrame={10} />
                      <Img
                        src={staticFile("media/ep25/cutout_01_concrete_pillar.png")}
                        style={{ width: 150, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <BlueprintSplitFlap label="TRIGGER LOGIC" fromValue="MANUAL" toValue="GRAVITY" accent="brass" fontSize={72} width={410} flipFrame={18} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Five 70 m Concrete Silos (Space Shuttle Scale!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_weir_sheet_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_12.mp4"
                    imageSrc="media/ep25/broll_12_poster.jpg"
                    fieldStamp="OVERFLOW WEIR CREST • LAMINAR FLOOD SKIMMING"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={520}
                      y={360}
                      width={620}
                      height={220}
                      label="ELEVATION TRIGGERS SPILL AUTOMATICALLY"
                      color={V10_COLORS.brass}
                      startFrame={6}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_shaft_scale_bars",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 25-02"
                    eyebrow="HUMAN-SCALE DEPTH COMPARISON"
                    headline="A SPACE SHUTTLE FITS INSIDE ONE SHAFT"
                    tone="lit-drafting"
                  >
                    <BlueprintBarChart
                      title="VERTICAL HEIGHT COMPARISON (METERS)"
                      subtitle="G-CANS CONCRETE SILO VS ICONIC BENCHMARKS"
                      rows={[
                        { label: "10-STORY APARTMENT", value: 30, displayValue: "30 m", tone: "cyan" },
                        { label: "SPACE SHUTTLE STACK", value: 56, displayValue: "56 m", tone: "brass" },
                        { label: "G-CANS SHAFT DEPTH", value: 70, displayValue: "70 m DEEP", tone: "crimson" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_spillway_lip_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_13.mp4"
                    imageSrc="media/ep25/broll_13_poster.jpg"
                    fieldStamp="INTAKE CHANNEL LIP • FEEDING 70 m VERTICAL SILOS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="5 CONCRETE SHAFTS"
                      value="70 m × 30 m"
                      sublabel="4 RIVER INTAKES + 1 TERMINAL SHAFT"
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

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "horizontal" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Naive 50 m Straight Plunge -> 110 km/h Liquid Jackhammer (5.37s beat -> 2 crisp shots!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_flood_torrent_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_09.mp4"
                    imageSrc="media/ep25/broll_09_poster.jpg"
                    fieldStamp="TYPHOON FLOOD TORRENT • EXTREME KINETIC ENERGY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="50 m FREE-FALL"
                      value="110+ km/h"
                      sublabel="LIQUID JACKHAMMER AT SHAFT FLOOR"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={72}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_freefall_shock_sim",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 25-02A"
                    eyebrow="NAIVE VERTICAL DROP FAILURE"
                    headline="STRAIGHT FALLS TRIGGER CAVITATION"
                    tone="cyanotype"
                  >
                    <VortexDropShaftSim mode="freefall_shock" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Vapor Cavitation vs Trapped Air Geyser + Spiral Vortex Solution */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_cavitation_vs_geyser",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat rightRevealStartFrame={6}
                    drawingNumber="HYD 25-02C"
                    eyebrow="TWO DESTRUCTIVE DROP HAZARDS"
                    headline="WHY STRAIGHT PLUNGES WRECK CONCRETE"
                    tone="deep-lab"
                    cutoutSrc="media/ep25/cutout_02_pump_impeller.png"
                    connectorLabel="+"
                    leftCard={{
                      eyebrow: "FLOOR EROSION",
                      title: "VAPOR CAVITATION",
                      statBadge: "110 km/h HIT",
                      accent: "crimson",
                      debunked: true,
                      body: "Extreme plunge impact flashes low-pressure vapor bubbles that implode and gouge pits in concrete.",
                    }}
                    rightCard={{
                      eyebrow: "SHAFT BLOWBACK",
                      title: "TRAPPED AIR GEYSER",
                      statBadge: "EXPLOSIVE VENT",
                      accent: "crimson",
                      body: "Compressed air pockets dragged down the plunge pool can rocket back up to street level.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_vortex_swirl_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_11.mp4"
                    imageSrc="media/ep25/broll_11_poster.jpg"
                    fieldStamp="TANGENTIAL SPIRAL VORTEX • WALL-HUGGING DISSIPATION"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep25/cutout_02_pump_impeller.png"
                      position="bottom-right"
                      label="SHAFTS 3 & 5 SPIRAL RAMPS"
                      sublabel="SPINS WATER AGAINST CONCRETE WALLS"
                      accent="brass"
                      startFrame={5}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_spiral_vortex_sim",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 25-02B"
                    eyebrow="TANGENTIAL VORTEX DROP SHAFT"
                    headline="WALL FRICTION & AIR CORE TAME DROP"
                    tone="lit-drafting"
                  >
                    <VortexDropShaftSim mode="spiral_vortex" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Smooth Energy Dissipation Ready for 6.3 km Tunnel (22.67s -> 4 shots <= 5.8s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_vortex_energy_compare",
                startFrame: g4Safe[0],
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="HYD 25-02D"
                    eyebrow="SHAFTS 3 & 5 VORTEX PHYSICS"
                    headline="TWO PROBLEMS SOLVED BY ONE CURVE"
                    tone="cyanotype"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="OUTER RING" title="HELICAL FRICTION" statBadge="CALM FLOW" accent="brass" width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Spinning water hugs concrete walls, bleeding off violent drop energy before hitting the floor.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_02_pump_impeller.png")}
                      style={{ width: 225, height: 225, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="CENTER AXIS" title="HOLLOW AIR CHIMNEY" statBadge="ZERO GEYSER" accent="crimson" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        An open spinning vortex core vents entrained storm air harmlessly straight back to sky.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_energy_bleed_bars",
                startFrame: g4Safe[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 25-02B"
                    eyebrow="DROP IMPACT ENERGY REDUCTION"
                    headline="SPIRAL WALLS BLEED 80% OF DROP SHOCK"
                    tone="lit-drafting"
                  >
                    <BlueprintBarChart
                      title="BASE FLOOR IMPACT VELOCITY (km/h)"
                      subtitle="STRAIGHT FREE-FALL VS TANGENTIAL SPIRAL VORTEX"
                      rows={[
                        { label: "UNCONTROLLED 50 m PLUNGE", value: 112, displayValue: "112 km/h", tone: "crimson" },
                        { label: "TANGENTIAL SPIRAL VORTEX", value: 24, displayValue: "~24 km/h", tone: "brass" },
                        { label: "TUNNEL INTAKE TARGET", value: 18, displayValue: "CALM FLOW", tone: "cyan" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_tunnel_entry_flap",
                startFrame: g4Safe[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SPEC 25-02E"
                    eyebrow="READY FOR SUBTERRANEAN TRANSIT"
                    headline="CALM WATER ENTERS THE 10.6 m BORE"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="DROP TAMED" fromValue="110 km/h" toValue="50 m DROP" accent="brass" fontSize={68} width={430} flipFrame={10} />
                      <Img
                        src={staticFile("media/ep25/cutout_03_tbm_cutterhead.png")}
                        style={{ width: 210, height: 210, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <BlueprintSplitFlap label="TUNNEL MOUTH" fromValue="0 m" toValue="10.6 m" accent="crimson" fontSize={72} width={400} flipFrame={18} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_bridge_to_tbm",
                startFrame: g4Safe[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NEXT: DIGGING THROUGH WET KANTO CLAY"
                    headline="HOW TO BORE 6.3 km UNDER ROUTE 16"
                    drawingNumber="CMP 25-02F"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="THE OBSTACLE" title="5 atm WET SAND" statBadge="NO GRANITE" accent="crimson" width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Soft saturated alluvial clay collapses instantly if excavated like hard mountain rock.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_03_tbm_cutterhead.png")}
                      style={{ width: 225, height: 225, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="THE MACHINE" title="SLURRY-SHIELD TBM" statBadge="10.6 m RING" accent="brass" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Pressurized bentonite mud holds earth back while robots bolt waterproof rings in place.
                      </div>
                    </BlueprintSpecCard>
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
