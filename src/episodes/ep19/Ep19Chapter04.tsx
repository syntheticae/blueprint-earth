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
import {
  BlueprintCompareBeat,
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BrollFloatingChart,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  DimensionLine,
  DrawOnPath,
  ForceVector,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp19Chapter } from "./ep19Data";
import { RadovnaVsOlszewskiSim } from "./Ep19Sims";

const TRANS = 16;

export const Ep19Chapter04: React.FC = () => {
  const ch = getEp19Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations ~[21.2s, 18.6s, 12.8s, 18.1s, 8.4s] -> 13 shots (6 live video B-roll, 7 World-1 blueprint)
  const b0 = buildShotGrid(seqDur[0], 3);
  const b1 = buildShotGrid(seqDur[1], 3);
  const b2 = buildShotGrid(seqDur[2], 2);
  const b3 = buildShotGrid(seqDur[3], 3);
  const b4 = buildShotGrid(seqDur[4], 2);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: b0[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + b1[1], durationFrames: 36, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[1], durationFrames: 32, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 1964 Radovna River 3.2km Steel Supply Pipeline (500 L/s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_radovna_falls_pd_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_06_nps_mountain_falls_pd.mp4"
                    imageSrc="media/ep19/broll_06_poster.jpg"
                    fieldStamp="1964 PLAN • ICY OXYGEN-RICH RADOVNA RIVER"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1964 DIVERSION PIPELINE"
                      value="3.2 KM • 500 L/S"
                      sublabel="TUNNELED THROUGH NORTHERN RIDGE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={10}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_julian_alps_watershed",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-11 // JULIAN ALPS HYDROLOGY"
                    eyebrow="REGIONAL ELEVATION SCHEMATIC"
                    headline="3.2 KM TUNNEL OVER THE NORTHERN RIDGE (1964)"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      {/* Julian Alps Topographic Elevation Profile */}
                      <path
                        d="M 80 260 L 210 260 L 340 122 L 490 122 L 590 285 L 660 440 L 895 440 L 965 285 L 1060 278 L 1145 365 L 1145 510 L 80 510 Z"
                        fill="rgba(10,45,96,0.72)"
                        stroke={V10_COLORS.line}
                        strokeWidth={2.6}
                      />
                      {/* Radovna River Valley Left + Lake Bled Center */}
                      <rect x={84} y={226} width={132} height={34} fill="rgba(56,189,248,0.34)" stroke={V10_COLORS.line} strokeWidth={2} />
                      <path d="M 590 285 L 965 285 L 895 440 L 660 440 Z" fill="rgba(56,189,248,0.28)" stroke={V10_COLORS.line} strokeWidth={2.4} />
                      {/* 3.2 km Underground Steel Tunnel Pipe */}
                      <DrawOnPath d="M 185 244 L 598 292" startFrame={6} durFrames={28} weight="hero" color={V10_COLORS.brass} />
                      <text x={150} y={208} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
                        RADOVNA RIVER
                      </text>
                      <text x={415} y={104} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.lineMuted}>
                        NORTHERN LIMESTONE RIDGE
                      </text>
                      <text x={778} y={270} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
                        LAKE BLED · 475 M ELEV · 30.1 M DEEP
                      </text>
                      <text x={1095} y={352} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={13} fontWeight={700} fill={V10_COLORS.lineMuted}>
                        JEZERNICA
                      </text>
                      <ForceVector x1={260} y1={220} x2={520} y2={248} label="3.2 KM · 500 L/S COLD FLOW" startFrame={12} />
                      <DimensionLine x1={185} y1={476} x2={598} y2={476} label="3,200 M TUNNELED PIPELINE" offset={18} side="below" startFrame={16} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_radovna_gorge_broll",
                startFrame: b0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_11_alpine_gorge_stream.mp4"
                    imageSrc="media/ep19/broll_11_poster.jpg"
                    fieldStamp="VINTGAR / RADOVNA WATERSHED • CLEAN SNOWMELT"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Cold River Plunge Backfire (3.6 yr -> 1.5 yr, yet sank mid-depth!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_river_rush_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_12_mountain_river_rush.mp4"
                    imageSrc="media/ep19/broll_12_poster.jpg"
                    fieldStamp="HEROIC ON PAPER • TURNOVER CUT BY MORE THAN HALF"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="LAKE BLED RESIDENCE TIME"
                      unitLabel="YEARS"
                      position="bottom-right"
                      startFrame={10}
                      durationFrames={130}
                      bars={[
                        { label: "Natural Springs (Pre-1964)", value: 3.6, displayValue: "3.6 YR", accent: true },
                        { label: "With 500 L/S Radovna Pipe", value: 1.5, displayValue: "1.5 YR" },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_radovna_backfire_sim",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-12 // DENSITY PLUNGE BACKFIRE"
                    eyebrow="UNINTENDED THERMOCLINE SHEAR"
                    headline="COLD RIVER SANK & NUDGED NUTRIENTS UP"
                  >
                    <RadovnaVsOlszewskiSim mode="radovna_backfire" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_radovna_compare_card",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="1964 HYDRAULIC REALITY CHECK"
                    headline="FLUSHING FROM THE TOP LEFT THE BASEMENT DEAD"
                    drawingNumber="CMP 19-07"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 48, width: "100%", justifyContent: "center", alignItems: "center" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard
                          eyebrow="DRAFTING TABLE THEORY"
                          title="DILUTE WITH COLD RIVER"
                          width={580}
                          accent="crimson"
                          revealStartFrame={0}
                          staggerFrames={8}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                            <svg viewBox="0 0 150 120" style={{ width: 150, height: 120, flexShrink: 0 }}>
                              <rect x={12} y={14} width={126} height={36} fill="rgba(56,189,248,0.28)" stroke={V10_COLORS.line} strokeWidth={2} />
                              <rect x={12} y={50} width={126} height={56} fill="rgba(217,30,54,0.34)" stroke="#FFFFFF" strokeWidth={2} />
                              <path d="M 18 28 Q 62 34 78 62" fill="none" stroke={V10_COLORS.brass} strokeWidth={4} />
                              <polygon points="72,60 85,56 80,70" fill={V10_COLORS.brass} />
                            </svg>
                            <div>
                              <div
                                style={{
                                  display: "inline-block",
                                  backgroundColor: V10_COLORS.crimsonPillBg,
                                  color: "#FFFFFF",
                                  padding: "4px 12px",
                                  borderRadius: 4,
                                  fontFamily: V10_FONTS.condensed,
                                  fontSize: 40,
                                  fontWeight: 700,
                                }}
                              >
                                SANK MID-DEPTH
                              </div>
                              <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 8 }}>
                                PUSHED PHOSPHORUS UP INTO SUNLIGHT
                              </div>
                            </div>
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", inset: 0, opacity: 0.45, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" width={580} height={225} startFrame={22} durationFrames={18} />
                        </div>
                      </div>

                      <BlueprintSpecCard
                        eyebrow="SURFACE OUTLET FLAW"
                        title="JEZERNICA SKIMS ONLY TOP"
                        width={580}
                        accent="brass"
                        revealStartFrame={12}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <svg viewBox="0 0 150 120" style={{ width: 150, height: 120, flexShrink: 0 }}>
                            <rect x={12} y={14} width={126} height={36} fill="rgba(56,189,248,0.30)" stroke={V10_COLORS.line} strokeWidth={2} />
                            <rect x={12} y={50} width={126} height={56} fill="rgba(10,45,96,0.85)" stroke={V10_COLORS.brass} strokeWidth={2} />
                            <line x1={82} y1={32} x2={144} y2={32} stroke={V10_COLORS.brass} strokeWidth={4} />
                            <polygon points="134,25 148,32 134,39" fill={V10_COLORS.brass} />
                          </svg>
                          <div>
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.brass }}>
                              CLEAN WATER ESCAPES
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 6 }}>
                              TOXIC 25 M FLOOR NEVER DRAINED OUT
                            </div>
                          </div>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal({ axis: "horizontal" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Natural Surface Skim Leaves 25m Anoxic Soup Trapped -> 1970s Bloom Return */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_surface_skim_broll",
                startFrame: b2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_01_lake_bled_aerial.mp4"
                    imageSrc="media/ep19/broll_01_poster.jpg"
                    fieldStamp="LATE 1970s • CLEAN TOP SPILLS OUT • DEAD FLOOR REMAINS"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch04_surface_vs_bottom_bp",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-13 // NATURAL RIM FLAW"
                    eyebrow="THE SHORT-CIRCUIT"
                    headline="CLEAN SURFACE LEFT • 25 M ANOXIC SOUP STAYED"
                    tone="deep-lab"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      <path d="M 100 185 L 220 440 L 840 440 L 960 185 L 1140 220" fill="rgba(10,45,96,0.72)" stroke={V10_COLORS.line} strokeWidth={2.8} />
                      <DrawOnPath d="M 100 185 L 960 185" startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />
                      <line x1={155} y1={285} x2={905} y2={285} stroke={V10_COLORS.brass} strokeWidth={2.8} strokeDasharray="10 6" />
                      <ForceVector x1={650} y1={222} x2={980} y2={195} label="CLEAN TOP SPILLS OUT" startFrame={6} />
                      <rect x={280} y={342} width={500} height={60} rx={6} fill={V10_COLORS.crimsonPillBg} />
                      <text x={530} y={382} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                        25 M ANOXIC PHOSPHORUS STAYS TRAPPED
                      </text>
                      <DimensionLine x1={960} y1={285} x2={960} y2={440} label="25 M STAGNANT ZONE" offset={22} side="right" startFrame={12} />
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

        {/* BEAT 04: Why Industrial Air Compressors & Bubble Curtains Backfire */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_industrial_blower_broll",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_15_steel_plant_pipes.mp4"
                    imageSrc="media/ep19/broll_15_poster.jpg"
                    fieldStamp="MECHANICAL AERATION • DECADES OF POWER BILLS"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch04_rising_bubbles_broll",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_07_rising_bubbles_blue.mp4"
                    imageSrc="media/ep19/broll_07_poster.jpg"
                    fieldStamp="BUBBLE CURTAINS ACT LIKE UNDERWATER ELEVATORS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DESTRATIFICATION HAZARD"
                      value="BUBBLES LIFT MUCK"
                      sublabel="PIERCING THE LID TRIGGERS WORSE BLOOMS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={10}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_aeration_trap_sim",
                startFrame: b3[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-14 // AERATION BACKFIRE"
                    eyebrow="BRUTE FORCE FAILS"
                    headline="RISING AIR PLUMES STIR NUTRIENTS INTO SUNLIGHT"
                  >
                    <RadovnaVsOlszewskiSim mode="aeration_trap" />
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

        {/* BEAT 05: Bridge to 1956 Polish Upside-Down Plumbing Breakthrough */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_brute_force_strike_bp",
                startFrame: b4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-14B // PARADIGM FLIP"
                    eyebrow="STOP FIGHTING DENSITY"
                    headline="DRAIN THE BOTTOM — DON'T DILUTE THE TOP"
                    tone="deep-lab"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      {/* Left Schematic: Struck-Out 1964 Top Dilution */}
                      <rect x={80} y={84} width={490} height={415} rx={6} fill="rgba(10,31,58,0.72)" stroke="rgba(248,250,253,0.42)" strokeWidth={2} />
                      <rect x={125} y={108} width={400} height={36} rx={4} fill={V10_COLORS.crimsonPillBg} />
                      <text x={325} y={132} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
                        FAILED: BRUTE-FORCE DILUTION / AIR
                      </text>
                      <rect x={125} y={180} width={400} height={74} fill="rgba(56,189,248,0.24)" stroke={V10_COLORS.line} strokeWidth={2} />
                      <rect x={125} y={254} width={400} height={156} fill="rgba(217,30,54,0.28)" stroke={V10_COLORS.lineMuted} strokeWidth={2} />
                      <line x1={155} y1={195} x2={495} y2={395} stroke={V10_COLORS.crimsonPillBg} strokeWidth={7} opacity={0.85} />
                      <line x1={495} y1={195} x2={155} y2={395} stroke={V10_COLORS.crimsonPillBg} strokeWidth={7} opacity={0.85} />
                      <text x={325} y={456} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.lineMuted}>
                        STIRS NUTRIENTS · HIGH POWER BILLS
                      </text>

                      {/* Right Schematic: 1956 Lake Kortowskie Upside-Down Bottom Siphon */}
                      <rect x={670} y={84} width={490} height={415} rx={6} fill="rgba(10,45,96,0.78)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
                      <rect x={715} y={108} width={400} height={36} rx={4} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.brass} strokeWidth={2} />
                      <text x={915} y={132} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass}>
                        POLAND 1956 · LAKE KORTOWSKIE FLIP
                      </text>
                      <rect x={715} y={180} width={310} height={74} fill="rgba(56,189,248,0.26)" stroke={V10_COLORS.line} strokeWidth={2} />
                      <rect x={715} y={254} width={310} height={156} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.brass} strokeWidth={2} />
                      <DrawOnPath d="M 755 378 L 975 372 L 1035 204 L 1125 322" startFrame={6} durFrames={24} weight="hero" color={V10_COLORS.brass} />
                      <circle cx={755} cy={378} r={10} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2} />
                      <text x={915} y={456} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={27} fontWeight={700} fill={V10_COLORS.brass}>
                        THE UPSIDE-DOWN BOTTOM DRAIN
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_olszewski_tease_bp",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-15 // CHAPTER 05 PREVIEW"
                    eyebrow="PROFESSOR OLSZEWSKI'S TRICK"
                    headline="ZERO MOTORS • GRAVITY + ATMOSPHERE"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 140 215 L 880 215" startFrame={0} durFrames={16} weight="hero" color={V10_COLORS.line} />
                      <DrawOnPath
                        d="M 240 420 L 820 400 L 945 198 L 1100 315"
                        startFrame={6}
                        durFrames={26}
                        weight="hero"
                        color={V10_COLORS.brass}
                      />
                      <ForceVector x1={520} y1={130} x2={520} y2={200} label="OUTSIDE AIR PRESSURE" startFrame={10} />
                      <ForceVector x1={1035} y1={245} x2={1115} y2={315} label="GRAVITY PULL" startFrame={14} />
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
