import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  BlueprintUnfoldStage,
  directionalMaskSweep,
  hardBeatFlashCut,
  LiveTelemetryWaveform,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { GridHammerOscilloscopeSim } from "./GridHammerOscilloscopeSim";
import { PowerCascadeSubstationSim } from "./PowerCascadeSubstationSim";
import { EP08_CAD_SCHEMATIC_9X16_GRID, getEp08Teaser } from "./ep08Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 14;

const VerticalTopHook: React.FC<{ eyebrow: string; headline: string; accent?: string }> = ({
  eyebrow,
  headline,
  accent = EDITORIAL.oxidizedBrass,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 20, stiffness: 165 } });
  const eyebrowColor = accent === EDITORIAL.signalCrimson ? EDITORIAL.crimsonText : accent;

  return (
    <div
      style={{
        position: "absolute",
        top: 168,
        left: SAFE_9X16.left,
        right: SAFE_9X16.right,
        opacity: enter,
        transform: `translateY(${(1 - enter) * 18}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 3.0,
          color: eyebrowColor,
          textTransform: "uppercase",
          textShadow: "0 3px 14px rgba(0,0,0,0.95)",
          marginBottom: 8,
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          fontFamily: FONTS.condensed,
          fontSize: 60,
          fontWeight: 700,
          lineHeight: 0.96,
          letterSpacing: 0.5,
          color: EDITORIAL.boneWhite,
          textTransform: "uppercase",
          textShadow: "0 6px 28px rgba(0,0,0,0.95)",
        }}
      >
        {headline}
      </div>
      <div style={{ width: 130, height: 3.5, backgroundColor: accent, marginTop: 14 }} />
    </div>
  );
};

/** VBeat 1 (Frame 0 v7.2 BlueprintUnfoldStage + 4K Vertical Power Grid B-Roll — ZERO cream newsprint!) */
const VBeat01GridBlueprintUnfold: React.FC = () => (
  <BlueprintUnfoldStage
    vertical
    videoSrc="media/ep08/broll_v02_power_grid_v.mp4"
    imageSrc="media/ep08/nuclear_substation_plate.jpg"
    schematicPath={EP08_CAD_SCHEMATIC_9X16_GRID[0]}
    schematicPaths={EP08_CAD_SCHEMATIC_9X16_GRID}
    code="1-GIGAWATT AI GRID · 800,000 HOMES"
    headline="THE 20MS GRID HAMMER"
    subline="100,000 GPUS FIRING IN LOCKSTEP"
    accent={EDITORIAL.oxidizedBrass}
  />
);

/** VBeat 2: Sharp Full-HD GPU Aisle + Mid-Frame Synchronized All-Reduce +500 MW SCADA Load-Step Card */
const VBeat02AllReduceLockstep: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep08/gpu_cluster_aisle_plate.jpg"
      preset="tension-push"
      darken={0.48}
      lightBeam="bone"
      particles={false}
      seed="ep08-t2-b2"
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "linear-gradient(180deg, rgba(6, 10, 18, 0.84) 0%, rgba(6, 10, 18, 0.42) 26%, rgba(6, 10, 18, 0.72) 100%)",
        pointerEvents: "none",
      }}
    />
    <VerticalTopHook
      eyebrow="ALL-REDUCE GRADIENT SYNC"
      headline="+500 MW In 20 Milliseconds"
      accent={EDITORIAL.signalCrimson}
    />
    <div
      style={{
        position: "absolute",
        left: SAFE_9X16.left,
        right: SAFE_9X16.right,
        top: 560,
        backgroundColor: "rgba(9, 13, 20, 0.90)",
        border: "1px solid rgba(244, 241, 234, 0.20)",
        borderTop: `4px solid ${EDITORIAL.signalCrimson}`,
        padding: "20px 22px",
      }}
    >
      <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.2, color: EDITORIAL.oxidizedBrass, marginBottom: 10 }}>
        100,000 FRONTIER GPUS // CLOCK-SYNCED STEP SURGE
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
        <div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: EDITORIAL.mutedStone }}>INSTANTANEOUS JUMP</div>
          <div style={{ fontFamily: FONTS.condensed, fontSize: 48, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95 }}>+500 MW</div>
        </div>
        <div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: EDITORIAL.mutedStone }}>RAMP WINDOW</div>
          <div style={{ fontFamily: FONTS.condensed, fontSize: 48, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>0.02 SEC</div>
        </div>
      </div>
      <LiveTelemetryWaveform
        title="ALL-REDUCE BARRIER SPIKE (MW)"
        unit="MW"
        samples={[420, 424, 418, 938, 948, 932, 410, 415, 942, 952, 935, 412, 418, 945, 936]}
        threshold={850}
        thresholdLabel="TURBINE TRIP"
        accentColor={EDITORIAL.signalCrimson}
        width={780}
        height={185}
        enterFrame={4}
      />
    </div>
  </AbsoluteFill>
);

/** VBeat 3: Vertical v7.2 LiveTelemetryWaveform SCADA Grid Hammer + Kinetic Flywheel Shock Absorber */
const VBeat03GridHammerOscilloscope: React.FC = () => (
  <AbsoluteFill>
    <GridHammerOscilloscopeSim mode="allreduce-grid-hammer" vertical />
    <VerticalTopHook
      eyebrow="59.4 HZ RELAY TRIP RISK"
      headline="Flywheel Shock Absorbers"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 4: Vertical 500 kV -> 48 V -> 1 V / 1,000A Copper Busbar Step-Down Cascade */
const VBeat04StepDownCascadeSim: React.FC = () => (
  <AbsoluteFill>
    <PowerCascadeSubstationSim mode="500kv-stepdown-cascade" vertical />
    <VerticalTopHook
      eyebrow="I²R COPPER HEAT PHYSICS"
      headline="500kV To 1,000A Silicon"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 5: Vertical Behind-the-Meter Dedicated Nuclear / SMR Substation Simulator */
const VBeat05NuclearSmrBaseloadSim: React.FC = () => (
  <AbsoluteFill>
    <PowerCascadeSubstationSim mode="nuclear-smr-direct" vertical />
    <VerticalTopHook
      eyebrow="BEHIND-THE-METER NUCLEAR"
      headline="94% Flat 24/7 Baseload"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Outro): Vertical DepthLayeredHero on EMPTY Dusk Switchyard + 400-Ton 500 kV Autotransformer Cutout */
const VBeat06TransformerOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep08/empty_substation_dusk.jpg"
      fgCutoutSrc="media/ep08/transformer_500kv_cutout.png"
      giantBackText="500KV"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.90}
      giantFontSize={275}
      giantTopPx={610}
      fgWidthPx={480}
      fgBottomPx={565}
      bgDarken={0.34}
      cameraDirection="pull-out"
    />
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 540,
        backgroundImage:
          "linear-gradient(180deg, transparent 0%, rgba(7, 11, 18, 0.72) 28%, rgba(7, 11, 18, 0.96) 60%, #070B12 100%)",
        pointerEvents: "none",
      }}
    />
    <VerticalTopHook
      eyebrow="FULL ELECTRICAL PHYSICS LIVE"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep08Teaser2Vertical: React.FC = () => {
  const t = getEp08Teaser("teaser2");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const durs = computeTransitionDurations(t.beats, TRANSITION_FRAMES, t.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <VBeat01GridBlueprintUnfold />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02AllReduceLockstep />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03GridHammerOscilloscope />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04StepDownCascadeSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <VBeat05NuclearSmrBaseloadSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <VBeat06TransformerOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={t.words} mode="karaoke9x16" />

      <Audio src={staticFile(t.narrationFile)} volume={1.0} />
      <Audio src={staticFile(t.bgmFile)} volume={0.28} />
      <Sequence from={0} durationInFrames={42}>
        <Audio src={staticFile("audio/sfx/chapter_sting.wav")} volume={0.5} />
      </Sequence>
      {triggers.map((tr, i) => (
        <Sequence key={i} from={tr} durationInFrames={42}>
          <Audio src={staticFile(sfxFiles[i % sfxFiles.length])} volume={0.48} />
        </Sequence>
      ))}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
