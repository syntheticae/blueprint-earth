import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { EDITORIAL } from "../../design/tokens";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  CinemaAudioBedV10,
  DrawOnPath,
  ForceVector,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp18Short } from "./ep18Data";
import { PisaHollowCylinderCad3D, SeismicClayCushionCad3D } from "./Ep18Cad3D";
import { SeismicDssiResonanceSim } from "./Ep18Sims";

const TRANS = 10;

export const Ep18Short2Vertical: React.FC = () => {
  const short = getEp18Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations ~[5.7s, 22.9s, 23.6s, 4.6s] -> shot grids keep every single hold <= 3.6s!
  const b0 = buildShotGrid(seqDur[0], 2);
  const b1 = buildShotGrid(seqDur[1], 7);
  const b2 = buildShotGrid(seqDur[2], 7);
  const b3 = buildShotGrid(seqDur[3], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmFile={short.bgmFile}
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/sub_drop.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + b1[4], durationFrames: 36, volume: 0.14 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + b2[2], durationFrames: 34, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — 4 Major Earthquakes Shattered Tuscany, Pisa Never Fell */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_seismic_paradox_hook",
                startFrame: b0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep18/broll_v02_pisa_piazza_v.mp4"
                    imageSrc="media/ep18/broll_v02_poster.jpg"
                    eyebrow="EARTHQUAKE PARADOX"
                    headline="4 QUAKES • 0 COLLAPSE"
                    forceLabel="SOFT CLAY ISOLATOR"
                    counterFrom="0.35 S"
                    counterTo="1.04 S"
                    targetX={540}
                    targetY={860}
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "88%", height: "88%" }}>
                        {/* Placed cleanly in upper-middle band (y=120..440) well above split-tension cards! */}
                        <line x1={60} y1={240} x2={760} y2={240} stroke="rgba(248,250,253,0.32)" strokeWidth={1.6} strokeDasharray="8 6" />
                        <path
                          d="M 60 240 L 110 175 L 160 305 L 210 170 L 260 310 L 310 175 L 360 305 L 410 240"
                          fill="none"
                          stroke={V10_COLORS.crimsonText}
                          strokeWidth={5}
                        />
                        <path
                          d="M 410 240 Q 500 185 585 240 T 760 240"
                          fill="none"
                          stroke={V10_COLORS.brass}
                          strokeWidth={6}
                        />
                        <text x={235} y={144} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.crimsonText}>
                          BEDROCK · 0.35 S SNAP
                        </text>
                        <text x={585} y={144} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.brass}>
                          PISA CLAY · 1.04 S DETUNED
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_tuscany_quake_proof",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep18/plate_pisa_tuscany_seismic.jpg"
                    fieldStamp="FOUR STRONG TUSCAN QUAKES SINCE 1280"
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Rigid Bedrock 0.35s Fast Shake Matches Italian Seismic Pulse -> Resonance Snap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_stone_cylinder_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_v03_italian_stone_v.mp4"
                    imageSrc="media/ep18/broll_v03_poster.jpg"
                    fieldStamp="58-METER HOLLOW MARBLE CYLINDER • 1280 QUAKE"
                    vertical
                  />
                ),
              },
              {
                id: "s2_hollow_cad_v",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => <PisaHollowCylinderCad3D vertical />,
              },
              {
                id: "s2_bedrock_resonance_sim_v",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-S2A"
                    eyebrow="RIGID BEDROCK TRAP"
                    headline="HARD ROCK LOCKS INTO QUAKE RESONANCE"
                    tone="deep-lab"
                    vertical
                  >
                    <SeismicDssiResonanceSim mode="bedrock_snap" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_035s_rhythm_compare_v",
                startFrame: b1[3],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NATURAL VIBRATION PERIOD"
                    headline="0.35 S SWING MATCHES SEISMIC WAVES"
                    drawingNumber="CMP 18-S6"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 34, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="RIGID TOWER ON BEDROCK"
                        fromValue="2.8 HZ"
                        toValue="0.35 S"
                        flipFrame={10}
                        flipDuration={14}
                        accent="crimson"
                        width={540}
                        fontSize={96}
                      />
                      <BlueprintSpecCard eyebrow="RESONANCE AMPLIFICATION" title="EVERY WAVE ADDS ENERGY" width={800} accent="crimson">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 50, fontWeight: 700, color: V10_COLORS.crimsonText }}>
                          MORTAR JOINTS EXPLODE APART
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_marble_crack_loupe_v",
                startFrame: b1[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep18/plate_pisa_marble_crack_macro.jpg"
                    fieldStamp="BRITTLE MASONRY • SNAPS LIKE DRY CHALK"
                    vertical
                    loupe={{
                      targetX: 0.65,
                      targetY: 0.68,
                      loupeX: 0.36,
                      loupeY: 0.36,
                      loupeRadius: 145,
                      zoom: 2.3,
                      label: "RESONANCE FRACTURE",
                      accent: EDITORIAL.signalCrimson,
                    }}
                  />
                ),
              },
              {
                id: "s2_wave_match_bp_v",
                startFrame: b1[5],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-S2B"
                    eyebrow="FREQUENCY COLLISION"
                    headline="FAST GROUND SHAKE = FAST TOWER SNAP"
                    tone="deep-lab"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      {/* Standing-wave resonance envelope + rigid stone tower silhouette visible from Frame 0 */}
                      <path
                        d="M 60 280 Q 240 120 410 110 T 760 280 Q 580 440 410 450 T 60 280 Z"
                        fill="rgba(217,38,38,0.16)"
                        stroke="rgba(255,92,92,0.45)"
                        strokeWidth={2}
                        strokeDasharray="10 6"
                      />
                      <line x1={60} y1={280} x2={760} y2={280} stroke="rgba(248,250,253,0.35)" strokeWidth={1.6} />
                      {/* Ghosted full seismic wave + animated bright crimson trace */}
                      <path
                        d="M 60 280 L 120 170 L 180 390 L 240 160 L 300 400 L 360 150 L 420 410 L 480 140 L 540 420 L 600 130 L 660 430 L 760 280"
                        fill="none"
                        stroke="rgba(255,92,92,0.42)"
                        strokeWidth={4}
                      />
                      <DrawOnPath
                        d="M 60 280 L 120 170 L 180 390 L 240 160 L 300 400 L 360 150 L 420 410 L 480 140 L 540 420 L 600 130 L 660 430 L 760 280"
                        startFrame={0}
                        durFrames={18}
                        weight="hero"
                        color={V10_COLORS.crimsonText}
                      />
                      {/* Fractured stone block visual anchor */}
                      <rect x={140} y={500} width={540} height={84} fill="rgba(217,38,38,0.22)" stroke={V10_COLORS.crimsonText} strokeWidth={3} />
                      <path d="M 390 500 L 418 528 L 394 556 L 426 584" fill="none" stroke={V10_COLORS.line} strokeWidth={4} />
                      <text x={410} y={644} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill={V10_COLORS.crimsonText}>
                        PEAK SEISMIC RESONANCE (2.8 HZ)
                      </text>
                      <text x={410} y={696} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fill={V10_COLORS.line}>
                        RIGID BEDROCK TRANSMITS FULL SHOCK
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_pancone_core_v",
                startFrame: b1[6],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep18/plate_pisa_pancone_clay_core.jpg"
                    fieldStamp="THE SECRET: 30 METERS OF SOFT PANCONE CLAY"
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Payoff — 2018 Bristol / Roma Tre World-Record DSSI (>1.0s Period Cushion) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_pisa_tower_v_broll",
                startFrame: b2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_v01_pisa_tower_v.mp4"
                    imageSrc="media/ep18/broll_v01_poster.jpg"
                    fieldStamp="2018 STUDY • BRISTOL & ROMA TRE ENGINEERS"
                    vertical
                  />
                ),
              },
              {
                id: "s2_dssi_cad_v",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => <SeismicClayCushionCad3D vertical />,
              },
              {
                id: "s2_dssi_cushion_sim_v",
                startFrame: b2[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-S2C"
                    eyebrow="DYNAMIC SOIL-STRUCTURE INTERACTION"
                    headline="SOFT CLAY ACTS LIKE A RUBBER DAMPER"
                    vertical
                  >
                    <SeismicDssiResonanceSim mode="clay_cushion" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_period_stretch_compare_v",
                startFrame: b2[3],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WORLD-RECORD DSSI SHIFT"
                    headline="ROCKING PERIOD STRETCHED OVER 3×"
                    drawingNumber="CMP 18-S7"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 34, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="PISA NATURAL SWING PERIOD"
                        fromValue="0.35 S"
                        toValue="1.04 S"
                        flipFrame={10}
                        flipDuration={14}
                        accent="brass"
                        width={540}
                        fontSize={96}
                      />
                      <BlueprintSpecCard eyebrow="FREQUENCY DETUNING" title="PAST ONE FULL SECOND PER SWING" width={800} accent="brass">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 50, fontWeight: 700, color: V10_COLORS.brass }}>
                          HIGH-FREQUENCY QUAKES CAN&apos;T SYNC UP
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_spectrum_chart_v",
                startFrame: b2[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-S2D"
                    eyebrow="SEISMIC RESPONSE SPECTRUM"
                    headline="DETUNED FAR BELOW PEAK QUAKE FORCE"
                    vertical
                  >
                    <StagedBlueprintChart
                      title="SEISMIC FORCE VS SWING PERIOD (S)"
                      subtitle="RELATIVE AMPLIFICATION (G)"
                      width={820}
                      height={540}
                      maxValue={1.15}
                      calloutText="-75% FORCE"
                      calloutFrame={22}
                      series={[
                        {
                          name: "QUAKE AMPLIFICATION",
                          color: V10_COLORS.crimsonText,
                          revealStartFrame: 4,
                          revealDurationFrames: 24,
                          points: [
                            { label: "0.1S", value: 0.45, displayValue: "0.45G" },
                            { label: "0.35S", value: 1.0, displayValue: "PEAK" },
                            { label: "0.65S", value: 0.58, displayValue: "0.58G" },
                            { label: "1.04S", value: 0.24, displayValue: "PISA" },
                            { label: "1.4S", value: 0.18, displayValue: "0.18G" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_rubber_bearing_bp_v",
                startFrame: b2[5],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-S2E"
                    eyebrow="ACCIDENTAL BASE ISOLATION"
                    headline="30 M CLAY = GIANT SHOCK ABSORBER"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      <rect x={110} y={500} width={600} height={150} fill="rgba(245,200,75,0.2)" stroke={V10_COLORS.brass} strokeWidth={3.5} />
                      <text x={410} y={585} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                        30 M COMPLIANT PANCONE CLAY
                      </text>
                      <g transform="translate(410, 500) rotate(4)">
                        <rect x={-96} y={-340} width={192} height={340} fill="rgba(31,108,194,0.68)" stroke={V10_COLORS.line} strokeWidth={3} />
                      </g>
                      <ForceVector x1={90} y1={720} x2={730} y2={720} label="WAVES ROLL RIGHT UNDERNEATH" startFrame={6} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_dssi_cad_close_v",
                startFrame: b2[6],
                render: () => <SeismicClayCushionCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Seamless Loop Back Into Line 1 (Zero Promo Outro) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_waves_roll_under_v",
                startFrame: b3[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE ULTIMATE IRONY"
                    headline="SOFT CLAY SAVED WHAT IT NEARLY DOOMED"
                    drawingNumber="CMP 18-S8"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "center", width: "100%" }}>
                      <Img
                        src={staticFile("media/ep18/cutout_pisa_tower_3d.png")}
                        style={{ width: 380, height: 450, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(6,24,52,0.58))" }}
                      />
                      <svg viewBox="0 0 820 174" style={{ width: 820, height: 174 }}>
                        <rect x={60} y={10} width={700} height={54} fill="rgba(245,200,75,0.22)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
                        <text x={410} y={44} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
                          30 M SOFT PANCONE CLAY SHOCK ABSORBER
                        </text>
                        <path
                          d="M 60 104 Q 160 80 260 104 T 460 104 T 660 104 T 760 104"
                          fill="none"
                          stroke={V10_COLORS.line}
                          strokeWidth={3.5}
                          strokeDasharray="10 6"
                        />
                        <text x={410} y={158} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.lineMuted}>
                          HIGH-FREQUENCY SEISMIC WAVES ROLL HARMLESSLY UNDERNEATH
                        </text>
                      </svg>
                      <BlueprintSpecCard eyebrow="WORLD-RECORD DSSI" title="T = 1.04 S NATURAL DETUNING" width={780} accent="brass">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 48, fontWeight: 700, color: V10_COLORS.brass }}>
                          UNTOUCHED BY 4 STRONG QUAKES
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_loop_back_v",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep18/broll_v02_poster.jpg"
                    fieldStamp="EXPLAINING HOW..."
                    vertical
                  />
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

void matchCutZoom;
