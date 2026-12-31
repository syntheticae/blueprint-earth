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
import { buildShotGrid, getEp37Chapter } from "./ep37Data";
import { VenturiCutaway25D } from "./Ep37Cad3D";
import { TunnelRealityFailureSim, VenturiDownforceFlipSim } from "./Ep37Sims";
import { EP37_SPECIMEN_STAGES, renderEp37SpecimenSvg } from "./Ep37Specimen";

const TRANS = 16;

export const Ep37Chapter05: React.FC = () => {
  const ch = getEp37Chapter("ch05");
  // Split long beat 2 (33.2s) using standard Math.round(ch.beats[2].durationFrames * 0.5) for stills parser alignment
  const b2HalfA = Math.round(ch.beats[2].durationFrames * 0.5);
  const splitBeats = [
    ch.beats[0],
    ch.beats[1],
    { ...ch.beats[2], id: `${ch.beats[2].id}_a`, durationFrames: b2HalfA },
    { ...ch.beats[2], id: `${ch.beats[2].id}_b`, startFrame: ch.beats[2].startFrame + b2HalfA, durationFrames: ch.beats[2].durationFrames - b2HalfA },
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 sequences -> 4 transitions (2+5+3+3+3 = 16 shots, ALL <= 5.9s < 7.5s!)
  // Ch05 live B-roll (2nd staggered use, 0 overlap with Ch04 or Ch06): 03, 08, 10, 12, 13, 20
  const g0 = buildShotGrid(seqDur[0] ?? 180, 2);
  const g1 = buildShotGrid(seqDur[1] ?? 420, 5);
  const g2a = buildShotGrid(seqDur[2] ?? 240, 3);
  const g2b = buildShotGrid(seqDur[3] ?? 240, 3);
  const g3 = buildShotGrid(seqDur[4] ?? 220, 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 180) + g1[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 180) + (seqDur[1] ?? 420) + (seqDur[2] ?? 240) + (seqDur[3] ?? 240) + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Systems Audit — Can You Really Roll Upside Down at 160 km/h? */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 180}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01_tunnel_portal_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_12.mp4"
                    imageSrc="media/ep37/broll_12_poster.jpg"
                    fieldStamp="REAL-WORLD TUNNEL AUDIT · PUTTING THE PUB CLAIM UNDER THE MICROSCOPE"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="SYSTEMS AUDIT"
                      value="160 km/h MYTH?"
                      sublabel="BEATING GRAVITY ISN'T ENOUGH TO STEER UPSIDE DOWN"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_specimen_stage3",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPECIMEN · BPE-37"
                    specimenName="F1 GROUND-EFFECT ARCHITECTURE"
                    stages={EP37_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.92}
                    renderSpecimenSvg={renderEp37SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 160 km/h (+22 kg) vs 220 km/h (+752 kg Real Steering Grip) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 420}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_160_vs_220_versus",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="CEILING SPEED MARGIN"
                    headline="160 km/h vs 220 km/h CEILING MARGIN"
                    drawingNumber="BPE-37-29"
                    tone="obsidian-lab"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep37/cutout_f1_side.png"
                    leftCard={{
                      eyebrow: "AT 160 km/h",
                      title: "ONLY +22 kg NET LOAD",
                      statBadge: "NO TRACTION",
                      debunked: true,
                      accent: "crimson",
                      body: "820 kg suction minus 798 kg weight leaves barely 22 kg on four tires — too weak to fight drag.",
                    }}
                    rightCard={{
                      eyebrow: "AT 220 km/h",
                      title: "+752 kg REAL CEILING GRIP",
                      statBadge: "1,550 kg",
                      accent: "brass",
                      body: "1,550 kg suction minus 798 kg weight clamps tires hard enough to accelerate and steer straight.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_b02_ceiling_sim",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NET UPWARD TIRE LOAD CURVE"
                    headline="WHY 220 km/h IS THE TRUE CEILING FLOOR"
                    drawingNumber="BPE-37-30"
                    tone="obsidian-lab"
                  >
                    <VenturiDownforceFlipSim mode="ceiling_crossover" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_tire_traction_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_03.mp4"
                    imageSrc="media/ep37/broll_03_poster.jpg"
                    fieldStamp="REAR TIRE TRACTION · MUST PUSH AGAINST DRAG WHILE INVERTED"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="TRACTION MATH"
                      value="+752 kg LOAD"
                      sublabel="1,550 kg SUCTION - 798 kg WEIGHT AT 220 km/h"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_net_grip_barchart",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NET CEILING TIRE FORCE (SUCTION - 798 kg)"
                    headline="34× MORE CEILING GRIP AT 220 km/h"
                    drawingNumber="BPE-37-31"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "94%", gap: 36 }}>
                      <BlueprintBarChart
                        title="NET UPWARD CEILING TIRE LOAD (LOG SCALE)"
                        subtitle="NET MARGIN ABOVE 798 kg GRAVITY FLOOR (SUCTION - MASS)"
                        maxValue={100}
                        width={920}
                        height={480}
                        rows={[
                          { label: "160 km/h (820 - 798 kg)", value: 28, displayValue: "+22 kg (NO GRIP)", tone: "crimson" },
                          { label: "220 km/h (1,550 - 798 kg)", value: 72, displayValue: "+752 kg (STEERABLE)", tone: "cyan" },
                          { label: "300 km/h (2,500 - 798 kg)", value: 96, displayValue: "+1,702 kg (2.1G UP)", tone: "brass" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, width: 450 }}>
                        <Img
                          src={staticFile("media/ep37/cutout_f1_side.png")}
                          style={{ width: 440, height: 150, objectFit: "contain", transform: "scaleY(-1)", filter: "drop-shadow(0 -14px 24px rgba(4,12,26,0.55))" }}
                        />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 18, fontWeight: 700, color: V10_COLORS.brass, textAlign: "center" }}>
                          220 km/h = ~1G INVERTED GRIP
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_inverted_proof_plate",
                startFrame: g1[4],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep37/plate_01_inverted_tunnel.jpg"
                    fieldStamp="220 km/h INVERTED EQUILIBRIUM · +752 kg PRESSING TIRES INTO CONCRETE"
                  >
                    <BrollStickerCallout
                      label="220 km/h TARGET"
                      sublabel="1,550 kg SUCTION CLAMP"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep37/cutout_venturi_floor.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03A: Four Headaches — Helical Tunnel Ramp & Front-Wing Clearance */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03a_4_systems_sim",
                startFrame: g2a[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SYSTEMS-ENGINEERING REALITY CHECK"
                    headline="FOUR HIDDEN GATES AGAINST THE STUNT"
                    drawingNumber="BPE-37-32"
                    tone="obsidian-lab"
                  >
                    <TunnelRealityFailureSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b03a_helical_approach_broll",
                startFrame: g2a[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_07.mp4"
                    imageSrc="media/ep37/broll_07_poster.jpg"
                    fieldStamp="HEADACHE #1 · RAZOR-LOW FRONT SPLITTER DEMANDS A 150 m HELIX"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="180° ROLL ENTRY"
                      value="150+ METERS"
                      sublabel="GRADUAL BANKING PROTECTS LOW CARBON FRONT WING"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03a_front_wing_clearance",
                startFrame: g2a[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_08.mp4"
                    imageSrc="media/ep37/broll_08_poster.jpg"
                    fieldStamp="LOW FRONT WING CLEARANCE · SHARP TRANSITION SCRAPES CARBON"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="GEOMETRIC CONSTRAINT"
                      value="SMOOTH HELIX"
                      sublabel="MUST ROLL 180° WITHOUT BOTTOMING THE SPLITTER"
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

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03B: Inverted -1G Fluid Audit — Dry Sump & Bladders vs Coolant/Gearbox */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03b_engine_bay_broll",
                startFrame: g2b[0],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_20.mp4"
                    imageSrc="media/ep37/broll_20_poster.jpg"
                    fieldStamp="HEADACHE #2 · INVERTED GRAVITY PULLS FLUIDS AWAY FROM PICKUPS"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="-1G FLUIDS"
                      value="DRY SUMP + BLADDER"
                      sublabel="OIL & FUEL BUILT FOR 5G — COOLANT NEEDS BAFFLES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03b_fluid_versus",
                startFrame: g2b[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="INVERTED -1G POWER-UNIT AUDIT"
                    headline="5G RACING FLUIDS vs INVERTED AIRLOCK"
                    drawingNumber="BPE-37-33"
                    tone="obsidian-lab"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep37/cutout_f1_side.png"
                    leftCard={{
                      eyebrow: "ALREADY SURVIVES",
                      title: "DRY SUMP + KEVLAR BLADDER",
                      statBadge: "5G RATED",
                      accent: "brass",
                      body: "Multi-stage scavenge pumps and pressurized fuel cells already handle brutal racing loads.",
                    }}
                    rightCard={{
                      eyebrow: "NEEDS MODIFICATION",
                      title: "COOLANT + GEARBOX SCAVENGE",
                      statBadge: "AIR POCKETS",
                      accent: "crimson",
                      body: "Header tanks, hydraulics, and gearbox scavenge lines need sealed baffles to avoid airlock.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_b03b_cutaway_25d_audit",
                startFrame: g2b[2],
                render: () => <VenturiCutaway25D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Concrete Ceiling Joint & The Unforgiving 2-Second 160 km/h Cliff */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_ceiling_joint_broll",
                startFrame: g3[0],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_10.mp4"
                    imageSrc="media/ep37/broll_10_poster.jpg"
                    fieldStamp="HEADACHE #3 · ONE UNEVEN CEILING JOINT BREAKS THE VORTEX SEAL"
                    loopVideo={false}
                    startFromSec={1.38}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO MARGIN"
                      value="INSTANT STALL"
                      sublabel="CONCRETE EXPANSION SEAM CAN TRIP FLOOR VACUUM"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_throttle_cliff_flap",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HEADACHE #4 · THE FAIL-DEADLY CLIFF"
                    headline="LIFT FOR TWO SECONDS -> 798 kg DROP"
                    drawingNumber="BPE-37-34"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "92%", gap: 26 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: 32 }}>
                        <BlueprintSplitFlap
                          label="CEILING DROP THRESHOLD"
                          fromValue="220 km/h"
                          toValue="< 160 km/h"
                          flipFrame={2}
                          accent="crimson"
                          width={460}
                          fontSize={64}
                        />
                        <BlueprintSpecCard
                          eyebrow="PASSIVE SPEED DEPENDENCE"
                          title="NO AIRSPEED = ZERO SUCTION"
                          statBadge="2 s CLIFF"
                          debunked
                          accent="crimson"
                          width={680}
                          revealStartFrame={4}
                        >
                          Drop below 160 km/h for even a fraction of a second, and gravity instantly reclaims nearly a ton of carbon fiber straight onto the concrete below.
                        </BlueprintSpecCard>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          width: "100%",
                          padding: "18px 34px",
                          backgroundColor: "rgba(8, 18, 34, 0.90)",
                          border: "2px solid rgba(217, 30, 54, 0.78)",
                          borderRadius: 10,
                          gap: 32,
                        }}
                      >
                        <Img
                          src={staticFile("media/ep37/cutout_f1_side.png")}
                          style={{
                            width: 540,
                            height: 165,
                            objectFit: "contain",
                            transform: "scaleY(-1) rotate(4deg)",
                            filter: "drop-shadow(0 16px 26px rgba(217,30,54,0.45))",
                          }}
                        />
                        <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 22, fontWeight: 800, color: "#FFFFFF", backgroundColor: "#D91E36", padding: "6px 16px", borderRadius: 5, alignSelf: "flex-start" }}>
                            SUCTION COLLAPSE BELOW 160 km/h
                          </div>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 19, color: "#F5C84B", fontWeight: 700 }}>
                            798 kg GRAVITY PULL &gt; AERODYNAMIC SUCTION · ZERO RECOVERY WINDOW
                          </div>
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_systems_recap",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · CHAPTER 06"
                    headline="HOW A 2025 CAR DROVE INVERTED AT 0 km/h"
                    drawingNumber="BPE-37-35"
                    tone="deep-lab"
                  >
                    <TunnelRealityFailureSim />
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
