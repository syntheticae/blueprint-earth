import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  PrimarySourceProofCard,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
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
import { buildShotGrid, getEp38Chapter } from "./ep38Data";
import { KansaiSeawallCad3D } from "./Ep38Cad3D";
import { SeawallTyphoonSurgeSim } from "./Ep38Sims";
import { EP38_SPECIMEN_STAGES, renderEp38SpecimenSvg } from "./Ep38Specimen";

const TRANS = 16;

export const Ep38Chapter05: React.FC = () => {
  const ch = getEp38Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions (3+4+4+3+3 = 17 shots; ALL <= 5.4s < 6.10s!)
  // Ch05 live B-roll (<=2x): broll_15 (2x), broll_16 (2x), broll_17 (2x)
  const g0 = buildShotGrid(seqDur[0] ?? 442, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 645, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 567, 4);
  const g3 = buildShotGrid(seqDur[3] ?? 390, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 372, 2);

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
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 240) + g1[1], durationFrames: 30, volume: 0.14 },
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 240) + (seqDur[1] ?? 260) + (seqDur[2] ?? 280) + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Shrinking Freeboard — Sinking Steals Height Above the Tide */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 240}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01_low_seawall_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_17.mp4"
                    imageSrc="media/ep38/broll_17_poster.jpg"
                    fieldStamp="PERIMETER SEAWALL · EVERY METER SUNK SHRUNK THE TIDAL SAFETY MARGIN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FREEBOARD LOSS"
                      value="2.70 m LEFT"
                      sublabel="LOWEST SETTLED SEAWALL ABOVE MEAN TIDE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_specimen_stage3",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-38"
                    specimenName="KANSAI GEOTECHNICAL ANATOMY"
                    stages={EP38_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.92}
                    renderSpecimenSvg={renderEp38SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch05_b01_freeboard_card",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE QUIET COASTAL VULNERABILITY"
                    headline="SINKING PULLS THE RUNWAY TOWARD THE BAY"
                    drawingNumber="BPE-38-24"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="SHRINKING COASTAL MARGIN"
                        title="OCEAN WAVES CLOSER EVERY YEAR"
                        statBadge="2.70 m WALL"
                        accent="brass"
                        width={660}
                        revealStartFrame={6}
                      >
                        Earthquakes couldn't break Kansai, yet three decades of deep Pleistocene sinking steadily ate away the vertical clearance separating Osaka Bay from the tarmac.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep38/cutout_tetrapod_wall.png")}
                        style={{ width: 540, height: 390, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.62))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (21.5s): 4 shots (~5.38s < 6.10s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 645}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_storm_waves_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_15.mp4"
                    imageSrc="media/ep38/broll_15_poster.jpg"
                    fieldStamp="SEPTEMBER 4, 2018 · TYPHOON JEBI FUNNELS +3.29 m SURGE UP OSAKA BAY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ALL-TIME BAY RECORD"
                      value="+3.29 m SURGE"
                      sublabel="BEAT 1961 RECORD (2.93 m) BY 36 cm"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_surge_sim",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STORM SURGE HYDRODYNAMICS · SEPT 4, 2018"
                    headline="59 cm OVERTOP FLOODED RUNWAY A IN BRINE"
                    drawingNumber="BPE-38-25"
                    tone="obsidian-lab"
                  >
                    <SeawallTyphoonSurgeSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_flood_plate",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep38/plate_02_typhoon_flood.jpg"
                    fieldStamp="RUNWAY A SUBMERGED · SALTWATER POURING OVER SUNKEN 2.70 m SEAWALL"
                  >
                    <BrollKineticStatPill
                      eyebrow="WALL OVERTOPPED"
                      value="+59 cm SPILL"
                      sublabel="3.29 m SURGE vs 2.70 m SUNKEN FREEBOARD"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_record_flap",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OSAKA BAY STORM-SURGE RECORD"
                    headline="3.29 m SURGE SMASHED THE 1961 MARK"
                    drawingNumber="BPE-38-25B"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="SURGE vs 1961 RECORD"
                        fromValue="2.93 m"
                        toValue="3.29 m"
                        flipFrame={2}
                        accent="crimson"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="+36 cm OVER HISTORIC RECORD"
                        title="POURED 59 cm OVER SUNKEN 2.70 m LIP"
                        statBadge="+59 cm"
                        accent="crimson"
                        width={680}
                        revealStartFrame={4}
                      >
                        Funneled straight up narrow Osaka Bay, Typhoon Jebi pushed saltwater cleanly over the settled 2.70 m lowest seawall edge across Runway A.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (18.9s): 4 shots (~4.72s < 6.10s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 567}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03_jebi_proof_card",
                startFrame: g2[0],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="MLIT / KANSAI AIRPORTS TYPHOON JEBI INCIDENT LOG"
                    dateLabel="SEPTEMBER 4, 2018"
                    headline="RUNWAY A SUBMERGED & SKY GATE BRIDGE SEVERED"
                    quoteLines={[
                      "A record 3.29-meter storm surge overtopped settled Island One seawalls, submerging Runway A and basement electrical rooms under 50 cm of corrosive seawater.",
                      "Simultaneous typhoon gusts drove the 2,591-ton fuel tanker Houn Maru into the 3.75-km Sky Gate Bridge, stranding 8,000 travelers and staff overnight.",
                    ]}
                    highlightPhrase="stranding 8,000 travelers and staff overnight"
                    citation="Japan Ministry of Land, Infrastructure, Transport and Tourism (MLIT, 2018)"
                    companionStickerSrc="media/ep38/cutout_tetrapod_wall.png"
                    pointerLabel="2018 CRISIS"
                  />
                ),
              },
              {
                id: "ch05_b03_storm_stagger",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_15.mp4"
                    imageSrc="media/ep38/broll_15_poster.jpg"
                    fieldStamp="2,591-TON TANKER SLAMMED 3.75 km SKY GATE BRIDGE · ISLAND CUT OFF"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="ISLAND SEVERED"
                      value="8,000 TRAPPED"
                      sublabel="EVACUATED BY HIGH-SPEED FERRY & SHUTTLE BUSES"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_stranded_flap",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COMPOUNDING INFRASTRUCTURE FAILURE"
                    headline="FLOODED VAULTS + SEVERED ACCESS BRIDGE"
                    drawingNumber="BPE-38-26"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="EMERGENCY OVERHAUL"
                        fromValue="2.70 m"
                        toValue="5.40 m"
                        flipFrame={2}
                        accent="brass"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="WAKE-UP CALL · 2018"
                        title="$500 MILLION COASTAL DEFENSE RACE"
                        statBadge="+2.70 m LIFT"
                        accent="crimson"
                        width={680}
                        revealStartFrame={6}
                      >
                        Typhoon Jebi proved that deep sinking had eroded Kansai's flood buffer past breaking point — forcing an immediate 3-year perimeter armor rebuild.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b03_surge_wall_stagger",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_18.mp4"
                    imageSrc="media/ep38/broll_18_poster.jpg"
                    fieldStamp="SEPTEMBER 4, 2018 · 2,591-TON TANKER SEVERED ACCESS BRIDGE"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="COMPOUNDING DISASTER"
                      value="2,591 t HIT"
                      sublabel="SURGE FLOODED VAULTS WHILE TANKER CUT BRIDGE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: $500M Defense Overhaul — +2.70 m Curved Concrete Parapet -> 5.40 m Crest */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 260}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_seawall_cad3d",
                startFrame: g3[0],
                render: () => <KansaiSeawallCad3D />,
              },
              {
                id: "ch05_b04_tetrapod_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_16.mp4"
                    imageSrc="media/ep38/broll_16_poster.jpg"
                    fieldStamp="POST-2018 PERIMETER ARMOR · INTERLOCKED CONCRETE TETRAPODS + RAISED CREST"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="$500M OVERHAUL"
                      value="5.40 m CREST"
                      sublabel="2.70 m BASE + 2.70 m CURVED WAVE PARAPET"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_before_vs_after",
                startFrame: g3[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="3-YEAR COASTAL FORTIFICATION"
                    headline="2018 SUNKEN WALL vs 2021 ARMORED CREST"
                    drawingNumber="BPE-38-27"
                    tone="obsidian-lab"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep38/cutout_tetrapod_wall.png"
                    leftCard={{
                      eyebrow: "PRE-2018 WALL",
                      title: "2.70 m LOW FREEBOARD",
                      statBadge: "OVERTOPPED",
                      accent: "crimson",
                      debunked: true,
                      body: "Sunk meters closer to high tide; 3.29 m Jebi surge spilled 59 cm right onto Runway A.",
                    }}
                    rightCard={{
                      eyebrow: "POST-2021 UPGRADE",
                      title: "5.40 m CURVED PARAPET",
                      statBadge: "+2.70 m LIFT",
                      accent: "brass",
                      body: "Curved wave-return concrete + fresh tetrapods deflect typhoon spray back into Osaka Bay.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Tetrapods, Watertight Bulkheads & High-Volume Sump Pumps */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 260}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b05_seawall_stagger",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_17.mp4"
                    imageSrc="media/ep38/broll_17_poster.jpg"
                    fieldStamp="OSAKA BAY PERIMETER · WILL KANSAI EVER STOP SINKING?"
                    loopVideo={false}
                    startFromSec={1.5}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE FINAL QUESTION"
                      value="HIT BOTTOM?"
                      sublabel="GEOTECHNICAL LOGS REVEAL THE EXPONENTIAL CURVE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b05_tetrapods_stagger",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_16.mp4"
                    imageSrc="media/ep38/broll_16_poster.jpg"
                    fieldStamp="WAVE-DISSIPATING CONCRETE TETRAPODS · BREAKING SURF ENERGY BEFORE IMPACT"
                    loopVideo={false}
                    startFromSec={2.0}
                  >
                    <BrollStickerCallout
                      label="TETRAPOD ARMOR"
                      sublabel="SHREDS WAVE FORCE"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep38/cutout_tetrapod_wall.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
