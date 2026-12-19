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
import { BlueprintLogoMark, DocumentarySubtitles } from "../../components/BlueprintPrimitives";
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
  GroundedCutout,
  hardBeatFlashCut,
  matchCutZoom,
  ScaleComparator,
  shutterIrisWipe,
} from "../../components/v6";
import {
  computeTransitionDurations,
  computeTransitionTriggerFrames,
} from "../../lib/autoBeatTimeline";
import { StealthBlueprintStage } from "./StealthBlueprintStage";
import { getEp04Chapter } from "./ep04Data";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const TRANSITION_FRAMES = 18;

/** Beat 1 (Paradox): Missing Vertical Tailfin — Unstable in 0.4 Seconds */
const Beat01MissingTailParadox: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep04/ep04_fullbleed_stealth_hero.jpg"
      preset="dolly-in"
      darken={0.38}
      lightBeam="bone"
      particles={false}
      seed="ep04-ch05-b01"
    />
    <CinemaMinimalHud
      leftText="CHAPTER 05 // FLYING WITHOUT A TAIL"
      rightText="ZERO VERTICAL STABILIZER · ZERO RUDDER"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 146 }}>
      <EditorialHeroStat
        eyebrow="AERODYNAMIC INSTABILITY PARADOX"
        value="0.4 SEC"
        subline="Deleting the vertical tailfin deletes the biggest radar mirror—but without computers, a flying wing flips out of control in 0.4 seconds."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
    <BlueprintCaliperCallout
      x1={560}
      y1={560}
      x2={1360}
      y2={560}
      label="NO VERTICAL STABILIZER"
      sublabel="ZERO NATURAL YAW RESTORING FORCE"
      color={EDITORIAL.boneWhite}
      delayFrames={34}
    />
  </AbsoluteFill>
);

/** Beat 2 (Naive Fail): Archival 1948 Northrop YB-49 — Human Reflexes vs. Dutch Roll */
const Beat02Yb49ArchivalFail: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      imageSrc="media/ep04/archival_yb49_desert.jpg"
      preset="pan-right"
      darken={0.34}
      lightBeam="none"
      particles={false}
      seed="ep04-ch05-b02"
    />
    <CinemaMinimalHud
      leftText="ARCHIVAL RECORD // MUROC DRY LAKE · 1948"
      rightText="NORTHROP YB-49 · MECHANICAL CABLES"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 156 }}>
      <EditorialHeroStat
        eyebrow="1948 FLYING WING LESSON"
        value="DUTCH ROLL"
        subline="Human reflexes averaging 250 milliseconds could never tame unassisted yaw oscillations with mechanical control cables."
        accent={EDITORIAL.crimsonText}
        delayFrames={10}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 3 (Mechanism Sim): ContinuousCameraStage Tailless Split Drag-Rudder + 40 Hz Quad-Voting FBW Blueprint World */
const Beat03TaillessFbwWorld: React.FC = () => (
  <AbsoluteFill>
    <StealthBlueprintStage mode="tailless-fbw" />
    <CinemaMinimalHud
      leftText="CONTINUOUS BLUEPRINT STAGE // SPLIT DRAG-RUDDERS"
      rightText="QUAD-REDUNDANT FBW · 40 CORRECTIONS / SEC"
      accent={EDITORIAL.oxidizedBrass}
    />
  </AbsoluteFill>
);

/** Beat 4 (Human Analogy): Broomstick-on-Fingertip Reaction Comparator (250 ms vs 25 ms) */
const Beat04ReflexComparator: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian }}>
    <CinemaMediaPlate
      imageSrc="media/ep04/desk_blueprint_stealth_blur.jpg"
      preset="dolly-out"
      darken={0.56}
      lightBeam="brass"
      particles={false}
      seed="ep04-ch05-b04"
    />
    <CinemaMinimalHud
      leftText="HUMAN REFLEX VS. SILICON STABILITY"
      rightText="900 KM/H INVERTED PENDULUM CONTROL"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, top: 162 }}>
      <EditorialHeroStat
        eyebrow="40 HZ DIGITAL CONTROL LOOP"
        value="10× FASTER"
        subline="Balancing a broomstick upside down on your fingertip at 900 km/h—four voting computers correct gusts before the pilot feels them."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={10}
      />
    </div>
    <div style={{ position: "absolute", right: 96, bottom: 168 }}>
      <ScaleComparator
        title="REACTION LATENCY COMPARISON"
        enterFrame={16}
        items={[
          { label: "Human Pilot Visual/Stick Reflex", metric: "250 ms (TOO SLOW)", ratio: 1.0 },
          { label: "Mechanical Hydraulic Lag", metric: "95 ms", ratio: 0.42 },
          { label: "4× Voting Fly-By-Wire Loop", metric: "25 ms (40 Hz)", ratio: 0.12, highlight: true },
        ]}
      />
    </div>
  </AbsoluteFill>
);

/** Beat 5 (Stakes): Grounded Quad-Redundant Flight Control Avionics Computer Cutout on Aerospace Workbench */
const Beat05SensorStakes: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian }}>
    <CinemaMediaPlate
      imageSrc="media/ep04/desk_blueprint_stealth_blur.jpg"
      preset="dolly-in"
      darken={0.50}
      lightBeam="none"
      particles={false}
      seed="ep04-ch05-b05"
    />
    <CinemaMinimalHud
      leftText="SENSOR INTEGRITY STAKES // GUAM · 2008"
      rightText="FLUSH AIR-DATA TRANSDUCER MARGIN"
      accent={EDITORIAL.crimsonText}
    />
    <div style={{ position: "absolute", left: 96, top: 152, maxWidth: 820 }}>
      <EditorialHeroStat
        eyebrow="WHEN TELEMETRY DRIFTS"
        value="RAZOR MARGIN"
        subline="Microscopic moisture inside flush air-data pressure sensors proved that tailless flight relies completely on pristine computer inputs."
        accent={EDITORIAL.crimsonText}
        delayFrames={10}
      />
    </div>
    <GroundedCutout
      baseSrc="media/ep04/avionics_fbw_cutout.png"
      widthPx={660}
      rightPx={136}
      bottomPx={156}
      enterFrame={10}
      lightWrapTint="rgba(200, 155, 84, 0.25)"
      contactShadowOpacity={0.82}
    />
  </AbsoluteFill>
);

/** Beat 6 (Bridge): Moving Dark Night Storm Clouds B-Roll -> Low-Frequency VHF Countermeasure Bridge */
const Beat06NightCloudsBridge: React.FC = () => (
  <AbsoluteFill>
    <CinemaMediaPlate
      videoSrc="media/ep04/broll_04_night_storm.mp4"
      imageSrc="media/ep04/empty_twilight_sky.jpg"
      preset="tension-push"
      darken={0.42}
      lightBeam="none"
      particles={false}
      seed="ep04-ch05-b06"
    />
    <CinemaMinimalHud
      leftText="NEXT THREAT // ELECTROMAGNETIC SPECTRUM SHIFT"
      rightText="X-BAND (3 CM) → VHF BAND (2 METERS)"
      accent={EDITORIAL.oxidizedBrass}
    />
    <div style={{ position: "absolute", left: 96, bottom: 162 }}>
      <EditorialHeroStat
        eyebrow="THE ONE ADVERSARY PHYSICS CAN'T ERASE"
        value="LONGER WAVES"
        subline="When enemy air defenses drop frequency from three centimeters to two meters, the rules of stealth change overnight."
        accent={EDITORIAL.oxidizedBrass}
        delayFrames={12}
      />
    </div>
  </AbsoluteFill>
);

export const Ep04Chapter05: React.FC<{ standalone?: boolean }> = ({ standalone = true }) => {
  const ch = getEp04Chapter("ch05");
  const frame = useCurrentFrame();
  const seqDurs = computeTransitionDurations(ch.beats, TRANSITION_FRAMES, ch.durationFrames);
  const triggers = computeTransitionTriggerFrames(seqDurs, TRANSITION_FRAMES);

  const sfxFiles = [
    "audio/sfx/page-turn.wav",
    "audio/sfx/switch.wav",
    "audio/sfx/hud_tick.wav",
    "audio/sfx/seismic_impact.wav",
    "audio/sfx/cinema_riser.wav",
  ];

  const fadeOut = standalone
    ? interpolate(frame, [ch.durationFrames - 16, ch.durationFrames], [0, 1], CLAMP)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={seqDurs[0]}>
          <Beat01MissingTailParadox />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={directionalMaskSweep({ slantPct: 16 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[1]}>
          <Beat02Yb49ArchivalFail />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={blueprintFoldReveal({ axis: "Y" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[2]}>
          <Beat03TaillessFbwWorld />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={shutterIrisWipe({ centerX: "50%", centerY: "52%" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[3]}>
          <Beat04ReflexComparator />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={architecturalSplitPush({ direction: "up" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[4]}>
          <Beat05SensorStakes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={hardBeatFlashCut({ flashColor: EDITORIAL.obsidian })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDurs[5]}>
          <Beat06NightCloudsBridge />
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

export const _ch05TransitionRef = matchCutZoom;
