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
import { MapLibreCableFlyover } from "../../components/MapLibreCableFlyover";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  ContinuousCameraStage,
  directionalMaskSweep,
  FlowStream,
  GroundedCutout,
  matchCutZoom,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep05WorkbenchDissection } from "./Ep05WorkbenchDissection";
import { MagneticPinchSim } from "./MagneticPinchSim";
import { FUSION_CORRIDOR_MARKERS, FUSION_PULSED_CORRIDOR, getEp05Chapter } from "./ep05Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving High-Voltage Substation B-Roll — You Cannot Pull 80 TW from a City Grid */
const Beat01GridSubstationParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep05/broll_04_power_substation.mp4"
      imageSrc="media/ep05/capacitor_bank_oil_tank.jpg"
      preset="dolly-in"
      darken={0.38}
      lightBeam="brass"
      particles={false}
      seed="ep05-ch03-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 03 // THE 60-MEGA-AMP LIGHTNING RING"
      rightText="CONTINENTAL GRID PARADOX"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 152 }}>
      <EditorialHeroStat
        eyebrow="INSTANTANEOUS POWER DEMAND"
        value="80–290 TW"
        subline="Pulling fusion-grade power straight from a utility substation would black out an entire continent."
        accent={EDITORIAL.crimsonText}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail / Hardware Specimen): Oil-Submerged Marx Capacitor Module on Walnut Workbench */
const Beat02MarxCapacitorBench: React.FC = () => (
  <Ep05WorkbenchDissection
    specimenSrc="media/ep05/marx_capacitor_cutout.png"
    specimenWidthPx={620}
    eyebrow="TIME-COMPRESSION BUILDING BLOCK"
    title="OIL-SUBMERGED MARX BANK"
    callouts={[
      { x: 120, y: 295, label: "PORCELAIN HV BUSHINGS", sub: "MULTI-MILLION-VOLT ISOLATION", delay: 16, arrowFrom: { x: 290, y: 22 }, arrowTo: { x: 685, y: 45 } },
      { x: 1320, y: 315, label: "LAMINATED COPPER BUS", sub: "LOW-INDUCTANCE SERIES STACK", delay: 42, arrowFrom: { x: -16, y: 20 }, arrowTo: { x: -285, y: -70 } },
      { x: 1320, y: 625, label: "TRANSFORMER OIL VAULT", sub: "SUPPRESSES PREMATURE ARCING", delay: 68, arrowFrom: { x: -16, y: 10 }, arrowTo: { x: -210, y: -12 } },
    ]}
  />
);

/** Beat 3 (SIGNATURE SIMULATOR 1): 60-MA Radial Capacitor-Bank Discharge & Time-Compression Simulator */
const Beat03CapacitorRingSim: React.FC = () => (
  <AbsoluteFill>
    <MagneticPinchSim mode="capacitor-ring" />
    <CinemaMinimalHud
      leftText="60-MA PULSED-POWER DRIVER SIMULATOR"
      rightText="36 RADIAL MARX BANKS → 100 NS SPIKE"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): ContinuousCameraStage + GroundedCutout SF6 Laser-Triggered Rimfire Switch */
const Beat04LaserSwitchWaterStage: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <ContinuousCameraStage
      worldWidth={3840}
      worldHeight={1700}
      keyframes={[
        { frame: 0, fx: 1120, fy: 820, zoom: 1.05 },
        { frame: Math.round(durationInFrames * 0.52), fx: 1920, fy: 840, zoom: 1.18 },
        { frame: durationInFrames, fx: 2680, fy: 840, zoom: 1.08 },
      ]}
    >
      {/* Left Station: Oil Tank Photograph */}
      <div style={{ position: "absolute", left: 380, top: 420, width: 1080, height: 640, border: `2px solid ${EDITORIAL.oxidizedBrass}`, overflow: "hidden" }}>
        <Img src={staticFile("media/ep05/capacitor_bank_oil_tank.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 24, backgroundColor: "rgba(9,13,20,0.88)", padding: "10px 16px", fontFamily: FONTS.mono, fontSize: 15, color: EDITORIAL.oxidizedBrass }}>
          36 RADIAL OIL MARX CAPACITOR BAYS
        </div>
      </div>

      {/* Connecting Pulse Compression FlowStreams */}
      <svg width="3840" height="1700" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1460 740 L 2380 740" color={EDITORIAL.oxidizedBrass} width={6} speedPxPerFrame={6.5} />
      </svg>

      {/* Center GroundedCutout: Real Photoreal SF6 Laser-Triggered Rimfire Spark Switch */}
      <div style={{ position: "absolute", left: 1620, top: 380, width: 600, height: 820 }}>
        <GroundedCutout
          baseSrc="media/ep05/laser_switch_cutout.png"
          widthPx={420}
          bottomPx={80}
          enterFrame={8}
          lightWrapTint="rgba(244, 241, 234, 0.24)"
        />
      </div>

      {/* Right Station: 10^9 : 1 Time Compression Metric */}
      <div style={{ position: "absolute", left: 2340, top: 495, width: 880, backgroundColor: "rgba(14,42,77,0.9)", borderLeft: `5px solid ${EDITORIAL.boneWhite}`, padding: "34px 40px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 3.5, color: EDITORIAL.oxidizedBrass }}>
          UV LASER-TRIGGERED SF6 RIMFIRE SYNC
        </div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 118, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.92, marginTop: 6 }}>
          1,000,000,000×
        </div>
        <div style={{ fontFamily: FONTS.body, fontSize: 24, color: EDITORIAL.paperWarm, marginTop: 12 }}>
          Minutes of stored charge squeezed through 2,000,000 liters of deionized water into a single 100-nanosecond thunderbolt.
        </div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 5 (Stakes — Single MapLibre Flyover for Entire Episode): US & Global Fusion Engineering Corridor */
const Beat05FusionCorridorMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={FUSION_PULSED_CORRIDOR}
      markers={FUSION_CORRIDOR_MARKERS}
      center={[-64, 41]}
      zoom={2.05}
      lineColor={EDITORIAL.oxidizedBrass}
      coreColor={EDITORIAL.boneWhite}
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <CinemaMinimalHud
      leftText="PULSED POWER ENGINEERING CORRIDOR"
      rightText="SANDIA Z · LLNL · EVERETT · ITER BENCHMARK"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 84, bottom: 148 }}>
      <EditorialHeroStat
        eyebrow="EPICENTER // ALBUQUERQUE, NEW MEXICO"
        value="Z-MACHINE"
        subline="From 26-MA national lab drivers to next-generation 60-MA pulsed magnetic fusion platforms."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={20}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Vacuum Chamber + Concentric Steel/Copper MITL Disc Cutout */
const Beat06MitlDepthBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep05/vacuum_chamber_empty.jpg"
    fgCutoutSrc="media/ep05/mitl_disc_cutout.png"
    giantBackText="MITL"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={410}
    giantTopPx={185}
    topHeadline="INTO THE 3-METER CORE"
    topEyebrow="MAGNETICALLY INSULATED TRANSMISSION DISCS"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={760}
    fgBottomPx={32}
    bgDarken={0.34}
    cameraDirection="push-in"
  />
);

export const Ep05Chapter03: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp05Chapter("ch03");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/seismic_impact.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01GridSubstationParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02MarxCapacitorBench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03CapacitorRingSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04LaserSwitchWaterStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05FusionCorridorMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06MitlDepthBridge />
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
            <Sequence key={i} from={tr} durationInFrames={42}>
              <Audio src={staticFile(sfxFiles[i % sfxFiles.length])} volume={0.46} />
            </Sequence>
          ))}
        </>
      )}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
