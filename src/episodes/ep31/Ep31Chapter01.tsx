import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  TelemetryCountdownHook,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintBarChart,
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp31Chapter } from "./ep31Data";
import { AzimuthThrusterCad3D, TensionLegPlatformCad3D } from "./Ep31Cad3D";
import { TensionLegBuoyancySim } from "./Ep31Sims";

const TRANS = 16;

export const Ep31Chapter01: React.FC = () => {
  const ch = getEp31Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 5+4+3+3+4 = 19 shots (all <= 5.8s, >= 7 cuts in 0-30s, 6 first-use B-roll: 01,02,03,04,13,14)
  const g0 = buildShotGrid(seqDur[0], 5);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 4);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/blueprint_unfold.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: TelemetryCountdownHook Daylight Cold Open (Rotated Archetype) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_telemetry_open",
                startFrame: g0[0],
                render: () => (
                  <TelemetryCountdownHook
                    videoSrc="media/ep31/broll_01_offshore_tlp_sea.mp4"
                    imageSrc="media/ep31/broll_01_offshore_tlp_sea_poster.jpg"
                    startValue={0}
                    targetValue={60000}
                    unit="t"
                    label="FLOATING STEEL PLATFORM OVER DEEP GULF"
                    subline="ZERO RIGID STILTS • < 3 cm VERTICAL HEAVE IN STORMS"
                    thresholdBadge="GULF OF MEXICO · TLP"
                    accent={V10_COLORS.brass}
                  />
                ),
              },
              {
                id: "ch01_tlp_aerial_plate",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep31/plate_01_tlp_gulf.jpg"
                    fieldStamp="GULF OF MEXICO · 60,000 t TENSION-LEG PLATFORM"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="VERTICAL DECK HEAVE"
                      value="< 3 cm"
                      sublabel="EVEN AS STORM SWELLS SLAM COLUMNS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_storm_waves_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_04_storm_waves_wall.mp4"
                    imageSrc="media/ep31/broll_04_storm_waves_wall_poster.jpg"
                    fieldStamp="OPEN OCEAN SQUALLS · CONTINUOUS WAVE IMPACT"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="60,000 t FLOATING"
                      sublabel="NO SOLID LEGS BELOW HULL"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep31/cutout_tlp_hull.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_tension_preview_sim",
                startFrame: g0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DEEPWATER PARADOX"
                    headline="FLOATING HULL LOCKED WITHIN 3 cm"
                    drawingNumber="BPE-31-01"
                  >
                    <TensionLegBuoyancySim mode="tension_legs" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_cad_hull_tease",
                startFrame: g0[4],
                render: () => <TensionLegPlatformCad3D focus="hull" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: 1,500 m TLP Depth Scale & Gulf/North Sea Geography */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_open_ocean_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_02_open_ocean_swells.mp4"
                    imageSrc="media/ep31/broll_02_open_ocean_swells_poster.jpg"
                    fieldStamp="DEEPWATER CORRIDOR · 1,500 m TO 3,000 m ABYSS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WATER DEPTH BELOW DECK"
                      value="1,500 m"
                      sublabel="4× EMPIRE STATE BUILDINGS DEEP"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_depth_barchart",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DEEPWATER ENGINEERING SCALE"
                    headline="FROM FIXED STEEL TO 3,000 m OPEN OCEAN"
                    drawingNumber="BPE-31-02"
                  >
                    <BlueprintBarChart
                      title="OFFSHORE WATER DEPTH REGIMES (METERS)"
                      width={1480}
                      height={560}
                      rows={[
                        { label: "EMPIRE STATE BLDG", value: 381, displayValue: "381 m", tone: "cyan" },
                        { label: "BULLWINKLE FIXED MAX", value: 412, displayValue: "412 m", tone: "cyan" },
                        { label: "URSA / BIG FOOT TLP", value: 1580, displayValue: "1,580 m", tone: "brass" },
                        { label: "DP3 ULTRA-DEEP DRILLSHIP", value: 3000, displayValue: "3,000 m", tone: "crimson" },
                      ]}
                      maxValue={3200}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_map_gulf_northsea",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GLOBAL DEEPWATER BASINS"
                    headline="NORTH SEA PIONEERS TO GULF GIANTS"
                    drawingNumber="BPE-31-03"
                  >
                    <BlueprintMapCanvas
                      center={[-44, 42]}
                      scale={340}
                      pins={[
                        {
                          name: "GULF OF MEXICO · 1,580–3,000 m",
                          lon: -89.2,
                          lat: 27.6,
                          tag: "URSA · BIG FOOT · DP3",
                          accent: true,
                        },
                        {
                          name: "HUTTON NORTH SEA · 1984",
                          lon: 1.4,
                          lat: 61.07,
                          tag: "FIRST TLP · 148 m",
                          accent: true,
                        },
                      ]}
                      arcs={[
                        {
                          from: [1.4, 61.07],
                          to: [-89.2, 27.6],
                          label: "TENSION-LEG EVOLUTION",
                          accent: true,
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_cargo_hull_broll",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_03_cargo_hull_ocean.mp4"
                    imageSrc="media/ep31/broll_03_cargo_hull_ocean_poster.jpg"
                    fieldStamp="FREE-FLOATING HULLS HEAVE WITH EVERY SWELL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NORMAL SHIP MOTION"
                      value="±10 m HEAVE"
                      sublabel="FATAL TO RIGID STEEL WELL PIPES"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 03: Live Steel Oil Riser Stakes */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_vessel_calm_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_13_offshore_vessel_calm.mp4"
                    imageSrc="media/ep31/broll_13_offshore_vessel_calm_poster.jpg"
                    fieldStamp="SURFACE TO SEABED · CONTINUOUS HIGH-PRESSURE PIPE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="LIVE STEEL RISERS"
                      sublabel="PRESSURIZED WELLHEAD LINK"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep31/cutout_flex_joint.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_specs_splitflap",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OFFSHORE CONSTRAINT MATRIX"
                    headline="60,000 TONS PINNED OVER OPEN ABYSS"
                    drawingNumber="BPE-31-05"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 44, padding: "18px 36px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep31/cutout_tlp_hull.png")} style={{ width: 250, height: 250, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            DEEPWATER FLOATING CITY // GULF OF MEXICO
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05, marginBottom: 10 }}>
                            NO SOLID COLUMNS CAN REACH 1,500–3,000 m
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: "#E2E8F0", lineHeight: 1.35 }}>
                            Rigid jackets buckle past 500 m, while free-floating ships shred vertical steel well risers in heavy swells.
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
                        <BlueprintSplitFlap label="PLATFORM MASS" fromValue="00,000 t" toValue="60,000 t" accent="brass" flipFrame={4} width={440} fontSize={56} />
                        <BlueprintSplitFlap label="TLP HEAVE" fromValue="10.0 m" toValue="< 3 cm" accent="brass" flipFrame={8} width={440} fontSize={56} />
                        <BlueprintSplitFlap label="MAX OCEAN DEPTH" fromValue="412 m" toValue="3,000 m" accent="crimson" flipFrame={12} width={440} fontSize={56} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_harbor_cranes_broll",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_14_harbor_cranes_wide.mp4"
                    imageSrc="media/ep31/broll_14_harbor_cranes_wide_poster.jpg"
                    fieldStamp="COASTAL MARINE INFRASTRUCTURE · SHALLOW WATER LIMITS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FIXED-LEG CEILING"
                      value="~500 m"
                      sublabel="BEYOND THIS, COLUMNS SELF-BUCKLE"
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

        {/* BEAT 04: Naive Fixed Stilts vs Deepwater Physics */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_versus_stilts",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHY OLD RULES BREAK"
                    headline="FIXED STEEL STILTS vs PULL-DOWN TENSION"
                    drawingNumber="BPE-31-06"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "NAIVE SEABED STILTS",
                      title: "COMPRESSION BUCKLING",
                      statBadge: "FAILS > 500 m",
                      debunked: true,
                      accent: "crimson",
                      body: "Tall hollow columns bow sideways and crush their own lower cross-braces under dead steel tonnage.",
                    }}
                    rightCard={{
                      eyebrow: "DEEPWATER FLIP",
                      title: "TENSION + THRUST",
                      statBadge: "UP TO 3,000 m",
                      accent: "brass",
                      body: "Pull buoyant hulls down on stretched pipes to 1,580 m, then switch to 360° DP3 thrusters at 3,000 m.",
                    }}
                    cutoutSrc="media/ep31/cutout_tlp_hull.png"
                    cutoutWidth={330}
                    cutoutHeight={300}
                  />
                ),
              },
              {
                id: "ch01_riser_slack_sim",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LIVE WELL RISER STAKES"
                    headline="VERTICAL BOBBING SNAPS LIVE OIL PIPES"
                    drawingNumber="BPE-31-04"
                  >
                    <TensionLegBuoyancySim mode="slack_chain" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_dp_plate_preview",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep31/plate_03_dp_drillship.jpg"
                    fieldStamp="STEP 2: 3,000 m · DYNAMIC POSITIONING DRILLSHIP"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STEP 2: 3,000 m"
                      value="ZERO ANCHORS"
                      sublabel="ACOUSTIC PINGS + 8 AZIMUTH THRUSTERS"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Two-Stage Roadmap Bridge Into Chapter 02 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_roadmap_versus",
                startFrame: g4[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="TWO-REGIME DEEPWATER PLAYBOOK"
                    headline="TENSION LEGS (1.5 km) + DP3 THRUST (3 km)"
                    drawingNumber="BPE-31-07"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "REGIME 1 · 1,200–1,580 m",
                      title: "16× TENSION TENDONS",
                      statBadge: "< 3 cm HEAVE",
                      accent: "brass",
                      body: "Excess hull buoyancy stretches hollow steel pipes into suction piles like a submerged beach ball.",
                    }}
                    rightCard={{
                      eyebrow: "REGIME 2 · 3,000 m",
                      title: "DP3 ACTIVE THRUST",
                      statBadge: "±1.5 m HOLD",
                      accent: "brass",
                      body: "Eight 360° thrusters guided by 4-second seabed sound pings hover over a 0.5 m wellhead.",
                    }}
                    cutoutSrc="media/ep31/cutout_azimuth_thruster.png"
                    cutoutWidth={320}
                    cutoutHeight={300}
                    connectorLabel="→"
                  />
                ),
              },
              {
                id: "ch01_bridge_splitflap",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT: CHAPTER 02 // BUCKLING WALL"
                    headline="WHY RIGID STEEL TOWERS COLLAPSE AT DEPTH"
                    drawingNumber="BPE-31-08"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 44, padding: "18px 36px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep31/cutout_azimuth_thruster.png")} style={{ width: 220, height: 220, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            EULER BUCKLING &amp; SLACK-CHAIN FAILURE
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05 }}>
                            FIRST, WATCH WHAT HAPPENS WHEN YOU BUILD LEGS TOO TALL
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
                        <BlueprintSplitFlap label="BULLWINKLE" fromValue="000 m" toValue="412 m" accent="brass" flipFrame={4} width={440} fontSize={56} />
                        <BlueprintSplitFlap label="STEEL USED" fromValue="00,000 t" toValue="77,000 t" accent="crimson" flipFrame={8} width={440} fontSize={56} />
                        <BlueprintSplitFlap label="TARGET WELL" fromValue="412 m" toValue="3,000 m" accent="crimson" flipFrame={12} width={440} fontSize={56} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_bridge_tlp_sim",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE DEEPWATER EQUATION"
                    headline="BUOYANCY REPLACES COMPRESSION STEEL"
                    drawingNumber="BPE-31-08B"
                  >
                    <TensionLegBuoyancySim mode="tension_legs" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_bridge_thruster_cad",
                startFrame: g4[3],
                render: () => <AzimuthThrusterCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
