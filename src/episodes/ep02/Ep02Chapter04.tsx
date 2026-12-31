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
  ArchivalPolaroidCard,
  TiltShiftNewspaperSpread,
} from "../../components/TactilePrintEngine";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { whipPan } from "../../components/remocn/whip-pan";
import { zoomBlur } from "../../components/remocn/zoom-blur";
import { pushThrough } from "../../components/remocn/push-through";
import { ScribbleCircle } from "../../components/remocn/scribble-circle";
import { InkArrow } from "../../components/remocn/ink-arrow";
import { getEp02Chapter } from "./ep02Data";
import { PanamaDeskSpecimenAnatomy } from "./PanamaDeskSpecimenAnatomy";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): 60cm Panamax Clearance Telephoto Opening + Ch04 Editorial Title */
const Beat01ClearanceOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [205, 250], [1, 0], CLAMP);
  const lineW = interpolate(frame, [14, 50], [0, 340], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep02/ep02_ch04_panamax_clearance.jpg"
        preset="dolly-in"
        darken={0.28}
        lightBeam="bone"
        gradeFilter="saturate(0.65) contrast(1.15)"
        seed="ep02-ch04-b01"
      />
      <CinemaMinimalHud
        leftText="CHAPTER 04 // PRECISION TRANSIT"
        rightText="1914 CHAMBER WIDTH: 33.5M"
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
          CHAPTER 04 // GUIDANCE & CONTROL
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
          ELECTRIC MULES &amp;
          <br />
          60 CENTIMETERS
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.oxidizedBrass, marginTop: 18 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World B): 60cm Carry-On Suitcase Clearance Caliper Across the Literal Slot */
const Beat02SixtyCmGap: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch04_panamax_clearance.jpg"
      preset="tension-push"
      darken={0.22}
      lightBeam="crimson"
      gradeFilter="saturate(0.64) contrast(1.18)"
      seed="ep02-ch04-b02"
    />
    <CinemaMinimalHud
      leftText="PANAMAX BEAM LIMIT: 32.3M"
      rightText="CLEARANCE: 60 CM PER SIDE"
      accent={EDITORIAL.signalCrimson}
    />
    <BlueprintCaliperCallout
      x1={858}
      y1={420}
      x2={1032}
      y2={420}
      label="60 CM CLEARANCE"
      sublabel="BARELY THE WIDTH OF A CARRY-ON SUITCASE"
      color={EDITORIAL.boneWhite}
      delayFrames={18}
    />
    <div style={{ position: "absolute", left: 96, top: 145 }}>
      <EditorialHeroStat
        eyebrow="SOLID CONCRETE ON BOTH SIDES"
        value="60 CM"
        subline="Maximum-beam Panamax vessels squeeze through 33.5m chambers with inches to spare."
        accent={EDITORIAL.signalCrimson}
        delayFrames={12}
      />
    </div>
    <div style={{ position: "absolute", left: 790, top: 530, pointerEvents: "none" }}>
      <ScribbleCircle
        width={285}
        height={240}
        color={EDITORIAL.signalCrimson}
        strokeWidth={10}
        delay={42}
        durationSteps={9}
        seed="ep02-gap-ring"
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (World A): Archival Broadsheet — Why Ships Do Not Steer Themselves */
const Beat03NoSelfSteeringPrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="MARITIME NAVIGATION MANUAL"
    issueCode="PANAMA // OPS 1914"
    headline="ZERO ROOM FOR DRIFT"
    leadBefore="Against turbulent filling currents, ships in the original lanes"
    leadHighlight="do not steer themselves through the chambers"
    leadAfter="— steel cables lock the hull dead center."
    highlightStartFrame={32}
    photoSrc="media/ep02/ep02_ch04_panamax_clearance.jpg"
    figureCaption="FIG 4.1 // PANAMAX HULL CLEARANCE SLOT"
    fillerTop="At low transit speeds inside confined concrete walls, ship rudders lose authority while cross-currents push hulls laterally."
    fillerBottom="Engineers solved collision risk by transferring lateral centering authority onto rail-bound electric towing locomotives."
    stampText="CABLE CENTERED"
    stampFrame={148}
  />
);

/** Beat 4 (World B Signature): DepthLayeredHero — "8 MULES" BEHIND Electric Locomotive Cutout over EMPTY Lock Canyon */
const Beat04ElectricMulesDepth: React.FC = () => (
  <AbsoluteFill>
    <DepthLayeredHero
      bgImageSrc="media/ep02/ep02_env_concrete_wall_empty.jpg"
      fgCutoutSrc="media/ep02/ep02_cutout_electric_mule.png"
      giantBackText="8 MULES"
      giantBackColor={EDITORIAL.boneWhite}
      giantBackOpacity={0.9}
      giantFontSize={365}
      giantTopPx={148}
      topHeadline="COGWHEEL LOCOMOTIVES"
      topEyebrow="CLIMBING 45° RACK INCLINES ALONG THE WALLS"
      topAccentColor={EDITORIAL.oxidizedBrass}
      fgWidthPx={1080}
      fgBottomPx={-18}
      bgDarken={0.44}
      cameraDirection="push-in"
    />
    <CinemaMinimalHud
      leftText="TOWING LOCOMOTIVE FLEET"
      rightText="UP TO 8 MULES PER SHIP"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 5 (World A/B Tactile): Workbench Specimen Inspection — Panama Electric Mule Cogwheel & Winch */
const Beat05MuleWorkbench: React.FC = () => (
  <AbsoluteFill>
    <PanamaDeskSpecimenAnatomy
      specimenSrc="media/ep02/ep02_cutout_electric_mule.png"
      specimenWidthPx={1180}
      seed="ep02-mule-specimen"
      callouts={[
        {
          label: "DUAL OPERATOR CABS",
          sub: "BIDIRECTIONAL TRANSIT CONTROL",
          x: 280,
          y: 205,
          arrowFrom: { x: 110, y: 55 },
          arrowTo: { x: 185, y: 175 },
          delay: 18,
        },
        {
          label: "WIRE CABLE WINDLASS",
          sub: "310 KN LATERAL TENSION",
          x: 1165,
          y: 195,
          arrowFrom: { x: 65, y: 55 },
          arrowTo: { x: -120, y: 170 },
          delay: 46,
        },
        {
          label: "COGWHEEL RACK DRIVE",
          sub: "LOCKS ONTO 45° STEEL TEETH",
          x: 785,
          y: 745,
          arrowFrom: { x: 95, y: -5 },
          arrowTo: { x: 115, y: -125 },
          delay: 74,
        },
      ]}
      scribbleRect={{ left: 795, top: 365, width: 250, height: 220, delay: 92 }}
    />
    <CinemaMinimalHud
      leftText="SPECIMEN 02 // ELECTRIC MULE"
      rightText="RACK-AND-PINION CENTERING RIG"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 6 (World B): 1914 Brass-and-Slate Electromechanical Interlocking Board */
const Beat06BrassInterlockingBoard: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch04_control_board.jpg"
      preset="pan-right"
      darken={0.22}
      lightBeam="brass"
      gradeFilter="saturate(0.75) contrast(1.14)"
      particles={false}
      seed="ep02-ch04-b06"
    />
    <CinemaMinimalHud
      leftText="CONTROL TOWER // 1914"
      rightText="ELECTROMECHANICAL INTERLOCKING"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 140 }}>
      <EditorialHeroStat
        eyebrow="SOLID BRASS & SLIDING STEEL RODS"
        value="ZERO SOFTWARE"
        subline="Physically locked miter levers whenever an upstream culvert valve remained open."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
    <div style={{ position: "absolute", left: 1255, top: 225 }}>
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: 2,
          color: EDITORIAL.boneWhite,
          backgroundColor: "rgba(9, 13, 20, 0.86)",
          borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
          padding: "7px 14px",
        }}
      >
        MECHANICAL LOGIC BARS
      </div>
      <div style={{ marginLeft: 0, marginTop: 10 }}>
        <InkArrow
          from={{ x: 125, y: 12 }}
          to={{ x: 140, y: 245 }}
          color={EDITORIAL.boneWhite}
          strokeWidth={6}
          delay={42}
          seed="ep02-board-arr"
        />
      </div>
    </div>
  </AbsoluteFill>
);

/** Beat 7 (World A/B Hybrid): Pre-Baked Blurred Control Board + Taped Century Proof Polaroids */
const Beat07MechanicalComputerPolaroids: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch04_control_board_blur.jpg"
      preset="dolly-in"
      darken={0.48}
      lightBeam="brass"
      gradeFilter="saturate(0.50) contrast(1.12)"
      seed="ep02-ch04-b07"
    />
    <CinemaMinimalHud
      leftText="ANALOG FAIL-SAFE ARCHITECTURE"
      rightText="100+ YEARS ZERO INTERLOCK FAILURE"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", top: 108, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <EditorialHeroStat
        eyebrow="PROTECTED THE CANAL FOR A CENTURY"
        value="1914 HARDWARE"
        subline="Physical brass geometry prevented catastrophic gate-flooding errors before digital computers existed."
        accent={EDITORIAL.oxidizedBrass}
        align="center"
        delayFrames={10}
      />
    </div>
    <ArchivalPolaroidCard
      imageSrc="media/ep02/ep02_ch04_control_board.jpg"
      caption="INTERLOCKING BRASS LEVERS"
      tag="1914"
      enterFrame={22}
      rotateDeg={-3.1}
      width={450}
      height={265}
      monochrome={false}
      seed="ep02-ch04-pol1"
      style={{ left: 255, bottom: 136 }}
    />
    <ArchivalPolaroidCard
      imageSrc="media/ep02/ep02_ch03_culvert_tunnel.jpg"
      caption="VALVE-LOCKED CULVERTS"
      tag="FAIL-SAFE"
      enterFrame={64}
      rotateDeg={2.9}
      width={450}
      height={265}
      monochrome
      seed="ep02-ch04-pol2"
      style={{ right: 255, bottom: 144 }}
    />
  </AbsoluteFill>
);

export const Ep02Chapter04: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp02Chapter("ch04");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.5, dur: 48 },
    { from: 297, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 649, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
    { from: 956, file: "audio/sfx/whoosh.wav", vol: 0.48, dur: 30 },
    { from: 1293, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
    { from: 1610, file: "audio/sfx/switch.wav", vol: 0.48, dur: 24 },
    { from: 1952, file: "audio/sfx/shutter-modern.wav", vol: 0.48, dur: 24 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Exact sum: 315+370+325+355+335+360+372 - (6*18) = 2432 - 108 = 2324f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={315}>
          <Beat01ClearanceOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={370}>
          <Beat02SixtyCmGap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={325}>
          <Beat03NoSelfSteeringPrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.2, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={355}>
          <Beat04ElectricMulesDepth />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={335}>
          <Beat05MuleWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={360}>
          <Beat06BrassInterlockingBoard />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={372}>
          <Beat07MechanicalComputerPolaroids />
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
