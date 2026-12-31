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
  BlueprintCaliperCallout,
  CinemaMediaPlate,
  CinemaMinimalHud,
  EditorialHeroStat,
} from "../../components/CinemaCameraRig";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  hardBeatFlashCut,
  matchCutZoom,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep06WorkbenchDissection } from "./Ep06WorkbenchDissection";
import { SatelliteSarRadarSim } from "./SatelliteSarRadarSim";
import { getEp06Chapter } from "./ep06Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving Seamless-Loop Orbital Earth Ocean Horizon B-Roll */
const Beat01OrbitalOceanParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep06/broll_06_orbital_earth_ocean.mp4"
      imageSrc="media/ep06/storm_clouds_orbital.jpg"
      preset="dolly-in"
      darken={0.34}
      lightBeam="bone"
      particles={false}
      seed="ep06-ch05-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 05 // HUNTING MONSTERS FROM SPACE"
      rightText="700 KM LOW EARTH ORBIT"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 155 }}>
      <EditorialHeroStat
        eyebrow="UNMONITORED OPEN SEA SURFACE"
        value="360M KM²"
        subline="A 30-meter wall can spike, break a hull, and vanish in 90 seconds with zero witnesses."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Dense Cyclone Clouds Blind Optical Satellites */
const Beat02CycloneCloudBlindspot: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep06/storm_clouds_orbital.jpg"
      preset="tension-push"
      darken={0.34}
      lightBeam="bone"
      particles={false}
      seed="ep06-ch05-b02"
    />
    <CinemaMinimalHud
      leftText="THE BLIND SPOT // OPTICAL CAMERAS & SPARSE BUOYS"
      rightText="EXTRATROPICAL WINTER CYCLONE DECK"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 155 }}>
      <EditorialHeroStat
        eyebrow="OPTICAL SATELLITE VISIBILITY"
        value="0% THROUGH CLOUDS"
        subline="Weather buoys sit hundreds of kilometers apart, and opaque storm clouds blind standard optical imaging."
        accent={EDITORIAL.crimsonText}
        delayFrames={12}
      />
    </div>
    <BlueprintCaliperCallout
      x1={560}
      y1={752}
      x2={1360}
      y2={752}
      label="5.4 GHZ C-BAND MICROWAVES"
      sublabel="PIERCE STRAIGHT THROUGH CYCLONE CLOUD COVER"
      color={EDITORIAL.oxidizedBrass}
      delayFrames={36}
    />
  </AbsoluteFill>
);

/** Beat 3 (SIGNATURE SIMULATOR 3A): Satellite Synthetic Aperture Radar (SAR) Orbital Scan Simulator */
const Beat03SarOrbitalSim: React.FC = () => (
  <AbsoluteFill>
    <SatelliteSarRadarSim mode="sar-orbital" />
    <CinemaMinimalHud
      leftText="ESA PROJECT MAXWAVE // SYNTHETIC APERTURE RADAR"
      rightText="CLOUD-PIERCING WAVE-SPECTRUM INVERSION"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): Sentinel-1 Class SAR Spacecraft Specimen on Naval Architect's Chart Table */
const Beat04SarSatelliteWorkbench: React.FC = () => (
  <Ep06WorkbenchDissection
    specimenSrc="media/ep06/sar_satellite_cutout.png"
    specimenWidthPx={900}
    eyebrow="ORBITAL OCEAN HUNTER"
    title="SENTINEL-CLASS SAR SPACECRAFT"
    callouts={[
      { x: 105, y: 270, label: "12M PLANAR SAR ANTENNA", sub: "C-BAND PHASED-ARRAY MICROWAVE", delay: 16, arrowFrom: { x: 280, y: 22 }, arrowTo: { x: 655, y: 476 } },
      { x: 1320, y: 290, label: "10+ MONSTERS IN 3 WEEKS", sub: "SHATTERED 10,000-YEAR MYTH", delay: 42, arrowFrom: { x: -16, y: 22 }, arrowTo: { x: -375, y: 306 } },
      { x: 1320, y: 635, label: "BRAGG WAVE INVERSION", sub: "MAPS 2D ENERGY ACROSS 250 KM", delay: 68, arrowFrom: { x: -16, y: 12 }, arrowTo: { x: -185, y: 76 } },
    ]}
  />
);

/** Beat 5 (SIGNATURE SIMULATOR 3B): Shipboard X-Band Marine Wave Radar — 2-Minute Early Warning */
const Beat05XBandEarlyWarningSim: React.FC = () => (
  <AbsoluteFill>
    <SatelliteSarRadarSim mode="xband-routing" />
    <CinemaMinimalHud
      leftText="SHIPBOARD EARLY WARNING // X-BAND SEA-CLUTTER SOLVER"
      rightText="5 KM RANGE → 120-SECOND BRIDGE ALERT"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Storm Horizon + X-Band Scanner Cutout */
const Beat06WilderOceanBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep06/empty_storm_horizon.jpg"
    fgCutoutSrc="media/ep06/xband_radar_cutout.png"
    giantBackText="2 MIN"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={400}
    giantTopPx={180}
    topHeadline="REWRITING NAVIGATION"
    topEyebrow="KEEPING MEGASHIPS OUT OF CAUSTIC ZONES"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={840}
    fgBottomPx={78}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep06Chapter05: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp06Chapter("ch05");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/sonar_ping.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/whoosh.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01OrbitalOceanParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02CycloneCloudBlindspot />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03SarOrbitalSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 45%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04SarSatelliteWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05XBandEarlyWarningSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06WilderOceanBridge />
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
