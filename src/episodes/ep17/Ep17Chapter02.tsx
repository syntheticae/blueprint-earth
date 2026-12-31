import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { PeriodicElementTile, PrimarySourceProofCard } from "../../components/v9";
import {
  BlueprintMechanismBeat,
  CadModel3D,
  CinemaAudioBedV10,
  DimensionLine,
  DraftingDeskCompareBeat,
  DrawOnPath,
  ForceVector,
  MechanismPanel,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp17Chapter } from "./ep17Data";
import { EP17_SPECIMEN_STAGES, renderEp17SpecimenSvg } from "./Ep17Specimen";
import { BrakeDrumMesh } from "./Ep17Cad3D";
import { BrakeDrumFadeSim } from "./Ep17Sims";

const TRANS = 16;

export const Ep17Chapter02: React.FC = () => {
  const ch = getEp17Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const b0 = buildShotGrid(seqDur[0], 4);
  const b1 = buildShotGrid(seqDur[1], 4);
  const b2 = buildShotGrid(seqDur[2], 3);
  const b3 = buildShotGrid(seqDur[3], 4);
  const b4 = buildShotGrid(seqDur[4], 4);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        openingSting="audio/sfx/blueprint_unfold.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/metal_clank.wav", startFrame: b0[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[0], durationFrames: 36, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Inside an 18-wheeler's 10 cast-iron S-cam brake drums */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_freight_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_03_interstate_freight_aerial.mp4"
                    imageSrc="media/ep17/empty_alpine_pass_daylight.jpg"
                    fieldStamp="CLASS-8 18-WHEELER • 10 CAST-IRON DRUMS"
                  />
                ),
              },
              {
                id: "ch02_cold_drum_sim",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => <BrakeDrumFadeSim mode="normal" />,
              },
              {
                id: "ch02_iron_cutout_desk",
                startFrame: b0[2],
                cutAccent: "flash",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="HARDWARE ANATOMY" headline="TEN HEAVY CAST-IRON BRAKE DRUMS">
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48, width: "100%", maxWidth: 1460 }}>
                      <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
                        <Img
                          src={staticFile("media/ep17/brake_drum_cutout.png")}
                          style={{ width: 520, height: 520, objectFit: "contain", filter: "drop-shadow(0 18px 26px rgba(14,42,77,0.22))" }}
                        />
                      </div>
                      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
                        <PeriodicElementTile
                          atomicNumber={26}
                          symbol="Fe"
                          name="Gray Cast Iron"
                          compounds={["3.4% Carbon", "High Thermal Mass", "Expands +0.01 in / 100°F"]}
                          theme="light"
                          accent={V10_COLORS.paper}
                        />
                        <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.22)", padding: "24px 28px" }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, color: V10_COLORS.crimson }}>S-CAM ACTUATION</div>
                          <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 20, color: V10_COLORS.deskInk, lineHeight: 1.45 }}>
                            Compressed air drives a steel pushrod, twisting an S-cam that wedges friction shoes outward against spinning iron.
                          </div>
                        </div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch02_scam_chain_bp",
                startFrame: b0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-02A // AIR LINKAGE"
                    eyebrow="FLAT HIGHWAY OPERATION"
                    headline="AIR PRESSURE -> PUSHROD -> S-CAM -> SHOES"
                  >
                    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
                      {[
                        { x: 90, label: "01 AIR CHAMBER", val: "100 PSI" },
                        { x: 370, label: "02 PUSHROD", val: "3.2 CM" },
                        { x: 650, label: "03 S-CAM SHAFT", val: "ROTATES" },
                        { x: 930, label: "04 IRON DRUM", val: "FRICTION" },
                      ].map((blk, i) => (
                        <g key={blk.label}>
                          <rect x={blk.x} y={180} width={220} height={170} fill="rgba(22,58,102,0.65)" stroke={V10_COLORS.line} strokeWidth={2.5} />
                          <text x={blk.x + 18} y={222} fontFamily={V10_FONTS.mono} fontSize={15} fill={V10_COLORS.brass}>{blk.label}</text>
                          <text x={blk.x + 18} y={295} fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.line}>{blk.val}</text>
                          {i < 3 && <ForceVector x1={blk.x + 225} y1={265} x2={blk.x + 275} y2={265} label="" startFrame={6 + i * 5} />}
                        </g>
                      ))}
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Continuous 7% grade dumps hundreds of MJ into iron drums */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_hairpin_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_04_hairpin_mountain_pass.mp4"
                    imageSrc="media/ep17/plate_mountain_pass_semi_daylight.jpg"
                    fieldStamp="10 KM DOWNGRADE • NONSTOP GRAVITY LOAD"
                  />
                ),
              },
              {
                id: "ch02_specimen_stage1",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="RIG-40T"
                    specimenName="40-TON RUNAWAY ARREST PROFILE"
                    stages={EP17_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.58}
                    renderSpecimenSvg={renderEp17SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_thermal_cascade_bp",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-02B // HEAT SOAK"
                    eyebrow="GRAVITATIONAL ENERGY DUMP"
                    headline="HUNDREDS OF MEGAJOULES INTO TEN DRUMS"
                    mechanismPanel={
                      <MechanismPanel
                        eyebrow="CRITICAL THRESHOLD"
                        title="THERMAL OVERLOAD"
                        position="bottom-right"
                        accent
                        metrics={[
                          { label: "DESCENT LENGTH", value: "10 KM @ 7%" },
                          { label: "POTENTIAL HEAT", value: "275+ MJ", accent: true },
                          { label: "DRUM TEMP", value: "> 300°C", accent: true },
                        ]}
                      />
                    }
                  >
                    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 100 440 Q 420 420 680 280 T 1080 110" startFrame={0} durFrames={30} weight="hero" color={V10_COLORS.crimson} />
                      <line x1={100} y1={240} x2={1120} y2={240} stroke={V10_COLORS.brass} strokeWidth={2} strokeDasharray="10 8" />
                      <text x={115} y={226} fontFamily={V10_FONTS.mono} fontSize={17} fill={V10_COLORS.brass}>300°C DOUBLE-FAILURE THRESHOLD</text>
                      <DimensionLine x1={100} y1={480} x2={1080} y2={480} label="TIME RIDING BRAKE PEDAL ON STEEP GRADE" offset={20} startFrame={10} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_fade_sim_intro",
                startFrame: b1[3],
                render: () => <BrakeDrumFadeSim mode="thermal_fade" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Failure #1 — Resin binder outgassing vapor cushion */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_smoke_loupe_proof",
                startFrame: b2[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep17/plate_overheated_drum_brake_hub.jpg"
                    fieldStamp="FAILURE 01 • OUTGASSING VAPOR FADE"
                    loupe={{
                      targetX: 0.44,
                      targetY: 0.54,
                      loupeX: 0.74,
                      loupeY: 0.36,
                      loupeRadius: 155,
                      zoom: 2.5,
                      label: "BOILING RESIN GAS LAYER",
                      accent: EDITORIAL.signalCrimson,
                    }}
                  />
                ),
              },
              {
                id: "ch02_vapor_gap_bp",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-02C // GAS FADE"
                    eyebrow="MICROSCOPIC BOUNDARY LAYER"
                    headline="HOT GAS LIFTS THE SHOE OFF THE IRON"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      <rect x={140} y={120} width={960} height={110} fill="rgba(22,58,102,0.85)" stroke={V10_COLORS.line} strokeWidth={3} />
                      <text x={620} y={185} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.line}>SPINNING CAST-IRON DRUM SURFACE (315°C)</text>

                      <rect x={140} y={248} width={960} height={66} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimson} strokeWidth={2.4} strokeDasharray="10 8" />
                      <text x={620} y={288} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.crimsonText}>VAPORIZED RESIN GAS CUSHION — FRICTION COLLAPSES</text>

                      <rect x={140} y={332} width={960} height={110} fill="rgba(200,155,84,0.22)" stroke={V10_COLORS.brass} strokeWidth={3} />
                      <text x={620} y={396} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>COMPOSITE FRICTION LINING SHOE</text>
                      <ForceVector x1={620} y1={505} x2={620} y2={448} label="" accent startFrame={8} />
                      <text x={620} y={540} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.crimsonText}>HARDER PEDAL = MORE HEAT & GAS</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_gas_fade_desk",
                startFrame: b2[2],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="FRICTION COLLAPSE" headline="PRESSING HARDER MAKES GRIP WORSE">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, width: "100%", maxWidth: 1420 }}>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.22)", padding: "32px 36px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.paper }}>COLD LINING (95°C)</div>
                        <div style={{ marginTop: 12, fontFamily: V10_FONTS.condensed, fontSize: 78, fontWeight: 700, color: V10_COLORS.paper }}>0.42 μ</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Direct solid-to-solid bite against cast iron.</div>
                      </div>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(200,30,30,0.45)", padding: "32px 36px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson }}>COOKED LINING (315°C)</div>
                        <div style={{ marginTop: 12, fontFamily: V10_FONTS.condensed, fontSize: 78, fontWeight: 700, color: V10_COLORS.crimson }}>0.14 μ</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Hydroplaning on a film of boiling binder gas.</div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Failure #2 — 3D Thermal drum growth & Colorado DOT +1 cm stroke report */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_cad3d_drum",
                startFrame: b3[0],
                render: () => (
                  <CadModel3D
                    eyebrow="3D THERMAL CUTAWAY"
                    title="EXPANDING CAST-IRON DRUM"
                    drawingNumber="CAD 17-01"
                    cameraFrom={[5.8, 3.1, 7.2]}
                    cameraTo={[4.6, 2.5, 5.9]}
                    target={[0, -0.1, 0]}
                  >
                    <BrakeDrumMesh />
                  </CadModel3D>
                ),
              },
              {
                id: "ch02_cdot_primary_source",
                startFrame: b3[1],
                cutAccent: "flash",
                render: () => (
                  <PrimarySourceProofCard
                    theme="paper"
                    sourceName="COLORADO DOT & SAE 2003-01-3396"
                    dateLabel="49 CFR 393.47 • THERMAL BRAKE STUDY"
                    headline="Heated Cast-Iron Drums Outgrow Air-Chamber Pushrod Travel"
                    quoteLines={[
                      "At 600°F (315°C), radial cast-iron drum expansion",
                      "adds up to 0.40 inches (~1.0 cm) of extra pushrod stroke.",
                      "Standard Type-30 air chambers reach their hard stop at 2.0 in (5.0 cm).",
                    ]}
                    highlightPhrase="adds up to 0.40 inches (~1.0 cm) of extra pushrod stroke."
                    citation="Colorado DOT Mountain Grade Brake Studies & FMCSA Type-30 Stroke Limit"
                    pointerLabel="STROKE WALL HIT"
                  />
                ),
              },
              {
                id: "ch02_stroke_budget_desk",
                startFrame: b3[2],
                cutAccent: "punch",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="STROKE BUDGET ARITHMETIC" headline="THE 5.0 CM FEDERAL STROKE WALL">
                    <div style={{ width: "100%", maxWidth: 1420, background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.24)", padding: "38px 44px" }}>
                      <div style={{ display: "flex", height: 92, width: "100%", border: "3px solid #0E2A4D" }}>
                        <div style={{ width: "68%", background: "#0E2A4D", color: "#F4F1EA", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: V10_FONTS.mono, fontSize: 20, fontWeight: 700 }}>
                          NORMAL STROKE + WEAR (3.8 CM)
                        </div>
                        <div style={{ width: "22%", background: V10_COLORS.crimson, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: V10_FONTS.mono, fontSize: 19, fontWeight: 700 }}>
                          +1.0 CM HEAT
                        </div>
                        <div style={{ width: "10%", background: V10_COLORS.brass, color: "#111318", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700 }}>
                          WALL
                        </div>
                      </div>
                      <div style={{ marginTop: 22, display: "flex", justifyContent: "space-between", fontFamily: V10_FONTS.mono, fontSize: 18, color: V10_COLORS.deskInk, fontWeight: 700 }}>
                        <span>0.0 CM REST</span>
                        <span>3.8 CM COLD CONTACT</span>
                        <span style={{ color: V10_COLORS.crimson }}>5.0 CM HARD STEEL STOP</span>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch02_fade_sim_full",
                startFrame: b3[3],
                render: () => <BrakeDrumFadeSim mode="thermal_fade" />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: Pushrod bottoms out against solid steel — pushing empty air */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_pushrod_bottomed_bp",
                startFrame: b4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-02D // ZERO REACH"
                    eyebrow="MECHANICAL DEAD STOP"
                    headline="PUSHROD BOTTOMS OUT AGAINST STEEL"
                  >
                    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
                      <rect x={120} y={170} width={340} height={210} fill="rgba(22,58,102,0.72)" stroke={V10_COLORS.line} strokeWidth={3} />
                      <text x={290} y={282} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.line}>AIR CHAMBER</text>
                      <rect x={460} y={248} width={360} height={54} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimson} strokeWidth={3} />
                      <line x1={820} y1={140} x2={820} y2={420} stroke={V10_COLORS.crimson} strokeWidth={7} />
                      <text x={852} y={230} fontFamily={V10_FONTS.condensed} fontSize={46} fontWeight={700} fill={V10_COLORS.crimsonText}>HARD STOP</text>
                      <text x={852} y={286} fontFamily={V10_FONTS.mono} fontSize={20} fill={V10_COLORS.line}>5.0 CM MAX TRAVEL REACHED</text>
                      <DimensionLine x1={460} y1={430} x2={820} y2={430} label="ZERO MILLIMETERS LEFT" offset={20} startFrame={6} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_empty_air_desk",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="TOTAL BRAKE LOSS" headline="PUSHING AGAINST EMPTY AIR">
                    <div style={{ maxWidth: 1360, width: "100%", background: "#FFFFFF", border: "3px solid #C81E1E", padding: "44px 52px", textAlign: "center" }}>
                      <div style={{ fontFamily: V10_FONTS.mono, fontSize: 18, fontWeight: 700, color: V10_COLORS.crimson, letterSpacing: "0.12em" }}>
                        WHEN DRUM RADIUS EXCEEDS MAX SHOE REACH
                      </div>
                      <div style={{ marginTop: 14, fontFamily: V10_FONTS.condensed, fontSize: 82, fontWeight: 700, color: V10_COLORS.deskInk, lineHeight: 0.94 }}>
                        EXTRA PEDAL FORCE ADDS 0 NEWTONS
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch02_cad3d_drum_close",
                startFrame: b4[2],
                render: () => (
                  <CadModel3D
                    eyebrow="3D FAILURE LOCK"
                    title="SHOES CANNOT REACH GROWING RIM"
                    drawingNumber="CAD 17-01B"
                    cameraFrom={[4.6, 2.5, 5.9]}
                    cameraTo={[5.6, 3.3, 6.8]}
                    target={[0, 0, 0]}
                  >
                    <BrakeDrumMesh />
                  </CadModel3D>
                ),
              },
              {
                id: "ch02_runaway_bridge_bp",
                startFrame: b4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-02E // RUNAWAY STATE"
                    eyebrow="HANDOFF TO EXTERNAL ARREST"
                    headline="NOW ONLY THE ROAD CAN STOP THE TRUCK"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 100 180 L 1140 360" startFrame={0} durFrames={20} weight="hero" color={V10_COLORS.crimson} />
                      <ForceVector x1={320} y1={195} x2={920} y2={300} label="" accent startFrame={6} />
                      <text x={650} y={205} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.crimsonText}>40 TONS • 0% BRAKES • 130 KM/H</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
