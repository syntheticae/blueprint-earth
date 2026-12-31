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
import { PrimarySourceProofCard } from "../../components/v9/PrimarySourceProofCard";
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
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp30Chapter } from "./ep30Data";
import { TorqueStarAndGuyAnchorCad3D } from "./Ep30Cad3D";
import { IceGallopingTorqueSim } from "./Ep30Sims";

const TRANS = 16;

export const Ep30Chapter05: React.FC = () => {
  const ch = getEp30Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 3+2+4+4+4 = 17 shots (6 B-roll: 15 first-use + 05,06,12,13,14 staggered 2nd-use; 0 overlap with Ch04!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 2);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 4);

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
          { file: "audio/sfx/seismic_impact.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 45, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: g0[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Freezing Rain 35 mm Glaze Ice Airfoil & 8 m Cable Galloping */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01_freezing_ice_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_15_freezing_glaze_ice.mp4"
                    imageSrc="media/ep30/broll_15_freezing_glaze_ice_poster.jpg"
                    fieldStamp="WINTER FREEZING RAIN · 35 mm ASYMMETRIC GLAZE ICE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="GLAZE ICE RIDGE"
                      value="35 mm WING"
                      sublabel="TURNS ROUND WIRE INTO AN AIRFOIL"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_ice_gallop_sim",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AERODYNAMIC LIFT RESONANCE"
                    headline="ICE GALLOPING WHIPS 8 METERS HIGH"
                    drawingNumber="BPE-30-26"
                  >
                    <IceGallopingTorqueSim mode="ice_gallop" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b01_damper_compare",
                startFrame: g0[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="VIBRATION CONTROL"
                    headline="ICE GALLOPING vs STOCKBRIDGE DAMPERS"
                    drawingNumber="BPE-30-26B"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "CRESCENT ICE COATING",
                      title: "8 m GALLOP STROKES",
                      statBadge: "WELD FATIGUE",
                      debunked: true,
                      accent: "crimson",
                      body: "Windward glaze ice builds a lifting ridge on round cables, hammering slender mast legs with cyclic shocks.",
                    }}
                    rightCard={{
                      eyebrow: "TUNED BARBELL MASS",
                      title: "STOCKBRIDGE DAMPER",
                      statBadge: "OUT-OF-PHASE",
                      accent: "brass",
                      body: "Paired cast-iron bells flex short braided stems out of phase to cancel high-frequency buzz into warmth.",
                    }}
                    cutoutSrc="media/ep30/cutout_stockbridge_damper.png"
                    cutoutWidth={330}
                    cutoutHeight={210}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Live 3D CAD Stockbridge Damper Focus + Cable Buzz */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_wire_pulley_stagger",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_13_steel_wire_pulley.mp4"
                    imageSrc="media/ep30/broll_13_steel_wire_pulley_poster.jpg"
                    fieldStamp="HIGH-FREQUENCY AEOLIAN BUZZ · WELD FATIGUE HAZARD"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="STOCKBRIDGE DAMPER"
                      sublabel="BURNS VIBRATION INTO HARMLESS HEAT"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep30/cutout_stockbridge_damper.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_cad_damper",
                startFrame: g1[1],
                render: () => <TorqueStarAndGuyAnchorCad3D focus="damper" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 03: August 8, 1991 Warsaw 646 m Collapse */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03_red_cables_stagger",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_12_red_tower_cables.mp4"
                    imageSrc="media/ep30/broll_12_red_tower_cables_poster.jpg"
                    fieldStamp="SYMMETRICAL TENSION BALANCE · ZERO BASE SPIN RESISTANCE"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PIN VULNERABILITY"
                      value="ZERO TWIST"
                      sublabel="CONICAL BASE CAN'T RESIST SPIN"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_warsaw_plate_reprise",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep30/plate_03_warsaw_field.jpg"
                    fieldStamp="AUGUST 8, 1991 · KONSTANTYNÓW, POLAND · 646 m MAST"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WORLD RECORD MAST"
                      value="646 m"
                      sublabel="TALLEST STRUCTURE ON EARTH (1974–1991)"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_warsaw_inquiry",
                startFrame: g2[2],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="POLISH TECHNICAL COMMISSION · WARSAW MAST"
                    dateLabel="AUGUST 8, 1991"
                    headline="WHY WARSAW SNAPPED DURING A ROUTINE GUY SWAP"
                    quoteLines={[
                      "Two top-level guy strands on the same mast face were released",
                      "in gusty wind, twisting and snapping the 646 m shaft in half.",
                    ]}
                    highlightPhrase="twisting and snapping the 646 m shaft"
                    citation="FORENSIC COLLAPSE FINDING · 646.38 m"
                    companionStickerSrc="media/ep30/cutout_johnny_ball.png"
                  />
                ),
              },
              {
                id: "ch05_b03_golden_plain_stagger",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_05_golden_mast_plain.mp4"
                    imageSrc="media/ep30/broll_05_golden_mast_plain_poster.jpg"
                    fieldStamp="TORSIONAL BUCKLING · UNBALANCED UPPER GUY RELEASE"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FAILURE MODE"
                      value="TORSION"
                      sublabel="2 UPPER WIRES UNHOOKED ON ONE FACE"
                      position="bottom-left"
                      accent="crimson"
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

        {/* BEAT 04: Torsion Arrestor Sim + Live 3D CAD Star Arms */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_splitflaps_ice",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TWO SILENT KILLERS"
                    headline="ICE LIFT & UNBALANCED ROTATIONAL TWIST"
                    drawingNumber="BPE-30-27"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 44, padding: "18px 36px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep30/cutout_stockbridge_damper.png")} style={{ width: 280, height: 165, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            DYNAMIC HAZARDS // ICE GALLOPING + TORSION
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05 }}>
                            WHY VIBRATION DAMPERS & ANTI-TORQUE STARS SAVE MASTS
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
                        <BlueprintSplitFlap label="ICE RIDGE" fromValue="00 mm" toValue="35 mm" accent="brass" flipFrame={4} width={440} fontSize={58} />
                        <BlueprintSplitFlap label="GALLOP WHIP" fromValue="0 m" toValue="8 m" accent="brass" flipFrame={8} width={440} fontSize={58} />
                        <BlueprintSplitFlap label="WARSAW LOSS" fromValue="1974" toValue="1991" accent="crimson" flipFrame={12} width={440} fontSize={58} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_torsion_sim",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LOCKING OUT ROTATIONAL TWIST"
                    headline="STAR TORQUE ARRESTORS SPLIT DUAL CABLES"
                    drawingNumber="BPE-30-28"
                  >
                    <IceGallopingTorqueSim mode="torsion_arrestor" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_cad_star",
                startFrame: g3[2],
                render: () => <TorqueStarAndGuyAnchorCad3D focus="star" />,
              },
              {
                id: "ch05_b04_profile_sky_stagger",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_06_mast_profile_sky.mp4"
                    imageSrc="media/ep30/broll_06_mast_profile_sky_poster.jpg"
                    fieldStamp="CROWN STAR OUTRIGGERS · WIDE RESTORING LEVER ARM"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TORSION LOCK"
                      value="STAR ARMS"
                      sublabel="DUAL SPLIT STRANDS STOP SPINNING"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: RF Truss B-Roll + Bridge to Chapter 06 Efficiency Payoff */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b05_rf_truss_stagger",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_14_rf_truss_field.mp4"
                    imageSrc="media/ep30/broll_14_rf_truss_field_poster.jpg"
                    fieldStamp="SEQUENTIAL GUY SWAPS · MODERN ANTI-TORQUE RIGGING"
                    startFromSec={1.4}
                    preset="dolly-out"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NEXT: CHAPTER 06"
                      value=">100×"
                      sublabel="STEEL EFFICIENCY vs SKYSCRAPERS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b05_torsion_sim_reprise",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CROWN GEOMETRY"
                    headline="OUTRIGGERS TURN GUY CABLES INTO BRAKES"
                    drawingNumber="BPE-30-29"
                  >
                    <IceGallopingTorqueSim mode="torsion_arrestor" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b05_cad_star_reprise",
                startFrame: g4[2],
                render: () => <TorqueStarAndGuyAnchorCad3D focus="star" />,
              },
              {
                id: "ch05_b05_swap_rule_compare",
                startFrame: g4[3],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="POST-1991 RIGGING PROTOCOL"
                    headline="ONE WIRE AT A TIME + DUAL STAR ARMS"
                    drawingNumber="BPE-30-29B"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "1991 WARSAW LESSON",
                      title: "2 UNHOOKED STRANDS",
                      statBadge: "TORSION SNAP",
                      debunked: true,
                      accent: "crimson",
                      body: "Simultaneous release on one face stripped upper torsional balance across a 646 m pivoted column.",
                    }}
                    rightCard={{
                      eyebrow: "MODERN CROWN LOCK",
                      title: "SPLIT STAR OUTRIGGERS",
                      statBadge: "ZERO SPIN",
                      accent: "brass",
                      body: "Wide steel brackets anchor dual offset guys so every millimeter of twist meets an instant restoring pull.",
                    }}
                    cutoutSrc="media/ep30/cutout_stockbridge_damper.png"
                    cutoutWidth={330}
                    cutoutHeight={210}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
