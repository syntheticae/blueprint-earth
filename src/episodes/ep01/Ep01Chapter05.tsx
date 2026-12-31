import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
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
import { MapLibreCableFlyover } from "../../components/MapLibreCableFlyover";
import {
  ArchivalPolaroidCard,
  TiltShiftNewspaperSpread,
} from "../../components/TactilePrintEngine";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { whipPan } from "../../components/remocn/whip-pan";
import { zoomBlur } from "../../components/remocn/zoom-blur";
import { pushThrough } from "../../components/remocn/push-through";
import { ScribbleCircle } from "../../components/remocn/scribble-circle";
import { getEp01Chapter } from "./ep01Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): Viral Shark Myth Opening + Chapter 05 Editorial Lockup */
const Beat01SharkMythOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [165, 205], [1, 0], CLAMP);
  const lineW = interpolate(frame, [14, 48], [0, 340], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep01/shot01_abyss_cable.jpg"
        preset="tension-push"
        darken={0.28}
        lightBeam="crimson"
        gradeFilter="saturate(0.55) contrast(1.16)"
        seed="ch05-b01"
      />
      <CinemaMinimalHud
        leftText="CHAPTER 05 // FAILURE MODES"
        rightText="FAULT TELEMETRY ARCHIVE"
        accent={EDITORIAL.signalCrimson}
      />
      <div
        style={{
          position: "absolute",
          top: 148,
          left: 96,
          opacity: titleIn * titleOut,
          transform: `translateY(${(1 - titleIn) * 24}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 4,
            color: EDITORIAL.signalCrimson,
            marginBottom: 10,
            textShadow: "0 2px 12px rgba(0,0,0,0.92)",
          }}
        >
          CHAPTER 05 // CATASTROPHE
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 90,
            fontWeight: 700,
            lineHeight: 0.94,
            color: EDITORIAL.boneWhite,
            textTransform: "uppercase",
            textShadow: "0 12px 42px rgba(0,0,0,0.92)",
          }}
        >
          ANCHORS, QUAKES
          <br />
          &amp; THE 2006 BLACKOUT
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.signalCrimson, marginTop: 18 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World A): Archival Broadsheet — Debunking the 1980s Shark Bite Myth */
const Beat02SharkMythPrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="MARITIME FAULT LEDGER"
    issueCode="INCIDENT REPORT // 1985–2026"
    headline="THE SHARK BITE MYTH"
    leadBefore="Early unshielded 1980s lines suffered occasional bites, yet"
    leadHighlight="modern telemetry tells a completely different story"
    leadAfter="about what truly severs the global internet."
    highlightStartFrame={34}
    photoSrc="media/ep01_v4/ch05_anchor_drag_seabed.jpg"
    figureCaption="FIG 5.1 // SHALLOW-WATER COMMERCIAL ANCHOR FAULT"
    fillerTop="Viral deep-sea clips popularized the myth of sharks chewing transoceanic cables across abyssal trenches."
    fillerBottom="Modern armored jackets eliminated marine bite faults; human vessels now dominate outage statistics worldwide."
    stampText="70%+ HUMAN CAUSED"
    stampFrame={140}
  />
);

/** Beat 3 (World B): 70%+ Shallow-Water Ship Anchor Dragging Across Armored Cable */
const Beat03AnchorDragFault: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01_v4/ch05_anchor_drag_seabed.jpg"
      preset="dolly-in"
      darken={0.2}
      lightBeam="crimson"
      gradeFilter="saturate(0.64) contrast(1.16)"
      seed="ch05-b03"
    />
    <CinemaMinimalHud
      leftText="PRIMARY FAULT VECTOR"
      rightText="TRAWLER NETS & CARGO ANCHORS"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 145 }}>
      <EditorialHeroStat
        eyebrow="SHARE OF ALL SUBSEA OUTAGES"
        value="70%+"
        subline="Multi-ton cargo anchors and fishing trawlers scraping across shallow coastal corridors."
        accent={EDITORIAL.signalCrimson}
        delayFrames={14}
      />
    </div>
    <div style={{ position: "absolute", left: 970, top: 560, pointerEvents: "none" }}>
      <ScribbleCircle
        width={420}
        height={290}
        color={EDITORIAL.signalCrimson}
        strokeWidth={10}
        delay={42}
        durationSteps={9}
        seed="ch05-anchor-ring"
      />
    </div>
  </AbsoluteFill>
);

/** Beat 4 (World B): Geological Threat Transition */
const Beat04GeologyThreat: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01_v4/ch02_sonar_bathymetry.jpg"
      preset="tension-push"
      darken={0.28}
      lightBeam="crimson"
      gradeFilter="saturate(0.52) contrast(1.18)"
      seed="ch05-b04"
    />
    <CinemaMinimalHud
      leftText="EXTREME FAILURE MODE"
      rightText="SUBMARINE SEISMIC TECTONICS"
      accent={EDITORIAL.signalCrimson}
    />
    <div style={{ position: "absolute", left: 96, top: 245 }}>
      <EditorialHeroStat
        eyebrow="MOST TERRIFYING FAILURE MODE"
        value="GEOLOGY"
        subline="When the ocean floor itself collapses, armored steel offers zero protection."
        accent={EDITORIAL.signalCrimson}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (World B): Dec 26, 2006 — Magnitude 7.0 Hengchun Quake (Taiwan / Luzon Strait MapLibre!) */
const Beat05TaiwanQuakeMap: React.FC = () => {
  const frame = useCurrentFrame();
  const quakeLocal = Math.max(0, frame - 82);
  const decay = frame >= 82 ? Math.exp(-quakeLocal / 10) : 0;
  const sx = decay * Math.sin(quakeLocal * 2.8) * 18;
  const sy = decay * Math.cos(quakeLocal * 3.3) * 14;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: EDITORIAL.obsidian }}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) scale(${1 + decay * 0.02})` }}>
        <MapLibreCableFlyover
          waypoints={[
            [114.17, 22.32],
            [120.45, 21.85],
            [121.56, 25.03],
            [129.07, 35.18],
            [139.69, 35.68],
          ]}
          markers={[
            { name: "HONG KONG", coords: [114.17, 22.32], role: "hub" },
            { name: "HENGCHUN M7.0", coords: [120.45, 21.85], role: "choke" },
            { name: "TAIWAN", coords: [121.56, 25.03], role: "hub" },
            { name: "JAPAN HUB", coords: [139.69, 35.68], role: "hub" },
          ]}
          center={[121.5, 23.5]}
          zoom={3.65}
          lineColor={EDITORIAL.boneWhite}
          coreColor="#FFFFFF"
          ghostColor={EDITORIAL.mutedStone}
          chokeColor={EDITORIAL.signalCrimson}
        />
      </AbsoluteFill>
      <CinemaMinimalHud
        leftText="LUZON STRAIT // DEC 26, 2006"
        rightText="EPICENTER: HENGCHUN · M 7.0"
        accent={EDITORIAL.signalCrimson}
      />
      <div style={{ position: "absolute", left: 88, bottom: 160 }}>
        <EditorialHeroStat
          eyebrow="DECEMBER 26, 2006"
          value="M 7.0 QUAKE"
          subline="Subsea tremor off southern Taiwan unleashed a canyon-wide sediment avalanche."
          accent={EDITORIAL.signalCrimson}
          delayFrames={16}
        />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 6 (World B): 40+ km/h Turbidity Avalanche Shearing Steel Cable + Impact Shake */
const Beat06SubseaLandslide: React.FC = () => {
  const frame = useCurrentFrame();
  const decay = Math.exp(-frame / 10);
  const sx = decay * Math.sin(frame * 2.6) * 20;
  const sy = decay * Math.cos(frame * 3.1) * 16;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: EDITORIAL.obsidian }}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) scale(${1 + decay * 0.03})` }}>
        <CinemaMediaPlate
          imageSrc="media/ep01_v4/ch05_subsea_landslide.jpg"
          preset="tension-push"
          darken={0.18}
          lightBeam="crimson"
          gradeFilter="saturate(0.62) contrast(1.18)"
          seed="ch05-b06"
        />
      </AbsoluteFill>
      <CinemaMinimalHud
        leftText="TURBIDITY CURRENT AVALANCHE"
        rightText="VELOCITY > 40 KM/H"
        accent={EDITORIAL.signalCrimson}
      />
      <div style={{ position: "absolute", left: 94, top: 148 }}>
        <EditorialHeroStat
          eyebrow="FASTER THAN A HIGHWAY TRUCK"
          value="SHEARED"
          subline="Billowing underwater landslides tore through steel-armored fiber like wet paper."
          accent={EDITORIAL.signalCrimson}
          delayFrames={10}
        />
      </div>
      <div style={{ position: "absolute", left: 815, top: 470, pointerEvents: "none" }}>
        <ScribbleCircle
          width={360}
          height={260}
          color={EDITORIAL.signalCrimson}
          strokeWidth={10}
          delay={24}
          durationSteps={9}
          seed="ch05-snap-ring"
        />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 7 (World A/B Hybrid): 9 International Cables Snapped — Archival Polaroid Incident Evidence */
const Beat07NineCablesBlackout: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01_v4/ch05_anchor_blur.jpg"
      preset="dolly-in"
      darken={0.56}
      lightBeam="crimson"
      gradeFilter="saturate(0.42) contrast(1.14)"
      seed="ch05-b07"
    />
    <CinemaMinimalHud
      leftText="EAST ASIA NETWORK COLLAPSE"
      rightText="HONG KONG · SINGAPORE · JAPAN · SEOUL"
      accent={EDITORIAL.signalCrimson}
    />
    <div
      style={{
        position: "absolute",
        top: 108,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <EditorialHeroStat
        eyebrow="CASCADING INFRASTRUCTURE FAILURE"
        value="9 CABLES SNAPPED"
        subline="Banking exchanges, airline bookings, and international phone lines crippled for weeks."
        accent={EDITORIAL.signalCrimson}
        align="center"
        delayFrames={10}
      />
    </div>
    <ArchivalPolaroidCard
      imageSrc="media/ep01_v4/ch05_subsea_landslide.jpg"
      caption="9 TRUNKS SHEARED IN SEQUENCE"
      tag="RED ALERT"
      enterFrame={22}
      rotateDeg={-3.2}
      width={450}
      height={265}
      monochrome={false}
      seed="ch05-pol1"
      style={{ left: 255, bottom: 136 }}
    />
    <ArchivalPolaroidCard
      imageSrc="media/ep01/shot05_financial_datacenter.jpg"
      caption="REGIONAL CLEARING BLACKOUT"
      tag="WEEKS OUT"
      enterFrame={78}
      rotateDeg={2.9}
      width={450}
      height={265}
      monochrome
      seed="ch05-pol2"
      style={{ right: 255, bottom: 144 }}
    />
  </AbsoluteFill>
);

/** Beat 8 (World B Signature): DepthLayeredHero — "49 DAYS" BEHIND Stormy Cable Repair Ship Cutout */
const Beat08FortyNineDaysRepair: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep01_v3/stormy_atlantic_sea.jpg"
      fgCutoutSrc="media/ep01_v3/cable_ship_cutout.png"
      giantBackText="49 DAYS"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.9}
      giantFontSize={385}
      giantTopPx={135}
      topHeadline="11 REPAIR SHIPS"
      topEyebrow="NON-STOP EMERGENCY DEEP-SEA RESTORATION"
      topAccentColor={EDITORIAL.signalCrimson}
      fgWidthPx={1220}
      fgBottomPx={-24}
      bgDarken={0.36}
      cameraDirection="pull-out"
    />
  </AbsoluteFill>
);

export const Ep01Chapter05: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp01Chapter("ch05");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.5, dur: 48 },
    { from: 212, file: "audio/sfx/page-turn.wav", vol: 0.5, dur: 30 },
    { from: 449, file: "audio/sfx/whip.wav", vol: 0.48, dur: 30 },
    { from: 846, file: "audio/sfx/cinema_riser.wav", vol: 0.5, dur: 66 },
    { from: 1080, file: "audio/sfx/seismic_impact.wav", vol: 0.62, dur: 54 },
    { from: 1275, file: "audio/sfx/seismic_impact.wav", vol: 0.62, dur: 54 },
    { from: 1522, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 1600, file: "audio/sfx/shutter-modern.wav", vol: 0.46, dur: 24 },
    { from: 1994, file: "audio/sfx/whoosh.wav", vol: 0.48, dur: 30 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 14, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 230+255+415+170+295+265+490+489 - (7*18) = 2609 - 126 = 2483f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={230}>
          <Beat01SharkMythOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={255}>
          <Beat02SharkMythPrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={415}>
          <Beat03AnchorDragFault />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={170}>
          <Beat04GeologyThreat />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 18 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={295}>
          <Beat05TaiwanQuakeMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 26 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={265}>
          <Beat06SubseaLandslide />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={490}>
          <Beat07NineCablesBlackout />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={489}>
          <Beat08FortyNineDaysRepair />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 18 : undefined} />

      {standalone && (
        <>
          <Audio src={staticFile(ch.narrationFile)} volume={1.0} />
          <Audio src={staticFile(ch.bgmFile)} volume={0.28} />
          {sfxCues.map((cue, idx) => (
            <Sequence key={idx} from={cue.from} durationInFrames={cue.dur}>
              <Audio src={staticFile(cue.file)} volume={cue.vol} />
            </Sequence>
          ))}
        </>
      )}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};
