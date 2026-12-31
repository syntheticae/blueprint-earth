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
import { BlueLedDiePackageCad3D } from "./Ep26Cad3D";
import { CrystalLatticeMismatchSim, InGanQuantumWellSim, PhosphorWhiteSpectrumSim } from "./Ep26Sims";

const TRANS = 10;

const vBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.35,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep26Short2Vertical: React.FC = () => {
  const short = getEp26Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 3+5+4+4+4 = 20 shots (~1.89..2.93s each, strictly <= 3.6s, 0 adjacent vertical B-roll repeats!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 5);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 4);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[0]), durationFrames: 30, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (hook): Your 10-watt LED bulb never actually makes white light */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep26/broll_v02.mp4"
                    imageSrc="media/ep26/broll_v02_poster.jpg"
                    eyebrow="WHITE BULB ILLUSION"
                    headline="NO WHITE CHIP INSIDE"
                    forceLabel=""
                    targetX={500}
                    targetY={900}
                    counterFrom="100 W"
                    counterTo="10 W"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={68} y={135} width={296} height={235} rx={12} fill="rgba(217,30,54,0.36)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={216} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
                          100 W BULB
                        </text>
                        <text x={216} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          16 lm/W · 90% HEAT
                        </text>

                        <line x1={404} y1={115} x2={404} y2={392} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />

                        <rect x={442} y={135} width={296} height={235} rx={12} fill="rgba(20,86,166,0.82)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={590} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          10 W BLUE
                        </text>
                        <text x={590} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          160 lm/W · YAG DUST
                        </text>

                        <text x={404} y={462} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={V10_COLORS.brass}>
                          450 nm BLUE + YELLOW DUST
                        </text>
                        <text x={404} y={506} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">
                          EXACT SAME 1,600 LUMENS AT 10× EFFICIENCY
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_tungsten_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_v05.mp4"
                    imageSrc="media/ep26/broll_v05_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="OLD TUNGSTEN FILAMENT"
                      value="> 90% HEAT"
                      sublabel="100 W BURNED FOR 1,600 LUMENS"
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
                id: "s2_b1_versus_v",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHAT HIDES UNDER THE DOME"
                    headline="IT'S A BLUE DIODE IN YELLOW DUST"
                    drawingNumber="S2-01"
                    tone="lit-drafting"
                    cutoutSrc="media/ep26/cutout_03_led_bulb_cutaway.png"
                    connectorLabel="VS"
                    vertical
                    leftCard={{
                      eyebrow: "WHAT YOU ASSUME",
                      title: "WHITE LED CHIP",
                      statBadge: "MYTH",
                      accent: "crimson",
                      debunked: true,
                      body: "No single semiconductor emits broad daylight white.",
                    }}
                    rightCard={{
                      eyebrow: "WHAT'S ACTUALLY INSIDE",
                      title: "450 nm BLUE DIE",
                      statBadge: "+ YAG:Ce DUST",
                      accent: "brass",
                      body: "A blinding royal blue chip paints yellow phosphor into white.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (reveal): 450 nm Royal Blue Chip & Decades of Shattered Crystals */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_phosphor_plate_v",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep26/plate_02_phosphor_macro.jpg"
                    fieldStamp="UNCOATED BLUE DIE + YELLOW PHOSPHOR DOMES"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_b2_led_pcb_v",
                startFrame: g1[1],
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
                      eyebrow="PURE ROYAL BLUE"
                      value="450 nm"
                      sublabel="2.75 eV PHOTONS UNDER THE PLASTIC DOME"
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
                id: "s2_b2_mismatch_sim_v",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="30-YEAR CRYSTAL SHATTER WALL"
                    headline="16% GAP TORE GaN INTO RUBBLE"
                    drawingNumber="S2-02"
                    tone="deep-lab"
                    vertical
                  >
                    <CrystalLatticeMismatchSim mode="mismatch_shatter" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_splitflap_v",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="BLUE CRYSTAL TARGET"
                    headline="450 nm ROYAL BLUE · 2.75 eV"
                    drawingNumber="S2-03"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="10¹⁰ cm⁻²"
                        toValue="450 nm"
                        label="20 nm BUFFER CUSHION UNLOCKED BLUE"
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
                id: "s2_b2_compare_v",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WHY GIANT LABS GAVE UP"
                    headline="SAPPHIRE SHREDDED BARE GaN"
                    drawingNumber="S2-04"
                    tone="lit-drafting"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="BARE SAPPHIRE"
                      title="16% TOO WIDE"
                      statBadge="SHATTERED"
                      accent="crimson"
                      debunked
                      width={760}
                      revealStartFrame={2}
                    >
                      <p style={vBodyStyle}>Hot vapor tore into 10¹⁰ cracks per cm², killing light as heat.</p>
                    </BlueprintSpecCard>
                    <Img src={staticFile("media/ep26/cutout_01_gan_wafer.png")} style={{ width: 220, height: 160, objectFit: "contain" }} />
                    <BlueprintSpecCard
                      eyebrow="NAKAMURA FIX"
                      title="510°C BUFFER"
                      statBadge="MIRROR GaN"
                      accent="brass"
                      width={760}
                      revealStartFrame={8}
                    >
                      <p style={vBodyStyle}>A 20 nm compliant cushion absorbed strain before 1,050°C growth.</p>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (mechanism): 3 nm InGaN Valleys + Sculpted 3D Blue LED Die Cutaway */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_wafer_broll_v",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_v01.mp4"
                    imageSrc="media/ep26/broll_v01_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="QUANTUM TIDE POOLS"
                      value="3 nm InGaN"
                      sublabel="INDIUM VALLEYS TRAP ELECTRONS CLEAR OF CRACKS"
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
                id: "s2_b3_well_sim_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="3 nm QUANTUM WELL LOCALIZATION"
                    headline="INDIUM POCKETS FIRE PURE BLUE"
                    drawingNumber="S2-05"
                    tone="deep-lab"
                    vertical
                  >
                    <InGanQuantumWellSim mode="blue_well_trap" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_cad3d_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => <BlueLedDiePackageCad3D vertical />,
              },
              {
                id: "s2_b3_versus_v",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="PHOSPHOR DOWN-CONVERSION"
                    headline="HOW BLUE PHOTONS TURN WHITE"
                    drawingNumber="S2-06"
                    tone="lit-drafting"
                    cutoutSrc="media/ep26/cutout_03_led_bulb_cutaway.png"
                    connectorLabel="+"
                    vertical
                    leftCard={{
                      eyebrow: "50% PASS THROUGH",
                      title: "450 nm BLUE SPIKE",
                      statBadge: "UNCHANGED",
                      accent: "brass",
                      body: "Half the blue photons shoot straight out through the silicone dome.",
                    }}
                    rightCard={{
                      eyebrow: "50% CONVERTED",
                      title: "YELLOW PHOSPHOR",
                      statBadge: "WARM GLOW",
                      accent: "crimson",
                      body: "The rest excite YAG:Ce dust into warm yellow-red wavelengths.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (conversion): Yellow Phosphor Dust Spectrum & Brain Color Blend */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_phosphor_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OPTICAL SPECTRUM BLEND"
                    headline="BLUE + YELLOW = DAYLIGHT WHITE"
                    drawingNumber="S2-07"
                    tone="deep-lab"
                    vertical
                  >
                    <PhosphorWhiteSpectrumSim mode="blue_phosphor_white" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_bulb_broll_v",
                startFrame: g3[1],
                cutAccent: "punch",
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
                      eyebrow="ZERO INFRARED WASTE"
                      value="160 lm/W"
                      sublabel="10× MORE VISIBLE LIGHT PER WATT"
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
                id: "s2_b4_plate_macro2_v",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep26/plate_02_phosphor_macro.jpg"
                    fieldStamp="YAG:Ce PHOSPHOR COATING OVER BLUE GaN"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_b4_conversion_compare_v",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="EXACT 1,600 LUMEN MATH"
                    headline="10 W LED = 100 W TUNGSTEN"
                    drawingNumber="S2-08"
                    tone="cyanotype"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="TUNGSTEN COIL"
                      title="100 W -> 1,600 lm"
                      statBadge="16 lm/W"
                      accent="crimson"
                      debunked
                      width={760}
                      revealStartFrame={2}
                    >
                      <p style={vBodyStyle}>Dumps over 90% of power into invisible heat that warms your room.</p>
                    </BlueprintSpecCard>
                    <Img src={staticFile("media/ep26/cutout_03_led_bulb_cutaway.png")} style={{ width: 130, height: 220, objectFit: "contain" }} />
                    <BlueprintSpecCard
                      eyebrow="WHITE InGaN LED"
                      title="10 W -> 1,600 lm"
                      statBadge="160 lm/W"
                      accent="brass"
                      width={760}
                      revealStartFrame={8}
                    >
                      <p style={vBodyStyle}>Matches full room brightness on one-tenth the electricity.</p>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (payoff): 10W = 1,600 lm Without Wasting Heat -> Seamless Loop! */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_tungsten_vs_led_v",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_v05.mp4"
                    imageSrc="media/ep26/broll_v05_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.8}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="10× POWER SAVINGS"
                      value="1,600 lm"
                      sublabel="10 W COOL CHIP BEATS 100 W FILAMENT"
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
                id: "s2_b5_10x_splitflap_v",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NOBEL PRIZE PHYSICS IN YOUR CEILING"
                    headline="100 W -> 10 W FOR 1,600 lm"
                    drawingNumber="S2-09"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="100 W"
                        toValue="10 W"
                        label="90% LESS POWER · BLUE FIRE + YELLOW DUST"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={18}
                        width={660}
                        fontSize={66}
                      />
                      <Img src={staticFile("media/ep26/cutout_03_led_bulb_cutaway.png")} style={{ width: 200, height: 340, objectFit: "contain" }} />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b5_heat_sim_v",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WHY TUNGSTEN LOST"
                    headline=">90% INFRARED HEAT VS COOL LED"
                    drawingNumber="S2-10"
                    tone="deep-lab"
                    vertical
                  >
                    <PhosphorWhiteSpectrumSim mode="incandescent_heat" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b5_cad3d_outro_v",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => <BlueLedDiePackageCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
