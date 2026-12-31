import React from "react";
import {
  AbsoluteFill,
  Audio,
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
  ForceVectorOverlay,
  GroundedCutout,
  hardBeatFlashCut,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { MagneticPinchSim } from "./MagneticPinchSim";
import { getEp05Chapter } from "./ep05Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Zero Pistons, Zero Explosives — Grounded Tungsten Wire Array Over Z-Machine Bay */
const Beat01NoPistonsParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep05/z_machine_highbay_blur.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="brass"
      particles={false}
      seed="ep05-ch04-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 04 // J×B — THE LORENTZ MAGNETIC CRUSH"
      rightText="ELECTRICITY AS A PHYSICAL HAMMER"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 152 }}>
      <EditorialHeroStat
        eyebrow="ZERO PISTONS · ZERO EXPLOSIVES"
        value="F = J × B"
        subline="Inside the 3-meter central vacuum chamber, pure electric current crushes matter directly."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
    <GroundedCutout
      baseSrc="media/ep05/wire_array_cutout.png"
      widthPx={450}
      bottomPx={115}
      rightPx={160}
      enterFrame={14}
      lightWrapTint="rgba(244, 241, 234, 0.25)"
    />
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Moving Forked High-Voltage Lightning B-Roll — Why Slow Current Merely Melts Metal */
const Beat02SlowMeltFail: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep05/broll_05_lightning_bolt.mp4"
      imageSrc="media/ep05/plasma_pinch_core_macro.jpg"
      preset="tension-push"
      darken={0.34}
      lightBeam="crimson"
      particles={false}
      seed="ep05-ch04-b02"
    />
    <CinemaMinimalHud
      leftText="RISE-TIME THRESHOLD"
      rightText="SLOW CURRENT MELTS · NANOSECOND CURRENT CRUSHES"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 165 }}>
      <EditorialHeroStat
        eyebrow="INSTANT VAPORIZATION LOCK-IN"
        value="60 MA"
        subline="Current must surge so explosively that the tube turns into conductive plasma before atoms can drift apart."
        accent={EDITORIAL.crimsonText}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (FLAGSHIP SIMULATOR 2): Animated Lorentz Force J x B Magnetic Pinch Physics Simulator */
const Beat03LorentzPinchSimulator: React.FC = () => (
  <AbsoluteFill>
    <MagneticPinchSim mode="lorentz-pinch" />
    <CinemaMinimalHud
      leftText="LORENTZ FORCE PHYSICS SIMULATOR"
      rightText="AXIAL CURRENT J × AZIMUTHAL FIELD B"
      accent={EDITORIAL.crimsonText}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): ContinuousCameraStage — Documentary Magnetic Pressure & Mach 200+ Velocity Comparator */
const Beat04Mach200AnalogyStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);
  const grow = interpolate(p, [0.08, 0.72], [0, 1], CLAMP);
  const pressureMAtm = Math.round(grow * 50);

  return (
    <ContinuousCameraStage
      worldWidth={3400}
      worldHeight={1600}
      keyframes={[
        { frame: 0, fx: 1200, fy: 760, zoom: 0.98 },
        { frame: Math.round(durationInFrames * 0.34), fx: 1700, fy: 760, zoom: 0.72 },
        { frame: Math.round(durationInFrames * 0.68), fx: 1700, fy: 760, zoom: 0.72 },
        { frame: durationInFrames, fx: 2220, fy: 760, zoom: 0.98 },
      ]}
    >
      <svg width="3400" height="1600" style={{ position: "absolute", inset: 0 }}>
        {/* Left Documentary Pressure Gauge: Aircraft Carrier Equivalent on 5mm Cylinder */}
        <rect x={480} y={420} width={920} height={660} fill="rgba(14,42,77,0.88)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
        <rect x={480} y={420} width={920} height={6} fill={EDITORIAL.oxidizedBrass} />
        <text x={530} y={482} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={17} fontWeight={700} letterSpacing={3}>
          MAGNETIC CRUSH PRESSURE // HUMAN-SCALE EQUIVALENT
        </text>
        <text x={530} y={588} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={106} fontWeight={700}>
          100,000 TONS
        </text>
        <text x={530} y={634} fill={EDITORIAL.paperWarm} fontFamily={FONTS.body} fontSize={21}>
          Crushing a soda can under the magnetic weight of an aircraft carrier.
        </text>

        {/* Architectural Force Diagram: Carrier Hull Profile Compressing 5mm Cylinder */}
        <rect x={530} y={678} width={820} height={192} fill="rgba(9,13,20,0.72)" stroke="rgba(244,241,234,0.16)" />
        {/* Stylized Technical Carrier Mass Silhouette pressing downward */}
        <path d="M 590 732 L 870 732 L 892 710 L 950 710 L 950 732 L 1015 732 L 990 762 L 615 762 Z" fill={EDITORIAL.mutedStone} fillOpacity={0.75} stroke={EDITORIAL.boneWhite} strokeWidth={1.8} />
        <text x={800} y={752} fill={EDITORIAL.obsidian} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle">
          100,000-TON CARRIER EQUIVALENT LOAD
        </text>
        {/* 5mm Liner Wall Gauge */}
        <rect x={1155} y={704} width={78} height={138} fill="rgba(200,155,84,0.22)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
        <rect x={1155 + grow * 24} y={704} width={78 - grow * 48} height={138} fill="rgba(242,237,228,0.45)" stroke={EDITORIAL.boneWhite} strokeWidth={2} />
        <text x={1194} y={858} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle">
          5 MM LINER
        </text>
        <ForceVectorOverlay x1={1035} y1={772} x2={1145} y2={772} label="J × B" color={EDITORIAL.signalCrimson} enterFrame={12} />

        {/* Live Magnetic Pressure Meter */}
        <text x={530} y={928} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={15} fontWeight={700}>
          PEAK MAGNETIC PRESSURE
        </text>
        <text x={1350} y={928} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} textAnchor="end">
          {pressureMAtm},000,000 ATM
        </text>
        <rect x={530} y={946} width={820} height={24} fill="rgba(244,241,234,0.12)" />
        <rect x={530} y={946} width={820 * grow} height={24} fill={EDITORIAL.oxidizedBrass} />
        <text x={530} y={1016} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={14}>
          MARIANA TRENCH: 1,086 ATM  //  DIAMOND ANVIL: 4M ATM  //  Z-PINCH: 50M+ ATM
        </text>

        {/* Center Converging Mach Shockwave Rings & Force Vectors */}
        <circle cx={1700} cy={750} r={118 - grow * 52} fill="none" stroke="rgba(200,30,30,0.45)" strokeWidth={2.5} strokeDasharray="8 6" />
        <circle cx={1700} cy={750} r={78 - grow * 36} fill="none" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
        <circle cx={1700} cy={750} r={14 + grow * 10} fill={EDITORIAL.boneWhite} />
        <ForceVectorOverlay x1={1440} y1={750} x2={1665} y2={750} label="70–100 KM/S" color={EDITORIAL.signalCrimson} enterFrame={16} />
        <ForceVectorOverlay x1={1960} y1={750} x2={1735} y2={750} label="MACH 200+" color={EDITORIAL.signalCrimson} enterFrame={16} />

        {/* Right Documentary Velocity Comparator: Jet vs SR-71 vs Orbital Re-entry vs Z-Pinch */}
        <rect x={2000} y={420} width={920} height={660} fill="rgba(9,13,20,0.92)" stroke={EDITORIAL.signalCrimson} strokeWidth={2.5} />
        <rect x={2000} y={420} width={920} height={6} fill={EDITORIAL.signalCrimson} />
        <text x={2050} y={482} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={17} fontWeight={700} letterSpacing={3}>
          INWARD IMPLOSION VELOCITY BENCHMARK
        </text>
        <text x={2050} y={588} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={106} fontWeight={700}>
          200× SOUND
        </text>
        <text x={2050} y={634} fill={EDITORIAL.mutedStone} fontFamily={FONTS.body} fontSize={23}>
          Crosses the continental United States in 45 seconds—across 2.5 mm travel.
        </text>

        {/* 4 Velocity Scale Bars */}
        {[
          { label: "SR-71 BLACKBIRD", metric: "MACH 3.3", ratio: 0.06, hi: false, y: 695 },
          { label: "APOLLO RE-ENTRY", metric: "MACH 32", ratio: 0.18, hi: false, y: 785 },
          { label: "SOLAR ESCAPE VELOCITY", metric: "42 KM/S", ratio: 0.44, hi: false, y: 875 },
          { label: "MAGNETIC PINCH LINER", metric: "100 KM/S (MACH 290)", ratio: 0.98, hi: true, y: 965 },
        ].map((bar) => (
          <g key={bar.label}>
            <text x={2050} y={bar.y} fill={bar.hi ? EDITORIAL.boneWhite : EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={15} fontWeight={700}>
              {bar.label}
            </text>
            <text x={2870} y={bar.y} fill={bar.hi ? EDITORIAL.crimsonText : EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={15} fontWeight={700} textAnchor="end">
              {bar.metric}
            </text>
            <rect x={2050} y={bar.y + 14} width={820} height={22} fill="rgba(244,241,234,0.10)" />
            <rect
              x={2050}
              y={bar.y + 14}
              width={Math.max(14, 820 * bar.ratio * grow)}
              height={22}
              fill={bar.hi ? EDITORIAL.signalCrimson : EDITORIAL.blueprintNavy}
              stroke={bar.hi ? EDITORIAL.boneWhite : EDITORIAL.mutedStone}
              strokeWidth={bar.hi ? 2 : 1}
            />
          </g>
        ))}
      </svg>
    </ContinuousCameraStage>
  );
};

/** Beat 5 (Stakes): Real Macro Pinched Plasma Core — 1,000× Density & 100M°C D-T Ignition Flash */
const Beat05StagnationFlash: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep05/plasma_pinch_core_macro.jpg"
      preset="tension-push"
      darken={0.26}
      lightBeam="brass"
      particles={false}
      seed="ep05-ch04-b05"
    />
    <CinemaMinimalHud
      leftText="AXIS STAGNATION // D-T FUSION BURST"
      rightText="1,000× DENSITY · TENS OF MILLIONS OF ATM"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 152 }}>
      <EditorialHeroStat
        eyebrow="STAGNATION TEMPERATURE PEAK"
        value="100,000,000°C"
        subline="Kinetic collapse halts on axis, slamming fuel density 1,000× higher to ignite deuterium-tritium fusion."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Vacuum Chamber + 5mm Liner Cutout — The 40-Year Flaw Tease */
const Beat06InstabilityBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep05/vacuum_chamber_empty.jpg"
    fgCutoutSrc="media/ep05/liner_target_cutout.png"
    giantBackText="100 NS"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={390}
    giantTopPx={185}
    topHeadline="THE 40-YEAR KILLER FLAW"
    topEyebrow="WHEN FLUID INSTABILITY RIPS THE PINCH APART"
    topAccentColor={EDITORIAL.signalCrimson}
    fgWidthPx={560}
    fgBottomPx={28}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep05Chapter04: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp05Chapter("ch04");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01NoPistonsParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02SlowMeltFail />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03LorentzPinchSimulator />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04Mach200AnalogyStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 16 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05StagnationFlash />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06InstabilityBridge />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 20 : undefined} />

      {standalone && (
        <>
          <Audio src={staticFile(ch.narrationFile)} volume={1.0} />
          <Audio src={staticFile(ch.bgmFile)} volume={0.28} />
          <Sequence from={0} durationInFrames={46}>
            <Audio src={staticFile("audio/sfx/chapter_sting.wav")} volume={0.52} />
          </Sequence>
          {triggers.map((tr, i) => (
            <Sequence key={i} from={tr} durationInFrames={44}>
              <Audio src={staticFile(sfxFiles[i % sfxFiles.length])} volume={0.48} />
            </Sequence>
          ))}
        </>
      )}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
