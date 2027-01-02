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
import {
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import timelineRaw from "../../data/ep43_timeline.json";
import { createEp43TimelineHelpers } from "./ep43Data";
import { ClimbingCollarCad3D, CounterJibBallastCad3D } from "./Ep43Cad3D";
import { FreeSlewWeathervaneSim, KangarooRoofDisassemblySim } from "./Ep43Sims";

const TRANS = 16;
const { getEp43Chapter } = createEp43TimelineHelpers(timelineRaw);

export const Ep43Chapter06: React.FC = () => {
  const ch = getEp43Chapter("ch06");
  // Split b04_bridge (614f) at exact sub-beat 2 boundary (288f: finished tower vs 150 km/h wind | 326f: 800 t tuned pendulum bridge)
  // so Ch06 has 5 sequences -> 4 crisp TransitionSeries transitions (>= 4 required) while preserving 1:1 beat-block mapping!
  const b3Split = 288;
  const splitBeats = [
    ch.beats[0],
    ch.beats[1],
    ch.beats[2],
    { ...ch.beats[3], id: `${ch.beats[3].id}_a`, durationFrames: b3Split },
    {
      ...ch.beats[3],
      id: `${ch.beats[3].id}_b`,
      startFrame: ch.beats[3].startFrame + b3Split,
      durationFrames: ch.beats[3].durationFrames - b3Split,
    },
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 sequences -> 4 transitions -> 5+4+3+2+3 = 17 shots (every hold <= 5.27s; every 2nd-use B-roll <= 4.67s <= 4.8s!)
  // 8 live B-roll clips (47.1%!): ALL 8 2nd-use @ startFromSec=1.0 (b03, b06, b12, b14, b09, b21, b15, b16)
  // ZERO overlap with Ch05! ZERO static plates! 9 World-1 shots (52.9%)!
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
          { file: "audio/sfx/hud_tick.wav", startFrame: 140, durationFrames: 30, volume: 0.13 },
          {
            file: "audio/sfx/caliper_click.wav",
            startFrame: (seqDur[0] ?? 700) + 132,
            durationFrames: 30,
            volume: 0.13,
          },
          {
            file: "audio/sfx/breaker_snap.wav",
            startFrame: (seqDur[0] ?? 700) + (seqDur[1] ?? 527) + (seqDur[2] ?? 450) + 138,
            durationFrames: 30,
            volume: 0.13,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Self-Bootstrapping Steel Loop — Rear Pre-Load + Dinner-Plate Hydraulic Ram */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 700}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_skyline_cranes_reuse",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_03.mp4"
                    imageSrc="media/ep43/broll_03_poster.jpg"
                    fieldStamp="SYSTEM SYNTHESIS · NOT MAGIC — A SELF-BOOTSTRAPPING STEEL LOOP"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="COUNTERINTUITIVE PHYSICS"
                      value="4-PART LOOP"
                      sublabel="PRE-LOAD · HYDRAULIC COLLAR · FREE-SLEW · STEP-DOWN"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_counterjib_cad_recap",
                startFrame: 140,
                render: () => <CounterJibBallastCad3D />,
              },
              {
                id: "ch06_b01_rebar_slab_reuse",
                startFrame: 280,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_06.mp4"
                    imageSrc="media/ep43/broll_06_poster.jpg"
                    fieldStamp="400 t BEDROCK FOOTING + 20 t REAR PRE-LOAD · HALVES PEAK MAST BENDING"
                    loopVideo={false}
                    startFromSec={1.0}
                  />
                ),
              },
              {
                id: "ch06_b01_collar_cad_recap",
                startFrame: 420,
                render: () => <ClimbingCollarCad3D />,
              },
              {
                id: "ch06_b01_overhead_hoist_reuse",
                startFrame: 560,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_12.mp4"
                    imageSrc="media/ep43/broll_12_poster.jpg"
                    fieldStamp="ONE 20 cm PISTON JACKS 80 t UNBOLTED · FRESH LATTICE SLIDES INTO SPINE"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep43/cutout_mast_section.png"
                      label={"3.5\u00A0m SPINE"}
                      sublabel="INSERTED MID-AIR"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Surrender to Hurricanes + Big Builds Medium Builds Small Rides Elevator */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 527}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02_slewing_gears_reuse",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_14.mp4"
                    imageSrc="media/ep43/broll_14_poster.jpg"
                    fieldStamp="UNLOCKED 2 m CROSS-ROLLER RING · NEVER FIGHT HURRICANES WITH CLAMPED BRAKES"
                    loopVideo={false}
                    startFromSec={1.0}
                  />
                ),
              },
              {
                id: "ch06_b02_free_slew_recap_sim",
                startFrame: 132,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HURRICANE SURVIVAL PHYSICS"
                    headline="SURRENDER TO WIND: −75% STORM TORQUE"
                    drawingNumber="BPE-43-50"
                    tone="cyanotype"
                  >
                    <FreeSlewWeathervaneSim mode="free_slew" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b02_boom_truss_reuse",
                startFrame: 264,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_09.mp4"
                    imageSrc="media/ep43/broll_09_poster.jpg"
                    fieldStamp="70 m BOOM WEATHERVANES DOWNWIND · BIG → MEDIUM → SMALL → ELEVATOR"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="UNLOCKED CROSS-ROLLER RING"
                      value="−75% TORQUE"
                      sublabel="PHYSICS SWINGS THE BOOM HARMLESSLY DOWNWIND"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02_stepdown_recap_sim",
                startFrame: 396,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="RECURSIVE ROOFTOP DISASSEMBLY"
                    headline="BIG → MEDIUM → SMALL → ELEVATOR"
                    drawingNumber="BPE-43-51"
                    tone="cyanotype"
                  >
                    <KangarooRoofDisassemblySim mode="derrick_stepdown" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Human-Scale Payoff — Every Glass Skyline Grew Its Own Legs & Vanished */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 450}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_4part_system_versus",
                startFrame: 0,
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="COMPLETE 4-STAGE ARCHITECTURE"
                    headline="THE 4-PART SELF-CLIMBING SYSTEM"
                    drawingNumber="BPE-43-52"
                    tone="cyanotype"
                    rightRevealStartFrame={4}
                    cutoutSrc="media/ep43/cutout_climbing_collar.png"
                    leftCard={{
                      eyebrow: "CLIMBING UP PAST 200 m",
                      title: "20\u00A0t PRE-LOAD + 300\u00A0bar RAM",
                      statBadge: "3.5\u00A0m / STEP",
                      accent: "brass",
                      body: "Rear ballast halves mast stress while a 20 cm piston lifts 80 tons unbolted so fresh lattice slides straight into the spine.",
                    }}
                    rightCard={{
                      eyebrow: "SURVIVING & EXITING 300 m",
                      title: "FREE-SLEW RING + 15\u00A0t DERRICK",
                      statBadge: "−75% · EXIT",
                      accent: "brass",
                      body: "Unlocked bearings weathervane storms while recursive shrinking cranes dismantle the giant into freight-elevator loads.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_b03_golden_skyline_reuse",
                startFrame: 156,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_21.mp4"
                    imageSrc="media/ep43/broll_21_poster.jpg"
                    fieldStamp="EVERY MODERN SUPERTALL SKYLINE · HOISTED BY MACHINES THAT GREW THEIR OWN LEGS"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="PAST 100 m STREET-CRANE LIMIT"
                      value={"300+\u00A0m CITIES"}
                      sublabel="GREW THEIR OWN LEGS — THEN VANISHED DOWN THE HALLWAY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03_skyline_payoff_card",
                startFrame: 294,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY MODERN CITIES REACH THE CLOUDS"
                    headline="MACHINES THAT GREW THEIR OWN LEGS"
                    drawingNumber="BPE-43-53"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_mast_section.png")}
                        style={{ width: 320, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="BEYOND STREET-CRANE CEILINGS"
                        title={"100\u00A0m STREET RIG → 300+\u00A0m TOWERS"}
                        statBadge="4 SYSTEMS"
                        accent="brass"
                        width={580}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Balanced levers, hydraulic climbing sleeves, free-slew bearings, and shrinking rooftop derricks make every modern supertall city possible.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Curiosity Bridge — Finished 300 m Glass Tower vs 150 km/h Storm Gusts */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 296}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_storm_tower_reuse",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_15.mp4"
                    imageSrc="media/ep43/broll_15_poster.jpg"
                    fieldStamp="CRANE GONE · FINISHED 300 m GLASS TOWER LEFT ALONE IN 150 km/h STORM GUSTS"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE NEXT STRUCTURAL PROBLEM"
                      value={"150\u00A0km/h"}
                      sublabel="PENTHOUSE FLOORS SWAY METERS SIDEWAYS IN GALES"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b04_tower_wind_versus",
                startFrame: 138,
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHEN THE CRANE LEAVES THE ROOF"
                    headline={"CRANE EXITS: 300\u00A0m TOWER FACES WIND"}
                    drawingNumber="BPE-43-54"
                    tone="obsidian-lab"
                    rightRevealStartFrame={4}
                    cutoutSrc="media/ep43/cutout_counterjib_ballast.png"
                    leftCard={{
                      eyebrow: "TOWER CRANE SURVIVAL (EP43)",
                      title: "FREE-SLEW SPINS WITH THE WIND",
                      statBadge: "−75% TORQUE",
                      accent: "brass",
                      body: "A crane can unlock its 2 m cross-roller ring and pivot like a weathervane whenever storm gusts hit 150 km/h.",
                    }}
                    rightCard={{
                      eyebrow: "FINISHED 300 m SKYSCRAPER (NEXT)",
                      title: "800-TON TUNED PENDULUM AT ROOF",
                      statBadge: "800\u00A0t DAMPER",
                      accent: "crimson",
                      body: "A skyscraper cannot spin downwind — so engineers hang an 800-ton steel pendulum near the top to swing opposite every gust.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* PART 04B: 10s End-Screen Curiosity Bridge — 800-Ton Tuned Steel Pendulum */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 335}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_pendulum_flap_card",
                startFrame: 0,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="150 km/h PENTHOUSE MOTION CONTROL"
                    headline="800-TON TUNED PENDULUM NEAR THE ROOF"
                    drawingNumber="BPE-43-55"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_slewing_ring.png")}
                        style={{ width: 390, height: 260, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="ROOFTOP STEEL MASS"
                        fromValue={"080\u00A0t"}
                        toValue={"800\u00A0t"}
                        flipFrame={2}
                        accent="crimson"
                        width={410}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="10× HEAVIER THAN THE CRANE"
                        title="STOPPING METER-WIDE TOWER SWAY"
                        statBadge="WATCH NEXT"
                        accent="crimson"
                        width={440}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Left unchecked, 150 km/h gusts sway glass supertalls meters sideways — so engineers suspend an 800-ton pendulum at the roof.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_midtown_towers_reuse",
                startFrame: 112,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_16.mp4"
                    imageSrc="media/ep43/broll_16_poster.jpg"
                    fieldStamp="UP NEXT · HOW AN 800 t TUNED PENDULUM STEADIES 300 m SKYSCRAPERS IN STORMS"
                    loopVideo={false}
                    startFromSec={1.0}
                  />
                ),
              },
              {
                id: "ch06_b04_end_screen_hold",
                startFrame: 224,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CONTINUE THE STRUCTURAL SERIES"
                    headline="SWINGING OPPOSITE EVERY HURRICANE GUST"
                    drawingNumber="BPE-43-56"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_hook_block.png")}
                        style={{ width: 320, height: 340, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="BLUEPRINT EARTH · EP43 COMPLETE"
                        title="800-TON ROOFTOP PENDULUM PHYSICS"
                        statBadge="EP43 → NEXT"
                        accent="brass"
                        width={580}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        From unbolted 80-ton climbing cranes to 800-ton tuned steel pendulums — pure counterweight physics conquering 300-meter skies.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
