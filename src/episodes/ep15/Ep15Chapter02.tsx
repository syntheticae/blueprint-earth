import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import {
  Blueprint3DFieldStage,
  CinemaAudioBedV9,
  GroundedCutout,
  KineticPhraseSlam,
  LogScaleRuler,
  MultiAngleShotDirector,
  PeriodicElementTile,
  ScientificEvidenceOverlay,
  SplitScreenEvidence,
  StudioLightCanvas,
  architecturalSplitPush,
  blueprintFoldReveal,
  matchCutZoom,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp15Chapter } from "./ep15Data";
import { CavitationImplosionSim } from "./Ep15Sims";

const TRANS = 16;

export const Ep15Chapter02: React.FC = () => {
  const ch = getEp15Chapter("ch02");
  const sequenceDurations = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 4);
  const b1Grid = buildShotGrid(sequenceDurations[1], 4);
  const b2Grid = buildShotGrid(sequenceDurations[2], 4);
  const b3Grid = buildShotGrid(sequenceDurations[3], 4);
  const b4Grid = buildShotGrid(sequenceDurations[4], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E2440", overflow: "hidden" }}>
      <CinemaAudioBedV9
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        ambienceFile={ch.ambienceFile ?? undefined}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        openingSting="audio/sfx/sub_drop.wav"
      />

      <TransitionSeries>
        {/* BEAT 01: Debunking the Naive Sand-Abrasion Myth */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b0_weir",
                startFrame: b0Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep15/broll_06_whitewater_weir.mp4"
                      imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep15-ch02-weir"
                    />
                    <KineticPhraseSlam
                      eyebrow="THE NAIVE ASSUMPTION"
                      phrase="NOT SAND ABRASION"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch02_b0_clear_lake",
                startFrame: b0Grid[1],
                cutAccent: "punch",
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_canyon_sunlit_outro.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch02-lake"
                  />
                ),
              },
              {
                id: "ch02_b0_settling_split",
                startFrame: b0Grid[2],
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep15/empty_canyon_daylight.jpg"
                    mediaTag="300 KM LAKE POWELL"
                    mediaMetric="SETTLING BASIN"
                    evidenceTag="WATER AT GATES"
                    evidenceHeadline="CRYSTAL CLEAR"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={52}
                    evidenceContent={
                      <div style={{ textAlign: "center", padding: "0 24px" }}>
                        <div style={{ fontFamily: FONTS.condensed, fontSize: 82, fontWeight: 700, color: EDITORIAL.blueprintNavy, lineHeight: 0.94 }}>
                          ZERO GRIT
                        </div>
                        <div style={{ marginTop: 10, fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: EDITORIAL.signalCrimson, letterSpacing: 2 }}>
                          HEAVY SAND SINKS KILOMETERS UPSTREAM
                        </div>
                      </div>
                    }
                  />
                ),
              },
              {
                id: "ch02_b0_chute",
                startFrame: b0Grid[3],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch02-chute"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Crisp Museum-White StudioLightCanvas — Bernoulli Principle + H2O Vapor Phase */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b1_studio_bernoulli",
                startFrame: b1Grid[0],
                render: () => (
                  <StudioLightCanvas
                    eyebrow="DANIEL BERNOULLI'S FLUID LAW"
                    headline="SPEED UP → PRESSURE CRASHES"
                    accent={EDITORIAL.blueprintNavy}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 290,
                        left: 96,
                        right: 96,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 56,
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 64, fontWeight: 700, color: EDITORIAL.paperInk }}>
                          P + ½ ρ v² = constant
                        </div>
                        <div style={{ marginTop: 22, fontFamily: FONTS.mono, fontSize: 22, fontWeight: 700, color: EDITORIAL.signalCrimson, letterSpacing: 2 }}>
                          v = 160 KM/H (45 M/S)  →  P DROPS TO 0.023 BAR
                        </div>
                        <div style={{ marginTop: 14, fontFamily: FONTS.body, fontSize: 26, color: "#334155", lineHeight: 1.35 }}>
                          Flow separating over a 6.5 mm floor bump whips faster across the crest—draining local static pressure below boiling point.
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 22 }}>
                        <PeriodicElementTile atomicNumber={1} symbol="H" name="Hydrogen" compounds={["H₂O LIQUID"]} theme="light" accent={EDITORIAL.blueprintNavy} />
                        <PeriodicElementTile atomicNumber={8} symbol="O" name="Oxygen" compounds={["0.023 BAR BOIL"]} theme="light" accent={EDITORIAL.signalCrimson} />
                      </div>
                    </div>
                  </StudioLightCanvas>
                ),
              },
              {
                id: "ch02_b1_sim_drop",
                startFrame: b1Grid[1],
                cutAccent: "punch",
                render: () => <CavitationImplosionSim mode="bernoulli_drop" />,
              },
              {
                id: "ch02_b1_spillway_plate",
                startFrame: b1Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/ep15_thumb_hero.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch02-fast"
                  />
                ),
              },
              {
                id: "ch02_b1_sim_drop2",
                startFrame: b1Grid[3],
                render: () => <CavitationImplosionSim mode="bernoulli_drop" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Cold Boiling Bubbles + 3D WebGL Wave-Interference Shockwave Field */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b2_bubbles_broll",
                startFrame: b2Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep15/broll_05_bubbles_cavitation.mp4"
                      imageSrc="media/ep15/plate_spillway_chute_closeup.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep15-ch02-bub"
                    />
                    <KineticPhraseSlam
                      eyebrow="ZERO HEAT REQUIRED"
                      phrase="COLD WATER BOILS"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch02_b2_sim_microjet",
                startFrame: b2Grid[1],
                cutAccent: "flash",
                render: () => <CavitationImplosionSim mode="microjet_blast" />,
              },
              {
                id: "ch02_b2_3d_shockwave",
                startFrame: b2Grid[2],
                cutAccent: "punch",
                render: () => (
                  <Blueprint3DFieldStage
                    mode="wave-interference"
                    eyebrow="ACOUSTIC SHOCKWAVE TOPOLOGY"
                    title="IMPLOSION PRESSURE RIPPLES"
                    formula="ΔP > 1.0 GPa (10,000 bar)"
                    metricTag="LOCAL FLASH: 5,000°C • 500 M/S JET"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch02_b2_sim_blast2",
                startFrame: b2Grid[3],
                render: () => <CavitationImplosionSim mode="microjet_blast" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={architecturalSplitPush()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Logarithmic Pressure Ruler (0.023 bar -> 10,000 bar) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b3_log_ruler",
                startFrame: b3Grid[0],
                render: () => (
                  <ScientificEvidenceOverlay
                    eyebrow="SIX ORDERS OF MAGNITUDE // LOGARITHMIC SCALE"
                    headline="FROM VAPOR VACUUM TO 10,000-BAR HAMMER"
                    theme="light"
                    accent={EDITORIAL.blueprintNavy}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 72, width: "100%", justifyContent: "center" }}>
                      <LogScaleRuler
                        title="PRESSURE (BAR)"
                        domainMin={0.01}
                        domainMax={20000}
                        activeValue={10000}
                        accent={EDITORIAL.signalCrimson}
                        theme="light"
                        markers={[
                          { value: 0.023, label: "0.023 BAR — COLD WATER BOILS" },
                          { value: 1, label: "1.0 BAR — SEA LEVEL AIR" },
                          { value: 22, label: "22 BAR — 220M DAM BASE" },
                          { value: 400, label: "400 BAR — CONCRETE CRUSH LIMIT" },
                          { value: 10000, label: "10,000 BAR — MICROJET IMPLOSION" },
                        ]}
                      />
                      <div style={{ maxWidth: 480, display: "flex", flexDirection: "column", gap: 18 }}>
                        <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.signalCrimson }}>
                          IMPOSSIBLE AMPLIFICATION
                        </div>
                        <div style={{ fontFamily: FONTS.condensed, fontSize: 108, fontWeight: 700, lineHeight: 0.9, color: EDITORIAL.blueprintNavy }}>
                          430,000×
                        </div>
                        <div style={{ fontFamily: FONTS.body, fontSize: 27, fontWeight: 600, lineHeight: 1.32, color: EDITORIAL.paperInk }}>
                          Collapse spikes from 0.023 bar vapor vacuum to 10,000 bar supersonic water needles — 25× past concrete&apos;s crushing limit.
                        </div>
                      </div>
                    </div>
                  </ScientificEvidenceOverlay>
                ),
              },
              {
                id: "ch02_b3_sim_repeat",
                startFrame: b3Grid[1],
                cutAccent: "punch",
                render: () => <CavitationImplosionSim mode="microjet_blast" />,
              },
              {
                id: "ch02_b3_crater_proof",
                startFrame: b3Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_glen_canyon_crater.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch02-crater"
                  />
                ),
              },
              {
                id: "ch02_b3_studio_impact",
                startFrame: b3Grid[3],
                render: () => (
                  <StudioLightCanvas
                    eyebrow="RUNAWAY FEEDBACK LOOP"
                    headline="EACH PIT BREEDS BIGGER BUBBLES"
                    accent={EDITORIAL.signalCrimson}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 300,
                        left: 96,
                        right: 96,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 40,
                      }}
                    >
                      <Img
                        src={staticFile("media/ep15/pitted_turbine_blade_cutout.png")}
                        style={{ width: 520, height: 520, objectFit: "contain" }}
                      />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: FONTS.condensed, fontSize: 96, fontWeight: 700, color: EDITORIAL.signalCrimson, lineHeight: 0.92 }}>
                          25× CONCRETE STRENGTH
                        </div>
                        <div style={{ marginTop: 18, fontFamily: FONTS.mono, fontSize: 20, fontWeight: 700, color: EDITORIAL.blueprintNavy, letterSpacing: 2 }}>
                          BILLIONS OF IMPLOSIONS / SECOND SHRED BRONZE &amp; STEEL
                        </div>
                      </div>
                    </div>
                  </StudioLightCanvas>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Grounded Pitted Francis Turbine Runner Cutout & Chain Reaction */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b4_grounded_blade",
                startFrame: b4Grid[0],
                render: () => (
                  <AbsoluteFill style={{ backgroundColor: "#F2EDE4" }}>
                    <GroundedCutout
                      baseSrc="media/ep15/pitted_turbine_blade_cutout.png"
                      widthPx={660}
                      leftPx={630}
                      bottomPx={110}
                      contactShadowOpacity={0.38}
                    />
                    <KineticPhraseSlam
                      eyebrow="REAL CAVITATION DAMAGE"
                      phrase="SWISS-CHEESE STEEL"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch02_b4_turbine_hall",
                startFrame: b4Grid[1],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_francis_turbine_hall.jpg"
                    lightingMode="daylight"
                    preset="dolly-in"
                    seed="ep15-ch02-hall"
                  />
                ),
              },
              {
                id: "ch02_b4_crater_close",
                startFrame: b4Grid[2],
                render: () => (
                  <CinemaMediaPlate
                    imageSrc="media/ep15/plate_glen_canyon_crater.jpg"
                    lightingMode="daylight"
                    preset="dolly-out"
                    seed="ep15-ch02-close"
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
