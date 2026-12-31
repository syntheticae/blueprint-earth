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
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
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
import { buildShotGrid, getEp32Chapter } from "./ep32Data";
import { CometFuselageCad3D } from "./Ep32Cad3D";
import { FatigueAndTearStopperSim, StressConcentrationCrackSim } from "./Ep32Sims";
import { EP32_SPECIMEN_STAGES, renderEp32SpecimenSvg } from "./Ep32Specimen";

const TRANS = 16;

export const Ep32Chapter06: React.FC = () => {
  const ch = getEp32Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats [19.5, 13.5, 12.3, 18.6, 12.1, 12.1] -> 4+3+3+4+3+2 = 19 shots (ALL <= 6.05s; B-roll <= 4.88s; broll_18 @ 4.03s <= 4.47s)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 3);
  const g5 = buildShotGrid(seqDur[5], 2);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (19.5s -> 4 shots @ 4.88s): Comet 4, Boeing 707 & Forged Oval Frames */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_factory_plate",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep32/plate_03_modern_fuselage_factory.jpg"
                    fieldStamp="POST-1955 REDESIGN · FORGED OVAL WINDOWS & THICK DOUBLERS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CORNER RADIUS RULE"
                      value="R >= 75 mm"
                      sublabel="SLASHES PEAK EDGE STRESS BY OVER HALF"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_oval_flow_sim",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SMOOTH LOAD DEFLECTION"
                    headline="OVAL CURVES KILL 90° STRESS SPIKES"
                    drawingNumber="BPE-32-33"
                  >
                    <StressConcentrationCrackSim mode="oval_flow" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b01_modern_787_stagger",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_17_modern_787_fuselage.mp4"
                    imageSrc="media/ep32/broll_17_modern_787_fuselage_poster.jpg"
                    fieldStamp="COMET 4 · BOEING 707 · EVERY JETLINER BUILT SINCE"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollStickerCallout
                      label="FORGED OVAL RING"
                      sublabel="ZERO SHARP 90° CUTOUTS"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep32/cutout_oval_window.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_cad_oval_intro",
                startFrame: g0[3],
                render: () => <CometFuselageCad3D focus="oval" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02 (13.5s -> 3 shots @ 4.5s): 3-Pane Acrylic Window + 1 mm Breather Hole */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02_breather_spec_card",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TRIPLE-PANE REDUNDANCY"
                    headline="1 mm PINHOLE SAVES THE BACKUP PANE"
                    drawingNumber="BPE-32-34"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%", height: "100%", padding: "0 44px" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard
                          eyebrow="RETIRED 1954 DESIGN"
                          title="SINGLE SQUARE CUTOUT"
                          statBadge="NO ARRESTOR"
                          debunked
                          accent="crimson"
                          width={460}
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 19, color: "rgba(248,250,253,0.88)", lineHeight: 1.4 }}>
                            Sharp 90° corners plus punched rivets created an unstoppable failure chain across continuous 0.71 mm aluminum skin.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                      <Img
                        src={staticFile("media/ep32/cutout_oval_window.png")}
                        style={{ width: 240, height: 290, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard
                          eyebrow="MODERN 3-PANE ASSEMBLY"
                          title="1 mm BREATHER HOLE"
                          statBadge="FAIL-SAFE BACKUP"
                          accent="brass"
                          width={460}
                          revealStartFrame={6}
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 19, color: "rgba(248,250,253,0.88)", lineHeight: 1.4 }}>
                            Equalizes cabin pressure onto the thick outer acrylic shield while keeping the middle pane unstressed as an instant spare.
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", top: 6, right: 10, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="underline" width={160} height={24} color={V10_COLORS.brass} startFrame={10} />
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b02_microscope_ndt_stagger",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_15_microscope_alloy.mp4"
                    imageSrc="media/ep32/broll_15_microscope_alloy_poster.jpg"
                    fieldStamp="FAIL-SAFE DAMAGE TOLERANCE · INSPECT BEFORE CRITICALITY"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="3-PANE CABIN GLASS"
                      value="1 mm HOLE"
                      sublabel="KEEPS MIDDLE STRUCTURAL PANE UNLOADED"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02_cad_oval_barrel",
                startFrame: g1[2],
                render: () => <CometFuselageCad3D focus="oval" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 03 (12.3s -> 3 shots @ 4.1s): Fail-Safe Damage Tolerance Philosophy */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_tear_stopper_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CIRCUMFERENTIAL CRACK ARRESTORS"
                    headline="50 cm STRAPS HALT RUNNING SKIN TEARS"
                    drawingNumber="BPE-32-35"
                  >
                    <FatigueAndTearStopperSim mode="tear_stopper" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b03_specimen_s3",
                startFrame: g2[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-32"
                    specimenName="COMET PRESSURIZED BARREL"
                    stages={EP32_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.18}
                    renderSpecimenSvg={renderEp32SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch06_b03_microscope_slide_stagger",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_16_microscope_slide.mp4"
                    imageSrc="media/ep32/broll_16_microscope_slide_poster.jpg"
                    fieldStamp="EDDY-CURRENT & ULTRASONIC INSPECTIONS · ZERO SURPRISES"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="FAIL-SAFE PHILOSOPHY"
                      value="50 cm BAYS"
                      sublabel="CRACKS ARREST BEFORE REACHING CRITICAL LENGTH"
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

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04 (18.6s -> 4 shots @ 4.65s < 4.97s!): Circumferential Titanium Tear-Stopper Straps */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_versus_unzip_flap",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHEN A CRACK HITS A FRAME"
                    headline="1954 HULL UNZIP vs 90° VENT FLAP"
                    drawingNumber="BPE-32-36"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "1954 COMET 1 SKIN",
                      title: "0.03 s FULL UNZIP",
                      statBadge: "CATASTROPHIC",
                      debunked: true,
                      accent: "crimson",
                      body: "Unbroken thin alloy let a 30 mm corner crack sprint longitudinally down the entire crown at 1,000 m/s.",
                    }}
                    rightCard={{
                      eyebrow: "MODERN TEAR-STOPPER",
                      title: "90° SAFE VENT FLAP",
                      statBadge: "CONTROLLED DESCENT",
                      accent: "brass",
                      body: "Thickened circumferential straps turn a running crack sideways to peel a small bay flap and bleed pressure safely.",
                    }}
                    cutoutSrc="media/ep32/cutout_oval_window.png"
                    cutoutWidth={250}
                    cutoutHeight={290}
                  />
                ),
              },
              {
                id: "ch06_b04_prop_contrast_stagger",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_06_prop_plane_window.mp4"
                    imageSrc="media/ep32/broll_06_prop_plane_window_poster.jpg"
                    fieldStamp="70 YEARS OF SAFE JET TRAVEL · BORN IN A 1954 TANK"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="SAFE DECOMPRESSION"
                      value="90° TURN"
                      sublabel="OXYGEN MASKS DROP · PILOTS DESCEND SAFELY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b04_cad_oval_close",
                startFrame: g3[2],
                render: () => <CometFuselageCad3D focus="oval" />,
              },
              {
                id: "ch06_b04_ship_bow_stagger",
                startFrame: g3[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_10_salvage_ship_bow.mp4"
                    imageSrc="media/ep32/broll_10_salvage_ship_bow_poster.jpg"
                    fieldStamp="FROM 150 m MEDITERRANEAN SALVAGE TO MODERN SAFETY"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollStickerCallout
                      label="1954 WATER TANK"
                      sublabel="REWRITING FLIGHT PHYSICS"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep32/cutout_water_tank_rig.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05 (12.1s -> 3 shots @ 4.03s <= 4.47s): 90° Controlled Decompression Flap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b05_flap_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CONTROLLED VENTING"
                    headline="CRACK TURNS 90° INTO A SAFE FLAP"
                    drawingNumber="BPE-32-36B"
                  >
                    <FatigueAndTearStopperSim mode="tear_stopper" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b05_modern_nose_broll",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep32/broll_18_modern_jet_nose_on.mp4"
                    imageSrc="media/ep32/broll_18_modern_jet_nose_on_poster.jpg"
                    fieldStamp="BOEING 787 & AIRBUS A350 · COMPOSITE BARRELS STILL USE OVALS"
                    loopVideo={false}
                    startFromSec={0.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="CARBON-FIBER JETS"
                      value="STILL OVAL"
                      sublabel="TAMES INTER-LAMINAR SHEAR AROUND FIBERS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b05_oval_reprise",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COMPOSITE AIRFRAMES"
                    headline="787 & A350 KEEP SMOOTH OVALS"
                    drawingNumber="BPE-32-36C"
                  >
                    <StressConcentrationCrackSim mode="oval_flow" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 06 (12.1s -> 2 shots @ 6.05s): Finale — Legacy of One Broken Corner */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b06_finale_splitflap",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE LEGACY OF ONE BROKEN CORNER"
                    headline="WHY EVERY AIRPLANE WINDOW CURVES TODAY"
                    drawingNumber="BPE-32-37"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 40, padding: "18px 34px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep32/cutout_oval_window.png")} style={{ width: 210, height: 250, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            DAMAGE-TOLERANT AEROSPACE STANDARD // 1955–PRESENT
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05, marginBottom: 10 }}>
                            CURVED CORNERS + TEAR-STOPPERS + BREATHER HOLES
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 20, color: "rgba(248,250,253,0.86)", lineHeight: 1.35 }}>
                            Sir Arnold Hall's submerged steel tank proved that geometry controls fracture — protecting billions of passengers at 11 km altitude every year.
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 36 }}>
                        <BlueprintSplitFlap label="PEAK CORNER Kt" fromValue="7.4×" toValue="2.2×" accent="brass" flipFrame={4} width={440} fontSize={54} />
                        <BlueprintSplitFlap label="TEAR-STOPPER BAY" fromValue="FULL" toValue="50 cm" accent="brass" flipFrame={8} width={440} fontSize={54} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b06_factory_plate_end",
                startFrame: g5[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep32/plate_03_modern_fuselage_factory.jpg"
                    fieldStamp="BLUEPRINT EARTH // ENGINEERED FOR 11 km STRATOSPHERE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1954 → TODAY"
                      value="R >= 75 mm"
                      sublabel="ONE CURVED CORNER PROTECTS EVERY FLIGHT"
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
      </TransitionSeries>
    </AbsoluteFill>
  );
};
