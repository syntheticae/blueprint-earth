import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MacroPortalZoom,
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
  BlueprintSplitFlap,
  BrollFloatingChart,
  BrollKineticStatPill,
  BrollMarkerHighlight,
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
import { buildShotGrid, getEp20Chapter } from "./ep20Data";
import { AerodynamicStagnationSim, ThermalExpansionSealSim } from "./Ep20Sims";
import { EP20_SPECIMEN_STAGES, renderEp20SpecimenSvg } from "./Ep20Specimen";

const TRANS = 16;

const Ch01DripChartSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const dropY = 232 + ((frame * 5) % 130);
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.16);
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Wing belly seam dripping clear JP-7 into metal catch pan */}
      <rect x={100} y={108} width={520} height={110} rx={8} fill="rgba(10,45,96,0.82)" stroke="#FFFFFF" strokeWidth={3} />
      <line x1={360} y1={108} x2={360} y2={218} stroke={V10_COLORS.brass} strokeWidth={5} strokeDasharray="8 6" />
      <text x={360} y={172} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
        COLD TITANIUM WING SEAM (OPEN)
      </text>
      {/* Animated fuel drop falling into catch pan */}
      <path d={`M 360 ${dropY} Q 373 ${dropY + 28} 360 ${dropY + 42} Q 347 ${dropY + 28} 360 ${dropY} Z`} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.8} />
      <polygon points="210,418 510,418 486,466 234,466" fill="rgba(56,189,248,0.28)" stroke={V10_COLORS.brass} strokeWidth={3} />
      <text x={360} y={450} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
        BEALE AFB METAL CATCH PAN
      </text>

      {/* Right crew chief tolerance chart */}
      <rect x={674} y={96} width={486} height={382} rx={10} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
      <text x={917} y={150} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        MAINTENANCE DRIP TOLERANCE CHART
      </text>
      <DrawOnPath d="M 714 174 L 1120 174" startFrame={6} durFrames={20} color={V10_COLORS.brass} />
      <text x={720} y={236} fontFamily={V10_FONTS.condensed} fontSize={38} fontWeight={700} fill="#4ADE80">
        ✓ NORMAL SEEP: CLEARED TO FLY
      </text>
      <text x={720} y={282} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.lineMuted}>
        CREW CHIEFS COUNT DRIPS PER MINUTE
      </text>
      <rect x={718} y={326} width={398} height={58} rx={6} fill={V10_COLORS.crimsonPillBg} opacity={0.85 + pulse * 0.15} />
      <text x={917} y={364} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#FFFFFF">
        AIRLINER: 1 DRIP = GROUNDED
      </text>
      <text x={917} y={432} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.brass}>
        SR-71: WAVE PILOTS TO RUNWAY
      </text>
    </svg>
  );
};

const Ch01LightLaunchSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const wheelSpin = (frame * 8) % 360;
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Left: Aluminum-infused silver rubber tire & brake load diagram */}
      <g transform="translate(310, 290)">
        <circle r={148} fill="rgba(226,232,240,0.22)" stroke="#E2E8F0" strokeWidth={6} />
        <circle r={88} fill="rgba(10,45,96,0.85)" stroke={V10_COLORS.brass} strokeWidth={3.5} />
        <g transform={`rotate(${wheelSpin})`}>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line
              key={deg}
              x1={0}
              y1={0}
              x2={Math.cos((deg * Math.PI) / 180) * 84}
              y2={Math.sin((deg * Math.PI) / 180) * 84}
              stroke="#FFFFFF"
              strokeWidth={3}
            />
          ))}
        </g>
        <text x={0} y={200} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#E2E8F0">
          ALUMINUM-INFUSED SILVER TIRES
        </text>
      </g>

      {/* Right: Light takeoff -> KC-135Q midair refuel sequence */}
      <rect x={548} y={108} width={608} height={352} rx={10} fill="rgba(10,31,58,0.86)" stroke={V10_COLORS.line} strokeWidth={2.8} />
      <text x={852} y={162} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        2-STAGE LAUNCH SEQUENCE
      </text>
      <text x={592} y={232} fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
        1. LAUNCH LIGHT ON FUEL
      </text>
      <text x={592} y={272} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.lineMuted}>
        PROTECTS SILVER TIRES &amp; BRAKES AT TAKEOFF
      </text>
      <DrawOnPath d="M 592 308 L 1110 308" startFrame={8} durFrames={22} color={V10_COLORS.brass} />
      <text x={592} y={372} fontFamily={V10_FONTS.condensed} fontSize={35} fontWeight={700} fill={V10_COLORS.brass}>
        2. HOOK UP TO KC-135Q TANKER
      </text>
      <text x={592} y={414} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
        LOADS THOUSANDS OF KG MIDAIR BEFORE MACH 3 PUSH
      </text>
    </svg>
  );
};

export const Ep20Chapter01: React.FC = () => {
  const ch = getEp20Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [20.20s, 16.50s, 13.17s, 25.17s, 13.17s] -> 18 directed shots (6 live B-roll, 3 Plates, 9 W1, 8 shots in 0-30s!)
  const b0 = buildShotGrid(seqDur[0], 6); // 3.37s each (6 cuts in 0-20.2s!)
  const b1 = buildShotGrid(seqDur[1], 3); // 5.50s each (+2 shots < 30s = 8 shots in 0-30s!)
  const b2 = buildShotGrid(seqDur[2], 3); // 4.39s each
  const b3 = buildShotGrid(seqDur[3], 4); // 6.29s each (<= 6.5s)
  const b4 = buildShotGrid(seqDur[4], 2); // 6.58s each (pure World 1)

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
          { file: "audio/sfx/metal_clank.wav", startFrame: b0[2], durationFrames: 36, volume: 0.14 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + b1[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[1], durationFrames: 42, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: MacroPortalZoom Cold Open + Rapid 0-30s Beale AFB Runway Drip Hook */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_macro_portal_open",
                startFrame: b0[0],
                render: () => (
                  <MacroPortalZoom
                    imageSrc="media/ep20/plate_01_sr71_runway.jpg"
                    metricBadge="BEALE AIR FORCE BASE // MACH 3.2"
                    headline="BUILT TO LEAK FUEL ON RUNWAYS"
                    subline="32.7 M TITANIUM SPY PLANE • DELIBERATE OPEN SEAMS • ZERO PATCHES"
                    accent={V10_COLORS.brass}
                  />
                ),
              },
              {
                id: "ch01_macro_wing_drip_plate",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep20/plate_02_macro_wing_drip.jpg"
                    fieldStamp="BEALE AFB TARMAC • CLEAR FUEL SEEPING FROM SEAMS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="COLD CONCRETE CATCH PANS"
                      value="SEAMS OPEN"
                      sublabel="LIQUID JP-7 DRIPS STRAIGHT DOWN TITANIUM SKIN"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={86}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_fighter_sky_broll",
                startFrame: b0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_01_fighter_jet_sky.mp4"
                    imageSrc="media/ep20/broll_01_poster.jpg"
                    fieldStamp="FASTEST AIR-BREATHING JET • 3,529 KM/H"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep20/cutout_sr71_topdown.png"
                      label="LOCKHEED SR-71A"
                      sublabel="85% TITANIUM THERMAL AIRFRAME"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={86}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_airliner_tarmac_broll",
                startFrame: b0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_02_airliner_tarmac.mp4"
                    imageSrc="media/ep20/broll_02_poster.jpg"
                    fieldStamp="COMMERCIAL GATE RULE • ONE DRIP GROUNDS THE JET"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="COMMERCIAL AVIATION"
                      value="GROUNDED"
                      sublabel="SINGLE FUEL DRIP PULLS PANELS & HALTS FLIGHT"
                      position="top-right"
                      accent="crimson"
                      startFrame={6}
                      durationFrames={86}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_drip_chart_mech",
                startFrame: b0[4],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-01"
                    eyebrow="BEALE FLIGHTLINE PROTOCOL"
                    headline="CREWS COUNT DRIPS & WAVE PILOTS OUT"
                  >
                    <Ch01DripChartSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_fighter_takeoff_broll",
                startFrame: b0[5],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_04_fighter_takeoff.mp4"
                    imageSrc="media/ep20/broll_04_poster.jpg"
                    fieldStamp="CLEARED FOR TAKEOFF • LIGHT FUEL LOAD"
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

        {/* BEAT 02: Airliner Grounding Contrast & Light Takeoff Protocol */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_airliner_vs_sr71_compare",
                startFrame: b1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="RUNWAY REALITY CHECK"
                    headline="WHY MECHANICS NEVER PATCHED THOSE DRIPS"
                    drawingNumber="CMP 20-01"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="AIRLINER PROTOCOL" title="ZERO-LEAK SEALED TANKS" accent="crimson" width={460}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Subsonic aluminum wings stay cool, so rigid cold seals hold fuel tight at the gate.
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
                          1 DRIP = FLIGHT CANCELED
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep20/cutout_sr71_topdown.png")}
                        style={{ width: 290, height: 290, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="SR-71 PROTOCOL" title="EXPANSION-TOLERANT SEAMS" accent="brass" width={460} revealStartFrame={26}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Crew chiefs measure drips per minute against a tolerance chart and clear the jet for launch.
                        </div>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 38, fontWeight: 700, color: V10_COLORS.brass }}>
                          SEALS ONLY AT 300°C CRUISE
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_light_launch_mech",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-02"
                    eyebrow="TAKEOFF WEIGHT MANAGEMENT"
                    headline="LIGHT FUEL LAUNCH SAVES TIRES & BRAKES"
                  >
                    <Ch01LightLaunchSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_supersonic_pass_broll",
                startFrame: b1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_16_supersonic_jet_pass.mp4"
                    imageSrc="media/ep20/broll_16_poster.jpg"
                    fieldStamp="CLIMBING INTO THIN AIR FOR MIDAIR TOP-OFF"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={480}
                      y={280}
                      width={520}
                      height={220}
                      label="LIGHT LAUNCH → TANKER RENDEZVOUS"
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
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Dedicated KC-135Q Tanker Rendezvous & Specimen Stage 0 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_kc135_refuel_broll",
                startFrame: b2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_03_kc135_refuel_pd.mp4"
                    imageSrc="media/ep20/broll_03_poster.jpg"
                    fieldStamp="USAF KC-135Q AERIAL REFUELING • DEDICATED JP-7"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="MIDAIR TANKER TOP-OFF"
                      value="KC-135Q"
                      sublabel="LOADS THOUSANDS OF KG BEFORE MACH 3 PUSH"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={105}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_high_clouds_broll",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_05_jet_high_clouds.mp4"
                    imageSrc="media/ep20/broll_05_poster.jpg"
                    fieldStamp="ACCELERATING PAST 3× SPEED OF SOUND"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="MISSION FUEL PROFILE"
                      unitLabel="% TANK CAPACITY"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={100}
                      bars={[
                        { label: "Runway Takeoff Load", value: 45, displayValue: "LIGHT LAUNCH" },
                        { label: "Post-Tanker Top-Off", value: 100, displayValue: "FULL MACH 3 LOAD", accent: true },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_specimen_stage0",
                startFrame: b2[2],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-20 // SR-71A"
                    specimenName="TITANIUM THERMAL AIRFRAME"
                    stages={EP20_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.22}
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

        {/* BEAT 04: Vanish Past Mach 3 — Debunking 'Sloppy Cold War Fuel System' Myth */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_stratosphere_plate",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep20/plate_03_mach3_stratosphere.jpg"
                    fieldStamp="25,000 M CRUISE • 3,529 KM/H • MACH 3.2"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch01_sloppy_myth_compare",
                startFrame: b3[1],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="DECADES OF MISCONCEPTION"
                    headline="NOT SLOPPY — ENGINEERED TO SURVIVE"
                    drawingNumber="CMP 20-01B"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 48, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="OUTSIDER ASSUMPTION" title="SLOPPY COLD WAR SEALS" accent="crimson" width={540}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                            For decades, onlookers assumed Skunk Works simply couldn't seal a wet-wing tank cleanly.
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
                            MYTH: FAULTY MANUFACTURING
                          </div>
                        </BlueprintSpecCard>
                        <BlueprintMarkerAnnotate kind="x-slash" width={540} height={240} startFrame={16} durationFrames={18} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                        <Img
                          src={staticFile("media/ep20/cutout_corrugated_panel.png")}
                          style={{ width: 520, height: 350, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(6,11,21,0.45))" }}
                        />
                        <div
                          style={{
                            background: "rgba(10,31,58,0.92)",
                            border: `2px solid ${V10_COLORS.brass}`,
                            padding: "8px 20px",
                            borderRadius: 6,
                            fontFamily: V10_FONTS.mono,
                            fontSize: 16,
                            fontWeight: 700,
                            color: V10_COLORS.brass,
                            letterSpacing: "0.08em",
                          }}
                        >
                          TRUTH: DELIBERATE EXPANSION GAPS
                        </div>
                      </div>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_sealed_wings_tear_sim",
                startFrame: b3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-03"
                    eyebrow="IF SEALED TIGHT ON THE TARMAC"
                    headline="THERMAL GROWTH TEARS RIGID WINGS APART"
                  >
                    <ThermalExpansionSealSim mode="flat_buckle" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_thermal_bridge_splitflap",
                startFrame: b3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="GROUND VS MACH 3.2 REALITY"
                    headline="EVERY SEAM WAS BUILT FOR 300°C"
                    drawingNumber="CMP 20-01C"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 56, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap label="SKIN TEMPERATURE" fromValue="20°C" toValue="300°C" flipFrame={18} accent="crimson" width={400} fontSize={86} />
                      <BlueprintSplitFlap label="AIRFRAME STRETCH" fromValue="0 CM" toValue="+10 CM" flipFrame={34} accent="brass" width={400} fontSize={86} />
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

        {/* BEAT 05: Setup Question — Hitting Freezing Stratospheric Air at 3,500 km/h */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_stagnation_teaser_sim",
                startFrame: b4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-04"
                    eyebrow="THE ROOT FORCE"
                    headline="FREEZING −56°C AIR AT 3,500 KM/H"
                  >
                    <AerodynamicStagnationSim mode="ram_compression" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_ch02_gateway_mech",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-05"
                    eyebrow="NEXT: AEROTHERMODYNAMICS"
                    headline="WHY THE EDGE OF SPACE BURNS LIKE AN OVEN"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <rect x={110} y={140} width={1020} height={260} rx={12} fill="rgba(10,45,96,0.78)" stroke={V10_COLORS.brass} strokeWidth={3.2} />
                      <text x={620} y={248} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={72} fontWeight={700} fill="#FFFFFF">
                        −56°C OUTSIDE → +330°C NOSE TIP
                      </text>
                      <text x={620} y={322} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.brass}>
                        DRIPPING ON THE GROUND TO SURVIVE THE SKY
                      </text>
                      <ForceVector x1={180} y1={96} x2={440} y2={136} label="3,500 KM/H IMPACT" startFrame={6} />
                      <DimensionLine x1={110} y1={444} x2={1130} y2={444} label="386°C THERMAL JUMP ACROSS THE BOW SHOCK" offset={22} side="below" startFrame={12} fontSize={18} />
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
