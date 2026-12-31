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
import { TiltShiftNewspaperSpread } from "../../components/TactilePrintEngine";
import { whipPan } from "../../components/remocn/whip-pan";
import { zoomBlur } from "../../components/remocn/zoom-blur";
import { pushThrough } from "../../components/remocn/push-through";
import { InkArrow } from "../../components/remocn/ink-arrow";
import { getEp02Chapter } from "./ep02Data";
import { PanamaElevationLockStepper } from "./PanamaElevationLockStepper";
import { PanamaDeskSpecimenAnatomy } from "./PanamaDeskSpecimenAnatomy";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): Monumental Empty Concrete Lock Chamber Canyon + Ch03 Editorial Title */
const Beat01ConcreteAnatomyOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [205, 250], [1, 0], CLAMP);
  const lineW = interpolate(frame, [14, 50], [0, 340], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep02/ep02_env_concrete_wall_empty.jpg"
        preset="dolly-in"
        darken={0.28}
        lightBeam="bone"
        gradeFilter="saturate(0.62) contrast(1.16)"
        seed="ep02-ch03-b01"
      />
      <CinemaMinimalHud
        leftText="CHAPTER 03 // CONCRETE ANATOMY"
        rightText="18M THICK MONOLITHIC WALLS"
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
          CHAPTER 03 // HYDRAULICS
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 92,
            fontWeight: 700,
            lineHeight: 0.94,
            color: EDITORIAL.boneWhite,
            textTransform: "uppercase",
            textShadow: "0 12px 42px rgba(0,0,0,0.92)",
          }}
        >
          GRAVITY
          <br />
          HYDRAULICS
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.oxidizedBrass, marginTop: 18 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World B): Gatun Lake +26.0M Potential Energy Summit */
const Beat02GatunPotentialEnergy: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_env_gatun_mist.jpg"
      preset="rise-up"
      darken={0.24}
      lightBeam="brass"
      gradeFilter="saturate(0.66) contrast(1.12)"
      seed="ep02-ch03-b02"
    />
    <CinemaMinimalHud
      leftText="GRAVITATIONAL POTENTIAL ENERGY"
      rightText="SUMMIT HEAD: +26.0 METERS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 185 }}>
      <EditorialHeroStat
        eyebrow="ELEVATED MOUNTAIN RESERVOIR"
        value="+26.0 M"
        subline="Gatun Lake sits high above both coasts, supplying all lifting energy by gravity alone."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={14}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (World B): Twin 5.5m Subway-Sized Culvert Tunnels Inside 18m Walls */
const Beat03CulvertTunnel: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch03_culvert_tunnel.jpg"
      preset="dolly-in"
      darken={0.18}
      lightBeam="brass"
      gradeFilter="saturate(0.70) contrast(1.14)"
      particles={false}
      seed="ep02-ch03-b03"
    />
    <CinemaMinimalHud
      leftText="BURIED MAIN CONDUITS"
      rightText="Ø 5.5M CONCRETE CULVERTS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <BlueprintCaliperCallout
      x1={605}
      y1={560}
      x2={1315}
      y2={560}
      label="5.5 METERS WIDE"
      sublabel="LARGE ENOUGH TO DRIVE A SUBWAY TRAIN THROUGH"
      color={EDITORIAL.boneWhite}
      delayFrames={22}
    />
    <div style={{ position: "absolute", left: 96, top: 138 }}>
      <EditorialHeroStat
        eyebrow="HIDDEN INSIDE 18M WALLS"
        value="TWIN CULVERTS"
        subline="Massive concrete arteries channel lake water silently down beneath the lock floor."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 4 (World A): Archival Broadsheet — Rising-Stem Steel Valves */
const Beat04RisingStemValvesPrint: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="HYDRAULIC ENGINEERING JOURNAL"
    issueCode="MECHANICS // PLATE 03"
    headline="OPENING THE FLOOR PORTS"
    leadBefore="Once downstream gates seal shut, lock operators lift"
    leadHighlight="colossal rising-stem steel valves"
    leadAfter="sending freshwater rushing beneath the ship without a single electric pump."
    highlightStartFrame={34}
    photoSrc="media/ep02/ep02_ch03_culvert_tunnel.jpg"
    figureCaption="FIG 3.1 // MAIN CONCRETE GRAVITY CONDUIT"
    fillerTop="Lateral culverts branch horizontally beneath the lock floor, releasing equalized jets through dozens of circular floor openings."
    fillerBottom="Even upward distribution eliminates dangerous turbulence, floating 100,000-ton hulls vertically with millimeter stability."
    stampText="8 MIN FILL TIME"
    stampFrame={140}
  />
);

/** Beat 5 (Signature Craft Upgrade #1 — Hydraulics Mode): Live Floor Port Gravity Stepper */
const Beat05CulvertHydraulicsStepper: React.FC = () => (
  <PanamaElevationLockStepper
    focusMode="culvert-hydraulics"
    eyebrow="FLOOR-PORT HYDROSTATIC LIFT // 5.5M CULVERTS"
    headline="197 MILLION LITERS IN 8 MINUTES"
  />
);

/** Beat 6 (World B): 3 Consecutive Tiers — Almost 9 Meters Per Step */
const Beat06ThreeTiersLift: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_ch01_canal_aerial.jpg"
      preset="pan-left"
      darken={0.24}
      lightBeam="bone"
      gradeFilter="saturate(0.68) contrast(1.14)"
      seed="ep02-ch03-b06"
    />
    <CinemaMinimalHud
      leftText="THREE CONSECUTIVE LOCK TIERS"
      rightText="+8.7M PER CHAMBER STEP"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 155 }}>
      <EditorialHeroStat
        eyebrow="PER FULL TRANSIT"
        value="200M LITERS"
        subline="Raises a 100,000-ton hull nearly nine meters per step across three concrete chambers."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 7 (World A/B Tactile Climax): Engineer's Desk Dissection of 700-Ton Hollow Steel Miter Gate & Bronze Valve */
const Beat07MiterGateWorkbench: React.FC = () => (
  <AbsoluteFill>
    <PanamaDeskSpecimenAnatomy
      specimenSrc="media/ep02/ep02_cutout_miter_gate.png"
      specimenWidthPx={1260}
      seed="ep02-miter-specimen"
      callouts={[
        {
          label: "RIVETED STEEL SKIN",
          sub: "700 TONS PER GATE LEAF",
          x: 345,
          y: 205,
          arrowFrom: { x: 105, y: 55 },
          arrowTo: { x: 145, y: 175 },
          delay: 22,
        },
        {
          label: "HOLLOW AIR CHAMBERS",
          sub: "BUOYANT ON STEEL HINGES",
          x: 785,
          y: 815,
          arrowFrom: { x: 95, y: -10 },
          arrowTo: { x: 115, y: -158 },
          delay: 52,
        },
        {
          label: "RISING-STEM CULVERT VALVE",
          sub: "MACHINED BRONZE SEAL",
          x: 1165,
          y: 148,
          arrowFrom: { x: 120, y: 55 },
          arrowTo: { x: 195, y: 195 },
          delay: 82,
        },
      ]}
      scribbleRect={{ left: 1275, top: 380, width: 255, height: 265, delay: 98 }}
    />
    <CinemaMinimalHud
      leftText="SPECIMEN 01 // MITER GATE & VALVE"
      rightText="BUOYANT CELLULAR STEEL · 700 TONS"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 8 (World B): Upstream Arch-Seal Geometry — Pressure Jams Gates Tighter */
const Beat08ArchSealPhysics: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep02/ep02_env_concrete_wall_empty.jpg"
      preset="dolly-out"
      darken={0.28}
      lightBeam="brass"
      gradeFilter="saturate(0.58) contrast(1.16)"
      seed="ep02-ch03-b08"
    />
    <CinemaMinimalHud
      leftText="SELF-SEALING GEOMETRY"
      rightText="UPSTREAM V-ARCH MITER ANGLE"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 155 }}>
      <EditorialHeroStat
        eyebrow="PRESSURE BECOMES THE LOCK"
        value="ARCH SEAL"
        subline="Angled slightly upstream so thousands of tons of water jam the miter leaves tighter."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
    <div style={{ position: "absolute", left: 1080, top: 380 }}>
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
        FLOOR CULVERT PORTS
      </div>
      <div style={{ marginLeft: -170, marginTop: 10 }}>
        <InkArrow
          from={{ x: 210, y: 10 }}
          to={{ x: 15, y: 205 }}
          color={EDITORIAL.oxidizedBrass}
          strokeWidth={6}
          delay={36}
          seed="ep02-ch03-ports-arr"
        />
      </div>
    </div>
  </AbsoluteFill>
);

export const Ep02Chapter03: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp02Chapter("ch03");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.5, dur: 48 },
    { from: 292, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 564, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 896, file: "audio/sfx/page-turn.wav", vol: 0.52, dur: 30 },
    { from: 1198, file: "audio/sfx/switch.wav", vol: 0.48, dur: 24 },
    { from: 1550, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 1817, file: "audio/sfx/page-turn.wav", vol: 0.54, dur: 30 },
    { from: 2159, file: "audio/sfx/shutter-modern.wav", vol: 0.48, dur: 24 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Exact sum: 310+290+350+320+370+285+360+320 - (7*18) = 2605 - 126 = 2479f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={310}>
          <Beat01ConcreteAnatomyOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={290}>
          <Beat02GatunPotentialEnergy />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.2, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={350}>
          <Beat03CulvertTunnel />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={320}>
          <Beat04RisingStemValvesPrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={370}>
          <Beat05CulvertHydraulicsStepper />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={285}>
          <Beat06ThreeTiersLift />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={360}>
          <Beat07MiterGateWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={320}>
          <Beat08ArchSealPhysics />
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
