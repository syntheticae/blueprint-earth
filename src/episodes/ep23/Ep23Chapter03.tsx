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
import { PrimarySourceProofCard } from "../../components/v9";
import {
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollFloatingChart,
  BrollKineticStatPill,
  BrollMarkerHighlight,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { getEp23Chapter } from "./ep23Data";
import { AerobicVsAnaerobicDecaySim } from "./Ep23Sims";
import { EP23_SPECIMEN_STAGES, renderEp23SpecimenSvg } from "./Ep23Specimen";

const TRANS = 16;

export const Ep23Chapter03: React.FC = () => {
  const ch = getEp23Chapter("ch03");
  // Split Beat 3 (cnr_lab_twist, 26.10s) into 3A + 3B -> 5 Sequences = 4 crisp zero-blur transitions!
  const b2HalfA = Math.round(ch.beats[2].durationFrames * 0.5);
  const splitBeats = [
    ch.beats[0],
    ch.beats[1],
    { ...ch.beats[2], id: "b03a_cnr_lab", durationFrames: b2HalfA },
    { ...ch.beats[2], id: "b03b_cnr_lab", durationFrames: ch.beats[2].durationFrames - b2HalfA },
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [18.93, 22.93, 26.10, 22.07]s -> 14 shots (3+4+4+3): 6 live B-roll (42.9%), 1 static plate, 7 World 1!
  // Every 2nd-use clip passes startFromSec={1.8} and stays exact 120f = 4.00s (1.8 + 4.0 = 5.8s <= 6.3s)!
  const g0BrollEnd = 168; // exact 5.60s (<= 5.8s cap for 1st-use broll_09)
  const g0Shot2 = g0BrollEnd + Math.round(Math.max(120, seqDur[0] - g0BrollEnd) / 2); // ~6.9s each (< 7.0s!)

  // Beat 02: Shot 0 (0..120 = 4.00s broll_13), Shot 1 (120..240 = 4.00s broll_14), Shots 2 & 3 split remainder
  const g1Shot3 = 240 + Math.round(Math.max(120, seqDur[1] - 240) / 2);

  // Beat 04: Shot 0 (0..120 = 4.00s broll_01), Shots 1 & 2 split remainder
  const g4Shot2 = 120 + Math.round(Math.max(120, seqDur[4] - 120) / 2);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: g0BrollEnd, durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + 240, durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/switch.wav", startFrame: seqDur[0] + seqDur[1] + 120, durationFrames: 32, volume: 0.12 },
          { file: "audio/sfx/micro_pop.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + 120, durationFrames: 28, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Debunking the Famous Petrified-Into-Stone Myth (3 Shots, ALL < 7.0s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_weathered_pilings_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_09.mp4"
                    imageSrc="media/ep23/broll_09_poster.jpg"
                    fieldStamp="CANAL PILINGS • THE PETRIFIED WOOD MYTH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FAMOUS VENICE LEGEND"
                      value="NOT STONE"
                      sublabel="MINERALS NEVER PETRIFIED THESE LOGS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={112}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_petrification_versus",
                startFrame: 168,
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="TOUR GUIDE MYTH VS CORE LAB DATA"
                    headline="PETRIFIED STONE OR WEAKENED WOOD?"
                    drawingNumber="CMP 23-03A"
                    tone="lit-drafting"
                    cutoutSrc="media/ep23/cutout_02_shipworm_wood_specimen.png"
                    connectorLabel="LAB TRUTH"
                    leftCard={{
                      eyebrow: "MYTH: PETRIFIED INTO STONE",
                      title: "ROCK-HARD MINERAL TIMBER",
                      statBadge: "DISPROVED BY LABS",
                      accent: "crimson",
                      debunked: true,
                      body: "Tour lore claims salty lagoon minerals petrified buried logs into solid rock.",
                    }}
                    rightCard={{
                      eyebrow: "CNR 2016: −80 TO −90% DRY STRENGTH",
                      title: "HOLLOW CELLULAR SHELLS",
                      statBadge: "−80 TO −90% DRY",
                      accent: "brass",
                      body: "Slicing open real foundation cores flipped the legend completely upside down.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_specimen_stage2",
                startFrame: g0Shot2,
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-23"
                    specimenName="VENICE LAGOON TIMBER FOUNDATION"
                    stages={EP23_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.66}
                    renderSpecimenSvg={renderEp23SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: The Oxygen Wall (> 6 mg/L Open Canal vs < 0.2 mg/L Sealed Anoxic Mud) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_exposed_posts_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_13.mp4"
                    imageSrc="media/ep23/broll_13_poster.jpg"
                    startFromSec={1.8}
                    fieldStamp="OPEN VENETIAN CANAL • O2 > 6 mg/L"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep23/cutout_02_shipworm_wood_specimen.png"
                      label="SHIPWORMS + FUNGI"
                      sublabel="CHEW OAK POLES TO DUST IN 18–24 MO"
                      position="bottom-right"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_saltwater_oxygen_broll",
                startFrame: 120,
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_14.mp4"
                    imageSrc="media/ep23/broll_14_poster.jpg"
                    startFromSec={1.8}
                    fieldStamp="OXYGENATED SALTWATER • AEROBIC DECAY ZONE"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="DISSOLVED OXYGEN CLIFF"
                      unitLabel="mg/L"
                      position="bottom-left"
                      startFrame={4}
                      durationFrames={90}
                      bars={[
                        { label: "OPEN CANAL WATER", value: 6.5, displayValue: "6.5 mg/L", accent: true },
                        { label: "SEALED LAGOON MUD", value: 0.2, displayValue: "<0.2 mg/L" },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_oxygen_wall_sim",
                startFrame: 240,
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-03A"
                    eyebrow="THE ANOXIC MUD BOUNDARY"
                    headline="OPEN CANAL VS SEALED ANOXIC MUD"
                    tone="deep-lab"
                  >
                    <AerobicVsAnaerobicDecaySim mode="oxygen_wall" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_oxygen_drop_splitflap",
                startFrame: g1Shot3,
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 23-03"
                    eyebrow="BELOW THE CANAL BED"
                    headline="DISSOLVED OXYGEN PLUNGES 97%"
                  >
                    <div style={{ display: "flex", gap: 46, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="DISSOLVED OXYGEN IN ANOXIC MUD"
                        fromValue="6.5 mg/L"
                        toValue="0.2 mg/L"
                        flipFrame={14}
                        accent="crimson"
                        width={580}
                        fontSize={86}
                      />
                      <Img
                        src={staticFile("media/ep23/cutout_02_shipworm_wood_specimen.png")}
                        style={{ width: 290, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: CNR 2016 & Padua/TU Delft 2025 Lab Twist (Split 3A + 3B = 4 Shots Total) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_canal_waterline_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_03.mp4"
                    imageSrc="media/ep23/broll_03_poster.jpg"
                    startFromSec={1.8}
                    fieldStamp="HISTORIC PALAZZO FOUNDATIONS • 500-YEAR CORE TESTS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CNR 2016 · PADUA / TU DELFT 2025"
                      value="1/3 DENSITY"
                      sublabel="ANAEROBIC BACTERIA STILL ATE CELLULOSE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_cnr_primary_source",
                startFrame: 120,
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    sourceName="ITALY CNR (2016) · PADUA / TU DELFT (2025)"
                    dateLabel="HISTORIC VENETIAN FOUNDATION CORE LABS"
                    headline="ANAEROBIC BACTERIA ERODE CELLULOSE"
                    quoteLines={[
                      "Zero oxygen does not mean zero decay. Slow anaerobic erosion",
                      "bacteria chew cellulose walls over 500 years, cutting density",
                      "to 1/3 and reducing dry compressive strength by 80 to 90%.",
                    ]}
                    highlightPhrase="80 to 90%"
                    citation="CNR-IVALSA (2016) · University of Padua & TU Delft Follow-Up Core Studies (2025)"
                    pointerLabel="ZERO O2 ≠ ZERO DECAY"
                    companionStickerSrc="media/ep23/cutout_02_shipworm_wood_specimen.png"
                    theme="blueprint"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_coastal_swell_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_16.mp4"
                    imageSrc="media/ep23/broll_16_poster.jpg"
                    startFromSec={1.8}
                    fieldStamp="TRAPPED LAGOON WATER • PRESSURIZED INSIDE EVERY LOG"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DRY STRENGTH LOST"
                      value="−80 TO −90%"
                      sublabel="YET PALACES NEVER CRUMBLED — WHY?"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_decay_oxygen_chart",
                startFrame: 120,
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 23-03A"
                    eyebrow="500-YEAR ANAEROBIC BACTERIAL EROSION"
                    headline="OXYGEN CLIFF & 500-YEAR DECAY"
                    tone="deep-lab"
                  >
                    <StagedBlueprintChart
                      title="OXYGEN DROP (6.5 → 0.15 mg/L) & 500-YR DECAY"
                      subtitle="ANAEROBIC BACTERIA STILL CHEW AWAY CELLULOSE WALLS WITHOUT OXYGEN"
                      maxValue={112}
                      width={1140}
                      height={490}
                      calloutText="−80 TO −90% DRY STRENGTH"
                      calloutFrame={36}
                      series={[
                        {
                          name: "DRY COMPRESSIVE STRENGTH (%)",
                          color: V10_COLORS.crimsonPillBg,
                          revealStartFrame: 6,
                          revealDurationFrames: 26,
                          points: [
                            { label: "YR 0", value: 100, displayValue: "100%" },
                            { label: "YR 100", value: 62, displayValue: "62%" },
                            { label: "YR 250", value: 35, displayValue: "35%" },
                            { label: "YR 400", value: 20, displayValue: "20%" },
                            { label: "YR 500", value: 14, displayValue: "10–20%" },
                          ],
                        },
                        {
                          name: "MUD O2 (% OF 6.5 mg/L CANAL)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 16,
                          revealDurationFrames: 22,
                          points: [
                            { label: "YR 0", value: 100, displayValue: "6.5 mg/L" },
                            { label: "YR 100", value: 2.3, displayValue: "0.15 mg/L" },
                            { label: "YR 250", value: 2.3, displayValue: "0.15 mg/L" },
                            { label: "YR 400", value: 2.3, displayValue: "0.15 mg/L" },
                            { label: "YR 500", value: 2.3, displayValue: "ANOXIC" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: The Internal Hydrostatic Water Skeleton (Never Drain the Mud!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_venice_lagoon_aerial_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_01.mp4"
                    imageSrc="media/ep23/broll_01_poster.jpg"
                    startFromSec={1.8}
                    fieldStamp="VENICE LAGOON • STANDING ONLY WHILE MUD STAYS WET"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="INCOMPRESSIBLE SUPPORT"
                      value="STAY WET"
                      sublabel="TRAPPED WATER HOLDS EVERY BURIED LOG SWOLLEN"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_water_skeleton_sim",
                startFrame: 120,
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-03B"
                    eyebrow="INCOMPRESSIBLE PORE WATER PHYSICS"
                    headline="THE INTERNAL HYDRAULIC SKELETON"
                    tone="deep-lab"
                  >
                    <AerobicVsAnaerobicDecaySim mode="water_skeleton" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_core_samples_plate",
                startFrame: g4Shot2,
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep23/plate_02_submerged_piles.jpg"
                    fieldStamp="NEVER DRAIN THE MUD • AIR COLLAPSES WATERLOGGED WOOD"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      kind="circle"
                      x={740}
                      y={420}
                      width={390}
                      height={230}
                      label="WATER-FILLED ALDER CELLS"
                      color={V10_COLORS.brass}
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
