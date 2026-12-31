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
  ContinuousCameraStage,
  directionalMaskSweep,
  FlowStream,
  hardBeatFlashCut,
  matchCutZoom,
  ScaleComparator,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { PistonReliefAeroSim } from "./PistonReliefAeroSim";
import { getEp09Chapter } from "./ep09Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving 4K High-Speed Rail Bore — Train Turns Into a Giant Syringe */
const Beat01SyringeTunnelParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep09/broll_01_tunnel_pov_4k.mp4"
      imageSrc="media/ep09/empty_subsea_tunnel_bore.jpg"
      preset="tension-push"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep09-ch04-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 04 // THE 160 KM/H PISTON-EFFECT AIR WALL"
      rightText="CONFINED 50KM CONCRETE CYLINDER PHYSICS"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="CONFINED SUBSEA AERODYNAMICS"
        value="GIANT SYRINGE"
        subline="In open air, a locomotive slices smoothly aside the atmosphere. Inside a sealed 7.6-meter concrete cylinder, a 160 km/h shuttle slams into a wall of compressed air."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (SIGNATURE v7.3 SIMULATOR #3A): Unvented PressureWaveTube (+4.2 kPa Bow Compression Wall) */
const Beat02SealedAirWallSim: React.FC = () => (
  <AbsoluteFill>
    <PistonReliefAeroSim mode="sealed-bore-airwall" />
    <CinemaMinimalHud
      leftText="UNVENTED BORE // 45% BLOCKAGE RATIO"
      rightText="+4.2 KPA NOSE WALL · EARDRUM & POWER SPIKE"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** Beat 3 (SIGNATURE v7.3 SIMULATOR #3B): Vented PressureWaveTube (187 Overhead 250m Relief Arches, -30% Drag) */
const Beat03ReliefDuctsSim: React.FC = () => (
  <AbsoluteFill>
    <PistonReliefAeroSim mode="250m-relief-ducts" />
    <CinemaMinimalHud
      leftText="187 OVERHEAD RELIEF ARCHES // EVERY 250 METERS"
      rightText="AERODYNAMIC DRAG SLASHED BY ~30%"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): ContinuousCameraStage Across Real Overhead Relief Duct Plate + Drag Comparator */
const Beat04EqualizerLoopStage: React.FC = () => {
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
        <Img src={staticFile("media/ep09/piston_relief_duct_plate.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 22, backgroundColor: "rgba(9,13,20,0.88)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.oxidizedBrass }}>
          2-METER OVERHEAD PISTON-RELIEF DUCT // ARCING ABOVE SERVICE TUNNEL
        </div>
      </div>

      <svg width="3500" height="1680" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1500 755 L 1840 755" color={EDITORIAL.oxidizedBrass} width={5.5} speedPxPerFrame={5.4} />
      </svg>

      <div style={{ position: "absolute", left: 1840, top: 430, width: 880, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>CONTINUOUS EQUALIZER LOOP</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>-30% AERODYNAMIC DRAG</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.paperWarm, marginTop: 8 }}>Bow-wave air vents over the Service Tunnel into the adjacent rail bore and loops right back into the low-pressure wake behind the train.</div>
      </div>

      <div style={{ position: "absolute", left: 1840, top: 760 }}>
        <ScaleComparator
          title="AERODYNAMIC LOAD COMPARISON AT 160 KM/H"
          enterFrame={24}
          items={[
            { label: "Unvented Single 7.6m Bore (Sealed)", metric: "100% Base Drag", ratio: 1.0 },
            { label: "With 187 Overhead 250m Relief Arches", metric: "-30% Drag Cut", ratio: 0.7, highlight: true },
            { label: "Peak Cabin Pressure Wave Relief", metric: "Eardrum-Safe", ratio: 0.56, highlight: true },
          ]}
        />
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 5 (Stakes): Motorized Steel Butterfly Fire Dampers Inside Every Relief Arch */
const Beat05ButterflyDamperStakes: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep09/piston_relief_duct_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep09-ch04-b05"
    />
    <CinemaMinimalHud
      leftText="SMOKE ISOLATION FAILSAFE // EVERY 250 METERS"
      rightText="187 MOTORIZED STEEL BUTTERFLY DAMPERS"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="INSTANT PNEUMATIC ISOLATION"
        value="187 DAMPERS"
        subline="Heavy motorized steel butterfly valves inside every relief arch slam shut in seconds during maintenance or smoke incidents so exhaust can never cross between rail bores."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Subsea Tunnel Bore + Chilled Pipe Manifold Cutout */
const Beat06ChilledManifoldBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep09/empty_subsea_tunnel_bore.jpg"
    fgCutoutSrc="media/ep09/chilled_pipe_manifold_cutout.png"
    giantBackText="250MW"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={360}
    giantTopPx={185}
    topHeadline="TRAPPED UNDERGROUND HEAT"
    topEyebrow="480 KM OF COOLING PIPES & +50 PA AIRLOCKS NEXT"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={620}
    fgBottomPx={32}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep09Chapter04: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp09Chapter("ch04");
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
          <Beat01SyringeTunnelParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "up" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02SealedAirWallSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 18 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03ReliefDuctsSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04EqualizerLoopStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "48% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05ButterflyDamperStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06ChilledManifoldBridge />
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
