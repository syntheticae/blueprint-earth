import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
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
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BrollFloatingChart,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  DimensionLine,
  ForceVector,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp19Chapter } from "./ep19Data";
import { EP19_SPECIMEN_STAGES, renderEp19SpecimenSvg } from "./Ep19Specimen";

const TRANS = 16;

const Ch06EngineeringRuleSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const pipeDash = -(frame * 1.9);
  const ringDash = -(frame * 1.3);
  const crestPulse = 8 + 3 * Math.sin(frame * 0.22);
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Left Architectural Panel: Submerged Passive Siphon Cutaway */}
      <rect x={80} y={82} width={485} height={422} rx={6} fill="rgba(20,86,166,0.46)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
      <text x={322} y={122} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        BELOW THE SURFACE · INTERNAL EXPORT
      </text>
      <rect x={115} y={146} width={290} height={58} fill="rgba(56,189,248,0.24)" stroke={V10_COLORS.line} strokeWidth={1.8} />
      <rect x={115} y={204} width={290} height={138} fill="rgba(10,31,58,0.82)" stroke={V10_COLORS.lineMuted} strokeWidth={1.8} />
      <path d="M 155 312 L 360 306 L 424 160 L 520 278" fill="none" stroke={V10_COLORS.brass} strokeWidth={8} strokeLinecap="round" />
      <path d="M 155 312 L 360 306 L 424 160 L 520 278" fill="none" stroke="#FFFFFF" strokeWidth={2.6} strokeDasharray="8 16" strokeDashoffset={pipeDash} />
      <circle cx={155} cy={312} r={10} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2} />
      <circle cx={424} cy={160} r={crestPulse} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2} />
      <text x={322} y={404} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={50} fontWeight={700} fill="#FFFFFF">
        PASSIVE SIPHON
      </text>
      <text x={322} y={446} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
        2,856 M STEEL · 294 KG/YR P · ZERO MOTORS
      </text>

      <ForceVector x1={578} y1={292} x2={662} y2={292} label="PLUS" startFrame={8} />

      {/* Right Architectural Panel: Shoreline Ring Sewer Interception Map */}
      <rect x={675} y={82} width={485} height={422} rx={6} fill="rgba(10,45,96,0.82)" stroke={V10_COLORS.line} strokeWidth={2.8} />
      <text x={918} y={122} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        ABOVE THE SHORELINE · EXTERNAL SHIELD
      </text>
      <ellipse cx={918} cy={244} rx={155} ry={84} fill="none" stroke={V10_COLORS.brass} strokeWidth={5} strokeDasharray="12 7" strokeDashoffset={ringDash} />
      <ellipse cx={918} cy={244} rx={104} ry={52} fill="rgba(56,189,248,0.34)" stroke={V10_COLORS.line} strokeWidth={2.4} />
      <text x={918} y={250} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
        LAKE BLED
      </text>
      {[755, 1081].map((rx, idx) => (
        <g key={idx}>
          <line x1={rx} y1={170} x2={rx + (idx === 0 ? 34 : -34)} y2={200} stroke={V10_COLORS.crimsonPillBg} strokeWidth={4} />
          <line x1={rx + (idx === 0 ? 28 : -28)} y1={184} x2={rx + (idx === 0 ? 40 : -40)} y2={206} stroke="#FFFFFF" strokeWidth={3} />
        </g>
      ))}
      <text x={918} y={404} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={50} fontWeight={700} fill="#FFFFFF">
        CLEAN WATERSHED
      </text>
      <text x={918} y={446} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.lineMuted}>
        1982–1985 RING SEWER · STOPS NEW RUNOFF
      </text>
    </svg>
  );
};

export const Ep19Chapter06: React.FC = () => {
  const ch = getEp19Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations ~[17.1s, 13.6s, 21.0s, 19.7s, 16.2s] -> 14 shots (7 live video B-roll, 6 World-1 blueprint, 1 plate)
  const b0 = buildShotGrid(seqDur[0], 3);
  const b1 = buildShotGrid(seqDur[1], 2);
  const b2 = buildShotGrid(seqDur[2], 3);
  const b3 = buildShotGrid(seqDur[3], 3);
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
          { file: "audio/sfx/caliper_click.wav", startFrame: b0[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/sonar_ping.wav", startFrame: seqDur[0] + seqDur[1] + b2[0], durationFrames: 38, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + b4[1], durationFrames: 42, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 1982-1985 Ring Sewer + Siphon Combo Breaking the Iron Cycle */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_outfall_combo_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_08_pipe_water_outfall.mp4"
                    imageSrc="media/ep19/broll_08_poster.jpg"
                    fieldStamp="1982-1985 • RING SEWER + OLSZEWSKI SIPHON"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE TWO-FRONT FIX"
                      value="EXTERNAL + INTERNAL"
                      sublabel="INTERCEPT SEWAGE + DRAIN LEGACY P"
                      position="bottom-left"
                      accent="brass"
                      startFrame={10}
                      durationFrames={130}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_two_front_compare",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="HOW THE IRON CYCLE FINALLY BROKE"
                    headline="PIPES ALONE WEREN'T ENOUGH — IT TOOK BOTH"
                    drawingNumber="CMP 19-11"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 48, width: "100%", justifyContent: "center", alignItems: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="1982-1985 RING SEWER"
                        title="STOPPED NEW NUTRIENTS"
                        width={580}
                        accent="brass"
                        revealStartFrame={0}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <svg viewBox="0 0 140 120" style={{ width: 140, height: 120, flexShrink: 0 }}>
                            <circle cx={70} cy={60} r={44} fill="none" stroke={V10_COLORS.brass} strokeWidth={5} strokeDasharray="10 6" />
                            <circle cx={70} cy={60} r={22} fill="rgba(56,189,248,0.28)" stroke={V10_COLORS.line} strokeWidth={2} />
                            <text x={70} y={65} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={13} fontWeight={700} fill="#FFFFFF">
                              BLED
                            </text>
                          </svg>
                          <div>
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.brass }}>
                              INTERCEPTED RUNOFF
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 6 }}>
                              CUT HOTEL & TOWN WASTEWATER AT THE SHORE
                            </div>
                          </div>
                        </div>
                      </BlueprintSpecCard>

                      <BlueprintSpecCard
                        eyebrow="1982 DEEP SIPHON"
                        title="DRAINED LEGACY MUD"
                        width={580}
                        accent="brass"
                        revealStartFrame={26}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <svg viewBox="0 0 140 120" style={{ width: 140, height: 120, flexShrink: 0 }}>
                            <path d="M 16 90 L 76 86 L 96 24 L 128 66" fill="none" stroke={V10_COLORS.brass} strokeWidth={5} />
                            <circle cx={16} cy={90} r={8} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2} />
                          </svg>
                          <div>
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.brass }}>
                              294 KG/YR P OUT
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 6 }}>
                              STARVED ANOXIC IRON-TWO FEEDBACK LOOP
                            </div>
                          </div>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_alpine_clarity_falls_broll",
                startFrame: b0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_06_nps_mountain_falls_pd.mp4"
                    imageSrc="media/ep19/broll_06_poster.jpg"
                    fieldStamp="EXTERNAL + INTERNAL • IRON RUST SEAL RESTORED"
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

        {/* BEAT 02: By 1990 Turquoise Clarity Returns — Count Pale Limestone Cobbles Below Oars */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_cobbles_water_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_13_clear_limestone_water.mp4"
                    imageSrc="media/ep19/broll_13_poster.jpg"
                    fieldStamp="BY 1990 • DEEP PHOSPHORUS PLUNGED • TURQUOISE RESTORED"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch06_rowboat_recovery_broll",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_10_alpine_rowboat.mp4"
                    imageSrc="media/ep19/broll_10_poster.jpg"
                    fieldStamp="BLOOD-ALGAE MATS FADED • CLEAR METERS BELOW YOUR OARS"
                    loopVideo={false}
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

        {/* BEAT 03: Global 50-Lake Olszewski Fleet (Kortowskie, Piburg, Mauensee, Devil's Lake, Pine Lake) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_europe_50lakes_map",
                startFrame: b2[0],
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="GLOBAL FLEET // 50+ STRATIFIED LAKES"
                    title="OLSZEWSKI SIPHONS ACROSS EUROPE"
                    center={[13.5, 49.0]}
                    scale={2300}
                    pins={[
                      {
                        name: "MAUENSEE, CH",
                        lon: 8.07,
                        lat: 47.17,
                        tag: "152 → 41 G/M² ALGAE",
                        revealFrame: 6,
                        labelSide: "left",
                      },
                      {
                        name: "LAKE PIBURG, AT",
                        lon: 10.89,
                        lat: 47.19,
                        tag: "ACTIVE SINCE 1970",
                        revealFrame: 16,
                        labelSide: "top",
                      },
                      {
                        name: "LAKE BLED, SI",
                        lon: 14.09,
                        lat: 46.36,
                        tag: "1982 · 294 KG/YR P",
                        accent: true,
                        revealFrame: 26,
                        labelSide: "bottom",
                      },
                      {
                        name: "KORTOWSKIE, PL",
                        lon: 20.45,
                        lat: 53.76,
                        tag: "1956 FIRST PROTOTYPE",
                        revealFrame: 36,
                        labelSide: "right",
                      },
                    ]}
                    arcs={[
                      { from: [20.45, 53.76], to: [14.09, 46.36], label: "1956 → 1982 TRANSFER", startFrame: 12, durationFrames: 34 },
                      { from: [14.09, 46.36], to: [8.07, 47.17], startFrame: 28, durationFrames: 30 },
                    ]}
                  />
                ),
              },
              {
                id: "ch06_mauensee_recovery_chart",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="PEER-REVIEWED RECOVERY // NÜRNBERG (2007)"
                    headline="MAUENSEE SLASHED CYANOBACTERIA BY 73%"
                    drawingNumber="CMP 19-12"
                    tone="lit-drafting"
                  >
                    <StagedBlueprintChart
                      title="HYPOLIMNETIC WITHDRAWAL RESULTS (G/M²)"
                      subtitle="MAUENSEE CYANOBACTERIA BIOMASS + NORTH AMERICAN FLEET"
                      framed={false}
                      width={1160}
                      height={540}
                      maxValue={170}
                      calloutText="50+ LAKES • FRACTION OF AERATION COST"
                      calloutFrame={46}
                      series={[
                        {
                          name: "Cyanobacteria Biomass (g/m²)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 6,
                          revealDurationFrames: 42,
                          points: [
                            { label: "PRE-SIPHON", value: 152, displayValue: "152" },
                            { label: "YEAR 2", value: 112, displayValue: "112" },
                            { label: "YEAR 5", value: 74, displayValue: "74" },
                            { label: "YEAR 8", value: 52, displayValue: "52" },
                            { label: "POST-SIPHON", value: 41, displayValue: "41" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_global_lakes_broll",
                startFrame: b2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_17_alpine_shore_aerial.mp4"
                    imageSrc="media/ep19/broll_17_poster.jpg"
                    fieldStamp="DEVIL'S LAKE (WI) & PINE LAKE (AB) • PASSIVE GRAVITY FLEET"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="MAUENSEE CYANOBACTERIA"
                      unitLabel="G/M²"
                      position="bottom-right"
                      startFrame={10}
                      durationFrames={130}
                      bars={[
                        { label: "Before Siphon", value: 152, displayValue: "152 G/M²", accent: true },
                        { label: "After Siphon", value: 41, displayValue: "41 G/M²" },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal({ axis: "vertical" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: 40-Year Warming Winter Climate Pressure Test */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_milder_winter_broll",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_03_frozen_alps_lake.mp4"
                    imageSrc="media/ep19/broll_03_poster.jpg"
                    fieldStamp="40+ YEARS LATER • MILDER WINTERS • EARLIER SPRING WARMING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE CLIMATE SQUEEZE"
                      value="LONGER SUMMER LID"
                      sublabel="EXTRA WEEKS FOR BOTTOM MICROBES TO BURN O₂"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={10}
                      durationFrames={130}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_stratification_stretch_bp",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-19 // 40-YEAR PRESSURE TEST"
                    eyebrow="WARMER ALPINE CALENDAR"
                    headline="WARMER WINTERS PUSH THE SIPHON HARDER"
                    tone="deep-lab"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      {/* Timeline bar 1982 vs 2026 stratified season */}
                      <text x={140} y={175} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.line}>
                        1982 THERMAL LID WINDOW (MAY → OCT)
                      </text>
                      <rect x={140} y={195} width={960} height={54} fill="rgba(20,86,166,0.34)" stroke={V10_COLORS.lineMuted} strokeWidth={2} />
                      <rect x={360} y={195} width={520} height={54} fill={V10_COLORS.brass} />
                      <text x={620} y={232} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#0A1F3A">
                        ~6 MONTHS SEALED
                      </text>

                      <text x={140} y={325} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#FFFFFF">
                        TODAY: EARLIER SPRING + LATE AUTUMN
                      </text>
                      <rect x={140} y={345} width={960} height={54} fill="rgba(20,86,166,0.34)" stroke={V10_COLORS.line} strokeWidth={2} />
                      <rect x={250} y={345} width={730} height={54} fill={V10_COLORS.crimsonPillBg} />
                      <text x={615} y={382} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
                        WEEKS LONGER ANOXIA WINDOW
                      </text>
                      <DimensionLine x1={250} y1={432} x2={980} y2={432} label="HIGHER OXYGEN DEMAND ON FLOOR" offset={34} side="below" startFrame={10} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_specimen_stage3",
                startFrame: b3[2],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="BLED-1982"
                    specimenName="LAKE BLED GLACIAL BASIN"
                    stages={EP19_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.18}
                    renderSpecimenSvg={renderEp19SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: Hard-Won Rule of Engineering — Hardware Buys Decades, Clean Watershed Wins */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_outfall_vault_plate",
                startFrame: b4[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep19/plate_04_jezernica_outfall.jpg"
                    fieldStamp="STEEL & GRAVITY BUY DECADES • HARDWARE ALONE CANNOT WIN"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch06_engineering_rule_bp",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-20 // FIELD ENGINEER'S RULE"
                    eyebrow="THE FINAL EQUATION"
                    headline="GRAVITY BUYS TIME • CLEAN WATERSHEDS WIN"
                    tone="deep-lab"
                  >
                    <Ch06EngineeringRuleSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_final_lake_broll",
                startFrame: b4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_09_autumn_mist_lake.mp4"
                    imageSrc="media/ep19/broll_09_poster.jpg"
                    fieldStamp="LAKE BLED • BREATHING BY GRAVITY SINCE 1982"
                    loopVideo={false}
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
