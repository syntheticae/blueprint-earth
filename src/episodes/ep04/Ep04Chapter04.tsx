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
  hardBeatFlashCut,
  matchCutZoom,
  ScaleComparator,
  shutterIrisWipe,
} from "../../components/v6";
import {
  computeTransitionDurations,
  computeTransitionTriggerFrames,
} from "../../lib/autoBeatTimeline";
import { RadarWaveSim } from "./RadarWaveSim";
import { ThermalExhaustSim } from "./ThermalExhaustSim";
import { StealthWorkbenchDissection } from "./StealthWorkbenchDissection";
import { getEp04Chapter } from "./ep04Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const TRANSITION_FRAMES = 18;

/** Beat 1 (Paradox): Moving Spinning Turbofan Compressor B-Roll — Jet Engine Modulation (JEM) */
const Beat01TurbineMirrorParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep04/broll_03_jet_turbine.mp4"
      imageSrc="media/ep04/ep04_fullbleed_stealth_hero.jpg"
      preset="tension-push"
      darken={0.42}
      lightBeam="none"
      particles={false}
      seed="ep04-ch04-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 04 // HIDING FOUR JET ENGINES"
      rightText="DOPPLER FINGERPRINT: 10,000 RPM TITANIUM"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 158 }}>
      <EditorialHeroStat
        eyebrow="JET ENGINE MODULATION (JEM)"
        value="200 KM"
        subline="Spinning curved titanium compressor blades scatter a distinct Doppler radar fingerprint readable from two hundred kilometers away."
        accent={EDITORIAL.crimsonText}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Why Intake Mesh Grilles Choke Airflow at 50,000 Feet */
const Beat02IntakeGrilleFail: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep04/empty_twilight_sky.jpg"
      preset="dolly-in"
      darken={0.46}
      lightBeam="bone"
      particles={false}
      seed="ep04-ch04-b02"
    />
    <CinemaMinimalHud
      leftText="PROPULSION PARADOX // 50,000 FT"
      rightText="THIN STRATOSPHERE · ZERO INTAKE STARVATION"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 152 }}>
      <EditorialHeroStat
        eyebrow="WHY RADAR GRILLES FAIL"
        value="STALL RISK"
        subline="Placing a flat metal radar screen over the engine mouth starves high-altitude compressors and destroys range."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
    <div style={{ position: "absolute", right: 92, bottom: 162 }}>
      <ScaleComparator
        title="ENGINE INTAKE RCS COMPARISON"
        enterFrame={18}
        items={[
          { label: "Exposed Conventional Turbofan", metric: "+18 dBsm SPIKE", ratio: 1.0 },
          { label: "Mesh Radar Blocker Grille", metric: "-10 dB (CHOKED)", ratio: 0.44 },
          { label: "RAM-Lined Serpentine S-Duct", metric: "-38 dB (CLEAN FLOW)", ratio: 0.06, highlight: true },
        ]}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): Animated Serpentine S-Duct RAM Absorption Simulator (-12 -> -24 -> -38 dB) */
const Beat03SDuctSim: React.FC = () => (
  <AbsoluteFill>
    <RadarWaveSim mode="s-duct" />
    <CinemaMinimalHud
      leftText="SERPENTINE S-DUCT SIMULATOR"
      rightText="4 RAM BOUNCES · 99.99% ATTENUATION"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): Grounded S-Duct + Titanium Compressor Specimen on Stealth Workbench */
const Beat04DarkroomMazeDissection: React.FC = () => (
  <AbsoluteFill>
    <StealthWorkbenchDissection
      specimenSrc="media/ep04/sduct_turbine_cutout.png"
      specimenWidthPx={1040}
      callouts={[
        {
          x: 112,
          y: 156,
          label: "CARBON S-DUCT WALL",
          sub: "FERRITE-LINED DARKROOM MAZE",
          arrowFrom: { x: 210, y: 80 },
          arrowTo: { x: 525, y: 270 },
          delay: 14,
        },
        {
          x: 1345,
          y: 168,
          label: "BURIED TITANIUM FAN",
          sub: "ZERO DIRECT LINE OF SIGHT",
          arrowFrom: { x: -20, y: 74 },
          arrowTo: { x: -110, y: 370 },
          delay: 36,
        },
      ]}
    />
    <CinemaMinimalHud
      leftText="HARDWARE CUTAWAY // DARKROOM MAZE PRINCIPLE"
      rightText="AIR BENDS FREELY · RADAR DIES ON WALLS"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes): ThermalExhaustSim — Dorsal Ceramic Exhaust Troughs & Infrared Plume Suppression */
const Beat05ThermalExhaustStakes: React.FC = () => (
  <AbsoluteFill>
    <ThermalExhaustSim />
    <CinemaMinimalHud
      leftText="THERMAL STEALTH // INFRARED SUPPRESSION"
      rightText="910°C CORE → DORSAL CERAMIC TROUGH"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Hangar Bay + Dorsal B-2 Planform Cutout -> Tailless Bridge */
const Beat06NoTailBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep04/hangar_bay_empty.jpg"
    fgCutoutSrc="media/ep04/b2_dorsal_cutout.png"
    giantBackText="-38 DB"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.88}
    giantFontSize={385}
    giantTopPx={160}
    topHeadline="ONE MIRROR LEFT"
    topEyebrow="DELETING THE VERTICAL TAIL MADE IT UNFLYABLE"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={1040}
    fgBottomPx={128}
    bgDarken={0.38}
    cameraDirection="push-in"
  />
);

export const Ep04Chapter04: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp04Chapter("ch04");
  const frame = useCurrentFrame();
  const seqDurs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(seqDurs, TRANSITION_FRAMES);

  const sfxFiles = [
    "audio/sfx/whoosh.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/shutter-modern.wav",
    "audio/sfx/voltage_hum.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={seqDurs[0]}>
          <Beat01TurbineMirrorParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={hardBeatFlashCut({ flashColor: EDITORIAL.obsidian })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[1]}>
          <Beat02IntakeGrilleFail />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={shutterIrisWipe({ centerX: "50%", centerY: "50%" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[2]}>
          <Beat03SDuctSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={blueprintFoldReveal({ axis: "Y" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[3]}>
          <Beat04DarkroomMazeDissection />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={architecturalSplitPush({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[4]}>
          <Beat05ThermalExhaustStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={matchCutZoom({ origin: "50% 48%" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[5]}>
          <Beat06NoTailBridge />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 20 : undefined} />

      {standalone && (
        <>
          <Audio src={staticFile(ch.narrationFile)} volume={1.0} />
          <Audio src={staticFile(ch.bgmFile)} volume={0.28} />
          <Sequence from={0} durationInFrames={48}>
            <Audio src={staticFile("audio/sfx/chapter_sting.wav")} volume={0.52} />
          </Sequence>
          {triggers.map((tFrame, idx) => (
            <Sequence key={idx} from={tFrame} durationInFrames={36}>
              <Audio src={staticFile(sfxFiles[idx % sfxFiles.length])} volume={0.46} />
            </Sequence>
          ))}
        </>
      )}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};

export const _ch04TransitionRef = directionalMaskSweep;
