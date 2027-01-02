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
  BlueprintBarChart,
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
import { buildShotGrid, getEp42Chapter } from "./ep42Data";
import { AirBubblerHeelingHullCad3D } from "./Ep42Cad3D";
import { AirBubblerFrictionSim } from "./Ep42Sims";
import { EP42_SPECIMEN_STAGES, renderEp42SpecimenSvg } from "./Ep42Specimen";

const TRANS = 16;

export const Ep42Chapter04: React.FC = () => {
  const ch = getEp42Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+5+4+4+3 = 20 shots (all holds < 5.5s)
  // 7 live B-roll clips: 3 fresh (13, 20, 21) + 4 2nd-use from Ch02 w/ startFromSec=1.2 (09, 11, 12, 14)
  // ZERO overlap with Ch03 or Ch05!
  const g0 = buildShotGrid(seqDur[0] ?? 630, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 802, 5);
  const g2 = buildShotGrid(seqDur[2] ?? 588, 4);
  const g3 = buildShotGrid(seqDur[3] ?? 531, 4);
  const g4 = buildShotGrid(seqDur[4] ?? 351, 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 630) + (seqDur[1] ?? 802) + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 630) + (seqDur[1] ?? 802) + (seqDur[2] ?? 588) + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: The Biggest Energy Thief Is Hull Friction (μ=0.06 Bare Ice vs Wet Snow) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 630}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_snowstorm_reuse",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_14.mp4"
                    imageSrc="media/ep42/broll_14_poster.jpg"
                    fieldStamp="60 MW NUCLEAR ARKTIKA CLASS · FRICTION BEATS BREAKING AS TOP LOAD"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE BIGGEST ENERGY THIEF"
                      value="HULL FRICTION"
                      sublabel="BARE WET ICE μ = 0.06 · DAMP SPRING SNOW GRABS HARD"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_specimen_s2",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-42"
                    specimenName="POLAR ICEBREAKER ARCHITECTURE"
                    stages={EP42_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.32}
                    renderSpecimenSvg={renderEp42SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_b01_snow_brake_sim",
                startFrame: g0[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WET SPRING SNOW BRAKE"
                    headline="DAMP SLUSH ACTS LIKE SANDPAPER ON STEEL"
                    drawingNumber="BPE-42-30"
                    tone="obsidian-lab"
                  >
                    <AirBubblerFrictionSim mode="snow_brake" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b01_blowing_snow_reuse",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_11.mp4"
                    imageSrc="media/ep42/broll_11_poster.jpg"
                    fieldStamp="0.5 m SNOW BLANKET · FRICTION JUMPS 4x ABOVE BARE ICE"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 70% Snow Drag + Ice Abrasion 100 -> 225 μm Hull Roughness (+4% Power) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 802}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02_resistance_bar_chart",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TOTAL ICEBREAKING RESISTANCE BREAKDOWN"
                    headline="SNOW FRICTION EATS 70% OF ENGINE POWER"
                    drawingNumber="BPE-42-31"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, width: "100%" }}>
                      <BlueprintBarChart
                        title="POWER LOSS SHARE IN 0.5 m SNOW-COVERED ICE (%)"
                        subtitle="μ JUMPS FROM 0.06 (BARE ICE) PAST 0.25 (DAMP SPRING SNOW)"
                        maxValue={80}
                        width={850}
                        height={440}
                        rows={[
                          { label: "WET SNOW & HULL FRICTION DRAG", value: 70, displayValue: "70%", tone: "crimson" },
                          { label: "FLEXURAL ICE BREAKING & CLEARING", value: 30, displayValue: "30%", tone: "cyan" },
                        ]}
                      />
                      <Img
                        src={staticFile("media/ep42/cutout_heeling_bubbler.png")}
                        style={{ width: 350, height: 290, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02_steel_sparks_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_20.mp4"
                    imageSrc="media/ep42/broll_20_poster.jpg"
                    fieldStamp="WINTER ICE ABRASION · STANDARD MARINE PAINT STRIPPED TO BARE STEEL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ONE ARCTIC WINTER OF ABRASION"
                      value="100 -> 225 μm"
                      sublabel="CORRODED STEEL BURNS +4% EXTRA SHAFT POWER"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02_roughness_flap",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SURFACE CORROSION PENALTY"
                    headline="ICE SANDBLASTS HULL ROUGHNESS MORE THAN 2x"
                    drawingNumber="BPE-42-32"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 360, height: 280, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="HULL ROUGHNESS (μm)"
                        fromValue="100 μm"
                        toValue="225 μm"
                        flipFrame={2}
                        accent="crimson"
                        width={430}
                        fontSize={62}
                      />
                      <BlueprintSpecCard
                        eyebrow="PITTED BARE PLATE"
                        title="+4% CONTINUOUS FUEL PENALTY"
                        statBadge="1 WINTER"
                        accent="crimson"
                        debunked
                        width={440}
                        revealStartFrame={3}
                      >
                        Ice crystals scour standard paint off the ice belt, leaving pitted steel that drags through slush all season.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02_glacier_reuse",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_09.mp4"
                    imageSrc="media/ep42/broll_09_poster.jpg"
                    fieldStamp="CRYSTAL GRIT ABRASION · ORDINARY COATINGS CANNOT SURVIVE"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
              {
                id: "ch04_b02_snow_brake_encore",
                startFrame: g1[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HOLDING SPEED COSTS +4% EXTRA POWER"
                    headline="CORRODED STEEL DRAGS THROUGH SPRING SLUSH"
                    drawingNumber="BPE-42-32B"
                    tone="obsidian-lab"
                  >
                    <AirBubblerFrictionSim mode="snow_brake" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Layer 1 — 500 μm Solvent-Free Inerta 160 Epoxy (-50 °C, 7-10% Fuel Saved) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 588}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_inerta_versus",
                startFrame: g2[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="DEFENSE LAYER 1 · SURFACE CHEMISTRY"
                    headline="ORDINARY MARINE PAINT vs 500 μm INERTA 160"
                    drawingNumber="BPE-42-33"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep42/cutout_heeling_bubbler.png"
                    leftCard={{
                      eyebrow: "STANDARD ANTI-FOULING COAT",
                      title: "STRIPPED RAW IN ONE SEASON",
                      statBadge: "225 μm PITS",
                      accent: "crimson",
                      debunked: true,
                      body: "Flakes off under multi-year ice impact, triggering rapid steel corrosion and heavy hydrodynamic drag.",
                    }}
                    rightCard={{
                      eyebrow: "SOLVENT-FREE INERTA 160 EPOXY",
                      title: "GLASS-SMOOTH DOWN TO -50 °C",
                      statBadge: "-10% FUEL",
                      accent: "brass",
                      body: "Sprayed 500 μm thick across the underwater ice belt, resisting gouging and cutting Baltic fuel burn 7–10%.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_b03_slush_reuse",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_12.mp4"
                    imageSrc="media/ep42/broll_12_poster.jpg"
                    fieldStamp="AKZONOBEL INTERSHIELD 163 / INERTA 160 · 500 μm ICE-BELT SHIELD"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="LOW-FRICTION EPOXY ARMOR"
                      value="500 μm"
                      sublabel="HOLDS TO -50 °C · SAVES 7–10% ANNUAL FUEL"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b03_bubbler_cad",
                startFrame: g2[2],
                render: () => <AirBubblerHeelingHullCad3D />,
              },
              {
                id: "ch04_b03_polar_horizon_broll",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_21.mp4"
                    imageSrc="media/ep42/broll_21_poster.jpg"
                    fieldStamp="BALTIC & ARCTIC FLEET · GLASS-SMOOTH HULL PRESERVED FOR YEARS"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Layer 2 — Wartsila 6 m Underwater Air-Bubbler Curtain (-50% Friction) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 480}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_air_bubbles_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_13.mp4"
                    imageSrc="media/ep42/broll_13_poster.jpg"
                    fieldStamp="WARTSILA AIR-BUBBLER SYSTEM · NOZZLES 6 m BELOW WATERLINE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="UNDERWATER AIR CURTAIN"
                      value="-50% DRAG"
                      sublabel="RISING PLUMES FLOOD STICKY SNOW INTO SLICK SLUSH"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_bubbler_plume_sim",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FINNISH PNEUMATIC LUBRICATION"
                    headline="AIR PLUMES PULL WARM SEAWATER UPWARD"
                    drawingNumber="BPE-42-34"
                    tone="obsidian-lab"
                  >
                    <AirBubblerFrictionSim mode="bubbler_plume" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b04_bubbler_cad_b",
                startFrame: g3[2],
                render: () => <AirBubblerHeelingHullCad3D />,
              },
              {
                id: "ch04_b04_friction_flap",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LUBRICATING THE ICE BELT"
                    headline="AIR + WATER CURTAIN HALVES HULL FRICTION"
                    drawingNumber="BPE-42-35"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_heeling_bubbler.png")}
                        style={{ width: 390, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="SNOW FRICTION DROP"
                        fromValue="μ 0.25"
                        toValue="μ 0.12"
                        flipFrame={2}
                        accent="brass"
                        width={430}
                        fontSize={62}
                      />
                      <BlueprintSpecCard
                        eyebrow="6 m SUBMERGED PORTS"
                        title="WARMER WATER FLUSHES BOTH CHEEKS"
                        statBadge="≈ 50% CUT"
                        accent="brass"
                        width={440}
                        revealStartFrame={3}
                      >
                        Pressurized air jets entrain seawater from below the ice sheet, turning sticky snow into a slick water film.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Open Loop — Open-Ocean Spoon Bow Slamming Penalty */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 351}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b05_open_ocean_card",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE OPEN-OCEAN PENALTY"
                    headline="SPOON BOWS SLAM HARD IN OPEN SWELLS"
                    drawingNumber="BPE-42-36"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_spoon_bow.png")}
                        style={{ width: 390, height: 300, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="9 MONTHS OF ICE-FREE SEAS"
                        title="BRUTAL WAVE SLAM & EXTRA FUEL BURN"
                        statBadge="2 WORLDS"
                        accent="crimson"
                        width={580}
                        revealStartFrame={2}
                      >
                        A flat 20° icebreaker belly is ideal on pack ice — yet in open ocean swells it pounds like a belly-flop and wastes fuel.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_plate_bridge",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep42/plate_01_arctic_icebreaker.jpg"
                    fieldStamp="NEXT · HOW MODERN ARCTIC CARGO SHIPS BEAT BOTH WORLDS"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep42/cutout_azipod_thruster.png"
                      label="DOUBLE-ACTING"
                      sublabel="STERN-FIRST ICEBREAKING"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b05_next_loop_card",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · THE 1990s FINNISH REVERSAL"
                    headline="WHY ARCTIC TANKERS DRIVE BACKWARDS"
                    drawingNumber="BPE-42-37"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_azipod_thruster.png")}
                        style={{ width: 340, height: 340, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="DOUBLE-ACTING ARCHITECTURE"
                        title="SLEEK BOW FORWARD · ICEBREAKER STERN BACKWARDS"
                        statBadge="180° SPIN"
                        accent="brass"
                        width={580}
                        revealStartFrame={2}
                      >
                        Keep a fast wave-slicing bow up front — then sculpt the rear stern like an icebreaker with steerable electric Azipods.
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
