import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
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
  directionalMaskSweep,
  LiveFootageKineticSlam,
  matchCutZoom,
  ScaleComparator,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep09WorkbenchDissection } from "./Ep09WorkbenchDissection";
import { getEp09Chapter } from "./ep09Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (v7.3 Opening Archetype: LiveFootageKineticSlam on Native 4K High-Speed Rail Tunnel B-Roll — ZERO cream!) */
const Beat01KineticSlamColdOpen: React.FC = () => (
  <AbsoluteFill>
    <LiveFootageKineticSlam
      videoSrc="media/ep09/broll_01_tunnel_pov_4k.mp4"
      imageSrc="media/ep09/ep09_thumb_hero.jpg"
      eyebrow="BLUEPRINT EARTH // EP09 · CHAPTER 01"
      lines={["50 KILOMETERS", "UNDER THE SEA"]}
      subline="37.9 KM SUBSEA BORE · 75 METERS BELOW 500 DAILY SHIPS"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Moving 4K Strait of Dover Cargo Ships — Why a 34km Bridge or Sunken Tube Fails */
const Beat02StraitShippingHazard: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep09/broll_02_strait_cargo_4k.mp4"
      imageSrc="media/ep09/empty_dover_strait_sea.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep09-ch01-b02"
    />
    <CinemaMinimalHud
      leftText="STRAIT OF DOVER // WORLD'S BUSIEST SHIPPING LANE"
      rightText="500 SUPERTANKERS & FERRIES DAILY"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="WHY BRIDGES & SUNKEN TUBES FAILED"
        value="500 SHIPS / DAY"
        subline="A 34-kilometer bridge would become a catastrophic ship-collision trap in Atlantic gales, while an immersed seabed tube would be scoured apart by brutal tidal currents."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Intro): Grounded 6-Segment Precast Concrete Keystone Ring on Blueprint Workbench */
const Beat03PrecastKeystoneWorkbench: React.FC = () => (
  <Ep09WorkbenchDissection
    specimenSrc="media/ep09/concrete_keystone_ring_cutout.png"
    specimenWidthPx={490}
    specimenBottomPx={150}
    eyebrow="1994 THREE-TUBE ARCHITECTURE // PRECAST LINING"
    title="6-SEGMENT KEYSTONE RING"
    callouts={[
      {
        x: 110,
        y: 270,
        label: "TAPERED KEYSTONE WEDGE",
        sub: "LOCKS RING UNDER 11-BAR COMPRESSION",
        delay: 14,
        arrowFrom: { x: 340, y: 24 },
        arrowTo: { x: 815, y: 105 },
      },
      {
        x: 110,
        y: 585,
        label: "7.6M RAIL TUBE SEGMENTS",
        sub: "TWO RAIL BORES + 4.8M SERVICE TUNNEL",
        delay: 40,
        arrowFrom: { x: 340, y: 24 },
        arrowTo: { x: 635, y: 38 },
      },
      {
        x: 1320,
        y: 540,
        label: "BOLTED EPDM WATER SEAL",
        sub: "ZERO OCEAN SEEPAGE ONTO TRACKS",
        delay: 64,
        arrowFrom: { x: -22, y: 24 },
        arrowTo: { x: -165, y: 115 },
      },
    ]}
  />
);

/** Beat 4 (Human Analogy): Folkestone to Coquelles in 35 Minutes — Scale Comparator */
const Beat04SubseaScaleComparator: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep09/dover_cliffs_strait_plate.jpg"
      preset="slow-dolly"
      darken={0.54}
      lightBeam="bone"
      particles={false}
      seed="ep09-ch01-b04"
    />
    <CinemaMinimalHud
      leftText="FOLKESTONE UK → COQUELLES CALAIS // 50.45 KM"
      rightText="2,500-TON FREIGHT SHUTTLES & EUROSTAR"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 180 }}>
      <EditorialHeroStat
        eyebrow="CROSSING TIME SHRUNK UNDERWATER"
        value="35 MINUTES"
        subline="Sleek Eurostar expresses and 2,500-ton double-deck shuttles glide beneath millions of tons of crushing seawater without a single drop leaking onto the rails."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={8}
      />
    </div>
    <div style={{ position: "absolute", right: 92, top: 255 }}>
      <ScaleComparator
        title="CHANNEL TUNNEL SCALE BENCHMARKS"
        enterFrame={14}
        items={[
          { label: "Continuous Undersea Bore (#1 on Earth)", metric: "37.9 km", ratio: 1.0, highlight: true },
          { label: "Total Portal-to-Portal Length", metric: "50.45 km", ratio: 0.92, highlight: true },
          { label: "Depth Below Sea Level (Max)", metric: "-75 meters", ratio: 0.68 },
          { label: "Sea Crossing vs Surface Ferry (90m)", metric: "35 min", ratio: 0.39 },
        ]}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Moody Concrete Underground Rail Bore (preset='slow-dolly') — Four Physics Traps */
const Beat05FourPhysicsTraps: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep09/broll_03_concrete_bore_hd.mp4"
      imageSrc="media/ep09/empty_subsea_tunnel_bore.jpg"
      preset="slow-dolly"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep09-ch01-b05"
    />
    <CinemaMinimalHud
      leftText="120-YEAR DESIGN LIFE // 11 BAR SEAWATER LOAD"
      rightText="FOUR BRUTAL ENGINEERING TRAPS"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="DEFEATING UNDERSEA PHYSICS"
        value="11 BARS · 250 MW"
        subline="Keeping three concrete tubes alive demanded solving flooded seabed geology, blind laser excavation, piston air walls, and 250 megawatts of trapped rail heat."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Subsea Tunnel Bore + High-Speed Train Cutout */
const Beat06HighSpeedTrainDepthBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep09/empty_subsea_tunnel_bore.jpg"
    fgCutoutSrc="media/ep09/highspeed_train_cutout.png"
    giantBackText="50.45KM"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={325}
    giantTopPx={195}
    topHeadline="OPENING THE BLUEPRINT"
    topEyebrow="ONE 25-METER PREHISTORIC RIBBON BENEATH THE WAVES"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={980}
    fgBottomPx={42}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep09Chapter01: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp09Chapter("ch01");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/whoosh.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01KineticSlamColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02StraitShippingHazard />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03PrecastKeystoneWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04SubseaScaleComparator />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05FourPhysicsTraps />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06HighSpeedTrainDepthBridge />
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
