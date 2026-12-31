import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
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
  BlueprintSplitFlap,
  BrollKineticStatPill,
  BrollStickerCallout,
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
import { OlszewskiSiphonArchCad3D } from "./Ep19Cad3D";
import { SiphonHydraulicsSim } from "./Ep19Sims";
import { EP19_SPECIMEN_STAGES, renderEp19SpecimenSvg } from "./Ep19Specimen";

const TRANS = 16;

const Ch05AtmospherePushSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const dashShift = -(frame * 1.8);
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      <DrawOnPath d="M 80 220 L 680 220" startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />
      <DrawOnPath
        d="M 190 430 L 630 410 L 740 155 L 960 360"
        startFrame={6}
        durFrames={28}
        weight="hero"
        color={V10_COLORS.brass}
      />
      <path
        d="M 190 430 L 630 410 L 740 155 L 960 360"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={3}
        strokeDasharray="10 18"
        strokeDashoffset={dashShift}
        opacity={0.78}
      />
      <ForceVector x1={370} y1={115} x2={370} y2={205} label="101.3 KPA ATMOSPHERE" startFrame={8} />
      <ForceVector x1={875} y1={170} x2={955} y2={295} label="HEAVY DOWNHILL LEG" startFrame={14} />
      <DimensionLine x1={700} y1={155} x2={700} y2={220} label="LOW CREST < 7 M" offset={42} side="left" startFrame={12} fontSize={18} />
      <DimensionLine x1={1015} y1={220} x2={1015} y2={360} label="5.0 M NET HEAD" offset={20} side="right" startFrame={16} fontSize={18} />
    </svg>
  );
};

const Ch05ExportMathSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const fillP = interpolate(frame, [6, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const kgVal = Math.round(fillP * 294);
  const shimmerH = 260 * fillP;
  const glowOp = 0.65 + 0.35 * Math.sin(frame * 0.16);
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      <rect x={80} y={135} width={430} height={310} fill="rgba(20,86,166,0.42)" stroke={V10_COLORS.lineMuted} strokeWidth={2.4} />
      <rect x={100} y={405} width={390} height={26} fill="rgba(56,189,248,0.35)" />
      <text x={295} y={205} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.lineMuted}>
        SURFACE WATER NUTRIENTS
      </text>
      <text x={295} y={320} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={86} fontWeight={700} fill={V10_COLORS.line}>
        1× BASE
      </text>

      <rect x={720} y={135} width={440} height={310} fill="rgba(10,45,96,0.82)" stroke={V10_COLORS.brass} strokeWidth={3.2} />
      <rect x={734} y={431 - shimmerH} width={412} height={shimmerH} fill="rgba(245,200,75,0.16)" />
      <text x={940} y={205} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
        DEEP 25.3 M HYPOLIMNION
      </text>
      <text x={940} y={320} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={86} fontWeight={700} fill={V10_COLORS.brass}>
        10× RICHER
      </text>
      <text x={940} y={395} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#FFFFFF" opacity={glowOp}>
        7.17M M³/YR • {kgVal} KG PURE P OUT
      </text>
      <ForceVector x1={540} y1={290} x2={690} y2={290} label="TARGET DEEP" startFrame={8} />
    </svg>
  );
};

export const Ep19Chapter05: React.FC = () => {
  const ch = getEp19Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations ~[13.5s, 25.8s, 23.6s, 22.4s, 27.1s] -> 17 shots (6 live video B-roll, 9 World-1 blueprint, 2 plates)
  const b0 = buildShotGrid(seqDur[0], 2);
  const b1 = buildShotGrid(seqDur[1], 4);
  const b2 = buildShotGrid(seqDur[2], 4);
  const b3 = buildShotGrid(seqDur[3], 3);
  const b4 = buildShotGrid(seqDur[4], 4);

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
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + b1[1], durationFrames: 36, volume: 0.14 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + b2[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + b4[2], durationFrames: 36, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 1956 Professor Olszewski's Flip at Lake Kortowskie, Poland */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_kortowskie_river_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_12_mountain_river_rush.mp4"
                    imageSrc="media/ep19/broll_12_poster.jpg"
                    fieldStamp="1956 • LAKE KORTOWSKIE, POLAND • PROF. OLSZEWSKI"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch05_surface_vs_bottom_flip_bp",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE 1956 ENGINEERING FLIP"
                    headline="CLOSE THE SURFACE RIM • DRAIN THE DEAD FLOOR"
                    drawingNumber="CMP 19-08"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 48, width: "100%", justifyContent: "center", alignItems: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="NATURAL LAKE OUTLET"
                        title="WASTES CLEAN TOP WATER"
                        width={580}
                        accent="crimson"
                        revealStartFrame={0}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <svg viewBox="0 0 150 120" style={{ width: 150, height: 120, flexShrink: 0 }}>
                            <rect x={12} y={14} width={126} height={38} fill="rgba(56,189,248,0.28)" stroke={V10_COLORS.line} strokeWidth={2} />
                            <rect x={12} y={52} width={126} height={54} fill="rgba(217,30,54,0.34)" stroke="#FFFFFF" strokeWidth={2} />
                            <line x1={84} y1={32} x2={146} y2={32} stroke="#FFFFFF" strokeWidth={4} />
                            <polygon points="136,26 148,32 136,38" fill="#FFFFFF" />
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
                              TRAPS PHOSPHORUS
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 8 }}>
                              EXPORTING CLEAN WATER SOLVES NOTHING
                            </div>
                          </div>
                        </div>
                      </BlueprintSpecCard>

                      <BlueprintSpecCard
                        eyebrow="OLSZEWSKI SIPHON · 1956"
                        title="EXPORTS ANOXIC FLOOR"
                        width={580}
                        accent="brass"
                        revealStartFrame={12}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <svg viewBox="0 0 150 120" style={{ width: 150, height: 120, flexShrink: 0 }}>
                            <rect x={12} y={14} width={126} height={38} fill="rgba(56,189,248,0.24)" stroke={V10_COLORS.line} strokeWidth={2} />
                            <rect x={12} y={52} width={126} height={54} fill="rgba(10,45,96,0.86)" stroke={V10_COLORS.brass} strokeWidth={2} />
                            <path d="M 32 88 L 96 84 L 116 20 L 144 64" fill="none" stroke={V10_COLORS.brass} strokeWidth={5} />
                          </svg>
                          <div>
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.brass }}>
                              10× NUTRIENT EXPORT
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 6 }}>
                              PULLS DEAD WATER STRAIGHT OVER THE RIM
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
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: 1981-1982 Lake Bled Siphon Build (2,856m of 40cm Steel Pipe to 25.3m, 5m Drop) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_3d_siphon_arch",
                startFrame: b1[0],
                render: () => (
                  /* Sculpted CadModel3D turntable of Lake Bled's 40cm twin-branch Olszewski siphon arch */
                  <OlszewskiSiphonArchCad3D />
                ),
              },
              {
                id: "ch05_underwater_pipes_plate",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep19/plate_03_underwater_pipes.jpg"
                    fieldStamp="1981-1982 BUILD • 2,856 M OF 40 CM STEEL PIPE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep19/cutout_bellmouth_intake.png"
                      label="FLARED BELLMOUTH INTAKE"
                      sublabel="25.3 M DEPTH • TWIN GLACIAL BRANCHES"
                      position="bottom-right"
                      startFrame={8}
                      durationFrames={130}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_shore_arch_broll",
                startFrame: b1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_17_alpine_shore_aerial.mp4"
                    imageSrc="media/ep19/broll_17_poster.jpg"
                    fieldStamp="EAST SHORE SILL • DROPS 5.0 M INTO JEZERNICA VALLEY"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch05_specimen_stage2",
                startFrame: b1[3],
                cutAccent: "flash",
                render: () => (
                  <SpecimenSpine
                    specimenCode="BLED-1982"
                    specimenName="LAKE BLED GLACIAL BASIN"
                    stages={EP19_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.48}
                    renderSpecimenSvg={renderEp19SpecimenSvg}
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

        {/* BEAT 03: Zero-Pump Atmospheric Push & 10.3m Sea-Level / ~7m Alpine Barometric Wall */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_barometric_sim",
                startFrame: b2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-16 // BAROMETRIC CEILING"
                    eyebrow="ZERO ELECTRIC PUMPS"
                    headline="ATMOSPHERE HITS A HARD WALL AT 10.3 M"
                  >
                    <SiphonHydraulicsSim mode="barometric_10_3m" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_steel_pipe_broll",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_15_steel_plant_pipes.mp4"
                    imageSrc="media/ep19/broll_15_poster.jpg"
                    fieldStamp="PRIMED STEEL TUBE • GRAVITY + AIR PRESSURE ONLY"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch05_watershed_head_broll",
                startFrame: b2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_14_alpine_forest_creek.mp4"
                    imageSrc="media/ep19/broll_14_poster.jpg"
                    fieldStamp="475 M ALTITUDE + PIPE FRICTION CAP CREST AT ~7 M"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch05_atmosphere_push_bp",
                startFrame: b2[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-16B // PRESSURE BALANCE"
                    eyebrow="HOW A SIPHON REALLY LIFTS"
                    headline="AIR PRESSURE SHOVES WATER UPHILL — GRAVITY PULLS IT DOWN"
                    tone="deep-lab"
                  >
                    <Ch05AtmospherePushSvg />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal({ axis: "horizontal" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Dissolved Methane / H2S Fizz Air-Lock & Air-Bleed Valve Solution */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_dissolved_gas_broll",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_07_rising_bubbles_blue.mp4"
                    imageSrc="media/ep19/broll_07_poster.jpg"
                    fieldStamp="VACUUM CREST • METHANE, N₂ & H₂S FIZZ LIKE WARM SODA"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep19/cutout_air_bleed_valve.png"
                      label="CREST AIR-BLEED VALVE"
                      sublabel="PURGES GAS POCKETS BEFORE AIR LOCK"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={10}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_gas_airlock_sim",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-17 // GAS AIRLOCK & SKIM"
                    eyebrow="KEEPING FLOW CONTINUOUS"
                    headline="LOW ARCH + AIR-BLEED VALVES + CALM INTAKE"
                  >
                    <SiphonHydraulicsSim mode="gas_airlock_skim" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_valve_hardware_compare",
                startFrame: b3[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="TWO HIDDEN HARDWARE SAFEGUARDS"
                    headline="BEAT GAS AIR-LOCK • NEVER DRAG THE THERMOCLINE"
                    drawingNumber="CMP 19-09"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 48, width: "100%", justifyContent: "center", alignItems: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="CREST PROTECTION"
                        title="AIR-BLEED VALVE"
                        width={580}
                        accent="brass"
                        revealStartFrame={0}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                          <Img
                            src={staticFile("media/ep19/cutout_air_bleed_valve.png")}
                            style={{ width: 155, height: 155, objectFit: "contain", filter: "drop-shadow(0 12px 20px rgba(6,24,52,0.55))" }}
                          />
                          <div>
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.brass }}>
                              VENTS CH₄ & H₂S GAS
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 6 }}>
                              PREVENTS VACUUM BUBBLES FROM BREAKING FLOW
                            </div>
                          </div>
                        </div>
                      </BlueprintSpecCard>

                      <BlueprintSpecCard
                        eyebrow="LAKEBED SKIMMING"
                        title="FLARED BELLMOUTH"
                        width={580}
                        accent="brass"
                        revealStartFrame={12}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                          <Img
                            src={staticFile("media/ep19/cutout_bellmouth_intake.png")}
                            style={{ width: 155, height: 155, objectFit: "contain", filter: "drop-shadow(0 12px 20px rgba(6,24,52,0.55))" }}
                          />
                          <div>
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.brass }}>
                              CALM LAMINAR DRAW
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 6 }}>
                              SKIMS ONLY COLD FLOOR • ZERO EARLY OVERTURN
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
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: 300 L/s Peak, 7.17M m³/yr, 294 kg/yr Pure Phosphorus Export at 0 kW */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_outfall_jet_broll",
                startFrame: b4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_08_pipe_water_outfall.mp4"
                    imageSrc="media/ep19/broll_08_poster.jpg"
                    fieldStamp="THROTTLED GRAVITY OUTFALL • UP TO 300 LITERS/SEC"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO ELECTRIC MOTOR POWER"
                      value="300 L/S PEAK"
                      sublabel="7.17 MILLION M³ EXPORTED EVERY YEAR"
                      position="bottom-right"
                      accent="brass"
                      startFrame={10}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_jezernica_vault_plate",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep19/plate_04_jezernica_outfall.jpg"
                    fieldStamp="JEZERNICA OUTLET VAULT • 40 CM THROTTLED VALVE"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch05_splitflap_payoff_bp",
                startFrame: b4[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ANNUAL NUTRIENT REMOVAL // NÜRNBERG (2007)"
                    headline="10× CONCENTRATED DEEP WATER = MASSIVE EXPORT"
                    drawingNumber="CMP 19-10"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 60, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="ANNUAL PHOSPHORUS EXPORTED"
                        fromValue="0 KG/YR"
                        toValue="294 KG/YR"
                        flipFrame={20}
                        flipDuration={18}
                        accent="brass"
                        width={460}
                        fontSize={82}
                      />
                      <BlueprintSplitFlap
                        label="ELECTRIC PUMP POWER REQUIRED"
                        fromValue="500 KW"
                        toValue="0 KW"
                        flipFrame={42}
                        flipDuration={16}
                        accent="brass"
                        width={420}
                        fontSize={82}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_export_math_bp",
                startFrame: b4[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-18 // GRAVITY PAYOFF"
                    eyebrow="SILENT YEAR-ROUND DRAINAGE"
                    headline="294 KG PURE PHOSPHORUS GONE EVERY YEAR"
                  >
                    <Ch05ExportMathSvg />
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
