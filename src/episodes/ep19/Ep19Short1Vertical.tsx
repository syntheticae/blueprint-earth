import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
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
  BrollKineticStatPill,
  CinemaAudioBedV10,
  DimensionLine,
  DrawOnPath,
  ForceVector,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp19Short } from "./ep19Data";
import { GlacialBasinLayersCad3D } from "./Ep19Cad3D";
import { IronPhosphorusRedoxSim, ThermalDensityWallSim } from "./Ep19Sims";

const TRANS = 10;

export const Ep19Short1Vertical: React.FC = () => {
  const short = getEp19Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations ~[5.23s, 13.77s, 11.43s, 14.47s, 4.10s] -> every beat hold strictly <= 3.6s!
  const b0 = buildShotGrid(seqDur[0], 2);
  const b1 = buildShotGrid(seqDur[1], 4);
  const b2 = buildShotGrid(seqDur[2], 4);
  const b3 = buildShotGrid(seqDur[3], 5);
  const b4 = buildShotGrid(seqDur[4], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + b1[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[1], durationFrames: 40, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Paradox Hook — Warm Lake Bled Above, Dead 4°C Floor Below */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_paradox_hook",
                startFrame: b0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep19/broll_01_lake_bled_aerial.mp4"
                    imageSrc="media/ep19/broll_01_poster.jpg"
                    eyebrow="LAKE BLED PARADOX"
                    headline="WARM TOP • DEAD FLOOR"
                    forceLabel="4°C DENSITY LID"
                    targetX={540}
                    targetY={940}
                    counterFrom="24°C TOP"
                    counterTo="0 O₂ FLOOR"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "88%", height: "88%" }}>
                        <rect x={80} y={180} width={660} height={150} fill="rgba(56,189,248,0.30)" stroke={V10_COLORS.line} strokeWidth={3} />
                        <rect x={80} y={330} width={660} height={240} fill="rgba(217,30,54,0.34)" stroke="#FFFFFF" strokeWidth={3} />
                        <line x1={80} y1={330} x2={740} y2={330} stroke={V10_COLORS.brass} strokeWidth={5} strokeDasharray="14 8" />
                        <text x={410} y={270} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={48} fontWeight={700} fill="#FFFFFF">
                          4°C DENSITY LID
                        </text>
                        <text x={410} y={465} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                          30.1 M ANOXIC FLOOR BELOW
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_bloom_proof_v",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep19/plate_02_bled_bloom.jpg"
                    fieldStamp="LAKE BLED • BURGUNDY BLOOD BLOOM BEFORE AUTUMN"
                    loopVideo={false}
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

        {/* BEAT 02: 4°C Peak Water Density & Oil-Over-Vinegar Summer Split */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_density_sim_v",
                startFrame: b1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S1A"
                    eyebrow="FRESHWATER ANOMALY"
                    headline="PEAK HEAVINESS AT 4°C"
                    vertical
                  >
                    <ThermalDensityWallSim mode="density_anomaly" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_lake_sun_broll_v",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_10_alpine_rowboat.mp4"
                    imageSrc="media/ep19/broll_10_poster.jpg"
                    fieldStamp="JULY SUNLIGHT • WARM SURFACE EXPANDS & FLOATS"
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="SUMMER DENSITY MARGIN"
                      value="997 vs 1,000"
                      sublabel="KG/M³ SPLITS ONE LAKE IN TWO"
                      position="top-right"
                      accent="brass"
                      startFrame={6}
                      durationFrames={85}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_basin_cad_v",
                startFrame: b1[2],
                cutAccent: "punch",
                render: () => <GlacialBasinLayersCad3D vertical />,
              },
              {
                id: "s1_oil_vinegar_compare_v",
                startFrame: b1[3],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="TWO SEPARATE FLUIDS"
                    headline="OLIVE OIL OVER COLD VINEGAR"
                    drawingNumber="CMP 19-S1"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 28, width: "100%", alignItems: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="SUNLIT TOP · 24°C"
                        title="WARM LIGHT BLANKET"
                        width={840}
                        accent="brass"
                        revealStartFrame={0}
                        staggerFrames={6}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                          <svg viewBox="0 0 120 96" style={{ width: 120, height: 96, flexShrink: 0 }}>
                            <rect x={8} y={10} width={104} height={42} fill="rgba(245,200,75,0.34)" stroke={V10_COLORS.brass} strokeWidth={2.5} />
                            <rect x={8} y={52} width={104} height={36} fill="rgba(10,45,96,0.82)" stroke={V10_COLORS.line} strokeWidth={2} />
                          </svg>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 48, fontWeight: 700, color: V10_COLORS.brass }}>
                            997 KG/M³ FLOATS ABOVE
                          </div>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="ICY BASEMENT · 4°C"
                        title="SEALED DEEP WATER"
                        width={840}
                        accent="crimson"
                        revealStartFrame={10}
                        staggerFrames={6}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                          <svg viewBox="0 0 120 96" style={{ width: 120, height: 96, flexShrink: 0 }}>
                            <rect x={8} y={10} width={104} height={36} fill="rgba(56,189,248,0.22)" stroke={V10_COLORS.line} strokeWidth={2} />
                            <rect x={8} y={46} width={104} height={42} fill="rgba(217,30,54,0.36)" stroke="#FFFFFF" strokeWidth={2.5} />
                          </svg>
                          <div
                            style={{
                              display: "inline-block",
                              backgroundColor: V10_COLORS.crimsonPillBg,
                              color: "#FFFFFF",
                              padding: "6px 14px",
                              borderRadius: 4,
                              fontFamily: V10_FONTS.condensed,
                              fontSize: 44,
                              fontWeight: 700,
                            }}
                          >
                            1,000 KG/M³ LOCKED BELOW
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

        {/* BEAT 03: Wind Blocked & Bacteria Burn Bottom Oxygen to Zero */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_thermocline_sim_v",
                startFrame: b2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S1B"
                    eyebrow="INVISIBLE DENSITY WALL"
                    headline="ALPINE WIND CANNOT PUSH OXYGEN DOWN"
                    vertical
                  >
                    <ThermalDensityWallSim mode="thermocline_lid" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_algae_vert_broll",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_v02_algae_water_vert.mp4"
                    imageSrc="media/ep19/broll_v02_poster.jpg"
                    fieldStamp="DEAD ALGAE SINKS INTO DARK 30 M FLOOR"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_o2_burn_bp_v",
                startFrame: b2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S1C"
                    eyebrow="30 METERS DOWN"
                    headline="BACTERIA BURN EVERY TRACE OF OXYGEN"
                    tone="deep-lab"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      <rect x={90} y={140} width={640} height={540} fill="rgba(10,45,96,0.78)" stroke={V10_COLORS.line} strokeWidth={2.6} />
                      <line x1={90} y1={285} x2={730} y2={285} stroke={V10_COLORS.brass} strokeWidth={4} strokeDasharray="12 8" />
                      <ForceVector x1={410} y1={170} x2={410} y2={265} label="O₂ BLOCKED AT LID" startFrame={4} />
                      <rect x={115} y={420} width={590} height={82} rx={6} fill={V10_COLORS.crimsonPillBg} />
                      <text x={410} y={474} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={46} fontWeight={700} fill="#FFFFFF">
                        0.0 MG/L OXYGEN FLOOR
                      </text>
                      <DimensionLine x1={68} y1={285} x2={68} y2={680} label="30 M" offset={14} side="left" startFrame={8} />
                      <text x={410} y={726} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.lineMuted}>
                        30.1 M SEALED DARK FLOOR · ZERO WIND MIXING
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_zero_trigger_bp_v",
                startFrame: b2[3],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S1D"
                    eyebrow="CHEMICAL SWITCH"
                    headline="ZERO OXYGEN BREAKS THE RUST SEAL"
                    vertical
                  >
                    <IronPhosphorusRedoxSim mode="oxygen_crust" vertical />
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

        {/* BEAT 04: Iron Rust Dissolves -> Phosphorus Dump -> 1982 Siphon Solution */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_iron_bomb_sim_v",
                startFrame: b3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S1E"
                    eyebrow="INTERNAL LOADING BOMB"
                    headline="RUST DISSOLVES & FLOODS BURIED PHOSPHORUS"
                    vertical
                  >
                    <IronPhosphorusRedoxSim mode="anoxic_bomb" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_bloom_fuel_broll_v",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep19/plate_02_bled_bloom.jpg"
                    fieldStamp="DECADES OF BURIED FERTILIZER FUEL RED BLOOMS"
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="RUNAWAY CYCLE"
                      value="SELF-FERTILIZING"
                      sublabel="BLOOMS ERUPT FROM LAKEBED MUD"
                      position="top-left"
                      accent="crimson"
                      startFrame={6}
                      durationFrames={76}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_pipes_plate_v",
                startFrame: b3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep19/plate_03_underwater_pipes.jpg"
                    fieldStamp="1982 SOLUTION • DEEP STEEL SIPHON DRAINS THE FLOOR"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_siphon_rescue_bp_v",
                startFrame: b3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S1F"
                    eyebrow="1982 OLSZEWSKI SIPHON"
                    headline="DRAIN DEAD BOTTOM WATER FIRST"
                    tone="deep-lab"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 80 300 L 620 300" startFrame={0} durFrames={14} weight="hero" color={V10_COLORS.line} />
                      <DrawOnPath
                        d="M 180 610 L 580 590 L 660 270 L 750 430"
                        startFrame={4}
                        durFrames={24}
                        weight="hero"
                        color={V10_COLORS.brass}
                      />
                      <circle cx={180} cy={610} r={16} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={3} />
                      <text x={410} y={470} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill={V10_COLORS.brass}>
                        ZERO PUMPS • 25.3 M DEEP
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_gas_bubbles_broll_v",
                startFrame: b3[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_v03_gas_bubbles_vert.mp4"
                    imageSrc="media/ep19/broll_v03_poster.jpg"
                    fieldStamp="SIPHON BREAKS THE ANOXIC PHOSPHORUS TRAP"
                    loopVideo={false}
                    vertical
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

        {/* BEAT 05: Seamless Loop Bridge (Spring Sun Rebuilds Lid -> Loops Directly Into Line 1) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_spring_rebuild_bp_v",
                startFrame: b4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S1G"
                    eyebrow="EVERY SINGLE SPRING"
                    headline="SUNLIGHT REBUILDS THE 4°C THERMAL LID"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      {/* Spring Sun Rays warming upper epilimnion */}
                      <circle cx={410} cy={112} r={44} fill={V10_COLORS.brass} opacity={0.9} />
                      {[220, 315, 410, 505, 600].map((rx, i) => (
                        <line key={i} x1={410} y1={164} x2={rx} y2={248} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />
                      ))}
                      <rect x={80} y={258} width={660} height={165} fill="rgba(56,189,248,0.28)" stroke={V10_COLORS.line} strokeWidth={3} />
                      <text x={410} y={354} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={46} fontWeight={700} fill="#FFFFFF">
                        WARM 24°C SPRING BLANKET
                      </text>
                      <rect x={80} y={423} width={660} height={275} fill="rgba(10,45,96,0.82)" stroke={V10_COLORS.brass} strokeWidth={3} />
                      <DrawOnPath d="M 80 423 L 740 423" startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.brass} />
                      <text x={410} y={562} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill={V10_COLORS.brass}>
                        4°C LID LOCKS AGAIN
                      </text>
                      <text x={410} y={625} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.lineMuted}>
                        6-MONTH ANOXIC CLOCK RESETS
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_loop_seam_broll_v",
                startFrame: b4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_01_lake_bled_aerial.mp4"
                    imageSrc="media/ep19/broll_01_poster.jpg"
                    fieldStamp="LAKE BLED • THERMAL LID OVERHEAD"
                    loopVideo={false}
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
