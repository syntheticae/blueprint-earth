import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  AnnotatedCutawayOverlay,
  KineticMatchCutCard,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  SplitScreenEvidence,
  SupercriticalEnthalpySim,
  VisualMetaphorStage,
  matchCutZoom,
  shutterIrisWipe,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames, findWordFrame } from "../../lib/autoBeatTimeline";
import { buildShotGrid, clampShotStarts, getEp14Chapter, splitBeatAtSubMid, toLocalWordFrame } from "./ep14Data";
import { Ep14AudioBed } from "./Ep14AudioBed";

const TRANS = 16;

export const Ep14Chapter05: React.FC = () => {
  const ch = getEp14Chapter("ch05");
  const beats = splitBeatAtSubMid(ch.beats, 2, 0.48);
  const sequenceDurations = computeTransitionDurations(beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 4);
  const b1Grid = buildShotGrid(sequenceDurations[1], 3);
  const b2aGrid = buildShotGrid(sequenceDurations[2], 3);
  const b2bGrid = buildShotGrid(sequenceDurations[3], 4);
  const b3Grid = buildShotGrid(sequenceDurations[4], 2);

  const b0StartSec = beats[0].startFrame / 30;
  const b0EndSec = beats[0].endFrame / 30;
  const rawCritical = toLocalWordFrame(
    findWordFrame(ch.words, "critical point", b0StartSec, 30, b0Grid[1], b0EndSec),
    0,
    sequenceDurations[0],
    0.45,
  );
  const b0Shots = clampShotStarts([0, rawCritical, b0Grid[2], b0Grid[3]], sequenceDurations[0], 186, 100);

  return (
    <AbsoluteFill style={{ backgroundColor: "#142B47", overflow: "hidden" }}>
      <Ep14AudioBed
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        sequenceDurations={sequenceDurations}
        transitionFrames={TRANS}
        transitionTriggers={transitionTriggers}
      />

      <TransitionSeries>
        {/* BEAT 01: Why 500°C when water boils at 100°C? Crossing 374°C / 221 bar! (4 shots <= 5.5s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b0_steam_sky",
                startFrame: b0Shots[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_07_steam_plume_blue_sky.mp4"
                      imageSrc="media/ep14/plate_geothermal_plant_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch05-b0s0"
                    />
                    <KineticPhraseSlam
                      eyebrow="CHAPTER 05 • THERMODYNAMIC PAYOFF"
                      phrase="WHY DRILL TO 500°C?"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch05_b0_critical_card",
                startFrame: b0Shots[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="WATER PHASE BOUNDARY"
                    headline="374°C • 221 BAR"
                    subline="THE CRITICAL POINT OF THERMODYNAMICS"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
              {
                id: "ch05_b0_geyser_split",
                startFrame: b0Shots[2],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep14/plate_geothermal_plant_daylight.jpg"
                    mediaVideoSrc="media/ep14/broll_09_yellowstone_geyser_pd.mp4"
                    mediaTag="SHALLOW BOILING STEAM"
                    mediaMetric="100°C • LOW DENSITY"
                    evidenceTag="DEEP PRESSURIZED WATER"
                    evidenceHeadline="PHASE MERGE"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={56}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep14/plate_geothermal_plant_daylight.jpg")}
                        style={{ width: "100%", height: "100%", objectFit: "cover", border: "2px solid rgba(244,241,234,0.28)" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch05_b0_hero_rotor",
                startFrame: b0Shots[3],
                cutAccent: "flash",
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep14/empty_granite_canyon_daylight.jpg"
                    fgCutoutSrc="media/ep14/supercritical_turbine_rotor_cutout.png"
                    giantBackText="374°C"
                    giantFontSize={380}
                    giantTopPx={185}
                    topEyebrow="SUPERCRITICAL THRESHOLD"
                    topHeadline="4TH STATE OF WATER"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    lightingMode="daylight"
                    fgWidthPx={1160}
                    fgBottomPx={145}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: SupercriticalEnthalpySim — Liquid density + Gas viscosity (3 shots <= 5.6s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b1_sim",
                startFrame: b1Grid[0],
                render: () => (
                  <AnnotatedCutawayOverlay
                    imageSrc="media/ep14/plate_geothermal_plant_daylight.jpg"
                    eyebrow="SUPERCRITICAL PHASE DIAGRAM"
                    headline="LIQUID DENSITY • GAS FLOW"
                    lightingMode="daylight"
                    diagramBackdrop
                    accent={EDITORIAL.oxidizedBrass}
                  >
                    <SupercriticalEnthalpySim width={1160} height={450} mode="phase_shift" />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "ch05_b1_4th_state",
                startFrame: b1Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="BEYOND LIQUID & STEAM"
                    headline="SUPERCRITICAL"
                    subline="DENSE LIKE WATER • FLOWS EFFORTLESSLY LIKE GAS"
                    accent="#38BDF8"
                  />
                ),
              },
              {
                id: "ch05_b1_fractures",
                startFrame: b1Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_01_geothermal_reykjanes_steam.mp4"
                      imageSrc="media/ep14/empty_iceland_geothermal_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch05-b1c"
                    />
                    <KineticPhraseSlam
                      eyebrow="MICROSCOPIC GRANITE PORES"
                      phrase="ZERO SURFACE TENSION"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03A: 3,200 kJ/kg Enthalpy Jump — 5x to 10x More Electricity (3 shots <= 5.6s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b2a_sim_enthalpy",
                startFrame: b2aGrid[0],
                render: () => (
                  <AnnotatedCutawayOverlay
                    imageSrc="media/ep14/tour_coal_turbine_hall.jpg"
                    eyebrow="10× WELL ECONOMICS"
                    headline="4 MW VS 40 MW OUTPUT"
                    lightingMode="daylight"
                    diagramBackdrop
                    accent={EDITORIAL.oxidizedBrass}
                  >
                    <SupercriticalEnthalpySim width={1160} height={450} mode="output_jump" />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "ch05_b2a_3200kj",
                startFrame: b2aGrid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="ENTHALPY PER KILOGRAM"
                    headline="3,200 KJ/KG"
                    subline="5× TO 10× MORE ELECTRICITY THAN SHALLOW STEAM"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
              {
                id: "ch05_b2a_split_output",
                startFrame: b2aGrid[2],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep14/plate_geothermal_plant_daylight.jpg"
                    mediaVideoSrc="media/ep14/broll_07_steam_plume_blue_sky.mp4"
                    mediaTag="CONVENTIONAL WELL"
                    mediaMetric="4 MW"
                    evidenceTag="SUPERCRITICAL WELL"
                    evidenceHeadline="30–50 MW"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={58}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep14/supercritical_turbine_rotor_cutout.png")}
                        style={{ maxWidth: "90%", maxHeight: "82%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03B: Visual Metaphor — 1 Supercritical Well = 10 Offshore Wind Turbines on a Tennis Court! */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b2b_metaphor_wind",
                startFrame: b2bGrid[0],
                render: () => (
                  <VisualMetaphorStage
                    bgImageSrc="media/ep14/empty_iceland_geothermal_sky.jpg"
                    lightingMode="daylight"
                    eyebrow="HUMAN-SCALE POWER DENSITY"
                    headline="1 WELL = 10 WIND TURBINES"
                    relationBadge="24/7 BASELOAD"
                    mode="balance-beam"
                    phase2Frame={68}
                    leftObject={{
                      cutoutSrc: "media/ep14/supercritical_turbine_rotor_cutout.png",
                      label: "1 DEEP GEOTHERMAL WELL",
                      metric: "40 MW • 24/7",
                      widthPx: 390,
                    }}
                    rightObject={{
                      cutoutSrc: "media/ep14/offshore_wind_turbine_cutout.png",
                      label: "10× OFFSHORE TURBINES",
                      metric: "WIND DEPENDENT",
                      widthPx: 230,
                    }}
                  />
                ),
              },
              {
                id: "ch05_b2b_wind_broll",
                startFrame: b2bGrid[1],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_08_wind_turbines_daylight.mp4"
                      imageSrc="media/ep14/empty_iceland_geothermal_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch05-wind"
                    />
                    <KineticPhraseSlam
                      eyebrow="STEADY 24/7 OUTPUT"
                      phrase="10 GIANT TURBINES"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch05_b2b_tennis_card",
                startFrame: b2bGrid[2],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="SURFACE LAND FOOTPRINT"
                    headline="1 TENNIS COURT"
                    subline="40 MEGAWATTS CONSTANT ZERO-CARBON POWER"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch05_b2b_pad_plate",
                startFrame: b2bGrid[3],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/plate_geothermal_plant_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-right"
                      seed="ep14-ch05-pad"
                    />
                    <KineticPhraseSlam
                      eyebrow="COMPACT WELLHEAD PAD"
                      phrase="ZERO INTERMITTENCY"
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Hardware climax — 3,000 RPM forged turbine blades (2 shots <= 4.8s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b3_turbine_hall",
                startFrame: b3Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_coal_turbine_hall.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch05-hall"
                    />
                    <KineticPhraseSlam
                      eyebrow="PRECISION FORGED BLADES"
                      phrase="3,000 RPM STEAM"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch05_b3_rotor_split",
                startFrame: b3Grid[1],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep14/tour_coal_turbine_hall.jpg"
                    mediaTag="UTILITY GENERATOR HALL"
                    mediaMetric="500°C INPUT"
                    evidenceTag="HIGH-PRESSURE ROTOR"
                    evidenceHeadline="3,000 RPM"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={54}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep14/supercritical_turbine_rotor_cutout.png")}
                        style={{ maxWidth: "92%", maxHeight: "82%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
    </AbsoluteFill>
  );
};
