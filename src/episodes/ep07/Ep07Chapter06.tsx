import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  spring,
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
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  ContinuousCameraStage,
  directionalMaskSweep,
  FlowStream,
  matchCutZoom,
  ScaleComparator,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { TowerScaleComparator } from "./TowerScaleComparator";
import { getEp07Chapter } from "./ep07Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving 4K Dusk Skyline — Why Almost No City Builds Past 1,000 Meters */
const Beat01EconomicParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep07/broll_03_dubai_dusk_4k.mp4"
      imageSrc="media/ep07/burj_vs_clouds_plate.jpg"
      preset="dolly-out"
      darken={0.42}
      lightBeam="bone"
      particles={false}
      seed="ep07-ch06-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 06 // THE ECONOMIC & PHYSICAL CEILING"
      rightText="WHERE PHYSICS COLLIDES WITH ECONOMICS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="THE PRACTICAL FRONTIER"
        value="1,000M LIMIT"
        subline="Engineers can build past a kilometer—yet floorplate geometry turns every extra story into an exponential financial cliff."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): ContinuousCameraStage Showing Taper Squeeze vs Thickening Structural Base Walls */
const Beat02TaperSqueezeStage: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <ContinuousCameraStage
      worldWidth={3500}
      worldHeight={1680}
      keyframes={[
        { frame: 0, fx: 1120, fy: 800, zoom: 1.04 },
        { frame: Math.round(durationInFrames * 0.5), fx: 1620, fy: 810, zoom: 0.74 },
        { frame: durationInFrames, fx: 2240, fy: 800, zoom: 1.04 },
      ]}
    >
      <div style={{ position: "absolute", left: 480, top: 430, width: 1020, height: 650, border: `2px solid ${EDITORIAL.oxidizedBrass}`, overflow: "hidden" }}>
        <Img src={staticFile("media/ep07/burj_vs_clouds_plate.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 22, backgroundColor: "rgba(9,13,20,0.88)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.oxidizedBrass }}>
          TAPERED SPIRE GEOMETRY // DIMINISHING FLOORPLATES
        </div>
      </div>

      <svg width="3500" height="1680" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1500 755 L 1840 755" color={EDITORIAL.oxidizedBrass} width={5} speedPxPerFrame={4.8} />
      </svg>

      <div style={{ position: "absolute", left: 1840, top: 430, width: 880, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.signalCrimson}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.crimsonText }}>LOWER-FLOOR STRUCTURAL TAX</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>THICKER BASE SHEAR WALLS</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.mutedStone, marginTop: 8 }}>Every extra 100m at the summit demands massively thicker concrete walls, wider elevator shafts, and extra refuge floors below.</div>
      </div>

      <div style={{ position: "absolute", left: 1840, top: 755, width: 880, backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `5px solid ${EDITORIAL.oxidizedBrass}`, padding: "26px 34px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: EDITORIAL.oxidizedBrass }}>UPPER-FLOOR AERODYNAMIC SQUEEZE</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>&gt; 54% NON-RENTABLE CORE</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.paperWarm, marginTop: 8 }}>Above 800m, more than half the tower&apos;s interior surrenders purely to fighting wind and moving people vertically.</div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 3 (SIGNATURE SIMULATOR #5B): Net-to-Gross Floorplate Efficiency Collapse + 2013->2018->2025/2026 Jeddah Timeline */
const Beat03EconomicCeilingSim: React.FC = () => (
  <AbsoluteFill>
    <TowerScaleComparator mode="cost-ceiling" />
    <CinemaMinimalHud
      leftText="FLOORPLATE ECONOMICS // 2013–2026 TIMELINE"
      rightText="NET RENTABLE AREA VS CORE VOLUME"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): Moving 4K Coastal Construction Crane — Jeddah 2025-2026 Restart Past Floor 63 */
const Beat04JeddahRestartFootage: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep07/broll_07_crane_coast_4k.mp4"
      imageSrc="media/ep07/concrete_night_pour_plate.jpg"
      preset="tension-push"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep07-ch06-b04"
    />
    <CinemaMinimalHud
      leftText="JEDDAH TOWER RESTART // 2025–2026"
      rightText="CLIMBING PAST FLOOR 63 TOWARD 1,000M"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="CONCRETE POURS RESUMED // 2025–2026"
        value="FLOOR 63 → 167+"
        subline="Paused in 2018 after years of foundation and lower-core work, Jeddah Tower restarted active pours to claim Earth's first 1km crown."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Future Of Vertical Cities — Linked Multi-Tower Skybridges & Modular Diagrid Megastructures */
const Beat05ModularFutureComparator: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep07/red_sea_jeddah_dusk_plate.jpg"
      preset="dolly-in"
      darken={0.46}
      lightBeam="bone"
      particles={false}
      seed="ep07-ch06-b05"
    />
    <CinemaMinimalHud
      leftText="NEXT-GEN VERTICAL CITIES // BEYOND SOLO NEEDLES"
      rightText="SHARED WIND LOADS ACROSS WIDE FOOTPRINTS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 165 }}>
      <EditorialHeroStat
        eyebrow="POST-1KM STRUCTURAL ARCHITECTURE"
        value="LINKED MEGASTRUCTURES"
        subline="Interconnected multi-tower skybridges and modular braced diagrids share lateral wind loads instead of fighting the sky alone."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
    <div style={{ position: "absolute", right: 96, bottom: 165 }}>
      <ScaleComparator
        title="NET USABLE FLOORPLATE EFFICIENCY AT 1,000M"
        enterFrame={18}
        items={[
          { label: "Solo Tapered Needle (Core >54%)", metric: "46% USABLE", ratio: 0.46 },
          { label: "Linked Tri-Tower Skybridge Cluster", metric: "72% USABLE", ratio: 0.72, highlight: true },
          { label: "Braced Diagrid Modular Megastructure", metric: "78% USABLE", ratio: 0.78, highlight: true },
        ]}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge / Closing CTA): Moving 4K Night Burj Skyline + Monumental Blueprint Earth Manifesto Lockup */
const Beat06BlueprintOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 20, stiffness: 130 } });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        videoSrc="media/ep07/broll_01_burj_night_4k.mp4"
        imageSrc="media/ep07/ep07_thumb_hero.jpg"
        preset="dolly-out"
        darken={0.56}
        lightBeam="bone"
        particles={false}
        seed="ep07-ch06-b06"
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 140px",
          textAlign: "center",
          opacity: enter,
          transform: `translateY(${(1 - enter) * 24}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 4.5,
            color: EDITORIAL.oxidizedBrass,
            marginBottom: 14,
          }}
        >
          EPISODE 07 COMPLETE // SUBSCRIBE TO BLUEPRINT EARTH
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 112,
            fontWeight: 700,
            lineHeight: 0.94,
            color: EDITORIAL.boneWhite,
            textTransform: "uppercase",
            textShadow: "0 12px 40px rgba(0,0,0,0.95)",
          }}
        >
          RESPECT THE EQUATIONS
        </div>
        <div style={{ width: 220, height: 3.5, backgroundColor: EDITORIAL.oxidizedBrass, margin: "24px 0" }} />
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: 26,
            color: EDITORIAL.paperWarm,
            maxWidth: 920,
            lineHeight: 1.4,
            textShadow: "0 4px 18px rgba(0,0,0,0.95)",
          }}
        >
          Next on Blueprint Earth — another deep dive into the hidden engineering systems pushing physics to its breaking point.
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Ep07Chapter06: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp07Chapter("ch06");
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

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 18, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01EconomicParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02TaperSqueezeStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 50%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03EconomicCeilingSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 14 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04JeddahRestartFootage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05ModularFutureComparator />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06BlueprintOutro />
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
