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
import { EDITORIAL, FONTS } from "../../design/tokens";
import { BlueprintLogoMark, DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  BlueprintCaliperCallout,
  CinemaMediaPlate,
  CinemaMinimalHud,
  EditorialHeroStat,
} from "../../components/CinemaCameraRig";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  directionalMaskSweep,
  GroundedCutout,
  hardBeatFlashCut,
  matchCutZoom,
  shutterIrisWipe,
} from "../../components/v6";
import {
  computeTransitionDurations,
  computeTransitionTriggerFrames,
} from "../../lib/autoBeatTimeline";
import { RadarWaveSim } from "./RadarWaveSim";
import { StealthBlueprintStage } from "./StealthBlueprintStage";
import { getEp04Chapter } from "./ep04Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const TRANSITION_FRAMES = 18;

/** Beat 1 (Paradox): Dark Blueprint Navy Archival Physics Dossier — Pyotr Ufimtsev 1962 Monograph (ZERO cream newsprint!) */
const Beat01UfimtsevDossier: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian }}>
    <CinemaMediaPlate
      imageSrc="media/ep04/desk_blueprint_stealth.jpg"
      preset="dolly-in"
      darken={0.56}
      lightBeam="brass"
      particles={false}
      seed="ep04-ch02-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 02 // MOSCOW INSTITUTE OF RADIO ENGINEERING · 1962"
      rightText="DECLASSIFIED MONOGRAPH // METHOD OF EDGE WAVES"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 154, maxWidth: 880 }}>
      <EditorialHeroStat
        eyebrow="PYOTR UFIMTSEV · 1962 SOVIET PAPER"
        value="EDGE WAVES"
        subline="Cleared by Soviet censors as 'useless pure math' — then translated at Lockheed Skunk Works into the blueprint for stealth."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
    {/* Architectural Blueprint Equation Plaque (clean JSX sub/sup on one unwrapped line) */}
    <div
      style={{
        position: "absolute",
        right: 96,
        bottom: 158,
        backgroundColor: "rgba(14, 42, 77, 0.90)",
        borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
        padding: "22px 32px",
        maxWidth: 700,
      }}
    >
      <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.5, color: EDITORIAL.oxidizedBrass }}>
        PHYSICAL THEORY OF DIFFRACTION (PTD)
      </div>
      <div style={{ fontFamily: FONTS.mono, fontSize: 24, fontWeight: 700, color: EDITORIAL.boneWhite, marginTop: 10, whiteSpace: "nowrap" }}>
        σ(θ, φ) = |∫ J<sub style={{ fontSize: 16 }}>edge</sub> · e<sup style={{ fontSize: 16 }}>i k·r</sup> dS|<sup style={{ fontSize: 16 }}>2</sup>
      </div>
      <div style={{ fontFamily: FONTS.body, fontSize: 16, color: "rgba(244,241,234,0.82)", marginTop: 10 }}>
        Radar echo depends on edge orientation — not raw wingspan.
      </div>
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Conventional 90-Degree Corner Reflector Silhouette Audit */
const Beat02CornerReflectorFail: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep04/stealth_radar_dome_night.jpg"
      preset="pan-right"
      darken={0.44}
      lightBeam="none"
      particles={false}
      seed="ep04-ch02-b02"
    />
    <CinemaMinimalHud
      leftText="WHY NORMAL JETS GLOW LIKE LIGHTHOUSES"
      rightText="90° FUSELAGE-TO-TAILFIN TRAP"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 156 }}>
      <EditorialHeroStat
        eyebrow="RIGHT-ANGLE RETROREFLECTORS"
        value="90° MIRROR"
        subline="Every cylinder fuselage meeting a vertical tailfin acts as a corner reflector bouncing radar straight back to the sender."
        accent={EDITORIAL.crimsonText}
        delayFrames={10}
      />
    </div>
    <BlueprintCaliperCallout
      x1={920}
      y1={645}
      x2={1660}
      y2={645}
      label="CORNER REFLECTOR GAIN"
      sublabel="DOUBLE BOUNCE RETURNS ENERGY 180° TO EMITTER"
      color={EDITORIAL.crimsonText}
      delayFrames={32}
    />
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): Phased-Array Radar Wavefront Deflection Simulator */
const Beat03DeflectionSim: React.FC = () => (
  <AbsoluteFill>
    <RadarWaveSim mode="deflection" />
    <CinemaMinimalHud
      leftText="PHASED-ARRAY WAVEFRONT SIMULATOR"
      rightText="90° BACKSCATTER VS. 48° SPECULAR DEFLECTION"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): ContinuousCameraStage Spatial Planform Edge-Alignment World */
const Beat04EdgeAlignmentWorld: React.FC = () => (
  <AbsoluteFill>
    <StealthBlueprintStage mode="edge-alignment" />
    <CinemaMinimalHud
      leftText="CONTINUOUS BLUEPRINT STAGE // EDGE ALIGNMENT"
      rightText="MIRROR & FLASHLIGHT PRINCIPLE (±33.5°)"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes): GroundedCutout of F-117 Nighthawk Faceted "Hopeless Diamond" */
const Beat05F117FacetedStakes: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian }}>
    <CinemaMediaPlate
      imageSrc="media/ep04/desk_blueprint_stealth_blur.jpg"
      preset="dolly-out"
      darken={0.48}
      lightBeam="bone"
      particles={false}
      seed="ep04-ch02-b05"
    />
    <CinemaMinimalHud
      leftText="1970S COMPUTE LIMIT // LOCKHEED SKUNK WORKS"
      rightText="F-117 NIGHTHAWK · FLAT POLYGONAL FACETS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 130 }}>
      <EditorialHeroStat
        eyebrow="EARLY STEALTH COMPROMISE"
        value="WOBBLIN' GOBLIN"
        subline="1970s computers could only solve flat triangular facets — trading aerodynamic smoothness for radar invisibility."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
    <GroundedCutout
      baseSrc="media/ep04/f117_faceted_cutout.png"
      widthPx={1040}
      bottomPx={120}
      enterFrame={8}
      lightWrapTint="rgba(244, 241, 234, 0.22)"
      contactShadowOpacity={0.82}
    />
  </AbsoluteFill>
);

/** Beat 6 (Bridge): Smooth Blended Curvature Bridge — The Final 1% Problem */
const Beat06CurvatureBridge: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep04/ep04_fullbleed_stealth_hero.jpg"
      preset="tension-push"
      darken={0.38}
      lightBeam="brass"
      particles={false}
      seed="ep04-ch02-b06"
    />
    <CinemaMinimalHud
      leftText="1980S SUPERCOMPUTERS // CONTINUOUS CURVATURE"
      rightText="SHAPING DEFLECTS 99% · 1% REMAINS LETHAL"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, bottom: 162 }}>
      <EditorialHeroStat
        eyebrow="THE DEADLY REMAINING MARGIN"
        value="THE LAST 1%"
        subline="Geometry deflects ninety-nine percent of radar—now the aircraft skin must swallow the final one percent alive."
        accent={EDITORIAL.crimsonText}
        delayFrames={14}
      />
    </div>
  </AbsoluteFill>
);

export const Ep04Chapter02: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp04Chapter("ch02");
  const frame = useCurrentFrame();
  const seqDurs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(seqDurs, TRANSITION_FRAMES);

  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/page-turn.wav",
    "audio/sfx/shutter-modern.wav",
    "audio/sfx/cinema_riser.wav",
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={seqDurs[0]}>
          <Beat01UfimtsevDossier />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={blueprintFoldReveal({ axis: "Y" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[1]}>
          <Beat02CornerReflectorFail />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={architecturalSplitPush({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[2]}>
          <Beat03DeflectionSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={shutterIrisWipe({ centerX: "72%", centerY: "46%" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[3]}>
          <Beat04EdgeAlignmentWorld />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={directionalMaskSweep({ slantPct: 16 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[4]}>
          <Beat05F117FacetedStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={matchCutZoom({ origin: "50% 52%" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[5]}>
          <Beat06CurvatureBridge />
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

export const _ch02TransitionRef = hardBeatFlashCut;
