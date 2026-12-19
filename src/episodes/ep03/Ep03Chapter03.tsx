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
import { MapLibreCableFlyover } from "../../components/MapLibreCableFlyover";
import { TiltShiftNewspaperSpread } from "../../components/TactilePrintEngine";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import { whipPan } from "../../components/remocn/whip-pan";
import { zoomBlur } from "../../components/remocn/zoom-blur";
import { pushThrough } from "../../components/remocn/push-through";
import { ScribbleCircle } from "../../components/remocn/scribble-circle";
import { Ep03WorkbenchDissection } from "./Ep03WorkbenchDissection";
import { XRayLoupeWipe } from "./XRayLoupeWipe";
import { ASML_TRANSATLANTIC_SOURCE_ROUTE, getEp03Chapter } from "./ep03Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Beat 1 (World B): Tin Plasma Cold Open + Chapter 03 Editorial Lockup */
const Beat01PlasmaColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 22, stiffness: 110 } });
  const titleOut = interpolate(frame, [190, 232], [1, 0], CLAMP);
  const lineW = interpolate(frame, [14, 48], [0, 350], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep03/tin_plasma_chamber.jpg"
        preset="tension-push"
        darken={0.30}
        lightBeam="brass"
        gradeFilter="saturate(0.74) contrast(1.16)"
        seed="ep03-ch03-b01"
      />
      <CinemaMinimalHud
        leftText="CHAPTER 03 // EUV LIGHT SOURCE"
        rightText="LASER-PRODUCED TIN PLASMA"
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
            marginBottom: 12,
            textShadow: "0 2px 12px rgba(0,0,0,0.92)",
          }}
        >
          CHAPTER 03 // MAN-MADE STAR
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
          50,000 EXPLOSIONS
          <br />
          PER SECOND
        </div>
        <div style={{ width: lineW, height: 3, backgroundColor: EDITORIAL.oxidizedBrass, marginTop: 20 }} />
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2 (World A): Archival Broadsheet — Why You Cannot Buy an EUV Lightbulb */
const Beat02NoBulbBroadsheet: React.FC = () => (
  <TiltShiftNewspaperSpread
    masthead="PLASMA PHYSICS DISPATCH"
    issueCode="SOURCE VESSEL // SEC. III"
    headline="NO BULB ON EARTH"
    leadBefore="Extreme Ultraviolet light does not exist inside ordinary cleanrooms — engineers had to invent"
    leadHighlight="the most violent miniature engine"
    leadAfter="in modern industrial history just to forge 13.5nm photons."
    highlightStartFrame={30}
    photoSrc="media/ep03/tin_plasma_chamber.jpg"
    figureCaption="FIG 3.1 // LASER-PRODUCED PLASMA IGNITION CORE"
    fillerTop="Conventional arc lamps and excimer lasers cannot emit stable industrial power at 13.5 nanometers."
    fillerBottom="ASML joined forces with Cymer in San Diego and TRUMPF in Germany to fire megawatt peak pulses into vacuum."
    stampText="MAN-MADE STAR"
    stampFrame={148}
  />
);

/** Beat 3 (World B): Zero-Flash MapLibre Transatlantic Source Coalition (San Diego -> Veldhoven -> Germany) */
const Beat03LaserCoalitionMap: React.FC = () => (
  <AbsoluteFill>
    <MapLibreCableFlyover
      waypoints={ASML_TRANSATLANTIC_SOURCE_ROUTE}
      markers={[
        { name: "SAN DIEGO · CYMER", coords: [-117.161, 32.715], role: "hub" },
        { name: "VELDHOVEN · ASML", coords: [5.402, 51.419], role: "choke" },
        { name: "GERMANY · TRUMPF", coords: [10.099, 48.785], role: "hub" },
      ]}
      center={[-52, 42]}
      zoom={1.95}
      lineColor={EDITORIAL.boneWhite}
      coreColor="#FFFFFF"
      ghostColor={EDITORIAL.mutedStone}
      chokeColor={EDITORIAL.oxidizedBrass}
    />
    <CinemaMinimalHud
      leftText="EUV SOURCE COALITION"
      rightText="SAN DIEGO · VELDHOVEN · GERMANY"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 88, bottom: 158 }}>
      <EditorialHeroStat
        eyebrow="TRANSATLANTIC LASER ENGINE"
        value="30 KW CO2"
        subline="German industrial lasers paired with San Diego tin-droplet generators."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={20}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 4 (World B): 25-Micron Falling Molten Tin Droplets at 80 m/s (50,000/sec) */
const Beat04TinDropletStream: React.FC = () => {
  const frame = useCurrentFrame();
  const count = Math.round(
    interpolate(frame, [18, 92], [1200, 50000], {
      ...CLAMP,
      easing: Easing.out(Easing.cubic),
    }),
  );

  return (
    <AbsoluteFill>
      <CinemaMediaPlate
        imageSrc="media/ep03/tin_plasma_chamber.jpg"
        preset="dolly-in"
        darken={0.22}
        lightBeam="brass"
        gradeFilter="saturate(0.78) contrast(1.16)"
        seed="ep03-ch03-b04"
      />
      <CinemaMinimalHud
        leftText="MOLTEN TIN DROPLET GENERATOR"
        rightText="25 MICRONS · VELOCITY 80 M/S"
        accent={EDITORIAL.oxidizedBrass}
      />
      <div style={{ position: "absolute", left: 96, top: 145 }}>
        <EditorialHeroStat
          eyebrow="FREE-FALLING TARGETS EVERY SECOND"
          value={`${count.toLocaleString()} / S`}
          subline="Microscopic liquid tin spheres drop through vacuum faster than a hurricane."
          accent={EDITORIAL.oxidizedBrass}
          delayFrames={12}
        />
      </div>
      <BlueprintCaliperCallout
        x1={660}
        y1={740}
        x2={1260}
        y2={740}
        label="25 MICRON DROPLET DIAMETER"
        sublabel="THIRD THE WIDTH OF A HUMAN HAIR · 80 M/S"
        color={EDITORIAL.boneWhite}
        delayFrames={44}
      />
    </AbsoluteFill>
  );
};

/** Beat 5 (World A/B Tactile): Workbench Dissection of CO2 Drive Laser & Tin Plasma Collector Cutaway */
const Beat05CollectorWorkbench: React.FC = () => (
  <AbsoluteFill>
    <Ep03WorkbenchDissection
      specimenSrc="media/ep03/co2_laser_source_cutout.png"
      specimenWidthPx={1080}
      seed="ep03-co2-bench"
      callouts={[
        {
          label: "COPPER COOLING VAULT",
          sub: "DISSIPATES MEGAWATT HEAT",
          x: 210,
          y: 150,
          arrowFrom: { x: 180, y: 58 },
          arrowTo: { x: 495, y: 195 },
          delay: 22,
        },
        {
          label: "DUAL-PULSE LASER OPTICS",
          sub: "PRE-PULSE + MAIN BLAST",
          x: 215,
          y: 795,
          arrowFrom: { x: 160, y: -26 },
          arrowTo: { x: 470, y: -235 },
          delay: 64,
        },
        {
          label: "PARABOLIC COLLECTOR",
          sub: "FOCUSES 13.5NM PHOTONS",
          x: 1320,
          y: 150,
          arrowFrom: { x: 20, y: 58 },
          arrowTo: { x: -165, y: 215 },
          delay: 108,
        },
      ]}
      scribbleRect={{ left: 950, top: 375, width: 295, height: 245, delay: 145 }}
    />
    <CinemaMinimalHud
      leftText="WORKBENCH DISSECTION // SPECIMEN 03"
      rightText="CO2 DRIVE LASER & COLLECTOR VESSEL"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 6 (SIGNATURE UPGRADE): Brass Vernier Split-Wipe — Dual-Pulse CO2 Laser Blasting Tin Droplet */
const Beat06XRayTinPlasmaWipe: React.FC = () => (
  <AbsoluteFill>
    <XRayLoupeWipe
      exteriorSrc="media/ep03/euv_cleanroom_closed.jpg"
      xraySrc="media/ep03/euv_internal_xray_blueprint.jpg"
      mode="split-wipe"
      schematicMode="tin-plasma"
      sweepFrom={0.22}
      sweepTo={0.88}
      loupeBadge="X-RAY WIPE // DUAL-PULSE CO2 LASER → TIN PLASMA"
      callouts={[
        { xFrac: 0.72, yFrac: 0.51, label: "30KW CO2 DRIVE LASER", spec: "NANOSECOND TIMING", accent: "crimson" },
        { xFrac: 0.57, yFrac: 0.51, label: "PULSE 1: PANCAKE FLATTEN", spec: "PULSE 2: PLASMA BLAST", accent: "brass" },
      ]}
    />
    <CinemaMinimalHud
      leftText="MID-AIR DUAL-PULSE SYNCHRONIZATION"
      rightText="PRE-PULSE → MICROSECOND MAIN BLAST"
      accent={EDITORIAL.crimsonText}
    />
  </AbsoluteFill>
);

/** Beat 7 (World B Impact): 500,000°C Plasma Fireball (40× Hotter Than the Sun) + Damped Shake */
const Beat07FiveHundredThousandPlasma: React.FC = () => {
  const frame = useCurrentFrame();
  const decay = Math.exp(-frame / 9.5);
  const sx = decay * Math.sin(frame * 2.5) * 20;
  const sy = decay * Math.cos(frame * 3.1) * 16;
  const flash = interpolate(frame, [0, 4, 15], [0.24, 0.08, 0], CLAMP);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: EDITORIAL.obsidian }}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) scale(${1 + decay * 0.03})` }}>
        <CinemaMediaPlate
          imageSrc="media/ep03/tin_plasma_chamber.jpg"
          preset="tension-push"
          darken={0.18}
          lightBeam="crimson"
          gradeFilter="saturate(0.84) contrast(1.22)"
          seed="ep03-ch03-b07"
        />
      </AbsoluteFill>
      <CinemaMinimalHud
        leftText="PLASMA IGNITION PEAK"
        rightText="40× HOTTER THAN THE SURFACE OF THE SUN"
        accent={EDITORIAL.crimsonText}
      />
      <div style={{ position: "absolute", left: 96, top: 148 }}>
        <EditorialHeroStat
          eyebrow="VAPORIZED TIN PLASMA TEMPERATURE"
          value="500,000°C"
          subline="Nearly forty times hotter than the Sun's surface — radiating pure 13.5nm EUV light."
          accent={EDITORIAL.crimsonText}
          delayFrames={8}
        />
      </div>
      <div style={{ position: "absolute", left: 785, top: 345, pointerEvents: "none" }}>
        <ScribbleCircle
          width={350}
          height={310}
          color={EDITORIAL.signalCrimson}
          strokeWidth={10}
          delay={22}
          durationSteps={9}
          seed="ep03-ch03-plasma-ring"
        />
      </div>
      {flash > 0 && (
        <AbsoluteFill style={{ backgroundColor: `rgba(244,241,234,${flash})`, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};

/** Beat 8 (World B Signature): DepthLayeredHero on EMPTY Vacuum Chamber + CO2 Collector Drum */
const Beat08FiftyKhzDepthOutro: React.FC = () => (
  <DepthLayeredHero
    bgImageSrc="media/ep03/vacuum_chamber_dark_empty.jpg"
    fgCutoutSrc="media/ep03/co2_laser_source_cutout.png"
    giantBackText="50 KHZ"
    giantBackColor={EDITORIAL.boneWhite}
    giantBackOpacity={0.9}
    giantFontSize={365}
    giantTopPx={195}
    topHeadline="CONTROLLED LIGHTNING"
    topEyebrow="50,000 EXPLOSIONS PER SECOND · 24 HOURS A DAY"
    topAccentColor={EDITORIAL.oxidizedBrass}
    fgWidthPx={1040}
    fgBottomPx={32}
    bgDarken={0.36}
    cameraDirection="pull-out"
  />
);

export const Ep03Chapter03: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp03Chapter("ch03");
  const frame = useCurrentFrame();

  const sfxCues: { from: number; file: string; vol: number; dur: number }[] = [
    { from: 0, file: "audio/sfx/chapter_sting.wav", vol: 0.52, dur: 48 },
    { from: 242, file: "audio/sfx/page-turn.wav", vol: 0.50, dur: 30 },
    { from: 514, file: "audio/sfx/whoosh.wav", vol: 0.46, dur: 30 },
    { from: 806, file: "audio/sfx/hud_tick.wav", vol: 0.45, dur: 24 },
    { from: 1118, file: "audio/sfx/whip.wav", vol: 0.46, dur: 30 },
    { from: 1440, file: "audio/sfx/voltage_hum.wav", vol: 0.46, dur: 90 },
    { from: 1790, file: "audio/sfx/cinema_riser.wav", vol: 0.48, dur: 66 },
    { from: 1852, file: "audio/sfx/seismic_impact.wav", vol: 0.62, dur: 54 },
    { from: 2174, file: "audio/sfx/chapter_sting.wav", vol: 0.52, dur: 48 },
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Total: 260+290+310+330+340+430+340+310 - (7*18) = 2610 - 126 = 2484f */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={260}>
          <Beat01PlasmaColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={290}>
          <Beat02NoBulbBroadsheet />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={310}>
          <Beat03LaserCoalitionMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={pushThrough({ zoom: 2.1, blur: 14 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={330}>
          <Beat04TinDropletStream />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "right", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={340}>
          <Beat05CollectorWorkbench />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={430}>
          <Beat06XRayTinPlasmaWipe />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={340}>
          <Beat07FiveHundredThousandPlasma />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16 })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={310}>
          <Beat08FiftyKhzDepthOutro />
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
