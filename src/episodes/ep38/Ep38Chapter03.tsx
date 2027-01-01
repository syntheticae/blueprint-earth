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
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp38Chapter } from "./ep38Data";
import { PleistoceneDeepCreepSim } from "./Ep38Sims";
import { EP38_SPECIMEN_STAGES, renderEp38SpecimenSvg } from "./Ep38Specimen";

const TRANS = 16;

export const Ep38Chapter03: React.FC = () => {
  const ch = getEp38Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions (4+5+5+3+4 = 21 shots; ALL <= 5.2s < 6.10s clip len!)
  // Ch03 live B-roll (<=2x, 0 overlap with Ch02/Ch04): broll_09 (2x), broll_10 (2x), broll_03 (2nd w/ startFromSec=0.8)
  const g0 = buildShotGrid(seqDur[0] ?? 547, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 761, 5);
  const g2 = buildShotGrid(seqDur[2] ?? 738, 4);
  const g3 = buildShotGrid(seqDur[3] ?? 319, 2);
  const g4 = buildShotGrid(seqDur[4] ?? 624, 4);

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
          { file: "audio/sfx/seismic_impact.wav", startFrame: (seqDur[0] ?? 547) + (seqDur[1] ?? 761) + g2[0], durationFrames: 36, volume: 0.14 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 547) + (seqDur[1] ?? 761) + (seqDur[2] ?? 738) + (seqDur[3] ?? 319) + g4[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (18.2s): 4 shots (~4.56s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 547}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_creep_sim",
                startFrame: g0[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="KANSAI GEOTECHNICAL SETTLEMENT TELEMETRY"
                    headline="50-YEAR FORECAST BLOWN BY YEAR SIX"
                    drawingNumber="BPE-38-12"
                    tone="obsidian-lab"
                  >
                    <PleistoceneDeepCreepSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b01_forecast_flap",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GEOTECHNICAL FORECAST ERROR"
                    headline="7.5 m CEILING BROKEN BEFORE OPENING"
                    drawingNumber="BPE-38-12B"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="FORECAST vs ACTUAL"
                        fromValue="7.5 m"
                        toValue="11.5 m"
                        flipFrame={2}
                        accent="crimson"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="4.0 METERS PAST FORECAST"
                        title="CROSSED 11 m BY ITS SIXTH BIRTHDAY"
                        statBadge="+4.0 m MISS"
                        accent="crimson"
                        width={680}
                        revealStartFrame={4}
                      >
                        Soil models predicted 5.7 to 7.5 meters across 50 full years, yet Runway A blew past the upper cap before wide-body jets even arrived in 1994.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b01_specimen_stage1",
                startFrame: g0[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-38"
                    specimenName="KANSAI GEOTECHNICAL ANATOMY"
                    stages={EP38_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.72}
                    renderSpecimenSvg={renderEp38SpecimenSvg}
                  />
                ),
              },

            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (25.4s): 5 shots (~5.07s each < 6.10s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 761}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_mud_riverbed_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_09.mp4"
                    imageSrc="media/ep38/broll_09_poster.jpg"
                    fieldStamp="ANCIENT MARINE CLAY & GRAVEL SEAMS · 400 m DEEP BENEATH OSAKA BAY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BELOW THE SAND PIPES"
                      value="400 m CLAY"
                      sublabel="EARLY BOREHOLES ASSUMED STIFF BEDROCK"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_holocene_vs_pleistocene",
                startFrame: g1[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="OSAKA BAY'S DOUBLE-CLAY GEOLOGY"
                    headline="SHALLOW HOLOCENE vs DEEP PLEISTOCENE"
                    drawingNumber="BPE-38-13"
                    tone="obsidian-lab"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep38/cutout_sand_drain_rig.png"
                    leftCard={{
                      eyebrow: "TOP 20 m · HOLOCENE",
                      title: "SQUEEZED BY 1M DRAINS",
                      statBadge: "5 YRS",
                      accent: "brass",
                      body: "Soft 70%-water alluvial mud compressed rapidly once vertical sand pipes bled pore water.",
                    }}
                    rightCard={{
                      eyebrow: "DEEP 400 m · PLEISTOCENE",
                      title: "UNTOUCHED BY SAND PIPES",
                      statBadge: "DECADES",
                      accent: "crimson",
                      body: "Ancient clay beds 150 m down lay far below the drains and began creeping under mountain fill.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_b02_bay_barges_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_10.mp4"
                    imageSrc="media/ep38/broll_10_poster.jpg"
                    fieldStamp="OSAKA BAY FILL CORRIDOR · 360 MILLION METRIC TONS OF OVERBURDEN"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="MISSED BY 4 m"
                      sublabel="DEEP BEDS NOT RIGID ROCK"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep38/cutout_sand_drain_rig.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_borehole_card",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY EARLY SURVEYS MISSED IT"
                    headline="BOREHOLES STOPPED SHORT OF THE FULL STACK"
                    drawingNumber="BPE-38-13B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="INTERLEAVED GRAVEL SEAMS"
                        title="400 METERS OF ANCIENT MARINE BEDS"
                        statBadge="PLEISTOCENE"
                        accent="brass"
                        width={660}
                        revealStartFrame={4}
                      >
                        Baked under ocean weight for hundreds of thousands of years, those deep Pleistocene beds looked stiff enough to act like bedrock — until 360M tons of fill arrived.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep38/cutout_sand_drain_rig.png")}
                        style={{ width: 520, height: 420, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.6))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b02_stack_flap",
                startFrame: g1[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TOTAL COMPRESSIBLE SEABED DEPTH"
                    headline="420 METERS OF LAYERED BAY SEDIMENT"
                    drawingNumber="BPE-38-13C"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="DEEP CLAY THICKNESS"
                        fromValue="20 m"
                        toValue="400 m"
                        flipFrame={2}
                        accent="crimson"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="HIDDEN BELOW THE DRAINS"
                        title="20× THICKER THAN THE TOP MUD LAYER"
                        statBadge="400 m DEEP"
                        accent="crimson"
                        width={680}
                        revealStartFrame={4}
                      >
                        Sand drains stopped at 20 meters, leaving 400 meters of deep Pleistocene marine clay interleaved with thin gravel drainage seams completely untouched.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (24.6s): 5 shots (~4.92s each < 6.10s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 738}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03_preconsolidation_card",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GEOTECHNICAL MEMORY THRESHOLD"
                    headline="CROSSING PRECONSOLIDATION PRESSURE"
                    drawingNumber="BPE-38-14"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="ISLAND 1 DEADWEIGHT"
                        fromValue="180M m³"
                        toValue="360M t"
                        flipFrame={2}
                        accent="brass"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="THE SPONGE EFFECT AT 150 m DEPTH"
                        title="CLAY PLATELETS RE-STACK PERMANENTLY"
                        statBadge="OVER LIMIT"
                        accent="crimson"
                        width={680}
                        revealStartFrame={6}
                      >
                        Every clay remembers its heaviest historic load. Once 360 million metric tons pushed past that threshold, deep clay crystals collapsed and wept water into gravel seams.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b03_mud_stagger",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_09.mp4"
                    imageSrc="media/ep38/broll_09_poster.jpg"
                    fieldStamp="CLAY PORE DRAINAGE · MICROSCOPIC WATER WEEPING INTO GRAVEL SEAMS"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="150 m BENEATH SEAFLOOR"
                      value="PERMANENT CREEP"
                      sublabel="ANCIENT CLAY STRATA COMPRESSING SLOWLY"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03_sponge_versus",
                startFrame: g2[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="ELASTIC REBOUND vs PERMANENT COLLAPSE"
                    headline="UNDER LIMIT vs PAST PRECONSOLIDATION"
                    drawingNumber="BPE-38-14B"
                    tone="obsidian-lab"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep38/cutout_sand_drain_rig.png"
                    leftCard={{
                      eyebrow: "LIGHT SPONGE SQUEEZE",
                      title: "ELASTIC REBOUND",
                      statBadge: "SPRINGS BACK",
                      accent: "brass",
                      body: "Below historic maximum load, clay structure stays intact and compresses only by millimeters.",
                    }}
                    rightCard={{
                      eyebrow: "360M TON OVERBURDEN",
                      title: "CRYSTAL CARD-HOUSE COLLAPSE",
                      statBadge: "PERMANENT",
                      accent: "crimson",
                      body: "Past preconsolidation stress, platelets flatten and weep trapped water out for decades.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_b03_creep_curve_zoom",
                startFrame: g2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DEEP PLEISTOCENE DRAINAGE CURVE"
                    headline="WHY ISLAND 1 KEPT SINKING FOR DECADES"
                    drawingNumber="BPE-38-15"
                    tone="obsidian-lab"
                  >
                    <PleistoceneDeepCreepSim />
                  </BlueprintMechanismBeat>
                ),
              },

            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (10.6s): 3 shots (~3.54s each; zero extra plate_01!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 319}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_island2_bars",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PHASE 2 EXPANSION · DEEPER BAY CLAY"
                    headline="ISLAND TWO HAS ALREADY DROPPED 17.5 m"
                    drawingNumber="BPE-38-16"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "94%", gap: 36 }}>
                      <BlueprintBarChart
                        title="ISLAND ONE vs ISLAND TWO TOTAL SETTLEMENT"
                        subtitle="CUMULATIVE VERTICAL DROP MEASURED BY KANSAI AIRPORTS (METERS)"
                        maxValue={20}
                        width={900}
                        height={460}
                        rows={[
                          { label: "ISLAND 1 FORECAST (1987)", value: 7.5, displayValue: "7.5 m", tone: "cyan" },
                          { label: "ISLAND 1 ACTUAL (1994 OPEN)", value: 11.5, displayValue: "11.5 m", tone: "brass" },
                          { label: "ISLAND 2 ACTUAL (2007 OPEN)", value: 17.5, displayValue: "17.5 m", tone: "crimson" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, width: 460 }}>
                        <Img
                          src={staticFile("media/ep38/cutout_jack_column.png")}
                          style={{ width: 400, height: 340, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.65))" }}
                        />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 18, fontWeight: 700, color: V10_COLORS.brass, textAlign: "center" }}>
                          NEARLY A 6-STORY DROP ON ISLAND 2
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b04_bay_stagger",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_10.mp4"
                    imageSrc="media/ep38/broll_10_poster.jpg"
                    fieldStamp="ISLAND TWO (2007) · 545 HECTARES IN 19.5 m WATER DEPTH"
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="ISLAND TWO (2007)"
                      value="-17.5 METERS"
                      sublabel="HEAVIER FILL OVER THICKER DEEP BAY CLAY"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },

            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (20.8s): 4 shots (~5.20s each < 6.10s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 624}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05_even_vs_uneven",
                startFrame: g4[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE REAL STRUCTURAL KILLER"
                    headline="EVEN DROP vs DIFFERENTIAL TILT"
                    drawingNumber="BPE-38-17"
                    tone="obsidian-lab"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep38/cutout_jack_column.png"
                    leftCard={{
                      eyebrow: "UNIFORM ELEVATOR DROP",
                      title: "MANAGEABLE SEAWALL PROBLEM",
                      statBadge: "FLAT PLANE",
                      accent: "brass",
                      body: "If an entire island sinks evenly straight down, steel trusses stay unstressed and crews raise walls.",
                    }}
                    rightCard={{
                      eyebrow: "DIFFERENTIAL CENTER SAG",
                      title: "1.7 km ROOF SNAPS IN HALF",
                      statBadge: "FATAL TILT",
                      accent: "crimson",
                      body: "Thick central fill drops faster than outer edges, bending rigid steel frames past yield.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_b05_apron_stagger",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_03.mp4"
                    imageSrc="media/ep38/broll_03_poster.jpg"
                    fieldStamp="JANUARY 17, 1995 · MAGNITUDE 6.9 EARTHQUAKE 20 km AWAY"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="4 MONTHS AFTER OPENING"
                      value="M6.9 QUAKE"
                      sublabel="WAS THIS WET MUD ISLAND A FATAL TRAP?"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b05_jack_tease",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · INSIDE THE BASEMENT"
                    headline="HOW 900 JACKS BEAT BOTH SAG AND QUAKES"
                    drawingNumber="BPE-38-18"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="DOUBLE ENGINEERING TEST"
                        title="ADJUSTABLE PIERS + SEISMIC CUSHION"
                        statBadge="900 COLUMNS"
                        accent="brass"
                        width={660}
                        revealStartFrame={6}
                      >
                        Renzo Piano's 1.7-kilometer curved steel terminal had to stay dead flat over unevenly sinking mud — and survive one of Japan's deadliest modern earthquakes.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep38/cutout_jack_column.png")}
                        style={{ width: 460, height: 420, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.62))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_quake_flap",
                startFrame: g4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OPEN LOOP · JANUARY 17, 1995"
                    headline="A VIOLENT EARTHQUAKE STRUCK NEXT DOOR"
                    drawingNumber="BPE-38-18B"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="EPICENTER DISTANCE"
                        fromValue="M6.9"
                        toValue="20 km"
                        flipFrame={2}
                        accent="crimson"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="ULTIMATE FIELD PROOF"
                        title="DEATH TRAP OR SHOCK ABSORBER?"
                        statBadge="4 MONTHS IN"
                        accent="crimson"
                        width={680}
                        revealStartFrame={4}
                      >
                        Just four months after opening day, the Kobe Earthquake shook Osaka Bay — testing both the soft mud foundation and the 900 jacked basement piers.
                      </BlueprintSpecCard>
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
