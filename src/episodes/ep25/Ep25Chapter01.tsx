import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MacroPortalZoom,
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintBarChart,
  BlueprintCompareBeat,
  BlueprintMapCanvas,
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
import { EP25_SPECIMEN_STAGES, renderEp25SpecimenSvg } from "./Ep25Specimen";

const TRANS = 16;

export const Ep25Chapter01: React.FC = () => {
  const ch = getEp25Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 17 shots total, 8 live B-roll (broll_01..05, 07, 08, 17 — all 1st use!), 1 plate, 7 W1, 1 Versus; >=7 cuts in 0-30s, every shot <= 6.8s!
  const g0 = buildShotGrid(seqDur[0], 4); // ~3.9s each: MacroPortalZoom broll_01, broll_02, cathedral plate, SpecimenSpine 0
  const g1 = buildWeightedGrid(seqDur[1], [4.5, 5.4, 5.4, 4.6]); // 4 shots (19.9/4=4.98s <= 6.60s): broll_03, versus, typhoon map, broll_17 (jet core tease!)
  const g2 = buildWeightedGrid(seqDur[2], [4.8, 6.2, 5.5]); // broll_05, dish trap BlueprintCompareBeat, broll_04
  const g3 = buildWeightedGrid(seqDur[3], [5.2, 6.6, 5.2, 6.8, 6.8]); // 5 shots: broll_08, 1991 flood bars, broll_07, G-Cans scale bars, 50m split-flap
  const g4 = buildShotGrid(seqDur[4], 2); // ~6.0s each: surface vs deep BlueprintCompareBeat, bridge to silos BlueprintCompareBeat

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 32, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 36, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: MacroPortalZoom Daylight Cold Open (Cycle-5 Step 2) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_macro_portal_open",
                startFrame: g0[0],
                render: () => (
                  <MacroPortalZoom
                    videoSrc="media/ep25/broll_01.mp4"
                    imageSrc="media/ep25/broll_01_poster.jpg"
                    metricBadge="50 m BELOW KASUKABE"
                    headline="59 PILLARS UNDER A SOCCER FIELD"
                    subline="G-CANS FLOOD CATHEDRAL • 200 t/s DISCHARGE"
                    accent={V10_COLORS.brass}
                  />
                ),
              },
              {
                id: "ch01_park_highway_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_02.mp4"
                    imageSrc="media/ep25/broll_02_poster.jpg"
                    fieldStamp="KASUKABE MULTI-PURPOSE SPORTS GROUND • SAITAMA"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SURFACE DISGUISE"
                      value="177 m × 78 m"
                      sublabel="CONCRETE SURGE HALL HIDES UNDER TURF"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_cathedral_plate",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep25/plate_01_gcans_cathedral.jpg"
                    fieldStamp="PRESSURE-ADJUSTING WATER TANK • 22 m BELOW PARK"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep25/cutout_01_concrete_pillar.png"
                      position="bottom-left"
                      label="59 MONOLITHIC PILLARS"
                      sublabel="18 m TALL · 500 METRIC TONS EACH"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_specimen_stage0",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-25"
                    specimenName="G-CANS SUBTERRANEAN FLOOD DISCHARGE SYSTEM"
                    stages={EP25_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.18}
                    renderSpecimenSvg={renderEp25SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Surface Park vs Underground Cathedral + Pacific Typhoon Corridor Map */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_tokyo_skyline_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_03.mp4"
                    imageSrc="media/ep25/broll_03_poster.jpg"
                    fieldStamp="GREATER TOKYO METROPOLITAN BASIN • 37 MILLION RESIDENTS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LOW-LYING BOWL"
                      value="NAKAGAWA BASIN"
                      sublabel="RINGED BY TONE, EDO & ARAKAWA LEVEES"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_surface_vs_vault_versus",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat rightRevealStartFrame={6}
                    eyebrow="SURFACE ILLUSION VS HIDDEN INFRASTRUCTURE"
                    headline="QUIET PARK ABOVE · STORM VAULT BELOW"
                    drawingNumber="CMP 25-01A"
                    tone="lit-drafting"
                    cutoutSrc="media/ep25/cutout_01_concrete_pillar.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "ABOVE GROUND",
                      title: "SOCCER & SKATE PARK",
                      statBadge: "0 m ELEVATION",
                      accent: "brass",
                      body: "Weekend matches play out across green grass with zero sign of heavy machinery below.",
                    }}
                    rightCard={{
                      eyebrow: "22 m UNDERGROUND",
                      title: "248,500 m³ TEMPLE",
                      statBadge: "59 PILLARS",
                      accent: "crimson",
                      body: "Echoing reinforced-concrete cathedral intercepts raging typhoon surges from five rivers.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_typhoon_corridor_map",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="JAPAN PACIFIC TYPHOON CORRIDOR"
                    title="STORM TRACKS FUNNELING INTO KANTO BASIN"
                    center={[136.5, 33.2]}
                    scale={1150}
                    pins={[
                      { name: "OKINAWA", lon: 127.7, lat: 26.2, tag: "TYPHOON ENTRY", labelSide: "left", revealFrame: 4 },
                      { name: "OSAKA BAY", lon: 135.5, lat: 34.7, tag: "KANSAI TRACK", labelSide: "left", revealFrame: 12 },
                      { name: "KASUKABE G-CANS", lon: 139.8, lat: 36.0, tag: "50 m FLOOD TUNNEL", accent: true, labelSide: "right", revealFrame: 20 },
                      { name: "SAPPORO", lon: 141.35, lat: 43.06, tag: "HOKKAIDO TRACK", labelSide: "right", revealFrame: 24 },
                    ]}
                    arcs={[
                      { from: [127.7, 26.2], to: [135.5, 34.7], startFrame: 8, durationFrames: 20 },
                      { from: [135.5, 34.7], to: [139.8, 36.0], startFrame: 18, durationFrames: 22, accent: true },
                    ]}
                  />
                ),
              },
              {
                id: "ch01_jet_turbine_tease_broll",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_17.mp4"
                    imageSrc="media/ep25/broll_17_poster.jpg"
                    fieldStamp="JET-ENGINE DRAINAGE STATION • 4 × 14,000 hp GAS TURBINES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="OFF-GRID PROPULSION"
                      value="200 TONS/SEC"
                      sublabel="4 AIRCRAFT CORES CLEAR TYPHOON SURGES"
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

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: The Dish-Shaped Alluvial Flood Trap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_floodplain_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_05.mp4"
                    imageSrc="media/ep25/broll_05_poster.jpg"
                    fieldStamp="FLAT ALLUVIAL FLOODPLAIN • RINGED BY HIGH EMBANKMENTS"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={560}
                      y={310}
                      width={560}
                      height={260}
                      label="GENTLE RIVER GRADIENT TRAPS RAIN"
                      color={V10_COLORS.crimsonPillBg}
                      startFrame={6}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_dish_trap_compare",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="GEO 25-01B"
                    eyebrow="NAKAGAWA-AYASE TOPOGRAPHY"
                    headline="WHY SMALL RIVERS BACK UP LIKE A SINK"
                    tone="cyanotype"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="OUTER RING" title="HIGH MAIN LEVEES" statBadge="3 MEGA-RIVERS" accent="crimson" width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Tone, Edo, and Arakawa embankments wall the basin on three sides like a ceramic bowl.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_02_pump_impeller.png")}
                      style={{ width: 225, height: 225, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="INNER BASIN" title="FLAT URBAN CHANNELS" statBadge="SLOW DRAIN" accent="brass" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Gentle riverbed slopes stall monsoon runoff, pushing swollen urban streams straight over banks.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_kanto_plain_broll",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_04.mp4"
                    imageSrc="media/ep25/broll_04_poster.jpg"
                    fieldStamp="KANTO METROPOLITAN SPRAWL • ZERO ROOM TO WIDEN RIVERS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SURFACE CONSTRAINT"
                      value="PACKED SUBURBS"
                      sublabel="WIDENING CANALS MEANS BULLDOZING HOMES"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "vertical" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: September 1991 Flood Trigger & 1993 Radical Subterranean Bet (31.8s -> 5 shots <= 6.8s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_typhoon_rain_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_08.mp4"
                    imageSrc="media/ep25/broll_08_poster.jpg"
                    fieldStamp="SEPTEMBER 1991 TYPHOON DELUGE • SAITAMA BASIN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1991 DISASTER"
                      value="30,000 HOMES"
                      sublabel="100 km² SWAMPED INSIDE THE DISH"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_1991_impact_bars",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 25-01A"
                    eyebrow="SEPTEMBER 1991 FLOOD FOOTPRINT"
                    headline="100 km² UNDERWATER IN ONE TYPHOON"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="1991 NAKAGAWA-AYASE BASIN FLOOD SCALE"
                      subtitle="THE TURNING POINT THAT LAUNCHED G-CANS IN 1993"
                      rows={[
                        { label: "SUBURBAN AREA SWAMPED", value: 100, displayValue: "100 km²", tone: "crimson" },
                        { label: "HOMES FLOODED (×1,000)", value: 30, displayValue: "30,000 HOMES", tone: "crimson" },
                        { label: "CONSTRUCTION SPAN", value: 13, displayValue: "1993–2006", tone: "brass" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_kanto_corridor_broll",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_07.mp4"
                    imageSrc="media/ep25/broll_07_poster.jpg"
                    fieldStamp="KANTO BASIN RIVERS • 1993 SUBTERRANEAN BYPASS MANDATE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1993 BREAKTHROUGH"
                      value="50 m DEEP"
                      sublabel="CARVE A SECOND RIVER UNDER SAITAMA"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_flood_footprint_bars",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 25-01B"
                    eyebrow="VERIFIED MLIT EDOGAWA RIVER OFFICE SPECS"
                    headline="G-CANS CORE ARCHITECTURE DIMENSIONS"
                    tone="lit-drafting"
                  >
                    <BlueprintBarChart
                      title="G-CANS SUBTERRANEAN INFRASTRUCTURE SCALE"
                      subtitle="METROPOLITAN AREA OUTER UNDERGROUND DISCHARGE CHANNEL"
                      rows={[
                        { label: "MAIN TUNNEL DEPTH", value: 50, displayValue: "50 m DEEP", tone: "cyan" },
                        { label: "INFLOW SHAFT DEPTH", value: 70, displayValue: "70 m SHAFTS", tone: "brass" },
                        { label: "TEMPLE VAULT LENGTH", value: 177, displayValue: "177 m LONG", tone: "brass" },
                        { label: "PEAK PUMP DISCHARGE", value: 200, displayValue: "200 t/s", tone: "crimson" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_depth_splitflap",
                startFrame: g3[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SPEC 25-01C"
                    eyebrow="1993–2006 SUBTERRANEAN BET"
                    headline="6.3 km OF FLOOD HIGHWAY UNDER SAITAMA"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="TUNNEL DEPTH" fromValue="0 m" toValue="50 m" accent="brass" fontSize={70} width={380} flipFrame={8} />
                      <BlueprintSplitFlap label="BORE LENGTH" fromValue="0 km" toValue="6.3 km" accent="brass" fontSize={70} width={380} flipFrame={16} />
                      <BlueprintSplitFlap label="JET PUMP LIFT" fromValue="0 t/s" toValue="200 t/s" accent="crimson" fontSize={70} width={380} flipFrame={24} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Bridge into Passive River Capture */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_bridge_surface_vs_deep",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="TWO FLOOD-DEFENSE PHILOSOPHIES"
                    headline="WHY TALLER SURFACE WALLS FAIL HERE"
                    drawingNumber="CMP 25-01D"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="SURFACE EXPANSION" title="BULLDOZE SUBURBS" statBadge="BLOCKED" accent="crimson" debunked width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Wider riverbeds require tearing through homes, rail lines, and dense Tokyo commuter roads.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_03_tbm_cutterhead.png")}
                      style={{ width: 225, height: 225, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="G-CANS BYPASS" title="50 m DEEP TUNNEL" statBadge="$2.6B SHIELD" accent="brass" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Drains five overflowing urban waterways underground and pumps storm surges into the Edo River.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_bridge_to_silos",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="FLOW 25-01E"
                    eyebrow="NEXT ENGINEERING CHALLENGE"
                    headline="HOW TO DROP A RIVER 50 m SAFELY"
                    tone="cyanotype"
                  >
                    <BlueprintSpecCard staggerFrames={3} eyebrow="STEP 1" title="5 CONCRETE SILOS" statBadge="70 m DEEP" accent="brass" width={460}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Passive overflow weirs skim rising rivers automatically with zero electric gates to jam.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_01_concrete_pillar.png")}
                      style={{ width: 155, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard staggerFrames={3} eyebrow="THE HAZARD" title="110 km/h IMPACT" statBadge="CAVITATION" accent="crimson" width={460} revealStartFrame={6}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.35 }}>
                        Let water plunge straight down 50 meters and vapor bubbles chew reinforced concrete apart.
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
