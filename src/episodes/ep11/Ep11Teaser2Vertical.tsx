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
import { BladeOffContainmentSim } from "./BladeOffContainmentSim";
import { TurbofanBraytonCutawaySim } from "./TurbofanBraytonCutawaySim";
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

/** VBeat 1 (Frame 0 TelemetryCountdownHook on 4K VERTICAL Widebody Climb B-Roll — ZERO cream!) */
const VBeat01BladeOffColdOpen: React.FC = () => (
  <TelemetryCountdownHook
    vertical
    videoSrc="media/ep11/broll_v02_widebody_climb_4k_v.mp4"
    imageSrc="media/ep11/blade_off_test_cell_plate.jpg"
    startValue={400}
    targetValue={2510}
    unit="RPM"
    label="FAR 33.94 LAW • REDLINE DETONATION"
    thresholdBadge="100% MAX TAKEOFF POWER BLADE-OFF TEST"
    subline="WHY ENGINEERS BLOW UP A 40-MILLION-DOLLAR JET ENGINE"
    accent={EDITORIAL.signalCrimson}
  />
);

/** VBeat 2 (Naive Fail): 2-Phase Supersonic Fan Tip Velocity -> Highway Car-Crash Kinetic Energy Alert */
const VBeat02SupersonicTipEnergy: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const mach = interpolate(frame, [6, Math.max(40, durationInFrames * 0.50)], [0.42, 1.24], CLAMP).toFixed(2);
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
            videoSrc="media/ep11/broll_v01_turbofan_spin_4k_v.mp4"
            imageSrc="media/ep11/blade_off_test_cell_plate_blur.jpg"
            preset="dolly-in"
            darken={0.46}
            lightBeam="crimson"
            particles={false}
            seed="ep11-t2-b02"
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
              {phase2 ? "KINETIC IMPACT EQUIVALENT" : "3-METER FAN TIP VELOCITY"}
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 106, fontWeight: 700, lineHeight: 0.92, color: EDITORIAL.boneWhite, marginTop: 8, fontVariantNumeric: "tabular-nums" }}>
              {phase2 ? "110 KM/H CAR" : `MACH ${mach}`}
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 1.4, color: EDITORIAL.oxidizedBrass, marginTop: 12 }}>
              {phase2
                ? "ONE SNAPPED BLADE HITS LIKE A COMPACT CAR SLAMMING CONCRETE"
                : "FAN TIPS BREAK THE SOUND BARRIER AT 2,500 RPM"}
            </div>
            <div style={{ marginTop: 22, display: "flex", gap: 16 }}>
              <div style={{ flex: 1, padding: "12px 14px", backgroundColor: "rgba(200, 30, 30, 0.18)", border: "1px solid rgba(200,30,30,0.52)" }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: EDITORIAL.crimsonText, fontWeight: 700 }}>
                  {phase2 ? "RELEASE SPEED" : "BLADE WEIGHT"}
                </div>
                <div style={{ fontFamily: FONTS.condensed, fontSize: 34, color: EDITORIAL.boneWhite, fontWeight: 700 }}>
                  {phase2 ? "MACH 1.24 TIP" : "22 KG COMPOSITE"}
                </div>
              </div>
              <div style={{ flex: 1, padding: "12px 14px", backgroundColor: "rgba(200, 155, 84, 0.16)", border: "1px solid rgba(200,155,84,0.52)" }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: EDITORIAL.oxidizedBrass, fontWeight: 700 }}>
                  {phase2 ? "REQUIRED CAPTURE" : "DETONATION CHARGE"}
                </div>
                <div style={{ fontFamily: FONTS.condensed, fontSize: 34, color: EDITORIAL.boneWhite, fontWeight: 700 }}>
                  {phase2 ? "100% INSIDE CASE" : "ROOT GROOVE"}
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </ContinuousCameraStage>
      <VerticalTopHook
        eyebrow="2,500 RPM • SUPERSONIC FAN TIPS"
        headline="Car-Crash Impact Energy"
        accent={EDITORIAL.signalCrimson}
      />
    </AbsoluteFill>
  );
};

/** VBeat 3 (Mechanism Sim): 60:1 Pressure Core Spooling to Redline Simulator */
const VBeat03PressureCoreRedlineSim: React.FC = () => (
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
      <TurbofanBraytonCutawaySim mode="brayton-bypass" vertical />
    </ContinuousCameraStage>
    <VerticalTopHook
      eyebrow="EXPLOSIVE CHARGE AT BLADE ROOT"
      headline="60:1 Core Spools to Redline"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** VBeat 4 (Human Analogy): 10ms Armored Containment Catcher's Mitt Ring Flex Simulator */
const VBeat04BladeOffContainmentSim: React.FC = () => (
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
      <BladeOffContainmentSim vertical />
    </ContinuousCameraStage>
    <VerticalTopHook
      eyebrow="10-MILLISECOND CATCHER'S MITT"
      headline="Armored Ring Traps Shards"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** VBeat 5 (Stakes): 15-Second Post-Detonation Survival Clock — Zero Fire & Zero Mount Failure */
const VBeat05FifteenSecondRunDown: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const sec = interpolate(frame, [4, Math.max(40, durationInFrames - 16)], [0.0, 15.0], CLAMP).toFixed(1);
  const pct = Math.min(100, Math.round((Number(sec) / 15.0) * 100));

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
            imageSrc="media/ep11/blade_off_test_cell_plate_blur.jpg"
            preset="dolly-out"
            darken={0.48}
            lightBeam="bone"
            particles={false}
            seed="ep11-t2-b05"
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              right: SAFE_9X16.right,
              top: 430,
              backgroundColor: "rgba(9, 13, 20, 0.90)",
              borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
              padding: "28px 30px",
              boxShadow: "0 18px 46px rgba(0,0,0,0.68)",
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2.6, color: EDITORIAL.oxidizedBrass }}>
              FAR 33.94 POST-IMPACT RUN-DOWN
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 118, fontWeight: 700, lineHeight: 0.92, color: EDITORIAL.boneWhite, marginTop: 8, fontVariantNumeric: "tabular-nums" }}>
              {sec} SEC
            </div>
            <div style={{ width: "100%", height: 10, backgroundColor: "rgba(244,241,234,0.16)", marginTop: 16 }}>
              <div style={{ width: `${Math.max(8, pct)}%`, height: "100%", backgroundColor: EDITORIAL.oxidizedBrass }} />
            </div>
            <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div style={{ padding: "12px 14px", backgroundColor: "rgba(200, 155, 84, 0.14)", border: "1px solid rgba(200,155,84,0.45)" }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: EDITORIAL.oxidizedBrass, fontWeight: 700 }}>UNCONTAINED FIRE</div>
                <div style={{ fontFamily: FONTS.condensed, fontSize: 34, color: EDITORIAL.boneWhite, fontWeight: 700 }}>ZERO ALLOWED</div>
              </div>
              <div style={{ padding: "12px 14px", backgroundColor: "rgba(200, 155, 84, 0.14)", border: "1px solid rgba(200,155,84,0.45)" }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: EDITORIAL.oxidizedBrass, fontWeight: 700 }}>WING PYLON MOUNTS</div>
                <div style={{ fontFamily: FONTS.condensed, fontSize: 34, color: EDITORIAL.boneWhite, fontWeight: 700 }}>100% INTACT</div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </ContinuousCameraStage>
      <VerticalTopHook
        eyebrow="VIOLENT IMBALANCE SURVIVAL"
        headline="15 Seconds • Zero Fire"
        accent={EDITORIAL.oxidizedBrass}
      />
    </AbsoluteFill>
  );
};

/** VBeat 6 (Outro): Vertical DepthLayeredHero on EMPTY Foundry Plate + Kevlar Containment Ring Cutout (2/2 max uses) */
const VBeat06BlueprintOutro: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep11/empty_foundry_vacuum_dark.jpg"
      fgCutoutSrc="media/ep11/kevlar_containment_ring_cutout.png"
      giantBackText="10 MS"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.92}
      giantFontSize={295}
      giantTopPx={375}
      fgWidthPx={520}
      fgBottomPx={560}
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
      eyebrow="SINGLE-CRYSTAL & CONTAINMENT"
      headline="Blueprint Earth"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

export const Ep11Teaser2Vertical: React.FC = () => {
  const t = getEp11Teaser("teaser2");
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [t.durationFrames - 18, t.durationFrames], [0, 1], CLAMP);

  const durs = computeTransitionDurations(t.beats, TRANSITION_FRAMES, t.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <VBeat01BladeOffColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02SupersonicTipEnergy />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03PressureCoreRedlineSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04BladeOffContainmentSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 12 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <VBeat05FifteenSecondRunDown />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "X" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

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
