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
  BlueprintMapCanvas,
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
import timelineRaw from "../../data/ep43_timeline.json";
import {
  EP43_NYC_MIDTOWN_MAP,
  EP43_PROOF_CARDS,
  EP43_WIND_FORCE_CHART,
  createEp43TimelineHelpers,
} from "./ep43Data";
import { SlewingRingBearingCad3D } from "./Ep43Cad3D";
import { FreeSlewWeathervaneSim } from "./Ep43Sims";
import { EP43_SPECIMEN_STAGES, renderEp43SpecimenSvg } from "./Ep43Specimen";

const TRANS = 16;
const { getEp43Chapter } = createEp43TimelineHelpers(timelineRaw);

export const Ep43Chapter04: React.FC = () => {
  const ch = getEp43Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 5 transitions -> 3+3+4+3+3+4 = 20 shots (every hold <= 6.80s; every 2nd-use B-roll <= 4.73s <= 4.8s!)
  // 6 live B-roll clips: 3 1st-use (b14, b15, b16 @ startFromSec=0) + 3 2nd-use (b02, b07, b13 @ startFromSec=1.0)
  // + 1 static documentary plate max (plate_02_one57_storm.jpg on Oct 2012 Hurricane Sandy beat).
  // ZERO overlap with Ch03 or Ch05!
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
          { file: "audio/sfx/hud_tick.wav", startFrame: 142, durationFrames: 30, volume: 0.13 },
          {
            file: "audio/sfx/caliper_click.wav",
            startFrame: (seqDur[0] ?? 550) + (seqDur[1] ?? 460) + 150,
            durationFrames: 30,
            volume: 0.13,
          },
          {
            file: "audio/sfx/breaker_snap.wav",
            startFrame: (seqDur[0] ?? 550) + (seqDur[1] ?? 460) + (seqDur[2] ?? 598) + 134,
            durationFrames: 30,
            volume: 0.13,
          },
          {
            file: "audio/sfx/metal_clank.wav",
            startFrame:
              (seqDur[0] ?? 550) + (seqDur[1] ?? 460) + (seqDur[2] ?? 598) + (seqDur[3] ?? 398) + (seqDur[4] ?? 506) + 357,
            durationFrames: 30,
            volume: 0.13,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 2 m Forged Steel Slewing Ring — 80 t Axial + Wind Shear + Tilting Torque */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 550}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_slewing_jib_reuse",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_13.mp4"
                    imageSrc="media/ep43/broll_13_poster.jpg"
                    fieldStamp="TOP-SLEWING TURNTABLE · ENTIRE 80 t UPPER DECK PIVOTS ON ONE 2 m RING"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="SINGLE FORGED STEEL DONUT"
                      value={"2\u00A0m RING"}
                      sublabel={"ABSORBS 80\u00A0t AXIAL + WIND SHEAR + TILTING TORQUE"}
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_specimen_s2",
                startFrame: 142,
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-43"
                    specimenName="SELF-CLIMBING TOWER CRANE"
                    stages={EP43_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.86}
                    renderSpecimenSvg={renderEp43SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_b01_slewing_cad",
                startFrame: 346,
                render: () => <SlewingRingBearingCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Alternating 90° Criss-Cross Cylindrical Rollers & Electric Pinion Drive */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 460}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02_meshing_gears_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_14.mp4"
                    imageSrc="media/ep43/broll_14_poster.jpg"
                    fieldStamp="INTERNAL RING GEAR · ELECTRIC PINION MOTORS DRIVE SMOOTH 360° ROTATION"
                    loopVideo={false}
                    startFromSec={0}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep43/cutout_slewing_ring.png"
                      label="90° ROLLERS"
                      sublabel="CRISS-CROSS LOCK"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02_bearing_versus",
                startFrame: 158,
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="HARDENED STEEL RACEWAY GEOMETRY"
                    headline="WHEEL BEARING vs 90° CROSS-ROLLER RING"
                    drawingNumber="BPE-43-31"
                    tone="obsidian-lab"
                    rightRevealStartFrame={4}
                    cutoutSrc="media/ep43/cutout_slewing_ring.png"
                    leftCard={{
                      eyebrow: "ORDINARY SINGLE-AXIS BEARING",
                      title: "BINDS & CRUSHES IN HOURS",
                      statBadge: "1 LOAD AXIS",
                      accent: "crimson",
                      debunked: true,
                      body: "Handles pure vertical weight or radial push, yet immediately jams under simultaneous crane overturning torque.",
                    }}
                    rightCard={{
                      eyebrow: "ALTERNATING 90° CYLINDRICAL ROLLERS",
                      title: "LOCKS WEIGHT & TORQUE TOGETHER",
                      statBadge: "360° PINION",
                      accent: "brass",
                      body: "One roller leans inward and the next leans outward inside a forged raceway, letting compact electric pinions spin 80 tons smoothly.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_b02_jib_hoist_reuse",
                startFrame: 320,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_07.mp4"
                    imageSrc="media/ep43/broll_07_poster.jpg"
                    fieldStamp="BALANCED 70 m LATTICE BOOM · ELECTRIC SLEWING PINIONS TURN SMOOTHLY"
                    loopVideo={false}
                    startFromSec={1.0}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Storm Season Wind Square Law (F ∝ v²) & 150 km/h Locked Rigid Sail */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 598}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_storm_spire_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_15.mp4"
                    imageSrc="media/ep43/broll_15_poster.jpg"
                    fieldStamp="HIGH-ALTITUDE STORM LAYER · 150 km/h HURRICANE GUSTS OVER CITY SPIRES"
                    loopVideo={false}
                    startFromSec={0}
                  >
                    <BrollKineticStatPill
                      eyebrow="AERODYNAMIC SQUARE LAW (F ∝ v²)"
                      value={"150\u00A0km/h"}
                      sublabel="DOUBLING GUST SPEED QUADRUPLES PUSH ON STEEL"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b03_wind_square_chart",
                startFrame: 150,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HURRICANE AERODYNAMIC LOADING"
                    headline="WIND FORCE SCALES WITH SPEED SQUARED"
                    drawingNumber="BPE-43-32"
                    tone="obsidian-lab"
                  >
                    <StagedBlueprintChart {...EP43_WIND_FORCE_CHART} width={1120} height={540} />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b03_locked_sail_sim",
                startFrame: 300,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="150 km/h HURRICANE WIND SHEAR"
                    headline={"LOCKED BRAKES TURN 70\u00A0m JIB INTO A SAIL"}
                    drawingNumber="BPE-43-33"
                    tone="obsidian-lab"
                  >
                    <FreeSlewWeathervaneSim mode="locked_shear" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b03_square_law_flap",
                startFrame: 450,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="F ∝ v² FORCE MULTIPLIER"
                    headline="2× GUST SPEED = 4× FORCE ON STEEL"
                    drawingNumber="BPE-43-33B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_mast_section.png")}
                        style={{ width: 320, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="2× WIND SPEED LOAD"
                        fromValue="1× FORCE"
                        toValue="4× FORCE"
                        flipFrame={2}
                        accent="crimson"
                        width={430}
                        fontSize={60}
                      />
                      <BlueprintSpecCard
                        eyebrow="RIGID BROADSIDE LEVER"
                        title={"70\u00A0m BOOM ACTS LIKE A CROWBAR"}
                        statBadge={"150\u00A0km/h"}
                        accent="crimson"
                        debunked
                        width={440}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Clamping the slewing brake during a hurricane lets broadside gusts pry straight against the slender 2 m mast bolts.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Bolts Shear Off — Operators Flip the Switch and Release Slewing Brakes Completely */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 398}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_brake_paradox_versus",
                startFrame: 0,
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="CAB ANEMOMETER STORM PROTOCOL"
                    headline="INSTINCTIVE CLAMP vs BRAKE RELEASE"
                    drawingNumber="BPE-43-34"
                    tone="obsidian-lab"
                    rightRevealStartFrame={4}
                    cutoutSrc="media/ep43/cutout_slewing_ring.png"
                    leftCard={{
                      eyebrow: "LOCKED SLEWING BRAKES",
                      title: "TOWER BOLTS SHEAR STRAIGHT OFF",
                      statBadge: "100% TORQUE",
                      accent: "crimson",
                      debunked: true,
                      body: "Fighting hurricane wind head-on spikes twisting torque past bolt yield until the upper tower snaps.",
                    }}
                    rightCard={{
                      eyebrow: "OUT-OF-SERVICE RELEASE SWITCH",
                      title: "UNLOCK RING TO SPIN 360° FREELY",
                      statBadge: "BRAKES OFF",
                      accent: "brass",
                      body: "Before evacuating the cab, operators disengage the slewing brake completely so the entire upper crane yields to every gust.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_b04_skyline_cranes_reuse",
                startFrame: 134,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_02.mp4"
                    imageSrc="media/ep43/broll_02_poster.jpg"
                    fieldStamp="EN 14439 STORM PROTOCOL · OPERATORS RELEASE SLEWING BRAKES BEFORE EVACUATION"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="COUNTERINTUITIVE SURVIVAL RULE"
                      value="BRAKES OFF"
                      sublabel="SURRENDER TO THE WIND INSTEAD OF FIGHTING IT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_slewing_release_cad",
                startFrame: 266,
                render: () => <SlewingRingBearingCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Free-Slew Weathervaning — Tail-First Wind Sock Cuts Lateral Torque ~75% */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 506}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b05_free_slew_sim",
                startFrame: 0,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FREE-SLEW WEATHERVANING MODE"
                    headline={"70\u00A0m BOOM SPINS TAIL-FIRST DOWNWIND"}
                    drawingNumber="BPE-43-35"
                    tone="cyanotype"
                  >
                    <FreeSlewWeathervaneSim mode="free_slew" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_torque_drop_flap",
                startFrame: 170,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GIANT STEEL WIND SOCK"
                    headline="WEATHERVANING CUTS WIND TORQUE 75%"
                    drawingNumber="BPE-43-36"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_slewing_ring.png")}
                        style={{ width: 390, height: 260, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="LATERAL WIND TORQUE"
                        fromValue="100%"
                        toValue="025%"
                        flipFrame={2}
                        accent="brass"
                        width={410}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="ASYMMETRIC AERODYNAMIC DRAG"
                        title="LONG FRONT JIB ALIGNS DOWNWIND"
                        statBadge="−75% LOAD"
                        accent="brass"
                        width={440}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        The 70 m lattice jib catches far more wind than the stubby counter-jib, automatically steering the crane tail-first into gusts.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_en14439_proof_card",
                startFrame: 338,
                render: () => <PrimarySourceProofCard {...EP43_PROOF_CARDS.en14439Wind} />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: Hard Urban Limit — Oct 29, 2012 Hurricane Sandy One57 300 m Boom Flip */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 723}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b06_midtown_canyon_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_16.mp4"
                    imageSrc="media/ep43/broll_16_poster.jpg"
                    fieldStamp="MIDTOWN MANHATTAN · PACKED TOWERS LEAVE ZERO 360° FREE-SLEW CIRCLE"
                    loopVideo={false}
                    startFromSec={0}
                  >
                    <BrollKineticStatPill
                      eyebrow="HARD URBAN CLEARANCE LIMIT"
                      value="OCT 2012"
                      sublabel="ONE57 TOWER · 74 FLOORS ABOVE WEST 57TH ST"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b06_midtown_map",
                startFrame: 174,
                render: () => <BlueprintMapCanvas theme="blueprint" {...EP43_NYC_MIDTOWN_MAP} />,
              },
              {
                id: "ch04_b06_one57_storm_plate",
                startFrame: 357,
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep43/plate_02_one57_storm.jpg"
                    fieldStamp="OCT 29, 2012 · ONE57 · 300 m LUFFING BOOM FLIPPED OVER COUNTERWEIGHT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HURRICANE SANDY · WEST 57TH ST"
                      value={"300\u00A0m FLIP"}
                      sublabel="UPDRAFTS CAUGHT STEEP LUFFING BOOM FROM UNDERNEATH"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b06_one57_proof_card",
                startFrame: 540,
                render: () => <PrimarySourceProofCard {...EP43_PROOF_CARDS.one57Sandy} />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
