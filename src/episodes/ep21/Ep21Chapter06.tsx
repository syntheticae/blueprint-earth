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
  BlueprintBarChart,
  BlueprintCompareBeat,
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollFloatingChart,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp21Chapter } from "./ep21Data";
import { HyperboloidRuledCad3D } from "./Ep21Cad3D";

const TRANS = 16;

export const Ep21Chapter06: React.FC = () => {
  const ch = getEp21Chapter("ch06");
  // Split Beat 2 (28.03s) into 2A + 2B -> 5 Sequences = 4 zero-blur transitions!
  const b1HalfA = Math.round(ch.beats[1].durationFrames * 0.5);
  const splitBeats = [
    ch.beats[0],
    { ...ch.beats[1], id: "b02a_record", durationFrames: b1HalfA },
    { ...ch.beats[1], id: "b02b_record", durationFrames: ch.beats[1].durationFrames - b1HalfA },
    ch.beats[2],
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const g0 = buildShotGrid(seqDur[0], 3); // ~6.4s
  const g1 = buildShotGrid(seqDur[1], 2); // ~7.0s
  const g2 = buildShotGrid(seqDur[2], 2); // ~7.0s
  const g3 = buildShotGrid(seqDur[3], 3); // ~7.0s
  const g4 = buildShotGrid(seqDur[4], 3); // ~5.8s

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
          { file: "audio/sfx/caliper_click.wav", startFrame: g0[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 40, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Forced-Draft Mechanical Fan Boxes vs Zero-Watt Natural-Draft Hyperboloid */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_smokestack_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_13_industrial_smokestacks.mp4"
                    imageSrc="media/ep21/broll_13_poster.jpg"
                    fieldStamp="UTILITY ECONOMICS • MECHANICAL FANS VS NATURAL DRAFT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="OPERATING COST VERDICT"
                      value="0 WATTS AIRFLOW"
                      sublabel="SAVES MEGAWATTS FOR 50+ YEARS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_operating_barchart",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 21-06A"
                    eyebrow="50-YEAR LIFECYCLE OPERATING AUDIT"
                    headline="NATURAL-DRAFT BEATS ELECTRIC FAN BOXES"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="DESIGN SERVICE LIFE WITHOUT FAN OVERHAULS (YEARS)"
                      subtitle="TYPICAL 1,000 MW BASELOAD POWER STATION COOLING DUTY"
                      width={1160}
                      height={530}
                      rows={[
                        { label: "MECHANICAL FAN GEARBOXES", value: 12, displayValue: "12 YRS", tone: "crimson", unitNote: "CONTINUOUS 4–6 MW LOAD" },
                        { label: "FORCED-DRAFT FAN BOXES", value: 25, displayValue: "25 YRS", tone: "crimson", unitNote: "HIGH VIBRATION & WEAR" },
                        { label: "STANDARD EXHAUST FLUE STACK", value: 38, displayValue: "38 YRS", tone: "cyan", unitNote: "THERMAL CYCLING" },
                        { label: "HYPERBOLIC COOLING SHELL", value: 55, displayValue: "50+ YRS", tone: "brass", unitNote: "0 WATTS · ZERO MOVING PARTS" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_zero_watts_splitflap",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ZERO PARASITIC FAN POWER"
                    headline="HALF A CENTURY OF ZERO-WATT AIRFLOW"
                    drawingNumber="CMP 21-06"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 40, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="PARASITIC FAN POWER"
                        fromValue="5.0 MW"
                        toValue="0 WATTS"
                        flipFrame={18}
                        accent="brass"
                        width={540}
                        fontSize={86}
                      />
                      <BlueprintSpecCard eyebrow="50-YEAR PAYOFF" title="PURE GRAVITY & BUOYANCY" accent="brass" width={480} revealStartFrame={22}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          High upfront concrete climb pays back for decades with zero electricity spent moving air.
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

        {/* BEAT 02: Niederaussem 200m Acid-Resistant Flue Exception & Kalisindh 202m Global Map */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_global_map_canvas",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="CENTURY OF HYPERBOLIC SHELLS · 1918–2026"
                    title="GLOBAL THIN-SHELL ENGINEERING MILESTONES"
                    center={[38, 42]}
                    scale={560}
                    pins={[
                      { name: "FERRYBRIDGE C", lon: -1.28, lat: 53.71, tag: "1965 · UK LESSON", accent: true, labelSide: "left", revealFrame: 12 },
                      { name: "HEERLEN EMMA", lon: 5.98, lat: 50.89, tag: "1918 · FIRST SHELL", labelSide: "bottom", revealFrame: 4 },
                      { name: "NIEDERAUSSEM", lon: 6.67, lat: 50.99, tag: "2002 · 200 M SHELL", labelSide: "top", revealFrame: 22 },
                      { name: "KALISINDH", lon: 76.1, lat: 24.53, tag: "2015 · 202 M TWIN", accent: true, labelSide: "right", revealFrame: 32 },
                    ]}
                    arcs={[
                      { from: [5.98, 50.89], to: [-1.28, 53.71], startFrame: 8, durationFrames: 24 },
                      { from: [5.98, 50.89], to: [6.67, 50.99], startFrame: 16, durationFrames: 20, accent: true },
                      { from: [6.67, 50.99], to: [76.1, 24.53], startFrame: 24, durationFrames: 30, accent: true },
                    ]}
                  />
                ),
              },
              {
                id: "ch06_geothermal_field_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_15_geothermal_steam_field.mp4"
                    imageSrc="media/ep21/broll_15_poster.jpg"
                    fieldStamp="GEOTHERMAL, NUCLEAR & THERMAL STATIONS WORLDWIDE"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="WORLD RECORD HYPERBOLOIDS"
                      position="top-right"
                      startFrame={6}
                      durationFrames={115}
                      bars={[
                        { label: "NIEDERAUSSEM (DE)", value: 96, displayValue: "200 M" },
                        { label: "KALISINDH (IN)", value: 98, displayValue: "202 M", accent: true },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_niederaussem_compare",
                startFrame: g2[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="DELIBERATE ENGINEERING EXCEPTION"
                    headline="NIEDERAUSSEM ROUTES CLEANED FLUE GAS UP THE PLUME"
                    drawingNumber="CMP 21-06B"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="STANDARD TOWERS" title="WATER VAPOR ONLY" accent="brass" width={460}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Exhaust stays completely separate; only pure condensed condenser mist exits the shell.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep21/cutout_02_filmfill.png")}
                        style={{ width: 220, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="NIEDERAUSSEM 200 M" title="ACID-RESISTANT SHELL" accent="crimson" width={460} revealStartFrame={22}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Special concrete lets scrubbed flue gas ride the warm buoyant plume without a separate stack.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_water_spray_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_08_water_spray_droplets.mp4"
                    imageSrc="media/ep21/broll_08_poster.jpg"
                    fieldStamp="EFFORTLESS EVAPORATIVE COOLING DAY AND NIGHT"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: 4-Pillar Engineering Synthesis */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_synth_curvature",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SYN 21-06D"
                    eyebrow="FOUR HIDDEN MIRACLES IN ONE SILHOUETTE"
                    headline="SADDLE CURVE · STRAIGHT REBAR · BUOYANT VAPOR · 3 CM RIBS"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 26, alignItems: "center", justifyContent: "center", width: "96%" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSpecCard eyebrow="01 · GEOMETRY" title="K < 0 SADDLE SKIN" accent="brass" width={450}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 19, color: V10_COLORS.line }}>
                            Double opposite curvature turns storm bending into rigid skin forces.
                          </div>
                        </BlueprintSpecCard>
                        <BlueprintSpecCard eyebrow="03 · THERMODYNAMICS" title="2% EVAPORATION LIFT" accent="brass" width={450} revealStartFrame={26}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 19, color: V10_COLORS.line }}>
                            Lighter H2O vapor (18 vs 29) pumps 25 tons of air per second fan-free.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                      <Img
                        src={staticFile("media/ep21/cutout_01_eggshell.png")}
                        style={{ width: 210, height: 310, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.48))" }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSpecCard eyebrow="02 · CONSTRUCTION" title="STRAIGHT STEEL RULINGS" accent="brass" width={450} revealStartFrame={14}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 19, color: V10_COLORS.line }}>
                            Straight diagonal rebar builds a 200 m 3D saddle with zero bent rods.
                          </div>
                        </BlueprintSpecCard>
                        <BlueprintSpecCard eyebrow="04 · AERODYNAMICS" title="3 CM REVERSE GOLF RIBS" accent="crimson" width={450} revealStartFrame={38}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 19, color: V10_COLORS.line }}>
                            Rough vertical ridges calm supercritical wind suction by up to 30%.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_synth_cad3d_finale",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  /* Sculpted CadModel3D turntable finale for EP21 synthesis */
                  <HyperboloidRuledCad3D
                    drawingNumber="CAD 21-06E // 1:1,000"
                    eyebrow="UNMISTAKABLE SCALE"
                    title="1 PART IN 1,000 STANDS FOR DECADES"
                  />
                ),
              },
              {
                id: "ch06_golden_sky_broll",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_16_golden_plume_sky.mp4"
                    imageSrc="media/ep21/broll_16_poster.jpg"
                    fieldStamp="NOT A SMOKESTACK • A ZERO-ELECTRICITY THERMAL ENGINE"
                    loopVideo={false}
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

        {/* BEAT 04: Payoff Finale */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_payoff_broll_cloud",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_07_white_vapor_macro.mp4"
                    imageSrc="media/ep21/broll_07_poster.jpg"
                    fieldStamp="BRIGHT WHITE WATER CLOUD DRIFTING INTO BLUE SKY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE 1918 CURVE"
                      value="1 : 1,000 SHELL"
                      sublabel="GEOMETRY · GRAVITY · WARM MIST"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_payoff_eggshell_finale",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="BLUEPRINT EARTH · EPISODE 21"
                    headline="ONE OF THE SMARTEST FANLESS ENGINES EVER POURED"
                    drawingNumber="END 21-06"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 38, alignItems: "center", justifyContent: "center", width: "96%" }}>
                      <Img
                        src={staticFile("media/ep21/cutout_01_eggshell.png")}
                        style={{ width: 270, height: 390, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.48))" }}
                      />
                      <svg width={340} height={420} viewBox="0 0 340 420" style={{ overflow: "visible" }}>
                        <line x1={38} y1={374} x2={302} y2={374} stroke="#FFFFFF" strokeWidth={2.5} opacity={0.85} />
                        <path
                          d="M 88 374 Q 124 205 112 58 L 228 58 Q 216 205 252 374 Z"
                          fill="rgba(255,255,255,0.10)"
                          stroke="#FFFFFF"
                          strokeWidth={3.2}
                        />
                        {[-3, -2, -1, 0, 1, 2, 3].map((k) => {
                          const xBot = 170 + k * 25;
                          const xTop = 170 - k * 17;
                          return (
                            <g key={k} opacity={0.55}>
                              <line x1={xBot} y1={370} x2={xTop} y2={62} stroke="#F5C542" strokeWidth={1.6} />
                              <line x1={340 - xBot} y1={370} x2={340 - xTop} y2={62} stroke="#F5C542" strokeWidth={1.6} />
                            </g>
                          );
                        })}
                        <line x1={112} y1={58} x2={228} y2={58} stroke="#F5C542" strokeWidth={5} />
                        <line x1={48} y1={58} x2={48} y2={374} stroke="#F5C542" strokeWidth={2.2} strokeDasharray="6 4" />
                        <line x1={38} y1={58} x2={58} y2={58} stroke="#F5C542" strokeWidth={2.5} />
                        <line x1={38} y1={374} x2={58} y2={374} stroke="#F5C542" strokeWidth={2.5} />
                        <rect x={10} y={196} width={76} height={30} rx={4} fill="#0F3E7E" stroke="#F5C542" strokeWidth={1.8} />
                        <text x={48} y={216} textAnchor="middle" fill="#F5C542" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700}>
                          200 M
                        </text>
                        <rect x={88} y={386} width={164} height={28} rx={4} fill="#D91E36" />
                        <text x={170} y={405} textAnchor="middle" fill="#FFFFFF" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700}>
                          1 : 1,000 WALL
                        </text>
                      </svg>
                      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                        <BlueprintSpecCard eyebrow="FINAL VERDICT" title="6.4× THINNER THAN AN EGG" accent="brass" width={610}>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: V10_COLORS.brass }}>
                            20 CM CONCRETE · 200 M HIGH
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 8 }}>
                            Double opposite curvature turns storm bending into rigid skin forces.
                          </div>
                        </BlueprintSpecCard>
                        <BlueprintSpecCard eyebrow="OPERATING LEGACY" title="ZERO FANS · 50+ YEARS" accent="crimson" width={610} revealStartFrame={26}>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                            25 TONS / SEC PURE BUOYANT AIRFLOW
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 8 }}>
                            Zero central columns, 40,000 tons of hollow concrete, cooled by gravity and mist.
                          </div>
                        </BlueprintSpecCard>
                      </div>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_payoff_twin_towers_out",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_01_twin_towers_river.mp4"
                    imageSrc="media/ep21/broll_01_poster.jpg"
                    fieldStamp="BLUEPRINT EARTH • HYPERBOLOID THIN-SHELL ENGINEERING"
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
