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
  FlowStream,
  hardBeatFlashCut,
  matchCutZoom,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep09WorkbenchDissection } from "./Ep09WorkbenchDissection";
import { TbmBreakthroughSim } from "./TbmBreakthroughSim";
import { getEp09Chapter } from "./ep09Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Wikimedia Archival HD Segmental Tunnel (preset='slow-dolly') — 1,100-Ton Boring Fleet */
const Beat01ElevenTbmFleet: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep09/broll_04_segmental_tunnel_wm_hd.mp4"
      imageSrc="media/ep09/tbm_breakthrough_chamber_plate.jpg"
      preset="slow-dolly"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep09-ch03-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 03 // 1,100-TON MONSTERS & THE 358-MM MIRACLE"
      rightText="1987–1990 · ELEVEN BORING FACTORIES"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="LONGER THAN TWO FOOTBALL FIELDS"
        value="1,100 TONS"
        subline="Between 1987 and 1990, eleven colossal Tunnel Boring Machines chewed blindly from both shores—facing completely different geological hazards on opposite sides of the sea."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Grounded 8.78m TBM Rotary Cutterhead Dissection on Blueprint Workbench */
const Beat02TbmCutterheadWorkbench: React.FC = () => (
  <Ep09WorkbenchDissection
    specimenSrc="media/ep09/tbm_cutterhead_cutout.png"
    specimenWidthPx={560}
    specimenBottomPx={155}
    eyebrow="SUBSEA EXCAVATION HARDWARE // 8.78M DIAMETER"
    title="ROTARY TBM CUTTERHEAD"
    callouts={[
      {
        x: 96,
        y: 300,
        label: "ROLLER DISC CUTTERS",
        sub: "CHEWS CHALK AT 428 METERS / WEEK",
        delay: 14,
        arrowFrom: { x: 360, y: 24 },
        arrowTo: { x: 695, y: 170 },
      },
      {
        x: 1330,
        y: 295,
        label: "11-BAR EPB SHIELD RIM",
        sub: "SEALS FRENCH COASTAL SEAWATER FAULTS",
        delay: 40,
        arrowFrom: { x: -20, y: 24 },
        arrowTo: { x: -150, y: 165 },
      },
      {
        x: 1330,
        y: 690,
        label: "SPOIL INTAKE CHUTES",
        sub: "FEEDS CONVEYOR OR SCREW LOCK",
        delay: 64,
        arrowFrom: { x: -20, y: 18 },
        arrowTo: { x: -210, y: -35 },
      },
    ]}
  />
);

/** Beat 3 (SIGNATURE v7.3 SIMULATOR #2A): 6 UK Open-Face vs 5 French 11-Bar Closed-Face EPB + Precast Rings */
const Beat03OpenVsEpbSim: React.FC = () => (
  <AbsoluteFill>
    <TbmBreakthroughSim mode="open-vs-epb-tbm" />
    <CinemaMinimalHud
      leftText="TWO DIFFERENT GEOLOGIES // SPLIT TBM FLEET"
      rightText="428 M/WK OPEN-FACE VS 11-BAR SUBMARINE EPB"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (SIGNATURE v7.3 SIMULATOR #2B): Zero-GPS Laser-Theodolite Guidance & 358mm / 58mm Breakthrough */
const Beat04LaserRendezvousSim: React.FC = () => (
  <AbsoluteFill>
    <TbmBreakthroughSim mode="laser-rendezvous-358mm" />
    <CinemaMinimalHud
      leftText="BLIND UNDERSEA GUIDANCE // ZERO GPS SIGNAL"
      rightText="DEC 1, 1990 · 358 MM HORIZONTAL / 58 MM VERTICAL"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes): ContinuousCameraStage Gliding Across 1990 Breakthrough Chamber & Buried British TBM Tombs */
const Beat05BuriedBritishTbmsStage: React.FC = () => {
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
        <Img src={staticFile("media/ep09/tbm_breakthrough_chamber_plate.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 22, backgroundColor: "rgba(9,13,20,0.88)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.oxidizedBrass }}>
          DECEMBER 1, 1990 // FIRST LAND LINK SINCE THE ICE AGE
        </div>
      </div>

      <svg width="3500" height="1680" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1500 755 L 1840 755" color={EDITORIAL.oxidizedBrass} width={5} speedPxPerFrame={4.8} />
      </svg>

      <div style={{ position: "absolute", left: 1840, top: 430, width: 880, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>DECEMBER 1, 1990 BREAKTHROUGH</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>358 MM H · 58 MM V</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.mutedStone, marginTop: 8 }}>A 50-millimeter probe rod broke through the final chalk wall beneath the ocean—matching both blind bores within inches.</div>
      </div>

      <div style={{ position: "absolute", left: 1840, top: 755, width: 880, backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `5px solid ${EDITORIAL.signalCrimson}`, padding: "26px 34px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: EDITORIAL.crimsonText }}>ENTOMBED FOREVER UNDERSEA</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>BURIED IN CHALK TOMBS</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.paperWarm, marginTop: 8 }}>French TBMs rolled straight out into England, while British cutterheads steered sideways into sealed rock tombs—cheaper to bury 1,100 tons than haul it back.</div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Chalk Marl Cavern + 8.78m TBM Cutterhead Cutout */
const Beat06CutterheadDepthBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep09/empty_chalk_marl_cavern.jpg"
    fgCutoutSrc="media/ep09/tbm_cutterhead_cutout.png"
    giantBackText="358MM"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={365}
    giantTopPx={185}
    topHeadline="NOW LAUNCH THE TRAINS"
    topEyebrow="THE 160 KM/H AERODYNAMIC AIR WALL AWAITS"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={520}
    fgBottomPx={20}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep09Chapter03: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp09Chapter("ch03");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01ElevenTbmFleet />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02TbmCutterheadWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 52%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03OpenVsEpbSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04LaserRendezvousSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05BuriedBritishTbmsStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06CutterheadDepthBridge />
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
