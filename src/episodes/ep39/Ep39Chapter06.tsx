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
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp39Chapter } from "./ep39Data";
import { ChernobylArchCutawayCad3D } from "./Ep39Cad3D";
import { AnnulusDryAirCorrosionSim, RemoteDeconstructionCraneSim } from "./Ep39Sims";

const TRANS = 16;

export const Ep39Chapter06: React.FC = () => {
  const ch = getEp39Chapter("ch06");
  // 4 native beats -> split beat 2 (real_world_test 21.7s) via standard Math.round(dur * 0.5) for stills parser alignment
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

  // 5 sequences -> 4 transitions (3+4+3+3+4 = 17 shots; ALL <= 5.2s; 5/17 live B-roll)
  // Live B-roll: broll_15 (1st), broll_18 (2nd w/ 1.4s), broll_11 (2nd w/ 1.4s), broll_15 (2nd w/ 1.5s) + plate_01_nsc_sliding.jpg
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2a = buildShotGrid(seqDur[2], 3);
  const g2b = buildShotGrid(seqDur[3], 3);
  const g3 = buildShotGrid(seqDur[4], 4);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2a[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g3[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (13.6s): Twin 96 m 50-Ton Overhead Bridge Cranes — 3 shots (~4.53s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_arch_cranes_cad",
                startFrame: g0[0],
                render: () => <ChernobylArchCutawayCad3D focus="cranes" />,
              },
              {
                id: "ch06_b01_robot_arm_broll",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_15.mp4"
                    imageSrc="media/ep39/broll_15_poster.jpg"
                    fieldStamp="AUTOMATED DECONSTRUCTION · SEALED 100-YEAR DEMOLITION FACTORY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="OVERHEAD HOIST CAPACITY"
                      value="2 × 50 TONS"
                      sublabel="TWIN 96 m BRIDGE CRANES ON 6 CEILING TRACKS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_crane_sim",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="REMOTE INTERIOR DISMANTLING"
                    headline="TWIN 96 m CRANES CARRY ROBOT SHEARS"
                    drawingNumber="BPE-39-47"
                    tone="obsidian-lab"
                  >
                    <RemoteDeconstructionCraneSim />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (18.7s): Mobile Tool Platform & Remote Surgery — 4 shots (~4.68s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02_demolition_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_18.mp4"
                    imageSrc="media/ep39/broll_18_poster.jpg"
                    fieldStamp="REMOTE HYDRAULIC SHEARS · SLICING THE 1986 MAMMOTH BEAM"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_nsc_arch.png"
                      label="ZERO HUMAN WELDERS"
                      sublabel="GUIDED FROM SHIELDED BUNKERS"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02_mobile_tool_card",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MOBILE TOOL PLATFORM · 3 CARRIAGES"
                    headline="REMOTE SHEARS, DRILLS & CRUSHERS"
                    drawingNumber="BPE-39-48"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_nsc_arch.png")}
                        style={{ width: 540, height: 220, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.62))" }}
                      />
                      <div style={{ display: "flex", alignItems: "stretch", justifyContent: "center", gap: 32, width: "100%" }}>
                        <BlueprintSpecCard eyebrow="CRANE TRACKS" title="6 PARALLEL RAILS" statBadge="96 m BRIDGES" accent="brass" width={370} revealStartFrame={2}>
                          Straddle the entire 1986 sarcophagus footprint with full 3-axis overhead reach.
                        </BlueprintSpecCard>
                        <BlueprintSpecCard eyebrow="TOOL PLATFORM" title="SHEARS & DRILLS" statBadge="50 t LIFT" accent="brass" width={370} revealStartFrame={5}>
                          Precision-cuts unstable 1986 roof pipes and transfers sections to shielded waste boxes.
                        </BlueprintSpecCard>
                        <BlueprintSpecCard eyebrow="CREW SAFETY" title="SHIELDED BUNKER" statBadge="0 DIRECT DOSE" accent="brass" width={370} revealStartFrame={8}>
                          Operators control every cut remotely behind thick reinforced concrete shielding walls.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b02_crane_sim_cut",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SURGICAL DECONSTRUCTION"
                    headline="STABILIZING THE 1986 RUINS PIECE BY PIECE"
                    drawingNumber="BPE-39-49"
                    tone="obsidian-lab"
                  >
                    <RemoteDeconstructionCraneSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b02_envelope_chart",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="100-YEAR EXTREME DESIGN ENVELOPE"
                    headline="RATED FOR TORNADOES & M6.0 QUAKES"
                    drawingNumber="BPE-39-50"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <BlueprintBarChart
                        title="NSC EXTREME HAZARD RATING SUMMARY"
                        subtitle="STRUCTURAL & ENVIRONMENTAL DESIGN SPEC (EBRD / NOVARKA)"
                        maxValue={100}
                        width={860}
                        height={440}
                        rows={[
                          { label: "DESIGN LIFESPAN (100 YEARS)", value: 100, displayValue: "100 YRS", tone: "cyan" },
                          { label: "TEMPERATURE SWING (-43 °C TO +45 °C)", value: 88, displayValue: "88 °C", tone: "brass" },
                          { label: "TORNADO RATING (CLASS-3 · 330 km/h)", value: 92, displayValue: "CLASS-3", tone: "cyan" },
                          { label: "SEISMIC RATING (MAGNITUDE 6.0)", value: 78, displayValue: "M6.0", tone: "brass" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, width: 420 }}>
                        <Img
                          src={staticFile("media/ep39/cutout_nsc_arch.png")}
                          style={{ width: 400, height: 290, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.65))" }}
                        />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 18, fontWeight: 700, color: V10_COLORS.brass, textAlign: "center" }}>
                          €2.15 BILLION GLOBAL EFFORT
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

        {/* BEAT 03A (10.9s): Real-World 2025 Breach Test — 3 shots (~3.62s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03a_winter_broll",
                startFrame: g2a[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_13.mp4"
                    imageSrc="media/ep39/broll_13_poster.jpg"
                    fieldStamp="FEBRUARY 2025 · EXTERNAL STRIKE BREACHED BOTH ARCH SKINS"
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="REAL-WORLD STRESS TEST"
                      value="15 m² BREACH"
                      sublabel="PUNCTURED OUTER & INNER SHELLS · LOST AIR SEAL"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03a_breach_flap",
                startFrame: g2a[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PRESSURE ENVELOPE VULNERABILITY"
                    headline="BREAK THE SEAL & HUMIDITY RETURNS"
                    drawingNumber="BPE-39-51"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="2025 SHELL OPENING"
                        fromValue="00 m²"
                        toValue="15 m²"
                        flipFrame={3}
                        accent="crimson"
                        width={450}
                        fontSize={70}
                      />
                      <BlueprintSpecCard
                        eyebrow="2026 INTERNATIONAL REPAIR"
                        title="RESTORING THE 40% RH BARRIER"
                        statBadge="ACTIVE FIX"
                        accent="brass"
                        width={600}
                        revealStartFrame={5}
                      >
                        When external impact compromised the pressurized annulus, EBRD donors backed an urgent repair program to reseal both skins.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b03a_dry_air_sim_recap",
                startFrame: Math.max(g2a[1] + 66, g2a[2] - 24),
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE HEARTBEAT OF THE ARCH"
                    headline="DRY AIR STOPS RUST"
                    drawingNumber="BPE-39-52"
                    tone="cyanotype"
                  >
                    <AnnulusDryAirCorrosionSim />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03B (10.9s): Living Machine vs Dead Concrete — 3 shots (~3.62s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03b_living_versus",
                startFrame: g2b[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="MEGA-ENGINEERING LESSON"
                    headline="DEAD TOMB vs LIVING DRY-AIR MACHINE"
                    drawingNumber="BPE-39-53"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep39/cutout_annulus_wall.png"
                    leftCard={{
                      eyebrow: "STATIC CONCRETE LID",
                      title: "PASSIVE DECAY OVER DECADES",
                      statBadge: "20–30 YRS",
                      accent: "crimson",
                      debunked: true,
                      body: "Unmonitored concrete cracks, leaks rain, and rots buried steel until structural failure forces emergency intervention.",
                    }}
                    rightCard={{
                      eyebrow: "ACTIVE CONTAINMENT MACHINE",
                      title: "BREATHES DRY AIR EVERY DAY",
                      statBadge: "100 YRS",
                      accent: "brass",
                      body: "Maintains <40% humidity, +50 Pa inward pressure, and robotic overhead dismantling for a full century.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_b03b_robot_broll_2",
                startFrame: g2b[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_15.mp4"
                    imageSrc="media/ep39/broll_15_poster.jpg"
                    fieldStamp="ACTIVE ENGINEERING · MAINTAINING THE SEAL FOR GENERATIONS"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_nsc_arch.png"
                      label="LIVING MACHINE"
                      sublabel="BREATHES <40% DRY AIR DAILY"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03b_summary_plate",
                startFrame: g2b[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_21.mp4"
                    imageSrc="media/ep39/broll_21_poster.jpg"
                    fieldStamp="CHERNOBYL NEW SAFE CONFINEMENT · 36,000 t MOVED ON PTFE TEFLON"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="FOUR-PART BREAKTHROUGH"
                      value="100-YR ARCH"
                      sublabel="OFF-SITE · PTFE μ=0.04 · <40% RH · TWIN 50 t CRANES"
                      position="bottom-left"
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

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (20.8s): Final Summary & End-Screen Curiosity Bridge — 4 shots (~5.2s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_summary_spec",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CHERNOBYL ARCH · COMPLETE ENGINEERING SPEC"
                    headline="36,000 t · 327 m · 1,440 t PUSH"
                    drawingNumber="BPE-39-54"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_ptfe_skid.png")}
                        style={{ width: 520, height: 215, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.62))" }}
                      />
                      <div style={{ display: "flex", alignItems: "stretch", justifyContent: "center", gap: 32, width: "100%" }}>
                        <BlueprintSpecCard eyebrow="TEFLON SLIDE" title="μ = 0.04 PTFE" statBadge="23,760 t SAVED" accent="brass" width={370} revealStartFrame={2}>
                          116 skid shoes and 224 laser-synced hydraulic jacks glided the arch 60 cm per stroke.
                        </BlueprintSpecCard>
                        <BlueprintSpecCard eyebrow="DRY-AIR SKIN" title="<40% HUMIDITY" statBadge="+50 Pa SEAL" accent="brass" width={370} revealStartFrame={5}>
                          12 m double-skin dehumidified cavity halts carbon steel rust for 100 years without paint.
                        </BlueprintSpecCard>
                        <BlueprintSpecCard eyebrow="REMOTE CRANES" title="2 × 50 t HOISTS" statBadge="ZERO DOSE" accent="brass" width={370} revealStartFrame={8}>
                          Twin 96 m automated overhead cranes dismantle the 1986 Mammoth Beam safely from outside.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_arch_cad_finale",
                startFrame: g3[1],
                render: () => <ChernobylArchCutawayCad3D focus="arch" />,
              },
              {
                id: "ch06_b04_end_bridge_plate",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="UP NEXT ON BLUEPRINT EARTH"
                    headline="HOW 900 JACKS SAVE A SINKING AIRPORT"
                    drawingNumber="BPE-39-NEXT"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_ptfe_skid.png")}
                        style={{ width: 500, height: 340, objectFit: "contain", filter: "drop-shadow(0 22px 34px rgba(0,0,0,0.72))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="WATCH NEXT · GROUND MECHANICS"
                        title="420 METERS OF SINKING OSAKA BAY MUD"
                        statBadge="900 JACKS"
                        accent="brass"
                        width={600}
                        revealStartFrame={4}
                      >
                        From sliding 36,000 tons horizontally on Teflon to jacking up a 1.7 km airport sinking 11.5 meters into the sea.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_closing_plate",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep39/plate_01_nsc_sliding.jpg"
                    fieldStamp="BLUEPRINT EARTH · EXTREME ENGINEERING & HIDDEN SYSTEMS"
                  >
                    <BrollKineticStatPill
                      eyebrow="CONTINUE WATCHING"
                      value="OSAKA BAY ->"
                      sublabel="THE $20B AIRPORT SINKING INTO THE OCEAN"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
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
