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
  BlueprintCaliperCallout,
  CinemaMediaPlate,
  CinemaMinimalHud,
  EditorialHeroStat,
} from "../../components/CinemaCameraRig";
import {
  TapedDeskCableAnatomy,
  TiltShiftNewspaperSpread,
} from "../../components/TactilePrintEngine";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { whipPan } from "../../components/remocn/whip-pan";
import { zoomBlur } from "../../components/remocn/zoom-blur";
import { pushThrough } from "../../components/remocn/push-through";
import { ScribbleCircle } from "../../components/remocn/scribble-circle";
import { InkArrow } from "../../components/remocn/ink-arrow";
import { getEp01Chapter } from "./ep01Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): 4 km Deep Diagnostic Light Pulse + Chapter 06 Title */
const Beat01OtdrDiagnosticOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [260, 315], [1, 0], CLAMP);
  const lineW = interpolate(frame, [14, 52], [0, 340], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep01/shot06_abyssal_rov_sweep.jpg"
        preset="dolly-in"
        darken={0.22}
        lightBeam="bone"
        gradeFilter="saturate(0.6) contrast(1.14)"
        seed="ch06-b01"
      />
      <CinemaMinimalHud
        leftText="CHAPTER 06 // DEEP-SEA REPAIR"
        rightText="OTDR PULSE · MICROSECOND ECHO"
        accent={EDITORIAL.oxidizedBrass}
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
            color: EDITORIAL.oxidizedBrass,
            marginBottom: 10,
            textShadow: "0 2px 12px rgba(0,0,0,0.92)",
          }}
        >
          CHAPTER 06 // RECOVERY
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
          HUNTING A WIRE
          <br />
          4 KILOMETERS DOWN
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.oxidizedBrass, marginTop: 18 }} />
      </div>
      <BlueprintCaliperCallout
        x1={470}
        y1={760}
        x2={1040}
        y2={610}
        label="OPTICAL ECHO DIAGNOSTIC"
        sublabel="MEASURING MICROSECOND LIGHT REFLECTION"
        color={EDITORIAL.boneWhite}
        delayFrames={75}
      />
    </AbsoluteFill>
  );
};

/** Beat 2 (World A): Archival Broadsheet — Pinpointed Within 1 Kilometer */
const Beat02PinpointPrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="MARINE RECOVERY BULLETIN"
    issueCode="DISPATCH // OTDR"
    headline="PINPOINTED TO 1 KM"
    leadBefore="Coastal landing stations fire a diagnostic pulse and"
    leadHighlight="measure the exact microsecond the reflection bounces back"
    leadAfter="— locating the abyssal fracture within minutes."
    highlightStartFrame={20}
    photoSrc="media/ep01_v4/ch06_ship_cleanroom_splice.jpg"
    figureCaption="FIG 6.1 // OPTICAL REFLECTOMETRY FAULT LOCK"
    fillerTop="Before a repair vessel ever leaves port, optical time-domain reflectometers compute exact fault distance along the glass."
    fillerBottom="Engineers convert speed of light inside silica glass directly into nautical coordinates for deep-water grappling."
    stampText="± 1 KM LOCK"
    stampFrame={65}
  />
);

/** Beat 3 (World B Signature): 3-Plane DepthLayeredHero — "4,000M" BEHIND Descending Steel Grapnel Cutout! */
const Beat03GrapnelDepthHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const descendY = interpolate(frame, [0, durationInFrames - 1], [-120, 45], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <DepthLayeredHero
        bgImageSrc="media/ep01/shot03_ocean_surface_dive.jpg"
        fgCutoutSrc="media/ep01_v4/grapnel_cutout.png"
        giantBackText="4,000M"
        giantBackColor={EDITORIAL.boneWhite}
        giantBackOpacity={0.88}
        giantFontSize={410}
        giantTopPx={180}
        topHeadline="DEEP-SEA GRAPNEL RECOVERY"
        topEyebrow="KILOMETERS OF STEEL WINCH LINE IN 4-METER SWELLS"
        topAccentColor={EDITORIAL.oxidizedBrass}
        fgWidthPx={620}
        fgBottomPx={Math.round(65 - descendY)}
        bgDarken={0.54}
        cameraDirection="push-in"
      />
    </AbsoluteFill>
  );
};

/** Beat 4 (World B Signature): Winched Aboard onto Floating Sterile Cleanroom */
const Beat04WinchedAboard: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep01_v3/stormy_atlantic_sea.jpg"
    fgCutoutSrc="media/ep01_v3/cable_ship_cutout.png"
    giantBackText="WINCHED"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.88}
    giantFontSize={350}
    giantTopPx={160}
    topHeadline="FLOATING CLEANROOM"
    topEyebrow="BOTH SEVERED ENDS HAULED TO DECK"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={1220}
    fgBottomPx={-24}
    bgDarken={0.36}
    cameraDirection="push-in"
  />
);

/** Beat 5 (World B): Shipboard Cleanroom Precision Electric Arc Glass Fusion Splice */
const Beat05CleanroomFusionSplice: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep01_v4/ch06_ship_cleanroom_splice.jpg"
      preset="dolly-in"
      darken={0.18}
      lightBeam="bone"
      gradeFilter="saturate(0.74) contrast(1.12)"
      particles={false}
      seed="ch06-b05"
    />
    <CinemaMinimalHud
      leftText="FLOATING CLEANROOM // JOINTING"
      rightText="PRECISION ELECTRIC ARC WELD"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 132 }}>
      <EditorialHeroStat
        eyebrow="MICROSCOPIC CORE ALIGNMENT"
        value="ARC FUSED"
        subline="Hair-thin glass strands welded back together under high-magnification optics."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
    <div style={{ position: "absolute", left: 820, top: 410, pointerEvents: "none" }}>
      <ScribbleCircle
        width={280}
        height={220}
        color={EDITORIAL.signalCrimson}
        strokeWidth={9}
        delay={42}
        durationSteps={9}
        seed="ch06-arc-ring"
      />
    </div>
    <div style={{ position: "absolute", left: 1150, top: 245 }}>
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 2,
          color: EDITORIAL.oxidizedBrass,
          textShadow: "0 3px 16px rgba(0,0,0,0.95)",
        }}
      >
        ELECTRIC FUSION ARC
      </div>
      <div style={{ marginLeft: -175, marginTop: 8 }}>
        <InkArrow
          from={{ x: 205, y: 12 }}
          to={{ x: 20, y: 170 }}
          color={EDITORIAL.oxidizedBrass}
          strokeWidth={6}
          delay={52}
          seed="ch06-arc-arr"
        />
      </div>
    </div>
  </AbsoluteFill>
);

/** Beat 6 (World A/B): Resealed in Molten Polyethylene on Taped Workbench */
const Beat06MoltenResealDesk: React.FC = () => (
  <AbsoluteFill>
    <TapedDeskCableAnatomy
      vertical={false}
      customCallouts={[
        {
          label: "MOLTEN POLYETHYLENE",
          sub: "INJECTION-MOLDED JOINT",
          x: 340,
          y: 250,
          arrowFrom: { x: 95, y: 50 },
          arrowTo: { x: 135, y: 175 },
          delay: 18,
        },
        {
          label: "RE-ARMORED SPLICE",
          sub: "LOWERED BACK INTO ABYSS",
          x: 1120,
          y: 715,
          arrowFrom: { x: 85, y: 0 },
          arrowTo: { x: 100, y: -125 },
          delay: 48,
        },
      ]}
      scribbleRect={{ left: 965, top: 425, width: 255, height: 195, delay: 68 }}
    />
    <CinemaMinimalHud
      leftText="FINAL JOINT ENCAPSULATION"
      rightText="WATERPROOF TO 800 ATM"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 7 (World B Finale): 0.5 Petabit Hyperscale Vault -> Blueprint Earth Subscribe Finale */
const Beat07HyperscaleAndOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const outroBlend = interpolate(frame, [440, 476], [0, 1], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian }}>
      {outroBlend < 1 && (
        <AbsoluteFill style={{ opacity: 1 - outroBlend }}>
          <CinemaMediaPlate
            imageSrc="media/ep01_v4/ch06_hyperscale_corridor.jpg"
            preset="dolly-in"
            darken={0.26}
            lightBeam="brass"
            gradeFilter="saturate(0.7) contrast(1.12)"
            seed="ch06-b07"
          />
          <CinemaMinimalHud
            leftText="NEXT-GEN HYPERSCALE TRUNKS"
            rightText="16 TO 24 FIBER PAIRS"
            accent={EDITORIAL.oxidizedBrass}
          />
          <div style={{ position: "absolute", left: 96, top: 185 }}>
            <EditorialHeroStat
              eyebrow="HUMANITY'S MOST RESILIENT MACHINE"
              value="0.5 PETABIT/S"
              subline="500,000 gigabits every second pulsing across Earth's darkest expanse."
              accent={EDITORIAL.oxidizedBrass}
              delayFrames={16}
            />
          </div>
        </AbsoluteFill>
      )}

      {outroBlend > 0 && (
        <AbsoluteFill style={{ opacity: outroBlend }}>
          <DepthLayeredHero
            bgImageSrc="media/ep01_v3/stormy_atlantic_sea.jpg"
            fgCutoutSrc="media/ep01_v3/cable_ship_cutout.png"
            giantBackText="BLUEPRINT"
            giantBackColor={EDITORIAL.boneWhite}
            giantBackOpacity={0.92}
            giantFontSize={350}
            giantTopPx={165}
            topHeadline="SUBSCRIBE TO BLUEPRINT EARTH"
            topEyebrow="NEXT DEEP DIVE // HIDDEN SYSTEMS RUNNING OUR WORLD"
            topAccentColor={EDITORIAL.signalCrimson}
            fgWidthPx={1240}
            fgBottomPx={-24}
            bgDarken={0.34}
            cameraDirection="pull-out"
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const Ep01Chapter06: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp01Chapter("ch06");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.5, dur: 48 },
    { from: 407, file: "audio/sfx/page-turn.wav", vol: 0.5, dur: 30 },
    { from: 564, file: "audio/sfx/sonar_ping.wav", vol: 0.48, dur: 60 },
    { from: 921, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 1098, file: "audio/sfx/shutter-modern.wav", vol: 0.48, dur: 24 },
    { from: 1420, file: "audio/sfx/page-turn.wav", vol: 0.5, dur: 30 },
    { from: 1617, file: "audio/sfx/whoosh.wav", vol: 0.48, dur: 30 },
    { from: 2058, file: "audio/sfx/chapter_sting.wav", vol: 0.56, dur: 48 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 24, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 425+175+375+195+340+215+678 - (6*18) = 2403 - 108 = 2295f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={425}>
          <Beat01OtdrDiagnosticOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={175}>
          <Beat02PinpointPrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={375}>
          <Beat03GrapnelDepthHero />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={195}>
          <Beat04WinchedAboard />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={340}>
          <Beat05CleanroomFusionSplice />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={215}>
          <Beat06MoltenResealDesk />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={678}>
          <Beat07HyperscaleAndOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 26 : undefined} />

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
