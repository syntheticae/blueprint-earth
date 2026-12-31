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
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BrollFloatingChart,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  DimensionLine,
  DrawOnPath,
  ForceVector,
  RealWorldProofBeat,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp19Chapter } from "./ep19Data";
import { GlacialBasinLayersCad3D } from "./Ep19Cad3D";
import { ThermalDensityWallSim } from "./Ep19Sims";

const TRANS = 16;

const Ch02TwoFluidsSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const dashShift = -(frame * 1.5);
  const pulseX = 90 + ((frame * 8) % 840);
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      <rect x={70} y={110} width={880} height={155} fill="rgba(56,189,248,0.24)" stroke={V10_COLORS.line} strokeWidth={2.6} />
      <rect x={70} y={265} width={880} height={225} fill="rgba(10,45,96,0.78)" stroke={V10_COLORS.brass} strokeWidth={2.6} />
      <DrawOnPath d="M 70 265 L 950 265" startFrame={4} durFrames={22} weight="hero" color={V10_COLORS.brass} />
      <line x1={70} y1={265} x2={950} y2={265} stroke="#FFFFFF" strokeWidth={2} strokeDasharray="16 10" strokeDashoffset={dashShift} opacity={0.78} />
      <circle cx={pulseX} cy={265} r={6.5} fill={V10_COLORS.brass} />
      <text x={510} y={196} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.line}>
        EPILIMNION · 0–8 M · 24°C · 997 KG/M³
      </text>
      <text x={510} y={390} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.brass}>
        HYPOLIMNION · 10–30 M · 5°C · 1,000 KG/M³
      </text>
      <DimensionLine x1={975} y1={110} x2={975} y2={265} label="6–8 M WARM CAP" offset={20} side="right" startFrame={8} fontSize={18} />
      <DimensionLine x1={975} y1={265} x2={975} y2={490} label="20 M COLD VAULT" offset={20} side="right" startFrame={14} fontSize={18} />
    </svg>
  );
};

export const Ep19Chapter02: React.FC = () => {
  const ch = getEp19Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations ~[24.5s, 19.1s, 14.8s, 16.1s, 13.0s] -> 14 shots (5 live video B-roll, 9 World-1 blueprint)
  const b0 = buildShotGrid(seqDur[0], 4);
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
          { file: "audio/sfx/sonar_ping.wav", startFrame: seqDur[0] + seqDur[1] + b2[0], durationFrames: 40, volume: 0.14 },
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + b4[1], durationFrames: 42, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: The 4°C Freshwater Density Anomaly */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_frozen_lake_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_03_frozen_alps_lake.mp4"
                    imageSrc="media/ep19/broll_03_poster.jpg"
                    fieldStamp="FRESHWATER ANOMALY • ICE FLOATS ON 4°C WATER"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="PEAK LIQUID DENSITY"
                      value="4.0°C = 1,000 KG/M³"
                      sublabel="HEAVIEST LIQUID BEFORE CRYSTAL EXPANSION"
                      position="bottom-left"
                      accent="brass"
                      startFrame={10}
                      durationFrames={135}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_density_anomaly_sim",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-05 // HYDROGEN BOND CURVE"
                    eyebrow="MOLECULAR QUIRK"
                    headline="WATER HITS MAXIMUM DENSITY AT 4°C"
                  >
                    <ThermalDensityWallSim mode="density_anomaly" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_density_chart_compare",
                startFrame: b0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THERMAL EXPANSION CURVE"
                    headline="ICE AT 0°C AND SUMMER WATER AT 24°C BOTH FLOAT"
                    drawingNumber="CMP 19-03"
                    tone="lit-drafting"
                  >
                    <StagedBlueprintChart
                      title="FRESHWATER DENSITY VS TEMPERATURE"
                      subtitle="KG PER CUBIC METER (SHARP PEAK AT 4°C)"
                      framed={false}
                      width={1160}
                      height={540}
                      maxValue={1001}
                      calloutText="3 KG/M³ MARGIN SPLITS THE LAKE"
                      calloutFrame={48}
                      series={[
                        {
                          name: "Density (kg/m³)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 6,
                          revealDurationFrames: 42,
                          points: [
                            { label: "0°C ICE", value: 917, displayValue: "917" },
                            { label: "0°C LIQ", value: 999.8, displayValue: "999.8" },
                            { label: "4°C PEAK", value: 1000.0, displayValue: "1,000" },
                            { label: "12°C", value: 999.5, displayValue: "999.5" },
                            { label: "24°C SUM", value: 997.3, displayValue: "997.3" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_hydrogen_lattice_bp",
                startFrame: b0[3],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="MOLECULAR SPACING"
                    headline="WHY BOTH EXTREMES BECOME BUOYANT"
                    drawingNumber="CMP 19-04"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 48, width: "100%", justifyContent: "center", alignItems: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="0°C CRYSTAL LATTICE"
                        title="OPEN HEXAGONAL CAGE"
                        width={580}
                        accent="brass"
                        revealStartFrame={0}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                          <svg viewBox="0 0 140 130" style={{ width: 140, height: 130, flexShrink: 0 }}>
                            <polygon points="70,12 118,38 118,90 70,116 22,90 22,38" fill="rgba(56,189,248,0.18)" stroke={V10_COLORS.line} strokeWidth={2.8} />
                            {[
                              [70, 12],
                              [118, 38],
                              [118, 90],
                              [70, 116],
                              [22, 90],
                              [22, 38],
                            ].map(([cx, cy], idx) => (
                              <circle key={idx} cx={cx} cy={cy} r={8} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2} />
                            ))}
                          </svg>
                          <div>
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 48, fontWeight: 700, color: V10_COLORS.line }}>
                              EXPANDS 9%
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.lineMuted, marginTop: 6 }}>
                              EMPTY POCKETS MAKE ICE FLOAT ON TOP
                            </div>
                          </div>
                        </div>
                      </BlueprintSpecCard>

                      <BlueprintSpecCard
                        eyebrow="24°C SUMMER SUN"
                        title="THERMAL VIBRATION"
                        width={580}
                        accent="crimson"
                        revealStartFrame={26}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                          <svg viewBox="0 0 140 130" style={{ width: 140, height: 130, flexShrink: 0 }}>
                            {[
                              [34, 34],
                              [104, 30],
                              [68, 66],
                              [28, 98],
                              [108, 96],
                            ].map(([cx, cy], idx) => (
                              <g key={idx}>
                                <circle cx={cx} cy={cy} r={11} fill="rgba(217,30,54,0.45)" stroke="#FFFFFF" strokeWidth={2} />
                              </g>
                            ))}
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
                                fontSize: 44,
                                fontWeight: 700,
                              }}
                            >
                              997.3 KG/M³
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 8 }}>
                              LIGHT WARM SHEET LOCKS ABOVE COLD FLOOR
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
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: May-July Sunlit Blanket Splitting One Lake Into Two Fluids */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_warm_surface_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_13_clear_limestone_water.mp4"
                    imageSrc="media/ep19/broll_13_poster.jpg"
                    fieldStamp="MAY SUNLIGHT • TOP 6-8 METERS WARM TO 24°C"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="SUMMER DENSITY SPLIT"
                      unitLabel="KG/M³"
                      position="bottom-right"
                      startFrame={10}
                      durationFrames={130}
                      bars={[
                        { label: "24°C Warm Surface", value: 997.3, displayValue: "997.3" },
                        { label: "4°C Deep Floor", value: 1000.0, displayValue: "1,000.0", accent: true },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_3d_basin_layers",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  /* Sculpted CadModel3D turntable of Lake Bled's twin stratified layers with pointer callouts */
                  <GlacialBasinLayersCad3D />
                ),
              },
              {
                id: "ch02_two_fluids_bp",
                startFrame: b1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-06 // TWO-FLUID SPLIT"
                    eyebrow="ONLY 3 KG/M³ DIFFERENCE"
                    headline="A TINY MARGIN SPLITS ONE LAKE IN TWO"
                  >
                    <Ch02TwoFluidsSvg />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal({ axis: "vertical" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: July Dive Into the Thermocline Wall */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_underwater_dive_broll",
                startFrame: b2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_04_underwater_sunbeams.mp4"
                    imageSrc="media/ep19/broll_04_poster.jpg"
                    fieldStamp="JULY DIVE • 24°C TO 5°C IN METERS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE THERMOCLINE CLIFF"
                      value="24°C → 5°C"
                      sublabel="SHARP DENSITY BARRIER BLOCKS MIXING"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={10}
                      durationFrames={135}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_thermocline_lid_sim",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-07 // THERMOCLINE LID"
                    eyebrow="INVISIBLE CEILING"
                    headline="WARM SURFACE SEALED ABOVE ICY DARKNESS"
                  >
                    <ThermalDensityWallSim mode="thermocline_lid" />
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

        {/* BEAT 04: Oil-Over-Vinegar Jar & Wind Energy Limit */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_oil_vinegar_compare",
                startFrame: b3[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="INTUITIVE ANALOGY"
                    headline="WARM OLIVE OIL FLOATING ON COLD VINEGAR"
                    drawingNumber="CMP 19-05"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 48, width: "100%", justifyContent: "center", alignItems: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="SURFACE WIND FORCE"
                        title="SLOSHES ONLY TOP 8 M"
                        width={580}
                        accent="brass"
                        revealStartFrame={0}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                          <svg viewBox="0 0 150 130" style={{ width: 150, height: 130, flexShrink: 0 }}>
                            <rect x={25} y={14} width={100} height={46} fill="rgba(245,200,75,0.34)" stroke={V10_COLORS.brass} strokeWidth={2.5} />
                            <rect x={25} y={60} width={100} height={58} fill="rgba(10,45,96,0.85)" stroke={V10_COLORS.line} strokeWidth={2.5} />
                            <path d="M 35 34 Q 55 24 75 34 T 115 34" fill="none" stroke="#FFFFFF" strokeWidth={3} />
                          </svg>
                          <div>
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.brass }}>
                              SHALLOW RIPPLES
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 6 }}>
                              GUSTS DISSIPATE ABOVE THE BOUNDARY
                            </div>
                          </div>
                        </div>
                      </BlueprintSpecCard>

                      <BlueprintSpecCard
                        eyebrow="DENSITY BARRIER"
                        title="OXYGEN STOPPED DEAD"
                        width={580}
                        accent="crimson"
                        revealStartFrame={26}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                          <svg viewBox="0 0 150 130" style={{ width: 150, height: 130, flexShrink: 0 }}>
                            <line x1={15} y1={65} x2={135} y2={65} stroke={V10_COLORS.crimsonPillBg} strokeWidth={5} strokeDasharray="10 6" />
                            <line x1={75} y1={16} x2={75} y2={52} stroke="#FFFFFF" strokeWidth={3} />
                            <polygon points="66,46 84,46 75,58" fill="#FFFFFF" />
                            <text x={75} y={102} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
                              BLOCKED O₂
                            </text>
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
                                fontSize: 42,
                                fontWeight: 700,
                              }}
                            >
                              ZERO DOWNDRAFT
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 8 }}>
                              ALPINE STORMS CANNOT PUNCH THROUGH
                            </div>
                          </div>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_castle_wind_broll",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_02_bled_island_church.mp4"
                    imageSrc="media/ep19/broll_02_poster.jpg"
                    fieldStamp="BLED CASTLE GUSTS • ENERGY STOPS AT 8 METERS"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch02_wind_shear_bp",
                startFrame: b3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-08 // WIND SHEAR LIMIT"
                    eyebrow="BOUNCED CIRCULATION"
                    headline="SURFACE CURRENTS REBOUND OFF THE THERMOCLINE"
                    tone="deep-lab"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      <rect x={120} y={135} width={1000} height={145} fill="rgba(56,189,248,0.20)" stroke={V10_COLORS.line} strokeWidth={2.4} />
                      <rect x={120} y={280} width={1000} height={210} fill="rgba(10,45,96,0.82)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
                      <DrawOnPath d="M 120 280 L 1120 280" startFrame={0} durFrames={20} weight="hero" color={V10_COLORS.brass} />
                      <ForceVector x1={240} y1={175} x2={520} y2={175} label="WIND PUSHES TOP LAYER" startFrame={6} />
                      <ForceVector x1={960} y1={245} x2={680} y2={245} label="RETURN FLOW ABOVE LID" startFrame={12} />
                      <rect x={390} y={362} width={460} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} />
                      <text x={620} y={398} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
                        DEEP 20 M CHAMBER STAYS ISOLATED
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

        {/* BEAT 05: Sealed 6-Month Hypolimnion Bridge to Chemical Bomb */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_valley_mist_broll",
                startFrame: b4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_16_alpine_valley_mist.mp4"
                    imageSrc="media/ep19/broll_16_poster.jpg"
                    fieldStamp="HYPOLIMNION • SEALED OFF FOR 6 STRAIGHT MONTHS"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch02_chemical_bomb_bridge_bp",
                startFrame: b4[1],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-08B // CHAPTER 03 BRIDGE"
                    eyebrow="LOCKED DARK CHAMBER"
                    headline="WHEN BOTTOM OXYGEN HITS ZERO, THE FLOOR IGNITES"
                    tone="deep-lab"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      <rect x={160} y={120} width={920} height={340} fill="rgba(10,45,96,0.78)" stroke={V10_COLORS.line} strokeWidth={2.6} />
                      <line x1={160} y1={210} x2={1080} y2={210} stroke={V10_COLORS.brass} strokeWidth={3} strokeDasharray="10 6" />
                      <text x={620} y={178} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
                        6 MONTHS WITHOUT FRESH ATMOSPHERIC OXYGEN
                      </text>
                      <rect x={320} y={295} width={600} height={74} rx={6} fill={V10_COLORS.crimsonPillBg} />
                      <text x={620} y={344} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={48} fontWeight={700} fill="#FFFFFF">
                        THE SEDIMENT PHOSPHORUS BOMB
                      </text>
                      <DimensionLine x1={160} y1={485} x2={1080} y2={485} label="20 METERS OF TRAPPED HYPOLIMNION" offset={22} side="below" startFrame={10} />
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
