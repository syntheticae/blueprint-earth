import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  KineticPhraseSlam,
  MultiAngleShotDirector,
  SplitCompareReveal,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { Blueprint3DFieldStage } from "../../components/v9";
import {
  BlueprintMechanismBeat,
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
import { BrakeDrumFadeSim, PeaGravelBowWaveSim } from "./Ep17Sims";

const TRANS = 16;

export const Ep17Chapter01: React.FC = () => {
  const ch = getEp17Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const b0 = buildShotGrid(seqDur[0], 5);
  const b1 = buildShotGrid(seqDur[1], 5);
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
        openingSting="audio/sfx/chapter_sting.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/breaker_snap.wav", startFrame: b0[1], durationFrames: 36, volume: 0.14 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + b1[1], durationFrames: 32, volume: 0.12 },
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[1], durationFrames: 48, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Signature SplitCompareReveal cold open + rapid cuts in 0-30s */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_split_compare_open",
                startFrame: b0[0],
                render: () => (
                  <SplitCompareReveal
                    leftVideoSrc="media/ep17/broll_01_semi_oregon_highway.mp4"
                    leftImageSrc="media/ep17/plate_mountain_pass_semi_daylight.jpg"
                    rightImageSrc="media/ep17/plate_gravel_bed_trough_daylight.jpg"
                    leftTag="40-TON RUNAWAY • 130 KM/H"
                    rightTag="LOOSE PEA GRAVEL PIT"
                    headline="NO BRAKES. ONE TRENCH."
                  />
                ),
              },
              {
                id: "ch01_smoke_axle_loupe",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep17/plate_overheated_drum_brake_hub.jpg"
                    fieldStamp="REAR AXLE THERMAL FADE • COLORADO PASS"
                    loupe={{
                      targetX: 0.48,
                      targetY: 0.56,
                      loupeX: 0.75,
                      loupeY: 0.36,
                      loupeRadius: 155,
                      zoom: 2.3,
                      label: "315°C DRUM SMOKE",
                      accent: EDITORIAL.signalCrimson,
                    }}
                  />
                ),
              },
              {
                id: "ch01_grade_vector_bp",
                startFrame: b0[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-00 // GRADE DROP"
                    eyebrow="MOUNTAIN DESCENT PHYSICS"
                    headline="STEEL GUARDRAILS CANNOT HOLD 40 TONS"
                    mechanismPanel={
                      <MechanismPanel
                        eyebrow="RUNAWAY ENVELOPE"
                        title="CLASS-8 FREIGHT RIG"
                        position="bottom-right"
                        accent
                        metrics={[
                          { label: "GROSS MASS", value: "40,000 KG" },
                          { label: "DOWNGRADE", value: "7% SLOPE", accent: true },
                          { label: "BRAKE AUTHORITY", value: "0%", accent: true },
                        ]}
                      />
                    }
                  >
                    <svg viewBox="0 0 1240 600" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 80 120 L 1120 420" startFrame={0} durFrames={22} weight="hero" color={V10_COLORS.line} />
                      <DrawOnPath d="M 80 420 L 1120 420" startFrame={4} durFrames={20} weight="hairline" color={V10_COLORS.lineMuted} dasharray="10 8" />
                      <g transform="translate(490, 224) rotate(16)">
                        <rect x={-120} y={-68} width={170} height={56} fill="rgba(22,58,102,0.8)" stroke={V10_COLORS.line} strokeWidth={2.8} />
                        <path d="M 56 -64 L 106 -64 L 128 -36 L 128 -12 L 56 -12 Z" fill="rgba(22,58,102,0.92)" stroke={V10_COLORS.line} strokeWidth={2.8} />
                        {[-88, -56, 74, 112].map((wx) => (
                          <circle key={wx} cx={wx} cy={-4} r={14} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimson} strokeWidth={2.6} />
                        ))}
                      </g>
                      <ForceVector x1={650} y1={240} x2={890} y2={310} label="" accent startFrame={10} />
                      <text x={820} y={248} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.crimsonText}>GRAVITY THRUST +27 KN</text>
                      <DimensionLine x1={160} y1={450} x2={1060} y2={450} label="CONTINUOUS 7% ALPINE DOWNGRADE" offset={24} startFrame={12} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_pass_broll",
                startFrame: b0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_02_mountain_pass_highway.mp4"
                    imageSrc="media/ep17/plate_mountain_pass_semi_daylight.jpg"
                    fieldStamp="ALPINE GRADE • ZERO MARGIN FOR ERROR"
                  />
                ),
              },
              {
                id: "ch01_specimen_stage0",
                startFrame: b0[4],
                render: () => (
                  <SpecimenSpine
                    specimenCode="RIG-40T"
                    specimenName="40-TON RUNAWAY ARREST PROFILE"
                    stages={EP17_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.26}
                    renderSpecimenSvg={renderEp17SpecimenSvg}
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

        {/* BEAT 02: Naive expectation vs loose gravel exit lane */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_trough_loupe",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep17/plate_gravel_bed_trough_daylight.jpg"
                    fieldStamp="EMERGENCY ESCAPE RAMP • UNCONSOLIDATED BED"
                    loupe={{
                      targetX: 0.56,
                      targetY: 0.62,
                      loupeX: 0.76,
                      loupeY: 0.34,
                      loupeRadius: 150,
                      zoom: 2.4,
                      label: "1.0 M DEEP LOOSE STONES",
                      accent: EDITORIAL.oxidizedBrass,
                    }}
                  />
                ),
              },
              {
                id: "ch01_naive_vs_real_desk",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="THE PARADOX" headline="WHY A GRAVEL PIT BEATS A WALL">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44, width: "100%", maxWidth: 1460 }}>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.22)", borderTop: `6px solid ${V10_COLORS.crimson}`, padding: "36px 40px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson, letterSpacing: "0.1em" }}>INSTINCTIVE FEAR</div>
                        <div style={{ marginTop: 12, fontFamily: V10_FONTS.condensed, fontSize: 56, fontWeight: 700, color: V10_COLORS.deskInk, lineHeight: 0.96 }}>BLAST STRAIGHT THROUGH</div>
                        <div style={{ marginTop: 18, fontFamily: V10_FONTS.mono, fontSize: 21, color: "#3A4656", lineHeight: 1.45 }}>
                          Loose river stones look fragile beside 40 tons of speeding steel.
                        </div>
                      </div>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.22)", borderTop: `6px solid ${V10_COLORS.paper}`, padding: "36px 40px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.paper, letterSpacing: "0.1em" }}>FIELD REALITY</div>
                        <div style={{ marginTop: 12, fontFamily: V10_FONTS.condensed, fontSize: 56, fontWeight: 700, color: V10_COLORS.deskInk, lineHeight: 0.96 }}>WALK OUT UNSCRATCHED</div>
                        <div style={{ marginTop: 18, fontFamily: V10_FONTS.mono, fontSize: 21, color: "#3A4656", lineHeight: 1.45 }}>
                          Tires plunge 50 cm deep, arresting the entire rig smoothly at 0.45 G.
                        </div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch01_depth_layered_semi",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep17/empty_alpine_pass_daylight.jpg"
                    fgCutoutSrc="media/ep17/semi_tractor_cutout.png"
                    giantBackText="40 TONS"
                    giantBackColor={EDITORIAL.boneWhite}
                    giantBackOpacity={0.92}
                    giantFontSize={310}
                    giantTopPx={180}
                    topEyebrow="RUNAWAY ESCAPE PHYSICS"
                    topHeadline="STEERING OFF THE HIGHWAY ON PURPOSE"
                    topAccentColor={EDITORIAL.signalCrimson}
                    lightingMode="daylight"
                    fgWidthPx={1040}
                    fgBottomPx={-24}
                  />
                ),
              },
              {
                id: "ch01_ramp_geometry_bp",
                startFrame: b1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-01A // RAMP LAYOUT"
                    eyebrow="HIGHWAY ESCAPE GEOMETRY"
                    headline="TANGENT EXIT OFF STEEP CURVES"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 80 180 Q 460 190 740 310 T 1140 480" startFrame={0} durFrames={24} weight="standard" color={V10_COLORS.lineMuted} />
                      <DrawOnPath d="M 410 212 L 1100 186" startFrame={8} durFrames={26} weight="hero" color={V10_COLORS.line} />
                      <rect x={440} y={168} width={650} height={38} fill="rgba(22,58,102,0.7)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
                      <ForceVector x1={230} y1={186} x2={460} y2={192} label="STRAIGHT TANGENT ENTRY" accent startFrame={12} />
                      <DimensionLine x1={440} y1={120} x2={1090} y2={120} label="190 M GRAVEL ARRESTER BED + SERVICE LANE" offset={-20} startFrame={16} />
                      <text x={850} y={420} fontFamily={V10_FONTS.mono} fontSize={18} fill={V10_COLORS.lineMuted}>MAIN HIGHWAY CURVE BELOW</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_zero_fee_desk",
                startFrame: b1[4],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="PUBLIC SAFETY POLICY" headline="STATE HIGHWAYS CHARGE ZERO DOLLARS">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, width: "100%", maxWidth: 1460 }}>
                      {[
                        { tag: "ENTRY FEE", big: "$0", note: "Never penalized for choosing the escape ramp" },
                        { tag: "DRIVER OUTCOME", big: "SURVIVES", note: "Controlled 0.45 G stop protects the cab" },
                        { tag: "RE-FLUFF CREW", big: "2 HRS", note: "Heavy loader restores the loose bed for the next rig" },
                      ].map((card) => (
                        <div key={card.tag} style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.22)", padding: "32px 28px" }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, color: V10_COLORS.crimson, letterSpacing: "0.1em" }}>{card.tag}</div>
                          <div style={{ marginTop: 14, fontFamily: V10_FONTS.condensed, fontSize: 74, fontWeight: 700, color: V10_COLORS.paper, lineHeight: 0.94 }}>{card.big}</div>
                          <div style={{ marginTop: 14, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656", lineHeight: 1.4 }}>{card.note}</div>
                        </div>
                      ))}
                    </div>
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

        {/* BEAT 03: I-70 Colorado real-world catch statistics */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_i70_stats_desk",
                startFrame: b2[0],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="COLORADO DOT LEDGER" headline="INTERSTATE 70 SAVES RIGS EVERY MONTH">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, width: "100%", maxWidth: 1440 }}>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.24)", padding: "38px 42px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson }}>LOWER STRAIGHT CREEK RAMP</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 112, fontWeight: 700, color: V10_COLORS.paper, lineHeight: 0.9 }}>75</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 20, color: "#2D3B4D" }}>RUNAWAY TRUCKS CAUGHT IN 5 YEARS</div>
                      </div>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.24)", padding: "38px 42px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.paper }}>COLORADO STATEWIDE (1 YEAR)</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 112, fontWeight: 700, color: V10_COLORS.crimson, lineHeight: 0.9 }}>44</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 20, color: "#2D3B4D" }}>HEAVY RIGS STOPPED WITHOUT FATAL CRASHES</div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch01_i70_profile_bp",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-01B // I-70 PROFILE"
                    eyebrow="WEST OF DENVER • ROCKY MOUNTAINS"
                    headline="11 KILOMETERS OF NONSTOP 7% DROP"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 90 120 L 420 215 L 800 335 L 1140 445" startFrame={0} durFrames={28} weight="hero" color={V10_COLORS.line} />
                      <circle cx={90} cy={120} r={10} fill={V10_COLORS.brass} />
                      <text x={112} y={114} fontFamily={V10_FONTS.mono} fontSize={18} fill={V10_COLORS.line}>EISENHOWER TUNNEL • 3,400 M</text>
                      <circle cx={680} cy={297} r={11} fill={V10_COLORS.crimson} />
                      <text x={706} y={288} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.crimsonText}>LOWER STRAIGHT CREEK RAMP (75 CATCHES)</text>
                      <DimensionLine x1={90} y1={485} x2={1140} y2={485} label="700+ METERS VERTICAL ELEVATION LOSS" offset={22} startFrame={10} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_pass_plate_proof",
                startFrame: b2[2],
                render: () => (
                  <AbsoluteFill>
                    <RealWorldProofBeat
                      imageSrc="media/ep17/plate_mountain_pass_semi_daylight.jpg"
                      fieldStamp="I-70 CORRIDOR • 44 RUNAWAY CATCHES / YEAR"
                    />
                    <KineticPhraseSlam
                      phrase="75 SAVES ON ONE RAMP"
                      eyebrow="COLORADO I-70 RECORD"
                      accent={EDITORIAL.oxidizedBrass}
                      align="left"
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: 23 MJ kinetic energy analogy */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_ke_equation_bp",
                startFrame: b3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-01C // KINETIC ENERGY"
                    eyebrow="THE UNSTOPPABLE ENERGY BUDGET"
                    headline="23 MEGAJOULES AT 130 KM/H"
                    mechanismPanel={
                      <MechanismPanel
                        eyebrow="KINETIC FORMULA"
                        title="0.5 × MASS × SPEED²"
                        position="bottom-right"
                        accent
                        metrics={[
                          { label: "LOADED MASS", value: "40,000 KG" },
                          { label: "VELOCITY", value: "36.1 M/S" },
                          { label: "TOTAL ENERGY", value: "23.0 MJ", accent: true },
                        ]}
                      />
                    }
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      <rect x={120} y={190} width={760} height={86} fill="rgba(22,58,102,0.55)" stroke={V10_COLORS.lineMuted} strokeWidth={2.2} />
                      <rect x={120} y={190} width={720} height={86} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimson} strokeWidth={3} />
                      <text x={150} y={248} fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.line}>23,000,000 JOULES OF MOTION</text>
                      <ForceVector x1={120} y1={355} x2={840} y2={355} label="" accent startFrame={8} />
                      <text x={480} y={322} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.crimsonText}>VELOCITY SQUARED MULTIPLIES ENERGY FAST</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_pickup_scale_mult",
                startFrame: b3[1],
                cutAccent: "flash",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="HUMAN-SCALE ANALOGY • 23 MEGAJOULES" headline="LAUNCH A PICKUP 1 KILOMETER STRAIGHT UP">
                    <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 48, width: "100%", maxWidth: 1460, alignItems: "center" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.24)", padding: "28px 34px", display: "flex", alignItems: "center", gap: 28 }}>
                          <Img
                            src={staticFile("media/ep17/semi_tractor_cutout.png")}
                            style={{ width: 290, height: 175, objectFit: "contain" }}
                          />
                          <div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, color: V10_COLORS.crimson }}>INPUT KINETIC ENERGY</div>
                            <div style={{ marginTop: 6, fontFamily: V10_FONTS.condensed, fontSize: 74, fontWeight: 700, color: V10_COLORS.paper, lineHeight: 0.92 }}>23 MJ</div>
                            <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 17, color: "#3A4656" }}>40-ton semi @ 130 km/h</div>
                          </div>
                        </div>
                        <div style={{ background: "#FFFFFF", border: "2px solid rgba(200,30,30,0.45)", padding: "24px 34px" }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, color: V10_COLORS.crimson }}>EQUIVALENT VERTICAL LIFT (2.3-TON PICKUP)</div>
                          <div style={{ marginTop: 6, fontFamily: V10_FONTS.condensed, fontSize: 64, fontWeight: 700, color: V10_COLORS.crimson, lineHeight: 0.95 }}>
                            1,000 METERS STRAIGHT UP
                          </div>
                        </div>
                      </div>

                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.26)", padding: "28px 34px", height: 480, display: "flex", alignItems: "flex-end", justifyContent: "space-around" }}>
                        {[
                          { label: "EIFFEL TOWER", h: 126, val: "300 M", accent: false },
                          { label: "BURJ KHALIFA", h: 315, val: "828 M", accent: false },
                          { label: "23 MJ LAUNCH", h: 380, val: "1,000 M", accent: true },
                        ].map((col) => (
                          <div key={col.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 32, fontWeight: 700, color: col.accent ? V10_COLORS.crimson : V10_COLORS.paper }}>{col.val}</div>
                            <div style={{ width: 92, height: col.h, background: col.accent ? V10_COLORS.crimson : V10_COLORS.paper, border: "2px solid #0E2A4D" }} />
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 13, fontWeight: 700, color: "#3A4656", textAlign: "center" }}>{col.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch01_3d_kinetic_wave",
                startFrame: b3[2],
                cutAccent: "punch",
                render: () => (
                  <Blueprint3DFieldStage
                    mode="stress-bend"
                    eyebrow="3D ENERGY DISSIPATION FIELD"
                    title="23 MJ KINETIC FIELD"
                    formula="W = F × DISTANCE"
                    metricTag="23,000,000 JOULES"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch01_work_distance_desk",
                startFrame: b3[3],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="WORK-ENERGY TRADE-OFF" headline="LONGER DISTANCE = GENTLER STOP">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 38, width: "100%", maxWidth: 1420 }}>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(200,30,30,0.45)", padding: "32px 36px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson }}>SHORT STOP (1.5 M WALL)</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 82, fontWeight: 700, color: V10_COLORS.crimson }}>44 G</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>INSTANT STRUCTURAL COLLAPSE</div>
                      </div>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.3)", padding: "32px 36px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.paper }}>LONG STOP (190 M GRAVEL)</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 82, fontWeight: 700, color: V10_COLORS.paper }}>0.45 G</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>GENTLER THAN A HARD CAR BRAKE</div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: Bridge to Chapter 2 & the gravel physics mystery */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_bridge_semi_broll",
                startFrame: b4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_01_semi_oregon_highway.mp4"
                    imageSrc="media/ep17/plate_mountain_pass_semi_daylight.jpg"
                    fieldStamp="TWO ENGINEERING MYSTERIES AHEAD"
                  />
                ),
              },
              {
                id: "ch01_preview_drum_sim",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => <BrakeDrumFadeSim mode="normal" />,
              },
              {
                id: "ch01_preview_gravel_sim",
                startFrame: b4[2],
                cutAccent: "flash",
                render: () => <PeaGravelBowWaveSim />,
              },
              {
                id: "ch01_roadmap_bp",
                startFrame: b4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-01D // INVESTIGATION"
                    eyebrow="NEXT ON THE BLUEPRINT"
                    headline="WHY IRON DRUMS VANISH — AND PEBBLES WIN"
                  >
                    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
                      <rect x={90} y={130} width={480} height={240} fill="rgba(22,58,102,0.58)" stroke={V10_COLORS.crimson} strokeWidth={3} />
                      <text x={126} y={190} fontFamily={V10_FONTS.mono} fontSize={18} fill={V10_COLORS.crimsonText}>PART 01 • THERMAL FAILURE</text>
                      <text x={126} y={260} fontFamily={V10_FONTS.condensed} fontSize={50} fontWeight={700} fill={V10_COLORS.line}>315°C DRUM EXPANSION</text>
                      <text x={126} y={320} fontFamily={V10_FONTS.mono} fontSize={18} fill={V10_COLORS.lineMuted}>THE 5 CM PUSHROD WALL</text>

                      <ForceVector x1={590} y1={250} x2={668} y2={250} label="" accent startFrame={6} />

                      <rect x={680} y={130} width={480} height={240} fill="rgba(22,58,102,0.58)" stroke={V10_COLORS.brass} strokeWidth={3} />
                      <text x={716} y={190} fontFamily={V10_FONTS.mono} fontSize={18} fill={V10_COLORS.brass}>PART 02 • GRANULAR PHYSICS</text>
                      <text x={716} y={260} fontFamily={V10_FONTS.condensed} fontSize={50} fontWeight={700} fill={V10_COLORS.line}>SMOOTH PEA GRAVEL</text>
                      <text x={716} y={320} fontFamily={V10_FONTS.mono} fontSize={18} fill={V10_COLORS.lineMuted}>20× ASPHALT DRAG • 0 ROLLBACK</text>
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

// Keep Img & staticFile referenced cleanly for any downstream inspection
void Img;
void staticFile;
