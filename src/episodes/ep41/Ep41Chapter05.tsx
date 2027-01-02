import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { PrimarySourceProofCard } from "../../components/v9";
import {
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp41Chapter } from "./ep41Data";
import { CityGasRegulatorCad3D } from "./Ep41Cad3D";
import { JouleThomsonFreezeSim, MerrimackWorkerMonitorSim } from "./Ep41Sims";
import { EP41_SPECIMEN_STAGES, renderEp41SpecimenSvg } from "./Ep41Specimen";

const TRANS = 16;

export const Ep41Chapter05: React.FC = () => {
  const ch = getEp41Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 3+3+3+4+3+3 = 19 shots (all holds < 6.0s)
  // 7 live B-roll shots: 1st uses (17, 18, 20) + 2nd uses from Ch01/Ch03 (non-adjacent! 13, 14, 19 w/ 1.2 & 08 w/ 1.1)
  const g0 = buildShotGrid(seqDur[0] ?? 420, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 460, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 460, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 480, 4);
  const g4 = buildShotGrid(seqDur[4] ?? 646, 4);
  const g5 = buildShotGrid(seqDur[5] ?? 460, 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting={null}
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 420) + (seqDur[1] ?? 460) + (seqDur[2] ?? 460) + g3[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 420) + (seqDur[1] ?? 460) + (seqDur[2] ?? 460) + (seqDur[3] ?? 480) + (seqDur[4] ?? 460) + g5[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Joule-Thomson Expansion Cooling + SpecimenSpine Stage 3 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 420}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01_frost_crystal_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_17.mp4"
                    imageSrc="media/ep41/broll_17_poster.jpg"
                    fieldStamp="JOULE-THOMSON EXPANSION CHILL · 200 bar -> 10 bar THROAT DROP"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="INVISIBLE ASSASSIN"
                      value="-45 °C DROP"
                      sublabel="EXPANDING GAS STEALS HEAT STRAIGHT OUT OF BRASS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_specimen_s3",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-41"
                    specimenName="PRESSURE REGULATOR ARCHITECTURE"
                    stages={EP41_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.18}
                    renderSpecimenSvg={renderEp41SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch05_b01_brass_reuse_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_13.mp4"
                    imageSrc="media/ep41/broll_13_poster.jpg"
                    fieldStamp="3 mm EXPANSION ORIFICE · RAPID DECOMPRESSION FLASH-COOLING"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: -40 °C Metal Plunge & Ice Crystal Jam */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 460}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_jt_freeze_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THERMODYNAMIC THROAT FREEZE"
                    headline="5 °C LAKE WATER -> -40 °C BRASS THROAT"
                    drawingNumber="BPE-41-42"
                    tone="obsidian-lab"
                  >
                    <JouleThomsonFreezeSim mode="freeze_lock" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_freeze_bubble_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_18.mp4"
                    imageSrc="media/ep41/broll_18_poster.jpg"
                    fieldStamp="FLASH CRYSTALLIZATION · MOISTURE WEDGES POPPET WIDE OPEN"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="INTERNAL METAL TEMP"
                      value="-40 °C"
                      sublabel="TRACE WATER FREEZES INTO SOLID ICE WEDGES"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_temp_flap",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="JOULE-THOMSON CHILL"
                    headline="EXPANSION DROPS 0.25 °C/bar ACROSS 190 bar"
                    drawingNumber="BPE-41-43"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
                        style={{ width: 290, height: 360, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="THROAT TEMPERATURE"
                        fromValue="+05 °C"
                        toValue="-40 °C"
                        flipFrame={2}
                        accent="crimson"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="FREE-FLOW FAILURE"
                        title="ICE LOCKS THE POPPET WIDE OPEN"
                        statBadge="< 3 min EMPTY"
                        accent="crimson"
                        debunked
                        width={460}
                        revealStartFrame={3}
                      >
                        A frozen poppet vents compressed air nonstop, emptying a full cylinder underwater in under 3 minutes.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Free-Flow & Non-Freezing Silicone Oil Seal Fix */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 460}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03_silicone_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COLD-WATER ENVIRONMENTAL SEAL"
                    headline="SILICONE OIL BLOCKS -40 °C ICE"
                    drawingNumber="BPE-41-44"
                    tone="obsidian-lab"
                  >
                    <JouleThomsonFreezeSim mode="silicone_seal" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b03_spring_reuse_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_14.mp4"
                    imageSrc="media/ep41/broll_14_poster.jpg"
                    fieldStamp="EN 250 COLD-WATER CERTIFICATION · ENVIRONMENTALLY SEALED BONNET"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep41/cutouts/regulator_stage1.png"
                      label="SILICONE SEAL"
                      sublabel="ZERO WET-SPRING ICE"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_deep_water_reuse",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_08.mp4"
                    imageSrc="media/ep41/broll_08_poster.jpg"
                    fieldStamp="HYDROSTATIC TRANSMISSION · FLEXIBLE MEMBRANE KEEPS WATER OUT"
                    loopVideo={false}
                    startFromSec={1.1}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Sept 13, 2018 Merrimack Valley Map + NTSB PAR-19/02 Proof + Aerial Fire */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 480}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_merrimack_map",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMapCanvas
                    theme="blueprint"
                    title="MERRIMACK VALLEY GAS OVER-PRESSURIZATION · SEPT 13, 2018"
                    center={[-71.30, 42.55]}
                    scale={32000}
                    eyebrow="MASSACHUSETTS GAS CORRIDOR · LAWRENCE, ANDOVER & NORTH ANDOVER"
                    pins={[
                      { name: "WORCESTER TRUNK FEED", lon: -71.80, lat: 42.26, tag: "75 psi TRUNK SUPPLY", accent: false, labelSide: "left" },
                      { name: "LAWRENCE / ANDOVER VAULT", lon: -71.16, lat: 42.70, tag: "SENSING SEVERED · 131 HIT", accent: true, labelSide: "left" },
                      { name: "BOSTON / MASS BAY", lon: -71.06, lat: 42.36, tag: "40 km SOUTH · COAST REF", accent: false, labelSide: "right" },
                    ]}
                    arcs={[
                      { from: [-71.80, 42.26], to: [-71.16, 42.70], label: "12x SURGE · 6.0 psi", accent: true },
                    ]}
                  />
                ),
              },
              {
                id: "ch05_b04_ntsb_proof_card",
                startFrame: g3[1],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="NTSB PIPELINE ACCIDENT REPORT PAR-19/02"
                    dateLabel="SEPT 13, 2018 · MASSACHUSETTS"
                    headline="MERRIMACK VALLEY OVER-PRESSURIZATION FINDING"
                    citation="National Transportation Safety Board · Columbia Gas of Massachusetts (2019)"
                    quoteLines={[
                      "Work crews disconnected an abandoned cast-iron main",
                      "still attached to pressure-sensing lines, causing the",
                      "regulators to read zero pressure and open fully.",
                    ]}
                    highlightPhrase="read zero pressure and open fully"
                    companionStickerSrc="media/ep41/cutouts/city_gas_reg.png"
                    pointerLabel="SEVERED COPPER FEEDBACK LINE"
                  />
                ),
              },
              {
                id: "ch05_b04_fire_aerial_reuse",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_19.mp4"
                    imageSrc="media/ep41/broll_19_poster.jpg"
                    fieldStamp="THREE TOWNS IGNITED · 60-80 SIMULTANEOUS FIRES & EXPLOSIONS"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="OVER-PRESSURE SURGE"
                      value="12x NORMAL"
                      sublabel="6.0 psi BLASTED INTO 0.5 psi HOME FURNACES"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_gas_cad_cutaway",
                startFrame: g3[3],
                render: () => <CityGasRegulatorCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Blind Feedback Mechanism */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 460}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b05_blind_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHEN MECHANICAL FEEDBACK GOES BLIND"
                    headline="SENSE LINE READS 0 psi -> VALVE OPENS 100%"
                    drawingNumber="BPE-41-45"
                    tone="obsidian-lab"
                  >
                    <MerrimackWorkerMonitorSim mode="blind_surge" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b05_firetrucks_broll",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep41/broll_20.mp4"
                    imageSrc="media/ep41/broll_20_poster.jpg"
                    fieldStamp="131 STRUCTURES DAMAGED · 100% CAUSED BY A BLIND FEEDBACK LOOP"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="PURE PHYSICS OBEDIENCE"
                      value="131 HOMES"
                      sublabel="THE REGULATOR DID EXACTLY WHAT ZERO PRESSURE DEMANDED"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b05_surge_flap",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RESIDENTIAL APPLIANCE OVERLOAD"
                    headline="0.5 psi DESIGN LIMIT HIT BY 6.0 psi SURGE"
                    drawingNumber="BPE-41-46"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep41/cutouts/city_gas_reg.png")}
                        style={{ width: 320, height: 340, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="HOME GAS PRESSURE"
                        fromValue="0.5 psi"
                        toValue="6.0 psi"
                        flipFrame={2}
                        accent="crimson"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="BLIND DIAPHRAGM"
                        title="NO BACKUP CUTOFF IN VAULT"
                        statBadge="12x OVERLOAD"
                        accent="crimson"
                        debunked
                        width={450}
                        revealStartFrame={3}
                      >
                        Without an independent over-pressure slam-shut valve, high-pressure trunk gas flooded straight into pilot lights.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b05_blind_sim_b",
                startFrame: g4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY ZERO FEEDBACK = 100% OPEN"
                    headline="BLIND SPRING OPENS 100% WIDE"
                    drawingNumber="BPE-41-46B"
                    tone="obsidian-lab"
                  >
                    <MerrimackWorkerMonitorSim mode="blind_surge" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: Worker + Monitor Tandem + Slam-Shut Cutoff */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 460}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b06_tandem_sim",
                startFrame: g5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MODERN ASME B31.8 SAFETY VAULT"
                    headline="WORKER + MONITOR + MILLISECOND SLAM-SHUT"
                    drawingNumber="BPE-41-47"
                    tone="obsidian-lab"
                  >
                    <MerrimackWorkerMonitorSim mode="worker_monitor" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b06_tandem_versus",
                startFrame: g5[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="REDUNDANCY WITHOUT SOFTWARE"
                    headline="SINGLE REGULATOR vs TRIPLE SERIES VAULT"
                    drawingNumber="BPE-41-48"
                    tone="cyanotype"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep41/cutouts/city_gas_reg.png"
                    leftCard={{
                      eyebrow: "UNPROTECTED SINGLE VALVE",
                      title: "ONE SEVERED TUBE -> 12x SURGE",
                      statBadge: "SINGLE POINT",
                      accent: "crimson",
                      debunked: true,
                      body: "A disconnected copper sensing tube blinds the sole diaphragm and forces the valve 100% open.",
                    }}
                    rightCard={{
                      eyebrow: "WORKER + MONITOR + SLAM-SHUT",
                      title: "LOCKS MAIN IN < 50 ms",
                      statBadge: "TRIPLE GUARD",
                      accent: "brass",
                      body: "A standby monitor takes over on drift while a spring-loaded slam-shut kills supply before homes see a spike.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_b06_gas_cad_safe",
                startFrame: g5[2],
                render: () => <CityGasRegulatorCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
