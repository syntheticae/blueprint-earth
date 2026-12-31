import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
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
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp20Short } from "./ep20Data";
import { CorrugatedTitaniumWingCad3D } from "./Ep20Cad3D";
import { AerodynamicStagnationSim, ThermalExpansionSealSim } from "./Ep20Sims";

const TRANS = 10;

export const Ep20Short1Vertical: React.FC = () => {
  const short = getEp20Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [9.50s, 10.20s, 12.47s, 6.60s, 8.73s] -> every shot strictly <= 3.40s <= 3.6s!
  const b0 = buildShotGrid(seqDur[0], 3); // 3.17s
  const b1 = buildShotGrid(seqDur[1], 3); // 3.40s
  const b2 = buildShotGrid(seqDur[2], 4); // 3.12s
  const b3 = buildShotGrid(seqDur[3], 2); // 3.30s
  const b4 = buildShotGrid(seqDur[4], 3); // 2.91s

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
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + b1[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[0], durationFrames: 36, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Paradox Hook — Mach 3.2 Blackbird Leaking Fuel Into Catch Pans */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_paradox_hook_v",
                startFrame: b0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep20/broll_v01_supersonic_delta_v.mp4"
                    imageSrc="media/ep20/broll_v01_poster.jpg"
                    eyebrow="SR-71 BLACKBIRD PARADOX"
                    headline="LEAKS COLD • SEALS HOT"
                    forceLabel=""
                    targetX={540}
                    targetY={940}
                    counterFrom="20°C OPEN"
                    counterTo="300°C TIGHT"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "88%", height: "88%" }}>
                        <rect x={80} y={136} width={300} height={170} rx={8} fill="rgba(20,86,166,0.68)" stroke="#FFFFFF" strokeWidth={3} />
                        <rect x={440} y={136} width={300} height={170} rx={8} fill="rgba(20,86,166,0.68)" stroke="#FFFFFF" strokeWidth={3} />
                        <line x1={410} y1={118} x2={410} y2={332} stroke={V10_COLORS.brass} strokeWidth={6} strokeDasharray="14 8" />
                        <text x={410} y={404} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={46} fontWeight={700} fill={V10_COLORS.brass}>
                          DELIBERATE COLD SLIP SEAM
                        </text>
                        <text x={410} y={456} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">
                          CLOSES FLUSH AT MACH 3.2
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_macro_drip_plate_v",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep20/plate_02_macro_wing_drip.jpg"
                    fieldStamp="BEALE AFB • CLEAR JP-7 SEEPING INTO CATCH PANS"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_runway_jet_plate_v",
                startFrame: b0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep20/plate_01_sr71_runway.jpg"
                    fieldStamp="NOBODY STOPS THE DRIPS BEFORE TAKEOFF"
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

        {/* BEAT 02: Why Not Rubber Fuel Bladders? 300°C Bakes Rubber Brittle + Titanium Expands */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_rubber_myth_v",
                startFrame: b1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WHY NO RUBBER BLADDERS?"
                    headline="300°C BAKES RUBBER BRITTLE"
                    drawingNumber="CMP 20-S1"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 24, width: "100%", alignItems: "center" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="ORDINARY JET TANKS" title="INTERNAL RUBBER BLADDERS" accent="crimson" width={820}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, color: V10_COLORS.line }}>
                            At 300°C inside Mach 3 wings, conventional rubber fails in minutes.
                          </div>
                          <div
                            style={{
                              marginTop: 10,
                              display: "inline-block",
                              background: V10_COLORS.crimsonPillBg,
                              color: "#FFFFFF",
                              padding: "6px 14px",
                              borderRadius: 5,
                              fontFamily: V10_FONTS.mono,
                              fontSize: 16,
                              fontWeight: 700,
                            }}
                          >
                            IMPOSSIBLE AT MACH 3.2
                          </div>
                        </BlueprintSpecCard>
                        <BlueprintMarkerAnnotate kind="x-slash" width={820} height={220} startFrame={12} durationFrames={16} />
                      </div>
                      <Img
                        src={staticFile("media/ep20/cutout_corrugated_panel.png")}
                        style={{ width: 520, height: 280, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="WORSE PROBLEM" title="HOT TITANIUM EXPANDS" accent="brass" width={820} revealStartFrame={18}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: V10_COLORS.brass }}>
                          32.7 M AIRFRAME STRETCHES +10 CM
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_ram_heat_sim_v",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-S1A"
                    eyebrow="MACH 3.2 THERMAL LOAD"
                    headline="AIR COMPRESSION HEATS WINGS TO 300°C"
                    vertical
                  >
                    <AerodynamicStagnationSim mode="ram_compression" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_metal_heat_broll_v",
                startFrame: b1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_v03_metal_welding_v.mp4"
                    imageSrc="media/ep20/broll_v03_poster.jpg"
                    fieldStamp="THERMAL EXPANSION • HOT METAL GROWS"
                    loopVideo={false}
                    vertical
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

        {/* BEAT 03: +10 cm Stretch Buckles Flat Panels & Shears Rivets Out of Spars */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_stretch_splitflap_v",
                startFrame: b2[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="COLD TARMAC TO MACH 3"
                    headline="NEARLY 10 CM LONGER MIDAIR"
                    drawingNumber="CMP 20-S1B"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 32, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap label="WING SKIN TEMP" fromValue="20°C" toValue="300°C" flipFrame={14} accent="crimson" width={620} fontSize={86} />
                      <BlueprintSplitFlap label="32.7 M AIRFRAME GROWTH" fromValue="0 CM" toValue="+10 CM" flipFrame={28} accent="brass" width={620} fontSize={86} />
                      <svg viewBox="0 0 820 240" style={{ width: 820, height: 240 }}>
                        <path d="M 60 120 L 210 74 L 740 52 L 770 120 L 740 188 L 210 166 Z" fill="rgba(245,200,75,0.18)" stroke={V10_COLORS.brass} strokeWidth={3.5} />
                        <line x1={60} y1={216} x2={770} y2={216} stroke="#FFFFFF" strokeWidth={2.5} strokeDasharray="10 6" />
                        <text x={415} y={134} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
                          32.7 M TITANIUM HULL → +10 CM
                        </text>
                      </svg>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_flat_buckle_sim_v",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-S1B"
                    eyebrow="RIGID FLAT PANELS FAIL"
                    headline="THERMAL GROWTH SHEARS RIVETS"
                    vertical
                  >
                    <ThermalExpansionSealSim mode="flat_buckle" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_mach3_stratosphere_v",
                startFrame: b2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep20/plate_03_mach3_stratosphere.jpg"
                    fieldStamp="MACH 3.2 CRUISE • ZERO MARGIN FOR BUCKLING"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s1_shear_warning_mech_v",
                startFrame: b2[3],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-S1C"
                    eyebrow="STRUCTURAL FAILURE MODE"
                    headline="BOLT IT TIGHT & THE WINGS BUCKLE"
                    vertical
                  >
                    <svg viewBox="0 0 900 840" style={{ width: "100%", height: "100%" }}>
                      <rect x={80} y={420} width={740} height={94} rx={8} fill="rgba(10,45,96,0.82)" stroke="#FFFFFF" strokeWidth={3} />
                      <text x={450} y={478} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill={V10_COLORS.lineMuted}>
                        RIGID INTERNAL TITANIUM WING SPAR
                      </text>
                      <path d="M 88 416 Q 270 190 450 380 Q 630 190 812 416" fill="rgba(217,30,54,0.22)" stroke={V10_COLORS.brass} strokeWidth={10} />
                      {[180, 290, 450, 610, 720].map((rx, i) => (
                        <g key={rx}>
                          <circle cx={rx} cy={i % 2 === 0 ? 316 : 246} r={11} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.5} />
                          <line x1={rx} y1={420} x2={rx} y2={i % 2 === 0 ? 332 : 262} stroke="#FFFFFF" strokeWidth={2.5} strokeDasharray="8 6" />
                        </g>
                      ))}
                      <rect x={96} y={108} width={708} height={74} rx={8} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.brass} strokeWidth={2.5} />
                      <text x={450} y={156} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                        LOCKED FLAT SKIN + 300°C EXPANSION
                      </text>
                      <rect x={110} y={590} width={680} height={86} rx={10} fill={V10_COLORS.crimsonPillBg} />
                      <text x={450} y={648} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill="#FFFFFF">
                        RIVETS SHEAR RIGHT OUT OF SPARS
                      </text>
                    </svg>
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

        {/* BEAT 04: Deep Accordion Corrugations + Loose Ground Tank Seams */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_corrugated_cad3d_v",
                startFrame: b3[0],
                render: () => <CorrugatedTitaniumWingCad3D vertical />,
              },
              {
                id: "s1_corrugated_seal_sim_v",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-S1D"
                    eyebrow="SKUNK WORKS SOLUTION"
                    headline="ACCORDION RIBS + LOOSE GROUND SEAMS"
                    vertical
                  >
                    <ThermalExpansionSealSim mode="corrugated_seal" vertical />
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

        {/* BEAT 05: Mach 3 Swells Every Panel Flush -> Cooling Pulls Gaps Open -> Seamless Loop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_supersonic_seal_broll_v",
                startFrame: b4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_v01_supersonic_delta_v.mp4"
                    imageSrc="media/ep20/broll_v01_poster.jpg"
                    fieldStamp="MACH 3.2 • HEATED TITANIUM SWELLS SHUT"
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="300°C CRUISE FIT"
                      value="SEALED TIGHT"
                      sublabel="THERMAL GROWTH LOCKS EVERY SEAM FLUSH"
                      position="top-right"
                      accent="brass"
                      startFrame={6}
                      durationFrames={74}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_cooldown_cycle_v",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="AFTER LANDING COOLDOWN"
                    headline="COLD METAL PULLS GAPS OPEN AGAIN"
                    drawingNumber="CMP 20-S1C"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 36, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap label="POST-FLIGHT SEAM" fromValue="300°C SHUT" toValue="20°C OPEN" flipFrame={14} accent="brass" width={640} fontSize={84} />
                      <svg viewBox="0 0 820 340" style={{ width: 820, height: 340 }}>
                        <rect x={54} y={64} width={316} height={124} rx={8} fill="rgba(10,45,96,0.82)" stroke="#FFFFFF" strokeWidth={3} />
                        <rect x={450} y={64} width={316} height={124} rx={8} fill="rgba(10,45,96,0.82)" stroke="#FFFFFF" strokeWidth={3} />
                        <line x1={410} y1={52} x2={410} y2={230} stroke={V10_COLORS.brass} strokeWidth={5} strokeDasharray="10 8" />
                        <path d="M 410 236 Q 426 276 410 296 Q 394 276 410 236 Z" fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
                        <text x={212} y={138} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={38} fontWeight={700} fill="#FFFFFF">PANEL CONTRACTS</text>
                        <text x={608} y={138} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={38} fontWeight={700} fill="#FFFFFF">PANEL CONTRACTS</text>
                        <text x={410} y={330} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#38BDF8">
                          FUEL SEEPS BACK INTO CATCH PANS
                        </text>
                      </svg>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_loop_back_tarmac_v",
                startFrame: b4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep20/plate_01_sr71_runway.jpg"
                    fieldStamp="BACK ON THE TARMAC • READY FOR NEXT LAUNCH"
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
