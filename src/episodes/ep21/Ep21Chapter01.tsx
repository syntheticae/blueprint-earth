import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  TelemetryCountdownHook,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintBarChart,
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollFloatingChart,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  DrawOnPath,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp21Chapter } from "./ep21Data";
import { HyperboloidShellDraftSim } from "./Ep21Sims";
import { EP21_SPECIMEN_STAGES, renderEp21SpecimenSvg } from "./Ep21Specimen";

const TRANS = 16;

const Ch01EchoHollowSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const ringR1 = 55 + ((frame * 3.5) % 150);
  const ringR2 = 55 + (((frame + 22) * 3.5) % 150);
  return (
    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
      {/* Hollow Hyperboloid Interior Acoustic Echo Cross-Section */}
      <path
        d="M 210 62 Q 258 214 148 476 L 564 476 Q 454 214 502 62 Z"
        fill="rgba(10,31,58,0.68)"
        stroke="#FFFFFF"
        strokeWidth={3.2}
      />
      {/* Open V-struts at ground */}
      {[-175, -105, -35, 35, 105, 175].map((dx, i) => (
        <g key={i}>
          <line x1={356 + dx - 18} y1={476} x2={356 + dx} y2={514} stroke="#FFFFFF" strokeWidth={3} />
          <line x1={356 + dx + 18} y1={476} x2={356 + dx} y2={514} stroke="#FFFFFF" strokeWidth={3} />
        </g>
      ))}
      <circle cx={356} cy={300} r={ringR1} fill="none" stroke={V10_COLORS.brass} strokeWidth={2.5} opacity={Math.max(0, 1 - ringR1 / 215)} />
      <circle cx={356} cy={300} r={ringR2} fill="none" stroke="#38BDF8" strokeWidth={2.2} opacity={Math.max(0, 1 - ringR2 / 215)} />
      <text x={356} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
        ZERO FLOORS
      </text>
      <text x={356} y={316} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        ZERO PILLARS
      </text>

      {/* Right Structural Mass Telemetry Box */}
      <rect x={638} y={76} width={548} height={414} rx={10} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.brass} strokeWidth={2.6} />
      <text x={912} y={132} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        STRUCTURAL SHELL AUDIT · NIEDERAUSSEM
      </text>
      <DrawOnPath d="M 684 156 L 1140 156" startFrame={6} durFrames={20} color={V10_COLORS.brass} />
      <text x={912} y={224} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
        40,000 TONS HOLLOW CONCRETE
      </text>
      <text x={912} y={278} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#38BDF8">
        SUPPORTED SOLELY ON DIAGONAL V-LEGS
      </text>
      <rect x={674} y={326} width={476} height={58} rx={6} fill={V10_COLORS.crimsonPillBg} />
      <text x={912} y={362} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={26} fontWeight={700} fill="#FFFFFF">
        ZERO STEEL CROSS-BRACING INSIDE
      </text>
      <text x={912} y={442} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        ONE CURVE WOVEN FROM STRAIGHT LINES
      </text>
    </svg>
  );
};

export const Ep21Chapter01: React.FC = () => {
  const ch = getEp21Chapter("ch01");
  // Split Beat 4 (31.2s) 40/60 into 4A (2 shots) + 4B (3 shots) -> 5 Sequences = 4 crisp zero-blur transitions!
  const b3HalfA = Math.round(ch.beats[3].durationFrames * 0.4);
  const splitBeats = [
    ch.beats[0],
    ch.beats[1],
    ch.beats[2],
    { ...ch.beats[3], id: "b04a_stakes", durationFrames: b3HalfA },
    { ...ch.beats[3], id: "b04b_stakes", durationFrames: ch.beats[3].durationFrames - b3HalfA },
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const g0 = buildShotGrid(seqDur[0], 5); // ~3.4s each (5 cuts in 0-17s)
  const g1 = buildShotGrid(seqDur[1], 4); // ~6.3s each (+3 cuts by 30s = 8 cuts in 0-30s!)
  const g2 = buildShotGrid(seqDur[2], 3); // ~5.0s each
  const g3 = buildShotGrid(seqDur[3], 2); // ~6.2s each
  const g4 = buildShotGrid(seqDur[4], 3); // ~6.2s each

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/metal_clank.wav", startFrame: g0[2], durationFrames: 34, volume: 0.14 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 40, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: TelemetryCountdownHook (Cycle-4 Step 3) + Rapid 0-30s Cooling Tower Hook */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_telemetry_open",
                startFrame: g0[0],
                render: () => (
                  <TelemetryCountdownHook
                    videoSrc="media/ep21/broll_01_twin_towers_river.mp4"
                    imageSrc="media/ep21/broll_01_poster.jpg"
                    startValue={200}
                    targetValue={20}
                    unit="CM"
                    label="65-STORY CONCRETE SHELL · WAIST WALL"
                    thresholdBadge="6.4× THINNER THAN AN EGGSHELL"
                    subline="200 M TALL • 40,000 TONS HOLLOW • ZERO INTERIOR PILLARS"
                    accent={V10_COLORS.brass}
                  />
                ),
              },
              {
                id: "ch01_hillside_tower_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_02_hillside_tower_plume.mp4"
                    imageSrc="media/ep21/broll_02_poster.jpg"
                    fieldStamp="NATURAL-DRAFT COOLING TOWER • 65 STORIES TALL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="INSTINCT VS REALITY"
                      value="20 CM WALL"
                      sublabel="BARELY THE SPAN OF YOUR SPREAD HAND"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={86}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_aerial_twin_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_03_aerial_twin_plumes.mp4"
                    imageSrc="media/ep21/broll_03_poster.jpg"
                    fieldStamp="INDUSTRIAL POWER STATION • TWIN CONCRETE SHELLS"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep21/cutout_01_eggshell.png"
                      label="CHICKEN EGGSHELL"
                      sublabel="6.4× THICKER PROPORTIONALLY"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={86}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_storm_clouds_broll",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_12_gale_storm_clouds.mp4"
                    imageSrc="media/ep21/broll_12_poster.jpg"
                    fieldStamp="WINTER GALE EXPOSURE • FULL AERODYNAMIC LOAD"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch01_plume_rise_broll",
                startFrame: g0[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_09_buoyant_plume_rise.mp4"
                    imageSrc="media/ep21/broll_09_poster.jpg"
                    fieldStamp="RAW CONCRETE CURVING STRAIGHT INTO THE CLOUDS"
                    loopVideo={false}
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

        {/* BEAT 02: The Eggshell Scale Paradox & Niederaussem 1:1,000 Ratio */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_eggshell_cutout_compare",
                startFrame: g1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="SHRINK 200 METERS TO PALM SIZE"
                    headline="NIEDERAUSSEM UNIT K · 20 CM WAIST"
                    drawingNumber="CMP 21-01"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="WHAT EYES EXPECT" title="CASTLE VAULT WALL" accent="crimson" width={450}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          At 65 stories tall, intuition expects solid concrete meters thick to survive storms.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep21/cutout_01_eggshell.png")}
                        style={{ width: 230, height: 340, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="MEASURED REALITY" title="1 PART IN 1,000" accent="brass" width={450} revealStartFrame={26}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: V10_COLORS.brass }}>
                          20 CM / 200 M HEIGHT
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 8 }}>
                          Scaled to an egg, its concrete skin would crumble at a single breath.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_eggshell_ratio_sim",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-01A"
                    eyebrow="GEOMETRIC SLENDERNESS"
                    headline="200 M TOWER VS 55 MM EGGSHELL"
                  >
                    <HyperboloidShellDraftSim mode="eggshell_ratio" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_specimen_stage0",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-21"
                    specimenName="200 M HYPERBOLOID SHELL"
                    stages={EP21_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.2}
                    renderSpecimenSvg={renderEp21SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch01_slenderness_barchart",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 21-01B"
                    eyebrow="THICKNESS-TO-HEIGHT SLENDERNESS"
                    headline="HOW THIN IS 1 PART IN 1,000?"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="HEIGHT-TO-WALL-THICKNESS RATIO (PROPORTIONAL SCALE)"
                      subtitle="EXACT MEASURED SLENDERNESS RATIO · HIGHER = THINNER SHELL"
                      width={1180}
                      height={540}
                      rows={[
                        { label: "HOOVER DAM CONCRETE ARCH", value: 1.1, displayValue: "1 : 1.1", tone: "cyan", unitNote: "200 M BASE / 221 M TALL" },
                        { label: "ST. PETER'S BASILICA DOME", value: 45, displayValue: "1 : 45", tone: "cyan", unitNote: "CLASSIC MASONRY SHELL" },
                        { label: "ORDINARY CHICKEN EGGSHELL", value: 157, displayValue: "1 : 157", tone: "brass", unitNote: "0.35 MM / 55 MM HIGH" },
                        { label: "200 M HYPERBOLIC COOLING TOWER", value: 1000, displayValue: "1 : 1,000", tone: "crimson", unitNote: "20 CM / 200 M · 6.4× THINNER!" },
                      ]}
                    />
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

        {/* BEAT 03: Eggshell Ratio Verification + Hollow Interior Reveal */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_splitflap_eggshell",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 21-01C"
                    eyebrow="PROPORTIONAL WALL CALIPER"
                    headline="6.4× THINNER THAN A CHICKEN EGG"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 40, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="EGGSHELL VS TOWER RATIO"
                        fromValue="1 : 157"
                        toValue="1 : 1,000"
                        flipFrame={18}
                        accent="crimson"
                        width={560}
                        fontSize={86}
                      />
                      <Img
                        src={staticFile("media/ep21/cutout_01_eggshell.png")}
                        style={{ width: 290, height: 390, objectFit: "contain", filter: "drop-shadow(0 16px 26px rgba(0,0,0,0.5))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_inside_hollow_plate",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_01_tower_inside.jpg"
                    fieldStamp="STANDING INSIDE THE HOLLOW BASE • ZERO INTERIOR COLUMNS"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="INTERIOR STRUCTURAL COLUMNS"
                      position="top-right"
                      startFrame={8}
                      durationFrames={120}
                      bars={[
                        { label: "FLOOR SLABS", value: 4, displayValue: "0" },
                        { label: "STEEL CROSS-BRACES", value: 4, displayValue: "0" },
                        { label: "PERIMETER V-LEGS", value: 96, displayValue: "100% LOAD", accent: true },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_echo_hollow_svg",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-01D"
                    eyebrow="40,000 TONS OVER OPEN AIR"
                    headline="HOLLOW SHELL ON DIAGONAL LEGS"
                  >
                    <Ch01EchoHollowSvg />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Stakes — Why Doesn't a Gale Flatten It Like a Soda Can? */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_stakes_storm_plate",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_04_ferrybridge_storm.jpg"
                    fieldStamp="40,000 TONS OF HOLLOW CONCRETE BALANCING ON STILTS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="OPEN AIR PERIMETER"
                      value="40,000 TONS"
                      sublabel="ZERO INTERIOR BEAMS OR FLOORS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={6}
                      durationFrames={115}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_stakes_double_curve_tease",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-01E"
                    eyebrow="WHY DOESN'T WIND FOLD IT?"
                    headline="FLAT WALLS CRUSH · SADDLES LOCK"
                  >
                    <HyperboloidShellDraftSim mode="double_curvature" />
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

        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_bridge_straight_lines_card",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NEXT CHAPTER REVEAL"
                    headline="ONE CURVE BUILT FROM STRAIGHT LINES"
                    drawingNumber="BRG 21-01"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 38, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="NAIVE INTUITION" title="THICK SOLID CYLINDER" accent="crimson" width={460}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Straight cylindrical walls buckle inward under storm gusts unless poured meters thick.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep21/cutout_03_rebar_rib.png")}
                        style={{ width: 240, height: 330, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.48))" }}
                      />
                      <BlueprintSpecCard eyebrow="1918 BREAKTHROUGH" title="DOUBLY-RULED HYPERBOLOID" accent="brass" width={460} revealStartFrame={24}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Two counter-angled families of straight steel lines lock 20 cm concrete rigid.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_bridge_rebar_plate",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_02_rebar_formwork.jpg"
                    fieldStamp="STRAIGHT DIAGONAL REBAR FORMING A 3D CURVE"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch01_bridge_hillside_out",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_02_hillside_tower_plume.mp4"
                    imageSrc="media/ep21/broll_02_poster.jpg"
                    fieldStamp="HOW STRAIGHT STEEL BUILDS AN IMPOSSIBLE SHELL"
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
