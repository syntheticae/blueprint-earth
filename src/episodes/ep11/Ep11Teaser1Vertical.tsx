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
  ContinuousCameraStage,
  directionalMaskSweep,
  hardBeatFlashCut,
  matchCutZoom,
  TelemetryCountdownHook,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { BladeFilmCoolingSim } from "./BladeFilmCoolingSim";
import { SingleCrystalCreepSim } from "./SingleCrystalCreepSim";
import { TbcThermalDropSim } from "./TbcThermalDropSim";
import { getEp11Teaser } from "./ep11Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 14;

/** Clean 9:16 Reels/Shorts top editorial lockup strictly respecting right-rail safe zone (>= 178px) */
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

/** VBeat 1 (Frame 0 TelemetryCountdownHook on 4K VERTICAL Spinning Turbofan B-Roll — ZERO cream!) */
const VBeat01TelemetryColdOpen: React.FC = () => (
  <TelemetryCountdownHook
    vertical
    videoSrc="media/ep11/broll_v01_turbofan_spin_4k_v.mp4"
    imageSrc="media/ep11/ep11_thumb_hero.jpg"
    startValue={1080}
    targetValue={1700}
    unit="°C"
    label="TURBINE CORE • 300°C ABOVE MELTING"
    thresholdBadge="NICKEL ALLOY MELT LIMIT: 1,350°C"
    subline="WHY JET BLADES DON'T LIQUEFY INSIDE THE FLAME"
    accent={EDITORIAL.signalCrimson}
  />
);

/** VBeat 2 (Naive Fail): 4K Vertical Molten Furnace Pour + 2-Phase 18-Ton Load -> 2mm Shroud-Rub Stakes */
const VBeat02MoltenFurnaceStakes: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pull = interpolate(frame, [8, Math.max(40, durationInFrames * 0.52)], [3.0, 18.0], CLAMP).toFixed(1);
  const phase2 = frame >= durationInFrames * 0.50;

  return (
    <AbsoluteFill>
      <ContinuousCameraStage
        worldWidth={1080}
        worldHeight={1920}
        showBlueprintGrid={false}
        keyframes={[
          { frame: 0, fx: 540, fy: 960, zoom: 1.0 },
          { frame: 135, fx: 552, fy: 946, zoom: 1.024 },
          { frame: 270, fx: 545, fy: 968, zoom: 1.012 },
        ]}
      >
        <AbsoluteFill>
          <CinemaMediaPlate
            videoSrc="media/ep11/broll_v03_molten_furnace_4k_v.mp4"
            imageSrc="media/ep11/bridgman_vacuum_foundry_plate_blur.jpg"
            preset="dolly-in"
            darken={0.44}
            lightBeam="crimson"
            particles={false}
            seed="ep11-t1-b02"
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              right: SAFE_9X16.right,
              top: 430,
              backgroundColor: phase2 ? "rgba(38, 10, 16, 0.94)" : "rgba(9, 13, 20, 0.90)",
              borderLeft: `5px solid ${phase2 ? EDITORIAL.oxidizedBrass : EDITORIAL.signalCrimson}`,
              padding: "28px 30px",
              boxShadow: "0 18px 46px rgba(0,0,0,0.68)",
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2.6, color: phase2 ? EDITORIAL.oxidizedBrass : EDITORIAL.crimsonText }}>
              {phase2 ? "THE BUTTER-KNIFE FURNACE ANALOGY" : "11,000 RPM CENTRIFUGAL PULL"}
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 108, fontWeight: 700, lineHeight: 0.92, color: EDITORIAL.boneWhite, marginTop: 8, fontVariantNumeric: "tabular-nums" }}>
              {phase2 ? "18.0 TONS" : `${pull} TONS`}
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 1.4, color: EDITORIAL.oxidizedBrass, marginTop: 12 }}>
              {phase2
                ? "HANG A LOADED CITY BUS FROM A BUTTER KNIFE IN A BLAST FURNACE"
                : "ORDINARY AEROSPACE STEEL SOFTENS & MELTS IN SECONDS"}
            </div>
            <div style={{ marginTop: 22, display: "flex", gap: 16 }}>
              <div style={{ flex: 1, padding: "12px 14px", backgroundColor: "rgba(200, 30, 30, 0.18)", border: "1px solid rgba(200,30,30,0.52)" }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: EDITORIAL.crimsonText, fontWeight: 700 }}>
                  {phase2 ? "IF BLADE STRETCHES" : "ORDINARY STEEL"}
                </div>
                <div style={{ fontFamily: FONTS.condensed, fontSize: 34, color: EDITORIAL.boneWhite, fontWeight: 700 }}>
                  {phase2 ? "+2 MM = DESTROYED" : "MELTS IN SEC"}
                </div>
              </div>
              <div style={{ flex: 1, padding: "12px 14px", backgroundColor: "rgba(200, 155, 84, 0.16)", border: "1px solid rgba(200,155,84,0.52)" }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: EDITORIAL.oxidizedBrass, fontWeight: 700 }}>
                  {phase2 ? "TIP CREEP LIMIT" : "PEAK CORE GAS"}
                </div>
                <div style={{ fontFamily: FONTS.condensed, fontSize: 34, color: EDITORIAL.boneWhite, fontWeight: 700 }}>
                  {phase2 ? "< 1.0 MM ALLOWED" : "1,700°C FLAME"}
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </ContinuousCameraStage>
      <VerticalTopHook
        eyebrow="METALLURGICAL TORTURE TEST"
        headline="18 Tons Per Palm Blade"
        accent={EDITORIAL.signalCrimson}
      />
    </AbsoluteFill>
  );
};

/** VBeat 3 (Mechanism Sim): Single-Crystal Corkscrew Casting Simulator (Right-Rail-Safe Camera) */
const VBeat03SingleCrystalSim: React.FC = () => (
  <AbsoluteFill>
    <ContinuousCameraStage
      worldWidth={1080}
      worldHeight={1920}
      showBlueprintGrid={false}
      keyframes={[
        { frame: 0, fx: 540, fy: 960, zoom: 1.0 },
        { frame: 135, fx: 552, fy: 946, zoom: 1.024 },
        { frame: 270, fx: 545, fy: 968, zoom: 1.012 },
      ]}
    >
      <SingleCrystalCreepSim mode="grain-boundary-creep" vertical />
    </ContinuousCameraStage>
    <VerticalTopHook
      eyebrow="ZERO WEAK GRAIN BOUNDARIES"
      headline="Grown As One Metal Crystal"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4 (Human Analogy): 400 Laser-Drilled Film Cooling Micro-Holes BoundaryLayerCoolingFlow */
const VBeat04FilmCoolingSim: React.FC = () => (
  <AbsoluteFill>
    <ContinuousCameraStage
      worldWidth={1080}
      worldHeight={1920}
      showBlueprintGrid={false}
      keyframes={[
        { frame: 0, fx: 540, fy: 960, zoom: 1.0 },
        { frame: 135, fx: 552, fy: 946, zoom: 1.024 },
        { frame: 270, fx: 545, fy: 968, zoom: 1.012 },
      ]}
    >
      <BladeFilmCoolingSim mode="film-cooling-curtain" vertical />
    </ContinuousCameraStage>
    <VerticalTopHook
      eyebrow="400 LASER-DRILLED MICRO-HOLES"
      headline="Half-Millimeter Air Blanket"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 5 (Stakes): 200-Micron Columnar YSZ Ceramic Thermal Drop Simulator */
const VBeat05TbcShieldSim: React.FC = () => (
  <AbsoluteFill>
    <ContinuousCameraStage
      worldWidth={1080}
      worldHeight={1920}
      showBlueprintGrid={false}
      keyframes={[
        { frame: 0, fx: 540, fy: 960, zoom: 1.0 },
        { frame: 135, fx: 552, fy: 946, zoom: 1.024 },
        { frame: 270, fx: 545, fy: 968, zoom: 1.012 },
      ]}
    >
      <TbcThermalDropSim vertical />
    </ContinuousCameraStage>
    <VerticalTopHook
      eyebrow="200-MICRON COLUMNAR CERAMIC"
      headline="Alloy Stays Solid at 1,100°C"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 6 (Outro): Vertical DepthLayeredHero on EMPTY Test Cell Plate + Single-Crystal Blade Cutout (2/2 max uses) */
const VBeat06BlueprintOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep11/empty_turbine_testcell_dark.jpg"
      fgCutoutSrc="media/ep11/single_crystal_blade_cutout.png"
      giantBackText="1,700°C"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={250}
      giantTopPx={365}
      fgWidthPx={315}
      fgBottomPx={545}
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
      eyebrow="FULL JET-TURBINE BREAKDOWN"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep11Teaser1Vertical: React.FC = () => {
  const t = getEp11Teaser("teaser1");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const durs = computeTransitionDurations(t.beats, TRANSITION_FRAMES, t.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <VBeat01TelemetryColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02MoltenFurnaceStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03SingleCrystalSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04FilmCoolingSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <VBeat05TbcShieldSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <VBeat06BlueprintOutro />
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
