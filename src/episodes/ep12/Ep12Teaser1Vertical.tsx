import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL, SAFE_9X16 } from "../../design/tokens";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  AeroelasticFlutterSim,
  AnnotatedCutawayOverlay,
  architecturalSplitPush,
  BrollMontageReel,
  directionalMaskSweep,
  GuidedCameraTour,
  hardBeatFlashCut,
  SplitCompareReveal,
  VisualMetaphorStage,
} from "../../components/v6";
import {
  computeTransitionDurations,
  computeTransitionTriggerFrames,
  findWordFrame,
} from "../../lib/autoBeatTimeline";
import { Ep12AudioBed } from "./Ep12AudioBed";
import { getEp12Teaser } from "./ep12Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 14;

/** Vertical Beat 1 (Frame 0 SplitCompareReveal: 1940 Tacoma vs 2022 1915 Canakkale live 4K vertical fog bridge!) */
const VBeat01SplitCompareHook: React.FC<{ shiftFrame: number }> = ({ shiftFrame }) => {
  const frame = useCurrentFrame();
  const phase2 = frame >= Math.max(105, shiftFrame);
  return (
    <SplitCompareReveal
      vertical={true}
      leftImageSrc="media/ep12/archival_tacoma_1940_plate.jpg"
      rightImageSrc="media/ep12/ep12_thumb_hero.jpg"
      rightVideoSrc="media/ep12/broll_v01_red_bridge_fog_v.mp4"
      leftTag="1940 TACOMA • 68 KM/H"
      rightTag="2022 CANAKKALE • 300 KM/H"
      headline={phase2 ? "2,023M • ZERO TREMOR" : "68 KM/H VS 300 KM/H"}
    />
  );
};

/** Vertical Beat 2 (2-Phase Mid-Beat Shift: Solid Wall Flutter Sim -> Rapid Storm Montage!) */
const VBeat02FlutterMechanism: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const split = Math.round(dur * 0.52);
  if (frame < split) {
    return (
      <AnnotatedCutawayOverlay
        vertical={true}
        imageSrc="media/ep12/archival_tacoma_1940_plate.jpg"
        preset="slow-dolly"
        darken={0.68}
        eyebrow="NOT SIMPLE RESONANCE"
        headline="AEROELASTIC FLUTTER"
        accent={EDITORIAL.signalCrimson}
      >
        <div style={{ position: "absolute", left: SAFE_9X16.left, right: SAFE_9X16.right, top: 430 }}>
          <AeroelasticFlutterSim mode="tacoma-solid" width={SAFE_9X16.cardWidth} height={490} bare={false} />
        </div>
      </AnnotatedCutawayOverlay>
    );
  }
  return (
    <BrollMontageReel
      vertical={true}
      clips={[
        {
          videoSrc: "media/ep12/broll_v02_japan_storm_gale_v.mp4",
          imageSrc: "media/ep12/empty_strait_storm_sky.jpg",
          preset: "tension-push",
          darken: 0.36,
          eyebrow: "NEGATIVE DAMPING",
          stamp: "35° STEEL TWIST",
          accent: EDITORIAL.signalCrimson,
        },
        {
          videoSrc: "media/ep12/broll_v03_mega_red_pylon_v.mp4",
          imageSrc: "media/ep12/ep12_thumb_hero.jpg",
          preset: "dolly-in",
          darken: 0.36,
          eyebrow: "2.4M FLAT WALL",
          stamp: "HANGERS SNAP",
          accent: EDITORIAL.oxidizedBrass,
        },
      ]}
    />
  );
};

/** Vertical Beat 3 (2-Phase Mid-Beat Shift: GuidedCameraTour on 9m Slot -> Twin-Box Wind Sim!) */
const VBeat03NineMeterSlotFix: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const split = Math.round(dur * 0.48);
  if (frame < split) {
    return (
      <GuidedCameraTour
        vertical={true}
        imageSrc="media/ep12/tour_twin_box_deck_windtunnel.jpg"
        darken={0.3}
        stops={[
          {
            startFrame: 0,
            focusX: 960,
            focusY: 640,
            zoom: 1.08,
            eyebrow: "1915 CANAKKALE FIX",
            metric: "SPLIT THE HIGHWAY",
            pointerX: 960,
            pointerY: 660,
            accent: EDITORIAL.oxidizedBrass,
          },
          {
            startFrame: Math.round(split * 0.48),
            focusX: 960,
            focusY: 740,
            zoom: 1.48,
            eyebrow: "CENTRAL VENT GAP",
            metric: "9-METER AIR SLOT",
            pointerX: 960,
            pointerY: 740,
            accent: "#38BDF8",
          },
        ]}
      />
    );
  }
  return (
    <AnnotatedCutawayOverlay
      vertical={true}
      imageSrc="media/ep12/tour_twin_box_deck_windtunnel.jpg"
      preset="slow-dolly"
      darken={0.7}
      eyebrow="PRESSURE EQUALIZED"
      headline="300+ KM/H STABLE"
      accent="#38BDF8"
    >
      <div style={{ position: "absolute", left: SAFE_9X16.left, right: SAFE_9X16.right, top: 430 }}>
        <AeroelasticFlutterSim mode="twin-box-slotted" width={SAFE_9X16.cardWidth} height={490} bare={false} />
      </div>
    </AnnotatedCutawayOverlay>
  );
};

/** Vertical Beat 4 (CTA: VisualMetaphorStage Earth 7.5x Steel Wire + Full Episode Hook!) */
const VBeat04EarthWireCta: React.FC = () => (
  <VisualMetaphorStage
    vertical={true}
    bgImageSrc="media/ep12/empty_twilight_strait_open.jpg"
    eyebrow="FULL EPISODE • BLUEPRINT EARTH"
    headline="7.5× AROUND EARTH"
    relationBadge="300,000 KM WIRE"
    mode="scale-tower"
    accent={EDITORIAL.oxidizedBrass}
    leftObject={{
      cutoutSrc: "media/ep12/cable_cross_section_cutout.png",
      label: "36,830 STRANDS",
      metric: "1.12M CABLE",
      widthPx: 230,
    }}
    rightObject={{
      cutoutSrc: "media/ep12/earth_globe_wire_cutout.png",
      label: "EARTH EQUATOR",
      metric: "7.5 FULL LOOPS",
      widthPx: 260,
    }}
  />
);

export const Ep12Teaser1Vertical: React.FC = () => {
  const t = getEp12Teaser("teaser1");
  const frame = useCurrentFrame();
  const durs = computeTransitionDurations(t.beats, TRANSITION_FRAMES, t.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const shiftF = findWordFrame(t.words, "2023", t.beats[0].startFrame / 30, 30, 145);
  const fadeOut = interpolate(frame, [t.durationFrames - 14, t.durationFrames], [0, 1], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <VBeat01SplitCompareHook shiftFrame={shiftF} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02FlutterMechanism dur={durs[1]} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03NineMeterSlotFix dur={durs[2]} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04EarthWireCta />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={t.words} mode="karaoke9x16" />

      <Ep12AudioBed
        narrationFile={t.narrationFile}
        bgmFile={t.bgmFile}
        sequenceDurations={durs}
        transitionFrames={TRANSITION_FRAMES}
        transitionTriggers={triggers}
        microIntervalFrames={96}
        macroSfxFiles={["audio/sfx/sub_drop.wav", "audio/sfx/whoosh.wav", "audio/sfx/metal_clank.wav"]}
      />
      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
