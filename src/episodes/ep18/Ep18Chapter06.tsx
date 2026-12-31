import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { Blueprint3DFieldStage, CleanSpectrumChart, PrimarySourceProofCard } from "../../components/v9";
import {
  BlueprintCompareBeat,
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollFloatingChart,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp18Chapter } from "./ep18Data";
import { SeismicClayCushionCad3D } from "./Ep18Cad3D";
import { SeismicDssiResonanceSim } from "./Ep18Sims";
import { EP18_SPECIMEN_STAGES, renderEp18SpecimenSvg } from "./Ep18Specimen";

const TRANS = 16;

export const Ep18Chapter06: React.FC = () => {
  const ch = getEp18Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const b0 = buildShotGrid(seqDur[0], 3);
  const b1 = buildShotGrid(seqDur[1], 4);
  const b2 = buildShotGrid(seqDur[2], 2);
  const b3 = buildShotGrid(seqDur[3], 5);
  const b4 = buildShotGrid(seqDur[4], 2);

  // Subtle 0.6s dramatic pre-twist silence right before "The culprit turned out to be the savior"
  const twistSec = Number((ch.beats[1].startFrame / 30 + 13.5).toFixed(2));

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        pauseWindowsSec={ch.pauseWindowsSec}
        dramaticSilenceWindowsSec={[[twistSec, Number((twistSec + 0.6).toFixed(2))]]}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/blueprint_unfold.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + seqDur[1] + 6, durationFrames: 48, volume: 0.14 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[2] + 18, durationFrames: 32, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Dec 2001 Reopening + The Bigger Riddle: 4 Strong Tuscan Earthquakes Since 1280 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_reopened_piazza_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_02_pisa_piazza_4k.mp4"
                    imageSrc="media/ep18/broll_02_poster.jpg"
                    fieldStamp="DECEMBER 15, 2001 • REOPENED • 294 MARBLE STEPS"
                  >
                    <BrollKineticStatPill
                      eyebrow="DECEMBER 2001 MILESTONE"
                      value="300-YEAR LOCK"
                      sublabel="900T LEAD REMOVED • 294 STEPS REOPENED"
                      position="bottom-right"
                      accent="brass"
                      startFrame={12}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_apennine_seismic_map",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="APENNINE SEISMIC CORRIDOR • 1280–2026"
                    title="4 STRONG EARTHQUAKES HIT TUSCANY — PISA STOOD"
                    center={[10.85, 43.8]}
                    scale={4400}
                    pins={[
                      { name: "Pisa Tower", lon: 10.3966, lat: 43.723, tag: "0 FATAL CRACKS", revealFrame: 4 },
                      { name: "Garfagnana Fault", lon: 10.42, lat: 44.14, tag: "M 6.5 (1920)", accent: true, revealFrame: 16 },
                      { name: "Orciano Fault", lon: 10.52, lat: 43.48, tag: "1846 QUAKE", accent: true, revealFrame: 26 },
                      { name: "Mugello Fault", lon: 11.38, lat: 43.96, tag: "APENNINE BELT", accent: true, revealFrame: 36 },
                    ]}
                    arcs={[
                      { from: [10.42, 44.14], to: [10.3966, 43.723], label: "SEISMIC WAVES", accent: true, startFrame: 18, durationFrames: 30 },
                      { from: [10.52, 43.48], to: [10.3966, 43.723], label: "4 MAJOR QUAKES", accent: true, startFrame: 28, durationFrames: 30 },
                    ]}
                  />
                ),
              },
              {
                id: "ch06_tuscany_skyline_broll",
                startFrame: b0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_12_tuscany_skyline_4k.mp4"
                    imageSrc="media/ep18/broll_12_poster.jpg"
                    fieldStamp="ACTIVE APENNINE FAULTS • 4 MAJOR QUAKES SINCE 1280"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 2018 Bristol / Roma Tre DSSI Discovery + Bedrock 0.35s Resonance */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_rigid_towers_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_14_tuscany_fortress_4k.mp4"
                    imageSrc="media/ep18/broll_14_poster.jpg"
                    fieldStamp="RIGID BEDROCK TOWERS CRACKED MILES AWAY"
                  />
                ),
              },
              {
                id: "ch06_mylonakis_2018_proof",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    sourceName="BRISTOL & ROMA TRE (2018)"
                    dateLabel="MAY 2018 // ECEE"
                    headline="SOFT PANCONE CLAY GAVE PISA THE WORLD RECORD IN SEISMIC DSSI"
                    quoteLines={[
                      "The very same soft soil that caused the leaning instability",
                      "prevented the tower from resonating with earthquake ground motion.",
                    ]}
                    highlightPhrase="prevented the tower from resonating"
                    citation="Prof. George Mylonakis & 16-Engineer International Team (2018)"
                    pointerLabel="CULPRIT BECAME THE SAVIOR"
                    theme="blueprint"
                  />
                ),
              },
              {
                id: "ch06_bedrock_snap_sim",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-20 // BEDROCK TRAP"
                    eyebrow="IF BOLTED TO HARD ROCK"
                    headline="0.35-SECOND SWING LOCKS INTO RESONANCE"
                    tone="deep-lab"
                  >
                    <SeismicDssiResonanceSim mode="bedrock_snap" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_seismic_wave_3d_field",
                startFrame: b1[3],
                render: () => (
                  <Blueprint3DFieldStage
                    mode="wave-interference"
                    bgColor="#0F3E7E"
                    eyebrow="3D SEISMIC SHEAR WAVEFRONT"
                    title="TUSCAN GROUND SHAKING PULSE"
                    formula="T = 0.35 S (2.8 HZ)"
                    metricTag="RESONANCE BAND"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Violent Resonance vs Detuned Frequency Spectrum */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_resonance_collapse_broll",
                startFrame: b2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_08_tower_collapse_4k.mp4"
                    imageSrc="media/ep18/broll_08_poster.jpg"
                    fieldStamp="MATCHING SEISMIC FREQUENCY SNAPS STONE COLUMNS"
                  />
                ),
              },
              {
                id: "ch06_seismic_spectrum_chart",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-21 // RESPONSE SPECTRUM"
                    eyebrow="EARTHQUAKE ENERGY VS PISA FREQUENCY"
                    headline="SOFT CLAY DETUNES PISA BELOW PEAK SHAKE"
                    tone="deep-lab"
                  >
                    <CleanSpectrumChart
                      title="SEISMIC AMPLIFICATION SPECTRUM (HZ)"
                      peakLabel="2.8 HZ PEAK"
                      axisLabel="PISA ON SOFT CLAY: 0.96 HZ SAFE VALLEY (T = 1.04 SEC)"
                      samples={[0.12, 0.16, 0.22, 0.38, 0.65, 0.96, 0.82, 0.54, 0.34, 0.22, 0.16, 0.12]}
                      peakIndex={5}
                      width={1320}
                      height={540}
                      accent={V10_COLORS.brass}
                      theme="obsidian"
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Dynamic Soil-Structure Interaction (DSSI) 3x Period Stretch + SpecimenSpine Stage 3 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_seismic_cushion_cad3d",
                startFrame: b3[0],
                render: () => <SeismicClayCushionCad3D />,
              },
              {
                id: "ch06_clay_cushion_sim",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-22 // DSSI ISOLATION"
                    eyebrow="DYNAMIC SOIL-STRUCTURE INTERACTION"
                    headline="30 M OF CLAY STRETCHES SWING PAST 1.0 SEC"
                  >
                    <SeismicDssiResonanceSim mode="clay_cushion" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_period_splitflap_compare",
                startFrame: b3[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WORLD RECORD IN SOIL-STRUCTURE ISOLATION"
                    headline="3× LONGER VIBRATION PERIOD DETUNES QUAKES"
                    drawingNumber="CMP 18-12"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 64, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="NATURAL ROCKING PERIOD"
                        fromValue="0.35 S"
                        toValue="1.04 S"
                        flipFrame={20}
                        flipDuration={16}
                        accent="brass"
                        width={420}
                        fontSize={86}
                      />
                      <BlueprintSpecCard eyebrow="SEISMIC PHYSICS" title="GROUND WAVES ROLL RIGHT UNDERNEATH" width={660} accent="brass">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: V10_COLORS.brass }}>
                          ZERO HARMONIC LOCK-IN
                        </div>
                        <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                          STIFF 14,500-TON TUBE + COMPLIANT 30 M CLAY BASE
                        </div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 16, color: V10_COLORS.lineMuted }}>
                          HIGH-FREQUENCY QUAKES CANNOT SYNC WITH SLOW ROCKING
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_skyline_period_broll",
                startFrame: b3[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_12_tuscany_skyline_4k.mp4"
                    imageSrc="media/ep18/broll_12_poster.jpg"
                    fieldStamp="TUSCANY • 800 YEARS OF UNBROKEN SURVIVAL"
                  >
                    <BrollFloatingChart
                      title="NATURAL VIBRATION PERIOD"
                      unitLabel="SECONDS"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={150}
                      bars={[
                        { label: "Rigid Tower on Bedrock", value: 0.35, displayValue: "0.35 S", accent: true },
                        { label: "Pisa on 30m Pancone Clay", value: 1.04, displayValue: "1.04 S (3×)" },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_specimen_stage3",
                startFrame: b3[4],
                render: () => (
                  <SpecimenSpine
                    specimenCode="PISA-1173"
                    specimenName="14,500-TON MARBLE CAMPANILE"
                    stages={EP18_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.28}
                    renderSpecimenSvg={renderEp18SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Modern Base Isolators vs Medieval Accident Resolve */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_modern_vs_pisa_compare",
                startFrame: b4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="EIGHT CENTURIES AHEAD OF ITS TIME"
                    headline="THE FLAW THAT ALMOST KILLED IT KEPT IT STANDING"
                    drawingNumber="CMP 18-13"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 36, width: "100%", alignItems: "center" }}>
                      <div style={{ display: "flex", gap: 60, width: "100%", justifyContent: "center" }}>
                        <BlueprintSpecCard eyebrow="MODERN SKYSCRAPERS" title="LEAD-RUBBER BASE ISOLATORS" width={620} accent="brass">
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: V10_COLORS.brass }}>
                            MULTI-MILLION DOLLAR BEARINGS
                          </div>
                          <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                            ENGINEERED SPECIFICALLY TO STRETCH SWAY PERIOD
                          </div>
                        </BlueprintSpecCard>
                        <BlueprintSpecCard eyebrow="PISA CAMPANILE · 1173" title="30 M ACCIDENTAL CLAY CUSHION" width={620} accent="brass">
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: V10_COLORS.line }}>
                            NATURAL WORLD-RECORD DSSI
                          </div>
                          <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.lineMuted }}>
                            STABILIZED TO 3.97° • STANDING FOR CENTURIES MORE
                          </div>
                        </BlueprintSpecCard>
                      </div>
                      <svg viewBox="0 0 1300 220" style={{ width: 1300, height: 220 }}>
                        {/* Left: Modern skyscraper on laminated lead-rubber bearings */}
                        <rect x={170} y={24} width={280} height={116} fill="rgba(31,108,194,0.62)" stroke={V10_COLORS.line} strokeWidth={2.6} />
                        {[52, 82, 112].map((y) => (
                          <line key={y} x1={170} y1={y} x2={450} y2={y} stroke="rgba(248,250,253,0.45)" strokeWidth={1.6} />
                        ))}
                        {[210, 310, 410].map((bx) => (
                          <g key={bx}>
                            <rect x={bx - 24} y={140} width={48} height={36} fill="rgba(245,200,75,0.34)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
                            <line x1={bx - 24} y1={152} x2={bx + 24} y2={152} stroke={V10_COLORS.line} strokeWidth={1.6} />
                            <line x1={bx - 24} y1={164} x2={bx + 24} y2={164} stroke={V10_COLORS.line} strokeWidth={1.6} />
                          </g>
                        ))}
                        <line x1={80} y1={178} x2={540} y2={178} stroke={V10_COLORS.line} strokeWidth={2.6} />
                        <text x={310} y={206} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
                          LAMINATED STEEL + RUBBER BEARINGS
                        </text>

                        {/* Center equivalence badge */}
                        <text x={650} y={118} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill={V10_COLORS.brass}>
                          ≈ SAME PHYSICS
                        </text>

                        {/* Right: Pisa tower resting on 30m Pancone clay cushion */}
                        <g transform="translate(990, 140) rotate(4)">
                          <rect x={-52} y={-116} width={104} height={116} fill="rgba(31,108,194,0.7)" stroke={V10_COLORS.line} strokeWidth={2.6} />
                          {[-90, -64, -38].map((ty) => (
                            <line key={ty} x1={-52} y1={ty} x2={52} y2={ty} stroke={V10_COLORS.line} strokeWidth={1.6} />
                          ))}
                        </g>
                        <rect x={760} y={140} width={460} height={42} fill="rgba(245,200,75,0.22)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
                        <text x={990} y={168} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
                          30 M PANCONE CLAY NATURAL ISOLATOR (T = 1.04 S)
                        </text>
                        <line x1={760} y1={182} x2={1220} y2={182} stroke={V10_COLORS.line} strokeWidth={2.4} />
                      </svg>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_closing_pisa_broll",
                startFrame: b4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_03_pisa_cathedral_hd.mp4"
                    imageSrc="media/ep18/broll_03_poster.jpg"
                    fieldStamp="PIAZZA DEI MIRACOLI • STABLE FOR 300+ YEARS"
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
