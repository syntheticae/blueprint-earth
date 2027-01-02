import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  StagedBlueprintChart,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import timelineRaw from "../../data/ep44_timeline.json";
import {
  EP44_HUNTING_CHART_SERIES,
    EP44_SFX,
  EP44_SHINKANSEN_MAP_ARCS,
  EP44_SHINKANSEN_MAP_PINS,
  buildShotGrid,
  createEp44TimelineHelpers,
} from "./ep44Data";
import { HighSpeedBogieDamperCad3D } from "./Ep44Cad3D";
import { KlingelHuntingStabilitySim } from "./Ep44Sims";
import { SpecimenSpine } from "../../components/v10";
import { EP44_SPECIMEN_STAGES, renderEp44SpecimenSvg } from "./Ep44Specimen";

const TRANS = 16;
const { getEp44Chapter } = createEp44TimelineHelpers(timelineRaw);

export const Ep44Chapter04: React.FC = () => {
  const ch = getEp44Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 5 transitions, 21 shots (2+4+3+4+4+4), every shot <= 5.9s!
  // 8 B-roll clips (2x 1st-use b03, b08 + 6x 2nd-use from Ch02 w/ startFromSec=1.2: b04, b05, b14, b17, b12, b19)
  // ZERO overlap with Ch03!
  const g0 = buildShotGrid(seqDur[0] ?? 328, 2);
  const g1 = buildShotGrid(seqDur[1] ?? 677, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 543, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 594, 4);
  const g4 = buildShotGrid(seqDur[4] ?? 523, 4);
  const g5 = buildShotGrid(seqDur[5] ?? 691, 4);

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
          { file: EP44_SFX.clank, startFrame: (seqDur[0] ?? 328) + g1[1], durationFrames: 30, volume: 0.13 },
          { file: EP44_SFX.click, startFrame: (seqDur[0] ?? 328) + (seqDur[1] ?? 677) + (seqDur[2] ?? 543) - TRANS * 3 + g3[1], durationFrames: 30, volume: 0.13 },
          {
            file: EP44_SFX.ping,
            startFrame: (seqDur[0] ?? 328) + (seqDur[1] ?? 677) + (seqDur[2] ?? 543) + (seqDur[3] ?? 594) - TRANS * 4 + g4[2],
            durationFrames: 30,
            volume: 0.12,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Straight Track Paradox */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 328}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_snow_reuse_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_04.mp4"
                    imageSrc={"media/ep44/broll_04_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="CONICAL SELF-STEERING · GREAT ON BENDS, WILD ON STRAIGHTS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE HIGH-SPEED TWIST"
                      value="NEVER STRAIGHT"
                      sublabel="CONICAL AXLES WEAVE EVEN ON DEAD-FLAT TRACK"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_paradox_card",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NINETEENTH-CENTURY SURPRISE"
                    headline="CONICAL WHEELS REFUSE TO RIDE STRAIGHT"
                    drawingNumber="BPE-44-26"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="KLINGEL EQUATION"
                        fromValue="1830"
                        toValue="1883"
                        flipFrame={2}
                        accent="brass"
                        width={400}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="SINUSOIDAL WEAVE"
                        title="HUNTING OSCILLATION"
                        statBadge={"±1\u00A0mm -> WAVE"}
                        accent="crimson"
                        width={520}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Nudge a conical axle one millimeter right and its self-centering feedback overshoots center into an endless snake wave.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Klingel (1883) Snake Wave Mechanism */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 677}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02_hunting_wild_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="JOHANNES KLINGEL (1883)"
                    headline="OVERSHOOT DRIVES A WILD SNAKE WAVE"
                    drawingNumber="BPE-44-27"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <KlingelHuntingStabilitySim mode="hunting_wild" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02_lake_reuse_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_05.mp4"
                    imageSrc={"media/ep44/broll_05_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="LATERAL FEEDBACK · MOMENTUM CARRIES PAST ZERO"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/wheelset_cutaway_cutout.png"
                      label="1 mm BUMP -> ENDLESS WEAVE"
                      position="bottom-right"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02_hunting_chart",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CRITICAL SPEED THRESHOLD"
                    headline="UNDAMPED AMPLITUDE EXPLODES PAST 180 km/h"
                    drawingNumber="BPE-44-28"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <StagedBlueprintChart
                      title="LATERAL BOGIE SWAY AMPLITUDE (mm) VS SPEED"
                      subtitle="UNDAMPED 1:20 CONE VS YAW-DAMPED 1:40 SHINKANSEN"
                      series={EP44_HUNTING_CHART_SERIES}
                      maxValue={32}
                      calloutText="HUNTING SPIKE > 180 km/h"
                      calloutFrame={36}
                      width={1180}
                      height={470}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02_emerald_reuse_broll",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_14.mp4"
                    imageSrc={"media/ep44/broll_14_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="FREIGHT SPEED BAND · SUSPENSION FRICTION DAMPENS SWAY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CRITICAL LIMIT"
                      value={"180\u00A0km/h"}
                      sublabel="ENERGY INPUT OUTRUNS FRICTION DAMPING"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Rail-to-Rail Violence Above 180 km/h */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 543}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_hunting_versus",
                startFrame: g2[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="ENERGY BALANCE"
                    headline="FREIGHT DAMPING VS VIOLENT HUNTING"
                    drawingNumber="BPE-44-29"
                    tone="obsidian-lab"
                    leftCard={{
                      eyebrow: "BELOW 180 km/h",
                      title: "FRICTION WINS",
                      statBadge: "DAMPED SWAY",
                      accent: "brass",
                      body: "Suspension friction drains sideways energy faster than forward speed pumps it in, keeping freight stable.",
                    }}
                    rightCard={{
                      eyebrow: "ABOVE 180 km/h",
                      title: "SELF-EXCITED SLAM",
                      statBadge: "FLANGE IMPACT",
                      accent: "crimson",
                      debunked: true,
                      body: "Forward motion feeds the snake wave faster than friction can kill it, hammering bogies rail to rail.",
                    }}
                    cutoutSrc="media/ep44/bogie_damper_cutout.png"
                  />
                ),
              },
              {
                id: "ch04_b03_snow_arc_reuse_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_17.mp4"
                    imageSrc={"media/ep44/broll_17_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="EARLY PROTOTYPES · VIOLENT LATERAL FLANGE HAMMERING"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/bogie_damper_cutout.png"
                      label="FLANGES SLAM RAIL TO RAIL"
                      position="bottom-right"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b03_specimen_stage2",
                startFrame: g2[2],
                render: () => <SpecimenSpine
                    specimenCode="BPE-44"
                    specimenName="STEEL-ON-STEEL SELF-STEERING ARCHITECTURE"
                    stages={EP44_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.6}
                    renderSpecimenSvg={renderEp44SpecimenSvg}
                  />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 1964 Tokaido Shinkansen & 1965 Alan Wickens Breakthrough */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 594}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_shinkansen_fuji_broll",
                startFrame: g3[0],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_03.mp4"
                    imageSrc={"media/ep44/broll_03_poster.jpg"}
                    fieldStamp="TOKAIDO SHINKANSEN (1964) · CONICAL WHEELS TAMED"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1964 BREAKTHROUGH"
                      value="SHINKANSEN"
                      sublabel="KEPT CONICAL WHEELS · SOLVED BOGIE STABILITY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_shinkansen_map",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TOKAIDO HIGH-SPEED CORRIDOR"
                    headline="515 km TOKYO–OSAKA AT 285 km/h"
                    drawingNumber="BPE-44-30"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <BlueprintMapCanvas
                      eyebrow="TOKAIDO SHINKANSEN · 1964"
                      title="515 km CORRIDOR · TOKYO TO SHIN-OSAKA"
                      pins={EP44_SHINKANSEN_MAP_PINS}
                      arcs={EP44_SHINKANSEN_MAP_ARCS}
                      center={[137.6, 35.05]}
                      scale={6200}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b04_wickens_card",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BRITISH RAIL DERBY (1965)"
                    headline="WICKENS SOLVED BOGIES ON ROLLER RIGS"
                    drawingNumber="BPE-44-31"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="ROLLER-RIG PROOF"
                        fromValue="1964"
                        toValue="1965"
                        flipFrame={2}
                        accent="brass"
                        width={400}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="THREE SURGICAL FIXES"
                        title="TAME THE CONE — DON'T DITCH IT"
                        statBadge="1:40 + YAW OIL"
                        accent="brass"
                        width={540}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Shallow 1:40 treads, stiff primary axle bushings, and hydraulic yaw dampers pushed critical speed far past 320 km/h.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b04_truss_reuse_broll",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_12.mp4"
                    imageSrc={"media/ep44/broll_12_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="MODERN EXPRESS TRACK · THREE-PART STABILITY CURE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/bogie_damper_cutout.png"
                      label="1:40 CONE + STIFF BUSHINGS"
                      position="bottom-right"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: The 3 Mechanical Fixes — HighSpeedBogieDamperCad3D + Yaw-Damped Sim */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 523}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b05_bogie_cad3d",
                startFrame: g4[0],
                render: () => <HighSpeedBogieDamperCad3D />,
              },
              {
                id: "ch04_b05_yaw_damped_sim",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ACTIVE HYDRAULIC ENERGY DRAIN"
                    headline="1:40 CONE + YAW DAMPERS KILL HUNTING"
                    drawingNumber="BPE-44-32"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <KlingelHuntingStabilitySim mode="yaw_damped" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_highspeed_pass_broll",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_08.mp4"
                    imageSrc={"media/ep44/broll_08_poster.jpg"}
                    fieldStamp="320 km/h HIGH-SPEED RAIL · COFFEE STAYS FLAT ON TRAY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CRUISE VELOCITY"
                      value={"320\u00A0km/h"}
                      sublabel="HYDRAULIC OIL TURNS TWIST INTO HARMLESS HEAT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b05_taper_versus",
                startFrame: g4[3],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="TREAD CONICITY TUNING"
                    headline="FREIGHT 1:20 CONE VS HIGH-SPEED 1:40 CONE"
                    drawingNumber="BPE-44-33"
                    tone="cyanotype"
                    leftCard={{
                      eyebrow: "HEAVY FREIGHT",
                      title: "1:20 STEEP TAPER",
                      statBadge: "TIGHT CURVES",
                      accent: "brass",
                      body: "Steeper cone steers tighter mountain freight curves cleanly at moderate speed without flange scrape.",
                    }}
                    rightCard={{
                      eyebrow: "SHINKANSEN / TGV",
                      title: "1:40 SHALLOW TAPER",
                      statBadge: "320+ km/h CALM",
                      accent: "brass",
                      body: "Half the cone slope stretches the Klingel wave longer and gentler so yaw dampers kill it instantly.",
                    }}
                    cutoutSrc="media/ep44/shinkansen_nose_cutout.png"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: 2007 574.8 km/h Steel-Wheel Record Proof */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 691}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b06_record_flap",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="APRIL 2007 · LGV EST FRANCE"
                    headline="CONVENTIONAL STEEL WHEELS HIT 574.8 km/h"
                    drawingNumber="BPE-44-34"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="STEEL-WHEEL WORLD RECORD"
                        fromValue={"320.0\u00A0km/h"}
                        toValue={"574.8\u00A0km/h"}
                        flipFrame={2}
                        accent="brass"
                        width={520}
                        fontSize={56}
                      />
                      <BlueprintSpecCard
                        eyebrow="TGV V150 PROOF"
                        title="SAME CONICAL PHYSICS"
                        statBadge="YEAR 2007"
                        accent="brass"
                        width={480}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Oversized forged conical wheels, stiff primary bushings, and hydraulic yaw dampers held rock-steady past half the speed of sound.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b06_shinkansen_plate",
                startFrame: g5[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep44/plate_shinkansen_viaduct.jpg"
                    fieldStamp="ELEVATED CONCRETE VIADUCT · ZERO BOLTED JOINTS"
                  >
                    <BrollKineticStatPill
                      eyebrow="WORLD RECORD"
                      value={"574.8\u00A0km/h"}
                      sublabel="MODIFIED STEEL-WHEEL FRENCH TEST TRAIN (2007)"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b06_station_reuse_broll",
                startFrame: g5[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_19.mp4"
                    imageSrc={"media/ep44/broll_19_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="MODERN MAINLINE · SMOOTH WELDED RIBBONS REQUIRED"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/pandrol_rail_cutout.png"
                      label="NEXT: WHERE DID THE GAPS GO?"
                      position="bottom-right"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b06_bogie_cad_reprise",
                startFrame: g5[3],
                render: () => <HighSpeedBogieDamperCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
