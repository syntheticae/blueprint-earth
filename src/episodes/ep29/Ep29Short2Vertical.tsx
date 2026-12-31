import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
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
import { buildShotGrid, getEp29Short } from "./ep29Data";
import { ThermalChassisRadarCad3D } from "./Ep29Cad3D";
import { CosineApertureRainSim, DopplerSweepThermalSim } from "./Ep29Sims";

const TRANS = 10;

const vBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.35,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep29Short2Vertical: React.FC = () => {
  const short = getEp29Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 2+4+4+4+4 = 18 shots (ALL <= 3.4s <= 3.6s; 100% native 1080x1920 portrait B-roll; 0 adjacent repeats!)
  const g0 = buildShotGrid(seqDur[0], 2);
  const g1 = buildShotGrid(seqDur[1], 4);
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
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] - TRANS * 4 + g4[0]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (s2_hook): Why Flat Dishes Lose 50% Power Aiming Sideways */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep29/broll_v01_alpine_roof_v.mp4"
                    imageSrc="media/ep29/broll_v01_alpine_roof_v_poster.jpg"
                    eyebrow="COSINE GEOMETRY TRAP"
                    headline="50% SIGNAL GONE SIDEWAYS"
                    forceLabel=""
                    targetX={480}
                    targetY={900}
                    counterFrom="50 cm"
                    counterTo="25 cm"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={64} y={135} width={300} height={235} rx={12} fill="rgba(20,86,166,0.84)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={214} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                          0° = 50 cm
                        </text>
                        <text x={214} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          FULL COLLECTING AREA
                        </text>

                        <line x1={404} y1={115} x2={404} y2={392} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />

                        <rect x={442} y={135} width={304} height={235} rx={12} fill="rgba(217,30,54,0.38)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={594} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
                          60° = 25 cm
                        </text>
                        <text x={594} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          cos(60°) = 0.50 (-3 dB)
                        </text>

                        <text x={404} y={462} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          HALF YOUR DISH VANISHES
                        </text>
                        <text x={404} y={506} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">
                          EVEN UNDER CLEAR BLUE SKIES
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_rain_storm_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_v04_rain_storm_v.mp4"
                    imageSrc="media/ep29/broll_v04_rain_storm_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="BEFORE RAIN EVEN HITS"
                      value="-50% AREA"
                      sublabel="GEOMETRY STEALS HALF THE PANEL"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={72}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (s2_cosine): Cosine Projection Shrinks a 50 cm Slab to 25 cm at 60° */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_cosine_sim_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COSINE APERTURE SHRINKAGE"
                    headline="60° SIDEWAYS CUTS WIDTH IN HALF"
                    drawingNumber="S2-01"
                    tone="deep-lab"
                    vertical
                  >
                    <CosineApertureRainSim mode="cosine_loss" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_cosine_flap_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="PURE PROJECTION MATH"
                    headline="cos(60°) = 0.50 -> -3 dB LOSS"
                    drawingNumber="S2-02"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="50 cm"
                        toValue="25 cm"
                        label="APPARENT DISH WIDTH AT 60° OFF CENTER"
                        accent="crimson"
                        flipFrame={4}
                        flipDuration={16}
                        width={560}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_01_flat_dish.png")}
                        style={{ width: 260, height: 225, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b2_versus_v",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="VIEWING ANGLE PENALTY"
                    headline="OVERHEAD VS LOW HORIZON"
                    drawingNumber="S2-03"
                    tone="lit-drafting"
                    cutoutSrc="media/ep29/cutout_01_flat_dish.png"
                    connectorLabel="VS"
                    vertical
                    leftCard={{
                      eyebrow: "0° STRAIGHT UP",
                      title: "FULL 50 cm FACE",
                      statBadge: "100% AREA",
                      accent: "brass",
                      body: "Tight beam captures full orbital power cleanly.",
                    }}
                    rightCard={{
                      eyebrow: "60° SIDEWAYS",
                      title: "SHRUNK TO 25 cm",
                      statBadge: "-3 dB LOSS",
                      accent: "crimson",
                      debunked: true,
                      body: "Half the aperture disappears under clear blue skies.",
                    }}
                  />
                ),
              },
              {
                id: "s2_b2_orbit_v",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_v06_orbit_earth_v.mp4"
                    imageSrc="media/ep29/broll_v06_orbit_earth_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="SCAN CONE LIMIT"
                      value="40°–53°"
                      sublabel="WHY PANELS MOUNT AT 20° TILT"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={72}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (s2_rain): Wet Winter Slush Acts Like an Electromagnetic Mirror */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_snow_cabin_v",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_v05_snow_cabin_v.mp4"
                    imageSrc="media/ep29/broll_v05_snow_cabin_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="WINTER SIGNAL KILLER"
                      value="SLUSH MIRROR"
                      sublabel="WET ICE BOUNCES 12 GHz WAVES BACK"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={72}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b3_rain_fade_sim_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="KU-BAND WEATHER FADE"
                    headline="WET SLUSH REFLECTS MICROWAVES"
                    drawingNumber="S2-04"
                    tone="deep-lab"
                    vertical
                  >
                    <CosineApertureRainSim mode="rain_fade" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_source_card_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="ITU-R P.838 · Ku-band PROPAGATION"
                    dateLabel="12 GHz (25 mm WAVELENGTH)"
                    headline="RAIN & WET RADOME LOSS"
                    quoteLines={[
                      "Heavy 50 mm/h rain absorbs up to 10 dB (90%);",
                      "wet slush films reflect outgoing microwaves back.",
                    ]}
                    highlightPhrase="up to 10 dB (90%)"
                    citation="THERMAL RADOME DE-ICING REQUIREMENT"
                    pointerLabel="-10 dB FADE"
                    companionStickerSrc="media/ep29/cutout_01_flat_dish.png"
                    vertical
                  />
                ),
              },
              {
                id: "s2_b3_rain_v2",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_v04_rain_storm_v.mp4"
                    imageSrc="media/ep29/broll_v04_rain_storm_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.5}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="50 mm/h DOWNPOUR"
                      value="-10 dB LOSS"
                      sublabel="90% OF SIGNAL SCATTERED IN MIDAIR"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={72}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (s2_heat): Turning 75 W Fanless Silicon Waste Heat Into Armor */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_thermal_cad3d_v",
                startFrame: g3[0],
                render: () => <ThermalChassisRadarCad3D vertical focus="snowmelt" />,
              },
              {
                id: "s2_b4_thermal_sim_v",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SEALED THERMAL STACK"
                    headline="75 W SILICON HEAT WITH ZERO FANS"
                    drawingNumber="S2-05"
                    tone="cyanotype"
                    vertical
                  >
                    <DopplerSweepThermalSim mode="thermal_melt" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_pcb_v",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_v03_pcb_macro_v.mp4"
                    imageSrc="media/ep29/broll_v03_pcb_macro_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="640 ACTIVE CHIPS"
                      value="75 WATTS"
                      sublabel="WASTE HEAT STAYS UNDER 105°C CAP"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={72}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b4_heat_cards_v",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THERMAL BUG -> WINTER ARMOR"
                    headline="NO SEPARATE HEATER COIL NEEDED"
                    drawingNumber="S2-06"
                    tone="lit-drafting"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="SILICON CHIPS"
                      title="75 W WASTE HEAT"
                      statBadge="0 FANS"
                      accent="crimson"
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep29/cutout_03_beamformer_asic.png")} style={{ width: 120, height: 106, objectFit: "contain" }} />
                        <p style={vBodyStyle}>640 active radio chips warm the sealed panel continuously.</p>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="BLIZZARD MODE"
                      title="SOFTWARE BIAS BOOST"
                      statBadge="40 mm/h"
                      accent="brass"
                      revealStartFrame={5}
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 124, height: 108, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Cranks chip power on purpose to melt heavy snow right off.</p>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (s2_snowmelt): Snow Melts Cleanly, Yet Heat Can't Bend Flat Geometry */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_snow_cabin_v2",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_v05_snow_cabin_v.mp4"
                    imageSrc="media/ep29/broll_v05_snow_cabin_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.5}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="AUTOMATIC DE-ICER"
                      value="40 mm/h"
                      sublabel="HEAVY BLIZZARD MELTS STRAIGHT OFF"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={70}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b5_melt_flap_v",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WEATHER FIXED · GEOMETRY REMAINS"
                    headline="HEAT MELTS ICE, NOT THE COSINE CLIFF"
                    drawingNumber="S2-07"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="75 W HEAT"
                        toValue="-50% ANGLE"
                        label="NO HEATER CAN BEND cos(60°) = 0.50"
                        accent="crimson"
                        flipFrame={4}
                        flipDuration={16}
                        width={560}
                        fontSize={64}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_01_flat_dish.png")}
                        style={{ width: 255, height: 222, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b5_cosine_sim2_v",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FLAT PANEL LIMIT"
                    headline="SIDEWAYS AIM STILL LOSES HALF"
                    drawingNumber="S2-08"
                    tone="cyanotype"
                    vertical
                  >
                    <CosineApertureRainSim mode="cosine_loss" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b5_loop_plate_v",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep29/plate_01_rooftop_dish.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="THE FLAT GEOMETRY LAW"
                      value="cos(60°)"
                      sublabel="DRY OR SNOWY · 50% GONE SIDEWAYS"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={70}
                      vertical
                    />
                  </RealWorldProofBeat>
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
