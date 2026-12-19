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
  matchCutZoom,
  ScaleComparator,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep06WorkbenchDissection } from "./Ep06WorkbenchDissection";
import { HullBendingStressSim } from "./HullBendingStressSim";
import { getEp06Chapter } from "./ep06Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Overhead Moving Cargo Ship B-Roll — Why You Cannot Armor-Plate a 300m Ship Like a Sub */
const Beat01CargoScaleParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep06/broll_03_cargo_ship_aerial.mp4"
      imageSrc="media/ep06/drydock_bow_plate.jpg"
      preset="dolly-out"
      darken={0.38}
      lightBeam="bone"
      particles={false}
      seed="ep06-ch04-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 04 // ARMORING SHIPS AGAINST GIANTS"
      rightText="WEIGHT VS HYDRODYNAMIC SURVIVAL"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 155 }}>
      <EditorialHeroStat
        eyebrow="THE MARINE MASS PARADOX"
        value="100,000 TONS"
        subline="Building a 300-meter cargo ship as thick as a submarine would kill its payload and fuel economy."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): ContinuousCameraStage Gliding Across Drydock Flared Bow vs Blunt Vertical Bow */
const Beat02DrydockBowStage: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <ContinuousCameraStage
      worldWidth={3500}
      worldHeight={1680}
      keyframes={[
        { frame: 0, fx: 1120, fy: 800, zoom: 1.04 },
        { frame: Math.round(durationInFrames * 0.5), fx: 1600, fy: 810, zoom: 0.74 },
        { frame: durationInFrames, fx: 2260, fy: 800, zoom: 1.04 },
      ]}
    >
      <div style={{ position: "absolute", left: 470, top: 430, width: 1030, height: 645, border: `2px solid ${EDITORIAL.oxidizedBrass}`, overflow: "hidden" }}>
        <Img src={staticFile("media/ep06/drydock_bow_plate.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 22, backgroundColor: "rgba(9,13,20,0.88)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.oxidizedBrass }}>
          GRAVING DRYDOCK // SCULPTED FLARE &amp; BULBOUS BOW
        </div>
      </div>

      <svg width="3500" height="1680" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1500 750 L 1850 750" color={EDITORIAL.oxidizedBrass} width={5} speedPxPerFrame={5} />
      </svg>

      <div style={{ position: "absolute", left: 1850, top: 430, width: 880, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.signalCrimson}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.crimsonText }}>FLAT VERTICAL BOW · NAIVE</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 76, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>BLUNT HAMMER IMPACT</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.mutedStone, marginTop: 8 }}>Absorbs full breaking-crest momentum head-on and funnels thousands of tons of water straight onto forward cargo hatches.</div>
      </div>

      <div style={{ position: "absolute", left: 1850, top: 755, width: 880, backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `5px solid ${EDITORIAL.oxidizedBrass}`, padding: "26px 34px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>SCULPTED EXTREME-WEATHER HULL</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 78, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>DEFLECT MOMENTUM OUTWARD</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.paperWarm, marginTop: 8 }}>Deep flare overhang + submerged bulbous bow redirect green water clear of the foredeck while damping pitch.</div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 3 (SIGNATURE SIMULATOR 2B): Reinforced Flare Bow, Bulbous Bow, EH47 Steel & Crash Bulkhead Simulator */
const Beat03BowArmorSim: React.FC = () => (
  <AbsoluteFill>
    <HullBendingStressSim mode="bow-armor" />
    <CinemaMinimalHud
      leftText="HYDRODYNAMIC DEFENSE SIMULATOR"
      rightText="FLARED OVERHANG + CRASH BULKHEADS"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): Naval-Architecture Flared & Bulbous Bow Cutaway Specimen on Chart Table */
const Beat04BulbousBowWorkbench: React.FC = () => (
  <Ep06WorkbenchDissection
    specimenSrc="media/ep06/bulbous_bow_cutout.png"
    specimenWidthPx={800}
    eyebrow="GIANT HOLLOW STEEL I-BEAM"
    title="DOUBLE-HULL BOW SCANTLINGS"
    callouts={[
      { x: 110, y: 270, label: "FLARED BOW OVERHANG", sub: "KICKS GREEN WATER OUTWARD", delay: 16, arrowFrom: { x: 265, y: 22 }, arrowTo: { x: 545, y: 181 } },
      { x: 1320, y: 295, label: "80MM EH47 STEEL DECK", sub: "ARRESTS MICRO-FRACTURES COLD", delay: 42, arrowFrom: { x: -16, y: 22 }, arrowTo: { x: -265, y: 171 } },
      { x: 1320, y: 635, label: "INTERNAL CRASH RIBS", sub: "ISOLATES FLOODING IF BREACHED", delay: 68, arrowFrom: { x: -16, y: 12 }, arrowTo: { x: -200, y: -15 } },
    ]}
  />
);

/** Beat 5 (Stakes): Shipyard Heavy High-Tensile Steel Box-Girder Assembly + Structural Metallurgy Comparator */
const Beat05ShipyardSteelStakes: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep06/shipyard_welding_steel.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="brass"
      particles={false}
      seed="ep06-ch04-b05"
    />
    <CinemaMinimalHud
      leftText="CRACK-ARRESTING METALLURGY // EH47 & COLLISION WALLS"
      rightText="BUILT TO SURVIVE FORWARD BREACH"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 88, top: 175 }}>
      <EditorialHeroStat
        eyebrow="HIGHEST-STRESS SHEER STRAKE"
        value="80MM EH47"
        subline="Ultra-tough crack-arresting deck girders paired with 45mm laminated storm bridge glass."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
    <div style={{ position: "absolute", right: 84, bottom: 145 }}>
      <ScaleComparator
        title="EXTREME-WEATHER HULL DEFENSES"
        enterFrame={18}
        items={[
          { label: "EH47 Crack-Arresting Sheer Strake", metric: "80 mm steel", ratio: 0.95, highlight: true },
          { label: "Laminated Storm Bridge Glazing", metric: "45 mm glass", ratio: 0.65, highlight: true },
          { label: "Watertight Forward Collision Bulkhead", metric: "Double Hull", ratio: 0.88 },
          { label: "Armored Steel Bridge Deadlights", metric: "Storm Sealed", ratio: 0.78 },
        ]}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Night Ocean + X-Band Marine Wave Radar Cutout */
const Beat06RadarMastBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep06/empty_night_ocean.jpg"
    fgCutoutSrc="media/ep06/xband_radar_cutout.png"
    giantBackText="120 SEC"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={380}
    giantTopPx={185}
    topHeadline="THE HUNT MOVES TO ORBIT"
    topEyebrow="SPOTTING MONSTER WALLS BEFORE IMPACT"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={860}
    fgBottomPx={72}
    bgDarken={0.30}
    cameraDirection="push-in"
  />
);

export const Ep06Chapter04: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp06Chapter("ch04");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/sonar_ping.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01CargoScaleParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02DrydockBowStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03BowArmorSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04BulbousBowWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05ShipyardSteelStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06RadarMastBridge />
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
