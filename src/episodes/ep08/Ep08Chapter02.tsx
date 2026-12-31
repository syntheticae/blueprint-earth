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
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  ContinuousCameraStage,
  directionalMaskSweep,
  FlowStream,
  hardBeatFlashCut,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { AirCollapseThermalSim } from "./AirCollapseThermalSim";
import { getEp08Chapter } from "./ep08Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving 4K Server Rack Patch Hardware — 40 Years of Raised-Floor Air Hits A Brick Wall */
const Beat01AirCoolingCeiling: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep08/broll_02_datacenter_patch_4k.mp4"
      imageSrc="media/ep08/hot_aisle_thermal_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep08-ch02-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 02 // WHY AIR BREAKS AT 120 KILOWATTS"
      rightText="THE END OF CHILLED-AIR HALLS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="40-YEAR THERMAL PLAYBOOK BROKEN"
        value="120 KW/RACK"
        subline="Raised floor tiles and aluminum fins built the modern internet — yet above 60 kW per rack, air simply cannot carry heat away fast enough."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): ContinuousCameraStage Gliding Across Hot-Aisle Containment -> 3,500x Volumetric Physics */
const Beat02HotAisleStage: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <ContinuousCameraStage
      worldWidth={3500}
      worldHeight={1680}
      keyframes={[
        { frame: 0, fx: 1090, fy: 800, zoom: 1.04 },
        { frame: Math.round(durationInFrames * 0.5), fx: 1620, fy: 810, zoom: 0.74 },
        { frame: durationInFrames, fx: 2250, fy: 800, zoom: 1.04 },
      ]}
    >
      <div style={{ position: "absolute", left: 480, top: 430, width: 1020, height: 650, border: `2px solid ${EDITORIAL.oxidizedBrass}`, overflow: "hidden" }}>
        <Img src={staticFile("media/ep08/hot_aisle_thermal_plate.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 22, backgroundColor: "rgba(9,13,20,0.88)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.oxidizedBrass }}>
          HYPERSCALE HOT AISLE // AIR THERMAL SATURATION ZONE
        </div>
      </div>

      <svg width="3500" height="1680" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1500 755 L 1840 755" color={EDITORIAL.signalCrimson} width={5} speedPxPerFrame={5.6} />
      </svg>

      <div style={{ position: "absolute", left: 1840, top: 430, width: 880, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.mutedStone}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.mutedStone }}>AIR VOLUMETRIC HEAT CAPACITY</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>1.2 KJ / M³·K</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.mutedStone, marginTop: 8 }}>Thin gas molecules carry almost zero thermal energy per liter — flashing scalding hot inches past the first GPU row.</div>
      </div>

      <div style={{ position: "absolute", left: 1840, top: 755, width: 880, backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `5px solid ${EDITORIAL.signalCrimson}`, padding: "26px 34px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: EDITORIAL.crimsonText }}>THERMAL SPONGE DEFICIT</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 78, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>3,500× WEAKER THAN WATER</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.paperWarm, marginTop: 8 }}>To match one narrow liquid hose, an air hall must shove hurricane-volume airflow straight through cramped 1U server slots.</div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 3 (SIGNATURE SIMULATOR #1A): 120 kW Rack Air Thermal Runaway & 3,500x Heat-Capacity Chasm */
const Beat03AirThermalRunawaySim: React.FC = () => (
  <AbsoluteFill>
    <AirCollapseThermalSim mode="air-vs-water-capacity" />
    <CinemaMinimalHud
      leftText="THERMAL SIMULATION // 120 KW CABINET"
      rightText="AIR SATURATION VS WATER CAPACITY"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy + Archival Engineer Voice — SIGNATURE SIMULATOR #1B): Cubic Fan-Power Law & 115 dB Collapse */
const Beat04AcousticFanCollapseSim: React.FC = () => (
  <AbsoluteFill>
    <AirCollapseThermalSim mode="acoustic-fan-wall" />
    <CinemaMinimalHud
      leftText="CONTROL ROOM INTERCOM // THERMAL LEAD ENGINEER"
      rightText="P ∝ RPM³ · 115 dB JET-AFTERBURNER WALL"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes — N-1 Lesson #3 slow-dolly on 4K Roaring High-Static-Pressure Turbine Rotor Blades!) */
const Beat05NasaFluidDynamicsStakes: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep08/broll_04_cooling_turbine_4k.mp4"
      imageSrc="media/ep08/hot_aisle_thermal_plate.jpg"
      preset="slow-dolly"
      darken={0.46}
      lightBeam="bone"
      particles={false}
      seed="ep08-ch02-b05"
    />
    <CinemaMinimalHud
      leftText="SILICON PACKAGING PHYSICS // FIN-STACK DRAG"
      rightText="CUBIC FAN PENALTY · P ∝ RPM³"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="THERMODYNAMICALLY BANKRUPT AIRFLOW"
        value="8× FAN POWER"
        subline="Double rotor speed to push more chilled air through cramped fins, and aerodynamic drag forces fan electricity up eightfold — burning 25% of rack power."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Thermal Test Chamber + Industrial Dual-Rotor Server Fan Cutout */
const Beat06ServerFanDepthBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep08/empty_thermal_chamber.jpg"
    fgCutoutSrc="media/ep08/server_fan_cutout.png"
    giantBackText="3,500×"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.90}
    giantFontSize={365}
    giantTopPx={205}
    topHeadline="AIR HITS THE WALL — LIQUID NEXT"
    topEyebrow="INVITING PRESSURIZED WATER INSIDE LIVE GPUS"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={430}
    fgBottomPx={32}
    bgDarken={0.34}
    cameraDirection="push-in"
  />
);

export const Ep08Chapter02: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp08Chapter("ch02");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/whoosh.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01AirCoolingCeiling />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02HotAisleStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03AirThermalRunawaySim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04AcousticFanCollapseSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05NasaFluidDynamicsStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06ServerFanDepthBridge />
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
