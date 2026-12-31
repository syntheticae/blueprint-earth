import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  SplitCompareReveal,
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
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp37Chapter } from "./ep37Data";
import { F1VenturiFloorCad3D } from "./Ep37Cad3D";
import { VenturiDownforceFlipSim } from "./Ep37Sims";

const TRANS = 16;

export const Ep37Chapter01: React.FC = () => {
  const ch = getEp37Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions natively (4+3+3+3+2 = 15 shots, >= 7 rapid cuts in 0-30s)
  // Ch01 live B-roll (1st use): broll_01, broll_07, broll_09, broll_11, broll_12, broll_20 (0 overlap with Ch02)
  const g0 = buildShotGrid(seqDur[0] ?? 240, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 210, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 240, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 240, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 240, 2);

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
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 240) + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 240) + (seqDur[1] ?? 210) + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: SplitCompareReveal Cold Open (Rotated Archetype) — 798 kg Gravity vs 820 kg Ceiling Suction */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b01_split_open",
                startFrame: g0[0],
                render: () => (
                  <SplitCompareReveal
                    leftVideoSrc="media/ep37/broll_01.mp4"
                    leftImageSrc="media/ep37/broll_01_poster.jpg"
                    rightImageSrc="media/ep37/plate_01_inverted_tunnel.jpg"
                    leftTag="798 kg GRAVITY PULL"
                    rightTag="820 kg SUCTION @ 160 km/h"
                    headline="UPSIDE DOWN AT 160 km/h"
                  />
                ),
              },
              {
                id: "ch01_b01_track_corner_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_11.mp4"
                    imageSrc="media/ep37/broll_11_poster.jpg"
                    fieldStamp="HIGH-SPEED CORNERING · 5G LATERAL LOAD ON SLICK RUBBER"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TIRE NORMAL LOAD"
                      value="5G CORNERS"
                      sublabel="CRUSHED INTO ASPHALT BY INVISIBLE AIR"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_tunnel_entry_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_12.mp4"
                    imageSrc="media/ep37/broll_12_poster.jpg"
                    fieldStamp="CONCRETE HIGHWAY TUNNEL · IMAGINE FLIPPING THE ROAD OVERHEAD"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="160 km/h THRESHOLD"
                      sublabel="AIR OUTMUSCLES GRAVITY"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep37/cutout_f1_side.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_tire_marks_broll",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_09.mp4"
                    imageSrc="media/ep37/broll_09_poster.jpg"
                    fieldStamp="ASPHALT GRIP TRACKS · FRICTION SCALES WITH VERTICAL LOAD"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO ADHESIVE"
                      value="AIR COLUMN"
                      sublabel="PRESSING DOWN ON EVERY SQUARE CENTIMETER"
                      position="top-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Sticky Rubber Alone Can't Hold That Line */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 210}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b02_gravity_vs_air",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE CEILING PARADOX"
                    headline="798 kg MASS vs 820 kg AIR SUCTION"
                    drawingNumber="BPE-37-01"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep37/cutout_f1_side.png"
                    leftCard={{
                      eyebrow: "EARTH GRAVITY",
                      title: "798 kg RACE CHASSIS",
                      statBadge: "1.0G DOWN",
                      debunked: true,
                      accent: "crimson",
                      body: "A race-ready car and driver pull straight toward the tunnel road at 798 kg.",
                    }}
                    rightCard={{
                      eyebrow: "AT 160 km/h",
                      title: "820 kg AERO SUCTION",
                      statBadge: "+22 kg NET",
                      accent: "brass",
                      body: "Rushing air already outweighs gravity without magnets, glue, or sticky ceilings.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_b02_wheel_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_07.mp4"
                    imageSrc="media/ep37/broll_07_poster.jpg"
                    fieldStamp="PIT LANE SLICK TIRE & CARBON BRAKE DUCT ASSEMBLY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CONTACT PATCH"
                      value="VERTICAL LOAD"
                      sublabel="MORE DOWNWARD FORCE = SHARPER CORNERING"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={160}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b02_venturi_sim_intro",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LIVE AERODYNAMIC SPEED SWEEP"
                    headline="FROM 160 km/h BREAK-EVEN TO 300 km/h"
                    drawingNumber="BPE-37-02"
                    tone="obsidian-lab"
                  >
                    <VenturiDownforceFlipSim mode="ceiling_crossover" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Exact Numbers — 798 kg Mass vs 820 kg @ 160 km/h */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b03_splitflap_weight",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MASS vs AERODYNAMIC DOWNFORCE"
                    headline="AT 160 km/h AIR BEATS GRAVITY BY 22 kg"
                    drawingNumber="BPE-37-03"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap
                          label="CAR + DRIVER MASS"
                          fromValue="0 kg"
                          toValue="798 kg"
                          flipFrame={12}
                          accent="crimson"
                          width={420}
                          fontSize={64}
                        />
                        <BlueprintSplitFlap
                          label="DOWNFORCE @ 160 km/h"
                          fromValue="798 kg"
                          toValue="820 kg"
                          flipFrame={36}
                          accent="brass"
                          width={420}
                          fontSize={64}
                        />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, flex: 1 }}>
                        <Img
                          src={staticFile("media/ep37/cutout_f1_side.png")}
                          style={{ width: 680, height: 220, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(4,12,26,0.55))" }}
                        />
                        <BlueprintSpecCard
                          eyebrow="CROSSOVER THRESHOLD"
                          title="820 kg - 798 kg = +22 kg NET"
                          statBadge="160 km/h"
                          accent="brass"
                          width={640}
                          revealStartFrame={20}
                        >
                          At highway speed, rushing airflow already exceeds the total weight of a modern Grand Prix car.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b03_broll_speed_01",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_20.mp4"
                    imageSrc="media/ep37/broll_20_poster.jpg"
                    fieldStamp="798 kg POWERTRAIN & CHASSIS · OUTWEIGHED BY RUSHING AIR AT 160 km/h"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="QUADRATIC SCALING"
                      value="F ∝ v²"
                      sublabel="DOUBLE SPEED = FOUR TIMES SUCTION LOAD"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b03_barchart_loads",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DOWNFORCE LADDER BY SPEED"
                    headline="OVER 3× THE CAR'S OWN WEIGHT AT 300 km/h"
                    drawingNumber="BPE-37-04"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "94%", gap: 36 }}>
                      <BlueprintBarChart
                        title="AERODYNAMIC DOWNFORCE vs CAR MASS"
                        subtitle="KILOGRAMS OF VERTICAL LOAD PRESSING TIRES INTO ASPHALT"
                        maxValue={2700}
                        width={920}
                        height={500}
                        rows={[
                          { label: "CAR + DRIVER MASS (GRAVITY)", value: 798, displayValue: "798 kg", tone: "crimson" },
                          { label: "160 km/h CEILING CROSSOVER", value: 820, displayValue: "820 kg", tone: "cyan" },
                          { label: "220 km/h STEERABLE MARGIN", value: 1550, displayValue: "1,550 kg", tone: "cyan" },
                          { label: "300 km/h FULL RACE SPEED", value: 2500, displayValue: "2,500 kg", tone: "brass" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, width: 460 }}>
                        <Img
                          src={staticFile("media/ep37/cutout_venturi_floor.png")}
                          style={{ width: 440, height: 270, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.6))" }}
                        />
                        <div
                          style={{
                            fontFamily: V10_FONTS.mono,
                            fontSize: 18,
                            fontWeight: 700,
                            color: V10_COLORS.brass,
                            textAlign: "center",
                          }}
                        >
                          2,500+ kg = 3.1× CHASSIS MASS
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 300 km/h -> 2,500 kg & 5G Cornering */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b04_wind_tunnel_plate",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep37/plate_02_wind_tunnel.jpg"
                    fieldStamp="ROLLING-ROAD WIND TUNNEL · SMOKE STREAMLINES HUGGING CHASSIS"
                  >
                    <BrollKineticStatPill
                      eyebrow="300 km/h LOAD"
                      value="2,500 kg"
                      sublabel="OVER 3× CHASSIS WEIGHT ON FOUR RUBBER PATCHES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b04_cad3d_floor_peek",
                startFrame: g3[1],
                render: () => <F1VenturiFloorCad3D focus="venturi_throat" showTelemetry />,
              },
              {
                id: "ch01_b04_grip_card",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY TIRES DON'T SLIDE AT 5G"
                    headline="AERODYNAMIC LOAD ADDS GRIP WITHOUT MASS"
                    drawingNumber="BPE-37-05"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="INERTIA-FREE WEIGHT"
                        title="ZERO EXTRA CORNERING MASS"
                        statBadge="5G LATERAL"
                        accent="brass"
                        width={680}
                        revealStartFrame={6}
                      >
                        Adding lead ballast increases centrifugal force equally in corners. Aerodynamic downforce pushes tires harder without adding a single gram of sideways inertia.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep37/cutout_f1_side.png")}
                        style={{ width: 640, height: 220, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.55))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Bridge — Giant Wings Alone Hit a Drag Wall */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b05_wings_myth",
                startFrame: g4[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE OBVIOUS GUESS vs REALITY"
                    headline="WINGS ALONE HIT AN AERODYNAMIC WALL"
                    drawingNumber="BPE-37-06"
                    tone="obsidian-lab"
                    rightRevealStartFrame={8}
                    cutoutSrc="media/ep37/cutout_front_wing.png"
                    leftCard={{
                      eyebrow: "VISIBLE WINGS",
                      title: "ONLY 40% OF DOWNFORCE",
                      statBadge: "HIGH DRAG",
                      debunked: true,
                      accent: "crimson",
                      body: "Front and rear wings pay a massive induced-drag penalty that chokes top speed.",
                    }}
                    rightCard={{
                      eyebrow: "HIDDEN UNDERFLOOR",
                      title: "60% VENTURI SUCTION",
                      statBadge: "HALF DRAG",
                      accent: "brass",
                      body: "The real ceiling-driving engine hides completely out of sight millimeters above asphalt.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_b05_front_wing_tease",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · CHAPTER 02"
                    headline="WHY WINGS HIT THE DRAG WALL"
                    drawingNumber="BPE-37-07"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "90%", gap: 36 }}>
                      <Img
                        src={staticFile("media/ep37/cutout_front_wing.png")}
                        style={{ width: 640, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.6))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="INDUCED DRAG TAX"
                        title="WINGTIP VORTICES STEAL SPEED"
                        statBadge="40% SHARE"
                        accent="crimson"
                        width={620}
                        revealStartFrame={6}
                      >
                        To understand why Formula One had to sculpt its floor into a vacuum, we first need to see how an upside-down wing fights the air.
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
