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
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp37Chapter } from "./ep37Data";

const TRANS = 16;

export const Ep37Chapter06: React.FC = () => {
  const ch = getEp37Chapter("ch06");
  // Split beat 2 (20.8s) using standard Math.round(ch.beats[2].durationFrames * 0.5) for stills parser alignment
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

  // 5 sequences -> 4 transitions (3+3+2+2+3 = 13 shots, live B-roll >= 35%)
  // Ch06 live B-roll (2nd staggered use, 0 overlap with Ch05): 04, 14, 16, 17, 18, 19
  const g0 = buildShotGrid(seqDur[0] ?? 220, 3);
  const g1Dur = seqDur[1] ?? 564;
  const g1 = [0, Math.round(g1Dur * 0.37), Math.round(g1Dur * 0.74)];
  const g2a = buildShotGrid(seqDur[2] ?? 160, 2);
  const g2b = buildShotGrid(seqDur[3] ?? 160, 2);
  const g3 = buildShotGrid(seqDur[4] ?? 240, 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 220) + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 220) + (seqDur[1] ?? 280) + (seqDur[2] ?? 160) + (seqDur[3] ?? 160) + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 2025 McMurtry Speirling Proves Inverted Driving for Real */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 220}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_inverted_plate_proof",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep37/plate_04_mcmurtry_inverted.jpg"
                    fieldStamp="2025 MILESTONE · ACTIVE-FAN ELECTRIC TRACK CAR DROVE UPSIDE DOWN"
                  >
                    <BrollKineticStatPill
                      eyebrow="2025 REAL PROOF"
                      value="McMURTRY SPEIRLING"
                      sublabel="FIRST CAR TO DRIVE INVERTED ON A ROTATING RIG"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_mcmurtry_proof_card",
                startFrame: g0[1],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="McMURTRY AUTOMOTIVE · INVERTED DOWNFORCE DEMONSTRATION"
                    dateLabel="APRIL 2025"
                    headline="2,000 kg OF ACTIVE FAN SUCTION AT ZERO SPEED"
                    quoteLines={[
                      "Twin high-speed electric fans evacuate air from beneath skirted carbon tunnels, generating 2,000 kg of static downforce at 0 km/h.",
                      "Rolled 180° inside a custom rotating rig and drove cleanly across an inverted surface at walking pace — eliminating the 160 km/h speed cliff.",
                    ]}
                    highlightPhrase="2,000 kg of static downforce at 0 km/h"
                    citation="McMurtry Automotive Engineering Release (April 2025, Gloucestershire, UK)"
                    companionStickerSrc="media/ep37/cutout_venturi_floor.png"
                    pointerLabel="PROVED 2025"
                  />
                ),
              },
              {
                id: "ch06_b01_circuit_stagger_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_04.mp4"
                    imageSrc="media/ep37/broll_04_poster.jpg"
                    fieldStamp="PASSIVE SPEED SUCTION vs ACTIVE ELECTRIC FAN VACUUM"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO SPEED CLIFF"
                      value="2,000 kg @ 0 km/h"
                      sublabel="ACTIVE FANS HOLD GRIP EVEN AT WALKING PACE"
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

        {/* BEAT 02: Active Twin Electric Fans vs Passive F1 Venturi Speed Dependence */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 280}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02_passive_vs_active",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="TWO WAYS TO BEAT GRAVITY"
                    headline="PASSIVE VENTURI vs ACTIVE FAN SUCTION"
                    drawingNumber="BPE-37-36"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep37/cutout_venturi_floor.png"
                    leftCard={{
                      eyebrow: "FORMULA ONE",
                      title: "PASSIVE SPEED SUCTION",
                      statBadge: ">= 160 km/h",
                      accent: "brass",
                      body: "Requires forward airspeed; lifting throttle below 160 km/h erases ceiling grip immediately.",
                    }}
                    rightCard={{
                      eyebrow: "McMURTRY SPEIRLING",
                      title: "TWIN ELECTRIC VACUUM FANS",
                      statBadge: "2,000 kg @ 0 km/h",
                      accent: "brass",
                      body: "Actively pumps air out under skirted tunnels, gripping inverted surfaces even at a crawl.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_b02_flap_2000kg",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STANDSTILL VACUUM CLAMP"
                    headline="2,000 kg OF SUCTION AT ZERO SPEED"
                    drawingNumber="BPE-37-37"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="STATIC FAN SUCTION"
                        fromValue="0 kg"
                        toValue="2,000 kg"
                        flipFrame={16}
                        accent="brass"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="2× CAR WEIGHT STANDING STILL"
                        title="INVERTED AT WALKING PACE"
                        statBadge="0 km/h"
                        accent="brass"
                        width={660}
                        revealStartFrame={6}
                      >
                        Decoupling underfloor vacuum from forward airspeed turned a 50-year aerodynamic thought experiment into filmed mechanical reality in 2025.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b02_cockpit_stagger_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_19.mp4"
                    imageSrc="media/ep37/broll_19_poster.jpg"
                    fieldStamp="INVERTED DRIVER CONTROL · STEADY SUCTION AT LOW CRAWL SPEED"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="PRESSURE PHYSICS"
                      value="SOLVED"
                      sublabel="SAME BERNOULLI + VACUUM PRINCIPLES BEYOND RACING"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03A: Real-World Spillover — Sealed EV Underbodies & Diffusers */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 160}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03a_ev_factory_broll",
                startFrame: g2a[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_18.mp4"
                    imageSrc="media/ep37/broll_18_poster.jpg"
                    fieldStamp="MODERN ELECTRIC VEHICLE MANUFACTURING · SMOOTH SEALED UNDERBODIES"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollStickerCallout
                      label="EV DIFFUSERS"
                      sublabel="SHRINK WAKE · EXTEND BATTERY RANGE"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={140}
                      stickerSrc="media/ep37/cutout_venturi_floor.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03a_ev_vs_turbine",
                startFrame: g2a[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="GROUND-EFFECT TECH OFF THE TRACK"
                    headline="EV UNDERBODIES & VENTURI TURBINES"
                    drawingNumber="BPE-37-38"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep37/cutout_f1_side.png"
                    leftCard={{
                      eyebrow: "ELECTRIC SEDANS",
                      title: "SEALED FLOOR + REAR DIFFUSER",
                      statBadge: "LOWER Cd",
                      accent: "brass",
                      body: "Smooth flat battery trays and compact diffusers cancel turbulent rear wake for extra range.",
                    }}
                    rightCard={{
                      eyebrow: "CLEAN ENERGY",
                      title: "SHROUDED VENTURI TURBINES",
                      statBadge: "+FLOW SPEED",
                      accent: "brass",
                      body: "Curved Venturi ducts accelerate light breeze across spinning rotors to harvest more watts.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03B: Shrouded Venturi Wind Turbines & Clean Energy Efficiency */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 160}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03b_wind_turbine_broll",
                startFrame: g2b[0],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_17.mp4"
                    imageSrc="media/ep37/broll_17_poster.jpg"
                    fieldStamp="VENTURI FLOW ACCELERATION · HARVESTING MORE ENERGY FROM LIGHT WINDS"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="FLUID CONTINUITY"
                      value="A₁v₁ = A₂v₂"
                      sublabel="SAME EQUATION POWERS WIND DUCTS & F1 FLOORS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03b_spillover_spec",
                startFrame: g2b[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AERODYNAMIC EFFICIENCY EVERYWHERE"
                    headline="SHAPING INVISIBLE AIR FOR FREE RANGE"
                    drawingNumber="BPE-37-39"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="PRESSURE RECOVERY"
                        title="CALMER WAKE = FREE KILOMETERS"
                        statBadge="EVERYDAY TECH"
                        accent="brass"
                        width={660}
                        revealStartFrame={6}
                      >
                        From smooth under-floor battery pans to curved turbine shrouds, managing low-pressure airflow quietly stretches energy efficiency across modern engineering.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep37/cutout_venturi_floor.png")}
                        style={{ width: 610, height: 340, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.58))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 10s End-Screen Curiosity Bridge -> US Navy EMALS 30-Ton Fighter Catapult */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_sparks_bridge_broll",
                startFrame: g3[0],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_16.mp4"
                    imageSrc="media/ep37/broll_16_poster.jpg"
                    fieldStamp="EXTREME ENGINEERING AT TIGHT MARGINS · UP NEXT ON BLUEPRINT EARTH"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="NEXT ENGINEERING PUZZLE"
                      value="0 -> 260 km/h"
                      sublabel="SLINGING A 30-TON FIGHTER JET IN JUST 90 METERS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b04_endscreen_bridge_card",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CONTINUE WATCHING · BLUEPRINT EARTH"
                    headline="30-TON FIGHTER TO 260 km/h IN 90 m"
                    drawingNumber="BPE-37-END"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "92%", gap: 26 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: 32 }}>
                        <BlueprintSpecCard
                          eyebrow="NEXT ON YOUR SCREEN"
                          title="121 MJ FLYWHEELS & LINEAR MOTORS"
                          statBadge="2.0 SECONDS"
                          accent="brass"
                          width={680}
                          revealStartFrame={4}
                        >
                          How electromagnetic carrier catapults accelerate 30 tons of fighter aircraft from zero to takeoff speed across 90 meters of steel deck without tearing the airframe apart.
                        </BlueprintSpecCard>
                        <BlueprintSplitFlap
                          label="LAUNCH SPEED"
                          fromValue="0 km/h"
                          toValue="260 km/h"
                          flipFrame={2}
                          accent="crimson"
                          width={460}
                          fontSize={64}
                        />
                      </div>
                      <div
                        style={{
                          width: "100%",
                          padding: "20px 32px",
                          backgroundColor: "rgba(8, 18, 34, 0.90)",
                          border: "2px solid rgba(56, 189, 248, 0.55)",
                          borderRadius: 10,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 32,
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 17, color: "#7DD3FC", fontWeight: 700, marginBottom: 10 }}>
                            90 m CARRIER DECK LINEAR ACCELERATION TRACK · 3.5G PEAK THRUST
                          </div>
                          <div style={{ width: "100%", height: 22, backgroundColor: "#1E293B", borderRadius: 11, overflow: "hidden", border: "1.5px solid #38BDF8" }}>
                            <div style={{ width: "86%", height: "100%", background: "linear-gradient(90deg, #38BDF8 0%, #F5C84B 72%, #D91E36 100%)" }} />
                          </div>
                        </div>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 22, fontWeight: 800, color: "#FFFFFF", backgroundColor: "#D91E36", padding: "10px 18px", borderRadius: 6, whiteSpace: "nowrap" }}>
                          WATCH NEXT: EMALS
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_endscreen_clean_out",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep37/broll_14.mp4"
                    imageSrc="media/ep37/broll_14_poster.jpg"
                    fieldStamp="NEXT ON BLUEPRINT EARTH · 30-TON FIGHTER JET CARRIER LAUNCH PHYSICS"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="WATCH NEXT"
                      value="EMALS CATAPULT"
                      sublabel="CLICK THE CARD ON YOUR SCREEN"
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
      </TransitionSeries>
    </AbsoluteFill>
  );
};
