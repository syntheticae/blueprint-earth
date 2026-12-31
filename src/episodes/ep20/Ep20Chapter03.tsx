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
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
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
import { CorrugatedTitaniumWingCad3D } from "./Ep20Cad3D";
import { ThermalExpansionSealSim } from "./Ep20Sims";
import { EP20_SPECIMEN_STAGES, renderEp20SpecimenSvg } from "./Ep20Specimen";

const TRANS = 16;

const Ch03SixWetTanksSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const shimmer = 0.65 + 0.35 * Math.sin(frame * 0.16);
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Fuselage wet-wing cross-section showing 6 integral fuel bays directly inside titanium skin */}
      <path
        d="M 100 280 L 240 215 L 1000 180 L 1140 280 L 1000 380 L 240 345 Z"
        fill="rgba(10,45,96,0.78)"
        stroke="#FFFFFF"
        strokeWidth={3.2}
      />
      {[260, 388, 516, 644, 772, 900].map((tx, idx) => (
        <g key={tx}>
          <rect
            x={tx}
            y={222}
            width={106}
            height={116}
            rx={6}
            fill="rgba(56,189,248,0.28)"
            stroke={V10_COLORS.brass}
            strokeWidth={2.4}
          />
          <text x={tx + 53} y={272} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
            TANK {idx + 1}
          </text>
          <text x={tx + 53} y={306} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={13} fontWeight={700} fill={V10_COLORS.brass} opacity={shimmer}>
            WET WING
          </text>
        </g>
      ))}
      <ForceVector x1={620} y1={116} x2={620} y2={208} label="NO RUBBER BLADDERS — SKIN IS THE TANK" startFrame={6} />
      <DimensionLine x1={260} y1={432} x2={1006} y2={432} label="6 INTEGRAL TITANIUM FUEL BAYS" offset={24} side="below" startFrame={12} fontSize={19} />
    </svg>
  );
};

const Ch03FluorosiliconeCycleSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const phase = Math.min(1, Math.max(0, (frame - 16) / 68));
  const gapPx = Math.round(28 * (1 - phase));
  const temp = Math.round(20 + 280 * phase);
  const sealed = phase > 0.78;
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Left expanding titanium panel */}
      <rect x={120} y={200} width={480 - gapPx / 2} height={124} rx={6} fill="rgba(24,96,178,0.75)" stroke="#FFFFFF" strokeWidth={3} />
      {/* Right expanding titanium panel */}
      <rect x={640 + gapPx / 2} y={200} width={480 - gapPx / 2} height={124} rx={6} fill="rgba(24,96,178,0.75)" stroke="#FFFFFF" strokeWidth={3} />
      {/* Fluorosilicone flexible seal bead compressed between panels */}
      <rect
        x={600 - gapPx / 2}
        y={214}
        width={Math.max(20, 40 + gapPx)}
        height={96}
        rx={8}
        fill={sealed ? "#22C55E" : V10_COLORS.brass}
        stroke="#FFFFFF"
        strokeWidth={2.5}
      />
      <text x={340} y={272} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
        TITANIUM PANEL A
      </text>
      <text x={900} y={272} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
        TITANIUM PANEL B
      </text>
      {/* Drip drop only while cold */}
      {!sealed && (
        <g>
          <path d="M 620 330 Q 634 368 620 392 Q 606 368 620 330 Z" fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
          <text x={620} y={442} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#38BDF8">
            COLD SEAM OPEN · JP-7 SEEPS INTO DRIP PANS
          </text>
        </g>
      )}
      {sealed && (
        <g>
          <rect x={410} y={390} width={420} height={58} rx={6} fill="#15803D" stroke="#FFFFFF" strokeWidth={2} />
          <text x={620} y={428} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
            MACH 3 FLUSH SEAL · ZERO LEAK
          </text>
        </g>
      )}
      <text x={620} y={120} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={62} fontWeight={700} fill={sealed ? "#22C55E" : V10_COLORS.brass}>
        PANEL TEMP: {temp}°C
      </text>
      <DrawOnPath d="M 240 154 L 540 154" startFrame={6} durFrames={20} color={V10_COLORS.brass} />
      <DrawOnPath d="M 1000 154 L 700 154" startFrame={6} durFrames={20} color={V10_COLORS.brass} />
    </svg>
  );
};

export const Ep20Chapter03: React.FC = () => {
  const ch = getEp20Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [15.40s, 22.60s, 26.57s, 15.60s, 6.97s] -> 15 directed shots (5 live B-roll, 1 Plate, 9 World 1)
  const b0 = buildShotGrid(seqDur[0], 3); // 5.13s each
  const b1 = buildShotGrid(seqDur[1], 4); // 5.65s each
  const b2 = buildShotGrid(seqDur[2], 4); // 6.64s each (World 1 + 3D CAD!)
  const b3 = buildShotGrid(seqDur[3], 3); // 5.20s each
  const b4 = buildShotGrid(seqDur[4], 1); // 6.97s (< 7.5s)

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
          { file: "audio/sfx/metal_clank.wav", startFrame: b0[1], durationFrames: 36, volume: 0.14 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + b2[0], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[1], durationFrames: 40, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 32.7 m Titanium Airframe Stretches +10 cm at 300°C */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_wing_thermal_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_08_wing_sunlit_clouds.mp4"
                    imageSrc="media/ep20/broll_08_poster.jpg"
                    fieldStamp="THERMAL EXPANSION • HOT METAL GROWS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="MACH 3.2 LENGTH GROWTH"
                      value="+10 CM"
                      sublabel="32.7 M TITANIUM AIRFRAME STRETCHES MIDFLIGHT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={8}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_stretch_splitflap",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THERMAL EXPANSION LAW"
                    headline="COLD TARMAC TO 300°C CRUISE"
                    drawingNumber="CMP 20-05"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 56, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap label="AIRFRAME SKIN TEMP" fromValue="20°C" toValue="300°C" flipFrame={18} accent="crimson" width={400} fontSize={86} />
                      <BlueprintSplitFlap label="LENGTH EXTENSION" fromValue="32.70 M" toValue="+10 CM" flipFrame={34} accent="brass" width={440} fontSize={86} />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_specimen_stage1",
                startFrame: b0[2],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-20 // SR-71A"
                    specimenName="TITANIUM THERMAL AIRFRAME"
                    stages={EP20_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.56}
                    renderSpecimenSvg={renderEp20SpecimenSvg}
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

        {/* BEAT 02: Flat Riveted Panels Buckle & Rubber Fuel Bladders Bake Brittle */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_flat_buckle_sim",
                startFrame: b1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-11"
                    eyebrow="FAILURE MODE: RIGID SKIN"
                    headline="LOCKED FLAT PANELS SHEAR THEIR RIVETS"
                  >
                    <ThermalExpansionSealSim mode="flat_buckle" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_airliner_tarmac_broll",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_02_airliner_tarmac.mp4"
                    imageSrc="media/ep20/broll_02_poster.jpg"
                    fieldStamp="SUBSONIC SEALING • IMPOSSIBLE AT 300°C"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch03_rubber_bladder_myth",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="INTERNAL TANK DESIGN"
                    headline="WHY RUBBER BLADDERS FAIL AT 300°C"
                    drawingNumber="CMP 20-06"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 44, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="CONVENTIONAL JET TANK" title="RUBBER FUEL BLADDERS" accent="crimson" width={540}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                            At 300°C inside hot jet fuel, conventional rubber bakes brittle and splits in minutes.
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
                            BAKES BRITTLE AT 300°C
                          </div>
                        </BlueprintSpecCard>
                        <BlueprintMarkerAnnotate kind="x-slash" width={540} height={240} startFrame={14} durationFrames={18} />
                      </div>
                      <BlueprintSpecCard eyebrow="SKUNK WORKS SOLUTION" title="6 INTEGRAL WET TANKS" accent="brass" width={540} revealStartFrame={26}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Six hollow structural bays across the wings and fuselage hold fuel directly against the titanium skin.
                        </div>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 38, fontWeight: 700, color: V10_COLORS.brass }}>
                          ZERO INTERNAL RUBBER BAGS
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_climb_clouds_broll",
                startFrame: b1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_09_jet_climb_clouds.mp4"
                    imageSrc="media/ep20/broll_09_poster.jpg"
                    fieldStamp="CLIMB TO THERMAL CRUISE"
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

        {/* BEAT 03: Six Wet Tanks, 3D Corrugated Accordion Wing & Ford Trimotor Joke */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_six_wet_tanks_mech",
                startFrame: b2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-12"
                    eyebrow="WET-WING ARCHITECTURE"
                    headline="SIX HOLLOW BAYS BECAME THE FUEL TANKS"
                  >
                    <Ch03SixWetTanksSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_corrugated_wing_cad3d",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  /* Sculpted CadModel3D turntable of SR-71 corrugated accordion titanium wing panels */
                  <CorrugatedTitaniumWingCad3D />
                ),
              },
              {
                id: "ch03_trimotor_joke_compare",
                startFrame: b2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="1920s MOCKERY VS SUPERSONIC GENIUS"
                    headline="THE 'FORD TRIMOTOR' ACCORDION WING"
                    drawingNumber="CMP 20-07"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 48, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <Img
                        src={staticFile("media/ep20/cutout_corrugated_panel.png")}
                        style={{ width: 560, height: 420, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="LENGTHWISE TITANIUM RIPPLES" title="FLEXES VERTICALLY UNDER HEAT" accent="brass" width={580} revealStartFrame={20}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Aerodynamicists joked Kelly Johnson was flying a 1920s Trimotor at Mach 3 — until the corrugations absorbed expansion vertically instead of buckling sideways.
                        </div>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 38, fontWeight: 700, color: V10_COLORS.brass }}>
                          ZERO SHEARED FASTENERS AT 300°C
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_corrugated_seal_sim",
                startFrame: b2[3],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-13"
                    eyebrow="ACCORDION FLEX MECHANISM"
                    headline="CORRUGATED RIBS + SELF-SEALING SLIP JOINTS"
                  >
                    <ThermalExpansionSealSim mode="corrugated_seal" />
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

        {/* BEAT 04: Loose Ground Fit + Fluorosilicone Seals Close Tight Above Mach 3 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_fighter_takeoff_broll",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_04_fighter_takeoff.mp4"
                    imageSrc="media/ep20/broll_04_poster.jpg"
                    fieldStamp="COLD LAUNCH • FLUOROSILICONE SLIP SEAMS"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep20/cutout_corrugated_panel.png"
                      label="FLUOROSILICONE SEALS"
                      sublabel="LOOSE COLD • FLUSH SEALED AT 300°C"
                      position="bottom-right"
                      startFrame={8}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_fluorosilicone_cycle_mech",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-14"
                    eyebrow="SELF-SEALING THERMAL CYCLE"
                    headline="EXPANDING METAL LOCKS EVERY SEAM FLUSH"
                  >
                    <Ch03FluorosiliconeCycleSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_metal_forge_broll",
                startFrame: b3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_10_metal_forge_sparks.mp4"
                    imageSrc="media/ep20/broll_10_poster.jpg"
                    fieldStamp="THERMAL EXPANSION • PRECISION FIT AT SPEED"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      kind="underline"
                      x={460}
                      y={540}
                      width={460}
                      height={70}
                      label="300°C PRESSES PANELS TIGHT"
                      color={V10_COLORS.brass}
                      startFrame={10}
                      durationFrames={115}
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

        {/* BEAT 05: Bridge Question — Why Didn't Leaking Fuel Turn the Runway Into a Fireball? */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_match_puddle_bridge",
                startFrame: b4[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep20/plate_05_jp7_match_puddle.jpg"
                    fieldStamp="THE NEXT PARADOX • WHY NO RUNWAY FIREBALL?"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RUNWAY FUEL SAFETY"
                      value="ZERO IGNITION"
                      sublabel="WHY DIDN'T LEAKING FUEL EXPLODE?"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={8}
                      durationFrames={140}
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
