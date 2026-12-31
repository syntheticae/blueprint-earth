import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  BlueprintUnfoldStage,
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
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintMarkerAnnotate, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp33Chapter } from "./ep33Data";
import { StepPotentialPylonCad3D } from "./Ep33Cad3D";
import { FaultReturnCircuitSim } from "./Ep33Sims";

const TRANS = 16;

export const Ep33Chapter01: React.FC = () => {
  const ch = getEp33Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 5+3+3+3+3+3 = 20 shots (>= 8 cuts in 0-30s, all <= 6.2s)
  // Non-adjacent Ch01 clips: 01, 02, 03, 04, 05, 06, 16 (zero overlap with Ch02)
  const g0 = buildShotGrid(seqDur[0], 5);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 2);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 3);
  const g5 = buildShotGrid(seqDur[5], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/blueprint_unfold.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: BlueprintUnfoldStage Cold Open (Rotated Archetype) — The Earth Sponge Myth */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b01_blueprint_unfold_open",
                startFrame: g0[0],
                render: () => (
                  <BlueprintUnfoldStage
                    videoSrc="media/ep33/broll_01_hv_tower_sky.mp4"
                    imageSrc="media/ep33/broll_01_hv_tower_sky_poster.jpg"
                    lightingMode="daylight"
                    code="IEEE STD 80 // 500 kV EARTH FAULT"
                    headline="500,000 VOLTS NEVER VANISH IN DIRT"
                    subline="100 Ω·m WET CLAY • 6 BILLION× WORSE THAN COPPER"
                    schematicPath="M 960 520 L 1220 520 L 1280 260 L 1360 260 L 1420 520 L 1680 520"
                    schematicPaths={[
                      "M 960 520 L 1680 520",
                      "M 1240 520 L 1300 220 L 1340 220 L 1400 520 M 1265 390 L 1375 390 M 1280 300 L 1360 300",
                      "M 1180 520 A 140 120 0 0 0 1460 520 M 1080 520 A 240 200 0 0 0 1560 520",
                    ]}
                  />
                ),
              },
              {
                id: "ch01_b01_tower_grass_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_02_tower_legs_grass.mp4"
                    imageSrc="media/ep33/broll_02_tower_legs_grass_poster.jpg"
                    fieldStamp="500 kV TRANSMISSION CORRIDOR · WET PASTURE SOIL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE DEADLY MYTH"
                      value="NOT A SPONGE"
                      sublabel="WET SOIL REFUSES TO ABSORB FAULT CURRENT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_sponge_debunk_vs",
                startFrame: g0[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="GROUNDING REALITY CHECK"
                    headline="POPULAR MYTH vs CIRCUIT PHYSICS"
                    drawingNumber="BPE-33-01"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep33/cutout_insulator.png"
                    leftCard={{
                      eyebrow: "WHAT MOST PEOPLE IMAGINE",
                      title: "INFINITE EARTH SPONGE",
                      statBadge: "DEBUNKED",
                      debunked: true,
                      accent: "crimson",
                      body: "Assumes soil magically swallows stray charge and erases 500,000 volts on contact.",
                    }}
                    rightCard={{
                      eyebrow: "WHAT MAXWELL & OHM DEMAND",
                      title: "CLOSED RETURN LOOP",
                      statBadge: "100 Ω·m RESISTOR",
                      accent: "brass",
                      body: "Every amp must fight back through resistant dirt to its substation transformer neutral.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_b01_cad_funnel_tease",
                startFrame: g0[3],
                render: () => <StepPotentialPylonCad3D />,
              },
              {
                id: "ch01_b01_substation_yard_plate",
                startFrame: g0[4],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep33/plate_01_substation_yard.jpg"
                    fieldStamp="500 kV SUBSTATION · WHERE EVERY FAULT AMP RETURNS"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="TRANSFORMER NEUTRAL"
                      sublabel="EVERY AMP FIGHTS BACK HERE"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep33/cutout_insulator.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: Closed Loop Back to Transformer Neutral */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b02_wet_mud_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_03_wet_mud_puddle.mp4"
                    imageSrc="media/ep33/broll_03_wet_mud_puddle_poster.jpg"
                    fieldStamp="RAIN-SOAKED CLAY · CLOSED LOOP RETURN MEDIUM"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CONSERVATION OF CHARGE"
                      value="CLOSED LOOP"
                      sublabel="ELECTRONS MUST RETURN TO THEIR SOURCE NEUTRAL"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b02_return_circuit_sim",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="KIRCHHOFF RETURN PATH"
                    headline="CURRENT HUNTS ITS TRANSFORMER NEUTRAL"
                    drawingNumber="BPE-33-02"
                  >
                    <FaultReturnCircuitSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b02_splitflap_loop",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO DISAPPEARING CHARGE"
                    headline="EVERY AMP CLOSES A COMPLETE LOOP"
                    drawingNumber="BPE-33-02B"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_insulator.png")}
                        style={{ width: 280, height: 420, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 780 }}>
                        <BlueprintSplitFlap
                          label="GROUNDED TRANSFORMER RETURN"
                          fromValue="500 kV"
                          toValue="CLOSED LOOP"
                          accent="brass"
                          flipFrame={8}
                          width={780}
                          fontSize={60}
                        />
                        <BlueprintSpecCard
                          eyebrow="KIRCHHOFF'S CURRENT LAW"
                          title="EARTH IS A RESISTOR"
                          statBadge="100 Ω·m CLAY"
                          accent="brass"
                          width={780}
                          staggerFrames={0}
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.44, color: V10_COLORS.line }}>
                            Phase wire → wet clay → subsurface return → transformer star neutral. No electron ever vanishes into soil.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 03: Wet Dirt as a Reluctant High-Resistance Return Wire */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b03_damp_soil_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_04_damp_soil_grass.mp4"
                    imageSrc="media/ep33/broll_04_damp_soil_grass_poster.jpg"
                    fieldStamp="PASTURE CLAY · HIGH-RESISTANCE RETURN WIRE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SOIL RESISTIVITY (ρ)"
                      value="100 Ω·m"
                      sublabel="MOIST CLAY STILL FIGHTS FLOWING CURRENT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b03_spec_card_insulator",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CONDUCTOR vs DIRT"
                    headline="SOIL BECOMES A RELUCTANT RETURN WIRE"
                    drawingNumber="BPE-33-03"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_copper_weld.png")}
                        style={{ width: 420, height: 360, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ position: "relative", width: 640 }}>
                        <BlueprintSpecCard
                          eyebrow="OHM'S LAW IN EARTH"
                          title="DIRT IS A RESISTOR"
                          statBadge="6,000,000,000× WORSE"
                          accent="crimson"
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, lineHeight: 1.48, color: V10_COLORS.line }}>
                            Solid copper carries current 6 billion times more easily than damp 100 Ω·m clay. Forcing thousands of fault amps through earth creates massive voltage drops.
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", top: 6, right: 10, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="underline" width={160} height={24} color={V10_COLORS.brass} startFrame={8} />
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Resistivity Clash — Copper vs Damp Clay vs Dry Rock */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b04_golden_lines_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_05_hv_lines_golden.mp4"
                    imageSrc="media/ep33/broll_05_hv_lines_golden_poster.jpg"
                    fieldStamp="500 kV BULK TRANSMISSION · HIGH-CURRENT PHASE FAULT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RESISTIVITY SCALE"
                      value="100 → 3,000 Ω·m"
                      sublabel="SOIL MATERIAL DICTATES VOLTAGE STEEPNESS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b04_resistivity_barchart",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ELECTRICAL RESISTIVITY BY GROUND TYPE"
                    headline="CRUSHED GRANITE IS 30× HARDER THAN CLAY"
                    drawingNumber="BPE-33-05"
                  >
                    <BlueprintBarChart
                      title="TYPICAL EARTH & SURFACE RESISTIVITY (Ω·m, IEEE STD 80)"
                      width={1480}
                      height={540}
                      rows={[
                        { label: "DAMP CLAY / LOAM SOIL", value: 100, displayValue: "100 Ω·m", tone: "crimson" },
                        { label: "DRY SANDY SOIL", value: 1000, displayValue: "1,000 Ω·m", tone: "cyan" },
                        { label: "WASHED CRUSHED GRANITE", value: 3000, displayValue: "3,000 Ω·m", tone: "brass" },
                      ]}
                      maxValue={3400}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b04_return_sim_closeup",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="JOULE HEATING: P = I² · R"
                    headline="STUBBORN DIRT DUMPS KILOWATTS INTO HEAT"
                    drawingNumber="BPE-33-06"
                  >
                    <FaultReturnCircuitSim />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Fulgurite Glass Tubes at 1,800 °C */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b05_cracked_clay_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_16_cracked_dry_clay.mp4"
                    imageSrc="media/ep33/broll_16_cracked_dry_clay_poster.jpg"
                    fieldStamp="CONTACT RESISTANCE HEATING · QUARTZ MELTS ABOVE 1,800°C"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FULGURITE FORMATION"
                      value="1,800°C"
                      sublabel="SAND FUSES INTO HOLLOW GLASS TUBES"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b05_fulgurite_splitflap",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EXTREME CONTACT HEATING"
                    headline="WATER FLASHES TO STEAM · SAND TO GLASS"
                    drawingNumber="BPE-33-07"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_copper_weld.png")}
                        style={{ width: 420, height: 350, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 780 }}>
                        <BlueprintSplitFlap
                          label="QUARTZ SAND FUSION TEMPERATURE"
                          fromValue="100°C"
                          toValue="1,800°C"
                          accent="crimson"
                          flipFrame={10}
                          width={780}
                          fontSize={62}
                        />
                        <BlueprintSpecCard
                          eyebrow="JOULE HEATING: P = I² · R"
                          title="FULGURITE GLASS ROOT"
                          statBadge="HOLLOW SILICA TUBE"
                          accent="crimson"
                          width={780}
                          staggerFrames={0}
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.44, color: V10_COLORS.line }}>
                            Groundwater flashes violently to steam while quartz sand melts past 1,800°C into hollow glass fulgurite branches tracing the fault entry point.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b05_cad_crater",
                startFrame: g4[2],
                render: () => <StepPotentialPylonCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 06: Bridge — Invisible Voltage Cliff Across Flat Grass */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b06_pylon_sky_broll",
                startFrame: g5[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_06_pylon_blue_sky.mp4"
                    imageSrc="media/ep33/broll_06_pylon_blue_sky_poster.jpg"
                    fieldStamp="SURFACE VOLTAGE GRADIENT · FLAT GRASS HIDES A LETHAL CLIFF"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE HIDDEN TRAP"
                      value="THOUSANDS OF V/m"
                      sublabel="EVERY METER OUTWARD DROPS STEEP VOLTAGE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b06_bridge_card",
                startFrame: g5[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT: THE RADIAL FUNNEL"
                    headline="THE CRATER ISN'T WHAT STOPS YOUR HEART"
                    drawingNumber="BPE-33-08"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%", height: "100%", padding: "0 52px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_granite_boot.png")}
                        style={{ width: 410, height: 360, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ width: 640 }}>
                        <BlueprintSpecCard
                          eyebrow="INVISIBLE PASTURE GRADIENT"
                          title="STEP POTENTIAL TRAP"
                          statBadge="6,000 V PER STRIDE"
                          accent="crimson"
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, lineHeight: 1.48, color: V10_COLORS.line }}>
                            Because wet dirt fights flowing current so fiercely, surface voltage drops thousands of volts across a single ordinary walking step.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b06_funnel_cad_out",
                startFrame: g5[2],
                render: () => <StepPotentialPylonCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
