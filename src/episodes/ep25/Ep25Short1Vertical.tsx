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
import { GCansTempleVaultCad3D } from "./Ep25Cad3D";
import { SurgeBuoyancyTankSim } from "./Ep25Sims";

const TRANS = 10;

export const Ep25Short1Vertical: React.FC = () => {
  const short = getEp25Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 3+6+6+5+2 = 22 shots (~1.9..3.3s each, strictly <= 3.6s, 0 adjacent vertical B-roll repeats!)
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
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          {
            file: "audio/sfx/metal_clank.wav",
            startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]),
            durationFrames: 30,
            volume: 0.13,
          },
          {
            file: "audio/sfx/caliper_click.wav",
            startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[0]),
            durationFrames: 30,
            volume: 0.12,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (hook): Beneath Your Cleats, Tokyo's 177 m Vault Almost Floats */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep25/broll_v01.mp4"
                    imageSrc="media/ep25/broll_v01_poster.jpg"
                    eyebrow="FLOATING CATHEDRAL PARADOX"
                    headline="IT TRIES TO FLOAT"
                    forceLabel=""
                    targetX={540}
                    targetY={920}
                    counterFrom="0 t"
                    counterTo="250K t"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={86} y={135} width={286} height={240} rx={12} fill="rgba(217,30,54,0.34)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={229} y={245} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          ~250,000 t
                        </text>
                        <text x={229} y={295} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          UPLIFT PUSH
                        </text>

                        <line x1={410} y1={115} x2={410} y2={395} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />

                        <rect x={448} y={135} width={286} height={240} rx={12} fill="rgba(20,86,166,0.78)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={591} y={245} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.brass}>
                          59 PILLARS
                        </text>
                        <text x={591} y={295} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          29,500 t ANCHOR
                        </text>

                        <text x={410} y={465} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                          BURIED SUBMARINE PHYSICS
                        </text>
                        <text x={410} y={508} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={21} fontWeight={700} fill="#FFFFFF">
                          177 m × 78 m × 18 m VAULT
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_tunnel_broll_v",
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
                      eyebrow="22 m UNDER PARK"
                      value="177 METERS"
                      sublabel="EMPTY CONCRETE HALL BELOW SOCCER TURF"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={58}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_guess_vs_truth_v",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="GRAVITY FLIPPED UPSIDE DOWN"
                    headline="59 PILLARS AREN'T JUST ROOF PROPS"
                    drawingNumber="S1-01"
                    tone="lit-drafting"
                    cutoutSrc="media/ep25/cutout_01_concrete_pillar.png"
                    connectorLabel="VS"
                    vertical
                    leftCard={{
                      eyebrow: "FIRST GUESS",
                      title: "HOLD GRASS UP",
                      statBadge: "HALF RIGHT",
                      accent: "crimson",
                      debunked: true,
                      body: "Visitors assume pillars only hold the soccer field above.",
                    }}
                    rightCard={{
                      eyebrow: "BIGGER FORCE",
                      title: "PIN VAULT DOWN",
                      statBadge: "BALLAST",
                      accent: "brass",
                      body: "500-ton columns anchor an empty tank against wet clay.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (a): Climb Down Beneath Kasukabe Soccer Field -> 59 Colossal Pillars */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_cathedral_plate_v",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep25/plate_01_gcans_cathedral.jpg"
                    fieldStamp="59 CONCRETE PILLARS · 18 m TALL"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_b2_water_hammer_sim_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S1-A"
                    eyebrow="PRESSURE-ADJUSTING TANK"
                    headline="BURIED FLOOD CATHEDRAL"
                    tone="cyanotype"
                    vertical
                  >
                    <SurgeBuoyancyTankSim mode="water_hammer" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_river_bridge_broll_v",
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
                      eyebrow="KASUKABE SAITAMA"
                      value="59 PILLARS"
                      sublabel="EACH COLUMN WEIGHS 500 METRIC TONS"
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
                id: "s1_b2_pillar_dimensions_v",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    drawingNumber="S1-02"
                    eyebrow="COLUMN ARCHITECTURE"
                    headline="MONOLITHIC CONCRETE SCALE"
                    tone="lit-drafting"
                    vertical
                  >
                    <BlueprintSpecCard eyebrow="SINGLE COLUMN" title="7 m × 2 m × 18 m" statBadge="500 t EACH" accent="brass" width={720}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.32 }}>
                        Poured reinforced concrete shafts span floor slab to ceiling girder.
                      </div>
                    </BlueprintSpecCard>
                    <Img
                      src={staticFile("media/ep25/cutout_01_concrete_pillar.png")}
                      style={{ width: 130, height: 180, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                    />
                    <BlueprintSpecCard eyebrow="DRY 95% OF YEAR" title="248,500 m³ AIR" statBadge="HOLLOW BOX" accent="crimson" width={720} revealStartFrame={8}>
                      <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, lineHeight: 1.32 }}>
                        Between typhoons, the cavernous chamber sits completely empty.
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b2_rain_street_broll_v",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_v05.mp4"
                    imageSrc="media/ep25/broll_v05_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="SATURATED BASIN"
                      value="HIGH WATER TABLE"
                      sublabel="WET CLAY SURROUNDS THE ENTIRE VAULT"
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
                id: "s1_b2_vault_cad3d_v",
                startFrame: g1[5],
                cutAccent: "punch",
                render: () => (
                  <GCansTempleVaultCad3D
                    vertical
                    eyebrow="3D CUTAWAY"
                    title="59-PILLAR SURGE VAULT"
                    drawingNumber="CAD S1-01"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (b): Sealed Submarine Hull Submerged Below Tokyo's Water Table */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_canal_broll_v",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_v02.mp4"
                    imageSrc="media/ep25/broll_v02_poster.jpg"
                    fieldStamp="SAITAMA SHALLOW WATER TABLE"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_b3_buoyancy_sim_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S1-B"
                    eyebrow="ARCHIMEDES UPLIFT"
                    headline="SUBMARINE IN WET CLAY"
                    tone="deep-lab"
                    vertical
                  >
                    <SurgeBuoyancyTankSim mode="buoyancy_ballast" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_submarine_versus_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="HYDROSTATIC UPLIFT"
                    headline="EMPTY TANK VS GROUNDWATER"
                    drawingNumber="S1-03"
                    tone="cyanotype"
                    cutoutSrc="media/ep25/cutout_01_concrete_pillar.png"
                    connectorLabel="VS"
                    vertical
                    leftCard={{
                      eyebrow: "WET EARTH BELOW",
                      title: "~250,000 t LIFT",
                      statBadge: "PUSHES UP",
                      accent: "crimson",
                      body: "Groundwater shoves hollow subterranean rooms skyward.",
                    }}
                    rightCard={{
                      eyebrow: "CONCRETE BALLAST",
                      title: "29,500 t PILLARS",
                      statBadge: "PINS DOWN",
                      accent: "brass",
                      body: "Columns plus roof slab and park sand defeat buoyancy.",
                    }}
                  />
                ),
              },
              {
                id: "s1_b3_tunnel_stagger_v",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_v03.mp4"
                    imageSrc="media/ep25/broll_v03_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.6}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="EMPTY VOLUME"
                      value="248,500 m³"
                      sublabel="DISPLACES NEARLY 250,000 TONS OF WATER"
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
                id: "s1_b3_uplift_splitflap_v",
                startFrame: g2[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="S1-04"
                    eyebrow="BUOYANT UPWARD THRUST"
                    headline="WET CLAY SHOVES SKYWARD"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="UPLIFT FORCE" fromValue="0 t" toValue="~250K t" accent="crimson" fontSize={74} width={620} flipFrame={6} />
                      <Img
                        src={staticFile("media/ep25/cutout_01_concrete_pillar.png")}
                        style={{ width: 140, height: 220, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <BlueprintSplitFlap label="EMPTY TANK" fromValue="0%" toValue="95% DRY" accent="brass" fontSize={72} width={620} flipFrame={14} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_river_stagger_v",
                startFrame: g2[5],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_v01.mp4"
                    imageSrc="media/ep25/broll_v01_poster.jpg"
                    fieldStamp="UNANCHORED SLABS CRACK & POP"
                    loopVideo={false}
                    startFromSec={1.6}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "vertical" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (c): 250,000 t Uplift Would Crack Slab & Pop Vault Through Park */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_bridge_stagger_v",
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
                      eyebrow="NO BALLAST = FAILURE"
                      value="SLAB BUCKLES"
                      sublabel="VAULT POPS RIGHT THROUGH SOCCER TURF"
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
                id: "s1_b4_buoyancy_sim2_v",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM S1-C"
                    eyebrow="DEAD-WEIGHT COUNTERFORCE"
                    headline="ANCHORING THE BASE SLAB"
                    tone="lit-drafting"
                    vertical
                  >
                    <SurgeBuoyancyTankSim mode="buoyancy_ballast" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_ballast_versus_v",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    drawingNumber="S1-05"
                    eyebrow="COMBINED DEAD WEIGHT"
                    headline="HOW ENGINEERS LOCK IT DOWN"
                    tone="cyanotype"
                    cutoutSrc="media/ep25/cutout_01_concrete_pillar.png"
                    connectorLabel="+"
                    vertical
                    leftCard={{
                      eyebrow: "59 COLUMNS",
                      title: "500 t APIECE",
                      statBadge: "29,500 t",
                      accent: "brass",
                      body: "Giant rectangular pillars tie ceiling load into the floor.",
                    }}
                    rightCard={{
                      eyebrow: "ROOF & SOIL",
                      title: "BEAMS + SAND",
                      statBadge: "LOCKED",
                      accent: "crimson",
                      body: "Compacted overburden and concrete beams finish the anchor.",
                    }}
                  />
                ),
              },
              {
                id: "s1_b4_rain_stagger_v",
                startFrame: g3[3],
                cutAccent: "punch",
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
                      eyebrow="CONCRETE BALLAST"
                      value="29,500 TONS"
                      sublabel="59 PILLARS × 500 METRIC TONS EACH"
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
                id: "s1_b4_pillar_math_v",
                startFrame: g3[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="S1-06"
                    eyebrow="ANCHOR MASS EQUATION"
                    headline="59 × 500 t = 29,500 t"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, width: "100%", height: "100%" }}>
                      <BlueprintSplitFlap label="PILLARS" fromValue="0" toValue="59 × 500 t" accent="brass" fontSize={68} width={640} flipFrame={6} />
                      <Img
                        src={staticFile("media/ep25/cutout_01_concrete_pillar.png")}
                        style={{ width: 140, height: 220, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <BlueprintSplitFlap label="ANCHOR MASS" fromValue="0 t" toValue="29,500 t" accent="crimson" fontSize={72} width={640} flipFrame={14} />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (loop): Seamless Loop Back Into 177 m Floating Vault Hook */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_cad_loop_v",
                startFrame: g4[0],
                render: () => (
                  <GCansTempleVaultCad3D
                    vertical
                    eyebrow="BURIED ANCHOR BALLAST"
                    title="PINS THE TEMPLE DOWN"
                    drawingNumber="CAD S1 // LOOP"
                  />
                ),
              },
              {
                id: "s1_b5_canal_loop_v",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep25/broll_v02.mp4"
                    imageSrc="media/ep25/broll_v02_poster.jpg"
                    fieldStamp="59 PILLARS · 29,500 t BALLAST"
                    loopVideo={false}
                    startFromSec={1.6}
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
