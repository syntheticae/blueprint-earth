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
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import timelineRaw from "../../data/ep44_timeline.json";
import { EP44_SFX, buildShotGrid, createEp44TimelineHelpers } from "./ep44Data";
import { SpecimenSpine } from "../../components/v10";
import { EP44_SPECIMEN_STAGES, renderEp44SpecimenSvg } from "./Ep44Specimen";

const TRANS = 16;
const { getEp44Chapter } = createEp44TimelineHelpers(timelineRaw);

export const Ep44Chapter06: React.FC = () => {
  const ch = getEp44Chapter("ch06");
  // Split longest beat (b02_examples, 23.07s) 50/50 -> 5 sequences, 4 transitions, 14 shots (2+3+3+3+3), every shot <= 6.1s!
  const b1Half = Math.round(ch.beats[1].durationFrames * 0.5);
  const splitBeats = [
    ch.beats[0],
    { ...ch.beats[1], id: `${ch.beats[1].id}_a`, durationFrames: b1Half },
    { ...ch.beats[1], id: `${ch.beats[1].id}_b`, startFrame: ch.beats[1].startFrame + b1Half, durationFrames: ch.beats[1].durationFrames - b1Half },
    ch.beats[2],
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 live B-roll clips (ALL 2nd-use from Ch02/Ch03/Ch04 w/ startFromSec=1.2, ZERO overlap with Ch05): b10, b18, b03, b08
  const g0 = buildShotGrid(seqDur[0] ?? 323, 2);
  const g1a = buildShotGrid(seqDur[1] ?? 362, 3);
  const g1b = buildShotGrid(seqDur[2] ?? 362, 3);
  const g2 = buildShotGrid(seqDur[3] ?? 563, 3);
  const g3 = buildShotGrid(seqDur[4] ?? 504, 3);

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
          { file: EP44_SFX.click, startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: EP44_SFX.tick, startFrame: (seqDur[0] ?? 323) + (seqDur[1] ?? 362) - TRANS + g1b[1], durationFrames: 30, volume: 0.13 },
          {
            file: EP44_SFX.ping,
            startFrame: (seqDur[0] ?? 323) + (seqDur[1] ?? 362) + (seqDur[2] ?? 362) + (seqDur[3] ?? 563) - TRANS * 4 + g3[1],
            durationFrames: 30,
            volume: 0.12,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Limit #1 — The 4% Adhesion Grade Wall */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 323}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_viaduct_reuse_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_10.mp4"
                    imageSrc={"media/ep44/broll_10_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="ALPINE CLIMB · SMOOTH STEEL SLIPS PAST 4% GRADE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BOUNDARY #1"
                      value="4% MAX GRADE"
                      sublabel="LOW FRICTION LIMITS STEEP MOUNTAIN CLIMBS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_grade_limit_hero",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ADHESION PHYSICS CEILING"
                    headline="4% GRADES CAP SMOOTH STEEL WHEELS"
                    drawingNumber="BPE-44-43B"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep44/freight_loco_cutout.png")}
                        style={{ width: 490, height: 360, objectFit: "contain", filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSplitFlap
                        label="MAINLINE GRADE LIMIT"
                        fromValue="00%"
                        toValue="04%"
                        flipFrame={2}
                        accent="crimson"
                        width={360}
                        fontSize={64}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02A: Switzerland's 48% Mount Pilatus Rack-and-Pinion */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 362}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02a_pilatus_versus",
                startFrame: g1a[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="MOUNTAIN GRADE LIMIT"
                    headline="4% ADHESION RAIL VS 48% MOUNT PILATUS RACK"
                    drawingNumber="BPE-44-44"
                    tone="obsidian-lab"
                    leftCard={{
                      eyebrow: "SMOOTH STEEL RAIL",
                      title: "4% CLIMB CEILING",
                      statBadge: "FRICTION SLIPS",
                      accent: "crimson",
                      debunked: true,
                      body: "Smooth steel wheels lose reliable traction climbing mountain grades steeper than four percent.",
                    }}
                    rightCard={{
                      eyebrow: "MOUNT PILATUS (SWISS)",
                      title: "TWIN TOOTHED RACK",
                      statBadge: "48% SLOPE",
                      accent: "brass",
                      body: "Engineers ditch smooth friction entirely and lock horizontal cogwheels onto a central toothed steel rack.",
                    }}
                    cutoutSrc="media/ep44/freight_loco_cutout.png"
                  />
                ),
              },
              {
                id: "ch06_b02a_bridge_reuse_broll",
                startFrame: g1a[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_18.mp4"
                    imageSrc={"media/ep44/broll_18_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="ENGINEERED CORRIDORS · GENTLE GRADES PRESERVE EFFICIENCY"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/freight_loco_cutout.png"
                      label="48% PILATUS NEEDS COG GEARS"
                      position="bottom-right"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02a_loco_card",
                startFrame: g1a[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BOUNDARY #2 · TIGHT URBAN SUBWAYS"
                    headline="SHARP METRO LOOPS OUTRUN 1:20 CONES"
                    drawingNumber="BPE-44-45"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep44/wheelset_cutaway_cutout.png")}
                        style={{ width: 500, height: 375, objectFit: "contain", filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="SUBWAY CURVE FIX"
                        title="FLANGE CONTACT + GREASE"
                        statBadge="SCREAM SILENCED"
                        accent="brass"
                        width={500}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        When tight city subway tunnels curve sharper than a 1:20 cone can steer, automatic injectors grease the rail gauge face.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02B: Subway Flange Lubrication & Urban Radius */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 362}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02b_subway_versus",
                startFrame: g1b[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="CURVE RADIUS BOUNDARY"
                    headline="MAINLINE CONES VS TIGHT SUBWAY TURNS"
                    drawingNumber="BPE-44-46"
                    tone="obsidian-lab"
                    leftCard={{
                      eyebrow: "MAINLINE (> 1,400 m R)",
                      title: "PURE CONE STEERING",
                      statBadge: "0% FLANGE TOUCH",
                      accent: "brass",
                      body: "Gentle mainline bends let conical wheelsets steer smoothly with zero metallic flange contact.",
                    }}
                    rightCard={{
                      eyebrow: "DOWNTOWN SUBWAY LOOP",
                      title: "GREASED FLANGE GUIDE",
                      statBadge: "AUTO INJECTORS",
                      accent: "crimson",
                      body: "Extreme city turn radii force flanges against the outer rail; trackside lubricators kill the shriek.",
                    }}
                    cutoutSrc="media/ep44/wheelset_cutaway_cutout.png"
                  />
                ),
              },
              {
                id: "ch06_b02b_shinkansen_reuse_broll",
                startFrame: g1b[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_03.mp4"
                    imageSrc={"media/ep44/broll_03_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="HIGH-SPEED CORRIDOR · WIDE SWEEPING RADII ABOVE 2,500 m"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BOUNDARY #3"
                      value={"400\u00A0km/h"}
                      sublabel="OVERHEAD WIRE WAVES & AIR DRAG TAKE OVER"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02b_freight_share_flap",
                startFrame: g1b[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NINETEENTH-CENTURY GEOMETRY TODAY"
                    headline="TWO SLOPES STILL MOVE 40% OF FREIGHT"
                    drawingNumber="BPE-44-47"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep44/freight_loco_cutout.png")}
                        style={{ width: 460, height: 340, objectFit: "contain", filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSplitFlap
                        label="US LONG-HAUL FREIGHT"
                        fromValue="00%"
                        toValue="40%"
                        flipFrame={2}
                        accent="brass"
                        width={360}
                        fontSize={66}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 400 km/h Ceiling & 40% Global Freight Legacy */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 563}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_highspeed_reuse_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep44/broll_08.mp4"
                    imageSrc={"media/ep44/broll_08_poster.jpg"}
                    startFromSec={1.2}
                    fieldStamp="PAST 400 km/h · PANTOGRAPH WAVES & AERODYNAMIC WALL"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep44/bogie_damper_cutout.png"
                      label="AERODYNAMIC WALL > 400 km/h"
                      position="bottom-right"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03_specimen_final",
                startFrame: g2[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-44"
                    specimenName="1830s CONICAL GEOMETRY · STILL UNBEATEN FOR FREIGHT"
                    stages={EP44_SPECIMEN_STAGES}
                    activeStageIndex={4}
                    stressLevel={1.0}
                    renderSpecimenSvg={renderEp44SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch06_b03_legacy_card",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO STEERING WHEEL · ZERO DIFFERENTIAL"
                    headline="COIN-SIZED STEEL PATCHES HAUL CONTINENTS"
                    drawingNumber="BPE-44-48"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="STEEL SPEED CEILING"
                        fromValue={"320\u00A0km/h"}
                        toValue={"400\u00A0km/h"}
                        flipFrame={2}
                        accent="brass"
                        width={460}
                        fontSize={58}
                      />
                      <BlueprintSpecCard
                        eyebrow="UNMATCHED EFFICIENCY"
                        title="40% OF LONG-DISTANCE FREIGHT"
                        statBadge="1.3 cm² PATCH"
                        accent="brass"
                        width={520}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        From 1830s iron axles to 320 km/h Shinkansen viaducts, conical steel remains humanity's lowest-drag land machine.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 10s End-Screen Curiosity Bridge -> 600 km/h Superconducting Maglev */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 504}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_steel_vs_maglev_versus",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHAT HAPPENS PAST 400 km/h?"
                    headline="CONICAL STEEL WHEELS VS 600 km/h MAGLEV"
                    drawingNumber="BPE-44-49"
                    tone="obsidian-lab"
                    leftCard={{
                      eyebrow: "STEEL ON STEEL",
                      title: "400 km/h CEILING",
                      statBadge: "1.3 cm² CONTACT",
                      accent: "brass",
                      body: "Unbeatable for 10,000-ton freight and 320 km/h express rail, bounded by wire waves and air drag.",
                    }}
                    rightCard={{
                      eyebrow: "SUPERCONDUCTING COILS",
                      title: "ZERO WHEELS AT ALL",
                      statBadge: "600 km/h FLOAT",
                      accent: "crimson",
                      body: "Strip the wheels away entirely and float a train 10 cm in mid-air using null-flux magnetic levitation.",
                    }}
                    cutoutSrc="media/ep44/shinkansen_nose_cutout.png"
                  />
                ),
              },
              {
                id: "ch06_b04_end_bridge_flap",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT ENGINEERING DEEP DIVE"
                    headline="FLOATING 10 cm IN MID-AIR AT 600 km/h"
                    drawingNumber="BPE-44-50"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="NEXT EPISODE · MAGLEV"
                        fromValue={"400\u00A0km/h"}
                        toValue={"600\u00A0km/h"}
                        flipFrame={2}
                        accent="crimson"
                        width={460}
                        fontSize={58}
                      />
                      <BlueprintSpecCard
                        eyebrow="WATCH NEXT"
                        title="SUPERCONDUCTING MAGLEV"
                        statBadge={"10\u00A0cm AIR GAP"}
                        accent="crimson"
                        width={500}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        See how cryogenic superconducting coils take over where conical steel wheels finally hit their physical wall.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_maglev_endscreen_safe",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BLUEPRINT EARTH · CONTINUE WATCHING"
                    headline="HOW 600 km/h MAGLEV FLOATS WITHOUT WHEELS"
                    drawingNumber="BPE-44-END"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep44/shinkansen_nose_cutout.png")}
                        style={{ width: 520, height: 320, objectFit: "contain", filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="SUPERCONDUCTING RAIL"
                        title="TAP THE MAGLEV BREAKDOWN"
                        statBadge={"600\u00A0km/h"}
                        accent="brass"
                        width={490}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Zero wheels, zero track contact, and liquid-helium superconducting loops lifting full passenger trains on air.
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
