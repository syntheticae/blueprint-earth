import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { BlueprintLogoMark, DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  CinemaMediaPlate,
  CinemaMinimalHud,
  EditorialHeroStat,
} from "../../components/CinemaCameraRig";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  ContinuousCameraStage,
  directionalMaskSweep,
  FlowStream,
  hardBeatFlashCut,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { ClosedLoopWaterReuseSim } from "./ClosedLoopWaterReuseSim";
import { getEp08Chapter } from "./ep08Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving 4K Billowing Cooling Tower Steam Plume — Millions of Gallons Vanishing Into The Sky */
const Beat01EvaporativeBacklash: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep08/broll_07_steam_plume_4k.mp4"
      imageSrc="media/ep08/cooling_towers_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep08-ch06-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 06 // CLOSED-LOOP COOLING & WASTE-HEAT REUSE"
      rightText="THE HIDDEN PLANETARY WATER COST"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="EVAPORATIVE COOLING BACKLASH"
        value="5M GAL / DAY"
        subline="For years, legacy evaporative chillers boiled millions of gallons of clean drinking water into desert skies just to keep air halls cold."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): ContinuousCameraStage Gliding Across Industrial Cooling Yard -> City-Scale Water Consumption */
const Beat02CoolingYardStage: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <ContinuousCameraStage
      worldWidth={3500}
      worldHeight={1680}
      keyframes={[
        { frame: 0, fx: 1090, fy: 800, zoom: 1.04 },
        { frame: Math.round(durationInFrames * 0.5), fx: 1620, fy: 810, zoom: 0.74 },
        { frame: durationInFrames, fx: 2250, fy: 800, zoom: 1.04 },
      ]}
    >
      <div style={{ position: "absolute", left: 480, top: 430, width: 1020, height: 650, border: `2px solid ${EDITORIAL.oxidizedBrass}`, overflow: "hidden" }}>
        <Img src={staticFile("media/ep08/cooling_towers_plate.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 22, backgroundColor: "rgba(9,13,20,0.88)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.oxidizedBrass }}>
          HYPERSCALE MECHANICAL YARD // EVAPORATIVE VS DRY RADIATORS
        </div>
      </div>

      <svg width="3500" height="1680" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1500 755 L 1840 755" color={EDITORIAL.signalCrimson} width={5} speedPxPerFrame={5.2} />
      </svg>

      <div style={{ position: "absolute", left: 1840, top: 430, width: 880, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.signalCrimson}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.crimsonText }}>OPEN-LOOP CHILLER DEMAND</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>50,000-PERSON CITY SUPPLY</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.mutedStone, marginTop: 8 }}>Cooling 18°C air in 40°C summer heat forces open cooling towers to evaporate municipal drinking water nonstop.</div>
      </div>

      <div style={{ position: "absolute", left: 1840, top: 755, width: 880, backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `5px solid ${EDITORIAL.oxidizedBrass}`, padding: "26px 34px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: EDITORIAL.oxidizedBrass }}>DIRECT LIQUID PARADOX</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 76, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>HOTTER WATER = ZERO WASTE</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.paperWarm, marginTop: 8 }}>Running copper cold plates with 45°C warm fluid beats outdoor air temperatures — letting sealed dry coolers reject heat without evaporation.</div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 3 (SIGNATURE v7.2 SIMULATOR #5A): Evaporative 5M Gal/Day vs Sealed 45°C Closed-Loop Dry Cooler */
const Beat03ClosedLoopWaterSim: React.FC = () => (
  <AbsoluteFill>
    <ClosedLoopWaterReuseSim mode="evaporative-vs-closedloop" />
    <CinemaMinimalHud
      leftText="ZERO-WATER COOLING // CHILLERLESS DRY LOOPS"
      rightText="5M GAL/DAY EVAPORATIVE VS ~0 GAL/DAY SEALED"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (SIGNATURE v7.2 SIMULATOR #5B): 60°C Municipal District Heating & Industrial Greenhouse Reuse */
const Beat04WasteHeatReuseSim: React.FC = () => (
  <AbsoluteFill>
    <ClosedLoopWaterReuseSim mode="waste-heat-district" />
    <CinemaMinimalHud
      leftText="CIRCULAR THERMODYNAMICS // DISTRICT HEATING"
      rightText="60°C LIQUID EXHAUST HEATS 45,000+ HOMES"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Moving 4K Server Corridor — The 2028–2030 Physical Race For Planetary Intelligence */
const Beat05FutureSuperpowerStakes: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep08/broll_01_server_aisle_4k.mp4"
      imageSrc="media/ep08/ep08_thumb_hero.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep08-ch06-b05"
    />
    <CinemaMinimalHud
      leftText="2028–2030 HORIZON // PLANETARY INFRASTRUCTURE"
      rightText="ALGORITHMS MEET THERMODYNAMICS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="THE NEW SUPERPOWER FORMULA"
        value="PHYSICS WINS"
        subline="Into 2028 and 2030, AI leadership belongs to engineers mastering 350-micron copper loops, 20-millisecond flywheel grids, and zero-water nuclear campuses."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Outro Bridge): DepthLayeredHero on EMPTY Dark Cleanroom Hall + Liquid-Cooled AI Rack Cutout */
const Beat06BlueprintEarthOutro: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep08/empty_cleanroom_aisle.jpg"
    fgCutoutSrc="media/ep08/liquid_rack_cutout.png"
    giantBackText="1GW"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={420}
    giantTopPx={185}
    topHeadline="BLUEPRINT EARTH"
    topEyebrow="SUBSCRIBE FOR THE HIDDEN SYSTEMS SHAPING OUR WORLD"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={310}
    fgBottomPx={12}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep08Chapter06: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp08Chapter("ch06");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/whoosh.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01EvaporativeBacklash />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02CoolingYardStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03ClosedLoopWaterSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04WasteHeatReuseSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05FutureSuperpowerStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06BlueprintEarthOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 20 : undefined} />

      {standalone && (
        <>
          <Audio src={staticFile(ch.narrationFile)} volume={1.0} />
          <Audio src={staticFile(ch.bgmFile)} volume={0.28} />
          <Sequence from={0} durationInFrames={46}>
            <Audio src={staticFile("audio/sfx/chapter_sting.wav")} volume={0.5} />
          </Sequence>
          {triggers.map((tr, i) => (
            <Sequence key={i} from={tr} durationInFrames={36}>
              <Audio src={staticFile(sfxFiles[i % sfxFiles.length])} volume={0.46} />
            </Sequence>
          ))}
        </>
      )}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
