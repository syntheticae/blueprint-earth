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
  MillimeterWaveWaveguideSim,
  MultiAngleShotDirector,
  SplitScreenEvidence,
  VisualMetaphorStage,
  blueprintFoldReveal,
  matchCutZoom,
  shutterIrisWipe,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames, findWordFrame } from "../../lib/autoBeatTimeline";
import { buildShotGrid, clampShotStarts, getEp14Chapter, splitBeatAtSubMid, toLocalWordFrame } from "./ep14Data";
import { Ep14AudioBed } from "./Ep14AudioBed";
import { Ep14WorkbenchDissection } from "./Ep14WorkbenchDissection";

const TRANS = 16;

export const Ep14Chapter03: React.FC = () => {
  const ch = getEp14Chapter("ch03");
  const beats = splitBeatAtSubMid(ch.beats, 2, 0.49);
  const sequenceDurations = computeTransitionDurations(beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 4);
  const b1Grid = buildShotGrid(sequenceDurations[1], 4);
  const b2aGrid = buildShotGrid(sequenceDurations[2], 3);
  const b2bGrid = buildShotGrid(sequenceDurations[3], 3);
  const b3Grid = buildShotGrid(sequenceDurations[4], 2);

  const b1StartSec = beats[1].startFrame / 30;
  const b1EndSec = beats[1].endFrame / 30;
  const rawLaser = toLocalWordFrame(findWordFrame(ch.words, "industrial laser", b1StartSec, 30, b1Grid[1], b1EndSec), 0, sequenceDurations[1], 0.28);
  const rawBlocks = toLocalWordFrame(findWordFrame(ch.words, "dust and glowing", b1StartSec, 30, b1Grid[2], b1EndSec), 0, sequenceDurations[1], 0.56);
  const b1Shots = clampShotStarts([0, rawLaser, rawBlocks, b1Grid[3]], sequenceDurations[1], 186, 105);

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
        {/* BEAT 01: Borrowing a 1 MW Fusion Gyrotron + Workbench #2 (Gyrotron Vacuum Tube Dissection!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b0_lab_broll",
                startFrame: b0Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_05_science_optics_lab.mp4"
                      imageSrc="media/ep14/tour_gyrotron_cleanroom_lab.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch03-b0s0"
                    />
                    <KineticPhraseSlam
                      eyebrow="CHAPTER 03 • FUSION PHYSICS"
                      phrase="BORROWED FROM TOKAMAKS"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch03_b0_cleanroom",
                startFrame: b0Grid[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_gyrotron_cleanroom_lab.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-right"
                      seed="ep14-ch03-b0s1"
                    />
                    <KineticPhraseSlam
                      eyebrow="50 YEARS OF RESEARCH"
                      phrase="1 MEGAWATT GYROTRON"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch03_b0_workbench_gyrotron",
                startFrame: b0Grid[2],
                cutAccent: "punch",
                render: () => (
                  <Ep14WorkbenchDissection
                    eyebrow="SPECIMEN 02 • FUSION CANNON"
                    title="1 MW GYROTRON TUBE"
                    cutoutSrc="media/ep14/gyrotron_vacuum_tube_cutout.png"
                    cutoutWidthPx={310}
                    cutoutCenterX={960}
                    cutoutCenterY={565}
                    pins={[
                      {
                        x: 924,
                        y: 375,
                        label: "SUPERCONDUCTOR COIL",
                        sublabel: "SPINS ELECTRONS AT 170 GHZ",
                        align: "left",
                        startFrame: 8,
                        accent: "#38BDF8",
                      },
                      {
                        x: 1004,
                        y: 642,
                        label: "DIAMOND OUTPUT WINDOW",
                        sublabel: "1 MW CONTINUOUS BEAM LAUNCH",
                        align: "right",
                        startFrame: 30,
                        accent: EDITORIAL.oxidizedBrass,
                      },
                      {
                        x: 918,
                        y: 745,
                        label: "VACUUM ELECTRON GUN",
                        sublabel: "ZERO MOVING PARTS DOWNHOLE",
                        align: "left",
                        startFrame: 52,
                        accent: EDITORIAL.blueprintNavy,
                      },
                    ]}
                  />
                ),
              },
              {
                id: "ch03_b0_100m_card",
                startFrame: b0Grid[3],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="FUSION PLASMA HEATER"
                    headline="100,000,000°C"
                    subline="BUILT FOR REACTORS • NOW AIMED INTO EARTH"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Why industrial lasers fail in rock dust -> 1,000x wider millimeter wave (4 shots <= 5.5s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b1_mit_2018",
                startFrame: b1Shots[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/plate_waveguide_corrugated_macro.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch03-b1s0"
                    />
                    <KineticPhraseSlam
                      eyebrow="MIT PLASMA SCIENCE • 2018"
                      phrase="AIM STRAIGHT DOWN"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch03_b1_metaphor",
                startFrame: b1Shots[1],
                cutAccent: "flash",
                render: () => (
                  <VisualMetaphorStage
                    bgImageSrc="media/ep14/empty_granite_canyon_daylight.jpg"
                    lightingMode="daylight"
                    eyebrow="OPTICAL LASER VS MILLIMETER WAVE"
                    headline="1,000× WIDER WAVELENGTH"
                    relationBadge="PUNCHES THROUGH DUST"
                    mode="balance-beam"
                    phase2Frame={68}
                    leftObject={{
                      cutoutSrc: "media/ep14/gyrotron_vacuum_tube_cutout.png",
                      label: "170 GHZ GYROTRON",
                      metric: "1.8 MM WAVE",
                      widthPx: 180,
                    }}
                    rightObject={{
                      cutoutSrc: "media/ep14/corrugated_waveguide_miter_cutout.png",
                      label: "CORRUGATED GUIDE",
                      metric: "<1% LOSS / KM",
                      widthPx: 340,
                    }}
                  />
                ),
              },
              {
                id: "ch03_b1_laser_fail",
                startFrame: b1Shots[2],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="WHY INDUSTRIAL LASERS FAIL"
                    headline="BLOCKED BY DUST"
                    subline="MICROSCOPIC LIGHT SCATTERS IN ROCK PLASMA"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch03_b1_optics_split",
                startFrame: b1Shots[3],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep14/tour_gyrotron_cleanroom_lab.jpg"
                    mediaVideoSrc="media/ep14/broll_05_science_optics_lab.mp4"
                    mediaTag="1 MICRON LASER"
                    mediaMetric="SCATTERED"
                    evidenceTag="1.8 MM WAVE"
                    evidenceHeadline="ZERO SCATTER"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={58}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep14/plate_waveguide_corrugated_macro.jpg")}
                        style={{ width: "100%", height: "100%", objectFit: "cover", border: "2px solid rgba(244,241,234,0.28)" }}
                      />
                    }
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03A: MillimeterWaveWaveguideSim + DepthLayeredHero #2 (170 GHz Corrugated Waveguide!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b2a_sim",
                startFrame: b2aGrid[0],
                render: () => (
                  <AnnotatedCutawayOverlay
                    imageSrc="media/ep14/plate_waveguide_corrugated_macro.jpg"
                    eyebrow="WAVELENGTH PHYSICS"
                    headline="170 GHZ BEAM VS OPTICAL LASER"
                    lightingMode="daylight"
                    diagramBackdrop
                    accent={EDITORIAL.oxidizedBrass}
                  >
                    <MillimeterWaveWaveguideSim width={1160} height={450} mode="wavelength" />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "ch03_b2a_hero_waveguide",
                startFrame: b2aGrid[1],
                cutAccent: "flash",
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep14/empty_iceland_geothermal_sky.jpg"
                    fgCutoutSrc="media/ep14/corrugated_waveguide_miter_cutout.png"
                    giantBackText="170 GHZ"
                    giantFontSize={360}
                    giantTopPx={180}
                    topEyebrow="HOLLOW METALLIC CONDUIT"
                    topHeadline="1.8 MM PENETRATION"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    lightingMode="daylight"
                    fgWidthPx={640}
                    fgBottomPx={120}
                  />
                ),
              },
              {
                id: "ch03_b2a_loss_macro",
                startFrame: b2aGrid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/plate_waveguide_corrugated_macro.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch03-b2ac"
                    />
                    <KineticPhraseSlam
                      eyebrow="CORRUGATED WAVEGUIDE"
                      phrase="<1% LOSS PER KM"
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03B: 2,500°C Granite Sublimation Sim + Card + Magma B-roll (3 shots <= 5.6s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b2b_sim_sublimate",
                startFrame: b2bGrid[0],
                render: () => (
                  <AnnotatedCutawayOverlay
                    imageSrc="media/ep14/tour_gyrotron_cleanroom_lab.jpg"
                    eyebrow="CONTINUOUS 1 MW ENERGY"
                    headline="VAPORIZING SOLID GRANITE"
                    lightingMode="daylight"
                    diagramBackdrop
                    accent={EDITORIAL.oxidizedBrass}
                  >
                    <MillimeterWaveWaveguideSim width={1160} height={450} mode="sublimation" />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "ch03_b2b_2500c_card",
                startFrame: b2bGrid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="DIRECT ROCK SUBLIMATION"
                    headline="2,500°C"
                    subline="SOLID BASEMENT STONE STRAIGHT TO VAPOR"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch03_b2b_fissure",
                startFrame: b2bGrid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_04_volcano_magma_fissure.mp4"
                      imageSrc="media/ep14/empty_granite_canyon_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch03-b2bc"
                    />
                    <KineticPhraseSlam
                      eyebrow="ZERO MOVING PARTS DOWNHOLE"
                      phrase="PURE BEAM VAPORIZATION"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Bridge — No drill bit, no spinning pipe, zero trips (2 shots <= 3.3s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b3_rig_gone",
                startFrame: b3Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_drilling_rig_floor.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-out"
                      seed="ep14-ch03-b3a"
                    />
                    <KineticPhraseSlam
                      eyebrow="ZERO BIT CONTACT"
                      phrase="NO SPINNING PIPE"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch03_b3_zero_trips",
                startFrame: b3Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="BIT SWAP TRIPS REQUIRED"
                    headline="ZERO TRIPS"
                    subline="CONTINUOUS NON-CONTACT DESCENT TO 20 KM"
                    accent={EDITORIAL.blueprintNavy}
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
