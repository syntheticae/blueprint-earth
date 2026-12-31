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
  matchCutZoom,
  shutterIrisWipe,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { CrossoverCavernsSim } from "./CrossoverCavernsSim";
import { getEp09Chapter } from "./ep09Data";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const TRANSITION_FRAMES = 16;

/** Beat 1 (Paradox): Moving 4K Coastal Operations Facility — 400 Daily Trains Across a 120-Year Design Life */
const Beat01NightlyMaintenanceParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep09/broll_06_coastal_facility_4k.mp4"
      imageSrc="media/ep09/crossover_cavern_plate.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep09-ch06-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 06 // UNDERSEA CAVERNS & THE 120-YEAR LIFESPAN"
      rightText="400 DAILY HIGH-SPEED TRAINS · ZERO SHUTDOWN"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="NONSTOP SUBSEA OPERATIONS"
        value="400 TRAINS / DAY"
        subline="Sustaining a 120-year design life requires closing track segments every single night for inspection—without ever halting Europe's busiest international rail corridor."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): ContinuousCameraStage Gliding Across Cathedral Undersea Crossover Vault */
const Beat02ChalkPillarBarrierStage: React.FC = () => {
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
        <Img src={staticFile("media/ep09/crossover_cavern_plate.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 24, bottom: 22, backgroundColor: "rgba(9,13,20,0.88)", padding: "8px 16px", fontFamily: FONTS.mono, fontSize: 14, color: EDITORIAL.oxidizedBrass }}>
          UNDERSEA CROSSOVER CAVERN // 156M × 21M × 18M BENEATH THE CHANNEL
        </div>
      </div>

      <svg width="3500" height="1680" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FlowStream d="M 1500 755 L 1840 755" color={EDITORIAL.oxidizedBrass} width={5} speedPxPerFrame={5.0} />
      </svg>

      <div style={{ position: "absolute", left: 1840, top: 430, width: 880, backgroundColor: "rgba(9,13,20,0.92)", borderTop: `4px solid ${EDITORIAL.signalCrimson}`, padding: "24px 32px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.crimsonText }}>THE SOLID ROCK BARRIER</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>NO SWITCHES THROUGH CHALK</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.mutedStone, marginTop: 8 }}>You cannot thread ordinary track turnouts through a 30-meter pillar of seabed chalk—yet bouncing trains back to shore would choke capacity in half.</div>
      </div>

      <div style={{ position: "absolute", left: 1840, top: 755, width: 880, backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `5px solid ${EDITORIAL.oxidizedBrass}`, padding: "26px 34px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: EDITORIAL.oxidizedBrass }}>CATHEDRAL UNDERSEA SOLUTION</div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 74, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94 }}>TWO 156-METER VAULTS</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 21, color: EDITORIAL.paperWarm, marginTop: 8 }}>Engineers excavated two giant undersea caverns housing 100-ton sliding steel fire doors so trains switch tubes mid-ocean seamlessly.</div>
      </div>
    </ContinuousCameraStage>
  );
};

/** Beat 3 (SIGNATURE v7.3 SIMULATOR #5A): 156m Undersea Crossover Cavern + 100-Ton Sliding Fireproof Doors */
const Beat03CrossoverCavernSim: React.FC = () => (
  <AbsoluteFill>
    <CrossoverCavernsSim mode="156m-crossover-cavern" />
    <CinemaMinimalHud
      leftText="MID-CHANNEL TRACK SWITCHING // 156M × 21M × 18M"
      rightText="100-TON SLIDING STEEL FIREPROOF DOORS"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (SIGNATURE v7.3 SIMULATOR #5B): Dual-Fed 25kV AC Catenary + Deep Subsea Saline Drainage Sumps */
const Beat04DualGridSumpSim: React.FC = () => (
  <AbsoluteFill>
    <CrossoverCavernsSim mode="dual-grid-sump-120yr" />
    <CinemaMinimalHud
      leftText="DUAL-FED 25 KV AC CATENARY & DEEP SUMP PUMPS"
      rightText="EITHER NATIONAL GRID CAN POWER ALL 50.45 KM ALONE"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Moving 4K High-Speed Rail Tunnel — 500 Million+ Safe Passengers Since 1994 */
const Beat05HalfBillionPassengers: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep09/broll_01_tunnel_pov_4k.mp4"
      imageSrc="media/ep09/ep09_thumb_hero.jpg"
      preset="dolly-in"
      darken={0.44}
      lightBeam="bone"
      particles={false}
      seed="ep09-ch06-b05"
    />
    <CinemaMinimalHud
      leftText="1994–2026 LEGACY // SILENT PHYSICS HOLDING AN OCEAN"
      rightText="25M CHALK MARL · 250M DUCTS · 480KM PIPES · +50 PA"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="PROVEN ACROSS THREE DECADES"
        value="500M+ RIDERS"
        subline="Over half a billion passengers have glided safely through that 25-meter waterproof Chalk Marl corridor—shielded by 11-bar keystone rings, relief arches, chilled pipes, and +50 pascals of clean air."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Outro Bridge): DepthLayeredHero on EMPTY Subsea Tunnel Bore + High-Speed Train Cutout */
const Beat06BlueprintEarthOutro: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep09/empty_subsea_tunnel_bore.jpg"
    fgCutoutSrc="media/ep09/highspeed_train_cutout.png"
    giantBackText="120YRS"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.92}
    giantFontSize={365}
    giantTopPx={185}
    topHeadline="BLUEPRINT EARTH"
    topEyebrow="SUBSCRIBE FOR THE HIDDEN SYSTEMS SHAPING OUR WORLD"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={980}
    fgBottomPx={42}
    bgDarken={0.34}
    cameraDirection="pull-out"
  />
);

export const Ep09Chapter06: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp09Chapter("ch06");
  const frame = useCurrentFrame();

  const durs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(durs, TRANSITION_FRAMES);
  const sfxFiles = [
    "audio/sfx/whoosh.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/cinema_riser.wav",
    "audio/sfx/whip.wav",
    "audio/sfx/chapter_sting.wav",
  ];

  const fadeOut = standalone ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durs[0]}>
          <Beat01NightlyMaintenanceParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={matchCutZoom({ origin: "50% 48%" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[1]}>
          <Beat02ChalkPillarBarrierStage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={directionalMaskSweep({ slantPct: 16 })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[2]}>
          <Beat03CrossoverCavernSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={architecturalSplitPush({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[3]}>
          <Beat04DualGridSumpSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[4]}>
          <Beat05HalfBillionPassengers />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={blueprintFoldReveal({ axis: "Y" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />

        <TransitionSeries.Sequence durationInFrames={durs[5]}>
          <Beat06BlueprintEarthOutro />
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
