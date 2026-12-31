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
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp30Chapter } from "./ep30Data";
import { PorcelainBasePivotCad3D } from "./Ep30Cad3D";
import { EP30_SPECIMEN_STAGES, renderEp30SpecimenSvg } from "./Ep30Specimen";

const TRANS = 16;

export const Ep30Chapter06: React.FC = () => {
  const ch = getEp30Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 3+4+3+2+2 = 14 shots (5 B-roll: 18 1st+2nd staggered, + 09,16,17 2nd-use staggered; 0 overlap with Ch05!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 2);
  const g4 = buildShotGrid(seqDur[4], 2);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/blueprint_unfold.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 40, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 600 m Megatall Skyscraper vs 629 m Pinned Mast */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_skyline_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_18_megatall_skyline.mp4"
                    imageSrc="media/ep30/broll_18_megatall_skyline_poster.jpg"
                    fieldStamp="FREESTANDING 600 m SKYSCRAPERS · GIANT RIGID CANTILEVERS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="MEGATALL MASS"
                      value="50,000+ t"
                      sublabel="STEEL + 100,000 t CONCRETE · 5 YEARS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_efficiency_bars",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STRUCTURAL EFFICIENCY LEAP"
                    headline=">100× LESS STEEL TO REACH 629 METERS"
                    drawingNumber="BPE-30-30"
                  >
                    <BlueprintBarChart
                      title="STRUCTURAL STEEL MASS FOR 600 m+ HEIGHT (METRIC TONS)"
                      width={1480}
                      height={620}
                      startFrame={0}
                      rowStaggerFrames={4}
                      barDurationFrames={14}
                      rows={[
                        { label: "KVLY-TV MAST (629 m)", value: 392, displayValue: "392 t", tone: "brass" },
                        { label: "WARSAW MAST (646 m)", value: 420, displayValue: "420 t", tone: "cyan" },
                        { label: "EIFFEL TOWER (330 m)", value: 7300, displayValue: "7,300 t", tone: "cyan" },
                        { label: "600 m SKYSCRAPER", value: 50000, displayValue: "50,000 t", tone: "crimson" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b01_crane_stagger",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_17_lattice_crane_sky.mp4"
                    imageSrc="media/ep30/broll_17_lattice_crane_sky_poster.jpg"
                    fieldStamp="KVLY-TV STACKED SKYWARD IN 30 DAYS (1963)"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BUILD SPEED"
                      value="30 DAYS"
                      sublabel="vs 5 YEARS FOR FREESTANDING TOWER"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: Pure Compression Core vs Distant Tension Anchors */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02_versus_efficiency",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="LOAD SEPARATION PHYSICS"
                    headline="COMBINED CANTILEVER vs SPLIT LOAD PATHS"
                    drawingNumber="BPE-30-31"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "600 m SKYSCRAPER",
                      title: "50,000 t STEEL",
                      statBadge: "5 YEARS",
                      accent: "crimson",
                      body: "Single rigid core fights gravity and full wind bending moment together inside dense city blocks.",
                    }}
                    rightCard={{
                      eyebrow: "629 m PINNED MAST",
                      title: "392 t STEEL",
                      statBadge: "30 DAYS · >100×",
                      accent: "brass",
                      body: "Slender steel core handles pure vertical compression while distant buried blocks pull all wind tension.",
                    }}
                    cutoutSrc="media/ep30/cutout_ceramic_pin.png"
                    cutoutWidth={330}
                    cutoutHeight={300}
                  />
                ),
              },
              {
                id: "ch06_b02_specimen_s3",
                startFrame: g1[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-30"
                    specimenName="600 m GUYED MAST ANATOMY"
                    stages={EP30_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.94}
                    renderSpecimenSvg={renderEp30SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch06_b02_base_legs_stagger",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_09_tower_base_legs.mp4"
                    imageSrc="media/ep30/broll_09_tower_base_legs_poster.jpg"
                    fieldStamp="SPLIT STRUCTURAL ROLES · COMPRESSION vs TENSION"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label=">100× MATERIAL LEAP"
                      sublabel="PURE COMPRESSION CORE + TENSION WEB"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep30/cutout_johnny_ball.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02_cad_final",
                startFrame: g1[3],
                render: () => <PorcelainBasePivotCad3D focus="pivot" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 03: Trade-off — 800 m Footprint Circle vs Open Prairie Reach */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_tradeoff_compare",
                startFrame: g2[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE GEOGRAPHIC TRADE-OFF"
                    headline="WHY GUYED MASTS RULE OPEN PLAINS"
                    drawingNumber="BPE-30-31B"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "DOWNTOWN LIMIT",
                      title: "800 m FOOTPRINT",
                      statBadge: "NO CITY SPACE",
                      accent: "crimson",
                      body: "Crowded city grids can't spare a 400 m anchor circle or fit office floors inside a 3 m lattice triangle.",
                    }}
                    rightCard={{
                      eyebrow: "OPEN PRAIRIE KING",
                      title: "MAX REACH PER TON",
                      statBadge: "ALL CONTINENTS",
                      accent: "brass",
                      body: "Across plains, farms, and coastal ridges, nothing beats a pinned mast for pure skyward reach per ton.",
                    }}
                    cutoutSrc="media/ep30/cutout_stockbridge_damper.png"
                    cutoutWidth={330}
                    cutoutHeight={210}
                  />
                ),
              },
              {
                id: "ch06_b03_skyline_stagger",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_18_megatall_skyline.mp4"
                    imageSrc="media/ep30/broll_18_megatall_skyline_poster.jpg"
                    fieldStamp="URBAN CANTILEVERS vs RURAL GUYED MASTS"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FOOTPRINT CIRCLE"
                      value="800 m"
                      sublabel="400 m GUY RADIUS IN OPEN LAND"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03_prairie_storm_stagger",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_16_prairie_storm_front.mp4"
                    imageSrc="media/ep30/broll_16_prairie_storm_front_poster.jpg"
                    fieldStamp="WEATHER RADAR · EMERGENCY RADIO · MARITIME BEACONS"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="GLOBAL FLEET"
                      value="THOUSANDS"
                      sublabel="CRITICAL RADAR & NAVIGATION LINKS"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 04: Modern Legacy — Weather Radar, Emergency Broadcast & Navigation */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_kvly_prairie_plate",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep30/plate_01_kvly_prairie.jpg"
                    fieldStamp="600 m REACH · BLINKING RED AVIATION LIGHTS OVERHEAD"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="QUIET GRAVEL YARD"
                      value="ONE PIN"
                      sublabel="600 m STEEL BALANCED ABOVE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b04_final_splitflaps",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FINAL ENGINEERING TAKEAWAY"
                    headline="ZERO BOLTS · ONE PIN · PURE PHYSICS"
                    drawingNumber="BPE-30-32"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 44, padding: "18px 36px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep30/cutout_ceramic_pin.png")} style={{ width: 240, height: 240, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            SPECIMEN 30 SUMMARY // GUYED BROADCAST MASTS
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05 }}>
                            SEPARATING COMPRESSION & TENSION BEATS BRUTE MASS 100-TO-1
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
                        <BlueprintSplitFlap label="BASE BOLTS" fromValue="24" toValue="ZERO" accent="crimson" flipFrame={4} width={440} fontSize={58} />
                        <BlueprintSplitFlap label="ALUMINA LIMIT" fromValue="40 MPa" toValue="500 MPa" accent="brass" flipFrame={8} width={440} fontSize={58} />
                        <BlueprintSplitFlap label="EFFICIENCY" fromValue="1×" toValue=">100×" accent="brass" flipFrame={12} width={440} fontSize={58} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Closing Wonder — Picture the Tiny Base Underneath */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b05_final_cards",
                startFrame: g4[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="PURE STRUCTURAL PHYSICS"
                    headline="STANDING STEADY AGAINST THE WIND"
                    drawingNumber="BPE-30-33"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "GROUND FOOTING",
                      title: "STEEL OR CERAMIC PIN",
                      statBadge: "M = 0 MN·m",
                      accent: "brass",
                      body: "Zero anchor bolts, zero bending torque, pure axial compression holding steady across 60+ winters.",
                    }}
                    rightCard={{
                      eyebrow: "THE PAYOFF",
                      title: "600 m REACH ON 392 t",
                      statBadge: ">100× EFFICIENCY",
                      accent: "brass",
                      body: "Separating compression from tension remains one of structural engineering's cleanest mechanical tricks.",
                    }}
                    cutoutSrc="media/ep30/cutout_ceramic_pin.png"
                    cutoutWidth={330}
                    cutoutHeight={300}
                    connectorLabel="+"
                  />
                ),
              },
              {
                id: "ch06_b05_closing_cad",
                startFrame: g4[1],
                render: () => <PorcelainBasePivotCad3D focus="pivot" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
