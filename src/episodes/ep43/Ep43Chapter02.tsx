import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import timelineRaw from "../../data/ep43_timeline.json";
import { EP43_PRELOAD_MOMENT_CHART, buildShotGrid, createEp43TimelineHelpers } from "./ep43Data";
import { CounterJibBallastCad3D } from "./Ep43Cad3D";
import { OverturningMomentBalanceSim } from "./Ep43Sims";
import { EP43_SPECIMEN_STAGES, renderEp43SpecimenSvg } from "./Ep43Specimen";

const TRANS = 16;
const { getEp43Chapter } = createEp43TimelineHelpers(timelineRaw);

export const Ep43Chapter02: React.FC = () => {
  const ch = getEp43Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions (3+3+2+5+4 = 17 shots; max hold 6.87s, all B-roll <= 5.80s << 6.20s)
  // 6 live B-roll clips (ALL 1st-use, startFromSec=0): b05, b06, b07, b08, b13, b18 (ZERO overlap with Ch01/Ch03!)
  const g1 = buildShotGrid(seqDur[1] ?? 419, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 287, 2);
  const g3 = buildShotGrid(seqDur[3] ?? 865, 5);
  const g4 = buildShotGrid(seqDur[4] ?? 610, 4);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: 174, durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 585) + g1[1], durationFrames: 30, volume: 0.13 },
          {
            file: "audio/sfx/breaker_snap.wav",
            startFrame: (seqDur[0] ?? 585) + (seqDur[1] ?? 419) + (seqDur[2] ?? 287) + g3[2],
            durationFrames: 30,
            volume: 0.13,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 2 m Slender Lattice Mast vs 70 m Horizontal Boom & 10+ MN·m Overturning Torque */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 585}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b01_foundation_mat_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_05.mp4"
                    imageSrc="media/ep43/broll_05_poster.jpg"
                    fieldStamp="SLENDER 2 m LATTICE MAST · 70 m HORIZONTAL BOOM OVER CITY AIR"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="IMPOSSIBLE LEVER RATIO"
                      value={"2\u00A0m vs 70\u00A0m"}
                      sublabel="NARROW LATTICE SPINE CARRYING A 70-METER BOOM"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b01_specimen_s0",
                startFrame: 174,
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-43"
                    specimenName="SELF-CLIMBING TOWER CRANE"
                    stages={EP43_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.35}
                    renderSpecimenSvg={renderEp43SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_b01_base_torque_sim",
                startFrame: 380,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COMBINED LIFT + CROSSWIND LOAD"
                    headline={"BASE TORQUE SURGES PAST 10\u00A0MN·m"}
                    drawingNumber="BPE-43-10"
                    tone="obsidian-lab"
                  >
                    <OverturningMomentBalanceSim mode="naive_zero" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 400-Ton Reinforced Concrete Bedrock Pad (8x8x2.5 m = 160 m³) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 419}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b02_concrete_pour_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_06.mp4"
                    imageSrc="media/ep43/broll_06_poster.jpg"
                    fieldStamp="REINFORCED CONCRETE FOOTING · 160 m³ POURED OVER REBAR MAT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DEEP BEDROCK ANCHOR"
                      value={"400\u00A0TONS"}
                      sublabel={"8×8×2.5\u00A0m REINFORCED PAD PINNED INTO ROCK"}
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b02_bedrock_pad_card",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FOUNDATION GEOMETRY · ANCHORED IN BEDROCK"
                    headline="400-TON BEDROCK PAD"
                    drawingNumber="BPE-43-11"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <div style={{ position: "relative", width: 680, height: 540, flexShrink: 0 }}>
                        <svg viewBox="0 0 680 540" style={{ width: "100%", height: "100%", display: "block" }}>
                          <rect
                            x={12}
                            y={12}
                            width={656}
                            height={516}
                            rx={12}
                            fill="#0A2042"
                            stroke="rgba(125,211,252,0.52)"
                            strokeWidth={2.2}
                          />
                          <SvgLabelPill x={340} y={50} text="REINFORCED BEDROCK FOOTING · ELEVATION" tone="cyan" fontSize={16} />
                          {/* Ground datum & bedrock zone */}
                          <line x1={38} y1={322} x2={642} y2={322} stroke="#7DD3FC" strokeWidth={2.2} strokeDasharray="8 6" />
                          <line x1={38} y1={438} x2={642} y2={438} stroke="rgba(186,230,253,0.45)" strokeWidth={2} />
                          {[70, 125, 180, 235, 290, 345, 400, 455, 510, 565].map((hx) => (
                            <line key={hx} x1={hx} y1={438} x2={hx - 24} y2={466} stroke="rgba(125,211,252,0.34)" strokeWidth={1.8} />
                          ))}
                          {/* 8x8x2.5 m reinforced concrete pad */}
                          <rect x={110} y={322} width={390} height={116} rx={6} fill="#334155" stroke="#BAE6FD" strokeWidth={2.8} />
                          {[350, 380, 410].map((ry) => (
                            <line key={ry} x1={126} y1={ry} x2={484} y2={ry} stroke="rgba(186,230,253,0.32)" strokeWidth={1.8} />
                          ))}
                          {/* High-tensile anchor bolts into bedrock */}
                          {[226, 268, 342, 384].map((ax) => (
                            <g key={ax}>
                              <line x1={ax} y1={308} x2={ax} y2={456} stroke="#F5C84B" strokeWidth={4.5} strokeLinecap="round" />
                              <rect x={ax - 8} y={448} width={16} height={8} rx={2} fill="#F5C84B" />
                            </g>
                          ))}
                          {/* 2.5 m thickness dimension marker */}
                          <line x1={528} y1={322} x2={528} y2={438} stroke="#F5C84B" strokeWidth={2.6} />
                          <line x1={518} y1={322} x2={538} y2={322} stroke="#F5C84B" strokeWidth={2.6} />
                          <line x1={518} y1={438} x2={538} y2={438} stroke="#F5C84B" strokeWidth={2.6} />
                          <SvgLabelPill x={596} y={380} text={"2.5\u00A0m"} tone="brass" fontSize={16} width={92} />
                          {/* Right base torque badge */}
                          <SvgLabelPill x={552} y={196} text={"10+\u00A0MN·m"} tone="crimson" fontSize={17} width={144} />
                          <SvgHaloText x={552} y={236} text="BASE TORQUE" fontSize={15} fill="#BAE6FD" />
                          {/* Bottom concrete pad specification pill strictly below bolts */}
                          <SvgLabelPill
                            x={340}
                            y={494}
                            text={"8\u00A0m × 8\u00A0m × 2.5\u00A0m = 160\u00A0m³ (400\u00A0t)"}
                            tone="navy"
                            fontSize={16}
                          />
                        </svg>
                        <Img
                          src={staticFile("media/ep43/cutout_mast_section.png")}
                          style={{
                            position: "absolute",
                            top: 84,
                            left: 185,
                            width: 240,
                            height: 242,
                            objectFit: "contain",
                            filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.72))",
                          }}
                        />
                      </div>
                      <BlueprintSpecCard
                        eyebrow="MASSIVE FOOTING SLAB"
                        title={"160\u00A0m³ REINFORCED CONCRETE PAD"}
                        statBadge={"400\u00A0t · 8×8×2.5\u00A0m"}
                        accent="brass"
                        width={600}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Crews pour an 8-by-8-meter block 2.5 meters thick and bolt the steel mast base straight into solid bedrock to arrest 10+ MN·m of base torque.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b02_anchor_bolts_flap",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OVERTURNING RESISTANCE"
                    headline="ANCHOR BOLTS PINNED TO BEDROCK"
                    drawingNumber="BPE-43-12"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_mast_section.png")}
                        style={{ width: 350, height: 300, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="FOOTING MASS"
                        fromValue={"000\u00A0t"}
                        toValue={"400\u00A0t"}
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="BASE STABILITY"
                        title={"RESISTS 10+\u00A0MN·m TORQUE"}
                        statBadge={"160\u00A0m³"}
                        accent="brass"
                        width={440}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Thick high-tensile anchor bolts embed the first lattice tower section deep inside the cured pad before the boom ever swings.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Why Naive Zero-Balance Doubles Peak Lifting Stress */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 287}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b03_naive_zero_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE COUNTERINTUITIVE BALANCE TRAP"
                    headline="WHY ZERO-BALANCE DOUBLES STRESS"
                    drawingNumber="BPE-43-13"
                    tone="obsidian-lab"
                  >
                    <OverturningMomentBalanceSim mode="naive_zero" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b03_zero_vs_preload_versus",
                startFrame: g2[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="BENDING MOMENT SYMMETRY"
                    headline="ZERO-BALANCE vs REAR PRE-LOAD"
                    drawingNumber="BPE-43-14"
                    tone="cyanotype"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep43/cutout_counterjib_ballast.png"
                    leftCard={{
                      eyebrow: "NAIVE LEVEL EMPTY CRANE",
                      title: "SLAMS 0 -> +3.0\u00A0MN·m ON LIFT",
                      statBadge: "2× PEAK LOAD",
                      accent: "crimson",
                      debunked: true,
                      body: "Balancing an empty crane dead level wastes the mast's backward bending capacity and spikes forward lift stress to full 3.0 MN·m.",
                    }}
                    rightCard={{
                      eyebrow: "20\u00A0t REAR CONCRETE BALLAST",
                      title: "SWINGS −1.5 -> +1.5\u00A0MN·m",
                      statBadge: "−50% PEAK",
                      accent: "brass",
                      body: "Deliberately pre-loading the empty tower backward by 1.5 MN·m splits peak bending equally between empty and full lift.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 20-Ton Rear Pre-Load Counter-Jib (-1.5 -> +1.5 MN·m Cuts Stress in Half) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 865}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b04_jib_counterweight_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_07.mp4"
                    imageSrc="media/ep43/broll_07_poster.jpg"
                    fieldStamp="SHORT REAR COUNTER-JIB · 20 t OF PRECAST CONCRETE BALLAST"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep43/cutout_counterjib_ballast.png"
                      label={"20\u00A0t BALLAST"}
                      sublabel={"−1.5\u00A0MN·m PULL"}
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b04_counterjib_cad",
                startFrame: g3[1],
                render: () => <CounterJibBallastCad3D />,
              },
              {
                id: "ch02_b04_counter_preload_sim",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SYMMETRIC BENDING ENVELOPE"
                    headline={"−1.5 TO +1.5\u00A0MN·m SWING CUTS LOAD"}
                    drawingNumber="BPE-43-15"
                    tone="obsidian-lab"
                  >
                    <OverturningMomentBalanceSim mode="counter_preload" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_preload_moment_chart",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STRUCTURAL MOMENT CURVE · MN·m"
                    headline="PRE-LOAD CUTS PEAK MAST STRESS 50%"
                    drawingNumber="BPE-43-16"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title={EP43_PRELOAD_MOMENT_CHART.title}
                      subtitle={EP43_PRELOAD_MOMENT_CHART.subtitle}
                      maxValue={EP43_PRELOAD_MOMENT_CHART.maxValue}
                      width={1060}
                      height={455}
                      calloutText="PEAK MAST STRESS CUT BY 50%"
                      calloutFrame={34}
                      series={EP43_PRELOAD_MOMENT_CHART.series}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b04_cathead_swing_broll",
                startFrame: g3[4],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_13.mp4"
                    imageSrc="media/ep43/broll_13_poster.jpg"
                    fieldStamp="SLENDER MAST LEGS · PEAK LIFT BENDING STRESS CUT IN HALF"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HALVED PEAK STRESS"
                      value={"±1.5\u00A0MN·m"}
                      sublabel="SWINGS THROUGH DEAD CENTER ON FULL 3.0 MN·m LIFT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: 60 m Free-Standing Limit, 40 m Tie-Ins & The Mid-Air Unbolting Trap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 610}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_b05_tied_mast_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_08.mp4"
                    imageSrc="media/ep43/broll_08_poster.jpg"
                    fieldStamp="FREE-STANDING CEILING ~60 m · STEEL TIE-IN COLLARS EVERY 40 m"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WIND BUCKLING LIMIT"
                      value={"60\u00A0m MAX"}
                      sublabel="PAST 60 m, CREWS BOLT TIE-IN COLLARS EVERY 40 m"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b05_tie_in_flap",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LATERAL FACADE BRACING"
                    headline={"STEEL TIE-IN COLLARS EVERY 40\u00A0m"}
                    drawingNumber="BPE-43-17"
                    tone="cyanotype"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <div style={{ position: "relative", width: 740, height: 580, flexShrink: 0 }}>
                        <svg viewBox="0 0 740 580" style={{ width: "100%", height: "100%", display: "block" }}>
                          <rect
                            x={12}
                            y={12}
                            width={716}
                            height={556}
                            rx={12}
                            fill="#0A2042"
                            stroke="rgba(125,211,252,0.52)"
                            strokeWidth={2.2}
                          />
                          <SvgLabelPill x={370} y={50} text={"FACADE TIE-IN ELEVATION · 200\u00A0m TOWER"} tone="cyan" fontSize={16} />
                          {/* Left cutaway bay framing grounded 2 m mast cutout */}
                          <rect
                            x={38}
                            y={98}
                            width={220}
                            height={388}
                            rx={10}
                            fill="#0E2C59"
                            stroke="rgba(125,211,252,0.36)"
                            strokeWidth={1.8}
                          />
                          <SvgHaloText x={148} y={128} text="MAST UNIT" fontSize={15} fill="#BAE6FD" />
                          <SvgLabelPill x={148} y={448} text={"2\u00A0m LATTICE MAST"} tone="navy" fontSize={15} width={188} />

                          {/* Right elevation stage: 2 m crane mast + cured skyscraper core */}
                          <rect
                            x={280}
                            y={98}
                            width={422}
                            height={388}
                            rx={10}
                            fill="#0E2C59"
                            stroke="rgba(125,211,252,0.36)"
                            strokeWidth={1.8}
                          />
                          {/* Skyscraper cured concrete core */}
                          <rect
                            x={468}
                            y={114}
                            width={216}
                            height={372}
                            fill="rgba(56,189,248,0.14)"
                            stroke="#7DD3FC"
                            strokeWidth={2.2}
                          />
                          {/* Cured floor slab datums */}
                          {[166, 246, 326, 406].map((fy) => (
                            <line
                              key={fy}
                              x1={468}
                              y1={fy}
                              x2={684}
                              y2={fy}
                              stroke="rgba(186,230,253,0.42)"
                              strokeWidth={2}
                            />
                          ))}
                          {/* 60 m free-standing ceiling line */}
                          <line x1={296} y1={406} x2={468} y2={406} stroke="#D91E36" strokeWidth={2.4} strokeDasharray="7 5" />

                          {/* Slender 2 m lattice crane mast column */}
                          <rect x={324} y={110} width={44} height={376} fill="none" stroke="#F5C84B" strokeWidth={3.2} />
                          {[122, 166, 210, 254, 298, 342, 386, 430].map((my) => (
                            <g key={my}>
                              <line x1={324} y1={my} x2={368} y2={my + 42} stroke="#F5C84B" strokeWidth={2} opacity={0.85} />
                              <line x1={368} y1={my} x2={324} y2={my + 42} stroke="#F5C84B" strokeWidth={2} opacity={0.85} />
                            </g>
                          ))}

                          {/* Steel horizontal tie-in collars clamping into concrete slabs every 40 m */}
                          {[166, 246, 326].map((ty) => (
                            <g key={ty}>
                              <rect x={316} y={ty - 8} width={60} height={16} rx={3} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.6} />
                              <line x1={376} y1={ty} x2={468} y2={ty} stroke="#38BDF8" strokeWidth={5.5} strokeLinecap="round" />
                              <line x1={376} y1={ty - 5} x2={468} y2={ty + 18} stroke="#BAE6FD" strokeWidth={2.4} />
                            </g>
                          ))}

                          {/* Elevation tie-in badges cleanly centered inside core wall */}
                          <SvgLabelPill x={576} y={166} text={"+180\u00A0m TIE-IN"} tone="brass" fontSize={15} width={166} />
                          <SvgLabelPill x={576} y={246} text={"+140\u00A0m TIE-IN"} tone="brass" fontSize={15} width={166} />
                          <SvgLabelPill x={576} y={326} text={"+100\u00A0m TIE-IN"} tone="brass" fontSize={15} width={166} />
                          <SvgLabelPill x={576} y={446} text={"<= 60\u00A0m FREE"} tone="crimson" fontSize={15} width={166} />

                          {/* 40 m vertical spacing indicator */}
                          <line x1={422} y1={258} x2={422} y2={314} stroke="#38BDF8" strokeWidth={2.4} />
                          <SvgLabelPill x={422} y={286} text={"40\u00A0m"} tone="cyan" fontSize={15} width={72} />

                          {/* Bottom architectural summary pill */}
                          <SvgLabelPill
                            x={370}
                            y={534}
                            text={"STEEL COLLARS CLAMP MAST TO CURED FLOORS EVERY 40\u00A0m"}
                            tone="navy"
                            fontSize={16}
                          />
                        </svg>
                        <Img
                          src={staticFile("media/ep43/cutout_mast_section.png")}
                          style={{
                            position: "absolute",
                            top: 156,
                            left: 52,
                            width: 192,
                            height: 248,
                            objectFit: "contain",
                            filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.72))",
                          }}
                        />
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: 560 }}>
                        <BlueprintSplitFlap
                          label="TIE-IN COLLAR SPACING"
                          fromValue={"60\u00A0m"}
                          toValue={"40\u00A0m"}
                          flipFrame={2}
                          accent="brass"
                          width={560}
                          fontSize={72}
                        />
                        <BlueprintSpecCard
                          eyebrow="CURED CONCRETE FACADE ANCHOR"
                          title="SHARES WIND BUCKLING WITH CORE"
                          statBadge={"60\u00A0m FREE · 40\u00A0m TIES"}
                          accent="brass"
                          width={560}
                          revealStartFrame={0}
                          staggerFrames={0}
                        >
                          Steel tie-in frames clamp the slender mast straight into cured skyscraper slabs every 40 meters so it climbs past 200 meters safely.
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_b05_rooftop_trap_broll",
                startFrame: g4[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_18.mp4"
                    imageSrc="media/ep43/broll_18_poster.jpg"
                    fieldStamp="THE BRUTAL TRAP · EMPTY CRANE LEANS −1.5 MN·m BACKWARD"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE UNBOLTING TRAP"
                      value={"−1.5\u00A0MN·m"}
                      sublabel="PULLING 80 TONS BACKWARD THE INSTANT PINS COME OUT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_b05_spine_trap_card",
                startFrame: g4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · MID-AIR SPINE SURGERY"
                    headline="OPEN THE SPINE WITHOUT PITCHING?"
                    drawingNumber="BPE-43-18"
                    tone="obsidian-lab"
                    disableHeaderReveal
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_climbing_collar.png")}
                        style={{ width: 340, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="OPEN LOOP · KNIFE-EDGE PHYSICS"
                        title="HOW DO YOU UNBOLT AN 80-TON HEAD?"
                        statBadge={"80\u00A0t RISK"}
                        accent="crimson"
                        width={580}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        With the mast pinned solid and 20 tons of concrete yanking the empty cab backward, one wrong pin pull would pitch the crane into the street.
                      </BlueprintSpecCard>
                    </div>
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
