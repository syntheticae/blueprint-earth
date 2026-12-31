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
import { CleanSpectrumChart, PeriodicElementTile } from "../../components/v9";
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
import { GravelTroughMesh } from "./Ep17Cad3D";
import { PeaGravelBowWaveSim } from "./Ep17Sims";

const TRANS = 16;

export const Ep17Chapter04: React.FC = () => {
  const ch = getEp17Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const b0 = buildShotGrid(seqDur[0], 4);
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
        openingSting="audio/sfx/caliper_click.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + b1[0], durationFrames: 36, volume: 0.12 },
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[0], durationFrames: 42, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Smooth washed quartz river pea gravel (10-19 mm, zero fine sand) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_pebbles_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_06_river_pebbles_closeup.mp4"
                    imageSrc="media/ep17/plate_pebbles_macro_daylight.jpg"
                    fieldStamp="WASHED QUARTZ RIVER PEA GRAVEL • 10–19 MM"
                  />
                ),
              },
              {
                id: "ch04_pebbles_macro_loupe",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep17/plate_pebbles_macro_daylight.jpg"
                    fieldStamp="AASHTO SPEC • ROUNDED UNIFORM GRADE"
                    loupe={{
                      targetX: 0.5,
                      targetY: 0.54,
                      loupeX: 0.74,
                      loupeY: 0.36,
                      loupeRadius: 155,
                      zoom: 2.4,
                      label: "ZERO SHARP CORNERS",
                      accent: EDITORIAL.oxidizedBrass,
                    }}
                  />
                ),
              },
              {
                id: "ch04_quartz_si_desk",
                startFrame: b0[2],
                cutAccent: "flash",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="MATERIAL SPECIFICATION" headline="WASHED RIVER QUARTZ — ZERO FINE SAND">
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", maxWidth: 1440 }}>
                      <PeriodicElementTile
                        atomicNumber={14}
                        symbol="Si"
                        name="Quartz River Gravel"
                        compounds={["SiO2 • Mohs 7 Hard", "10–19 mm Uniform Sieve", "Zero Fine Sand Fillers"]}
                        theme="light"
                        accent={V10_COLORS.paper}
                      />
                      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                        <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.22)", padding: "28px 30px" }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, color: V10_COLORS.paper }}>UNIFORM DIAMETER</div>
                          <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 64, fontWeight: 700, color: V10_COLORS.deskInk }}>1 – 2 CM</div>
                          <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 17, color: "#3A4656" }}>Every stone rolls freely past its neighbors.</div>
                        </div>
                        <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.22)", padding: "28px 30px" }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, color: V10_COLORS.crimson }}>FINE SAND CONTENT</div>
                          <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 64, fontWeight: 700, color: V10_COLORS.crimson }}>0.0%</div>
                          <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 17, color: "#3A4656" }}>Keeps air voids open so tires sink immediately.</div>
                        </div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch04_sieve_voids_bp",
                startFrame: b0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-04A // OPEN POROSITY"
                    eyebrow="GEOTECHNICAL GRADING"
                    headline="AIR VOIDS LET HEAVY TIRES FLUIDIZE THE BED"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      {Array.from({ length: 24 }, (_, i) => {
                        const col = i % 8;
                        const row = Math.floor(i / 8);
                        return (
                          <circle
                            key={i}
                            cx={230 + col * 108 + (row % 2) * 52}
                            cy={170 + row * 94}
                            r={38}
                            fill="rgba(22,58,102,0.72)"
                            stroke={V10_COLORS.brass}
                            strokeWidth={2.6}
                          />
                        );
                      })}
                      <DimensionLine x1={230} y1={450} x2={1040} y2={450} label="38% OPEN AIR VOIDS • NO INTERLOCKING FINES" offset={22} startFrame={8} />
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

        {/* BEAT 02: Glass-marble fluidization, 50 cm sink & 75 mm -> 1.0 m tapered entry */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_bow_wave_sim",
                startFrame: b1[0],
                render: () => <PeaGravelBowWaveSim />,
              },
              {
                id: "ch04_cad3d_trough",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <CadModel3D
                    eyebrow="3D ARRESTER CUTAWAY"
                    title="50 CM AXLE SINK & BOW WAVE"
                    drawingNumber="CAD 17-02"
                    cameraFrom={[6.5, 3.9, 7.8]}
                    cameraTo={[5.2, 3.2, 6.4]}
                    target={[0, -0.1, 0.2]}
                  >
                    <GravelTroughMesh />
                  </CadModel3D>
                ),
              },
              {
                id: "ch04_specimen_stage2",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => (
                  <SpecimenSpine
                    specimenCode="RIG-40T"
                    specimenName="40-TON RUNAWAY ARREST PROFILE"
                    stages={EP17_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.82}
                    renderSpecimenSvg={renderEp17SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_tapered_entry_bp",
                startFrame: b1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-04B // TAPERED FLOOR"
                    eyebrow="ANTI-FLIP ENTRY GEOMETRY"
                    headline="75 MM ENTRY LIP TAPERING TO 1.0 METER DEEP"
                    mechanismPanel={
                      <MechanismPanel
                        eyebrow="AASHTO TROUGH PROFILE"
                        title="SMOOTH STEER CAPTURE"
                        position="bottom-right"
                        metrics={[
                          { label: "ENTRY DEPTH", value: "75 MM" },
                          { label: "FULL BED DEPTH", value: "1.0 M", accent: true },
                          { label: "STEER AXLE", value: "NO FLIP" },
                        ]}
                      />
                    }
                  >
                    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 80 220 L 1120 220" startFrame={0} durFrames={18} weight="standard" color={V10_COLORS.lineMuted} />
                      <DrawOnPath d="M 140 242 L 560 400 L 1120 400" startFrame={4} durFrames={26} weight="hero" color={V10_COLORS.line} />
                      <DimensionLine x1={140} y1={170} x2={140} y2={242} label="75 MM LIP" offset={-64} startFrame={10} />
                      <DimensionLine x1={820} y1={220} x2={820} y2={400} label="1.0 M FULL BED" offset={60} startFrame={14} />
                      <ForceVector x1={110} y1={195} x2={460} y2={195} label="GRADUAL ENTRY PREVENTS JACKKNIFE" accent startFrame={12} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_trough_plate_proof",
                startFrame: b1[4],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep17/plate_gravel_bed_trough_daylight.jpg"
                    fieldStamp="TAPERED CONCRETE TROUGH • 1.0 M PEA GRAVEL"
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

        {/* BEAT 03: Every tire becomes a plow throwing a heavy bow wave of stone */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_pebbles_broll_2",
                startFrame: b2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_06_river_pebbles_closeup.mp4"
                    imageSrc="media/ep17/plate_pebbles_macro_daylight.jpg"
                    fieldStamp="GRANULAR PLOW • CONTINUOUS MOMENTUM TRANSFER"
                  />
                ),
              },
              {
                id: "ch04_bow_wave_sim_2",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => <PeaGravelBowWaveSim />,
              },
              {
                id: "ch04_plow_energy_desk",
                startFrame: b2[2],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="ENERGY DISSIPATION" headline="EVERY TIRE SHOVELS TONS OF STONE">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 26, width: "100%", maxWidth: 1460 }}>
                      {[
                        { tag: "01 SINK", val: "50 CM", body: "Axle drops below gravel surface inside the first 10 meters." },
                        { tag: "02 DISPLACE", val: "BOW WAVE", body: "Each spinning tire accelerates hundreds of kilos of stone outward." },
                        { tag: "03 DRAIN", val: "23 MJ -> 0", body: "Thrown rock + inter-grain friction steal motion every meter." },
                      ].map((item) => (
                        <div key={item.tag} style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.22)", padding: "30px 28px" }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, color: V10_COLORS.crimson }}>{item.tag}</div>
                          <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 60, fontWeight: 700, color: V10_COLORS.paper }}>{item.val}</div>
                          <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656", lineHeight: 1.4 }}>{item.body}</div>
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
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Federal highway AASHTO numbers — 1.2% vs 5% vs 25% rolling resistance */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_aashto_spectrum_desk",
                startFrame: b3[0],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="AASHTO HIGHWAY STANDARD" headline="25% ROLLING RESISTANCE — 20× ASPHALT">
                    <CleanSpectrumChart
                      title="AASHTO ROLLING RESISTANCE BY SURFACE (R)"
                      peakLabel="PEA GRAVEL: 25%"
                      axisLabel="ASPHALT 1.2%  •  CRUSHED ROCK 5%  •  GRAVEL 10%  •  SAND 15%  •  PEA GRAVEL 25%"
                      samples={[0.05, 0.2, 0.4, 0.6, 1.0]}
                      peakIndex={4}
                      width={1320}
                      height={460}
                      accent={EDITORIAL.signalCrimson}
                      theme="light"
                    />
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch04_aashto_bars_bp",
                startFrame: b3[1],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-04C // AASHTO TABLE"
                    eyebrow="SIDE-BY-SIDE DRAG COEFFICIENTS"
                    headline="ROUND PEBBLES BEAT JAGGED ROCK 5 TO 1"
                  >
                    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
                      {[
                        { y: 120, label: "SMOOTH ASPHALT", val: "1.2%", w: 48, accent: false },
                        { y: 215, label: "CRUSHED QUARRY ROCK", val: "5.0%", w: 195, accent: false },
                        { y: 310, label: "LOOSE SAND", val: "15.0%", w: 560, accent: false },
                        { y: 405, label: "ROUNDED PEA GRAVEL", val: "25.0%", w: 920, accent: true },
                      ].map((row) => (
                        <g key={row.label}>
                          <text x={110} y={row.y - 10} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={row.accent ? V10_COLORS.crimsonText : V10_COLORS.line}>{row.label}</text>
                          <rect x={110} y={row.y} width={row.w} height={46} fill={row.accent ? V10_COLORS.crimsonGlow : "rgba(22,58,102,0.75)"} stroke={row.accent ? V10_COLORS.crimson : V10_COLORS.lineMuted} strokeWidth={2.5} />
                          <text x={125 + row.w} y={row.y + 32} fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={row.accent ? V10_COLORS.crimsonText : V10_COLORS.brass}>{row.val}</text>
                        </g>
                      ))}
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_cad3d_trough_2",
                startFrame: b3[2],
                render: () => (
                  <CadModel3D
                    eyebrow="3D PLOW GEOMETRY"
                    title="DEEP SINK = FULL-HEIGHT WALL DRAG"
                    drawingNumber="CAD 17-02B"
                    cameraFrom={[5.2, 3.2, 6.4]}
                    cameraTo={[6.2, 4.1, 7.6]}
                    target={[0, -0.1, 0.2]}
                  >
                    <GravelTroughMesh />
                  </CadModel3D>
                ),
              },
              {
                id: "ch04_paradox_solved_desk",
                startFrame: b3[3],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="PARADOX RESOLVED" headline="WHY LOW GRAIN FRICTION CREATES MASSIVE DRAG">
                    <div style={{ maxWidth: 1380, width: "100%", background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.24)", padding: "40px 48px" }}>
                      <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 66, fontWeight: 700, color: V10_COLORS.paper }}>
                        SLIPPERY PEBBLES LET THE TIRE SINK — TURNING GRAVITY INTO A BRAKE
                      </div>
                      <div style={{ marginTop: 14, fontFamily: V10_FONTS.mono, fontSize: 21, color: "#3A4656" }}>
                        Instead of skimming across the surface, the whole lower wheel has to climb out of a 50 cm hole that collapses ahead of it.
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

        {/* BEAT 05: 25% cliff equivalence + 10% slope -> < 190 m stop at 0.45 G & zero rollback */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_rocky_pass_broll_2",
                startFrame: b4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_05_rocky_mountain_pass.mp4"
                    imageSrc="media/ep17/plate_gravel_bed_trough_daylight.jpg"
                    fieldStamp="EQUIVALENT TO A 25% VERTICAL CLIFF"
                  />
                ),
              },
              {
                id: "ch04_stopping_formula_bp",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-04D // STOPPING LENGTH"
                    eyebrow="AASHTO DESIGN EQUATION"
                    headline="130 KM/H TO ZERO IN 188 METERS"
                    mechanismPanel={
                      <MechanismPanel
                        eyebrow="FINAL ARREST METRICS"
                        title="R = 0.25 + G = +10%"
                        position="bottom-right"
                        metrics={[
                          { label: "STOPPING BED", value: "188 M", accent: true },
                          { label: "PEAK G-FORCE", value: "0.45 G" },
                          { label: "ROLLBACK", value: "0.0 M" },
                        ]}
                      />
                    }
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <rect x={110} y={135} width={680} height={120} fill="rgba(22,58,102,0.72)" stroke={V10_COLORS.line} strokeWidth={2.8} />
                      <text x={450} y={210} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={48} fontWeight={700} fill={V10_COLORS.line}>L = V² ÷ [ 254 × (0.25 + 0.10) ]</text>
                      <DimensionLine x1={110} y1={370} x2={790} y2={370} label="RESULT = 188 METERS AT A CALM 0.45 G" offset={22} startFrame={8} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_zero_rollback_desk",
                startFrame: b4[2],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="PERMANENT PIN" headline="BURIED AXLES LOCK WITH ZERO ROLLBACK">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, width: "100%", maxWidth: 1420 }}>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.24)", padding: "34px 38px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.paper }}>SAFE DECELERATION</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 88, fontWeight: 700, color: V10_COLORS.paper }}>0.45 G</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Driver walks out of the cab without a scratch.</div>
                      </div>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.24)", padding: "34px 38px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson }}>HOLDING POWER</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 88, fontWeight: 700, color: V10_COLORS.crimson }}>LOCKED</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Only a heavy wrecker winch can extract the pinned tires.</div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch04_pinned_wheel_bp",
                startFrame: b4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-04E // STATIC LOCK"
                    eyebrow="GRAVITY DEFEATED"
                    headline="GRAVEL WALLS TRAP EVERY WHEEL FRONT AND BACK"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 120 340 Q 430 340 480 280 Q 620 420 760 280 Q 820 340 1120 340" startFrame={0} durFrames={24} weight="hero" color={V10_COLORS.brass} />
                      <circle cx={620} cy={272} r={108} fill="rgba(10,31,58,0.9)" stroke={V10_COLORS.line} strokeWidth={4} />
                      <circle cx={620} cy={272} r={42} fill="none" stroke={V10_COLORS.lineMuted} strokeWidth={2.5} />
                      <ForceVector x1={380} y1={270} x2={495} y2={270} label="" accent startFrame={10} />
                      <text x={320} y={235} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.crimsonText}>REAR MOUND LOCKS ROLLBACK</text>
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
