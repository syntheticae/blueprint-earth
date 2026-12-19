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
import { Ep03WorkbenchDissection } from "./Ep03WorkbenchDissection";
import { ASML_GLOBAL_LOGISTICS_ROUTE, getEp03Chapter } from "./ep03Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): Rainy 747 Cargo Tarmac Open + Chapter 05 Editorial Lockup */
const Beat01LogisticsColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [190, 232], [1, 0], CLAMP);
  const lineW = interpolate(frame, [14, 48], [0, 360], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep03/cargo_747_tarmac_night.jpg"
        preset="dolly-in"
        darken={0.30}
        lightBeam="crimson"
        gradeFilter="saturate(0.60) contrast(1.16)"
        seed="ep03-ch05-b01"
      />
      <CinemaMinimalHud
        leftText="CHAPTER 05 // GLOBAL SUPPLY CHAIN"
        rightText="INTERLOCKING INDUSTRIAL WEB"
        accent={EDITORIAL.crimsonText}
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
            color: EDITORIAL.crimsonText,
            marginBottom: 12,
            textShadow: "0 2px 12px rgba(0,0,0,0.92)",
          }}
        >
          CHAPTER 05 // UNBREAKABLE MOAT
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
          4,000 SUPPLIERS
          <br />
          &amp; THREE 747S
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.signalCrimson, marginTop: 20 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World A): Archival Broadsheet — Why No Rival Superpower Can Copy ASML */
const Beat02SupplierWebPrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="INDUSTRIAL STRATEGY CHRONICLE"
    issueCode="SUPPLY AUDIT // SEC. V"
    headline="WHY NOBODY CAN COPY IT"
    leadBefore="Roughly eighty-five percent of every EUV scanner is forged across an interlocking web of"
    leadHighlight="more than four thousand specialized suppliers"
    leadAfter="refined across three decades of shared atomic tolerances."
    highlightStartFrame={32}
    photoSrc="media/ep03/high_na_cleanroom_bay.jpg"
    figureCaption="FIG 5.1 // VELDHOVEN FINAL SYSTEMS INTEGRATION"
    fillerTop="Even sovereign state budgets cannot replicate proprietary alloys, cryogenic pumps, and optics overnight."
    fillerBottom="ASML acts as the irreplaceable systems conductor uniting Europe, the United States, and Asia."
    stampText="85% EXTERNAL WEB"
    stampFrame={165}
  />
);

/** Beat 3 (World B): Zero-Flash MapLibre Air-Freight Logistics Corridor (Veldhoven -> Taiwan -> Korea) */
const Beat03AirFreightCorridorMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={ASML_GLOBAL_LOGISTICS_ROUTE}
      markers={[
        { name: "VELDHOVEN NL", coords: [5.402, 51.419], role: "choke" },
        { name: "DUBAI HUB", coords: [55.27, 25.2], role: "hub" },
        { name: "HSINCHU TW", coords: [120.968, 24.814], role: "hub" },
        { name: "PYEONGTAEK KR", coords: [127.112, 36.992], role: "hub" },
      ]}
      center={[66, 36]}
      zoom={1.95}
      lineColor={EDITORIAL.boneWhite}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.signalCrimson}
    />
    <CinemaMinimalHud
      leftText="INTERCONTINENTAL AIRLIFT"
      rightText="4,000+ TIER-1 SPECIALISTS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 88, bottom: 158 }}>
      <EditorialHeroStat
        eyebrow="COMPONENTS SOURCED EXTERNALLY"
        value="85%"
        subline="Fusing proprietary lasers, mirrors, stages, and vacuum systems worldwide."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={22}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 4 (World B + Archival Audio Cue): Teardown Into 40 Climate-Controlled Freight Modules */
const Beat04TarmacNoseLoading: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep03/cargo_747_tarmac_night.jpg"
      preset="tension-push"
      darken={0.22}
      lightBeam="crimson"
      gradeFilter="saturate(0.66) contrast(1.16)"
      seed="ep03-ch05-b04"
    />
    <CinemaMinimalHud
      leftText="ARCHIVAL LOGISTICS RECORDING // NL"
      rightText="40 MODULES · 20 HEAVY TRUCKS"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 145 }}>
      <EditorialHeroStat
        eyebrow="TEARDOWN FOR SHIPMENT"
        value="40 CRATES"
        subline="Calibrated in Veldhoven, dismantled into climate-controlled modules, and rebuilt on-site."
        accent={EDITORIAL.crimsonText}
        delayFrames={16}
      />
    </div>
    <div style={{ position: "absolute", left: 1120, top: 315, pointerEvents: "none" }}>
      <ScribbleCircle
        width={480}
        height={320}
        color={EDITORIAL.signalCrimson}
        strokeWidth={10}
        delay={48}
        durationSteps={9}
        seed="ep03-ch05-crate-ring"
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (World B Signature): DepthLayeredHero on EMPTY Night Storm Clouds + Boeing 747 Cutout */
const Beat05Three747DepthHero: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep03/empty_night_sky_clouds.jpg"
    fgCutoutSrc="media/ep03/cargo_747_cutout.png"
    giantBackText="3 × 747"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={360}
    giantTopPx={195}
    topHeadline="THREE CHARTERED 747S"
    topEyebrow="JUST TO DELIVER ONE SINGLE EUV MACHINE"
    topAccentColor={EDITORIAL.signalCrimson}
    fgWidthPx={1360}
    fgBottomPx={210}
    bgDarken={0.34}
    cameraDirection="push-in"
  />
);

/** Beat 6 (World A/B Tactile): Workbench Dissection of Twin Magnetic-Levitation Wafer Stage */
const Beat06WaferStageWorkbench: React.FC = () => (
  <AbsoluteFill>
    <Ep03WorkbenchDissection
      specimenSrc="media/ep03/wafer_stage_cutout.png"
      specimenWidthPx={1080}
      seed="ep03-stage-bench"
      callouts={[
        {
          label: "DUAL SILICON CHUCKS",
          sub: "MEASURES ONE WHILE EXPOSING NEXT",
          x: 280,
          y: 225,
          arrowFrom: { x: 140, y: 58 },
          arrowTo: { x: 355, y: 155 },
          delay: 22,
        },
        {
          label: "COPPER MAGLEV COILS",
          sub: "7G ACCELERATION · ZERO FRICTION",
          x: 785,
          y: 815,
          arrowFrom: { x: 115, y: -26 },
          arrowTo: { x: 120, y: -115 },
          delay: 64,
        },
        {
          label: "LASER METROLOGY LOCK",
          sub: "185+ WAFERS PER HOUR",
          x: 1210,
          y: 225,
          arrowFrom: { x: 40, y: 68 },
          arrowTo: { x: -95, y: 180 },
          delay: 108,
        },
      ]}
      scribbleRect={{ left: 825, top: 530, width: 315, height: 175, delay: 145 }}
    />
    <CinemaMinimalHud
      leftText="WORKBENCH DISSECTION // SPECIMEN 05"
      rightText="TWINSCAN MAGLEV WAFER STAGE"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 7 (World B Signature): DepthLayeredHero on EMPTY Cleanroom Corridor + 7.0 G Wafer Stage */
const Beat07SevenGStageHero: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep03/cleanroom_corridor_empty.jpg"
    fgCutoutSrc="media/ep03/wafer_stage_cutout.png"
    giantBackText="7.0 G"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={385}
    giantTopPx={195}
    topHeadline="FASTER THAN A FIGHTER JET"
    topEyebrow="SUB-NANOMETER ACCURACY AT 185 WAFERS / HOUR"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={1040}
    fgBottomPx={72}
    bgDarken={0.42}
    cameraDirection="pull-out"
  />
);

/** Beat 8 (World A/B Hybrid): Pre-Baked Blurred Tarmac + 4,000 Supply Chains Finale Polaroids */
const Beat08EcosystemFinale: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep03/cargo_747_blur.jpg"
      preset="dolly-in"
      darken={0.56}
      lightBeam="crimson"
      gradeFilter="saturate(0.42) contrast(1.14)"
      seed="ep03-ch05-b08"
    />
    <CinemaMinimalHud
      leftText="REPLICATION BARRIER"
      rightText="30 YEARS · 4,000 SIMULTANEOUS CHAINS"
      accent={EDITORIAL.crimsonText}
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
        eyebrow="TO BREAK ASML'S MONOPOLY"
        value="4,000 CHAINS"
        subline="A challenger cannot copy one blueprint — it must recreate an entire global ecosystem at once."
        accent={EDITORIAL.crimsonText}
        align="center"
        delayFrames={10}
      />
    </div>
    <ArchivalPolaroidCard
      imageSrc="media/ep03/cargo_747_tarmac_night.jpg"
      caption="GLOBAL AIRLIFT NETWORK"
      tag="3 × 747F"
      enterFrame={18}
      rotateDeg={-3.1}
      width={450}
      height={265}
      monochrome={false}
      seed="ep03-ch05-pol1"
      style={{ left: 255, bottom: 136 }}
    />
    <ArchivalPolaroidCard
      imageSrc="media/ep03/euv_cleanroom_closed.jpg"
      caption="THIRTY-YEAR MOAT"
      tag="IRREPLACEABLE"
      enterFrame={62}
      rotateDeg={2.9}
      width={450}
      height={265}
      monochrome
      seed="ep03-ch05-pol2"
      style={{ right: 255, bottom: 144 }}
    />
  </AbsoluteFill>
);

export const Ep03Chapter05: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp03Chapter("ch05");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.52, dur: 48 },
    { from: 242, file: "audio/sfx/page-turn.wav", vol: 0.50, dur: 30 },
    { from: 554, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 876, file: "audio/sfx/switch.wav", vol: 0.44, dur: 24 },
    { from: 1248, file: "audio/sfx/cinema_riser.wav", vol: 0.48, dur: 66 },
    { from: 1600, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 1942, file: "audio/sfx/seismic_impact.wav", vol: 0.54, dur: 54 },
    { from: 2264, file: "audio/sfx/shutter-modern.wav", vol: 0.45, dur: 24 },
    { from: 2326, file: "audio/sfx/shutter-modern.wav", vol: 0.45, dur: 24 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 260+330+340+390+370+360+340+317 - (7*18) = 2707 - 126 = 2581f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={260}>
          <Beat01LogisticsColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={330}>
          <Beat02SupplierWebPrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={340}>
          <Beat03AirFreightCorridorMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={390}>
          <Beat04TarmacNoseLoading />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={370}>
          <Beat05Three747DepthHero />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={360}>
          <Beat06WaferStageWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={340}>
          <Beat07SevenGStageHero />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={317}>
          <Beat08EcosystemFinale />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 20 : undefined} />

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
