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
import { BrakeDrumMesh } from "./Ep17Cad3D";
import { BrakeDrumFadeSim } from "./Ep17Sims";

const TRANS = 10;

export const Ep17Short1Vertical: React.FC = () => {
  const short = getEp17Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beats: b01_hook (~4-5s), b02_naive_fail (~18-20s), b03_mechanism (~20-23s), b04_loop_payoff (~8-10s)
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
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + b1[2], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + seqDur[1] + b2[1], durationFrames: 42, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: First-Class v10 ShortsParadoxHookV10 (X-ray scan-line wipe + snap zoom) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_paradox_hook",
                startFrame: b0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep17/broll_v01_semi_highway_v.mp4"
                    imageSrc="media/ep17/plate_overheated_drum_brake_hub.jpg"
                    eyebrow="RUNAWAY BRAKE PARADOX"
                    headline="PUSHING INTO EMPTY AIR"
                    forceLabel="315°C DRUM GROWTH"
                    targetX={560}
                    targetY={920}
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <circle cx={410} cy={430} r={220} fill="none" stroke={V10_COLORS.lineMuted} strokeWidth={3} strokeDasharray="12 10" />
                        <circle cx={410} cy={430} r={260} fill="none" stroke={V10_COLORS.crimson} strokeWidth={8} />
                        <path d="M 240 310 A 190 190 0 0 0 240 550" fill="none" stroke={V10_COLORS.brass} strokeWidth={24} strokeLinecap="round" />
                        <path d="M 580 310 A 190 190 0 0 1 580 550" fill="none" stroke={V10_COLORS.brass} strokeWidth={24} strokeLinecap="round" />
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_hook_smoke_proof",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep17/plate_overheated_drum_brake_hub.jpg"
                    fieldStamp="PEDAL FLOORED • ZERO CLAMP FORCE"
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

        {/* BEAT 02: Naive myth (just slippery) -> 10 iron drums -> 300°C vapor cushion */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_mountain_v_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_v03_mountain_pass_v.mp4"
                    imageSrc="media/ep17/plate_mountain_pass_semi_daylight.jpg"
                    fieldStamp="7% ALPINE GRADE • 10 CAST-IRON DRUMS"
                    vertical
                  />
                ),
              },
              {
                id: "s1_naive_desk",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="THE MYTH VS REALITY" headline="NOT JUST SLIPPERY BRAKES" vertical>
                    <div style={{ display: "flex", flexDirection: "column", gap: 22, width: "100%" }}>
                      <div style={{ display: "flex", justifyContent: "center" }}>
                        <Img
                          src={staticFile("media/ep17/brake_drum_cutout.png")}
                          style={{ width: 340, height: 340, objectFit: "contain" }}
                        />
                      </div>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.24)", padding: "24px 26px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, color: V10_COLORS.crimson }}>18-WHEELER HARDWARE</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: V10_COLORS.deskInk }}>10 HEAVY IRON DRUMS</div>
                        <div style={{ marginTop: 6, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Absorbing hundreds of megajoules on steep descents.</div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "s1_cold_drum_sim",
                startFrame: b1[2],
                render: () => <BrakeDrumFadeSim mode="normal" vertical />,
              },
              {
                id: "s1_heat_load_bp",
                startFrame: b1[3],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-S1A"
                    eyebrow="GRAVITY HEAT DUMP"
                    headline="TEMPS ROCKET PAST 300°C"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 80 650 Q 320 620 510 380 T 740 120" startFrame={0} durFrames={26} weight="hero" color={V10_COLORS.crimson} />
                      <line x1={80} y1={350} x2={750} y2={350} stroke={V10_COLORS.brass} strokeWidth={3} strokeDasharray="12 10" />
                      <text x={96} y={328} fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill={V10_COLORS.brass}>300°C RESIN OUTGAS LINE</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_vapor_cushion_bp",
                startFrame: b1[4],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-S1B"
                    eyebrow="TRAP 01 • GAS FADE"
                    headline="VAPOR FILM SLASHES GRIP"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      <rect x={80} y={180} width={660} height={130} fill="rgba(22,58,102,0.85)" stroke={V10_COLORS.line} strokeWidth={3} />
                      <text x={410} y={260} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.line}>315°C IRON DRUM</text>
                      <rect x={80} y={336} width={660} height={84} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimson} strokeWidth={3} strokeDasharray="10 8" />
                      <text x={410} y={388} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill={V10_COLORS.crimsonText}>BOILING RESIN GAS GAP</text>
                      <rect x={80} y={446} width={660} height={130} fill="rgba(200,155,84,0.22)" stroke={V10_COLORS.brass} strokeWidth={3} />
                      <text x={410} y={525} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>BRAKE LINING SHOE</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_iron_tile_desk",
                startFrame: b1[5],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="TRAP 02 • THERMAL GROWTH" headline="IRON PHYSICALLY GROWS WIDER" vertical>
                    <PeriodicElementTile
                      atomicNumber={26}
                      symbol="Fe"
                      name="Cast-Iron Brake Drum"
                      compounds={["+0.01 in / 100°F", "+1.0 cm Stroke @ 315°C", "Outruns the Shoe"]}
                      theme="light"
                      accent={V10_COLORS.crimson}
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

        {/* BEAT 03: Thermal drum expansion +1 cm vs 5 cm federal stroke limit */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_cad3d_drum_v",
                startFrame: b2[0],
                render: () => (
                  <CadModel3D
                    eyebrow="3D THERMAL CUTAWAY"
                    title="DRUM EXPANDS AWAY FROM SHOES"
                    drawingNumber="CAD 17-01V"
                    cameraFrom={[6.6, 3.8, 8.8]}
                    cameraTo={[5.4, 3.1, 7.5]}
                    target={[0, -0.1, 0]}
                    vertical
                  >
                    <BrakeDrumMesh />
                  </CadModel3D>
                ),
              },
              {
                id: "s1_thermal_fade_sim_v",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => <BrakeDrumFadeSim mode="thermal_fade" vertical />,
              },
              {
                id: "s1_cdot_1cm_desk",
                startFrame: b2[2],
                cutAccent: "flash",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="COLORADO HIGHWAY TEST" headline="+1.0 CM EXTRA STROKE AT 315°C" vertical>
                    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 22 }}>
                      <div style={{ background: "#FFFFFF", border: "3px solid #0E2A4D", padding: "30px 28px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.paper }}>NORMAL STROKE + WEAR</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.condensed, fontSize: 72, fontWeight: 700, color: V10_COLORS.paper }}>3.8 CM</div>
                      </div>
                      <div style={{ background: "#FFFFFF", border: "3px solid #C81E1E", padding: "30px 28px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson }}>315°C THERMAL EXPANSION</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.condensed, fontSize: 72, fontWeight: 700, color: V10_COLORS.crimson }}>+1.0 CM</div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "s1_stroke_wall_bp",
                startFrame: b2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-S1C"
                    eyebrow="FEDERAL AIR-CHAMBER RULE"
                    headline="ONLY 5.0 CM TOTAL PUSHROD TRAVEL"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      <rect x={80} y={280} width={520} height={110} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimson} strokeWidth={4} />
                      <line x1={600} y1={160} x2={600} y2={540} stroke={V10_COLORS.crimson} strokeWidth={10} />
                      <text x={340} y={350} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill={V10_COLORS.line}>5.0 CM LIMIT</text>
                      <DimensionLine x1={80} y1={510} x2={600} y2={510} label="HARD STEEL STOP" offset={26} startFrame={6} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_cad3d_close_v",
                startFrame: b2[4],
                render: () => (
                  <CadModel3D
                    eyebrow="3D FAILURE GEOMETRY"
                    title="DRUM OUTGROWS MAX SHOE REACH"
                    drawingNumber="CAD 17-01V2"
                    cameraFrom={[5.4, 3.1, 7.5]}
                    cameraTo={[6.4, 3.6, 8.5]}
                    target={[0, -0.1, 0]}
                    vertical
                  >
                    <BrakeDrumMesh />
                  </CadModel3D>
                ),
              },
              {
                id: "s1_semi_broll_v2",
                startFrame: b2[5],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_v01_semi_highway_v.mp4"
                    imageSrc="media/ep17/plate_mountain_pass_semi_daylight.jpg"
                    fieldStamp="ZERO BRAKES • 40 TONS ON STEEP GRADE"
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Seamless loop payoff back into line 1 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_bottom_out_bp",
                startFrame: b3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-S1D"
                    eyebrow="PUSHROD BOTTOMS OUT"
                    headline="ZERO GRAMS OF EXTRA FORCE"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      <ForceVector x1={120} y1={410} x2={560} y2={410} label="" accent startFrame={0} />
                      <text x={340} y={370} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill={V10_COLORS.crimsonText}>HARD METAL STOP</text>
                      <line x1={580} y1={200} x2={580} y2={620} stroke={V10_COLORS.crimson} strokeWidth={12} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_depth_hero_v",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="THERMAL BRAKE FADE • HARD STOP" headline="0% EXTRA CLAMPING FORCE" vertical>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep17/brake_drum_cutout.png")}
                        style={{ width: 380, height: 380, objectFit: "contain", filter: "drop-shadow(0 18px 24px rgba(14,42,77,0.24))" }}
                      />
                      <div style={{ width: "100%", background: "#FFFFFF", border: "3px solid #C81E1E", padding: "26px 30px", textAlign: "center" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson }}>5.0 CM AIR-CHAMBER WALL</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.condensed, fontSize: 64, fontWeight: 700, color: V10_COLORS.deskInk }}>PUSHROD BOTTOMS OUT</div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "s1_loop_back_v",
                startFrame: b3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_v03_mountain_pass_v.mp4"
                    imageSrc="media/ep17/plate_overheated_drum_brake_hub.jpg"
                    fieldStamp="PUSHING AGAINST EMPTY AIR..."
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

// Keep matchCutZoom available cleanly
void matchCutZoom;
