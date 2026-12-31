import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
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
  BlueprintSplitFlap,
  BrollFloatingChart,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  DimensionLine,
  DrawOnPath,
  ForceVector,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp20Chapter } from "./ep20Data";
import { EP20_SPECIMEN_STAGES, renderEp20SpecimenSvg } from "./Ep20Specimen";

const TRANS = 16;

const Ch06AgeHardeningSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const prog = Math.min(1, frame / 54);
  const pts = [
    [180, 390],
    [390, 342],
    [620, 276],
    [840, 224],
    [1040, 186],
  ];
  const d = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`).join(" ");
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Axes */}
      <line x1={150} y1={430} x2={1100} y2={430} stroke="#FFFFFF" strokeWidth={2.8} />
      <line x1={150} y1={120} x2={150} y2={430} stroke="#FFFFFF" strokeWidth={2.8} />
      <text x={132} y={145} textAnchor="end" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
        YIELD
      </text>
      <text x={132} y={168} textAnchor="end" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
        STRENGTH
      </text>
      <text x={625} y={482} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.lineMuted}>
        REPEATED 300°C MACH 3 FLIGHT CYCLES (DECADES OF SERVICE)
      </text>
      {/* Rising age-hardening strength curve */}
      <DrawOnPath d={d} startFrame={6} durFrames={44} weight="hero" color="#4ADE80" />
      {pts.map(([x, y], i) => (
        <g key={i} opacity={prog > i / 5 ? 1 : 0.15}>
          <circle cx={x} cy={y} r={9} fill={i === 4 ? V10_COLORS.brass : "#4ADE80"} stroke="#FFFFFF" strokeWidth={2.2} />
        </g>
      ))}
      <rect x={540} y={108} width={520} height={62} rx={8} fill="rgba(10,31,58,0.92)" stroke="#4ADE80" strokeWidth={2.4} />
      <text x={800} y={148} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#4ADE80">
        AGE-HARDENED MIDAIR → STRONGER SKIN
      </text>
      <ForceVector x1={260} y1={240} x2={420} y2={240} label="ITS OWN HEAT-TREATING OVEN" startFrame={14} />
    </svg>
  );
};

const Ch06CompressorWallSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.18);
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Mach 3.2 safe vs Mach 3.34 427°C redline vs Mach 4.0 637°C wall */}
      <rect x={92} y={148} width={310} height={296} rx={10} fill="rgba(20,86,166,0.72)" stroke="#4ADE80" strokeWidth={3} />
      <text x={247} y={206} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#4ADE80">
        OPERATIONAL CRUISE
      </text>
      <text x={247} y={292} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={72} fontWeight={700} fill="#FFFFFF">
        MACH 3.2
      </text>
      <text x={247} y={358} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
        ~387°C INLET AIR
      </text>

      <rect x={456} y={118} width={328} height={326} rx={10} fill="rgba(217,30,54,0.28)" stroke={V10_COLORS.brass} strokeWidth={3.5} />
      <rect x={464} y={142} width={312} height={46} rx={6} fill={V10_COLORS.crimsonPillBg} opacity={0.85 + pulse * 0.15} />
      <text x={620} y={173} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={24} fontWeight={700} fill="#FFFFFF">
        COMPRESSOR REDLINE
      </text>
      <text x={620} y={272} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={80} fontWeight={700} fill={V10_COLORS.brass}>
        427°C
      </text>
      <text x={620} y={340} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
        AT MACH 3.34
      </text>
      <text x={620} y={396} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.lineMuted}>
        FRONT FRAME LOSES MARGIN
      </text>

      <rect x={838} y={148} width={310} height={296} rx={10} fill="rgba(217,30,54,0.42)" stroke="#FFFFFF" strokeWidth={3} />
      <text x={993} y={206} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
        ROTATING TURBOJET WALL
      </text>
      <text x={993} y={292} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={78} fontWeight={700} fill="#FFFFFF">
        637°C+
      </text>
      <text x={993} y={358} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
        AT MACH 4.0
      </text>

      <DimensionLine x1={92} y1={488} x2={1148} y2={488} label="IT NEVER RAN OUT OF THRUST — IT HIT A TEMPERATURE WALL" offset={22} side="below" startFrame={10} fontSize={18} />
    </svg>
  );
};

const Ch06UnifiedSystemSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const activeIdx = Math.floor(frame / 22) % 5;
  const nodes = [
    { label: "DRIPPING SEAMS", sub: "OPEN COLD • FLUSH AT 300°C", x: 185, y: 175 },
    { label: "CORRUGATED WINGS", sub: "ACCORDION +10 CM FLEX", x: 620, y: 120 },
    { label: "MATCH-PROOF JP-7", sub: "60°C FLASH • 700 KW COOLANT", x: 1055, y: 175 },
    { label: "16 GREEN TEB SHOTS", sub: "600 ML PYROPHORIC IGNITION", x: 340, y: 420 },
    { label: "SLIDING 66 CM SPIKE", sub: "54% INLET RAMJET THRUST", x: 900, y: 420 },
  ];
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Radial spokes linking all 5 subsystems to the Mach 3.2 core */}
      {nodes.map((n, i) => (
        <line
          key={i}
          x1={620}
          y1={285}
          x2={n.x}
          y2={n.y}
          stroke={i === activeIdx ? V10_COLORS.brass : "rgba(248,250,253,0.45)"}
          strokeWidth={i === activeIdx ? 4 : 2.2}
          strokeDasharray="10 7"
        />
      ))}
      {/* Center unified Mach 3.2 thermal node */}
      <circle cx={620} cy={285} r={88} fill="rgba(10,31,58,0.94)" stroke={V10_COLORS.brass} strokeWidth={4} />
      <text x={620} y={276} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={V10_COLORS.brass}>
        MACH 3.2
      </text>
      <text x={620} y={314} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
        ONE UNIFIED SYSTEM
      </text>

      {nodes.map((n, i) => {
        const hi = i === activeIdx;
        return (
          <g key={n.label}>
            <rect
              x={n.x - 160}
              y={n.y - 44}
              width={320}
              height={88}
              rx={8}
              fill={hi ? "rgba(245,200,75,0.22)" : "rgba(10,45,96,0.88)"}
              stroke={hi ? V10_COLORS.brass : "#FFFFFF"}
              strokeWidth={hi ? 3.2 : 2.2}
            />
            <text x={n.x} y={n.y - 4} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill={hi ? V10_COLORS.brass : "#FFFFFF"}>
              {n.label}
            </text>
            <text x={n.x} y={n.y + 26} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={13} fontWeight={700} fill={V10_COLORS.lineMuted}>
              {n.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const Ep20Chapter06: React.FC = () => {
  const ch = getEp20Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Split 5 beats [20.00s, 12.90s, 6.33s, 20.70s, 29.93s] -> 16 directed shots (6 live B-roll, 10 World 1)
  const b0 = buildShotGrid(seqDur[0], 4); // 5.00s each
  const b1 = buildShotGrid(seqDur[1], 3); // 4.30s each (<= 6.2s for broll_13)
  const b2 = buildShotGrid(seqDur[2], 1); // 6.33s (< 7.5s)
  const b3 = buildShotGrid(seqDur[3], 3); // 6.90s (< 7.5s pure World 1)
  const b4 = buildShotGrid(seqDur[4], 5); // 5.99s each (<= 6.2s for broll_11)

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
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + b2[0], durationFrames: 36, volume: 0.14 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + b4[1], durationFrames: 42, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Iron-Ferrite Black Paint Drops Skin Temperature by ~35°C via Infrared Emissivity */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_stratosphere_violet_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_06_stratosphere_limb.mp4"
                    imageSrc="media/ep20/broll_06_poster.jpg"
                    fieldStamp="25 KM DEEP VIOLET SKY • BLACK IRON-FERRITE COATING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THERMAL HARDWARE PAINT"
                      value="35°C COOLER"
                      sublabel="DARK MATTE PIGMENT RADIATES INFRARED HEAT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={8}
                      durationFrames={115}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_paint_emissivity_compare",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="RADIATIVE HEAT DUMP"
                    headline="BLACK PAINT WAS THERMAL HARDWARE FIRST"
                    drawingNumber="CMP 20-14"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 48, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <Img
                        src={staticFile("media/ep20/cutout_sr71_topdown.png")}
                        style={{ width: 620, height: 400, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="BARE SILVER VS IRON-FERRITE BLACK" title="DROPS SKIN TEMP ~35°C" accent="brass" width={540} revealStartFrame={20}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          At 300°C in thin air, dark matte iron-ferrite radiates far more infrared energy into space than shiny bare metal.
                        </div>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: V10_COLORS.brass }}>
                          HIGH-EMISSIVITY COOLING SKIN
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_metal_forge_broll",
                startFrame: b0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_10_metal_forge_sparks.mp4"
                    imageSrc="media/ep20/broll_10_poster.jpg"
                    fieldStamp="INFRARED RADIATION • DUMPING HEAT INTO SPACE"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch06_runway_climb_broll",
                startFrame: b0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_18_runway_jet_climb.mp4"
                    imageSrc="media/ep20/broll_18_poster.jpg"
                    fieldStamp="REPEATED MACH 3 THERMAL CYCLES"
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

        {/* BEAT 02: Retired Titanium Skins Age-Hardened Stronger Over Decades of Mach 3 Flight */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_age_hardening_mech",
                startFrame: b1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-25"
                    eyebrow="METALLURGICAL SURPRISE"
                    headline="MACH 3 FLIGHTS AGE-HARDENED THE SKIN STRONGER"
                  >
                    <Ch06AgeHardeningSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_cfd_flow_broll",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_13_wind_tunnel_cfd.mp4"
                    imageSrc="media/ep20/broll_13_poster.jpg"
                    fieldStamp="DECADE-SPANNING THERMAL CYCLES • ITS OWN OVEN"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch06_age_harden_compare",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="RETIRED AIRFRAME INSPECTIONS"
                    headline="STRONGER AFTER DECADES THAN THE DAY IT ROLLED OUT"
                    drawingNumber="CMP 20-15"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 48, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <Img
                        src={staticFile("media/ep20/cutout_corrugated_panel.png")}
                        style={{ width: 520, height: 390, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="PRECIPITATION AGE-HARDENING" title="HEAT STRENGTHENED THE ALLOY" accent="brass" width={560} revealStartFrame={18}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Decades of 300°C thermal cycles gently age-hardened the beta-titanium alloy, increasing yield strength in service.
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

        {/* BEAT 03: Why Couldn't It Push to Mach 4? Specimen Stage 3 — 427°C Temperature Wall */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_specimen_stage3",
                startFrame: b2[0],
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-20 // SR-71A"
                    specimenName="TITANIUM THERMAL AIRFRAME"
                    stages={EP20_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.96}
                    renderSpecimenSvg={renderEp20SpecimenSvg}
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

        {/* BEAT 04: 427°C Mach 3.34 Compressor Inlet Limit vs 637°C Mach 4 Wall */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_cit_redline_chart",
                startFrame: b3[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE HARD THERMAL CEILING"
                    headline="COMPRESSOR INLET TEMP HITS 427°C AT MACH 3.34"
                    drawingNumber="CHT 20-03"
                    tone="deep-lab"
                  >
                    <StagedBlueprintChart
                      title="J58 COMPRESSOR INLET TEMPERATURE (CIT) vs MACH SPEED"
                      subtitle="AIR SLOWED INSIDE THE INLET TRADES KINETIC ENERGY STRAIGHT FOR HEAT"
                      framed={false}
                      width={1180}
                      height={540}
                      maxValue={700}
                      calloutText="427°C REDLINE (M 3.34) • 637°C WALL (M 4.0)"
                      calloutFrame={48}
                      series={[
                        {
                          name: "Compressor Inlet Air Temperature (°C)",
                          color: V10_COLORS.crimsonText,
                          revealStartFrame: 8,
                          revealDurationFrames: 36,
                          points: [
                            { label: "M 2.0", value: 118, displayValue: "118°C" },
                            { label: "M 2.6", value: 238, displayValue: "238°C" },
                            { label: "M 3.2", value: 387, displayValue: "387°C" },
                            { label: "M 3.34", value: 427, displayValue: "427°C LIMIT" },
                            { label: "M 4.0", value: 637, displayValue: "637°C+" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_compressor_wall_mech",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-26"
                    eyebrow="WHY MACH 4 WAS OUT OF REACH"
                    headline="NO ROTATING METAL TURBOJET CAN SWALLOW 637°C AIR"
                  >
                    <Ch06CompressorWallSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_mach4_redline_splitflap",
                startFrame: b3[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ENERGY CONSERVATION LIMIT"
                    headline="NEVER OUT OF THRUST — STOPPED BY HEAT"
                    drawingNumber="CMP 20-16"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 56, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap label="MACH 3.34 CIT LIMIT" fromValue="387°C" toValue="427°C" flipFrame={18} accent="crimson" width={420} fontSize={84} />
                      <BlueprintSplitFlap label="MACH 4.0 STAGNATION" fromValue="427°C" toValue="637°C+" flipFrame={34} accent="crimson" width={420} fontSize={84} />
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

        {/* BEAT 05: 3,529 km/h Record (1976), LA -> DC 64 Min (1990), 4,000+ Missiles (0 Hits) & Unified Finale */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_contrails_record_broll",
                startFrame: b4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_15_contrails_blue_sky.mp4"
                    imageSrc="media/ep20/broll_15_poster.jpg"
                    fieldStamp="JULY 1976 ABSOLUTE SPEED RECORD • STILL UNBEATEN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WORLD AIRSPEED RECORD (1976)"
                      value="3,529 KM/H"
                      sublabel="FASTEST AIR-BREATHING JET IN HISTORY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={8}
                      durationFrames={125}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_la_dc_64min_map",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="FINAL 1990 DELIVERY FLIGHT TO SMITHSONIAN"
                    title="COAST TO COAST ACROSS AMERICA IN 64 MINUTES"
                    center={[-96, 38]}
                    scale={860}
                    pins={[
                      { name: "LOS ANGELES, CA", lon: -118.2, lat: 34.0, tag: "DEPARTURE", revealFrame: 4, labelSide: "left" },
                      { name: "WASHINGTON, D.C.", lon: -77.0, lat: 38.9, tag: "64 MIN • 3,418 KM/H AVG", accent: true, revealFrame: 28, labelSide: "right" },
                    ]}
                    arcs={[
                      { from: [-118.2, 34.0], to: [-77.0, 38.9], label: "64 MINUTES COAST-TO-COAST", startFrame: 12, durationFrames: 34, accent: true },
                    ]}
                  />
                ),
              },
              {
                id: "ch06_4000_missiles_compare",
                startFrame: b4[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="UNTOUCHED IN COMBAT RECONNAISSANCE"
                    headline="4,000+ MISSILES FIRED — ZERO HITS"
                    drawingNumber="CMP 20-17"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 56, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap label="SURFACE-TO-AIR MISSILES" fromValue="0" toValue="4,000+" flipFrame={14} accent="crimson" width={420} fontSize={84} />
                      <BlueprintSplitFlap label="BLACKBIRDS SHOT DOWN" fromValue="4,000+" toValue="ZERO" flipFrame={30} accent="brass" width={420} fontSize={84} />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_lit_match_callback_broll",
                startFrame: b4[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_11_lit_match_flame.mp4"
                    imageSrc="media/ep20/broll_11_poster.jpg"
                    fieldStamp="SEAMS • CORRUGATIONS • JP-7 • TEB • SPIKES"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="UNIFIED MACH 3.2 METRICS"
                      unitLabel="RECORD BENCHMARKS"
                      position="bottom-right"
                      startFrame={8}
                      durationFrames={120}
                      bars={[
                        { label: "Top Speed Record", value: 100, displayValue: "3,529 KM/H" },
                        { label: "LA to Washington DC", value: 64, displayValue: "64 MINUTES" },
                        { label: "Missiles Evaded", value: 95, displayValue: "4,000+ (0 HITS)", accent: true },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_unified_thermal_finale",
                startFrame: b4[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-27"
                    eyebrow="BLUEPRINT EARTH // EPISODE 20"
                    headline="ONE UNIFIED MACHINE BUILT FOR MACH 3.2"
                  >
                    <Ch06UnifiedSystemSvg />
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
