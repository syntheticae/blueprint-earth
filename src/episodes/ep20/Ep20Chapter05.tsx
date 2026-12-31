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
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BrollFloatingChart,
  BrollKineticStatPill,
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
import { J58ShockConeInletCad3D } from "./Ep20Cad3D";
import { MachShockConeInletSim } from "./Ep20Sims";

const TRANS = 16;

const Ch05SubsonicRuleSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const dashShift = -(frame * 2.2);
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.16);
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Left incoming supersonic flow */}
      <rect x={80} y={136} width={350} height={284} rx={10} fill="rgba(217,30,54,0.22)" stroke={V10_COLORS.crimsonPillBg} strokeWidth={3} />
      <text x={255} y={196} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
        INCOMING CRUISE AIR
      </text>
      <text x={255} y={292} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={88} fontWeight={700} fill={V10_COLORS.brass}>
        MACH 3.2
      </text>
      <rect x={118} y={336} width={274} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} opacity={0.85 + pulse * 0.15} />
      <text x={255} y={372} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill="#FFFFFF">
        SHREDS SPINNING BLADES
      </text>

      {/* Shockwave deceleration bridge */}
      <ForceVector x1={454} y1={278} x2={654} y2={278} label="40× PRESSURE SQUEEZE" startFrame={6} />
      <line x1={460} y1={322} x2={648} y2={322} stroke="#38BDF8" strokeWidth={3} strokeDasharray="12 8" strokeDashoffset={dashShift} />

      {/* Right subsonic 9-stage axial compressor face */}
      <rect x={678} y={136} width={482} height={284} rx={10} fill="rgba(10,45,96,0.82)" stroke="#4ADE80" strokeWidth={3} />
      <text x={919} y={196} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#4ADE80">
        J58 FIRST COMPRESSOR STAGE
      </text>
      <text x={919} y={292} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={88} fontWeight={700} fill="#FFFFFF">
        &lt; MACH 0.5
      </text>
      <text x={919} y={356} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        SLOWED BELOW HALF THE SPEED OF SOUND
      </text>
      <DimensionLine x1={80} y1={466} x2={1160} y2={466} label="OBLIQUE + NORMAL SHOCK DECELERATION ZONE" offset={22} side="below" startFrame={10} fontSize={18} />
    </svg>
  );
};

const Ch05SpikeScheduleSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const prog = Math.min(1, Math.max(0, (frame - 8) / 72));
  const cm = Math.round(prog * 66);
  const mach = (1.6 + prog * 1.6).toFixed(1);
  const spikeX = 240 + prog * 230;
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Nacelle cowl walls */}
      <path d="M 380 140 L 1060 140 L 1060 182 L 420 182 Z" fill="rgba(248,250,253,0.16)" stroke="#FFFFFF" strokeWidth={2.6} />
      <path d="M 380 416 L 1060 416 L 1060 374 L 420 374 Z" fill="rgba(248,250,253,0.16)" stroke="#FFFFFF" strokeWidth={2.6} />
      {/* Translating titanium spike cone */}
      <polygon
        points={`${spikeX},278 ${spikeX + 340},204 ${spikeX + 340},352`}
        fill="rgba(245,200,75,0.34)"
        stroke={V10_COLORS.brass}
        strokeWidth={3.5}
      />
      {/* Pinned oblique shock wave snapping straight to cowl lip */}
      <line x1={spikeX} y1={278} x2={380} y2={140} stroke="#38BDF8" strokeWidth={4} strokeDasharray="12 7" />
      <line x1={spikeX} y1={278} x2={380} y2={416} stroke="#38BDF8" strokeWidth={4} strokeDasharray="12 7" />
      {/* Trapped normal shock inside throat */}
      <line x1={spikeX + 260} y1={184} x2={spikeX + 260} y2={224} stroke={V10_COLORS.crimsonPillBg} strokeWidth={5} />
      <line x1={spikeX + 260} y1={332} x2={spikeX + 260} y2={372} stroke={V10_COLORS.crimsonPillBg} strokeWidth={5} />

      {/* Live readout header */}
      <text x={620} y={88} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill="#FFFFFF">
        MACH {mach} • SPIKE RETRACTED {cm} CM OF 66 CM
      </text>
      <DimensionLine x1={240} y1={468} x2={470} y2={468} label="66 CM TRAVEL (4 CM / 0.1 MACH)" offset={22} side="below" startFrame={8} fontSize={18} />
      <ForceVector x1={820} y1={278} x2={1030} y2={278} label="40× COMPRESSED SUBSONIC AIR" startFrame={14} />
    </svg>
  );
};

const Ch05DigitalComputerSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const settle = Math.min(1, frame / 45);
  const waveAmp = 34 * (1 - settle * 0.82);
  const pts = Array.from({ length: 24 }, (_, i) => {
    const x = 140 + i * 42;
    const y = 278 + Math.sin(i * 0.9 + frame * 0.28) * waveAmp * Math.max(0.15, 1 - i / 28);
    return `${x},${y.toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      <rect x={100} y={108} width={1040} height={352} rx={12} fill="rgba(10,31,58,0.84)" stroke={V10_COLORS.line} strokeWidth={2.8} />
      <text x={620} y={164} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill="#4ADE80">
        DAFICS DIGITAL INLET COMPUTER • REAL-TIME SHOCK POSITIONING
      </text>
      <line x1={140} y1={278} x2={1100} y2={278} stroke="rgba(248,250,253,0.28)" strokeWidth={2} strokeDasharray="10 8" />
      <polyline points={pts} fill="none" stroke={V10_COLORS.brass} strokeWidth={4.5} strokeLinejoin="round" />
      <DrawOnPath d="M 140 374 L 1100 374" startFrame={8} durFrames={24} color="#4ADE80" />
      <text x={620} y={426} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
        INSTANT SPIKE + BYPASS DOOR RESPONSE TAMED UNSTARTS
      </text>
    </svg>
  );
};

export const Ep20Chapter05: React.FC = () => {
  const ch = getEp20Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Split 5 beats [16.50s, 24.63s, 7.63s, 27.47s, 19.13s] -> 17 directed shots (6 live B-roll, 1 Plate, 10 World 1)
  const b0 = buildShotGrid(seqDur[0], 3); // 5.50s each (<= 6.2s for broll_13)
  const b1 = buildShotGrid(seqDur[1], 4); // 6.16s each (<= 6.5s for broll_05)
  const b2 = buildShotGrid(seqDur[2], 2); // 3.82s each
  const b3 = buildShotGrid(seqDur[3], 5); // 5.49s each (<= 6.2s for broll_16)
  const b4 = buildShotGrid(seqDur[4], 3); // 6.38s each (pure World 1)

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + b4[0], durationFrames: 42, volume: 0.15 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Supersonic Air Shreds Compressor Blades — Must Slow Below Mach 0.5 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_turbine_blades_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_12_jet_turbine_blades.mp4"
                    imageSrc="media/ep20/broll_12_poster.jpg"
                    fieldStamp="AXIAL COMPRESSOR BLADES • SUBSONIC FLOW ONLY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="J58 COMPRESSOR RULE"
                      value="< MACH 0.5"
                      sublabel="SUPERSONIC FLOW SHREDS SPINNING ROTORS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={8}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_subsonic_rule_mech",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-20"
                    eyebrow="AERODYNAMIC DECELERATION"
                    headline="SLOW MACH 3.2 AIR BELOW HALF THE SPEED OF SOUND"
                  >
                    <Ch05SubsonicRuleSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_wind_tunnel_cfd_broll",
                startFrame: b0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_13_wind_tunnel_cfd.mp4"
                    imageSrc="media/ep20/broll_13_poster.jpg"
                    fieldStamp="SUBSONIC INFLOW TARGET • < MACH 0.5 AT BLADE #1"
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

        {/* BEAT 02: Pointed Translating Titanium Spike (66 cm Retraction, 4 cm / 0.1 Mach) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_inlet_spike_plate",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep20/plate_04_j58_inlet_spike.jpg"
                    fieldStamp="POINTED TITANIUM SPIKE • LOCKED FORWARD BELOW MACH 1.6"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TRANSLATING SHOCK CONE"
                      value="66 CM TRAVEL"
                      sublabel="RETRACTS 4 CM FOR EVERY 0.1 MACH PAST 1.6"
                      position="bottom-right"
                      accent="brass"
                      startFrame={8}
                      durationFrames={130}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_j58_inlet_cad3d",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  /* Sculpted CadModel3D turntable of Pratt & Whitney J58 translating shock-cone inlet & 6 bypass ducts */
                  <J58ShockConeInletCad3D />
                ),
              },
              {
                id: "ch05_spike_schedule_mech",
                startFrame: b1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-21"
                    eyebrow="MOVING SHOCK GEOMETRY"
                    headline="PINNING OBLIQUE + NORMAL SHOCKS IN THE THROAT"
                  >
                    <Ch05SpikeScheduleSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_high_clouds_broll",
                startFrame: b1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_05_jet_high_clouds.mp4"
                    imageSrc="media/ep20/broll_05_poster.jpg"
                    fieldStamp="CONTINUOUS SHOCK CAPTURE • MACH 1.6 TO 3.2"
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

        {/* BEAT 03: Invisible Pressure Walls Squeeze Air 40× Before Blade #1 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_spike_ramjet_sim",
                startFrame: b2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-22"
                    eyebrow="40× RAM PRESSURE COMPRESSION"
                    headline="INVISIBLE SHOCK WALLS DO THE HEAVY LIFTING"
                  >
                    <MachShockConeInletSim mode="spike_ramjet" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_high_alt_mountains_broll",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_14_high_alt_mountains.mp4"
                    imageSrc="media/ep20/broll_14_poster.jpg"
                    fieldStamp="THIN 25 KM AIR SQUEEZED 40-FOLD"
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

        {/* BEAT 04: 6 External Bypass Tubes (20% 4th-Stage Bleed) & 54% / 29% / 17% Thrust Split */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_bypass_tubes_cutout_compare",
                startFrame: b3[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="MIDAIR ENGINE TRANSFORMATION"
                    headline="6 EXTERNAL TUBES BLEED 20% AROUND THE CORE"
                    drawingNumber="CMP 20-11"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 48, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <Img
                        src={staticFile("media/ep20/cutout_j58_engine.png")}
                        style={{ width: 620, height: 420, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="4TH-STAGE BLEED BYPASS" title="RAMJET AROUND A TURBOJET" accent="brass" width={540} revealStartFrame={20}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Six stainless ducts pull 20% of compressor air after stage 4 and dump it straight into the afterburner.
                        </div>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: V10_COLORS.brass }}>
                          CORE SUPPLIES ONLY 17% OF THRUST
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_thrust_split_chart",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="MACH 3.2 FORWARD THRUST BREAKDOWN"
                    headline="THE POINTED INLET MAKES 54% OF YOUR PUSH"
                    drawingNumber="CHT 20-02"
                    tone="deep-lab"
                  >
                    <StagedBlueprintChart
                      title="PRATT & WHITNEY J58 THRUST DISTRIBUTION AT MACH 3.2"
                      subtitle="TURBOJET CORE BECOMES A MINORITY CONTRIBUTOR AT CRUISE"
                      framed={false}
                      width={1180}
                      height={540}
                      maxValue={65}
                      calloutText="54% INLET CONE • 29% NOZZLE • 17% CORE"
                      calloutFrame={46}
                      series={[
                        {
                          name: "Mach 3.2 Forward Thrust Share (%)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 8,
                          revealDurationFrames: 34,
                          points: [
                            { label: "JET CORE", value: 17, displayValue: "17%" },
                            { label: "EXHAUST NOZZLE", value: 29, displayValue: "29%" },
                            { label: "INLET SPIKE", value: 54, displayValue: "54%" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_fighter_sky_broll",
                startFrame: b3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_01_fighter_jet_sky.mp4"
                    imageSrc="media/ep20/broll_01_poster.jpg"
                    fieldStamp="TURBORAMJET CRUISE • INLET DRIVES THE AIRFRAME"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="MACH 3.2 THRUST SPLIT"
                      unitLabel="% TOTAL PUSH"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={120}
                      bars={[
                        { label: "Inlet Shock Cone", value: 54, displayValue: "54% PUSH" },
                        { label: "Exhaust Nozzle", value: 29, displayValue: "29% PUSH" },
                        { label: "Spinning Core", value: 17, displayValue: "17% PUSH", accent: true },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_morph_hybrid_compare",
                startFrame: b3[3],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="DUAL-MODE PROPULSION"
                    headline="TURBOJET ON TAKEOFF → RAMJET AT MACH 3"
                    drawingNumber="CMP 20-12"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="BELOW MACH 1.6" title="PURE AXIAL TURBOJET" accent="brass" width={450}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Spike locked forward; all air passes through all 9 compressor stages for crisp runway takeoff thrust.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep20/cutout_j58_engine.png")}
                        style={{ width: 320, height: 260, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="MACH 3.2 CRUISE" title="BLEED-BYPASS TURBORAMJET" accent="brass" width={450} revealStartFrame={26}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Spike retracted 66 cm; 6 bypass ducts feed afterburner directly while inlet pressure pushes the jet.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_supersonic_pass_broll",
                startFrame: b3[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_16_supersonic_jet_pass.mp4"
                    imageSrc="media/ep20/broll_16_poster.jpg"
                    fieldStamp="RAZOR-EDGE SHOCK EQUILIBRIUM"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep20/cutout_j58_engine.png"
                      label="J58 TURBORAMJET"
                      sublabel="6 BYPASS TUBES • 54% INLET THRUST"
                      position="bottom-left"
                      startFrame={8}
                      durationFrames={120}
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

        {/* BEAT 05: Violent Inlet Unstart (-75% Thrust, 120°C Canopy Slam) & Digital Computer Cure */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_inlet_unstart_sim",
                startFrame: b4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-23"
                    eyebrow="SHOCKWAVE EXPULSION"
                    headline="VIOLENT INLET UNSTART: −75% INSTANT THRUST"
                  >
                    <MachShockConeInletSim mode="inlet_unstart" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_unstart_yaw_compare",
                startFrame: b4[1],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="RAZOR-EDGE FAILURE MODE"
                    headline="WARM AIR POCKET SLAMS HELMETS INTO 120°C GLASS"
                    drawingNumber="CMP 20-13"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 32, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="ASYMMETRIC THRUST DROP" title="−75% ON ONE ENGINE" accent="crimson" width={455}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          If shockwaves popped out the front of one nacelle, the aircraft snapped sideways violently.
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
                          120°C CANOPY HELMET SLAM
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep20/cutout_sr71_topdown.png")}
                        style={{ width: 290, height: 290, objectFit: "contain", transform: "rotate(-14deg)", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="DIGITAL UPGRADE" title="DAFICS INLET COMPUTER" accent="brass" width={455} revealStartFrame={12}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Digital Flight &amp; Inlet Control automatically re-captured blown shocks in milliseconds.
                        </div>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 36, fontWeight: 700, color: "#4ADE80" }}>
                          TAMED MACH 3.2 UNSTARTS
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_digital_computer_mech",
                startFrame: b4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-24"
                    eyebrow="CLOSED-LOOP SHOCK CONTROL"
                    headline="DIGITAL COMPUTERS LOCKED THE SHOCKWAVE INSIDE"
                  >
                    <Ch05DigitalComputerSvg />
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
