import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { VisualMultiplicationStage } from "../../components/v9";
import {
  BlueprintMechanismBeat,
  CinemaAudioBedV10,
  DimensionLine,
  DraftingDeskCompareBeat,
  DrawOnPath,
  ForceVector,
  MechanismPanel,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp17Chapter } from "./ep17Data";
import { GranularInterlockSim } from "./Ep17Sims";

const TRANS = 16;

export const Ep17Chapter03: React.FC = () => {
  const ch = getEp17Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const b0 = buildShotGrid(seqDur[0], 5);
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
        openingSting="audio/sfx/chalk_draw.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/seismic_impact.wav", startFrame: b0[1], durationFrames: 42, volume: 0.14 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[1], durationFrames: 36, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Naive Idea #1 — Concrete crash wall & 44 G lethal stop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_aerial_freight_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_05_rocky_mountain_pass.mp4"
                    imageSrc="media/ep17/empty_alpine_pass_daylight.jpg"
                    fieldStamp="40-TON UNGUIDED MISSILE • NAIVE FIX TEST"
                  />
                ),
              },
              {
                id: "ch03_wall_crash_desk",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="NAIVE FIX 01 • REJECTED" headline="CONCRETE WALLS CREATE 44 G IMPACTS">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 38, width: "100%", maxWidth: 1440 }}>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(200,30,30,0.45)", padding: "34px 38px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson }}>STOPPING DISTANCE</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 92, fontWeight: 700, color: V10_COLORS.deskInk }}>1.5 M</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Reinforced concrete barrier or water-barrel array</div>
                      </div>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(200,30,30,0.65)", padding: "34px 38px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson }}>CAB DECELERATION</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 92, fontWeight: 700, color: V10_COLORS.crimson }}>44.4 G</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Fatal crush force even if the wall stands</div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch03_44g_vs_halfg_mult",
                startFrame: b0[2],
                cutAccent: "flash",
                render: () => (
                  <VisualMultiplicationStage
                    mode="silhouette-scale"
                    bgTheme="light"
                    accent={EDITORIAL.signalCrimson}
                    eyebrow="DECELERATION RATIO"
                    punchWord="98× GENTLER"
                    metricLabel="44.4 G CONCRETE CRASH VS 0.45 G PEA-GRAVEL STOP"
                    leftItem={{ label: "1.5 M WALL CRASH", metric: "44.4 G", scaleRatio: 0.96 }}
                    rightItem={{ label: "190 M GRAVEL BED", metric: "0.45 G", scaleRatio: 0.18 }}
                  />
                ),
              },
              {
                id: "ch03_decel_law_bp",
                startFrame: b0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-03A // IMPACT MATH"
                    eyebrow="KINEMATICS ON THE DRAFTING PAD"
                    headline="STOPPING DISTANCE SETS SURVIVAL"
                    mechanismPanel={
                      <MechanismPanel
                        eyebrow="KINEMATIC RULE"
                        title="A = V² ÷ (2 × D)"
                        position="bottom-right"
                        accent
                        metrics={[
                          { label: "ENTRY SPEED", value: "36.1 M/S" },
                          { label: "D = 1.5 M", value: "434 M/S² (44 G)", accent: true },
                          { label: "D = 190 M", value: "3.4 M/S² (0.35 G)" },
                        ]}
                      />
                    }
                  >
                    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 140 120 Q 220 390 1080 430" startFrame={0} durFrames={28} weight="hero" color={V10_COLORS.line} />
                      <circle cx={170} cy={170} r={12} fill={V10_COLORS.crimson} />
                      <text x={202} y={176} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.crimsonText}>1.5 M = 44 G LETHAL SPIKE</text>
                      <circle cx={920} cy={422} r={12} fill={V10_COLORS.brass} />
                      <text x={720} y={392} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.brass}>190 M = 0.45 G SAFE ZONE</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_survival_desk",
                startFrame: b0[4],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="DESIGN CONSTRAINT" headline="YOU CANNOT STOP 23 MJ INSTANTLY">
                    <div style={{ width: "100%", maxWidth: 1380, background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.22)", padding: "36px 44px" }}>
                      <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 64, fontWeight: 700, color: V10_COLORS.paper }}>
                        SAFE ARREST NEEDS 150 TO 200 METERS OF CONTINUOUS DRAG
                      </div>
                      <div style={{ marginTop: 14, fontFamily: V10_FONTS.mono, fontSize: 20, color: "#3A4656" }}>
                        Next question: why not just pave a long, steep uphill lane and let mountain gravity do the work?
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Naive Idea #2 — Paved uphill gravity ramp */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_hairpin_slope_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_04_hairpin_mountain_pass.mp4"
                    imageSrc="media/ep17/empty_alpine_pass_daylight.jpg"
                    fieldStamp="NAIVE FIX 02 • PAVED UPHILL GRAVITY RAMP"
                  />
                ),
              },
              {
                id: "ch03_gravity_ramp_bp",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-03B // GRAVITY RAMP"
                    eyebrow="PURE UPHILL ASPHALT"
                    headline="GRAVITY STOPS THE TRUCK — FOR ONE SECOND"
                  >
                    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 100 420 L 1120 140" startFrame={0} durFrames={22} weight="hero" color={V10_COLORS.line} />
                      <g transform="translate(860, 188) rotate(-15)">
                        <rect x={-95} y={-52} width={190} height={46} fill="rgba(22,58,102,0.85)" stroke={V10_COLORS.line} strokeWidth={2.5} />
                        <circle cx={-62} cy={0} r={13} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimson} strokeWidth={2.4} />
                        <circle cx={62} cy={0} r={13} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimson} strokeWidth={2.4} />
                      </g>
                      <text x={850} y={86} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.brass}>SPEED = 0 KM/H AT PEAK</text>
                      <ForceVector x1={760} y1={282} x2={495} y2={358} label="" accent startFrame={12} />
                      <text x={650} y={404} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={21} fontWeight={700} fill={V10_COLORS.crimsonText}>
                        ZERO HOLD • ROLLBACK
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_gravity_timeline_desk",
                startFrame: b1[2],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="THE SECOND TRAP" headline="WHAT HAPPENS THE INSTANT SPEED HITS ZERO">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, width: "100%", maxWidth: 1460 }}>
                      {[
                        { step: "T = 0 SEC", title: "CLIMBS ASPHALT", desc: "Steep paved lane bleeds off forward velocity cleanly." },
                        { step: "T = 14 SEC", title: "ZERO SPEED", desc: "Rig pauses at the top with completely cooked brakes." },
                        { step: "T = 15 SEC", title: "ROLLBACK!", desc: "Gravity yanks 40 tons backward straight into highway traffic." },
                      ].map((c, idx) => (
                        <div key={c.step} style={{ background: "#FFFFFF", border: `2px solid ${idx === 2 ? V10_COLORS.crimson : "rgba(14,42,77,0.22)"}`, padding: "30px 26px" }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, color: idx === 2 ? V10_COLORS.crimson : V10_COLORS.paper }}>{c.step}</div>
                          <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: idx === 2 ? V10_COLORS.crimson : V10_COLORS.deskInk }}>{c.title}</div>
                          <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656", lineHeight: 1.4 }}>{c.desc}</div>
                        </div>
                      ))}
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch03_no_hold_bp",
                startFrame: b1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-03C // ROLLBACK RISK"
                    eyebrow="SMOOTH ASPHALT FAILS"
                    headline="1.2% ROLLING DRAG OFFERS ZERO ANCHOR"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 120 390 L 1120 170" startFrame={0} durFrames={20} weight="hero" color={V10_COLORS.line} />
                      <ForceVector x1={900} y1={215} x2={260} y2={355} label="" accent startFrame={6} />
                      <text x={580} y={248} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.crimsonText}>
                        REVERSE ROLLBACK ON 10% PAVEMENT
                      </text>
                      <DimensionLine x1={160} y1={450} x2={1080} y2={450} label="ASPHALT ROLLING RESISTANCE = ONLY 1.2%" offset={20} startFrame={10} />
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

        {/* BEAT 03: Rollback danger & shift to loose aggregate */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_rocky_pass_broll",
                startFrame: b2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_03_interstate_freight_aerial.mp4"
                    imageSrc="media/ep17/empty_alpine_pass_daylight.jpg"
                    fieldStamp="ONCOMING HIGHWAY TRAFFIC BELOW RAMP"
                  />
                ),
              },
              {
                id: "ch03_oneway_trap_bp",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-03D // ONE-WAY TRAP"
                    eyebrow="THE ENGINEERING REQUIREMENT"
                    headline="ABSORB 23 MJ — AND LOCK THE WHEELS IN PLACE"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <rect x={120} y={145} width={450} height={240} fill="rgba(22,58,102,0.6)" stroke={V10_COLORS.line} strokeWidth={2.6} />
                      <text x={156} y={208} fontFamily={V10_FONTS.mono} fontSize={17} fill={V10_COLORS.brass}>GOAL 01</text>
                      <text x={156} y={278} fontFamily={V10_FONTS.condensed} fontSize={50} fontWeight={700} fill={V10_COLORS.line}>SOFT 0.45 G DRAG</text>
                      <rect x={670} y={145} width={450} height={240} fill="rgba(22,58,102,0.6)" stroke={V10_COLORS.crimson} strokeWidth={2.6} />
                      <text x={706} y={208} fontFamily={V10_FONTS.mono} fontSize={17} fill={V10_COLORS.crimsonText}>GOAL 02</text>
                      <text x={706} y={278} fontFamily={V10_FONTS.condensed} fontSize={50} fontWeight={700} fill={V10_COLORS.line}>ZERO ROLLBACK</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_aggregate_pivot_desk",
                startFrame: b2[2],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="THE EARLY TWIST" headline="WHY NOT JUST DUMP CRUSHED QUARRY ROCK?">
                    <div style={{ maxWidth: 1380, width: "100%", background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.22)", padding: "40px 48px" }}>
                      <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 66, fontWeight: 700, color: V10_COLORS.crimson }}>
                        THE STONE CHOICE THAT FOOLED EARLY ROAD BUILDERS
                      </div>
                      <div style={{ marginTop: 14, fontFamily: V10_FONTS.mono, fontSize: 21, color: "#3A4656", lineHeight: 1.45 }}>
                        Sharp, jagged quarry stone looks rougher than smooth gravel — yet under 40 tons, it behaves like solid pavement.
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

        {/* BEAT 04: GranularInterlockSim — why jagged crushed rock jams into a crust */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_quarry_loader_broll",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_07_gravel_quarry_loader.mp4"
                    imageSrc="media/ep17/plate_gravel_bed_trough_daylight.jpg"
                    fieldStamp="ANGULAR CRUSHED QUARRY AGGREGATE"
                  />
                ),
              },
              {
                id: "ch03_interlock_sim",
                startFrame: b3[1],
                cutAccent: "flash",
                render: () => <GranularInterlockSim />,
              },
              {
                id: "ch03_crust_desk",
                startFrame: b3[2],
                cutAccent: "punch",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="GRANULAR JAMMING" headline="ANGULAR ROCK LOCKS INTO A HARD CRUST">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, width: "100%", maxWidth: 1440 }}>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(200,30,30,0.48)", padding: "32px 36px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson }}>CRUSHED QUARRY ROCK</div>
                        <div style={{ marginTop: 12, fontFamily: V10_FONTS.condensed, fontSize: 84, fontWeight: 700, color: V10_COLORS.crimson }}>R = 0.05</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Sharp corners wedge into force chains; tires skate across top.</div>
                      </div>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.28)", padding: "32px 36px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.paper }}>WHY ROAD BASES USE IT</div>
                        <div style={{ marginTop: 12, fontFamily: V10_FONTS.condensed, fontSize: 64, fontWeight: 700, color: V10_COLORS.paper }}>GREAT FOR ROADS</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>The exact interlocking trait that makes sub-bases strong ruins escape beds.</div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch03_force_chain_bp",
                startFrame: b3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-03E // FORCE CHAINS"
                    eyebrow="SOIL MECHANICS"
                    headline="HIGH FRICTION ANGLE = ZERO TIRE SINK"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <line x1={100} y1={235} x2={1140} y2={235} stroke={V10_COLORS.crimson} strokeWidth={5} />
                      <ForceVector x1={220} y1={190} x2={980} y2={190} label="" accent startFrame={6} />
                      <text x={600} y={156} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.crimsonText}>
                        RIG SKATES ACROSS COMPACTED CRUST (ONLY 5% DRAG)
                      </text>
                      <DimensionLine x1={180} y1={350} x2={1060} y2={350} label="JAGGED FACES LOCK INTO RIGID LOAD-BEARING ARCHES" offset={22} startFrame={10} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: Early Pennsylvania sandpile vaults & need for non-locking stone */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_pa_sandpile_bp",
                startFrame: b4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-03F // EARLY SANDPILES"
                    eyebrow="HISTORICAL FAILURE • PENNSYLVANIA"
                    headline="COMPACTED MOUNDS VAULTED SPEEDING RIGS"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 100 410 L 420 410 Q 640 200 880 410 L 1140 410" startFrame={0} durFrames={24} weight="hero" color={V10_COLORS.line} />
                      <DrawOnPath d="M 240 375 Q 640 120 1000 265" startFrame={10} durFrames={22} weight="standard" color={V10_COLORS.crimson} dasharray="12 8" />
                      <ForceVector x1={520} y1={260} x2={740} y2={175} label="FRONT AXLE VAULTS & SNAPS" accent startFrame={14} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_naive_scorecard_desk",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="FAILED DESIGNS SCORECARD" headline="THREE INTUITIVE FIXES — THREE FAILURES">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 26, width: "100%", maxWidth: 1460 }}>
                      {[
                        { n: "01 CONCRETE WALL", fail: "44 G FATAL", detail: "Crushes the cab in 1.5 m" },
                        { n: "02 UPHILL ASPHALT", fail: "ROLLBACK", detail: "Slides backward into traffic" },
                        { n: "03 CRUSHED ROCK", fail: "SKATES (5%)", detail: "Compacts into a hard crust" },
                      ].map((row) => (
                        <div key={row.n} style={{ background: "#FFFFFF", border: "2px solid rgba(200,30,30,0.4)", padding: "30px 28px" }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, color: "#4A5568" }}>{row.n}</div>
                          <div style={{ marginTop: 12, fontFamily: V10_FONTS.condensed, fontSize: 56, fontWeight: 700, color: V10_COLORS.crimson }}>{row.fail}</div>
                          <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>{row.detail}</div>
                        </div>
                      ))}
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch03_interlock_recap_sim",
                startFrame: b4[2],
                render: () => <GranularInterlockSim />,
              },
              {
                id: "ch03_nonlocking_bridge_bp",
                startFrame: b4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-03G // NEXT SOLUTION"
                    eyebrow="THE COUNTERINTUITIVE BREAKTHROUGH"
                    headline="A STONE THAT REFUSES TO LOCK"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                        <circle key={i} cx={250 + i * 124} cy={270 + (i % 2) * 28} r={44} fill="rgba(200,155,84,0.22)" stroke={V10_COLORS.brass} strokeWidth={3} />
                      ))}
                      <text x={620} y={440} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill={V10_COLORS.line}>
                        UNIFORM ROUNDED RIVER PEA GRAVEL • ZERO SHARP CORNERS
                      </text>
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
