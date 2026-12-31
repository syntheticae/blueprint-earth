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
import { MapLibreCableFlyover } from "../../components/MapLibreCableFlyover";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  directionalMaskSweep,
  hardBeatFlashCut,
  matchCutZoom,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { PowerCascadeSubstationSim } from "./PowerCascadeSubstationSim";
import { getEp08Chapter, NOVA_GRID_MARKERS, NOVA_GRID_ROUTE } from "./ep08Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving 4K Dusk Aerial Over Hyperbolic Cooling Towers & Industrial Grid */
const Beat01FiveYearGridQueue: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep08/broll_06_nuclear_plant_4k.mp4"
      imageSrc="media/ep08/nuclear_substation_plate.jpg"
      preset="dolly-in"
      darken={0.42}
      lightBeam="bone"
      particles={false}
      seed="ep08-ch05-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 05 // REBUILDING GRIDS & NUCLEAR SUBSTATIONS"
      rightText="18-MONTH BUILD VS 7-YEAR GRID QUEUE"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="INTERCONNECTION BOTTLENECK"
        value="5–7 YEARS"
        subline="You can assemble a hyperscale AI hall in eighteen months — yet wiring 1,000 megawatts into a continental utility grid can now take more than half a decade."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail — Single MapLibre Mount-Once Flyover for Ep08): Northern Virginia Data Center Alley -> North Anna Nuclear */
const Beat02NorthernVirginiaMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={NOVA_GRID_ROUTE}
      markers={NOVA_GRID_MARKERS}
      center={[-77.52, 38.62]}
      zoom={8.2}
      lineColor={EDITORIAL.oxidizedBrass}
      coreColor={EDITORIAL.boneWhite}
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <CinemaMinimalHud
      leftText="LOUDOUN COUNTY, VIRGINIA // 39.04°N, 77.49°W"
      rightText="DATA CENTER ALLEY · 500 KV BACKBONE"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 84, top: 148 }}>
      <EditorialHeroStat
        eyebrow="STRAINED TRANSMISSION CORRIDOR"
        value="3.5+ GW"
        subline="Ashburn's clustered campuses draw multi-gigawatt loads across 500 kV lines linking directly back toward North Anna's 1.9 GW nuclear reactors."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={16}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (SIGNATURE v7.2 SIMULATOR #4A): 500 kV -> 34.5 kV -> 480 V -> 48 V -> 1 V Step-Down Cascade & Transformer Bottleneck */
const Beat03StepDownCascadeSim: React.FC = () => (
  <AbsoluteFill>
    <PowerCascadeSubstationSim mode="500kv-stepdown-cascade" />
    <CinemaMinimalHud
      leftText="HIGH-VOLTAGE ENGINEERING // 500,000× CURRENT JUMP"
      rightText="400-TON SILICON-STEEL TRANSFORMER QUEUE"
      accent={EDITORIAL.signalCrimson}
    />
  </AbsoluteFill>
);

/** Beat 4 (SIGNATURE v7.2 SIMULATOR #4B): Behind-the-Meter Dedicated Nuclear / SMR Baseload vs Intermittent Renewables */
const Beat04NuclearSmrDirectSim: React.FC = () => (
  <AbsoluteFill>
    <PowerCascadeSubstationSim mode="nuclear-smr-direct" />
    <CinemaMinimalHud
      leftText="ZERO-CARBON BASELOAD // 2024–2026 NUCLEAR REVIVAL"
      rightText="94% CAPACITY FACTOR · 24/7 FLAT OUTPUT"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Full-HD Twilight 500 kV Switchyard & Nuclear Cooling Towers Plate (slow-dolly push) */
const Beat05BehindTheMeterSubstation: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep08/nuclear_substation_plate.jpg"
      preset="slow-dolly"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep08-ch05-b05"
    />
    <CinemaMinimalHud
      leftText="BEHIND-THE-METER SUBSTATION // DIRECT FISSION TIE"
      rightText="ZERO INTERSTATE PERMIT DELAY"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="DEDICATED NUCLEAR CAMPUS TIE-IN"
        value="94% BASELOAD"
        subline="Restarting shuttered reactors and wiring factory-built Small Modular Reactors directly onto campus busbars delivers clean 24-hour gigawatts."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge): DepthLayeredHero on EMPTY Dusk Switchyard + 400-Ton 500 kV Autotransformer Cutout */
const Beat06TransformerDepthBridge: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep08/empty_substation_dusk.jpg"
    fgCutoutSrc="media/ep08/transformer_500kv_cutout.png"
    giantBackText="500KV"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.90}
    giantFontSize={380}
    giantTopPx={195}
    topHeadline="POWER WIRED — WATER NEXT"
    topEyebrow="WHERE DOES 1 GIGAWATT OF HEAT GO?"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={515}
    fgBottomPx={20}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep08Chapter05: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp08Chapter("ch05");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/switch.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/whip.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01FiveYearGridQueue />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02NorthernVirginiaMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03StepDownCascadeSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04NuclearSmrDirectSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05BehindTheMeterSubstation />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06TransformerDepthBridge />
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
