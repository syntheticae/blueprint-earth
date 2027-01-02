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
import { buildShotGrid, getEp42Chapter } from "./ep42Data";
import { AirBubblerHeelingHullCad3D, IcebreakerSpoonBowCad3D } from "./Ep42Cad3D";
import { DoubleActingAzipodSim } from "./Ep42Sims";

const TRANS = 16;

export const Ep42Chapter06: React.FC = () => {
  const ch = getEp42Chapter("ch06");
  const splitBeats = ch.beats;
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+4+4+3+3 = 18 shots (all holds < 6.0s)
  // 7 live B-roll clips: ALL 2nd uses from Ch02/Ch03/Ch04 w/ startFromSec=1.2 (05, 10, 15, 19, 13, 20, 21)
  // ZERO overlap with Ch05!
  const g0 = buildShotGrid(seqDur[0] ?? 420, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 500, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 440, 4);
  const g3 = buildShotGrid(seqDur[3] ?? 260, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 320, 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 420) + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 420) + (seqDur[1] ?? 500) + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Ductile-to-Brittle Cliff Below -20 °C & Titanic -2 °C Lesson */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 420}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_charpy_sim",
                startFrame: g0[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="POLAR METALLURGY · CHARPY IMPACT CURVE"
                    headline="CARBON STEEL TURNS TO GLASS AT -20 °C"
                    drawingNumber="BPE-42-50"
                    tone="obsidian-lab"
                  >
                    <DoubleActingAzipodSim mode="charpy_steel" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b01_broken_slabs_reuse",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_05.mp4"
                    imageSrc="media/ep42/broll_05_poster.jpg"
                    fieldStamp="DUCTILE-TO-BRITTLE TRANSITION · TITANIC PLATE SPLIT AT -2 °C"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="CARBON STEEL BRITTLE CLIFF"
                      value="-20 °C"
                      sublabel="HIGH-SULFUR TITANIC PLATES FRACTURED AT -2 °C"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_steel_versus",
                startFrame: g0[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="SUB-ZERO FRACTURE TOUGHNESS"
                    headline="CARBON PLATE vs POLAR NICKEL ALLOY"
                    drawingNumber="BPE-42-51"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep42/cutout_spoon_bow.png"
                    leftCard={{
                      eyebrow: "ORDINARY CARBON SHIP PLATE",
                      title: "CLEAVES LIKE GLASS IN COLD SEAS",
                      statBadge: "< -20 °C CLIFF",
                      accent: "crimson",
                      debunked: true,
                      body: "Bends safely in tropical harbors yet loses impact toughness rapidly below freezing, propagating brittle cracks.",
                    }}
                    rightCard={{
                      eyebrow: "POLAR CLASS NICKEL-ALLOYED STEEL",
                      title: "ABSORBS RIDGE IMPACTS AT -60 °C",
                      statBadge: "50 mm ARMOR",
                      accent: "brass",
                      body: "Fine-grained nickel-alloyed EH36/PC1 plates stay ductile in deep polar winter without brittle cleavage.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_b01_steel_sparks_reuse",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_20.mp4"
                    imageSrc="media/ep42/broll_20_poster.jpg"
                    fieldStamp="METALLURGICAL IMPACT TESTING · FINE-GRAINED NICKEL ALLOY WELDING"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: International Polar Class PC1 — 50 mm Nickel-Alloyed Belt & 400 mm Ribcage */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 500}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02_iacs_proof_card",
                startFrame: g1[0],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="INTERNATIONAL POLAR CLASS RULES · UR I2 / PC1"
                    dateLabel="YEAR-ROUND MULTI-YEAR ARCTIC ICE STANDARD"
                    headline="50 mm ICE-BELT PLATE & 400 mm TRANSVERSE FRAMES"
                    citation="IACS Unified Requirements for Polar Class Ships · Charpy V-Notch -60 °C Grade"
                    quoteLines={[
                      "Heavy polar ice belts weld 50 mm fine-grained nickel-alloyed steel",
                      "certified against brittle fracture down to -60 °C, backed by dense",
                      "400 mm transverse framing so the forefoot behaves like a steel ribcage.",
                    ]}
                    highlightPhrase="certified against brittle fracture down to -60 °C"
                    companionStickerSrc="media/ep42/cutout_spoon_bow.png"
                    pointerLabel="50 mm NICKEL-ALLOY BELT"
                  />
                ),
              },
              {
                id: "ch06_b02_shipyard_reuse",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_19.mp4"
                    imageSrc="media/ep42/broll_19_poster.jpg"
                    fieldStamp="FORGED STEEL RIBCAGE · 400 mm TRANSVERSE FRAME SPACING"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="POLAR CLASS PC1 ARMOR"
                      value="50 mm · -60 °C"
                      sublabel="400 mm DENSE INTERNAL RIBS RESIST MULTI-YEAR RIDGES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02_armor_flap",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="INTERNAL FOREFOOT STRUCTURE"
                    headline="50 mm NICKEL PLATE + 400 mm RIB SPACING"
                    drawingNumber="BPE-42-52"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 370, height: 285, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="CERTIFIED IMPACT TEMP"
                        fromValue="-20 °C"
                        toValue="-60 °C"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="ZERO RIDGE BUCKLING"
                        title="400 mm FORGED STEEL RIBCAGE"
                        statBadge="50 mm BELT"
                        accent="brass"
                        width={450}
                        revealStartFrame={3}
                      >
                        Dense transverse frames spaced barely an arm's length apart back the entire waterline ice belt against massive impacts.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b02_ridge_reuse",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_10.mp4"
                    imageSrc="media/ep42/broll_10_poster.jpg"
                    fieldStamp="MULTI-YEAR ARCTIC RIDGE · ZERO HULL BUCKLING AT -60 °C"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: System Synthesis — Turning the Ocean's Own Physics Against Ice */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 440}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_air_bubbles_reuse",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_13.mp4"
                    imageSrc="media/ep42/broll_13_poster.jpg"
                    fieldStamp="SYSTEM SYNTHESIS · CLIMB · SNAP · FLUSH · REVERSE"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep42/cutout_heeling_bubbler.png"
                      label="4 SYSTEMS"
                      sublabel="PHYSICS OVER FORCE"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03_spoon_cad_encore",
                startFrame: g2[1],
                render: () => <IcebreakerSpoonBowCad3D />,
              },
              {
                id: "ch06_b03_polar_horizon_reuse",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_21.mp4"
                    imageSrc="media/ep42/broll_21_poster.jpg"
                    fieldStamp="EVERY SYSTEM TURNS THE OCEAN'S OWN PHYSICS AGAINST THE ICE"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
              {
                id: "ch06_b03_bubbler_cad_encore",
                startFrame: g2[3],
                render: () => <AirBubblerHeelingHullCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: End-Screen Bridge — 50 mm Steel Turns Weight Into a Lever */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 260}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_weight_lever_versus",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="FROZEN SEA vs LIQUID WALL"
                    headline="50 mm STEEL BEATS ICE — NOT FREAK WAVES"
                    drawingNumber="BPE-42-53"
                    tone="obsidian-lab"
                    rightRevealStartFrame={4}
                    cutoutSrc="media/ep42/cutout_spoon_bow.png"
                    leftCard={{
                      eyebrow: "POLAR ICEBREAKERS (EP42)",
                      title: "WEIGHT TURNED INTO A 20° LEVER",
                      statBadge: "3.0 m ICE",
                      accent: "brass",
                      body: "Uses 50 mm nickel-alloyed steel, 0.7 MPa bending, air curtains, and 45 MW Azipods to defeat frozen seas.",
                    }}
                    rightCard={{
                      eyebrow: "WATCH NEXT · ROGUE WAVES",
                      title: "30 m WALL OF LIQUID OCEAN",
                      statBadge: "100,000 t SHIP",
                      accent: "crimson",
                      body: "Out in open water, one freak 30 m wave can suspend a giant cargo hull mid-crest and snap it past yield.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_b04_winter_swells_reuse",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_15.mp4"
                    imageSrc="media/ep42/broll_15_poster.jpg"
                    fieldStamp="OPEN OCEAN EXTREME LOADING · HOGGING & SAGGING HULL FAILURE"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="OPEN-WATER EXTREME"
                      value="30 m WAVE"
                      sublabel="BENDS 100,000-TON CARGO HULLS PAST YIELD LIMIT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b04_charpy_recap",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STRUCTURAL LIMITS AT SEA"
                    headline="-60 °C ICE ARMOR TO 30 m ROGUE WAVES"
                    drawingNumber="BPE-42-54"
                    tone="obsidian-lab"
                  >
                    <DoubleActingAzipodSim mode="charpy_steel" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: 10s End-Screen Curiosity Bridge — Rogue Waves */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 320}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b05_rogue_wave_card",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CONTINUE THE MARITIME ENGINEERING SERIES"
                    headline="HOW ROGUE WAVES SNAP 100,000-TON SHIPS"
                    drawingNumber="BPE-42-55"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_azipod_thruster.png")}
                        style={{ width: 320, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="UP NEXT ON BLUEPRINT EARTH"
                        title="ROGUE WAVE HULL BENDING PHYSICS"
                        statBadge="WATCH NEXT"
                        accent="brass"
                        width={580}
                        revealStartFrame={2}
                      >
                        See how a single 30-meter freak ocean wave pushes giant steel cargo hulls straight past their structural yield limit.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b05_plate_outro",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep42/plate_01_arctic_icebreaker.jpg"
                    fieldStamp="BLUEPRINT EARTH · EP42 POLAR ICEBREAKER HULL PHYSICS"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch06_b05_end_cad_hold",
                startFrame: g4[2],
                render: () => <IcebreakerSpoonBowCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
