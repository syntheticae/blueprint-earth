import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  AnnotatedCutawayOverlay,
  GuidedCameraTour,
  KineticMatchCutCard,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  SplitScreenEvidence,
  architecturalSplitPush,
  directionalMaskSweep,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames, findWordFrame } from "../../lib/autoBeatTimeline";
import { buildShotGrid, clampShotStarts, getEp13Chapter, splitBeatAtSubMid, toLocalWordFrame } from "./ep13Data";
import { Ep13AudioBed } from "./Ep13AudioBed";
import { CryoSuperconductorLoopSim } from "./Ep13Sims";
import { Ep13WorkbenchDissection } from "./Ep13WorkbenchDissection";

const TRANS = 16;

export const Ep13Chapter02: React.FC = () => {
  const ch = getEp13Chapter("ch02");
  const beats = splitBeatAtSubMid(ch.beats, 2, 0.48);
  const sequenceDurations = computeTransitionDurations(beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 5);
  const b1Grid = buildShotGrid(sequenceDurations[1], 4);
  const b2Grid = buildShotGrid(sequenceDurations[2], 3);
  const b3Grid = buildShotGrid(sequenceDurations[3], 3);
  const b4Grid = buildShotGrid(sequenceDurations[4], 2);

  const b0StartSec = beats[0].startFrame / 30;
  const b0EndSec = beats[0].endFrame / 30;
  const rawMelt = toLocalWordFrame(
    findWordFrame(ch.words, "melt", b0StartSec, 30, b0Grid[2], b0EndSec),
    0,
    sequenceDurations[0],
    0.44,
  );
  const b0Shots = clampShotStarts([0, b0Grid[1], rawMelt, b0Grid[3], b0Grid[4]], sequenceDurations[0], 186, 100);

  const b2StartSec = beats[2].startFrame / 30;
  const b2EndSec = beats[2].endFrame / 30;
  const rawZeroRes = toLocalWordFrame(
    findWordFrame(ch.words, "exact zero", b2StartSec, 30, b2Grid[1], b2EndSec),
    0,
    sequenceDurations[2],
    0.36,
  );
  const b2Shots = clampShotStarts([0, rawZeroRes, b2Grid[2]], sequenceDurations[2], 186, 100);

  return (
    <AbsoluteFill style={{ backgroundColor: "#142B47", overflow: "hidden" }}>
      <Ep13AudioBed
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        sequenceDurations={sequenceDurations}
        transitionFrames={TRANS}
        transitionTriggers={transitionTriggers}
      />

      <TransitionSeries>
        {/* BEAT 01: Why ordinary copper electromagnets melt (5 shots <= 5.5s each!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b0_grid",
                startFrame: b0Shots[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_04_power_grid_daylight.mp4"
                      imageSrc="media/ep13/empty_viaduct_blue_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch02-b0s0"
                    />
                    <KineticPhraseSlam
                      eyebrow="CHAPTER 02 • THE HEAT TRAP"
                      phrase="WHY COPPER FAILS"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch02_b0_coil_heat",
                startFrame: b0Shots[1],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep13/empty_viaduct_blue_sky.jpg"
                    mediaTag="10 CM AIR GAP"
                    mediaMetric="STEEP FIELD DROP"
                    evidenceTag="RESISTIVE LOSS"
                    evidenceHeadline="I²R WASTE HEAT"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={55}
                    accent={EDITORIAL.signalCrimson}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep13/copper_coil_melt_cutout.png")}
                        style={{ maxWidth: "85%", maxHeight: "85%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch02_b0_melt_card",
                startFrame: b0Shots[2],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="COPPER MELTING POINT"
                    headline="1,085°C"
                    subline="ORDINARY WINDINGS BURN UP BRIDGING 10 CM"
                    accent={EDITORIAL.signalCrimson}
                  />
                ),
              },
              {
                id: "ch02_b0_split_power",
                startFrame: b0Shots[3],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep13/plate_cryo_cleanroom_bright.jpg"
                    mediaVideoSrc="media/ep13/broll_05_grid_pylon_blue.mp4"
                    mediaTag="SUBSTATION DEMAND"
                    mediaMetric="UNSUSTAINABLE"
                    evidenceTag="ONBOARD PENALTY"
                    evidenceHeadline="POWER PLANT / CAR"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={58}
                    accent={EDITORIAL.signalCrimson}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep13/copper_coil_melt_cutout.png")}
                        style={{ maxWidth: "82%", maxHeight: "82%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch02_b0_cryo_tease",
                startFrame: b0Shots[4],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/plate_cryo_cleanroom_bright.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch02-b0s4"
                    />
                    <KineticPhraseSlam
                      eyebrow="THE QUANTUM ESCAPE"
                      phrase="EDGE OF ABSOLUTE ZERO"
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={architecturalSplitPush()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Guided 4-stop daylight camera tour across exposed SCMaglev Cryo Bogie (5.1s per stop!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <GuidedCameraTour
            imageSrc="media/ep13/tour_scmaglev_bogie_cryo.jpg"
            lightingMode="daylight"
            stops={[
              {
                startFrame: b1Grid[0],
                focusX: 960,
                focusY: 540,
                zoom: 1.06,
                eyebrow: "L0 SERIES UNDERCARRIAGE",
                metric: "SUPERCONDUCTING BOGIE",
                accent: "#38BDF8",
              },
              {
                startFrame: b1Grid[1],
                focusX: 1180,
                focusY: 400,
                zoom: 1.48,
                eyebrow: "SEALED CRYOGENIC VESSEL",
                metric: "-269°C LIQUID HELIUM",
                accent: "#38BDF8",
              },
              {
                startFrame: b1Grid[2],
                focusX: 670,
                focusY: 640,
                zoom: 1.52,
                eyebrow: "NIOBIUM-TITANIUM ALLOY",
                metric: "NbTi RACE-TRACK COILS",
                accent: EDITORIAL.oxidizedBrass,
              },
              {
                startFrame: b1Grid[3],
                focusX: 990,
                focusY: 560,
                zoom: 1.24,
                eyebrow: "COLDER THAN DEEP SPACE",
                metric: "4.2 KELVIN CORE",
                accent: "#38BDF8",
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03A: CryoSuperconductorLoopSim + 0.000 Ohm Match-Cut Card + Bright Cleanroom B-roll (3 shots <= 5.5s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_sim_part1",
                startFrame: b2Shots[0],
                render: () => (
                  <AnnotatedCutawayOverlay
                    imageSrc="media/ep13/plate_cryo_cleanroom_bright.jpg"
                    eyebrow="QUANTUM THRESHOLD"
                    headline="COPPER VS SUPERCONDUCTOR"
                    lightingMode="daylight"
                    diagramBackdrop
                    accent="#38BDF8"
                  >
                    <CryoSuperconductorLoopSim width={1160} height={450} />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "ch02_zero_ohm_card",
                startFrame: b2Shots[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="BELOW 9.2 KELVIN CRITICAL TEMP"
                    headline="0.000 Ω"
                    subline="ELECTRICAL RESISTANCE DROPS TO LITERAL ZERO"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
              {
                id: "ch02_cleanroom_lab",
                startFrame: b2Shots[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_03_cleanroom_lab_daylight.mp4"
                      imageSrc="media/ep13/plate_cryo_cleanroom_bright.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch02-lab"
                    />
                    <KineticPhraseSlam
                      eyebrow="DEPOT INITIALIZATION"
                      phrase="CHARGE ONCE. UNPLUG."
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={directionalMaskSweep()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03B: Persistent Current & 30,000x Earth Magnetic Field (3 shots <= 5.9s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_split_cryo",
                startFrame: b3Grid[0],
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep13/plate_cryo_cleanroom_bright.jpg"
                    mediaTag="LIQUID HELIUM DEWAR"
                    mediaMetric="-269°C"
                    evidenceTag="PERSISTENT CURRENT"
                    evidenceHeadline="0 W HEAT LOSS"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={70}
                    accent="#38BDF8"
                    evidenceContent={<CryoSuperconductorLoopSim width={780} height={360} />}
                  />
                ),
              },
              {
                id: "ch02_30000x_card",
                startFrame: b3Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="EXTERNAL BOGIE MAGNETIC FLUX"
                    headline="30,000×"
                    subline="STRONGER THAN EARTH'S MAGNETIC FIELD"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch02_broll_speed",
                startFrame: b3Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_02_bullet_snow_alps.mp4"
                      imageSrc="media/ep13/empty_viaduct_blue_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-right"
                      seed="ep13-ch02-b3c"
                    />
                    <KineticPhraseSlam
                      eyebrow="ZERO BATTERY DRAIN"
                      phrase="PERPETUAL FLUX"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Workbench Dissection #1 (Bright Paper Desk, 5.7s!) + Cryocooler hero */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_workbench_bogie",
                startFrame: b4Grid[0],
                render: () => (
                  <Ep13WorkbenchDissection
                    eyebrow="SPECIMEN 01 • CLOSED-LOOP CRYOGENICS"
                    title="SCMAGLEV CRYO BOGIE"
                    cutoutSrc="media/ep13/superconducting_bogie_cutout.png"
                    cutoutWidthPx={860}
                    cutoutCenterX={960}
                    cutoutCenterY={575}
                    pins={[
                      {
                        x: 825,
                        y: 495,
                        label: "LIQUID HELIUM CRYOSTAT",
                        sublabel: "4.2 K CLOSED-LOOP RE-LIQUEFIER",
                        align: "left",
                        startFrame: 12,
                      },
                      {
                        x: 1035,
                        y: 635,
                        label: "NbTi RACE-TRACK COILS",
                        sublabel: "4 FROZEN POLES PER BOGIE",
                        align: "right",
                        startFrame: 42,
                        accent: EDITORIAL.signalCrimson,
                      },
                    ]}
                  />
                ),
              },
              {
                id: "ch02_cryo_dewar_hero",
                startFrame: b4Grid[1],
                cutAccent: "flash",
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep13/empty_alpine_daylight_sky.jpg"
                    fgCutoutSrc="media/ep13/liquid_helium_cryostat_cutout.png"
                    giantBackText="4.2 K"
                    giantFontSize={400}
                    giantTopPx={90}
                    topEyebrow="GIFFORD-MCMAHON CRYOCOOLER"
                    topHeadline="SILENT RE-LIQUEFACTION"
                    topAccentColor="#38BDF8"
                    lightingMode="daylight"
                    fgWidthPx={440}
                    fgBottomPx={35}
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
