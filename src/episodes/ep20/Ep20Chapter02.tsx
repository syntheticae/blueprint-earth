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
import { PeriodicElementTile } from "../../components/v9";
import {
  BlueprintCompareBeat,
  BlueprintMapCanvas,
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BrollFloatingChart,
  BrollKineticStatPill,
  BrollMarkerHighlight,
  BrollStickerCallout,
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
import { buildShotGrid, getEp20Chapter } from "./ep20Data";
import { AerodynamicStagnationSim } from "./Ep20Sims";

const TRANS = 16;

const Ch02StratosphereOvenSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const dashShift = -(frame * 1.8);
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.16);
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Outer 25 km Arctic stratosphere band */}
      <rect x={80} y={64} width={450} height={452} rx={10} fill="rgba(10,45,96,0.72)" stroke="#38BDF8" strokeWidth={2.8} />
      <text x={305} y={122} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#38BDF8">
        OUTSIDE AT 25,000 M
      </text>
      <text x={305} y={248} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={112} fontWeight={700} fill="#FFFFFF">
        −56°C
      </text>
      <text x={305} y={310} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill={V10_COLORS.lineMuted}>
        STRATOSPHERIC FREEZER
      </text>
      <line x1={120} y1={374} x2={490} y2={374} stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="12 8" strokeDashoffset={dashShift} />
      <text x={305} y={442} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#38BDF8">
        AIR PRESSURE: 2.5% SEA LEVEL
      </text>

      {/* Center conversion arrow */}
      <ForceVector x1={548} y1={290} x2={692} y2={290} label="MACH 3.2" startFrame={6} />

      {/* Right SR-71 cockpit & hull broil oven */}
      <rect x={710} y={64} width={450} height={452} rx={10} fill="rgba(217,30,54,0.22)" stroke={V10_COLORS.brass} strokeWidth={3} />
      <text x={935} y={122} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
        QUARTZ WINDSHIELD &amp; HULL
      </text>
      <text x={935} y={248} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={112} fontWeight={700} fill={V10_COLORS.brass}>
        +300°C
      </text>
      <text x={935} y={310} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill="#FFFFFF">
        KITCHEN OVEN ON BROIL
      </text>
      <rect x={764} y={362} width={342} height={58} rx={6} fill={V10_COLORS.crimsonPillBg} opacity={0.85 + pulse * 0.15} />
      <text x={935} y={401} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={30} fontWeight={700} fill="#FFFFFF">
        120°C INNER GLASS WARMED LUNCH
      </text>
      <text x={935} y={468} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.lineMuted}>
        FOIL FOOD TUBES PRESSED TO CANOPY
      </text>
    </svg>
  );
};

const Ch02BicyclePumpSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const strokeP = 0.5 + 0.5 * Math.sin(frame * 0.14);
  const pistonX = 240 + strokeP * 260;
  const barrelTemp = Math.round(22 + strokeP * 48);
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Pump cylinder body */}
      <rect x={210} y={180} width={560} height={150} rx={12} fill="rgba(10,45,96,0.72)" stroke="#FFFFFF" strokeWidth={3} />
      {/* Compressed hot gas zone ahead of piston */}
      <rect
        x={pistonX + 26}
        y={186}
        width={Math.max(24, 764 - (pistonX + 26))}
        height={138}
        rx={6}
        fill={`rgba(217,30,54,${(0.2 + strokeP * 0.52).toFixed(2)})`}
      />
      {/* Plunger rod & head */}
      <rect x={80} y={244} width={pistonX - 80} height={22} fill={V10_COLORS.brass} />
      <rect x={pistonX} y={188} width={28} height={134} rx={4} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2} />
      {/* Compressed air particles piling up */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const px = pistonX + 42 + ((i * 39) % Math.max(40, 740 - pistonX - 42));
        const py = 212 + (i % 3) * 42;
        return <circle key={i} cx={px} cy={py} r={8} fill={strokeP > 0.55 ? V10_COLORS.brass : "#38BDF8"} stroke="#FFFFFF" strokeWidth={1.6} />;
      })}
      <ForceVector x1={120} y1={130} x2={420} y2={130} label="FAST COMPRESSION STROKE" startFrame={4} />
      <DimensionLine x1={210} y1={374} x2={770} y2={374} label="ADIABATIC GAS HEATING" offset={24} side="below" startFrame={8} fontSize={18} />

      {/* Right telemetry readout linking bicycle pump to Mach 3.2 */}
      <rect x={820} y={120} width={356} height={320} rx={10} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.brass} strokeWidth={2.6} />
      <text x={998} y={172} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        SAME PHYSICS, 1,000× FASTER
      </text>
      <text x={998} y={250} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={74} fontWeight={700} fill="#FFFFFF">
        +{barrelTemp}°C PUMP
      </text>
      <DrawOnPath d="M 860 282 L 1136 282" startFrame={8} durFrames={18} color={V10_COLORS.brass} />
      <text x={998} y={356} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={68} fontWeight={700} fill={V10_COLORS.brass}>
        330°C NOSE TIP
      </text>
      <text x={998} y={406} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.lineMuted}>
        WING SKIN ~300°C AT MACH 3.2
      </text>
    </svg>
  );
};

const Ch02CadmiumCrackSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const crackProg = Math.min(1, frame / 36);
  return (
    <svg viewBox="0 0 640 440" style={{ width: "100%", height: "100%" }}>
      <rect x={44} y={56} width={552} height={328} rx={10} fill="rgba(10,45,96,0.72)" stroke={V10_COLORS.line} strokeWidth={2.5} />
      <text x={320} y={108} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        CADMIUM-PLATED WRENCH EMBRITTLEMENT
      </text>
      {/* Titanium sheet cross-section with growing grain-boundary crack */}
      <rect x={92} y={142} width={456} height={124} rx={6} fill="rgba(248,250,253,0.14)" stroke="#FFFFFF" strokeWidth={2.4} />
      <path
        d={`M 320 142 L 308 ${142 + 44 * crackProg} L 332 ${142 + 86 * crackProg} L 316 ${142 + 122 * crackProg}`}
        fill="none"
        stroke={V10_COLORS.crimsonPillBg}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <rect x={156} y={294} width={328} height={58} rx={6} fill={V10_COLORS.crimsonPillBg} />
      <text x={320} y={333} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#FFFFFF">
        ZERO CADMIUM TOOLS ALLOWED
      </text>
    </svg>
  );
};

export const Ep20Chapter02: React.FC = () => {
  const ch = getEp20Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [20.70s, 17.43s, 19.87s, 7.93s, 24.83s] -> 16 directed shots (6 live B-roll, 10 World 1)
  const b0 = buildShotGrid(seqDur[0], 4); // 5.18s each
  const b1 = buildShotGrid(seqDur[1], 3); // 5.81s each
  const b2 = buildShotGrid(seqDur[2], 3); // 6.62s each (pure World 1)
  const b3 = buildShotGrid(seqDur[3], 2); // 3.97s each
  const b4 = buildShotGrid(seqDur[4], 4); // 6.21s each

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
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + b1[1], durationFrames: 42, volume: 0.12 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[0], durationFrames: 36, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 25,000 m (-56°C) Stratosphere vs Broil Oven Cockpit */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_stratosphere_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_06_stratosphere_limb.mp4"
                    imageSrc="media/ep20/broll_06_poster.jpg"
                    fieldStamp="25,000 M ALTITUDE • EDGE OF SPACE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="AMBIENT STRATOSPHERE"
                      value="−56°C"
                      sublabel="FREEZING ARCTIC AIR OUTSIDE THE CANOPY"
                      position="bottom-left"
                      accent="brass"
                      startFrame={10}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_freezer_vs_oven",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-06"
                    eyebrow="THERMAL PARADOX"
                    headline="ARCTIC SKY TURNS INTO A BROIL OVEN"
                  >
                    <Ch02StratosphereOvenSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_cockpit_clouds_broll",
                startFrame: b0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_07_cockpit_clouds.mp4"
                    imageSrc="media/ep20/broll_07_poster.jpg"
                    fieldStamp="QUARTZ WINDSHIELD • 120°C INNER GLASS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="COCKPIT FOOD WARMER"
                      value="120°C GLASS"
                      sublabel="PILOTS PRESSED FOIL TUBES TO THE WINDSHIELD"
                      position="top-right"
                      accent="crimson"
                      startFrame={8}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_usaf_high_broll",
                startFrame: b0[3],
                cutAccent: "flash",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_17_usaf_f16_refuel_pd.mp4"
                    imageSrc="media/ep20/broll_17_poster.jpg"
                    fieldStamp="HIGH-ALTITUDE FLIGHT • THERMAL SOAK"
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

        {/* BEAT 02: Friction Myth vs Ram Compression Physics */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_friction_myth_compare",
                startFrame: b1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="MISCONCEPTION VS PHYSICS"
                    headline="NOT JUST FRICTION — RAM COMPRESSION"
                    drawingNumber="CMP 20-02"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 44, alignItems: "center", width: "100%", justifyContent: "center" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="COMMON MYTH" title="AIR FRICTION ALONE" accent="crimson" width={540}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                            Rubbing hands together only explains a small slice of supersonic heat.
                          </div>
                          <div
                            style={{
                              marginTop: 12,
                              display: "inline-block",
                              background: V10_COLORS.crimsonPillBg,
                              color: "#FFFFFF",
                              padding: "6px 14px",
                              borderRadius: 5,
                              fontFamily: V10_FONTS.mono,
                              fontSize: 15,
                              fontWeight: 700,
                            }}
                          >
                            SECONDARY EFFECT
                          </div>
                        </BlueprintSpecCard>
                        <BlueprintMarkerAnnotate kind="x-slash" width={540} height={240} startFrame={16} durationFrames={18} />
                      </div>
                      <BlueprintSpecCard
                        eyebrow="PRIMARY FURNACE"
                        title="SUPERSONIC RAM IMPACT"
                        accent="brass"
                        width={560}
                        revealStartFrame={26}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Nose slices air faster than sound waves can warn molecules to move aside.
                        </div>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: V10_COLORS.brass }}>
                          AIR PILES UP &amp; COMPRESSES VIOLENTLY
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_ram_compression_sim",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-07"
                    eyebrow="MACH 3.2 AEROTHERMODYNAMICS"
                    headline="RAM COMPRESSION STAGNATION"
                  >
                    <AerodynamicStagnationSim mode="ram_compression" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_wing_sunlit_broll",
                startFrame: b1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_08_wing_sunlit_clouds.mp4"
                    imageSrc="media/ep20/broll_08_poster.jpg"
                    fieldStamp="LEADING EDGE • CONTINUOUS STAGNATION HEAT"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={560}
                      y={310}
                      width={520}
                      height={220}
                      label="LEADING EDGE > 330°C"
                      color={V10_COLORS.brass}
                      startFrame={10}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Bicycle Pump Analogy + Mach-vs-Temperature Staged Chart */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_bicycle_pump_mech",
                startFrame: b2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-08"
                    eyebrow="EVERYDAY ANALOGY"
                    headline="SQUEEZE A GAS, SPIKE ITS TEMPERATURE"
                  >
                    <Ch02BicyclePumpSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_mach_temp_chart",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="STAGNATION TEMPERATURE CURVE"
                    headline="WHY MACH 3.2 COOKS THE ENTIRE AIRFRAME"
                    drawingNumber="CHT 20-01"
                    tone="deep-lab"
                  >
                    <StagedBlueprintChart
                      title="SR-71 EXTERNAL SKIN TEMPERATURE vs MACH NUMBER"
                      subtitle="−56°C STRATOSPHERE • IDEAL STAGNATION vs REAL RADIATED SKIN"
                      framed={false}
                      width={1180}
                      height={540}
                      maxValue={450}
                      calloutText="300°C WING SKIN • >330°C NOSE TIP"
                      calloutFrame={54}
                      series={[
                        {
                          name: "Wing & Fuselage Skin (°C)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 8,
                          revealDurationFrames: 34,
                          points: [
                            { label: "M 0.8", value: 10, displayValue: "−28°C" },
                            { label: "M 1.5", value: 65, displayValue: "42°C" },
                            { label: "M 2.0", value: 120, displayValue: "115°C" },
                            { label: "M 2.6", value: 205, displayValue: "205°C" },
                            { label: "M 3.2", value: 300, displayValue: "300°C" },
                          ],
                        },
                        {
                          name: "Nose & Leading Edge (°C)",
                          color: V10_COLORS.crimsonText,
                          revealStartFrame: 28,
                          revealDurationFrames: 34,
                          points: [
                            { label: "M 0.8", value: 16, displayValue: "−24°C" },
                            { label: "M 1.5", value: 84, displayValue: "60°C" },
                            { label: "M 2.0", value: 150, displayValue: "145°C" },
                            { label: "M 2.6", value: 245, displayValue: "245°C" },
                            { label: "M 3.2", value: 345, displayValue: ">330°C" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_sr71_heat_cutout_compare",
                startFrame: b2[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="AIRFRAME THERMAL ZONES"
                    headline="300°C WINGS • OVER 330°C NOSE CONE"
                    drawingNumber="CMP 20-03"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 48, alignItems: "center", width: "100%", justifyContent: "center" }}>
                      <Img
                        src={staticFile("media/ep20/cutout_sr71_topdown.png")}
                        style={{ width: 640, height: 420, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="MACH 3.2 CRUISE PROFILE" title="ZERO VISIBLE GLOW" accent="brass" width={540} revealStartFrame={18}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.brass }}>
                          300°C SKIN · &gt;330°C NOSE
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Hotter than a kitchen oven, yet still below the 525°C threshold where metal glows red.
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
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Standard Aerospace Aluminum Fails Past 200°C */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_al_vs_ti_sim",
                startFrame: b3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-09"
                    eyebrow="METALLURGICAL CLIFF"
                    headline="ALUMINUM SAGS PAST 200°C"
                  >
                    <AerodynamicStagnationSim mode="aluminum_vs_titanium" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_jet_climb_broll",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_09_jet_climb_clouds.mp4"
                    imageSrc="media/ep20/broll_09_poster.jpg"
                    fieldStamp="ALUMINUM AIRLINER CEILING • SUBSONIC ONLY"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="STRUCTURAL CEILING (°C)"
                      unitLabel="YIELD LIMIT"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={96}
                      bars={[
                        { label: "Aerospace Aluminum", value: 200, displayValue: "200°C FAIL", accent: true },
                        { label: "SR-71 Titanium Alloy", value: 427, displayValue: "400°C+ SAFE" },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: 85% Titanium, Cadmium Wrench Ban & CIA Soviet Ore Spy Chain */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_cadmium_warning_compare",
                startFrame: b4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="SKUNK WORKS CLEAN-TOOL RULE"
                    headline="ORDINARY WRENCHES CRACKED HOT TITANIUM"
                    drawingNumber="CMP 20-04"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 28, alignItems: "center", width: "100%", justifyContent: "center" }}>
                      <div style={{ width: 520, height: 390 }}>
                        <Ch02CadmiumCrackSvg />
                      </div>
                      <PeriodicElementTile
                        atomicNumber={22}
                        symbol="Ti"
                        name="TITANIUM"
                        compounds={["85%+ AIRFRAME", "400°C+ SAFE"]}
                        theme="dark"
                        accent={V10_COLORS.brass}
                      />
                      <BlueprintSpecCard eyebrow="85%+ TITANIUM AIRFRAME" title="TOOL CRIBS STRIPPED CLEAN" accent="crimson" width={460} revealStartFrame={26}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Microscopic cadmium traces from standard plated sockets embrittled heated titanium under stress.
                        </div>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 36, fontWeight: 700, color: V10_COLORS.brass }}>
                          100% BARE STEEL &amp; CUSTOM TOOLING
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_soviet_ore_map",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="COLD WAR SUPPLY CHAIN IRONY"
                    title="CIA FRONT COMPANIES BOUGHT SOVIET TITANIUM ORE"
                    center={[-25, 48]}
                    scale={355}
                    pins={[
                      { name: "URAL TITANIUM ORE", lon: 60.6, lat: 58.0, tag: "SOVIET MINES", accent: true, revealFrame: 4, labelSide: "left" },
                      { name: "EUROPEAN SHELL BROKERS", lon: 8.5, lat: 47.4, tag: "CIA FRONT COMPANIES", revealFrame: 22, labelSide: "bottom" },
                      { name: "PALMDALE SKUNK WORKS", lon: -118.1, lat: 34.6, tag: "85% TITANIUM SR-71", accent: true, revealFrame: 42, labelSide: "right" },
                    ]}
                    arcs={[
                      { from: [60.6, 58.0], to: [8.5, 47.4], label: "COVERT EXPORT", startFrame: 12, durationFrames: 26 },
                      { from: [8.5, 47.4], to: [-118.1, 34.6], label: "SHIPPED TO CALIFORNIA", startFrame: 34, durationFrames: 30, accent: true },
                    ]}
                  />
                ),
              },
              {
                id: "ch02_high_alt_mountains_broll",
                startFrame: b4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_14_high_alt_mountains.mp4"
                    imageSrc="media/ep20/broll_14_poster.jpg"
                    fieldStamp="BUILT FROM SOVIET ORE TO OVERFLY MOSCOW"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep20/cutout_corrugated_panel.png"
                      label="85% TITANIUM ALLOY"
                      sublabel="WITHSTANDS 400°C — YET IT GROWS"
                      position="bottom-right"
                      startFrame={10}
                      durationFrames={130}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_thermal_growth_broll",
                startFrame: b4[3],
                cutAccent: "flash",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_18_runway_jet_climb.mp4"
                    imageSrc="media/ep20/broll_18_poster.jpg"
                    fieldStamp="TITANIUM SURVIVES 400°C — YET HOT METAL GROWS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NEXT LAW OF PHYSICS"
                      value="+10 CM STRETCH"
                      sublabel="32.7 M AIRFRAME GROWS AT 300°C CRUISE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={8}
                      durationFrames={130}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
