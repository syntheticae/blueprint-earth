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
  ContinuousCameraStage,
  directionalMaskSweep,
  hardBeatFlashCut,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { BladeOffContainmentSim } from "./BladeOffContainmentSim";
import { Ep11WorkbenchDissection } from "./Ep11WorkbenchDissection";
import { getEp11Chapter } from "./ep11Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1: Chapter 06 Opener on Archival Public-Domain NASA Glenn Propulsion Research Footage */
const Beat01Far3394Law: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep11/broll_05_nasa_glenn_engines_wm_hd.mp4"
      imageSrc="media/ep11/blade_off_test_cell_plate.jpg"
      preset="dolly-in"
      darken={0.54}
      lightBeam="bone"
      particles={false}
      seed="ep11-ch06-b01"
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage:
          "linear-gradient(90deg, rgba(6, 10, 18, 0.86) 0%, rgba(6, 10, 18, 0.56) 50%, rgba(6, 10, 18, 0.18) 100%)",
        pointerEvents: "none",
      }}
    />
    <CinemaMinimalHud
      leftText="CHAPTER 06 // THE EXPLOSIVE BLADE-OFF TEST"
      rightText="FEDERAL AVIATION REGULATION 33.94 CERTIFICATION"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 168 }}>
      <EditorialHeroStat
        eyebrow="MANDATORY BEFORE CARRYING PASSENGERS"
        value="FAR 33.94"
        subline="Aviation law requires manufacturers to sacrifice a brand-new engine—detonating a fan blade cleanly off its hub at 100 percent maximum takeoff power."
        accent={EDITORIAL.signalCrimson}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Moving 4K Spinning Turbofan Intake — Supersonic Tip Kinetic Energy */
const Beat02SupersonicFanEnergy: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep11/broll_01_turbofan_intake_4k.mp4"
      imageSrc="media/ep11/blade_off_test_cell_plate.jpg"
      preset="slow-dolly"
      darken={0.46}
      lightBeam="crimson"
      particles={false}
      seed="ep11-ch06-b02"
    />
    <CinemaMinimalHud
      leftText="2,500 RPM · 3-METER FAN // SUPERSONIC TIP VELOCITY"
      rightText="DETACHED BLADE = COMPACT CAR AT HIGHWAY SPEED"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 170 }}>
      <EditorialHeroStat
        eyebrow="MACH 1.2 FAN TIP ENERGY"
        value="2,500 RPM"
        subline="Spinning faster than the speed of sound at the tips, a single detached carbon-titanium blade carries roughly the impact energy of a compact car slamming into concrete at highway speed."
        accent={EDITORIAL.signalCrimson}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): FAR 33.94 Explosive Blade-Off & 10ms Containment Ring Flex Simulator */
const Beat03BladeOffContainmentSim: React.FC = () => <BladeOffContainmentSim />;

/** Beat 4 (Human Analogy): Grounded Forged Powder-Alloy Turbine Rotor Disk Hub on Workbench (2/2 max uses) */
const Beat04ContainmentHubWorkbench: React.FC = () => (
  <Ep11WorkbenchDissection
    specimenSrc="media/ep11/turbine_disk_hub_cutout.png"
    specimenWidthPx={500}
    specimenBottomPx={125}
    eyebrow="POST-DETONATION ROTOR INTEGRITY // ZERO DISK BURST ALLOWED"
    title="FORGED TURBINE DISK & HUB"
    callouts={[
      {
        x: 96,
        y: 265,
        label: "BROACHED FIR-TREE SLOTS",
        sub: "LOCK REMAINING BLADES UNDER VIOLENT IMBALANCE",
        delay: 14,
        arrowFrom: { x: 250, y: 58 },
        arrowTo: { x: 724, y: 191 },
      },
      {
        x: 96,
        y: 595,
        label: "POWDER-METALLURGY SUPERALLOY",
        sub: "ABSORBS ASYMMETRIC SHOCK WITHOUT SHATTERING",
        delay: 40,
        arrowFrom: { x: 250, y: 58 },
        arrowTo: { x: 754, y: 81 },
      },
      {
        x: 1320,
        y: 490,
        label: "15-SECOND ZERO-BURST HUB",
        sub: "CONTAINED INSIDE BRAIDED COMPOSITE BARREL",
        delay: 64,
        arrowFrom: { x: -24, y: 24 },
        arrowTo: { x: -180, y: 116 },
      },
    ]}
  />
);

/** Beat 5 (Stakes): 15-Second Unbalanced Run-Down & 2030 Open-Fan / Geared -20% Fuel Frontier */
const Beat05OpenFanFutureStakes: React.FC = () => (
  <ContinuousCameraStage
    worldWidth={1920}
    worldHeight={1080}
    showBlueprintGrid={false}
    keyframes={[
      { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
      { frame: 180, fx: 954, fy: 536, zoom: 1.022 },
      { frame: 400, fx: 968, fy: 542, zoom: 1.012 },
    ]}
  >
    <AbsoluteFill>
      <CinemaMediaPlate
        videoSrc="media/ep11/broll_06_wing_runway_takeoff_4k.mp4"
        imageSrc="media/ep11/empty_jet_runway_dusk.jpg"
        preset="dolly-out"
        darken={0.46}
        lightBeam="bone"
        particles={false}
        seed="ep11-ch06-b05"
      />
      <CinemaMinimalHud
        leftText="POST-IMPACT SURVIVAL // 15 SEC ZERO FIRE · ZERO MOUNT BREAK"
        rightText="2030 OPEN-FAN & GEARED CORES: -20% FUEL BURN"
        accent={EDITORIAL.oxidizedBrass}
      />
      <div style={{ position: "absolute", left: 96, top: 170 }}>
        <EditorialHeroStat
          eyebrow="2030 PROPULSION FRONTIER"
          value="-20% FUEL BURN"
          subline="After enduring 15 seconds of violent imbalance with zero fire, these same composite fans and ceramic cores now power geared and open-fan demonstrators targeting another 20 percent drop in fuel burn."
          accent={EDITORIAL.oxidizedBrass}
          delayFrames={10}
        />
      </div>
    </AbsoluteFill>
  </ContinuousCameraStage>
);

/** Beat 6 (Outro Bridge): DepthLayeredHero on EMPTY Jet Runway Dusk + Armored Kevlar Containment Ring (1/2 max uses) */
const Beat06BlueprintOutro: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep11/empty_jet_runway_dusk.jpg"
    fgCutoutSrc="media/ep11/kevlar_containment_ring_cutout.png"
    giantBackText="10 MS"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={325}
    giantTopPx={165}
    topHeadline="ENGINEERING AT THE EDGE OF PHYSICS"
    topEyebrow="ONE CRYSTAL • 400 COOLING JETS • 1,700°C FIRE · BLUEPRINT EARTH"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={475}
    fgBottomPx={44}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep11Chapter06: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp11Chapter("ch06");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 18, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01Far3394Law />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02SupersonicFanEnergy />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03BladeOffContainmentSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04ContainmentHubWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05OpenFanFutureStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06BlueprintOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 22 : undefined} />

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
