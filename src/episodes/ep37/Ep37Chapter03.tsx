import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  PrimarySourceProofCard,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp37Chapter } from "./ep37Data";
import { F1VenturiFloorCad3D, VenturiCutaway25D } from "./Ep37Cad3D";
import { OutwashVortexSealSim, VenturiDownforceFlipSim } from "./Ep37Sims";
import { EP37_SPECIMEN_STAGES, renderEp37SpecimenSvg } from "./Ep37Specimen";

const TRANS = 16;

export const Ep37Chapter03: React.FC = () => {
  const ch = getEp37Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 7 native beats -> 6 transitions natively (3x7 = 21 shots, ALL < 5.5s!)
  // Ch03 live B-roll: broll_03 (1st, open-wheel #60 Lotus 79), broll_10 (1st, chicane barrier slide),
  // broll_09 (2nd w/ startFromSec=2.0, separated from Ch01 by Ch02!)
  const g0 = buildShotGrid(seqDur[0] ?? 210, 2);
  const g1 = buildShotGrid(seqDur[1] ?? 210, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 210, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 210, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 210, 3);
  const g5 = buildShotGrid(seqDur[5] ?? 210, 3);
  const g6 = buildShotGrid(seqDur[6] ?? 210, 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 210) + (seqDur[1] ?? 210) + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 210) + (seqDur[1] ?? 210) + (seqDur[2] ?? 210) + (seqDur[3] ?? 210) + (seqDur[4] ?? 210) + g5[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Flip the Chassis — Photoreal 2.5D Venturi Cutaway */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 210}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_cutaway_25d",
                startFrame: g0[0],
                render: () => <VenturiCutaway25D />,
              },
              {
                id: "ch03_b01_specimen_stage1",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPECIMEN · BPE-37"
                    specimenName="F1 GROUND-EFFECT ARCHITECTURE"
                    stages={EP37_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.62}
                    renderSpecimenSvg={renderEp37SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Garden-Hose Continuity (A1*v1 = A2*v2) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 210}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_venturi_cad3d",
                startFrame: g1[0],
                render: () => <F1VenturiFloorCad3D focus="venturi_throat" showTelemetry />,
              },
              {
                id: "ch03_b02_continuity_card",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CONSERVATION OF MASS · A₁v₁ = A₂v₂"
                    headline="THE GARDEN-HOSE THUMB EFFECT UNDER THE CAR"
                    drawingNumber="BPE-37-15"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="INLET TO THROAT SQUEEZE"
                        title="TIGHTER GAP -> FASTER AIR"
                        statBadge="A₁v₁ = A₂v₂"
                        accent="brass"
                        width={660}
                        revealStartFrame={6}
                      >
                        Tall carbon inlet fences scoop ambient air and funnel it through a tight throat millimeters above the asphalt, forcing velocity to spike sharply.
                      </BlueprintSpecCard>
                      <BlueprintSplitFlap
                        label="CLEARANCE SQUEEZE"
                        fromValue="120 mm"
                        toValue="15 mm"
                        flipFrame={20}
                        accent="brass"
                        width={460}
                        fontSize={66}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b02_asphalt_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_09.mp4"
                    imageSrc="media/ep37/broll_09_poster.jpg"
                    fieldStamp="MOVING ASPHALT BOUNDARY · MILLIMETERS BELOW THE CARBON FLOOR"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="RAZOR-THIN GAP"
                      value="15 mm THROAT"
                      sublabel="ACCELERATES AIR FASTER THAN THE CAR ITSELF"
                      position="bottom-left"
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

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Bernoulli Pressure Plunge -> Rolling Vacuum Cleaner */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 210}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03_bernoulli_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BERNOULLI'S PRINCIPLE · P + ½ρv² = CONST"
                    headline="FAST THROAT AIR DROPS STATIC PRESSURE HARD"
                    drawingNumber="BPE-37-16"
                    tone="obsidian-lab"
                  >
                    <VenturiDownforceFlipSim mode="bernoulli_throat" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b03_wind_tunnel_smoke",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep37/plate_02_wind_tunnel.jpg"
                    fieldStamp="LAMINAR SMOKE ACCELERATING THROUGH THE UNDERFLOOR THROAT"
                  >
                    <BrollStickerCallout
                      label="ROLLING VACUUM"
                      sublabel="ATMOSPHERE ABOVE PRESSES CHASSIS DOWN"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep37/cutout_f1_side.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03_bernoulli_vs",
                startFrame: g2[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="PRESSURE IMBALANCE"
                    headline="AMBIENT PRESSURE ABOVE vs VENTURI BELOW"
                    drawingNumber="BPE-37-17"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep37/cutout_venturi_floor.png"
                    leftCard={{
                      eyebrow: "ABOVE BODYWORK",
                      title: "101.3 kPa AMBIENT AIR",
                      statBadge: "HIGH PUSH",
                      accent: "brass",
                      body: "Normal atmospheric air blankets the upper bodywork with steady downward pressure.",
                    }}
                    rightCard={{
                      eyebrow: "INSIDE VENTURI THROAT",
                      title: "FAST LOW-PRESSURE STREAM",
                      statBadge: "-ΔP SUCTION",
                      accent: "brass",
                      body: "Higher kinetic energy steals static pressure, clamping the whole floor toward asphalt.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Upswept Rear Diffuser + Beam Wing Pressure Recovery */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 210}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_cutaway_diffuser",
                startFrame: g3[0],
                render: () => <VenturiCutaway25D />,
              },
              {
                id: "ch03_b04_diffuser_card",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="REAR PRESSURE RECOVERY"
                    headline="THE UPSWEPT DIFFUSER & BEAM WING PUMP"
                    drawingNumber="BPE-37-18"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="SMOOTH EXPANSION RAMP"
                        title="REJOINS AMBIENT AIR CLEANLY"
                        statBadge="LOW WAKE"
                        accent="brass"
                        width={660}
                        revealStartFrame={6}
                      >
                        As the rear tunnel expands upward, rushing air slows gently and matches ambient pressure without detaching into drag-heavy turbulence.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep37/cutout_venturi_floor.png")}
                        style={{ width: 620, height: 350, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.58))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b04_diffuser_flow_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_17.mp4"
                    imageSrc="media/ep37/broll_17_poster.jpg"
                    fieldStamp="SMOOTH FLUID EXPANSION · RECOVERING PRESSURE WITHOUT SEPARATION"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DIFFUSER PUMP"
                      value="CLEAN WAKE"
                      sublabel="SLOWS EXHAUST FLOW TO MATCH AMBIENT PRESSURE"
                      position="bottom-left"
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

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: 1978 Lotus 79 Colin Chapman Sliding Ceramic Skirts */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 210}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05_lotus_era_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_03.mp4"
                    imageSrc="media/ep37/broll_03_poster.jpg"
                    fieldStamp="OPEN-WHEEL GROUND-EFFECT ERA · 1978 LOTUS 79 DOMINATED OVERNIGHT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1978 BREAKTHROUGH"
                      value="LOTUS 79"
                      sublabel="SLIDING CERAMIC-TIPPED SKIRTS SEALED THE FLOOR"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b05_lotus_proof_card",
                startFrame: g4[1],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="FIA HISTORICAL ARCHIVE · 1978 GROUND-EFFECT REVOLUTION"
                    dateLabel="1978–1983"
                    headline="COLIN CHAPMAN'S LOTUS 79 SLIDING SKIRTS"
                    quoteLines={[
                      "Spring-loaded side skirts tipped with ceramic rubbing blocks scraped the asphalt nonstop to block ambient air from leaking into the low-pressure floor.",
                      "After sudden skirt-failure cornering crashes escalated, regulators mandated flat floors and outlawed sliding skirts for the 1983 season.",
                    ]}
                    highlightPhrase="outlawed sliding skirts for the 1983 season"
                    citation="FIA Technical Archive (1983 Flat-Bottom Mandate) · Lotus 79 Design Notes"
                    companionStickerSrc="media/ep37/cutout_f1_side.png"
                    pointerLabel="BANNED 1983"
                  />
                ),
              },
              {
                id: "ch03_b05_skirt_sim_1978",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SIDE-SEAL VULNERABILITY"
                    headline="1978 RUBBER SKIRTS vs AIR CURTAINS"
                    drawingNumber="BPE-37-19"
                    tone="obsidian-lab"
                  >
                    <OutwashVortexSealSim mode="skirt_fail_1978" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: Mid-Corner Curb Jam -> Instant Grip Loss */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 210}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b06_slide_barrier_broll",
                startFrame: g5[0],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_10.mp4"
                    imageSrc="media/ep37/broll_10_poster.jpg"
                    fieldStamp="CONCRETE TRACK WALLS · ONE CRACKED SKIRT ERASED HALF THE GRIP"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SKIRT FAILURE"
                      value="-50% GRIP"
                      sublabel="AMBIENT AIR FLOODED THE CAVITY IN MILLISECONDS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b06_splitflap_ban",
                startFrame: g5[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE 1983 SAFETY BAN"
                    headline="SLIDING SKIRTS OUTLAWED IN 1983"
                    drawingNumber="BPE-37-20"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="GROUND-EFFECT BAN"
                        fromValue="1978"
                        toValue="1983"
                        flipFrame={16}
                        accent="crimson"
                        width={420}
                        fontSize={72}
                      />
                      <BlueprintSpecCard
                        eyebrow="FASTER THAN REFLEXES"
                        title="MILLISECOND VACUUM COLLAPSE"
                        statBadge="FLAT FLOOR"
                        debunked
                        accent="crimson"
                        width={680}
                        revealStartFrame={8}
                      >
                        When a painted curb jammed one sliding skirt mid-turn, the car snapped off the road before human hands could counter-steer.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b06_tire_loss_broll",
                startFrame: g5[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_11.mp4"
                    imageSrc="media/ep37/broll_11_poster.jpg"
                    fieldStamp="FOUR DECADES LATER · VENTURI TUNNELS RETURNED IN 2022"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="2022 COMEBACK"
                      value="ZERO SKIRTS"
                      sublabel="HOW DO YOU SEAL A FLOOR WITH NOTHING TOUCHING?"
                      position="bottom-right"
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

        {/* BEAT 07: Open Loop #2 — 2022 Return Without Skirts & 300 km/h Hammering */}
        <TransitionSeries.Sequence durationInFrames={seqDur[6] ?? 210}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b07_open_loop2",
                startFrame: g6[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="OPEN LOOP · THE 2022 MYSTERY"
                    headline="NO SKIRTS · YET 300 km/h HAMMERING"
                    drawingNumber="BPE-37-21"
                    rightRevealStartFrame={8}
                    cutoutSrc="media/ep37/cutout_f1_side.png"
                    leftCard={{
                      eyebrow: "PUZZLE ONE",
                      title: "SEALING WITHOUT SKIRTS",
                      statBadge: "AIR CURTAIN",
                      accent: "brass",
                      body: "How did 2022 teams seal a low-pressure floor moving millimeters over bumpy asphalt?",
                    }}
                    rightCard={{
                      eyebrow: "PUZZLE TWO",
                      title: "6G STRAIGHT-LINE BOUNCE",
                      statBadge: "300 km/h",
                      accent: "crimson",
                      body: "Why did smooth flat straights suddenly slam championship cars into sparks?",
                    }}
                  />
                ),
              },
              {
                id: "ch03_b07_composite_floor_broll",
                startFrame: g6[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_18.mp4"
                    imageSrc="media/ep37/broll_18_poster.jpg"
                    fieldStamp="NEXT · INVISIBLE SPINNING AIR SKIRTS & THE 6G PORPOISING TRAP"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CHAPTER 04"
                      value="6G TRAP"
                      sublabel="WHEN VENTURI SUCTION CHOKES ITSELF AT 300 km/h"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b07_cad_plank_tease",
                startFrame: g6[2],
                render: () => <F1VenturiFloorCad3D focus="titanium_plank" showTelemetry />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
