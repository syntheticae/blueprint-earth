import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { PeriodicElementTile } from "../../components/v9";
import {
  BlueprintMechanismBeat,
  CadModel3D,
  CinemaAudioBedV10,
  DimensionLine,
  DraftingDeskCompareBeat,
  DrawOnPath,
  ForceVector,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp17Short } from "./ep17Data";
import { GravelTroughMesh } from "./Ep17Cad3D";
import { EmasCellularCrushSim, GranularInterlockSim, PeaGravelBowWaveSim } from "./Ep17Sims";

const TRANS = 10;

export const Ep17Short2Vertical: React.FC = () => {
  const short = getEp17Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const b0 = buildShotGrid(seqDur[0], 2);
  const b1 = buildShotGrid(seqDur[1], 6);
  const b2 = buildShotGrid(seqDur[2], 6);
  const b3 = buildShotGrid(seqDur[3], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmFile={short.bgmFile}
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + b1[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + seqDur[1] + b2[2], durationFrames: 42, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: First-Class v10 ShortsParadoxHookV10 (split-tension 0.05 R -> 0.25 R) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_paradox_hook",
                startFrame: b0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep17/broll_v02_pebbles_macro_v.mp4"
                    imageSrc="media/ep17/plate_gravel_bed_trough_daylight.jpg"
                    eyebrow="GRANULAR PHYSICS PARADOX"
                    headline="SMOOTH PEBBLES BEAT ROCK 5×"
                    forceLabel="25% ROLLING DRAG"
                    counterFrom="5% ROCK"
                    counterTo="25% PEBBLES"
                    targetX={540}
                    targetY={900}
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        {Array.from({ length: 15 }, (_, i) => {
                          const col = i % 5;
                          const row = Math.floor(i / 5);
                          return (
                            <circle
                              key={i}
                              cx={190 + col * 110 + (row % 2) * 45}
                              cy={260 + row * 115}
                              r={44}
                              fill="none"
                              stroke={row === 0 ? V10_COLORS.crimson : V10_COLORS.brass}
                              strokeWidth={3.5}
                            />
                          );
                        })}
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_hook_trough_proof",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep17/plate_gravel_bed_trough_daylight.jpg"
                    fieldStamp="SMOOTH PEBBLES • 5× STRONGER DRAG"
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

        {/* BEAT 02: Why jagged crushed rock fails — locks into a 5% drag crust */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_mountain_pass_v",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_v03_mountain_pass_v.mp4"
                    imageSrc="media/ep17/plate_mountain_pass_semi_daylight.jpg"
                    fieldStamp="40-TON AXLE LOAD ON QUARRY STONE"
                    vertical
                  />
                ),
              },
              {
                id: "s2_crushed_rock_desk",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="WHY IT SOUNDS BACKWARD" headline="SHARP ROCK LOCKS INTO PAVEMENT" vertical>
                    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20 }}>
                      <div style={{ background: "#FFFFFF", border: "3px solid #C81E1E", padding: "28px 28px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson }}>JAGGED CRUSHED ROCK</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.condensed, fontSize: 78, fontWeight: 700, color: V10_COLORS.crimson }}>5% DRAG</div>
                        <div style={{ marginTop: 6, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Sharp corners wedge like puzzle pieces — tires skate on top.</div>
                      </div>
                      <div style={{ background: "#FFFFFF", border: "3px solid #0E2A4D", padding: "28px 28px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.paper }}>SMOOTH RIVER PEBBLES</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.condensed, fontSize: 78, fontWeight: 700, color: V10_COLORS.paper }}>25% DRAG</div>
                        <div style={{ marginTop: 6, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Stones roll aside — axles plunge 50 cm deep.</div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "s2_interlock_sim_v",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => <GranularInterlockSim vertical />,
              },
              {
                id: "s2_crust_bp_v",
                startFrame: b1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-S2A"
                    eyebrow="FORCE-CHAIN JAMMING"
                    headline="40 TONS SQUEEZE ROCK SOLID"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      <line x1={70} y1={405} x2={750} y2={405} stroke={V10_COLORS.crimson} strokeWidth={7} />
                      <ForceVector x1={120} y1={350} x2={690} y2={350} label="" accent startFrame={4} />
                      <text x={410} y={310} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill={V10_COLORS.crimsonText}>
                        TIRES SKATE AT 5% DRAG
                      </text>
                      <DimensionLine x1={110} y1={510} x2={710} y2={510} label="RIGID INTERLOCKING CRUST" offset={24} startFrame={8} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_pebbles_macro_v",
                startFrame: b1[4],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep17/plate_pebbles_macro_daylight.jpg"
                    fieldStamp="WASHED QUARTZ • 10–19 MM • ZERO SAND"
                    vertical
                  />
                ),
              },
              {
                id: "s2_si_tile_desk",
                startFrame: b1[5],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="HIGHWAY SPEC" headline="ONE UNIFORM SIZE — ZERO SAND" vertical>
                    <PeriodicElementTile
                      atomicNumber={14}
                      symbol="Si"
                      name="Rounded River Quartz"
                      compounds={["1–2 cm Uniform Grade", "0% Fine Sand", "Acts Like Glass Marbles"]}
                      theme="light"
                      accent={V10_COLORS.paper}
                    />
                  </DraftingDeskCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Pea gravel plunge 50 cm -> bow wave -> 25% rolling resistance (20x asphalt) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_pebbles_broll_v2",
                startFrame: b2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_v02_pebbles_macro_v.mp4"
                    imageSrc="media/ep17/plate_pebbles_macro_daylight.jpg"
                    fieldStamp="FLUIDIZED PEBBLE BED • GLASS MARBLES"
                    vertical
                  />
                ),
              },
              {
                id: "s2_bow_wave_sim_v",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => <PeaGravelBowWaveSim vertical />,
              },
              {
                id: "s2_cad3d_trough_v",
                startFrame: b2[2],
                cutAccent: "flash",
                render: () => (
                  <CadModel3D
                    eyebrow="3D ARRESTER CUTAWAY"
                    title="50 CM AXLE SINK & BOW WAVE"
                    drawingNumber="CAD 17-02V"
                    cameraFrom={[7.6, 4.6, 9.4]}
                    cameraTo={[6.4, 3.8, 8.1]}
                    target={[0, -0.1, 0.2]}
                    vertical
                  >
                    <GravelTroughMesh />
                  </CadModel3D>
                ),
              },
              {
                id: "s2_25pct_bars_bp",
                startFrame: b2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-S2B"
                    eyebrow="AASHTO ROLLING DRAG"
                    headline="20× HIGHER THAN ASPHALT"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      {[
                        { y: 180, lbl: "ASPHALT • 1.2%", w: 54, acc: false },
                        { y: 330, lbl: "CRUSHED ROCK • 5.0%", w: 170, acc: false },
                        { y: 480, lbl: "PEA GRAVEL • 25.0%", w: 640, acc: true },
                      ].map((r) => (
                        <g key={r.lbl}>
                          <text x={80} y={r.y - 16} fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill={r.acc ? V10_COLORS.crimsonText : V10_COLORS.line}>{r.lbl}</text>
                          <rect x={80} y={r.y} width={r.w} height={68} fill={r.acc ? V10_COLORS.crimsonGlow : "rgba(22,58,102,0.75)"} stroke={r.acc ? V10_COLORS.crimson : V10_COLORS.lineMuted} strokeWidth={3} />
                        </g>
                      ))}
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_halfg_desk",
                startFrame: b2[4],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="SAFE ARREST RESULT" headline="0.45 G STOP • ZERO ROLLBACK" vertical>
                    <div style={{ width: "100%", background: "#FFFFFF", border: "3px solid #0E2A4D", padding: "36px 32px", textAlign: "center" }}>
                      <div style={{ fontFamily: V10_FONTS.mono, fontSize: 18, fontWeight: 700, color: V10_COLORS.crimson }}>BURIED AXLES LOCK PERMANENTLY</div>
                      <div style={{ marginTop: 12, fontFamily: V10_FONTS.condensed, fontSize: 92, fontWeight: 700, color: V10_COLORS.paper }}>188 M</div>
                      <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 19, color: "#3A4656" }}>Calm half-G stop from 130 km/h with zero highway rollback.</div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "s2_trough_bp_v",
                startFrame: b2[5],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-S2C"
                    eyebrow="TAPERED 1.0 M TROUGH"
                    headline="SACRIFICIAL ENERGY SPONGE"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 80 340 L 740 340" startFrame={0} durFrames={18} weight="standard" color={V10_COLORS.lineMuted} />
                      <DrawOnPath d="M 110 365 L 400 540 L 740 540" startFrame={4} durFrames={22} weight="hero" color={V10_COLORS.brass} />
                      <DimensionLine x1={480} y1={340} x2={480} y2={540} label="1.0 M DEPTH" offset={55} startFrame={10} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Same physics stops 26 overrunning airplanes -> seamless loop back into line 1 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_emas_sim_v",
                startFrame: b3[0],
                render: () => <EmasCellularCrushSim vertical />,
              },
              {
                id: "s2_emas_runway_v",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep17/plate_airport_emas_runway_daylight.jpg"
                    fieldStamp="FAA EMAS • 26 AIRCRAFT SAVED"
                    vertical
                  />
                ),
              },
              {
                id: "s2_loop_depth_v",
                startFrame: b3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-S2D"
                    eyebrow="SACRIFICIAL PHYSICS"
                    headline="ENGINEERED TO GIVE WAY"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      {Array.from({ length: 15 }, (_, i) => {
                        const col = i % 5;
                        const row = Math.floor(i / 5);
                        return (
                          <circle
                            key={i}
                            cx={190 + col * 110 + (row % 2) * 45}
                            cy={240 + row * 120}
                            r={44}
                            fill={row === 0 ? V10_COLORS.crimsonGlow : "rgba(200,155,84,0.18)"}
                            stroke={row === 0 ? V10_COLORS.crimson : V10_COLORS.brass}
                            strokeWidth={3.5}
                          />
                        );
                      })}
                      <text x={410} y={660} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={48} fontWeight={700} fill={V10_COLORS.line}>
                        SMOOTH PEBBLES WIN 5 TO 1
                      </text>
                    </svg>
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

// Keep matchCutZoom available cleanly
void matchCutZoom;
