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
import { buildShotGrid, buildWeightedGrid, getEp25Chapter, splitBeatsToFive } from "./ep25Data";
import { SlurryShieldTunnelSim } from "./Ep25Sims";
import { EP25_SPECIMEN_STAGES, renderEp25SpecimenSvg } from "./Ep25Specimen";

const TRANS = 16;

export const Ep25Chapter03: React.FC = () => {
  const ch = getEp25Chapter("ch03");
  const fiveBeats = splitBeatsToFive(ch.beats); // [14.9, 13.18, 13.18, 19.47, 25.37] -> 5 sequences -> 4 transitions!
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 16 shots total, 6 live B-roll (broll_15, broll_16, broll_18 1st-use + broll_02, broll_05, broll_07 staggered 1.6s — 0 Ch02 overlap!), 9 W1, 1 Versus!
  // IMPORTANT: Seq index 1 (g1) has 4 shots so raw ch03.b02 (26.37s / 4 = 6.59s <= 7.5s AND <= 6.80s broll_05)!
  const g0 = buildWeightedGrid(seqDur[0], [4.4, 5.8, 4.7]); // broll_02(1.6), Route 16 BlueprintCompareBeat, broll_16 (<=4.97s of 6.13s!)
  const g1 = buildShotGrid(seqDur[1], 4); // 4 shots (~3.4s live / 6.59s static raw-beat): broll_05(1.6), open_collapse sim, 5 atm flap, broll_18
  const g2 = buildWeightedGrid(seqDur[2], [4.4, 4.9, 4.4]); // broll_15, slurry_balance sim, TBM versus
  const g3Safe = buildWeightedGrid(seqDur[3], [4.6, 5.4, 5.2, 4.8]); // broll_07(1.6) (raw 6.34s <= 6.80s!), SpecimenSpine 1, ring specs BlueprintCompareBeat, bore flap
  const g4 = buildShotGrid(seqDur[4], 4); // 4 shots (~6.4s): 670K m³ bars, 13yr/$2.6B flap, momentum BlueprintCompareBeat, bridge flap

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
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3Safe[1], durationFrames: 32, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Public Corridor Directly Under National Route 16 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_route16_corridor_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_02.mp4"
                    imageSrc="media/ep25/broll_02_poster.jpg"
                    fieldStamp="NATIONAL ROUTE 16 CORRIDOR • SAITAMA PUBLIC RIGHT-OF-WAY"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="LEGAL CORRIDOR"
                      value="UNDER ROUTE 16"
                      sublabel="DODGES PRIVATE LAND & SHALLOW PIPES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_legal_vs_deep_compare",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="CIV 25-03A"
                    eyebrow="DEEP URBAN TUNNEL ROUTING"
                    headline="WHY 50 m UNDER HIGHWAY ASPHALT WON"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="PRIVATE LAND BUYOUT" title="DECADES OF DELAY" statBadge="GRIDLOCK" accent="crimson" debunked width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Negotiating easements beneath thousands of suburban homes would stall flood defense for years.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_03_tbm_cutterhead.png")}
                      style={{ width: 225, height: 225, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="PUBLIC HIGHWAY" title="50 m DEEP CORRIDOR" statBadge="CLEAR PATH" accent="brass" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Tracing National Route 16 clears building foundations, gas mains, and subway utilities cleanly.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_concrete_tunnel_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_16.mp4"
                    imageSrc="media/ep25/broll_16_poster.jpg"
                    fieldStamp="WATERPROOF CONCRETE TUBE • 10.6 m INTERNAL DIAMETER"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TARGET OUTLET"
                      value="6.3 km EAST"
                      sublabel="LINKS ALL 5 SHAFTS TO EDO RIVER"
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

        {/* BEAT 02: Saturated Alluvial Sand & 5 atm Groundwater Hazard (4 shots -> raw 26.37/4 = 6.59s <= 6.80s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_wet_basin_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_05.mp4"
                    imageSrc="media/ep25/broll_05_poster.jpg"
                    fieldStamp="SOFT MARINE CLAY & SATURATED SAND • 5 atm GROUNDWATER"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={560}
                      y={320}
                      width={560}
                      height={240}
                      label="ZERO GRANITE BEDROCK AT -50 m"
                      color={V10_COLORS.crimsonPillBg}
                      startFrame={6}
                      durationFrames={76}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_open_collapse_sim",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 25-03A"
                    eyebrow="UNPRESSURIZED EXCAVATION FAILURE"
                    headline="WET SAND SINKS ROUTE 16 OVERNIGHT"
                    tone="cyanotype"
                  >
                    <SlurryShieldTunnelSim mode="open_collapse" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_groundwater_flap",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="GEO 25-03B"
                    eyebrow="HYDROSTATIC FACE PRESSURE"
                    headline="FIVE ATMOSPHERES ON EVERY METER"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="WATER HEAD" fromValue="1 atm" toValue="5 atm" accent="crimson" fontSize={74} width={410} flipFrame={8} />
                      <Img
                        src={staticFile("media/ep25/cutout_03_tbm_cutterhead.png")}
                        style={{ width: 220, height: 220, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <BlueprintSplitFlap label="BURIAL DEPTH" fromValue="0 m" toValue="50 m" accent="brass" fontSize={74} width={410} flipFrame={14} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_robotic_ring_broll",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_18.mp4"
                    imageSrc="media/ep25/broll_18_poster.jpg"
                    fieldStamp="AUTOMATED HEAVY ASSEMBLY • SEALED PRESSURE CHAMBER"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CLOSED-FACE SHIELD"
                      value="ZERO AIR LEAK"
                      sublabel="PRESSURIZED CHAMBER SEALS OUT WET CLAY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={76}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Pressurized Bentonite Slurry-Shield TBM */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_excavation_pit_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_15.mp4"
                    imageSrc="media/ep25/broll_15_poster.jpg"
                    fieldStamp="HEAVY CIVIL EXCAVATION • LAUNCHING 11 m SHIELD TBMS"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep25/cutout_03_tbm_cutterhead.png"
                      position="bottom-left"
                      label="SLURRY-SHIELD TBM"
                      sublabel="TUNGSTEN DISC CUTTERS · 11 m WIDE"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_slurry_balance_sim",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 25-03B"
                    eyebrow="PRESSURIZED BENTONITE SLURRY CHAMBER"
                    headline="DENSE MUD ACTS LIKE AN INVISIBLE JACK"
                    tone="lit-drafting"
                  >
                    <SlurryShieldTunnelSim mode="slurry_balance" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_tbm_versus",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat rightRevealStartFrame={6}
                    eyebrow="SOFT-GROUND TUNNELING BREAKTHROUGH"
                    headline="PRESSURIZED MUD MATCHES GROUNDWATER"
                    drawingNumber="CMP 25-03C"
                    tone="cyanotype"
                    cutoutSrc="media/ep25/cutout_03_tbm_cutterhead.png"
                    connectorLabel="="
                    leftCard={{
                      eyebrow: "OUTWARD EARTH LOAD",
                      title: "5 atm WET CLAY",
                      statBadge: "500 kPa PUSH",
                      accent: "crimson",
                      body: "Saturated soil and groundwater press relentlessly inward toward any empty excavation face.",
                    }}
                    rightCard={{
                      eyebrow: "INWARD SHIELD SEAL",
                      title: "BENTONITE SLURRY",
                      statBadge: "EXACT MATCH",
                      accent: "brass",
                      body: "Pressurized clay-water mud counterbalances the soil face so traffic above never feels a tremor.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "vertical" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Robotic Precast Concrete Ring Segments & SpecimenSpine Stage 1 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_kanto_river_fuji_broll",
                startFrame: g3Safe[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_07.mp4"
                    imageSrc="media/ep25/broll_07_poster.jpg"
                    fieldStamp="KANTO ALLUVIAL PLAIN • 10.6 m WATERPROOF CONCRETE TUBE"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="PRECAST LINING"
                      value="10.6 m BORE"
                      sublabel="ROBOTIC BOLTED WATERPROOF RINGS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_specimen_stage1",
                startFrame: g3Safe[1],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-25"
                    specimenName="G-CANS SUBTERRANEAN FLOOD DISCHARGE SYSTEM"
                    stages={EP25_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.42}
                    renderSpecimenSvg={renderEp25SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch03_ring_specs_compare",
                startFrame: g3Safe[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="STR 25-03D"
                    eyebrow="CONTINUOUS SHIELD ASSEMBLY"
                    headline="WATERPROOF TUBE BUILT BEHIND CUTTER"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="RING ERECTION" title="ROBOTIC SEGMENTS" statBadge="BOLTED SEAL" accent="brass" width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Curved steel-reinforced concrete shells interlock under gasket compression right behind the shield tail.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_03_tbm_cutterhead.png")}
                      style={{ width: 225, height: 225, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="SYSTEM VOLUME" title="670,000 m³ TOTAL" statBadge="5 SHAFTS LINKED" accent="crimson" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        All five drop silos feed one continuous 6.3 km subterranean river roaring toward Showa Station.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_bore_precision_flap",
                startFrame: g3Safe[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SPEC 25-03D"
                    eyebrow="ZERO SURFACE SETTLEMENT"
                    headline="10.6 m HIGHWAY BORE UNDER TRAFFIC"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="INTERNAL BORE" fromValue="0 m" toValue="10.6 m" accent="brass" fontSize={72} width={410} flipFrame={10} />
                      <Img
                        src={staticFile("media/ep25/cutout_03_tbm_cutterhead.png")}
                        style={{ width: 215, height: 215, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <BlueprintSplitFlap label="TUNNEL SPAN" fromValue="0 km" toValue="6.3 km" accent="crimson" fontSize={72} width={410} flipFrame={18} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: 13 Years, $2.6B & 670,000 m³ Racing Toward the Pumps (25.37s -> 4 shots ~6.4s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_volume_bars",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 25-03"
                    eyebrow="SUBTERRANEAN STORM STORAGE SCALE"
                    headline="670,000 m³ HELD BELOW STREETS"
                    tone="lit-drafting"
                  >
                    <BlueprintBarChart
                      title="G-CANS HYDRAULIC SYSTEM METRICS"
                      subtitle="1993–2006 BUILD · 13 YEARS · $2.6 BILLION"
                      rows={[
                        { label: "INTERNAL BORE WIDTH", value: 10.6, displayValue: "10.6 m", tone: "cyan" },
                        { label: "TUNNEL BURIAL DEPTH", value: 50, displayValue: "50 m DEEP", tone: "brass" },
                        { label: "PRESSURE TANK STORAGE", value: 248.5, displayValue: "248,500 m³", tone: "brass" },
                        { label: "FULL SYSTEM CAPACITY", value: 670, displayValue: "670,000 m³", tone: "crimson" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_build_splitflap",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SPEC 25-03E"
                    eyebrow="THIRTEEN YEARS OF BLIND TUNNELING"
                    headline="1993 TO 2006 · $2.6 BILLION SHIELD"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="BUILD TIME" fromValue="0 YR" toValue="13 YR" accent="brass" fontSize={70} width={380} flipFrame={8} />
                      <BlueprintSplitFlap label="TOTAL COST" fromValue="$0" toValue="$2.6B" accent="brass" fontSize={70} width={380} flipFrame={15} />
                      <BlueprintSplitFlap label="STORM VOLUME" fromValue="0 m³" toValue="670K m³" accent="crimson" fontSize={68} width={390} flipFrame={22} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_kinetic_momentum_compare",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="HYD 25-03E"
                    eyebrow="NEXT: THE WATER-HAMMER TWIST"
                    headline="670,000 TONS RACING AT THE PUMPS"
                    tone="cyanotype"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="THE PIPE MOMENTUM" title="FREIGHT-TRAIN FLOW" statBadge="6.3 km COLUMN" accent="crimson" width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Slamming pump valves shut on a moving 6.3-kilometer river triggers lethal shock waves.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_01_concrete_pillar.png")}
                      style={{ width: 155, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="THE CATHEDRAL CUSHION" title="59-PILLAR VAULT" statBadge="248,500 m³" accent="brass" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Water rises up Shaft One into a colossal subterranean hall built to absorb the hammer.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_bridge_buoyancy_flap",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="PRX 25-03F"
                    eyebrow="COMING UP IN CHAPTER 4"
                    headline="THE VAULT'S BIGGER THREAT IS UPWARD"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="SURGE HALL" fromValue="0 m" toValue="177 m" accent="brass" fontSize={72} width={410} flipFrame={10} />
                      <Img
                        src={staticFile("media/ep25/cutout_01_concrete_pillar.png")}
                        style={{ width: 155, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <BlueprintSplitFlap label="ARCHIMEDES LIFT" fromValue="0 t" toValue="~250K t" accent="crimson" fontSize={70} width={410} flipFrame={18} />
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
