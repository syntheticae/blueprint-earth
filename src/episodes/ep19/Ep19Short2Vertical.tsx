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
  BlueprintSplitFlap,
  BrollKineticStatPill,
  BrollStickerCallout,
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
import { OlszewskiSiphonArchCad3D } from "./Ep19Cad3D";
import { SiphonHydraulicsSim } from "./Ep19Sims";

const TRANS = 10;

export const Ep19Short2Vertical: React.FC = () => {
  const short = getEp19Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations ~[5.97s, 18.07s, 8.57s, 12.93s, 3.93s] -> every beat hold strictly <= 3.6s!
  const b0 = buildShotGrid(seqDur[0], 2);
  const b1 = buildShotGrid(seqDur[1], 6);
  const b2 = buildShotGrid(seqDur[2], 3);
  const b3 = buildShotGrid(seqDur[3], 4);
  const b4 = buildShotGrid(seqDur[4], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/metal_clank.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + b1[2], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + b2[0], durationFrames: 34, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Paradox Hook — Siphon Without Motors Hits Hard Wall at 10.3 Meters */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_paradox_hook",
                startFrame: b0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep19/broll_08_pipe_water_outfall.mp4"
                    imageSrc="media/ep19/broll_08_poster.jpg"
                    eyebrow="GRAVITY SIPHON LIMIT"
                    headline="HARD WALL AT 10.3 M"
                    forceLabel="ATMOSPHERIC CEILING"
                    targetX={540}
                    targetY={940}
                    counterFrom="0 KW"
                    counterTo="10.3 M MAX"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "88%", height: "88%" }}>
                        <line x1={80} y1={220} x2={740} y2={220} stroke={V10_COLORS.crimsonPillBg} strokeWidth={5} strokeDasharray="14 8" />
                        <rect x={165} y={144} width={490} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} />
                        <text x={410} y={182} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
                          10.3 M BAROMETRIC ROOF
                        </text>
                        <path d="M 120 580 L 420 560 L 510 245 L 695 495" fill="none" stroke={V10_COLORS.brass} strokeWidth={12} />
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_outfall_vault_v",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep19/plate_04_jezernica_outfall.jpg"
                    fieldStamp="LAKE BLED • 40 CM STEEL SIPHON • ZERO MOTORS"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: 40cm Pipes Peak at 300 L/s — Gravity Pulls Downhill (-5m), Air Pushes Uphill */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_3d_siphon_v",
                startFrame: b1[0],
                render: () => <OlszewskiSiphonArchCad3D vertical />,
              },
              {
                id: "s2_pipes_sticker_v",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep19/plate_03_underwater_pipes.jpg"
                    fieldStamp="40 CM FLANGED STEEL • 25.3 M LAKEBED INTAKE"
                    loopVideo={false}
                    vertical
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep19/cutout_bellmouth_intake.png"
                      label="300 L/S PEAK FLOW"
                      sublabel="ZERO ELECTRICITY REQUIRED"
                      position="top-right"
                      startFrame={6}
                      durationFrames={76}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_gravity_head_bp_v",
                startFrame: b1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S2A"
                    eyebrow="PASSIVE HYDRAULIC DRIVE"
                    headline="5.0 M VALLEY DROP PULLS HEAVY LEG"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      <rect x={70} y={340} width={420} height={300} fill="rgba(10,45,96,0.72)" stroke={V10_COLORS.line} strokeWidth={2.4} />
                      <DrawOnPath d="M 70 340 L 490 340" startFrame={0} durFrames={14} weight="hero" color={V10_COLORS.line} />
                      <DrawOnPath d="M 140 610 L 445 595 L 535 250 L 668 500" startFrame={4} durFrames={22} weight="hero" color={V10_COLORS.brass} />
                      <ForceVector x1={620} y1={280} x2={675} y2={380} label="GRAVITY PULLS" startFrame={8} />
                      <DimensionLine x1={700} y1={340} x2={700} y2={500} label="−5.0 M" offset={16} side="right" startFrame={10} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_lake_surface_broll_v",
                startFrame: b1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_02_bled_island_church.mp4"
                    imageSrc="media/ep19/broll_02_poster.jpg"
                    fieldStamp="OUTSIDE ATMOSPHERE PUSHES ON THE ENTIRE LAKE"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_air_push_compare_v",
                startFrame: b1[4],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="TWO FORCES IN BALANCE"
                    headline="AIR PUSHES UPHILL • GRAVITY PULLS DOWN"
                    drawingNumber="CMP 19-S2"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 36, width: "100%", alignItems: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="ON THE LAKE SURFACE"
                        title="101.3 KPA AIR PRESSURE"
                        width={860}
                        accent="brass"
                        revealStartFrame={0}
                        staggerFrames={6}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                          <svg viewBox="0 0 240 160" style={{ width: 240, height: 160, flexShrink: 0 }}>
                            <rect x={12} y={76} width={216} height={72} fill="rgba(10,45,96,0.82)" stroke={V10_COLORS.line} strokeWidth={2.4} />
                            <rect x={12} y={76} width={216} height={28} fill="rgba(56,189,248,0.34)" />
                            {[56, 120, 184].map((ax, idx) => (
                              <g key={idx}>
                                <line x1={ax} y1={14} x2={ax} y2={62} stroke={V10_COLORS.brass} strokeWidth={4.5} />
                                <polygon points={`${ax - 9},54 ${ax + 9},54 ${ax},72`} fill={V10_COLORS.brass} />
                              </g>
                            ))}
                            <text x={120} y={132} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass}>
                              101.3 KPA WEIGHT
                            </text>
                          </svg>
                          <div>
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 48, fontWeight: 700, color: V10_COLORS.brass, lineHeight: 1.0 }}>
                              SHOVES BOTTOM WATER UPHILL
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, color: V10_COLORS.line, marginTop: 10 }}>
                              PRESSES DOWN OVER 1.44 KM² SURFACE
                            </div>
                          </div>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="IN JEZERNICA VALLEY"
                        title="5.0 M LOWER OUTLET"
                        width={860}
                        accent="brass"
                        revealStartFrame={10}
                        staggerFrames={6}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                          <svg viewBox="0 0 240 160" style={{ width: 240, height: 160, flexShrink: 0 }}>
                            <rect x={12} y={48} width={120} height={96} fill="rgba(10,45,96,0.84)" stroke={V10_COLORS.line} strokeWidth={2.2} />
                            <line x1={12} y1={48} x2={228} y2={48} stroke="rgba(248,250,253,0.45)" strokeWidth={1.6} strokeDasharray="6 4" />
                            <path d="M 32 124 L 116 120 L 146 28 L 208 118" fill="none" stroke={V10_COLORS.brass} strokeWidth={7} strokeLinecap="round" />
                            <line x1={222} y1={48} x2={222} y2={118} stroke="#38BDF8" strokeWidth={3} />
                            <text x={182} y={146} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#38BDF8">
                              −5.0 M HEAD
                            </text>
                          </svg>
                          <div>
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 48, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0 }}>
                              DRAWS 300 L/S WITH ZERO POWER
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, color: V10_COLORS.line, marginTop: 10 }}>
                              HEAVY DOWNHILL LEG DRIVES CONTINUOUS FLOW
                            </div>
                          </div>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_zero_motor_stat_v",
                startFrame: b1[5],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S2B"
                    eyebrow="CONTINUOUS SIPHON"
                    headline="300 LITERS/SEC AT ZERO KILOWATTS"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
                      <BlueprintSplitFlap
                        label="ELECTRIC PUMP POWER"
                        fromValue="500 KW"
                        toValue="0 KW"
                        flipFrame={12}
                        flipDuration={14}
                        accent="brass"
                        width={540}
                        fontSize={106}
                      />
                    </div>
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

        {/* BEAT 03: Strict Physics Ceiling — 10.3m Atmospheric Barometric Roof */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_barometric_sim_v",
                startFrame: b2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S2C"
                    eyebrow="STRICT PHYSICS ROOF"
                    headline="ATMOSPHERE MAXES OUT AT 10.3 M"
                    vertical
                  >
                    <SiphonHydraulicsSim mode="barometric_10_3m" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_barometric_flap_v",
                startFrame: b2[1],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S2D"
                    eyebrow="SEA-LEVEL VACUUM LIMIT"
                    headline="EVEN PERFECT VACUUM STOPS HERE"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 36, alignItems: "center", justifyContent: "center", height: "100%" }}>
                      <BlueprintSplitFlap
                        label="MAX WATER COLUMN IN VACUUM"
                        fromValue="0.0 M"
                        toValue="10.3 M"
                        flipFrame={10}
                        flipDuration={14}
                        accent="crimson"
                        width={560}
                        fontSize={108}
                      />
                      <div
                        style={{
                          backgroundColor: V10_COLORS.crimsonPillBg,
                          color: "#FFFFFF",
                          padding: "10px 22px",
                          borderRadius: 6,
                          fontFamily: V10_FONTS.mono,
                          fontSize: 22,
                          fontWeight: 700,
                        }}
                      >
                        HIGHER ARCH = PRESSURE COLLAPSES
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_alpine_cap_bp_v",
                startFrame: b2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S2E"
                    eyebrow="WHY HIGH RIDGES FAIL"
                    headline="VACUUM DROPS NEAR ZERO AT THE CREST"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      <line x1={90} y1={180} x2={730} y2={180} stroke={V10_COLORS.crimsonPillBg} strokeWidth={5} strokeDasharray="12 8" />
                      <rect x={115} y={108} width={590} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} />
                      <text x={410} y={143} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
                        10.3 M BAROMETRIC BRICK WALL
                      </text>
                      <path d="M 150 615 L 410 210 L 670 615" fill="none" stroke={V10_COLORS.brass} strokeWidth={12} />
                      <circle cx={410} cy={210} r={24} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={3} />
                      <rect x={110} y={662} width={600} height={66} rx={6} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.crimsonPillBg} strokeWidth={2.6} />
                      <text x={410} y={710} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
                        INTERNAL PRESSURE PLUNGES
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal({ axis: "vertical" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Dissolved Methane & H2S Fizz Like Warm Soda -> Crest Gas Air Lock */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_bubbles_valve_broll_v",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_v03_gas_bubbles_vert.mp4"
                    imageSrc="media/ep19/broll_v03_poster.jpg"
                    fieldStamp="LOW CREST PRESSURE • CH₄ & H₂S FIZZ OUT OF WATER"
                    loopVideo={false}
                    vertical
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep19/cutout_air_bleed_valve.png"
                      label="AIR-BLEED VALVE"
                      sublabel="PURGES CREST GAS POCKETS"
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
                id: "s2_gas_airlock_sim_v",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S2F"
                    eyebrow="THE AIR-LOCK KILLER"
                    headline="GAS BUBBLES CHOKE THE CREST DEAD"
                    vertical
                  >
                    <SiphonHydraulicsSim mode="gas_airlock_skim" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_soda_fizz_broll_v",
                startFrame: b3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_v03_gas_bubbles_vert.mp4"
                    imageSrc="media/ep19/broll_v03_poster.jpg"
                    fieldStamp="METHANE + ROTTEN-EGG H₂S • LIKE WARM SODA"
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="SIPHON FAILURE MODE"
                      value="DEAD AIR LOCK"
                      sublabel="CREST GAS SNAPS THE WATER COLUMN"
                      position="top-right"
                      accent="crimson"
                      startFrame={6}
                      durationFrames={76}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_low_arch_fix_bp_v",
                startFrame: b3[3],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S2G"
                    eyebrow="ENGINEERING SOLUTION"
                    headline="KEEP THE ARCH LOW + BLEED VALVES"
                    tone="deep-lab"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 90 360 L 580 360" startFrame={0} durFrames={14} weight="hero" color={V10_COLORS.line} />
                      <DrawOnPath d="M 150 610 L 520 595 L 605 315 L 740 520" startFrame={4} durFrames={22} weight="hero" color={V10_COLORS.brass} />
                      <circle cx={605} cy={315} r={16} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={3} />
                      <ForceVector x1={605} y1={285} x2={605} y2={185} label="VENT TRAPPED GAS" startFrame={8} />
                      <text x={410} y={700} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={48} fontWeight={700} fill={V10_COLORS.brass}>
                        LOW CREST = CONTINUOUS FLOW
                      </text>
                    </svg>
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

        {/* BEAT 05: Seamless Loop Bridge (Keep Crest Low -> Drains All Year -> Loops Into Line 1) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_all_year_bp_v",
                startFrame: b4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-S2H"
                    eyebrow="PASSIVE ALL-YEAR DRAIN"
                    headline="KEEP THE CREST LOW • GRAVITY RUNS FREE"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      {/* Filled Glacial Basin Cross-Section & Valley Profile */}
                      <path
                        d="M 54 275 L 54 670 L 766 670 L 766 530 L 650 485 L 585 268 L 535 280 L 495 570 L 145 570 L 90 275 Z"
                        fill="rgba(10,31,58,0.82)"
                        stroke={V10_COLORS.line}
                        strokeWidth={2.4}
                      />
                      {/* Warm Top + Cold Hypolimnion Strata */}
                      <rect x={90} y={280} width={445} height={85} fill="rgba(56,189,248,0.26)" stroke={V10_COLORS.line} strokeWidth={2} />
                      <path d="M 90 365 L 535 365 L 495 570 L 145 570 Z" fill="rgba(10,45,96,0.78)" stroke={V10_COLORS.brass} strokeWidth={2} />
                      <line x1={90} y1={365} x2={535} y2={365} stroke={V10_COLORS.brass} strokeWidth={2.8} strokeDasharray="10 7" />

                      {/* Atmospheric Push Arrow over Lake Surface */}
                      <ForceVector x1={315} y1={155} x2={315} y2={265} label="101.3 KPA AIR PUSH" startFrame={4} />

                      {/* Animated Low-Crest Steel Siphon Arch + Outfall Jet */}
                      <DrawOnPath d="M 185 530 L 472 520 L 560 250 L 705 462" startFrame={4} durFrames={22} weight="hero" color={V10_COLORS.brass} />
                      <circle cx={185} cy={530} r={14} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2.6} />
                      <circle cx={560} cy={250} r={12} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.4} />
                      <path d="M 705 462 Q 738 470 755 512" fill="none" stroke="#38BDF8" strokeWidth={6} strokeDasharray="10 6" />

                      {/* Bottom Spec Telemetry Banner */}
                      <rect x={95} y={604} width={630} height={54} rx={6} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
                      <text x={410} y={640} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={38} fontWeight={700} fill={V10_COLORS.brass}>
                        300 L/S · 0 KW · DRAINS ALL YEAR
                      </text>
                      <DimensionLine x1={704} y1={280} x2={704} y2={462} label="−5.0 M" side="right" offset={16} startFrame={10} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_loop_seam_broll_v",
                startFrame: b4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_08_pipe_water_outfall.mp4"
                    imageSrc="media/ep19/broll_08_poster.jpg"
                    fieldStamp="LAKE BLED • PUMP-FREE GRAVITY SIPHON"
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
