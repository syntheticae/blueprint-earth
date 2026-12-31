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
  BlueprintCaliperCallout,
  CinemaMediaPlate,
  CinemaMinimalHud,
  EditorialHeroStat,
} from "../../components/CinemaCameraRig";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  ContinuousCameraStage,
  directionalMaskSweep,
  ForceVectorOverlay,
  hardBeatFlashCut,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { PulseVsTokamakComparator } from "./PulseVsTokamakComparator";
import { getEp05Chapter } from "./ep05Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Electrostatic Coulomb Barrier — Why Fusion Demands 100M°C */
const Beat01CoulombParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep05/broll_06_nasa_solar_plasma.mp4"
      imageSrc="media/ep05/plasma_pinch_core_macro.jpg"
      preset="dolly-in"
      darken={0.36}
      lightBeam="brass"
      particles={false}
      seed="ep05-ch02-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 02 // WHY STEADY MAGNETS HIT A WALL"
      rightText="COULOMB REPULSION BARRIER"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 152 }}>
      <EditorialHeroStat
        eyebrow="IGNITING DEUTERIUM-TRITIUM FUSION"
        value="100M°C"
        subline="Positively charged hydrogen nuclei violently repel until thermal velocity overcomes the Coulomb wall."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={14}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): No Physical Vessel Survives 100M°C Plasma Contact */
const Beat02NoPhysicalBottle: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep05/plasma_pinch_core_macro.jpg"
      preset="tension-push"
      darken={0.38}
      lightBeam="crimson"
      particles={false}
      seed="ep05-ch02-b02"
    />
    <CinemaMinimalHud
      leftText="MATERIAL MELT LIMIT"
      rightText="TUNGSTEN MELTS AT 3,422°C"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 152 }}>
      <EditorialHeroStat
        eyebrow="HOTTEST SOLID METAL ON EARTH"
        value="3,422°C"
        subline="30,000× colder than fusion plasma—one touch vaporizes steel walls and instantly quenches ignition."
        accent={EDITORIAL.crimsonText}
        delayFrames={10}
      />
    </div>
    <BlueprintCaliperCallout
      x1={660}
      y1={752}
      x2={1260}
      y2={752}
      label="ZERO PHYSICAL CONTAINER SURVIVES"
      sublabel="PLASMA MUST BE SUSPENDED OR CRUSHED IN VACUUM"
      color={EDITORIAL.boneWhite}
      delayFrames={32}
    />
  </AbsoluteFill>
);

/** Beat 3 (SIGNATURE COMPARATOR): 100-Nanosecond Pulse vs 23,000-Ton Steady Tokamak Scale Comparator */
const Beat03PulseVsTokamak: React.FC = () => (
  <AbsoluteFill>
    <PulseVsTokamakComparator />
    <CinemaMinimalHud
      leftText="ENGINEERING COMPARISON // STEADY VS PULSED"
      rightText="SCALE & MAGNETIC FLUX BENCHMARK"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): ContinuousCameraStage — Documentary Magnetic Confinement Instability vs 100-ns Time Escape */
const Beat04BalloonOfLightningStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);
  const bulge = Math.sin(frame * 0.16) * 22;

  // Build organic perturbed plasma contour (high-res 72-point fluid boundary)
  const plasmaContour = (() => {
    const pts: string[] = [];
    for (let i = 0; i <= 72; i++) {
      const ang = (i / 72) * Math.PI * 2;
      const ripple =
        Math.sin(ang * 5 + frame * 0.18) * 16 +
        Math.cos(ang * 3 - frame * 0.11) * 12;
      const rx = 250 + bulge + ripple;
      const ry = 158 - bulge * 0.5 + ripple * 0.7;
      const px = 1090 + Math.cos(ang) * rx;
      const py = 720 + Math.sin(ang) * ry;
      pts.push(`${i === 0 ? "M" : "L"} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(" ") + " Z";
  })();

  const gaugeGrow = interpolate(p, [0.12, 0.72], [0, 1], CLAMP);

  return (
    <ContinuousCameraStage
      worldWidth={3200}
      worldHeight={1500}
      keyframes={[
        { frame: 0, fx: 1180, fy: 740, zoom: 1.02 },
        { frame: Math.round(durationInFrames * 0.35), fx: 1620, fy: 740, zoom: 0.84 },
        { frame: Math.round(durationInFrames * 0.68), fx: 1620, fy: 740, zoom: 0.84 },
        { frame: durationInFrames, fx: 1980, fy: 740, zoom: 1.04 },
      ]}
    >
      <svg width="3200" height="1500" style={{ position: "absolute", inset: 0 }}>
        {/* Left Schematic Zone: Nested Magnetic Containment Rings + Perturbed Fluid Plasma */}
        <text x={1090} y={405} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={17} fontWeight={700} letterSpacing={3} textAnchor="middle">
          STEADY-STATE MAGNETIC CAGE // TURBULENCE MODE
        </text>
        <ellipse cx={1090} cy={720} rx={325} ry={215} fill="none" stroke="rgba(200,155,84,0.28)" strokeWidth={2} strokeDasharray="10 8" />
        <ellipse cx={1090} cy={720} rx={290} ry={190} fill="none" stroke="rgba(244,241,234,0.22)" strokeWidth={1.5} strokeDasharray="6 6" />
        <path d={plasmaContour} fill="rgba(200, 30, 30, 0.22)" stroke={EDITORIAL.signalCrimson} strokeWidth={4} />
        <ellipse cx={1090} cy={720} rx={115} ry={66} fill="rgba(242, 237, 228, 0.14)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={1.8} strokeDasharray="6 6" />

        <ForceVectorOverlay x1={670} y1={720} x2={815} y2={720} label="MAGNETIC SQUEEZE" color={EDITORIAL.oxidizedBrass} enterFrame={8} />
        <ForceVectorOverlay x1={1090} y1={555} x2={1090} y2={440} label="TURBULENT BULGE" color={EDITORIAL.signalCrimson} enterFrame={22} />
        <ForceVectorOverlay x1={1505} y1={720} x2={1360} y2={720} label="COIL PRESSURE" color={EDITORIAL.oxidizedBrass} enterFrame={14} />

        {/* Live Instability Growth Oscilloscope Trace Under Plasma */}
        <rect x={765} y={965} width={650} height={82} fill="rgba(9,13,20,0.86)" stroke="rgba(244,241,234,0.16)" />
        <text x={785} y={992} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={2}>
          MHD PERTURBATION AMPLITUDE (MILLISECONDS → MINUTES)
        </text>
        <path
          d={`M 785 1028 Q 845 ${1010 + bulge * 0.4} 905 1028 T 1025 1028 T 1145 1020 T 1265 1004 T 1395 1034`}
          fill="none"
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={3}
        />

        {/* Right Documentary Scale Panel: Log-Time Escape Velocity Gauge */}
        <rect x={1650} y={445} width={920} height={600} fill="rgba(9, 13, 20, 0.90)" stroke="rgba(244,241,234,0.18)" strokeWidth={2} />
        <rect x={1650} y={445} width={920} height={6} fill={EDITORIAL.oxidizedBrass} />
        <text x={1700} y={505} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={17} fontWeight={700} letterSpacing={3.2}>
          TIME-SCALE ESCAPE // WHY SPEED BEATS TURBULENCE
        </text>
        <text x={1700} y={605} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={94} fontWeight={700}>
          OUTRUN CHAOS
        </text>

        {/* Log-Scale Bar 1: Steady Tokamak Fight */}
        <text x={1700} y={672} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={15} fontWeight={700}>
          STEADY TOKAMAK CONFINEMENT TARGET
        </text>
        <text x={2520} y={672} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={15} fontWeight={700} textAnchor="end">
          300,000,000,000 NS (5 MIN)
        </text>
        <rect x={1700} y={688} width={820} height={24} fill="rgba(244,241,234,0.10)" />
        <rect x={1700} y={688} width={820 * gaugeGrow} height={24} fill={EDITORIAL.signalCrimson} />

        {/* Log-Scale Bar 2: Instability Growth Threshold */}
        <text x={1700} y={764} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={15} fontWeight={700}>
          MACROSCOPIC PLASMA DISRUPTION WINDOW
        </text>
        <text x={2520} y={764} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={15} fontWeight={700} textAnchor="end">
          ~10,000 NS (10 µS)
        </text>
        <rect x={1700} y={780} width={820} height={24} fill="rgba(244,241,234,0.10)" />
        <rect x={1700} y={780} width={360 * gaugeGrow} height={24} fill={EDITORIAL.mutedStone} />

        {/* Log-Scale Bar 3: Pulsed Magnetic Pinch */}
        <text x={1700} y={856} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={15} fontWeight={700}>
          PULSED MAGNETIC PINCH IMPLOSION
        </text>
        <text x={2520} y={856} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="end">
          100 NS (0.1 µS) ✓
        </text>
        <rect x={1700} y={872} width={820} height={24} fill="rgba(244,241,234,0.10)" />
        <rect x={1700} y={872} width={Math.max(18, 96 * gaugeGrow)} height={24} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />

        <text x={1700} y={962} fill={EDITORIAL.paperWarm} fontFamily={FONTS.body} fontSize={23}>
          Compression completes 100× faster than macroscopic instabilities can grow.
        </text>
      </svg>
    </ContinuousCameraStage>
  );
};

/** Beat 5 (Stakes): The $20B, 100,000-km Superconducting Wire Reality of Steady Megastructures */
const Beat05TwentyBillionCathedral: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep05/tokamak_giant_hall.jpg"
      preset="pan-right"
      darken={0.36}
      lightBeam="bone"
      particles={false}
      seed="ep05-ch02-b05"
    />
    <CinemaMinimalHud
      leftText="CAPITAL & SCALE BARRIER"
      rightText="10 STORIES · 100,000 KM SUPERCONDUCTING WIRE"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", right: 96, top: 155 }}>
      <EditorialHeroStat
        eyebrow="MEGA-TOKAMAK CONSTRUCTION COST"
        value="$20B+"
        subline="Multi-decade megaprojects locked inside cryogenic steel cathedrals weighing 23,000 tons."
        accent={EDITORIAL.crimsonText}
        align="right"
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge): Moving High-Voltage Electric Arc B-Roll — Flipping the Rulebook */
const Beat06FlipRulebookBridge: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep05/broll_02_electric_arc.mp4"
      imageSrc="media/ep05/ep05_thumb_hero.jpg"
      preset="tension-push"
      darken={0.32}
      lightBeam="brass"
      particles={false}
      seed="ep05-ch02-b06"
    />
    <CinemaMinimalHud
      leftText="THE PULSED-POWER SHORTCUT"
      rightText="CRUSH FASTER THAN INSTABILITY GROWS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <EditorialHeroStat
        eyebrow="NEXT CHAPTER // TIME COMPRESSION"
        value="100 NANOSECONDS"
        subline="Stop holding plasma still. Crush it before physics can fight back."
        accent={EDITORIAL.oxidizedBrass}
        align="center"
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

export const Ep05Chapter02: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp05Chapter("ch02");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01CoulombParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02NoPhysicalBottle />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03PulseVsTokamak />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "X" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04BalloonOfLightningStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 16 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05TwentyBillionCathedral />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06FlipRulebookBridge />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 20 : undefined} />

      {standalone && (
        <>
          <Audio src={staticFile(ch.narrationFile)} volume={1.0} />
          <Audio src={staticFile(ch.bgmFile)} volume={0.28} />
          <Sequence from={0} durationInFrames={46}>
            <Audio src={staticFile("audio/sfx/chapter_sting.wav")} volume={0.48} />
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
