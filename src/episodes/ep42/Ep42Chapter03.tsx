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
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp42Chapter } from "./ep42Data";
import { AirBubblerHeelingHullCad3D, IcebreakerSpoonBowCad3D } from "./Ep42Cad3D";
import { HeelingTankTorqueSim, IceFlexureVsWedgeSim } from "./Ep42Sims";
import { EP42_SPECIMEN_STAGES, renderEp42SpecimenSvg } from "./Ep42Specimen";

const TRANS = 16;

export const Ep42Chapter03: React.FC = () => {
  const ch = getEp42Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 3+6+5+3+4 = 21 shots (all holds <= 6.3s)
  // 7 live B-roll clips: 4 fresh (19, 16, 17, 18) + 3 2nd-use from Ch01 w/ startFromSec=1.2 (01, 04, 06)
  // ZERO overlap with Ch02 or Ch04!
  const g0 = buildShotGrid(seqDur[0] ?? 564, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 1049, 6);
  const g2 = buildShotGrid(seqDur[2] ?? 784, 5);
  const d3 = seqDur[3] ?? 309;
  const g3 = [0, Math.round(d3 * 0.48), Math.round(d3 * 0.74)];
  const g4 = buildShotGrid(seqDur[4] ?? 539, 4);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: (seqDur[0] ?? 564) + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 564) + (seqDur[1] ?? 1049) + (seqDur[2] ?? 784) + (seqDur[3] ?? 309) + g4[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Dry Dock Stem Angle — 75° Freighter vs 20° Polar Ramp */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 564}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_shipyard_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_19.mp4"
                    imageSrc="media/ep42/broll_19_poster.jpg"
                    fieldStamp="DRY DOCK HULL INSPECTION · 75° CARGO BOW vs 20° POLAR SPOON"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BOW STEM GEOMETRY"
                      value="20° RAMP"
                      sublabel="SWEPT BACK 55° SHALLOWER THAN OCEAN FREIGHTERS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_specimen_s1",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-42"
                    specimenName="POLAR ICEBREAKER ARCHITECTURE"
                    stages={EP42_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.44}
                    renderSpecimenSvg={renderEp42SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch03_b01_spoon_cad",
                startFrame: g0[2],
                render: () => <IcebreakerSpoonBowCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Razor-Thin 24° vs 20° Ice-Tank Threshold + 1977 Arktika North Pole (6 shots, 5.8s avg) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 1049}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_stem_angle_chart",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ICE-TANK HYDRODYNAMIC CURVE"
                    headline="4° FLIPS CRUSHING INTO CLEAN FLEXURE"
                    drawingNumber="BPE-42-20"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="VERTICAL DOWNWARD BREAKING SHARE BY BOW STEM ANGLE (%)"
                      subtitle="24° STILL CRUSHES & JAMS · 20° FLIPS THRUST INTO FLEXURAL SNAP"
                      maxValue={100}
                      width={1060}
                      height={455}
                      calloutText="20° RAMP: CLEAN FLEXURE ZONE"
                      calloutFrame={34}
                      series={[
                        {
                          name: "VERTICAL BENDING FORCE SHARE (%)",
                          color: "#38BDF8",
                          revealStartFrame: 3,
                          revealDurationFrames: 40,
                          points: [
                            { label: "75° CARGO", value: 14, displayValue: "14%" },
                            { label: "35° ICE-STR", value: 42, displayValue: "42%" },
                            { label: "24° MARGIN", value: 64, displayValue: "64%" },
                            { label: "20° POLAR", value: 88, displayValue: "88%" },
                          ],
                        },
                        {
                          name: "WASTED HORIZONTAL CRUSHING (%)",
                          color: "#D91E36",
                          revealStartFrame: 10,
                          revealDurationFrames: 40,
                          points: [
                            { label: "75° CARGO", value: 86, displayValue: "86%" },
                            { label: "35° ICE-STR", value: 58, displayValue: "58%" },
                            { label: "24° MARGIN", value: 36, displayValue: "36%" },
                            { label: "20° POLAR", value: 12, displayValue: "12%" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b02_24_vs_20_flap",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RAZOR-THIN ICE-TANK MARGIN"
                    headline="DROP 4 DEGREES -> THRUST FLIPS VERTICAL"
                    drawingNumber="BPE-42-20B"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 370, height: 285, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="STEM SLOPE THRESHOLD"
                        fromValue="24 deg"
                        toValue="20 deg"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="HYDRODYNAMIC FLIP"
                        title="MOMENTUM LIFTS BOW STEEL UP"
                        statBadge="-4 DEG DROP"
                        accent="brass"
                        width={440}
                        revealStartFrame={3}
                      >
                        At 24 degrees the hull still jams jagged chunks head-on; at 20 degrees thrust converts cleanly into downward load.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b02_greenland_reuse",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_01.mp4"
                    imageSrc="media/ep42/broll_01_poster.jpg"
                    fieldStamp="AUGUST 17, 1977 · NS ARKTIKA FIRST SURFACE SHIP TO NORTH POLE"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="1977 NORTH POLE BREAKTHROUGH"
                      value="NS ARKTIKA"
                      sublabel="20° SPOON STEM CLIMBED & SNAPPED 3 m POLAR PACK"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_flexure_sim",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RADIAL TENSION CRACK PROPAGATION"
                    headline="NO BLADE TOUCHES THE BOTTOM OF THE SHEET"
                    drawingNumber="BPE-42-21"
                    tone="obsidian-lab"
                  >
                    <IceFlexureVsWedgeSim mode="spoon_flexure" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b02_cracked_reuse",
                startFrame: g1[4],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_04.mp4"
                    imageSrc="media/ep42/broll_04_poster.jpg"
                    fieldStamp="CLEAN WEDGE FRACTURE · RADIAL CRACKS EXPLODE UPWARD"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
              {
                id: "ch03_b02_arktika_card",
                startFrame: g1[5],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AUGUST 17, 1977 · 90° NORTH"
                    headline="3 m MULTI-YEAR ICE SNAPS INTO CLEAN WEDGES"
                    drawingNumber="BPE-42-21B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 390, height: 300, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="BOTTOM-UP CRACK INITIATION"
                        title="ZERO CONTACT WITH THE SHEET UNDERSIDE"
                        statBadge="0.7 MPa SNAP"
                        accent="brass"
                        width={560}
                        revealStartFrame={2}
                      >
                        Downward hull weight bows the floating ice sheet until deep radial tension cracks explode upward from below.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 11° Hull Flare & Forged Forefoot Notch (5 shots, 5.2s avg) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 784}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03_overhead_cargo_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_16.mp4"
                    imageSrc="media/ep42/broll_16_poster.jpg"
                    fieldStamp="11° HULL FLARE · SHOVES BROKEN SLABS OUTWARD & UNDERNEATH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RUBBLE CLEARANCE"
                      value="11° FLARE"
                      sublabel="KEEPS 3 m ICE BLOCKS AWAY FROM AFT PROPELLERS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03_spoon_cad_notch",
                startFrame: g2[1],
                render: () => <IcebreakerSpoonBowCad3D />,
              },
              {
                id: "ch03_b03_flare_notch_versus",
                startFrame: g2[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="TWO HIDDEN FOREFOOT SAFEGUARDS"
                    headline="11° FLARE CLEARS · FOREFOOT NOTCH STOPS"
                    drawingNumber="BPE-42-22"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep42/cutout_spoon_bow.png"
                    leftCard={{
                      eyebrow: "11° OUTWARD HULL FLARE",
                      title: "PUSHES SLABS UNDER INTACT ICE",
                      statBadge: "CLEAR WAKE",
                      accent: "brass",
                      body: "Pushes broken ice blocks down and outward beneath the channel sides so jagged rubble avoids the stern screws.",
                    }}
                    rightCard={{
                      eyebrow: "FORGED FOREFOOT NOTCH",
                      title: "PREVENTS HIGH-AND-DRY BEACHING",
                      statBadge: "RIDGE STOP",
                      accent: "crimson",
                      body: "A machined steel step below the waterline catches multi-year ridges so a fast ship cannot climb too far and strand.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_b03_tanker_hull_broll",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_17.mp4"
                    imageSrc="media/ep42/broll_17_poster.jpg"
                    fieldStamp="FOREFOOT STEEL STOP · PREVENTS RIDGE STRANDING"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep42/cutout_spoon_bow.png"
                      label="FOREFOOT NOTCH"
                      sublabel="ANTI-STRANDING STEP"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03_flare_flap",
                startFrame: g2[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PROTECTING THE AFT PROPELLERS"
                    headline="11° FLARE SHOVES RUBBLE UNDER ICE"
                    drawingNumber="BPE-42-22B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 370, height: 285, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="HULL SIDE FLARE"
                        fromValue="00 deg"
                        toValue="11 deg"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="OPEN ASTERN CHANNEL"
                        title="KEEPS CHUNKS OFF THE SCREWS"
                        statBadge="SAFE WAKE"
                        accent="brass"
                        width={440}
                        revealStartFrame={3}
                      >
                        Flared bow cheeks force submerged slabs sideways beneath unbroken ice so escorted vessels follow cleanly behind.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Pack-Ice Side Pinch & Static Friction Grip */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 309}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_pinch_card",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHEN EVEN A 20° SPOON STALLS"
                    headline="PACK ICE CLAMPS BOTH FLANKS SOLID"
                    drawingNumber="BPE-42-23"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_heeling_bubbler.png")}
                        style={{ width: 410, height: 330, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="STATIC vs DYNAMIC FRICTION"
                        title="ZERO VELOCITY = MAXIMUM CLAMPING"
                        statBadge="2x HIGHER μ"
                        accent="crimson"
                        width={560}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        When wind drives drifting ice inward, static friction grips the flat midship walls harder than the main shafts can break loose.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b04_polar_reuse",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_06.mp4"
                    imageSrc="media/ep42/broll_06_poster.jpg"
                    fieldStamp="WIND-DRIVEN PACK COMPRESSION · BOTH FLANKS PINCHED TIGHT"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="SHIFTING ARCTIC WINDS"
                      value="BESET HULL"
                      sublabel="STATIC ICE FRICTION GRIPS STOPPED STEEL LIKE GLUE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_red_tanker_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_18.mp4"
                    imageSrc="media/ep42/broll_18_poster.jpg"
                    fieldStamp="INTERNAL WING BALLAST · HYDRAULIC SELF-RESCUE SYSTEM"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Active Heeling Tanks — 1,000 t Seawater in 45 s Rolling ±7° */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 440}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05_heeling_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ACTIVE WING BALLAST TRANSFER"
                    headline="1,000 TONS OF SEAWATER IN 45 SECONDS"
                    drawingNumber="BPE-42-24"
                    tone="obsidian-lab"
                  >
                    <HeelingTankTorqueSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_heeling_flap",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CROSS-DUCT HYDRAULIC ROLL"
                    headline="±7° SIDE-TO-SIDE ROCK SHATTERS THE CLAMP"
                    drawingNumber="BPE-42-25"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_heeling_bubbler.png")}
                        style={{ width: 390, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="45 s BALLAST SHIFT"
                        fromValue="0,000 t"
                        toValue="1,000 t"
                        flipFrame={2}
                        accent="brass"
                        width={430}
                        fontSize={62}
                      />
                      <BlueprintSpecCard
                        eyebrow="WING HEELING TANKS"
                        title="CRACKS ICE GLUED TO THE HULL"
                        statBadge="±7° ROLL"
                        accent="brass"
                        width={440}
                        revealStartFrame={3}
                      >
                        High-flow reversible cross-duct pumps slosh 1,000 tons port to starboard, breaking static friction so the hull slides free.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_heeling_sim_b",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BREAKING STATIC FREEZE-IN"
                    headline="ROCKING TORQUE CRUSHES SIDEWALL GRIP"
                    drawingNumber="BPE-42-26"
                    tone="obsidian-lab"
                  >
                    <HeelingTankTorqueSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_heeling_cad",
                startFrame: g4[3],
                render: () => <AirBubblerHeelingHullCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
