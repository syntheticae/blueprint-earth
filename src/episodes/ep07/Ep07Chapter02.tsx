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
import { WindVortexTaperSim } from "./WindVortexTaperSim";
import { getEp07Chapter } from "./ep07Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving 4K Taipei 101 Twilight Cloud Timelapse — Gravity Isn't The Main Killer */
const Beat01HighAltitudeWindParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep07/broll_04_taipei_twilight_4k.mp4"
      imageSrc="media/ep07/burj_vs_clouds_plate.jpg"
      preset="dolly-in"
      darken={0.40}
      lightBeam="bone"
      particles={false}
      seed="ep07-ch02-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 02 // CONFUSING THE WIND"
      rightText="UPPER-TROPOSPHERE JET SHEAR"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="1,000-METER LATERAL WIND FORCE"
        value="180 KM/H"
        subline="At a full kilometer above the Red Sea, gale-force air treats a slender skyscraper like an aircraft wing standing straight up."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): ContinuousCameraStage Gliding Across Boundary-Layer Wind Tunnel Lab -> Vortex Resonance */
const Beat02WindTunnelLabStage: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <ContinuousCameraStage
      worldWidth={3500}
      worldHeight={1680}
      keyframes={[
        { frame: 0, fx: 1100, fy: 800, zoom: 1.04 },
        { frame: Math.round(durationInFrames * 0.5), fx: 1600, fy: 810, zoom: 0.74 },
        { frame: durationInFrames, fx: 2240, fy: 800, zoom: 1.04 },
      ]}
    >
      {/* Left Anchor: Boundary-Layer Smoke Wind Tunnel Lab */}
      <div style={{ position: "absolute", left: 480, top: 430, width: 1020, height: 650, border: `2px solid ${EDITORIAL.oxidizedBrass}`, overflow: "hidden" }}>
        <Img src={staticFile("media/ep07/wind_tunnel_smoke_plate.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 22, backgroundColor: "rgba(9,13,20,0.88)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.oxidizedBrass }}>
          BOUNDARY-LAYER WIND TUNNEL // VORTEX SHEDDING TEST
        </div>
      </div>

      {/* Connecting Airflow Stream */}
      <svg width="3500" height="1680" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1500 755 L 1840 755" color={EDITORIAL.signalCrimson} width={5} speedPxPerFrame={5.4} />
      </svg>

      {/* Right Upper Node: Blunt Box Failure */}
      <div style={{ position: "absolute", left: 1840, top: 430, width: 880, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.mutedStone}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.mutedStone }}>BLUNT RECTANGULAR TOWER · NAIVE DESIGN</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>SYNCHRONIZED VORTEX WHIP</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.mutedStone, marginTop: 8 }}>Low-pressure eddies peel alternatively off sharp square corners, pushing sideways perpendicular to the wind.</div>
      </div>

      {/* Right Lower Node: Resonance Danger */}
      <div style={{ position: "absolute", left: 1840, top: 755, width: 880, backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `5px solid ${EDITORIAL.signalCrimson}`, padding: "26px 34px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: EDITORIAL.crimsonText }}>KÁRMÁN LOCK-IN RESONANCE</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 78, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>VIOLENT ±3.8M LATERAL SWAY</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.paperWarm, marginTop: 8 }}>When shedding frequency matches the spire&apos;s natural period, structural fatigue and top-floor motion sickness explode.</div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 3 (SIGNATURE SIMULATOR #1A): Animated Kármán Vortex-Shedding Wind-Tunnel Taper Simulator */
const Beat03KarmanVortexSim: React.FC = () => (
  <AbsoluteFill>
    <WindVortexTaperSim mode="karman-vortex" />
    <CinemaMinimalHud
      leftText="AERODYNAMIC CONFUSION // TRI-PETAL Y-TAPER"
      rightText="BLUNT BOX VS JEDDAH STEPPED WINGS"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): Genuine NASA Public Domain 1080p Wind Tunnel Archival B-Roll — Breaking Marching Step */
const Beat04NasaWindTunnelFootage: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep07/broll_05_nasa_wind_tunnel_hd.mp4"
      imageSrc="media/ep07/wind_tunnel_smoke_plate.jpg"
      preset="tension-push"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep07-ch02-b04"
    />
    <CinemaMinimalHud
      leftText="NASA LANGLEY ARCHIVAL FOOTAGE // PUBLIC DOMAIN"
      rightText="SCRAMBLING STROUHAL VORTEX FREQUENCIES"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="STEPPED Y-WING AERODYNAMIC GAIN"
        value="-62% LOAD"
        subline="Changing tower width across 250+ floors breaks air out of marching lock-step—slashing crosswind force without tons of extra steel."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (SIGNATURE SIMULATOR #1B): 800-Ton Suspended Tuned Mass Damper (TMD) Pendulum Counterweight Simulator */
const Beat05TmdPendulumSim: React.FC = () => (
  <AbsoluteFill>
    <WindVortexTaperSim mode="tmd-counterweight" />
    <CinemaMinimalHud
      leftText="CROWN VIBRATION CONTROL // INERTIAL DAMPING"
      rightText="800-TON TUNED MASS DAMPER PENDULUM"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Wind Tunnel Chamber + 800-Ton TMD Pendulum Specimen Cutout */
const Beat06TmdDepthBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep07/empty_wind_tunnel_chamber.jpg"
    fgCutoutSrc="media/ep07/tmd_pendulum_cutout.png"
    giantBackText="800T"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.90}
    giantFontSize={410}
    giantTopPx={220}
    topHeadline="WIND TAMED — GRAVITY NEXT"
    topEyebrow="INSIDE THE 500-METER ELEVATOR CLIFF"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={410}
    fgBottomPx={18}
    bgDarken={0.34}
    cameraDirection="push-in"
  />
);

export const Ep07Chapter02: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp07Chapter("ch02");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whoosh.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01HighAltitudeWindParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02WindTunnelLabStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03KarmanVortexSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04NasaWindTunnelFootage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05TmdPendulumSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06TmdDepthBridge />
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
