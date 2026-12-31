import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  Blueprint3DCutawayStage,
  CinemaAudioBedV9,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  PeriodicElementTile,
  StudioLightCanvas,
  blueprintFoldReveal,
  matchCutZoom,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp16Short } from "./ep16Data";
import { BlackStartDeadlockSim } from "./Ep16Sims";

const TRANS = 12;

/**
 * Ep16 v9.2 Standalone Explainer Short 1 (`56.7s` — INDEPENDENT Mechanism A):
 * "Why Power Plants Can't Turn Themselves Back On"
 * - Concrete physical object paradox on Frame 0 (giant power station sitting dark vs 40 MW catch, 0 blank cards!)
 * - 4-beat Seamless Loop straight back into Beat 01 opening line — ZERO dead-stop promo outro!
 */
export const Ep16Short1Vertical: React.FC = () => {
  const sh = getEp16Short("short1");
  const sequenceDurations = computeTransitionDurations(sh.beats, TRANS, sh.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 2);
  const b1Grid = buildShotGrid(sequenceDurations[1], 5);
  const b2Grid = buildShotGrid(sequenceDurations[2], 5);
  const b3Grid = buildShotGrid(sequenceDurations[3], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E2440", overflow: "hidden" }}>
      <CinemaAudioBedV9
        narrationFile={sh.narrationFile}
        bgmFile={sh.bgmFile}
        ambienceFile={sh.ambienceFile ?? undefined}
        pauseWindowsSec={sh.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        openingSting="audio/sfx/sub_drop.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: Concrete Object Paradox (8.2s / 2 shots = 4.1s) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b0_powerlines_v",
                startFrame: b0Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep16/broll_v01_powerlines_v.mp4"
                      imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                      lightingMode="daylight"
                      preset="dolly-in"
                      seed="ep16-s1-b0a"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="1,000 MW STATION • 0 WATTS OUT"
                      phrase="STUCK AT ZERO"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "s1_b0_turbine_hall",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-s1-b0b"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Naive Fuel Myth Fails — 40 MW Pumps, Fans & Field Exciter (20.4s / 5 shots = 4.08s) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_deadlock_sim",
                startFrame: b1Grid[0],
                render: () => <BlackStartDeadlockSim vertical mode="parasitic_trap" />,
              },
              {
                id: "s1_b1_studio_exciter",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => (
                  <StudioLightCanvas
                    vertical
                    eyebrow="NO PERMANENT MAGNET INSIDE"
                    headline="NEEDS LIVE CURRENT FIRST"
                    accent={EDITORIAL.blueprintNavy}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 372,
                        left: SAFE_9X16.left,
                        right: SAFE_9X16.right,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 24,
                      }}
                    >
                      <div style={{ display: "flex", gap: 24 }}>
                        <PeriodicElementTile atomicNumber={29} symbol="Cu" name="Copper" compounds={["FIELD COIL"]} theme="light" accent={EDITORIAL.oxidizedBrass} />
                        <PeriodicElementTile atomicNumber={26} symbol="Fe" name="Iron" compounds={["ROTOR CORE"]} theme="light" accent={EDITORIAL.signalCrimson} />
                      </div>
                      <div style={{ fontFamily: FONTS.condensed, fontSize: 56, fontWeight: 700, color: EDITORIAL.signalCrimson, textAlign: "center", lineHeight: 0.94 }}>
                        40 MW STARTUP WALL
                      </div>
                      {/* Engineering Schematic: External DC Field Exciter -> Rotating Iron Core -> Copper Stator (fills vertical middle cleanly above bottom-620 caption floor!) */}
                      <svg viewBox="0 0 820 390" style={{ width: "100%", maxWidth: 820, height: 390 }}>
                        <rect x={16} y={14} width={788} height={362} rx={14} fill="#FFFFFF" stroke={EDITORIAL.blueprintNavy} strokeWidth={3} />
                        <text x={44} y={54} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} fill={EDITORIAL.blueprintNavy} letterSpacing={2}>
                          WHY SPINNING ALONE MAKES 0 VOLTS
                        </text>
                        {/* Stage 1: DC Field Exciter */}
                        <rect x={44} y={84} width={212} height={172} rx={10} fill={EDITORIAL.blueprintNavy} />
                        <text x={150} y={122} textAnchor="middle" fontFamily={FONTS.mono} fontSize={16} fontWeight={700} fill={EDITORIAL.oxidizedBrass}>DC FIELD COIL</text>
                        <text x={150} y={178} textAnchor="middle" fontFamily={FONTS.condensed} fontSize={50} fontWeight={700} fill="#FCA5A5">0 AMPS</text>
                        <text x={150} y={224} textAnchor="middle" fontFamily={FONTS.mono} fontSize={15} fontWeight={700} fill="#CBD5E1">GRID DEAD</text>

                        {/* Broken Arrow 1 */}
                        <line x1={256} y1={170} x2={304} y2={170} stroke={EDITORIAL.signalCrimson} strokeWidth={5} strokeDasharray="8 6" />
                        <text x={280} y={154} textAnchor="middle" fontFamily={FONTS.mono} fontSize={22} fontWeight={700} fill={EDITORIAL.signalCrimson}>X</text>

                        {/* Stage 2: Rotating Iron Core */}
                        <rect x={304} y={84} width={212} height={172} rx={10} fill="#F8FAFC" stroke={EDITORIAL.signalCrimson} strokeWidth={3} />
                        <text x={410} y={122} textAnchor="middle" fontFamily={FONTS.mono} fontSize={16} fontWeight={700} fill={EDITORIAL.paperInk}>IRON ROTOR</text>
                        <text x={410} y={178} textAnchor="middle" fontFamily={FONTS.condensed} fontSize={50} fontWeight={700} fill={EDITORIAL.signalCrimson}>0 TESLA</text>
                        <text x={410} y={224} textAnchor="middle" fontFamily={FONTS.mono} fontSize={15} fontWeight={700} fill="#475569">NO MAGNET</text>

                        {/* Broken Arrow 2 */}
                        <line x1={516} y1={170} x2={564} y2={170} stroke={EDITORIAL.signalCrimson} strokeWidth={5} strokeDasharray="8 6" />
                        <text x={540} y={154} textAnchor="middle" fontFamily={FONTS.mono} fontSize={22} fontWeight={700} fill={EDITORIAL.signalCrimson}>X</text>

                        {/* Stage 3: Copper Stator */}
                        <rect x={564} y={84} width={212} height={172} rx={10} fill={EDITORIAL.blueprintNavy} />
                        <text x={670} y={122} textAnchor="middle" fontFamily={FONTS.mono} fontSize={16} fontWeight={700} fill={EDITORIAL.oxidizedBrass}>COPPER STATOR</text>
                        <text x={670} y={178} textAnchor="middle" fontFamily={FONTS.condensed} fontSize={50} fontWeight={700} fill="#FCA5A5">0 VOLTS</text>
                        <text x={670} y={224} textAnchor="middle" fontFamily={FONTS.mono} fontSize={15} fontWeight={700} fill="#CBD5E1">ZERO OUTPUT</text>

                        {/* Bottom Summary Bar */}
                        <rect x={44} y={286} width={732} height={62} rx={8} fill={EDITORIAL.signalCrimson} />
                        <text x={410} y={325} textAnchor="middle" fontFamily={FONTS.mono} fontSize={18} fontWeight={700} fill="#FFFFFF">
                          NO PERMANENT MAGNET • NEEDS EXTERNAL SPARK TO WAKE
                        </text>
                      </svg>
                    </div>
                  </StudioLightCanvas>
                ),
              },
              {
                id: "s1_b1_coil_3d",
                startFrame: b1Grid[2],
                cutAccent: "flash",
                render: () => (
                  <Blueprint3DCutawayStage
                    vertical
                    preset="coil-torus"
                    eyebrow="GENERATOR FIELD EXCITER"
                    title="0 AMPS = 0 VOLTS"
                    labels={["200 BAR BOILER PUMPS DEAD", "EXCITER NEEDS LIVE GRID"]}
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "s1_b1_substation",
                startFrame: b1Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-s1-b1d"
                  />
                ),
              },
              {
                id: "s1_b1_transformer_hero",
                startFrame: b1Grid[4],
                render: () => (
                  <DepthLayeredHero
                    vertical
                    lightingMode="daylight"
                    bgImageSrc="media/ep16/empty_substation_sky_daylight.jpg"
                    fgCutoutSrc="media/ep16/transformer_giant_cutout.png"
                    giantBackText="0 VOLTS"
                    giantFontSize={195}
                    giantTopPx={335}
                    topEyebrow="PARASITIC AUXILIARY LOAD"
                    topHeadline="SILENT STEEL CATHEDRAL"
                    topAccentColor={EDITORIAL.signalCrimson}
                    topHeadlineFontSize={52}
                    topEyebrowFontSize={19}
                    fgWidthPx={420}
                    fgBottomPx={630}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Black Start Mechanism — Hydro Battery Matchstick & Cranking Path (21.3s / 5 shots = 4.26s) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_hydro_v",
                startFrame: b2Grid[0],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_v03_hydro_blackstart_v.mp4"
                    imageSrc="media/ep16/plate_hydro_sluice_penstock.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-s1-b2a"
                  />
                ),
              },
              {
                id: "s1_b2_hydro_hall",
                startFrame: b2Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_hydro_sluice_penstock.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-s1-b2b"
                  />
                ),
              },
              {
                id: "s1_b2_bootstrap_sim",
                startFrame: b2Grid[2],
                cutAccent: "flash",
                render: () => <BlackStartDeadlockSim vertical mode="island_bootstrap" />,
              },
              {
                id: "s1_b2_breaker_path",
                startFrame: b2Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_substation_breaker_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-s1-b2d"
                  />
                ),
              },
              {
                id: "s1_b2_turbine_awake",
                startFrame: b2Grid[4],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep16-s1-b2e"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Seamless Loop Back to Beat 01 (6.8s / 2 shots = 3.4s, ZERO promo outro!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_matchstick_win",
                startFrame: b3Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep16/ep16_thumb_lit_aligned.jpg"
                      lightingMode="balanced"
                      preset="dolly-in"
                      seed="ep16-s1-b3a"
                    />
                    <KineticPhraseSlam
                      vertical
                      eyebrow="50 MW MATCHSTICK -> 1,000 MW"
                      phrase="POWER NEEDS POWER"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "s1_b3_loop_return",
                startFrame: b3Grid[1],
                render: () => (
                  <CinemaMediaPlate
                    videoSrc="media/ep16/broll_v01_powerlines_v.mp4"
                    imageSrc="media/ep16/plate_steam_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep16-s1-b3loop"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={sh.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
