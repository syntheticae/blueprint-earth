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
import { PeriodicElementTile } from "../../components/v9";
import {
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BrollKineticStatPill,
  BrollMarkerHighlight,
  CinemaAudioBedV10,
  DimensionLine,
  DrawOnPath,
  ForceVector,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp19Chapter } from "./ep19Data";
import { IronPhosphorusRedoxSim } from "./Ep19Sims";
import { EP19_SPECIMEN_STAGES, renderEp19SpecimenSvg } from "./Ep19Specimen";

const TRANS = 16;

export const Ep19Chapter03: React.FC = () => {
  const ch = getEp19Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations ~[13.1s, 15.6s, 16.9s, 25.4s, 16.3s] -> 15 shots (4 live video B-roll, 11 World-1 blueprint)
  const b0 = buildShotGrid(seqDur[0], 2);
  const b1 = buildShotGrid(seqDur[1], 3);
  const b2 = buildShotGrid(seqDur[2], 3);
  const b3 = buildShotGrid(seqDur[3], 4);
  const b4 = buildShotGrid(seqDur[4], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting={null}
        sceneFoleyCues={[
          { file: "audio/sfx/sonar_ping.wav", startFrame: seqDur[0] + b1[1], durationFrames: 38, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[0], durationFrames: 34, volume: 0.14 },
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + b4[1], durationFrames: 42, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Cyanobacteria Feast & Grey Underwater Snow Drifting Past the Thermocline */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_sinking_snow_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_04_underwater_sunbeams.mp4"
                    imageSrc="media/ep19/broll_04_poster.jpg"
                    fieldStamp="SUNLIT SURFACE LAYER • BILLIONS OF SPENT CELLS SINKING"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={560}
                      y={240}
                      width={800}
                      height={460}
                      label="ORGANIC ALGAE RAIN PAST THERMOCLINE"
                      color={V10_COLORS.brass}
                      startFrame={10}
                      durationFrames={130}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_organic_fallout_bp",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-09 // BIOLOGICAL RAIN"
                    eyebrow="SUMMER BLOOM FALLOUT"
                    headline="DEAD CYANOBACTERIA SNOW INTO THE DARK FLOOR"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      <rect x={120} y={100} width={1000} height={115} fill="rgba(56,189,248,0.22)" stroke={V10_COLORS.line} strokeWidth={2.4} />
                      <rect x={120} y={215} width={1000} height={275} fill="rgba(10,45,96,0.80)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
                      <DrawOnPath d="M 120 215 L 1120 215" startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.brass} />
                      <text x={620} y={168} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={V10_COLORS.line}>
                        WARM TOP · CYANOBACTERIA DOUBLE & DIE IN DAYS
                      </text>
                      {[260, 420, 580, 740, 900, 990].map((cx, i) => (
                        <g key={i}>
                          <line x1={cx} y1={226} x2={cx} y2={425} stroke={V10_COLORS.lineMuted} strokeWidth={1.8} strokeDasharray="6 6" />
                          <circle cx={cx} cy={290 + (i % 3) * 44} r={7} fill={V10_COLORS.brass} />
                        </g>
                      ))}
                      <ForceVector x1={620} y1={250} x2={620} y2={415} label="GREY UNDERWATER SNOW" startFrame={8} />
                      <text x={620} y={468} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
                        PILES UP ON 30 M GLACIAL SEDIMENT
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Aerobic Bacteria Burn Bottom Oxygen Down to 0.0 mg/L */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_dark_basin_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_16_alpine_valley_mist.mp4"
                    imageSrc="media/ep19/broll_16_poster.jpg"
                    fieldStamp="30 METERS DOWN • CUT OFF FROM SURFACE AIR"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BOTTOM DISSOLVED OXYGEN"
                      value="0.0 MG/L"
                      sublabel="MICROBES EXHAUST EVERY LAST MOLECULE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={8}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_oxygen_depletion_bp",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-10 // OXYGEN COLLAPSE"
                    eyebrow="AEROBIC DECAY"
                    headline="WEEK BY WEEK, GAUGES DROP TO ZERO"
                    tone="deep-lab"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      {/* Descending Oxygen Gauge Bars May -> Sept */}
                      {[
                        { m: "MAY", v: 9.2, h: 280, bad: false },
                        { m: "JUN", v: 6.4, h: 195, bad: false },
                        { m: "JUL", v: 3.1, h: 95, bad: false },
                        { m: "AUG", v: 0.9, h: 30, bad: true },
                        { m: "SEP", v: 0.0, h: 8, bad: true },
                      ].map((row, idx) => {
                        const x = 165 + idx * 190;
                        const y = 430 - row.h;
                        return (
                          <g key={row.m}>
                            <rect
                              x={x}
                              y={y}
                              width={120}
                              height={row.h}
                              fill={row.bad ? V10_COLORS.crimsonPillBg : V10_COLORS.brass}
                              stroke="#FFFFFF"
                              strokeWidth={2}
                            />
                            <text x={x + 60} y={y - 16} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                              {row.v.toFixed(1)}
                            </text>
                            <text x={x + 60} y={468} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.line}>
                              {row.m}
                            </text>
                          </g>
                        );
                      })}
                      <line x1={120} y1={430} x2={1120} y2={430} stroke={V10_COLORS.line} strokeWidth={2.6} />
                      <rect x={700} y={135} width={420} height={58} rx={6} fill={V10_COLORS.crimsonPillBg} />
                      <text x={910} y={173} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                        0.0 MG/L ANOXIC FLOOR
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_specimen_stage1",
                startFrame: b1[2],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="BLED-1982"
                    specimenName="LAKE BLED GLACIAL BASIN"
                    stages={EP19_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.92}
                    renderSpecimenSvg={renderEp19SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal({ axis: "vertical" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Iron-III Chemical Rust Glue Locking Phosphates Inside Lakebed */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_iron_crust_sim",
                startFrame: b2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-11A // OXIDIZED RUST SEAL"
                    eyebrow="WHILE OXYGEN REMAINS"
                    headline="IRON-III RUST GLUE LOCKS PHOSPHATE IN MUD"
                  >
                    <IronPhosphorusRedoxSim mode="oxygen_crust" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_fe_p_periodic_compare",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="GEOCHEMICAL REDOX LOCK"
                    headline="TWO ELEMENTS CONTROL THE ENTIRE LAKE"
                    drawingNumber="CMP 19-06"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 56, width: "100%", justifyContent: "center", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                        <PeriodicElementTile
                          atomicNumber={26}
                          symbol="Fe"
                          name="Iron"
                          compounds={["Fe³⁺ RUST SEAL", "Fe²⁺ SOLUBLE"]}
                          accent={V10_COLORS.brass}
                        />
                        <BlueprintSpecCard
                          eyebrow="SOLID OXIDIZED SHIELD"
                          title="INSOLUBLE IRON-III"
                          width={390}
                          accent="brass"
                          revealStartFrame={0}
                          staggerFrames={8}
                        >
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: V10_COLORS.brass }}>
                            CHEMICAL RUST GLUE
                          </div>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 6 }}>
                            STAYS SOLID ONLY WHEN O₂ &gt; 2 MG/L
                          </div>
                        </BlueprintSpecCard>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                        <PeriodicElementTile
                          atomicNumber={15}
                          symbol="P"
                          name="Phosphorus"
                          compounds={["PO₄³⁻ FERTILIZER", "BLOOM FUEL"]}
                          accent={V10_COLORS.crimsonPillBg}
                        />
                        <BlueprintSpecCard
                          eyebrow="BURIED LEGACY LOAD"
                          title="LOCKED IN SEDIMENT"
                          width={390}
                          accent="crimson"
                          revealStartFrame={12}
                          staggerFrames={8}
                        >
                          <div
                            style={{
                              display: "inline-block",
                              backgroundColor: V10_COLORS.crimsonPillBg,
                              color: "#FFFFFF",
                              padding: "4px 10px",
                              borderRadius: 4,
                              fontFamily: V10_FONTS.condensed,
                              fontSize: 38,
                              fontWeight: 700,
                            }}
                          >
                            DECADES OF FUEL
                          </div>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 8 }}>
                            HARMLESS ONLY UNTIL OXYGEN VANISHES
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_mud_vault_bp",
                startFrame: b2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-11B // SEDIMENT CAP"
                    eyebrow="MILLIMETER-THICK BARRIER"
                    headline="ONE MICROSCOPIC CRUST HOLDS BACK DECADES"
                    tone="deep-lab"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      <rect x={140} y={130} width={960} height={150} fill="rgba(20,86,166,0.46)" stroke={V10_COLORS.line} strokeWidth={2.4} />
                      <rect x={140} y={280} width={960} height={36} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2.4} />
                      <rect x={140} y={316} width={960} height={164} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.lineMuted} strokeWidth={2.4} />
                      <text x={620} y={214} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.line}>
                        OXYGENATED BOTTOM WATER (O₂ &gt; 2 MG/L)
                      </text>
                      <text x={620} y={304} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#0A1F3A">
                        FE³⁺ HYDROXIDE CRUST · CHEMICAL RUST GLUE SEAL
                      </text>
                      <text x={620} y={408} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                        LOCKED PHOSPHATE RESERVOIR IN ANCIENT MUD
                      </text>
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

        {/* BEAT 04: Internal Loading Bomb (Fe³⁺ -> Fe²⁺ Dissolution & Self-Fertilizing Cycle) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_anoxic_bomb_sim",
                startFrame: b3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-11C // INTERNAL LOADING"
                    eyebrow="0.0 MG/L REDOX FLIP"
                    headline="RUST DISSOLVES & FLOODS THE BASEMENT WITH PHOSPHORUS"
                  >
                    <IronPhosphorusRedoxSim mode="anoxic_bomb" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_electron_strip_bp",
                startFrame: b3[1],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-11D // ELECTRON STRIPPING"
                    eyebrow="ANAEROBIC MICROBES"
                    headline="FE³⁺ SOLID RUST REDUCES INTO SOLUBLE FE²⁺"
                    tone="deep-lab"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      {/* Sediment crust baseline spanning full width */}
                      <rect x={90} y={425} width={1060} height={82} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.lineMuted} strokeWidth={2} />
                      <line x1={90} y1={425} x2={540} y2={425} stroke={V10_COLORS.brass} strokeWidth={6} />
                      <line x1={680} y1={425} x2={1150} y2={425} stroke={V10_COLORS.crimsonPillBg} strokeWidth={6} strokeDasharray="12 10" />
                      <text x={315} y={474} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
                        OXIDIZED RUST CRUST SEALS PHOSPHATE DOWN
                      </text>
                      <text x={915} y={474} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
                        MELTED CRUST · PHOSPHATE FLOODS WATER COLUMN
                      </text>

                      <rect x={110} y={118} width={380} height={260} fill="rgba(245,200,75,0.16)" stroke={V10_COLORS.brass} strokeWidth={3} />
                      <text x={300} y={175} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
                        O₂ &gt; 2 MG/L · BOUND STATE
                      </text>
                      <text x={300} y={248} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={62} fontWeight={700} fill={V10_COLORS.brass}>
                        Fe³⁺ + PO₄
                      </text>
                      <text x={300} y={306} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill={V10_COLORS.line}>
                        INSOLUBLE SOLID CRUST
                      </text>
                      {[230, 300, 370].map((cx, i) => (
                        <circle key={i} cx={cx} cy={345} r={10} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={1.8} />
                      ))}

                      <ForceVector x1={505} y1={248} x2={735} y2={248} label="O₂ = 0 · +e⁻" accent startFrame={8} />

                      <rect x={750} y={118} width={380} height={260} fill="rgba(217,30,54,0.26)" stroke="#FFFFFF" strokeWidth={3} />
                      <text x={940} y={175} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
                        ANOXIC REDUCTION · SOLUBLE
                      </text>
                      <text x={940} y={248} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill="#FFFFFF">
                        Fe²⁺ + FREE P
                      </text>
                      <rect x={790} y={288} width={300} height={44} rx={4} fill={V10_COLORS.crimsonPillBg} />
                      <text x={940} y={317} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
                        DISSOLVES INTO WATER
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_toxic_bloom_broll",
                startFrame: b3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_05_algae_moss_stream.mp4"
                    imageSrc="media/ep19/broll_05_poster.jpg"
                    fieldStamp="INTERNAL LOADING • LAKE FERTILIZES ITSELF FROM BELOW"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch03_sewage_shutoff_paradox_bp",
                startFrame: b3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-11E // RUNAWAY FEEDBACK"
                    eyebrow="THE CRUEL TRAP"
                    headline="SHUT OFF 100% OF SEWAGE — THE MUD STILL BLOOMS"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      {/* Closed feedback loop ring */}
                      <circle cx={620} cy={295} r={185} fill="none" stroke={V10_COLORS.brass} strokeWidth={4} strokeDasharray="14 10" />
                      <rect x={445} y={84} width={350} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} />
                      <text x={620} y={120} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
                        1. SURFACE ALGAE BLOOM
                      </text>
                      <rect x={820} y={268} width={330} height={54} rx={6} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.line} strokeWidth={2} />
                      <text x={985} y={303} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill={V10_COLORS.line}>
                        2. DEAD CELLS BURN O₂
                      </text>
                      <rect x={445} y={455} width={350} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} />
                      <text x={620} y={491} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
                        3. RUST FLIPS → FREE P
                      </text>
                      <rect x={90} y={268} width={330} height={54} rx={6} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.brass} strokeWidth={2} />
                      <text x={255} y={303} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill={V10_COLORS.brass}>
                        4. AUTUMN MIXES P UP
                      </text>
                      <text x={620} y={308} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                        SELF-FEEDING LOOP
                      </text>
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

        {/* BEAT 05: October Frost & Full 30m Autumn Turnover Eruption */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_autumn_mist_broll",
                startFrame: b4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_09_autumn_mist_lake.mp4"
                    imageSrc="media/ep19/broll_09_poster.jpg"
                    fieldStamp="OCTOBER FROST • SURFACE COOLS TO 4°C • LID VANISHES"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch03_autumn_turnover_bp",
                startFrame: b4[1],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-11F // AUTUMN OVERTURN"
                    eyebrow="THE 30-METER MIXER"
                    headline="STORMS ROCKET DEEP PHOSPHORUS INTO DAYLIGHT"
                    tone="deep-lab"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      {/* Autumn storm gusts above surface */}
                      <path d="M 240 82 Q 440 62 660 84 T 1060 76" fill="none" stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="12 8" />
                      <text x={665} y={64} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
                        OCTOBER FROST + AUTUMN STORMS (SURFACE COOLS TO 4°C)
                      </text>
                      {/* Full mixed basin + sediment bed */}
                      <rect x={210} y={115} width={910} height={325} fill="rgba(20,86,166,0.52)" stroke={V10_COLORS.line} strokeWidth={2.8} />
                      <rect x={210} y={440} width={910} height={58} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.lineMuted} strokeWidth={2} />
                      <text x={665} y={476} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.lineMuted}>
                        DISSOLVED MUD PHOSPHORUS SWEPT INTO FULL 30 M COLUMN
                      </text>
                      {/* Convective overturn circulation ellipses */}
                      <ellipse cx={475} cy={278} rx={170} ry={124} fill="none" stroke="rgba(245,200,75,0.45)" strokeWidth={3} strokeDasharray="10 8" />
                      <ellipse cx={845} cy={278} rx={170} ry={124} fill="none" stroke="rgba(56,189,248,0.48)" strokeWidth={3} strokeDasharray="10 8" />
                      <DrawOnPath d="M 210 115 L 1120 115" startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />
                      <ForceVector x1={380} y1={415} x2={380} y2={160} label="PHOSPHORUS SOUP UP" accent startFrame={6} />
                      <ForceVector x1={665} y1={415} x2={665} y2={160} label="10× NUTRIENT SURGE" accent startFrame={10} />
                      <ForceVector x1={950} y1={160} x2={950} y2={415} label="4°C SURFACE SINKS" startFrame={14} />
                      <DimensionLine x1={188} y1={115} x2={188} y2={440} label="30 M MIX" offset={28} side="left" startFrame={8} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_ch04_bridge_bp",
                startFrame: b4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-11G // CHAPTER 04 BRIDGE"
                    eyebrow="NEXT: THE OBVIOUS FIXES"
                    headline="SO ENGINEERS DIVERTED AN ENTIRE ALPINE RIVER"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      <rect x={160} y={145} width={920} height={290} fill="rgba(10,45,96,0.74)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
                      <text x={620} y={258} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill={V10_COLORS.brass}>
                        1964 · 3.2 KM TUNNEL · 500 LITERS PER SECOND
                      </text>
                      <text x={620} y={346} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={68} fontWeight={700} fill={V10_COLORS.line}>
                        WHY FLUSHING BACKFIRED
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
