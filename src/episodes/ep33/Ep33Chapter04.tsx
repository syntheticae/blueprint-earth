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
  V10_FONTS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp33Chapter } from "./ep33Data";
import { CopperGridGraniteSim } from "./Ep33Sims";
import { EP33_SPECIMEN_STAGES, renderEp33SpecimenSvg } from "./Ep33Specimen";

const TRANS = 16;

export const Ep33Chapter04: React.FC = () => {
  const ch = getEp33Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  // Split Beat 02 (~28.4s) into 2 sequences -> 5 sequences = 4 transitions!
  const b1A = Math.round((seqDur[1] + TRANS) / 2);
  const b1B = seqDur[1] + TRANS - b1A;
  const splitSeqs = [seqDur[0], b1A, b1B, seqDur[2], seqDur[3]];
  const transitionTriggers = computeTransitionTriggerFrames(splitSeqs, TRANS);

  // 5 sequences -> 4+3+3+5+4 = 19 shots (ALL <= 5.4s <= 6.2s; SpecimenSpine stage 2)
  // Non-adjacent Ch04 clips: 02(s), 03(s), 13, 14, 15, 16(s) (ZERO overlap with Ch03 or Ch05!)
  const g0 = buildShotGrid(splitSeqs[0], 4);
  const g1a = buildShotGrid(splitSeqs[1], 3);
  const g1b = buildShotGrid(splitSeqs[2], 3);
  const g2 = buildShotGrid(splitSeqs[3], 5);
  const g3 = buildShotGrid(splitSeqs[4], 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: splitSeqs[0] + g1a[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: splitSeqs[0] + splitSeqs[1] + splitSeqs[2] + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* SEQ 01 (Beat 01): Gravel Paradox — Debunking the "Weed Control" Myth */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_gravel_conveyor_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_13_gravel_conveyor.mp4"
                    imageSrc="media/ep33/broll_13_gravel_conveyor_poster.jpg"
                    fieldStamp="WASHED ANGULAR GRANITE · NOT FOR WEED CONTROL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE GRAVEL SECRET"
                      value="15 cm LAYER"
                      sublabel="HIGH-RESISTIVITY INSULATION UNDER EVERY BOOT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_wet_mud_stagger",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_03_wet_mud_puddle.mp4"
                    imageSrc="media/ep33/broll_03_wet_mud_puddle_poster.jpg"
                    fieldStamp="WET CLAY BELOW · 100 Ω·m VS 3,000 Ω·m WASHED STONE"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollStickerCallout
                      label="WASHED STONE"
                      sublabel="30× HIGHER RESISTIVITY THAN MUD"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                      stickerSrc="media/ep33/cutout_granite_boot.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_weeds_vs_insulation",
                startFrame: g0[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="SUBSTATION SURFACE LAYER"
                    headline="WEED CONTROL vs IEEE STD 80 ARMOR"
                    drawingNumber="BPE-33-24"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep33/cutout_granite_boot.png"
                    leftCard={{
                      eyebrow: "CASUAL ASSUMPTION",
                      title: "JUST FOR WEEDS",
                      statBadge: "MYTH",
                      debunked: true,
                      accent: "crimson",
                      body: "Drivers assume yards dump cheap gravel merely to block grass and mud around fences.",
                    }}
                    rightCard={{
                      eyebrow: "IEEE STD 80 MANDATE",
                      title: "3,000 Ω·m INSULATOR",
                      statBadge: "+13,000 Ω BOOTS",
                      accent: "brass",
                      body: "Angular washed granite drains rainwater instantly through air gaps, isolating worker boots.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_b01_yard_plate",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep33/plate_01_substation_yard.jpg"
                    fieldStamp="CLEAN CRUSHED GRANITE BED · 500 kV SWITCHYARD FLOOR"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SURFACE RESISTIVITY"
                      value="3,000 Ω·m"
                      sublabel="30× MORE RESISTIVE THAN 100 Ω·m CLAY BELOW"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* SEQ 02 (Beat 02A): IEEE Std 80 Washed Granite Drainage */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02a_gravel_crusher_broll",
                startFrame: g1a[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_14_gravel_crusher.mp4"
                    imageSrc="media/ep33/broll_14_gravel_crusher_poster.jpg"
                    fieldStamp="CLEAN ANGULAR QUARRY STONE · ZERO CLAY FINES PERMITTED"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NO SILT ALLOWED"
                      value="AIR POCKETS"
                      sublabel="BLOWN MUD FORCES ROCK REPLACEMENT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02a_ieee80_primary_source",
                startFrame: g1a[1],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="IEEE STD 80 SUBSTATION GROUNDING GUIDE"
                    dateLabel="SURFACE LAYER DERATING SPEC"
                    headline="15 cm WASHED CRUSHED GRANITE SHIELD"
                    quoteLines={[
                      "A thin 10 to 15 cm layer of clean crushed rock (3,000 Ω·m wet) drains water rapidly",
                      "and raises contact resistance between worker footwear and soil by an order of magnitude.",
                    ]}
                    highlightPhrase="3,000 Ω·m wet"
                    citation="IEEE Std 80-2013 §7.4 — High-Resistivity Surface Layer Factor (Cs)"
                  />
                ),
              },
              {
                id: "ch04_b02a_wet_gravel_broll",
                startFrame: g1a[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_15_wet_gravel_close.mp4"
                    imageSrc="media/ep33/broll_15_wet_gravel_close_poster.jpg"
                    fieldStamp="ANGULAR INTERLOCKING STONES · RAIN DRAINS THROUGH VOIDS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WET VS DRAINED"
                      value="30× JUMP"
                      sublabel="100 Ω·m CLAY BELOW · 3,000 Ω·m GRANITE ABOVE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* SEQ 03 (Beat 02B): Specimen Stage 2 & Contact Resistance Chart */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02b_specimen_s2",
                startFrame: g1b[0],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-33"
                    specimenName="500 kV GROUNDING STACK"
                    stages={EP33_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.32}
                    renderSpecimenSvg={renderEp33SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_b02b_granite_barchart",
                startFrame: g1b[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BOOT CONTACT RESISTANCE MULTIPLIER"
                    headline="15 cm GRANITE ADDS 13,000 Ω IN SERIES"
                    drawingNumber="BPE-33-25"
                  >
                    <BlueprintBarChart
                      title="TOTAL FOOT-TO-FOOT STEP CIRCUIT RESISTANCE (kΩ)"
                      width={1480}
                      height={540}
                      rows={[
                        { label: "BARE FEET ON WET CLAY (100 Ω·m)", value: 1.0, displayValue: "1.0 kΩ", tone: "crimson" },
                        { label: "BOOTS ON COMPACTED DIRT", value: 3.2, displayValue: "3.2 kΩ", tone: "cyan" },
                        { label: "15 cm WASHED GRANITE + BODY", value: 14.0, displayValue: "14.0 kΩ (14×)", tone: "brass" },
                      ]}
                      maxValue={16}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02b_cracked_clay_stagger",
                startFrame: g1b[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_16_cracked_dry_clay.mp4"
                    imageSrc="media/ep33/broll_16_cracked_dry_clay_poster.jpg"
                    fieldStamp="BLOWN SILT & CLAY FINES RUIN DRAINAGE · CLEAN STONE MANDATED"
                    loopVideo={false}
                    startFromSec={1.4}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* SEQ 04 (Beat 03): Series Resistor Math — 1,000 Ω -> 14,000 Ω (5 shots -> 5.4s <= 6.2s!) */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_series_splitflap",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SERIES RESISTANCE JUMP"
                    headline="PLAIN STONE MULTIPLIES SURVIVAL BY 14×"
                    drawingNumber="BPE-33-27"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_granite_boot.png")}
                        style={{ width: 410, height: 360, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 780 }}>
                        <BlueprintSplitFlap
                          label="TOTAL STEP CIRCUIT RESISTANCE"
                          fromValue="1,000 Ω"
                          toValue="14,000 Ω"
                          accent="brass"
                          flipFrame={10}
                          width={780}
                          fontSize={62}
                        />
                        <BlueprintSpecCard
                          eyebrow="IEEE STD 80 SURFACE LAYER"
                          title="SERIES BOOT INSULATION"
                          statBadge="+13,000 Ω ROCK"
                          accent="brass"
                          width={780}
                          staggerFrames={0}
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, lineHeight: 1.44, color: V10_COLORS.line }}>
                            1,000 Ω human body wired in series with 13,000 Ω washed granite footing absorbs 93% of step voltage right below your soles.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b03_granite_series_sim",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PROTECTIVE SERIES RESISTOR"
                    headline="13,000 Ω ROCK + 1,000 Ω BODY = 14 kΩ"
                    drawingNumber="BPE-33-26"
                  >
                    <CopperGridGraniteSim mode="granite" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b03_boot_cutout_spec",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY ROCK BEATS CONCRETE"
                    headline="AIR GAPS INSULATE BOOTS EVEN IN RAIN"
                    drawingNumber="BPE-33-28"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, width: "100%", height: "100%", padding: "0 48px" }}>
                      <Img
                        src={staticFile("media/ep33/cutout_granite_boot.png")}
                        style={{ width: 420, height: 360, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.52))" }}
                      />
                      <div style={{ width: 640 }}>
                        <BlueprintSpecCard
                          eyebrow="CONTACT POINT PHYSICS"
                          title="POINT-TO-POINT ROCK"
                          statBadge="3,000 Ω·m WET"
                          accent="brass"
                        >
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, lineHeight: 1.48, color: V10_COLORS.line }}>
                            Smooth wet concrete forms an unbroken conductive water sheet. Angular 2–4 cm granite sheds water downward, leaving tiny high-resistance rock points under your tread.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b03_tower_grass_stagger",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep33/broll_02_tower_legs_grass.mp4"
                    imageSrc="media/ep33/broll_02_tower_legs_grass_poster.jpg"
                    fieldStamp="WET GRASS OUTSIDE FENCE · ZERO GRANITE INSULATION"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="STEP VOLTAGE BOOST"
                      value="14× SAFER"
                      sublabel="1,000 Ω BODY JUMPS TO 14,000 Ω SERIES LOOP"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b03_granite_sim_hold",
                startFrame: g2[4],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SERIES DIVIDER CIRCUIT"
                    headline="GRANITE ABSORBS 93% OF STEP VOLTAGE"
                    drawingNumber="BPE-33-28B"
                  >
                    <CopperGridGraniteSim mode="granite" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* SEQ 05 (Beat 04): Touch Potential Fence Edge Trap & 1 m Perimeter Copper Gradient Loop */}
        <TransitionSeries.Sequence durationInFrames={splitSeqs[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_touch_vs_loop",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="PERIMETER FENCE ENGINEERING"
                    headline="BARE FENCE EDGE vs 1 m COPPER LOOP"
                    drawingNumber="BPE-33-29"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep33/cutout_copper_weld.png"
                    leftCard={{
                      eyebrow: "FENCE BONDED ALONE",
                      title: "HAND AT 10 kV · FEET LOW",
                      statBadge: "TOUCH SHOCK",
                      debunked: true,
                      accent: "crimson",
                      body: "Touching a faulted fence while standing on outside wet grass drives lethal current right across your chest.",
                    }}
                    rightCard={{
                      eyebrow: "PERIMETER GRADIENT RING",
                      title: "COPPER LOOP 1 m OUT",
                      statBadge: "EQUALIZED EDGE",
                      accent: "brass",
                      body: "Burying an extra copper loop 1 m outside the chain-link fence lifts outside soil voltage to match your hand.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_b04_copper_plate",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep33/plate_02_copper_grid_trench.jpg"
                    fieldStamp="PERIMETER GRADIENT RING · ERASES LETHAL FENCE TOUCH VOLTAGE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TOUCH POTENTIAL FIX"
                      value="1 m OUTER LOOP"
                      sublabel="EXTENDS EQUIPOTENTIAL RAFT BEYOND FENCE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_specimen_s2_out",
                startFrame: g3[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-33"
                    specimenName="500 kV GROUNDING STACK"
                    stages={EP33_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.28}
                    renderSpecimenSvg={renderEp33SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
