import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import {
  ArchivalQuoteCard,
  BlueprintLogoMark,
  DocumentarySubtitles,
} from "../../components/BlueprintPrimitives";
import {
  BlueprintCaliperCallout,
  CinemaMediaPlate,
  CinemaMinimalHud,
  EditorialHeroStat,
} from "../../components/CinemaCameraRig";
import {
  architecturalSplitPush,
  blueprintFoldReveal,
  directionalMaskSweep,
  hardBeatFlashCut,
  matchCutZoom,
  ScaleComparator,
  shutterIrisWipe,
} from "../../components/v6";
import {
  computeTransitionDurations,
  computeTransitionTriggerFrames,
} from "../../lib/autoBeatTimeline";
import { RamAbsorptionSim } from "./ThermalExhaustSim";
import { StealthWorkbenchDissection } from "./StealthWorkbenchDissection";
import { getEp04Chapter } from "./ep04Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const TRANSITION_FRAMES = 18;

/** Beat 1 (Paradox): Creeping Surface Waves on Matte Composite Skin */
const Beat01SurfaceWaveParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep04/ram_hangar_maintenance.jpg"
      preset="dolly-in"
      darken={0.36}
      lightBeam="brass"
      particles={false}
      seed="ep04-ch03-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 03 // PAINT THAT EATS ELECTRICITY"
      rightText="CREEPING SURFACE CURRENTS"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 158 }}>
      <EditorialHeroStat
        eyebrow="RADAR ABSORBENT MATERIAL (RAM)"
        value="SKIN DEEP"
        subline="Stray radio waves travel along seams and rivets—unless the skin itself swallows electromagnetic energy alive."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Why Heavy Rubber Foam Fails at Mach 0.95 & -50°C */
const Beat02FoamFailure: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep04/ram_hangar_blur.jpg"
      preset="pan-left"
      darken={0.52}
      lightBeam="none"
      particles={false}
      seed="ep04-ch03-b02"
    />
    <CinemaMinimalHud
      leftText="AEROSPACE ENVIRONMENT CONSTRAINTS"
      rightText="MACH 0.95 · -50°C · RAIN EROSION"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 148 }}>
      <EditorialHeroStat
        eyebrow="WHY HEAVY RUBBER TILES FAIL"
        value="MACH 0.95"
        subline="Thick anechoic foam peels under supersonic rain impact, freezes brittle at 50,000 feet, and destroys range."
        accent={EDITORIAL.crimsonText}
        delayFrames={10}
      />
    </div>
    <div style={{ position: "absolute", right: 92, bottom: 168 }}>
      <ScaleComparator
        title="RAM COATING ENGINEERING CONSTRAINTS"
        enterFrame={16}
        items={[
          { label: "Rain-Impact Tensile Resistance", metric: "CRITICAL", ratio: 0.94, highlight: true },
          { label: "Thermal Cycle (-50°C to +90°C)", metric: "CONTINUOUS", ratio: 0.86, highlight: true },
          { label: "Weight Penalty Budget", metric: "< 2.5% MTOW", ratio: 0.24 },
        ]}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): Quarter-Wavelength Carbonyl-Iron Dielectric RAM Stack Simulator */
const Beat03RamHysteresisSim: React.FC = () => (
  <AbsoluteFill>
    <RamAbsorptionSim />
    <CinemaMinimalHud
      leftText="CARBONYL-IRON HYSTERESIS + λ/4 PHASE TRAP"
      rightText="RADAR ENERGY → 0.001°C WASTE HEAT"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): Grounded RAM Honeycomb Composite Cutout on Aerospace Workbench + Archival Tech Voice */
const Beat04HoneycombDissection: React.FC = () => (
  <AbsoluteFill>
    <StealthWorkbenchDissection
      specimenSrc="media/ep04/ram_honeycomb_cutout.png"
      specimenWidthPx={710}
      callouts={[
        {
          x: 110,
          y: 168,
          label: "FERRITE CARBON SKIN",
          sub: "IMPEDANCE-MATCHED MATRIX",
          arrowFrom: { x: 215, y: 76 },
          arrowTo: { x: 740, y: 345 },
          delay: 14,
        },
        {
          x: 1330,
          y: 210,
          label: "DIELECTRIC HONEYCOMB",
          sub: "λ/4 PHASE CANCELLATION CORE",
          arrowFrom: { x: -16, y: 58 },
          arrowTo: { x: -275, y: 465 },
          delay: 36,
        },
      ]}
    />
    <CinemaMinimalHud
      leftText="SPECIMEN DISSECTION // MULTI-LAYER RAM TILE"
      rightText="TUNED LIKE AN OPTICAL LENS COATING"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", right: 64, bottom: 118, transform: "scale(0.58)", transformOrigin: "100% 100%" }}>
      <ArchivalQuoteCard
        badge="LOW-OBSERVABLE TECH // AUDIO LOG"
        quote="Even a single recessed screw standing a fraction of a millimeter proud can spike our radar signature tenfold."
        attribution="STEALTH AIRFRAME MAINTENANCE CREW"
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Climate-Controlled Hangar & 50+ Maintenance Hours Per Flight Hour */
const Beat05MaintenanceStakes: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep04/ram_hangar_maintenance.jpg"
      preset="dolly-out"
      darken={0.42}
      lightBeam="bone"
      particles={false}
      seed="ep04-ch03-b05"
    />
    <CinemaMinimalHud
      leftText="OPERATIONAL STAKES // MICROSCOPIC TOLERANCE"
      rightText="CLIMATE-CONTROLLED HANGAR REQUIRED"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 158 }}>
      <EditorialHeroStat
        eyebrow="CONDUCTIVE TAPE & HAND-CURED RESIN"
        value="50+ HRS"
        subline="Every single hour in flight demanded over fifty hours of specialized radar-absorbent seam maintenance on early bombers."
        accent={EDITORIAL.crimsonText}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 6 (Bridge): Gold-Sputtered Indium-Tin-Oxide Cockpit Canopy Macro -> Buried Engines Bridge */
const Beat06GoldCanopyBridge: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep04/cockpit_gold_canopy_macro.jpg"
      preset="tension-push"
      darken={0.34}
      lightBeam="brass"
      particles={false}
      seed="ep04-ch03-b06"
    />
    <CinemaMinimalHud
      leftText="FARADAY CANOPY SHIELD // GOLD + ITO FILM"
      rightText="BLOCKS PILOT HELMET BACKSCATTER"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 146 }}>
      <EditorialHeroStat
        eyebrow="VACUUM-SPUTTERED CONDUCTIVE GLASS"
        value="GOLD SHIELD"
        subline="A microscopic layer of gold turns the cockpit windshield into a translucent Faraday cage—yet four jet turbines still spin behind it."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
    <BlueprintCaliperCallout
      x1={660}
      y1={760}
      x2={1410}
      y2={760}
      label="SAWTOOTH CANOPY SEAM"
      sublabel="ZERO STRAIGHT EDGES AROUND COCKPIT FRAME"
      color={EDITORIAL.boneWhite}
      delayFrames={36}
    />
  </AbsoluteFill>
);

export const Ep04Chapter03: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp04Chapter("ch03");
  const frame = useCurrentFrame();
  const seqDurs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(seqDurs, TRANSITION_FRAMES);

  const sfxFiles = [
    "audio/sfx/shutter-modern.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/page-turn.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/cinema_riser.wav",
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={seqDurs[0]}>
          <Beat01SurfaceWaveParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={directionalMaskSweep({ slantPct: 14 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[1]}>
          <Beat02FoamFailure />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={shutterIrisWipe({ centerX: "50%", centerY: "50%" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[2]}>
          <Beat03RamHysteresisSim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={blueprintFoldReveal({ axis: "X" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[3]}>
          <Beat04HoneycombDissection />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={architecturalSplitPush({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[4]}>
          <Beat05MaintenanceStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={hardBeatFlashCut({ flashColor: EDITORIAL.obsidian })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[5]}>
          <Beat06GoldCanopyBridge />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
      <BlueprintLogoMark editorial fadeOutStartFrame={standalone ? ch.durationFrames - 20 : undefined} />

      {standalone && (
        <>
          <Audio src={staticFile(ch.narrationFile)} volume={1.0} />
          <Audio src={staticFile(ch.bgmFile)} volume={0.28} />
          <Sequence from={0} durationInFrames={48}>
            <Audio src={staticFile("audio/sfx/chapter_sting.wav")} volume={0.52} />
          </Sequence>
          {triggers.map((tFrame, idx) => (
            <Sequence key={idx} from={tFrame} durationInFrames={36}>
              <Audio src={staticFile(sfxFiles[idx % sfxFiles.length])} volume={0.46} />
            </Sequence>
          ))}
        </>
      )}

      {fadeOut > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(9,13,20,${fadeOut})` }} />}
    </AbsoluteFill>
  );
};

export const _ch03TransitionRef = matchCutZoom;
