import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { PrimarySourceProofCard } from "../../components/v9/PrimarySourceProofCard";
import {
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp26Short } from "./ep26Data";
import { HydrogenPassivationAnnealSim } from "./Ep26Sims";

const TRANS = 10;

const vBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.35,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep26Short1Vertical: React.FC = () => {
  const short = getEp26Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 3+5+5+4+3 = 20 shots (~1.8..3.08s each, strictly <= 3.6s, 0 adjacent vertical B-roll repeats!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 5);
  const g2 = buildShotGrid(seqDur[2], 5);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[0]), durationFrames: 30, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (hook): Nobody could power your dead LED crystal for 20 years until one beam woke it */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep26/broll_v01.mp4"
                    imageSrc="media/ep26/broll_v01_poster.jpg"
                    eyebrow="20-YEAR CRYSTAL DEADLOCK"
                    headline="THE HYDROGEN HANDCUFF"
                    forceLabel=""
                    targetX={500}
                    targetY={900}
                    counterFrom="10⁸ Ω·cm"
                    counterTo="2 Ω·cm"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={68} y={135} width={296} height={235} rx={12} fill="rgba(217,30,54,0.36)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={216} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
                          10⁸ Ω·cm
                        </text>
                        <text x={216} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          Mg-H LOCKED BRICK
                        </text>

                        <line x1={404} y1={115} x2={404} y2={392} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />

                        <rect x={442} y={135} width={296} height={235} rx={12} fill="rgba(20,86,166,0.82)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={590} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          ~2 Ω·cm
                        </text>
                        <text x={590} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          400°C N2 UNLOCKED
                        </text>

                        <text x={404} y={462} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={V10_COLORS.brass}>
                          1,000,000× RESISTANCE DROP
                        </text>
                        <text x={404} y={506} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">
                          ONE STRAY BEAM SOLVED A 20-YEAR WALL
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_led_pcb_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_v04.mp4"
                    imageSrc="media/ep26/broll_v04_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="MISSING HALF OF BLUE LED"
                      value="20 YEARS"
                      sublabel="p-TYPE GaN REFUSED EVERY VOLT"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={56}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_versus_v",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE INSULATOR PARADOX"
                    headline="PURE METAL DOPANT BUILT GLASS"
                    drawingNumber="S1-01"
                    tone="lit-drafting"
                    cutoutSrc="media/ep26/cutout_01_gan_wafer.png"
                    connectorLabel="VS"
                    vertical
                    leftCard={{
                      eyebrow: "n-TYPE GaN (Si)",
                      title: "EASY CONDUCTOR",
                      statBadge: "ELECTRONS",
                      accent: "brass",
                      body: "Silicon gave gallium nitride spare electrons right away.",
                    }}
                    rightCard={{
                      eyebrow: "p-TYPE GaN (Mg)",
                      title: "10⁸ Ω·cm BRICK",
                      statBadge: "DEAD ROCK",
                      accent: "crimson",
                      debunked: true,
                      body: "Adding magnesium mysteriously locked current at zero.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (mystery): Clear GaN Wafers Turned Into Useless Bricks When Magnesium Was Added */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_plate_mocvd_v",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep26/plate_01_mocvd_reactor.jpg"
                    fieldStamp="1,050°C QUARTZ MOCVD REACTOR"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_b2_mgh_locked_sim_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MAGNESIUM DOPING MYSTERY"
                    headline="WHY Mg-GaN BEHAVED LIKE GLASS"
                    drawingNumber="S1-02"
                    tone="deep-lab"
                    vertical
                  >
                    <HydrogenPassivationAnnealSim mode="mg_h_locked" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_wafer_broll_v",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_v01.mp4"
                    imageSrc="media/ep26/broll_v01_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="OHMMETER TEST"
                      value="ZERO AMPS"
                      sublabel="CURRENT REFUSED TO BUDGE AT ALL"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={56}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b2_splitflap_v",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ELECTRICAL DEADLOCK"
                    headline="10⁸ Ω·cm — ZERO FREE HOLES"
                    drawingNumber="S1-03"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="Mg ADDED"
                        toValue="10⁸ Ω·cm"
                        label="STUBBORN AS DRY WINDOW GLASS"
                        accent="crimson"
                        flipFrame={4}
                        flipDuration={18}
                        width={660}
                        fontSize={62}
                      />
                      <Img src={staticFile("media/ep26/cutout_01_gan_wafer.png")} style={{ width: 340, height: 246, objectFit: "contain" }} />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b2_compare_v",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WHY NO BLUE LED COULD WORK"
                    headline="NO p-TYPE MEANS NO DIODE"
                    drawingNumber="S1-04"
                    tone="lit-drafting"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="WHAT ENGINEERS HAD"
                      title="CLEAR n-TYPE GaN"
                      statBadge="HALF A DIODE"
                      accent="brass"
                      width={760}
                      revealStartFrame={2}
                    >
                      <p style={vBodyStyle}>Mirror-smooth wafers finally grew on sapphire, carrying plenty of electrons.</p>
                    </BlueprintSpecCard>
                    <Img src={staticFile("media/ep26/cutout_01_gan_wafer.png")} style={{ width: 220, height: 160, objectFit: "contain" }} />
                    <BlueprintSpecCard
                      eyebrow="WHAT FAILED"
                      title="DEAD Mg LAYERS"
                      statBadge="BLOCKED"
                      accent="crimson"
                      debunked
                      width={760}
                      revealStartFrame={8}
                    >
                      <p style={vBodyStyle}>Without mobile positive holes, electrons had nowhere to drop and make light.</p>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (accident): Hiroshi Amano's Electron Microscope Accident — 100x Brighter */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_led_pcb_v",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_v04.mp4"
                    imageSrc="media/ep26/broll_v04_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="AMANO'S ACCIDENT · 1989"
                      value="100× GLOW"
                      sublabel="ELECTRON MICROSCOPE BEAM WOKE THE WAFER"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={56}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_leebi_versus_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="SCANNING ELECTRON MICROSCOPE CLUE"
                    headline="THE STRAY BEAM FLIPPED IT ON"
                    drawingNumber="S1-05"
                    tone="cyanotype"
                    cutoutSrc="media/ep26/cutout_02_blue_led_die.png"
                    connectorLabel="SEM"
                    vertical
                    leftCard={{
                      eyebrow: "BEFORE BEAM",
                      title: "DIM DEAD ROCK",
                      statBadge: "INSULATOR",
                      accent: "crimson",
                      debunked: true,
                      body: "Amano only slid the wafer in to photograph its surface.",
                    }}
                    rightCard={{
                      eyebrow: "BEAM SPOT",
                      title: "100× BRIGHTER",
                      statBadge: "CONDUCTING",
                      accent: "brass",
                      body: "Every millimeter the beam touched suddenly carried current.",
                    }}
                  />
                ),
              },
              {
                id: "s1_b3_bulb_broll_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_v02.mp4"
                    imageSrc="media/ep26/broll_v02_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="ONE BIG MYSTERY"
                      value="WHY?"
                      sublabel="WHAT DID THAT ELECTRON BEAM KNOCK LOOSE?"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={56}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_100x_splitflap_v",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="LEEBI EFFECT · NAGOYA 1989"
                    headline="BRIGHTNESS JUMPED 100× INSTANTLY"
                    drawingNumber="S1-06"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="1×"
                        toValue="100×"
                        label="PHOTOLUMINESCENCE (COULDN'T SCALE)"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={18}
                        width={660}
                        fontSize={66}
                      />
                      <Img src={staticFile("media/ep26/cutout_02_blue_led_die.png")} style={{ width: 280, height: 266, objectFit: "contain" }} />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b3_mgh_sim2_v",
                startFrame: g2[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TRACING THE INVISIBLE CULPRIT"
                    headline="NH3 GAS PACKED HYDROGEN ONTO Mg"
                    drawingNumber="S1-07"
                    tone="deep-lab"
                    vertical
                  >
                    <HydrogenPassivationAnnealSim mode="mg_h_locked" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (solve): Nakamura Traced NH3 -> Rogue H Handcuffing Every Mg Atom */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_furnace_broll_v",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_v03.mp4"
                    imageSrc="media/ep26/broll_v03_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="NAKAMURA · 1992"
                      value="NH3 -> 3 H"
                      sublabel="AMMONIA FLOODED THE CRYSTAL WITH HYDROGEN"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={56}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b4_ammonia_compare_v",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="CHEMICAL DETECTIVE SOLVE"
                    headline="NEUTRAL Mg-H PAIRS KILLED HOLES"
                    drawingNumber="S1-08"
                    tone="cyanotype"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="THE TRAP"
                      title="Mg + H = HANDCUFF"
                      statBadge="NEUTRAL"
                      accent="crimson"
                      debunked
                      width={760}
                      revealStartFrame={2}
                    >
                      <p style={vBodyStyle}>Lone hydrogen atoms latched onto magnesium acceptors as wafers cooled.</p>
                    </BlueprintSpecCard>
                    <Img src={staticFile("media/ep26/cutout_01_gan_wafer.png")} style={{ width: 220, height: 160, objectFit: "contain" }} />
                    <BlueprintSpecCard
                      eyebrow="THE SIMPLE FIX"
                      title="PURE N2 OVEN"
                      statBadge="400°C BAKE"
                      accent="brass"
                      width={760}
                      revealStartFrame={8}
                    >
                      <p style={vBodyStyle}>Heat in hydrogen-free nitrogen snapped Mg-H bonds across the entire wafer.</p>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b4_anneal_sim_v",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THERMAL ANNEALING · ZERO MICROSCOPE NEEDED"
                    headline="400°C N2 BOILED HYDROGEN RIGHT OUT"
                    drawingNumber="S1-09"
                    tone="deep-lab"
                    vertical
                  >
                    <HydrogenPassivationAnnealSim mode="n2_anneal_unlocked" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_primary_card_v",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="JAPANESE JOURNAL OF APPLIED PHYSICS · VOL. 31"
                    dateLabel="S. NAKAMURA ET AL. · 1992"
                    headline="WHOLE-WAFER p-GaN THERMAL ANNEAL"
                    quoteLines={[
                      "Thermal annealing in N2 above 400°C dissociates Mg-H complexes",
                      "and slashes wafer resistivity down to ~2 Ω·cm.",
                    ]}
                    highlightPhrase="dissociates Mg-H complexes"
                    citation="NICHIA CHEMICAL · 2014 NOBEL PHYSICS"
                    pointerLabel="1,000,000× DROP"
                    companionStickerSrc="media/ep26/cutout_01_gan_wafer.png"
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (payoff): Plain Nitrogen at 400°C Boiled Hydrogen Out -> Seamless Loop! */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_bulb_glow_v",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_v02.mp4"
                    imageSrc="media/ep26/broll_v02_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="NO MICROSCOPE NEEDED"
                      value="400°C N2"
                      sublabel="PLAIN NITROGEN FREED EVERY HOLE"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={56}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b5_drop_splitflap_v",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="SIX ORDERS OF MAGNITUDE UNLOCK"
                    headline="RESISTANCE PLUNGED 1,000,000×"
                    drawingNumber="S1-11"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="10⁸ Ω·cm"
                        toValue="~2 Ω·cm"
                        label="p-GaN RESISTIVITY · H2 BOILED OUT"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={18}
                        width={660}
                        fontSize={62}
                      />
                      <Img src={staticFile("media/ep26/cutout_02_blue_led_die.png")} style={{ width: 280, height: 266, objectFit: "contain" }} />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b5_anneal_outro_v",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE 20-YEAR MYSTERY SOLVED"
                    headline="HYDROGEN HANDCUFFS BROKEN"
                    drawingNumber="S1-12"
                    tone="deep-lab"
                    vertical
                  >
                    <HydrogenPassivationAnnealSim mode="n2_anneal_unlocked" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
