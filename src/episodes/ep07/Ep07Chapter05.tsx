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
import { Ep07WorkbenchDissection } from "./Ep07WorkbenchDissection";
import { LifeSupportSpineSim } from "./LifeSupportSpineSim";
import { getEp07Chapter } from "./ep07Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): High-Altitude Mechanical MEP Transfer Floor — Sealed Tower Creates Own Weather */
const Beat01InternalWeatherParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep07/high_altitude_core_plate.jpg"
      preset="dolly-in"
      darken={0.42}
      lightBeam="bone"
      particles={false}
      seed="ep07-ch05-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 05 // THE HIDDEN LIFE-SUPPORT SPINE"
      rightText="INDOOR HURRICANES & 100-BAR PLUMBING"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="SEALED 1KM MICROCLIMATE"
        value="84 KM/H DRAFTS"
        subline="Close every window on a 1-kilometer skyscraper, and buoyancy still fires gale-force winds straight down the elevator spine."
        accent={EDITORIAL.signalCrimson}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): ContinuousCameraStage Contrasting 45°C Red Sea Desert vs 22°C Chilled Tower Core */
const Beat02ThermalDeltaStage: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <ContinuousCameraStage
      worldWidth={3500}
      worldHeight={1680}
      keyframes={[
        { frame: 0, fx: 1100, fy: 800, zoom: 1.04 },
        { frame: Math.round(durationInFrames * 0.5), fx: 1620, fy: 810, zoom: 0.74 },
        { frame: durationInFrames, fx: 2260, fy: 800, zoom: 1.04 },
      ]}
    >
      <div style={{ position: "absolute", left: 480, top: 430, width: 1020, height: 650, border: `2px solid ${EDITORIAL.signalCrimson}`, overflow: "hidden" }}>
        <Img src={staticFile("media/ep07/red_sea_jeddah_dusk_plate.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 22, backgroundColor: "rgba(9,13,20,0.88)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.crimsonText }}>
          45°C RED SEA DESERT EXTERIOR // THERMAL BOUNDARY
        </div>
      </div>

      <svg width="3500" height="1680" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1500 755 L 1840 755" color={EDITORIAL.signalCrimson} width={5} speedPxPerFrame={5.8} />
      </svg>

      <div style={{ position: "absolute", left: 1840, top: 430, width: 880, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>23°C COLUMN DENSITY DELTA</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>REVERSE CHIMNEY EFFECT</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.mutedStone, marginTop: 8 }}>Dense 22°C chilled air falls like an invisible waterfall down 1,000m vertical elevator hoistways.</div>
      </div>

      <div style={{ position: "absolute", left: 1840, top: 755, width: 880, backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `5px solid ${EDITORIAL.signalCrimson}`, padding: "26px 34px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: EDITORIAL.crimsonText }}>LOBBY DOOR JAM &amp; JET HOWL</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 76, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>420 NEWTONS DOOR DRAG</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.paperWarm, marginTop: 8 }}>Without compartmentalized airlocks and refuge zones, sliding elevator doors lock solid under pressure.</div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 3 (SIGNATURE SIMULATOR #4A): Thermal Stack-Effect Shaft Hurricane & Pressurized Refuge Floors Simulator */
const Beat03StackEffectSim: React.FC = () => (
  <AbsoluteFill>
    <LifeSupportSpineSim mode="stack-effect" />
    <CinemaMinimalHud
      leftText="VERTICAL AIRLOCK ENGINEERING // STACK EFFECT"
      rightText="PRESSURIZED REFUGE FLOORS EVERY 20 LEVELS"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): High-Pressure Stainless-Steel & Bronze Water Manifold Dissection on Structural Desk */
const Beat04PressureManifoldWorkbench: React.FC = () => (
  <Ep07WorkbenchDissection
    specimenSrc="media/ep07/refuge_airlock_valve_cutout.png"
    specimenWidthPx={560}
    specimenBottomPx={165}
    eyebrow="HYDROSTATIC ISOLATION // 1,000M = 100 BAR"
    title="HIGH-PRESSURE BREAK-TANK MANIFOLD"
    callouts={[
      { x: 96, y: 295, label: "1,450 PSI RATED FLANGES", sub: "DEEP-SEA SUBMARINE GRADE STEEL", delay: 16, arrowFrom: { x: 165, y: 56 }, arrowTo: { x: 695, y: 255 } },
      { x: 1340, y: 295, label: "FORGED BRONZE PRV VALVE", sub: "STEPS 100-BAR HEAD DOWN SAFELY", delay: 42, arrowFrom: { x: -20, y: 18 }, arrowTo: { x: -215, y: 230 } },
      { x: 1340, y: 635, label: "CALM ≤15-BAR TAP ZONES", sub: "ISOLATES EVERY 30-FLOOR TIER", delay: 68, arrowFrom: { x: -20, y: 14 }, arrowTo: { x: -235, y: 155 } },
    ]}
  />
);

/** Beat 5 (SIGNATURE SIMULATOR #4B): 100-Bar Vertical Water Pressure Zoning Simulator */
const Beat05WaterPressureZoningSim: React.FC = () => (
  <AbsoluteFill>
    <LifeSupportSpineSim mode="water-pressure" />
    <CinemaMinimalHud
      leftText="VERTICAL PLUMBING PHYSICS // HYDROSTATIC HEAD"
      rightText="100-BAR BURST VS 6 BREAK-TANK ZONES"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 6 (Bridge): Moving 4K Upward Skyscraper Clouds — Vertical Spaceship Summary */
const Beat06VerticalSpaceshipBridge: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep07/broll_02_skyscraper_clouds_4k.mp4"
      imageSrc="media/ep07/high_altitude_core_plate.jpg"
      preset="rise-up"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep07-ch05-b06"
    />
    <CinemaMinimalHud
      leftText="SYSTEMS COMPLETE // VERTICAL LIFE SUPPORT"
      rightText="THE FINAL BARRIER IS NOT PHYSICS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="6 WATER ZONES · 8 REFUGE DECKS"
        value="A VERTICAL CITY"
        subline="Every engineering wall can be beaten—yet stacking all those wind walls, shafts, and mechanical decks exposes the ultimate ceiling."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

export const Ep07Chapter05: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp07Chapter("ch05");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01InternalWeatherParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02ThermalDeltaStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03StackEffectSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04PressureManifoldWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05WaterPressureZoningSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06VerticalSpaceshipBridge />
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
