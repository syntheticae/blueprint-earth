import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL, SAFE_9X16 } from "../../design/tokens";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  AnnotatedCutawayOverlay,
  architecturalSplitPush,
  blueprintFoldReveal,
  BrollMontageReel,
  CatenaryTensionLoadSim,
  hardBeatFlashCut,
  VisualMetaphorStage,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { Ep12AudioBed } from "./Ep12AudioBed";
import { CaissonSeismicFaultSim } from "./Ep12Sims";
import { getEp12Teaser } from "./ep12Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 14;

/** Vertical Beat 1 (Frame 0 4-Shot Rapid 4K Vertical Montage @ ~3.3s/clip — Jan 17, 1995 Kobe Quake!) */
const VBeat01KobeQuakeHook: React.FC = () => (
  <BrollMontageReel
    vertical={true}
    clips={[
      {
        videoSrc: "media/ep12/broll_v02_japan_storm_gale_v.mp4",
        imageSrc: "media/ep12/empty_strait_storm_sky.jpg",
        preset: "tension-push",
        darken: 0.34,
        eyebrow: "JAN 17, 1995 • 05:46 AM",
        stamp: "MAGNITUDE 6.9",
        accent: EDITORIAL.signalCrimson,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_v03_mega_red_pylon_v.mp4",
        imageSrc: "media/ep12/tour_subsea_caisson_tower.jpg",
        preset: "dolly-in",
        darken: 0.36,
        eyebrow: "AKASHI KAIKYO BRIDGE",
        stamp: "FAULT DIRECTLY BELOW",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
      {
        imageSrc: "media/ep12/tour_subsea_caisson_tower.jpg",
        preset: "pan-right",
        darken: 0.34,
        eyebrow: "SEABED SHIFTED OVERNIGHT",
        stamp: "+1.0 METER WIDER",
        accent: EDITORIAL.signalCrimson,
        weight: 1.0,
      },
      {
        videoSrc: "media/ep12/broll_v01_red_bridge_fog_v.mp4",
        imageSrc: "media/ep12/ep12_thumb_hero.jpg",
        preset: "dolly-in",
        darken: 0.34,
        eyebrow: "WORLD'S LONGEST SPAN",
        stamp: "BOTH TOWERS STOOD",
        accent: EDITORIAL.oxidizedBrass,
        weight: 1.0,
      },
    ]}
  />
);

/** Vertical Beat 2 (2-Phase Mid-Beat Shift: CaissonSeismicFaultSim -> 20 Tower TMDs Cutout Metaphor!) */
const VBeat02TowersSurvived: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const split = Math.round(dur * 0.56);
  if (frame < split) {
    return (
      <AnnotatedCutawayOverlay
        vertical={true}
        imageSrc="media/ep12/tour_subsea_caisson_tower.jpg"
        preset="slow-dolly"
        darken={0.7}
        eyebrow="60M GRANITE CAISSONS"
        headline="1,990M → 1,991M"
        accent={EDITORIAL.oxidizedBrass}
      >
        <div style={{ position: "absolute", left: SAFE_9X16.left, right: SAFE_9X16.right, top: 430 }}>
          <CaissonSeismicFaultSim width={SAFE_9X16.cardWidth} height={490} bare={false} />
        </div>
      </AnnotatedCutawayOverlay>
    );
  }
  return (
    <VisualMetaphorStage
      vertical={true}
      bgImageSrc="media/ep12/tour_subsea_caisson_tower_blur.jpg"
      eyebrow="283M STEEL PYLONS"
      headline="ZERO STRUCTURAL CRACKS"
      relationBadge="20 TOWER TMDS"
      mode="impact-clash"
      accent={EDITORIAL.oxidizedBrass}
      leftObject={{
        cutoutSrc: "media/ep12/seismic_fault_block_cutout.png",
        label: "M6.9 SHOCKWAVE",
        metric: "1.0M SHIFT",
        widthPx: 230,
      }}
      rightObject={{
        cutoutSrc: "media/ep12/tmd_tower_damper_cutout.png",
        label: "COUNTER-SWING MASS",
        metric: "DAMPED SAFE",
        widthPx: 230,
      }}
    />
  );
};

/** Vertical Beat 3 (Earth's Curvature +10.1 CM Tower Tilt Simulator — 2-Phase with rapid vertical cuts!) */
const VBeat03EarthCurvature: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const split = Math.round(dur * 0.58);
  if (frame < split) {
    return (
      <AnnotatedCutawayOverlay
        vertical={true}
        imageSrc="media/ep12/empty_coastal_fog_horizon.jpg"
        preset="slow-dolly"
        darken={0.62}
        eyebrow="PLANETARY GEOMETRY"
        headline="+10 CM CURVATURE"
        accent="#38BDF8"
      >
        <div style={{ position: "absolute", left: SAFE_9X16.left, right: SAFE_9X16.right, top: 430 }}>
          <CatenaryTensionLoadSim mode="earth-curvature" width={SAFE_9X16.cardWidth} height={490} bare={false} />
        </div>
      </AnnotatedCutawayOverlay>
    );
  }
  return (
    <BrollMontageReel
      vertical={true}
      clips={[
        {
          videoSrc: "media/ep12/broll_v01_red_bridge_fog_v.mp4",
          imageSrc: "media/ep12/ep12_thumb_hero.jpg",
          preset: "dolly-in",
          darken: 0.34,
          eyebrow: "318M VERTICAL TOWERS",
          stamp: "10 CM APART AT TOP",
          accent: "#38BDF8",
        },
        {
          videoSrc: "media/ep12/broll_v03_mega_red_pylon_v.mp4",
          imageSrc: "media/ep12/ep12_thumb_hero.jpg",
          preset: "tension-push",
          darken: 0.34,
          eyebrow: "PLUMB TO EARTH'S CORE",
          stamp: "PLANETARY SCALE",
          accent: EDITORIAL.oxidizedBrass,
        },
      ]}
    />
  );
};

/** Vertical Beat 4 (DepthLayeredHero CTA on empty twilight sea + 318m Crimson Pylon — Reels/Shorts Safe Top 182px!) */
const VBeat04BlueprintCta: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep12/empty_twilight_strait_open.jpg"
    fgCutoutSrc="media/ep12/bridge_pylon_tower_cutout.png"
    giantBackText="2,023 M"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={205}
    giantTopPx={430}
    topHeadline="FULL BLUEPRINT LIVE"
    topEyebrow="HURRICANES • QUAKES • GRAVITY"
    topAccentColor={EDITORIAL.oxidizedBrass}
    topOffsetPx={182}
    topLeftPx={SAFE_9X16.left}
    topRightPx={SAFE_9X16.right}
    topHeadlineFontSize={58}
    topEyebrowFontSize={24}
    fgWidthPx={350}
    fgBottomPx={320}
    bgDarken={0.32}
    cameraDirection="pull-out"
  />
);

export const Ep12Teaser2Vertical: React.FC = () => {
  const t = getEp12Teaser("teaser2");
  const frame = useCurrentFrame();
  const durs = computeTransitionDurations(t.beats, TRANSITION_FRAMES, t.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const fadeOut = interpolate(frame, [t.durationFrames - 14, t.durationFrames], [0, 1], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <VBeat01KobeQuakeHook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={hardBeatFlashCut()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <VBeat02TowersSurvived dur={durs[1]} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <VBeat03EarthCurvature dur={durs[2]} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <VBeat04BlueprintCta />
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
        macroSfxFiles={["audio/sfx/sub_drop.wav", "audio/sfx/metal_clank.wav", "audio/sfx/whoosh.wav"]}
      />
      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
